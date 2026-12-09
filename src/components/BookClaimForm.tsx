'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ExternalLink, Loader2 } from 'lucide-react';
import formStyles from '../app/jobs/jobSubmit.module.scss';
import styles from './BookClaimForm.module.scss';
import { countryDialCode } from '../lib/countries';
import { useFormSubmitted } from '../lib/formEvents';
import {
  addressFormat,
  MAX_LINE,
  MAX_NAME,
  MAX_NOTE,
  MAX_PHONE,
  type ClaimBook
} from '../lib/address';

// The "pick a book, tell us where to send it" form, shared by the
// survey book-draw winners (/address/<code>) and the job-board research
// participants (/research/address/<code>). Each page passes its own
// heading, intro and API route. Client-side checks catch obvious slips;
// the route re-checks everything, including the access code, and is the
// only authority.

type Status = 'idle' | 'submitting' | 'sent' | 'error';
type Delivery = 'post' | 'office';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Required() {
  return (
    <span className={styles.requiredMark} aria-label="required">
      *
    </span>
  );
}

/** One labelled text input, wrapped in the site's green field pill. */
function Field({
  label,
  value,
  onChange,
  disabled,
  required,
  maxLength,
  type = 'text',
  autoComplete,
  hint,
  className
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled: boolean;
  required?: boolean;
  maxLength: number;
  type?: string;
  autoComplete?: string;
  hint?: ReactNode;
  className?: string;
}) {
  return (
    <label className={`${formStyles.labeledField} ${className ?? ''}`}>
      <span className={formStyles.fieldLabel}>
        {label}
        {required ? (
          <Required />
        ) : (
          <span className={styles.optionalHint}>(optional)</span>
        )}
      </span>
      {hint && <span className={styles.fieldHint}>{hint}</span>}
      <span className={formStyles.field}>
        <input
          type={type}
          value={value}
          maxLength={maxLength}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={formStyles.input}
        />
      </span>
    </label>
  );
}

export default function BookClaimForm({
  accessCode,
  books,
  countries,
  endpoint,
  formName,
  heading,
  intro,
  officePickup = false
}: {
  accessCode: string;
  books: readonly ClaimBook[];
  countries: string[];
  /** The API route the form posts to, e.g. /api/address/claim. */
  endpoint: string;
  /** Identifies this page in the `form_submitted` event. */
  formName: string;
  heading: string;
  intro: ReactNode;
  /**
   * Offer "pick it up at the office" beside posting. Someone who picks
   * that gives only a name and email — we never ask for a home address
   * we will not use. The route must allow it too (allowOfficePickup).
   */
  officePickup?: boolean;
}) {
  const formSubmitted = useFormSubmitted(formName);
  const [book, setBook] = useState('');
  // Without the office option every claim is posted, so start there.
  const [delivery, setDelivery] = useState<'' | Delivery>(
    officePickup ? '' : 'post'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dialCode, setDialCode] = useState('');
  const [phone, setPhone] = useState('');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [postcode, setPostcode] = useState('');
  const [country, setCountry] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (status !== 'sent') return;
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [status]);

  const disabled = status === 'submitting';
  const chosen = books.find((b) => b.id === book) ?? null;
  const format = addressFormat(country);
  const byPost = delivery === 'post';

  // Region and postcode are the two fields whose meaning is set by the
  // country, so changing it invalidates whatever is in them. Clearing
  // only the fields that disappear is not enough: US → Hong Kong keeps
  // both a region field and the word "California" in it, which is how
  // a parcel ends up addressed to a place that does not exist. The
  // address lines and city carry over, because those mean the same
  // thing everywhere.
  const previousCountry = useRef(country);
  useEffect(() => {
    if (previousCountry.current === country) return;
    previousCountry.current = country;
    setRegion('');
    setPostcode('');
    // Prefill the dialling code too. Overwritten rather than preserved:
    // someone who changes country is telling us the old +1 was wrong.
    // Countries we have no code for leave it blank to be typed.
    setDialCode(countryDialCode(country) ?? '');
  }, [country]);

  // Stored as one string, the way it would be written on a label:
  // "+44 7700 900000". The code is kept separate only while editing.
  function fullPhone(): string {
    return `${dialCode.trim()} ${phone.trim()}`.trim();
  }

  function fail(msg: string) {
    setError(msg);
    setStatus('error');
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setError(null);

    if (!book) return fail('Please choose which book you would like.');
    if (!delivery)
      return fail('Please choose how you would like to get your book.');
    if (!fullName.trim())
      return fail(
        byPost
          ? 'Please enter the name the parcel should be addressed to.'
          : 'Please enter your name.'
      );
    if (!EMAIL_RE.test(email.trim()))
      return fail('Please enter a valid email address.');
    if (byPost) {
      const msg = addressProblem();
      if (msg) return fail(msg);
    }

    setStatus('submitting');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accessCode,
          book,
          delivery,
          fullName,
          email,
          // Only sent for posting: a half-filled address left behind
          // after switching to office pickup is not ours to keep.
          ...(byPost && {
            phone: fullPhone(),
            line1,
            line2,
            city,
            region,
            postcode,
            country
          }),
          note
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        return fail(data.error || 'Something went wrong. Please try again.');
      }
      formSubmitted();
      setStatus('sent');
    } catch {
      fail('We couldn’t reach the server. Please try again.');
    }
  };

  /** The first thing missing from the postal address, or null. */
  function addressProblem(): string | null {
    if (!phone.trim())
      return 'Please enter a phone number — couriers ask for one.';
    if (!country) return 'Please choose your country.';
    if (!line1.trim()) return 'Please enter the first line of your address.';
    if (!city.trim())
      return `Please enter your ${format.cityLabel.toLowerCase()}.`;
    if (format.region?.required && !region.trim())
      return `Please enter your ${format.region.label.toLowerCase()}.`;
    if (format.postcode?.required && !postcode.trim())
      return `Please enter your ${format.postcode.label.toLowerCase()}.`;
    return null;
  }

  if (status === 'sent') {
    return (
      <div ref={topRef} className={styles.wrap} role="status">
        <h1 className="page-title">Thank you!</h1>
        <div className={styles.done}>
          {/* Posted claims only — the illustration is a parcel being
              handed over, which says the wrong thing to someone
              collecting the book themselves.

              Decorative: the text beside it already says the book is
              on its way, so an alt would only repeat it. Sits before
              the text because it floats: a float only pushes aside
              the content that follows it. */}
          {byPost && (
            <Image
              className={styles.doneIllustration}
              src="/images/illustration-delivery.svg"
              alt=""
              width={444}
              height={444}
            />
          )}
          {byPost ? (
            <>
              <p>
                Address saved. We&rsquo;ll post <strong>{chosen?.title}</strong>{' '}
                to you shortly.
              </p>
              <h2 className={styles.doneHeading}>What happens next</h2>
              <p>
                International post can take a few weeks, so give it some time
                before worrying. If anything is wrong with the address you sent,
                or your book hasn&rsquo;t turned up after a month, email us at{' '}
                <a href="mailto:contact@hardproblems.com">
                  contact@hardproblems.com
                </a>{' '}
                and we&rsquo;ll sort it out.
              </p>
            </>
          ) : (
            <>
              <p>
                Got it. We&rsquo;ll keep <strong>{chosen?.title}</strong> for
                you at the office.
              </p>
              <h2 className={styles.doneHeading}>What happens next</h2>
              <p>
                We&rsquo;ll email you when it&rsquo;s ready to pick up. If you
                change your mind and would rather we post it, email us at{' '}
                <a href="mailto:contact@hardproblems.com">
                  contact@hardproblems.com
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={topRef} className={styles.wrap}>
      <h1 className="page-title">{heading}</h1>
      <div className={styles.intro}>{intro}</div>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Choose your book</h2>
          <fieldset className={styles.bookPicker}>
            <legend className="sr-only">Choose your book</legend>
            <div className={styles.bookGrid}>
              {books.map((b) => (
                <div key={b.id} className={styles.bookOption}>
                  <label
                    className={`${styles.bookCard} ${
                      book === b.id ? styles.bookCardChosen : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="book"
                      value={b.id}
                      // The <label> wraps the whole card, so without
                      // this the radio's accessible name is the cover's
                      // alt text, the title, the author and the
                      // description, read as one run. The description
                      // stays on the page for anyone reading in order.
                      aria-label={`${b.title} by ${b.author}`}
                      checked={book === b.id}
                      onChange={() => setBook(b.id)}
                      disabled={disabled}
                      className={styles.bookRadio}
                    />
                    <span className={styles.bookCheck} aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className={styles.bookBody}>
                      <span className={styles.bookTitle}>{b.title}</span>
                      <span className={styles.bookAuthor}>{b.author}</span>
                      <span className={styles.bookDescription}>
                        {b.description}
                      </span>
                    </span>
                    <Image
                      className={styles.bookCover}
                      src={b.cover}
                      alt={`Front cover of ${b.title}`}
                      width={440}
                      height={680}
                    />
                  </label>
                  {/* Outside the <label> on purpose. Inside it, a click
                      on the link also activated the radio, and the only
                      fix was to stop the event reaching the label. Out
                      here the two controls are simply separate. */}
                  <a
                    className={styles.bookLink}
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    More about this book
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        {officePickup && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              How would you like to get it?
            </h2>
            <div className={styles.fields}>
              <label className={formStyles.labeledField}>
                <span className={formStyles.fieldLabel}>
                  Delivery
                  <Required />
                </span>
                <span className={`${formStyles.field} ${styles.selectField}`}>
                  <select
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value as Delivery)}
                    disabled={disabled}
                    className={formStyles.input}
                  >
                    <option value="">Choose an option</option>
                    <option value="post">Post it to me</option>
                    <option value="office">
                      I&rsquo;ll pick it up at the office
                    </option>
                  </select>
                </span>
              </label>
            </div>
          </div>
        )}

        {delivery === 'office' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Your details</h2>
            <div className={styles.fields}>
              <Field
                label="Full name"
                value={fullName}
                onChange={setFullName}
                disabled={disabled}
                required
                maxLength={MAX_NAME}
                autoComplete="name"
              />
              <Field
                label="Email address"
                value={email}
                onChange={setEmail}
                disabled={disabled}
                required
                maxLength={254}
                type="email"
                autoComplete="email"
                hint="We'll email you when your book is ready to pick up."
              />
              <label className={formStyles.labeledField}>
                <span className={formStyles.fieldLabel}>
                  Anything else we should know?
                  <span className={styles.optionalHint}>(optional)</span>
                </span>
                <span className={formStyles.field}>
                  <textarea
                    rows={3}
                    value={note}
                    maxLength={MAX_NOTE}
                    onChange={(e) => setNote(e.target.value)}
                    disabled={disabled}
                    className={`${formStyles.input} ${styles.textarea}`}
                  />
                </span>
              </label>
            </div>
          </div>
        )}

        {byPost && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Where should we send it?</h2>
            <div className={styles.fields}>
              {/* Country leads: it decides what the three fields at the
                bottom of this section are called, and whether they are
                asked for at all. */}
              <label className={formStyles.labeledField}>
                <span className={formStyles.fieldLabel}>
                  Country
                  <Required />
                </span>
                <span className={`${formStyles.field} ${styles.selectField}`}>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    disabled={disabled}
                    autoComplete="country-name"
                    className={formStyles.input}
                  >
                    <option value="">Choose a country</option>
                    {countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              <Field
                label="Full name"
                value={fullName}
                onChange={setFullName}
                disabled={disabled}
                required
                maxLength={MAX_NAME}
                autoComplete="name"
              />
              <Field
                label="Email address"
                value={email}
                onChange={setEmail}
                disabled={disabled}
                required
                maxLength={254}
                type="email"
                autoComplete="email"
              />
              {/* Two inputs in one pill, so a group rather than a label:
                an implicit <label> would bind to the first input only,
                leaving the number itself unlabelled. */}
              <div
                role="group"
                aria-labelledby="phone-label"
                className={formStyles.labeledField}
              >
                <span id="phone-label" className={formStyles.fieldLabel}>
                  Phone number
                  <Required />
                </span>
                <span className={styles.fieldHint}>
                  Couriers ask for one on international parcels.
                </span>
                <span className={`${formStyles.field} ${styles.phoneField}`}>
                  <input
                    type="tel"
                    aria-label="Country dialling code"
                    value={dialCode}
                    maxLength={6}
                    inputMode="tel"
                    autoComplete="tel-country-code"
                    onChange={(e) => setDialCode(e.target.value)}
                    disabled={disabled}
                    className={styles.dialCode}
                  />
                  <span className={styles.phoneDivider} aria-hidden="true" />
                  <input
                    type="tel"
                    aria-label="Phone number"
                    value={phone}
                    maxLength={MAX_PHONE - 7}
                    autoComplete="tel-national"
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={disabled}
                    className={formStyles.input}
                  />
                </span>
              </div>
              <Field
                label="Address line 1"
                value={line1}
                onChange={setLine1}
                disabled={disabled}
                required
                maxLength={MAX_LINE}
                autoComplete="address-line1"
              />
              <Field
                label="Address line 2"
                value={line2}
                onChange={setLine2}
                disabled={disabled}
                maxLength={MAX_LINE}
                autoComplete="address-line2"
              />
              <Field
                label={format.cityLabel}
                value={city}
                onChange={setCity}
                disabled={disabled}
                required
                maxLength={MAX_LINE}
                autoComplete="address-level2"
              />
              {format.region && (
                <Field
                  label={format.region.label}
                  value={region}
                  onChange={setRegion}
                  disabled={disabled}
                  required={format.region.required}
                  maxLength={MAX_LINE}
                  autoComplete="address-level1"
                />
              )}
              {format.postcode && (
                <Field
                  label={format.postcode.label}
                  value={postcode}
                  onChange={setPostcode}
                  disabled={disabled}
                  required={format.postcode.required}
                  maxLength={MAX_LINE}
                  autoComplete="postal-code"
                />
              )}
              <label className={formStyles.labeledField}>
                <span className={formStyles.fieldLabel}>
                  Anything else we should know?
                  <span className={styles.optionalHint}>(optional)</span>
                </span>
                <span className={styles.fieldHint}>
                  Delivery notes, a different name on the buzzer, customs quirks
                  &mdash; anything that helps it arrive.
                </span>
                <span className={formStyles.field}>
                  <textarea
                    rows={3}
                    value={note}
                    maxLength={MAX_NOTE}
                    onChange={(e) => setNote(e.target.value)}
                    disabled={disabled}
                    className={`${formStyles.input} ${styles.textarea}`}
                  />
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Keyed off `byPost`, not off office pickup: until a delivery
            method is chosen neither is true, and promising to delete an
            address we have not asked for yet reads as a non-sequitur. */}
        <p className={styles.privacyNote}>
          {byPost
            ? 'We use your address only to post your book, and delete it once the book has arrived.'
            : 'We use your details only to get your book to you, and delete them once you have it.'}{' '}
          See our <Link href="/privacy">Privacy notice</Link>.
        </p>

        <button
          type="submit"
          className={`${formStyles.formSubmit} ${styles.submit}`}
          disabled={disabled}
          aria-busy={disabled}
        >
          {disabled ? (
            <>
              <Loader2
                className={formStyles.submitIconSpin}
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Sending…</span>
            </>
          ) : (
            <span>{byPost ? 'Send my address' : 'Send'}</span>
          )}
        </button>
        {error && (
          <p className={formStyles.error} role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
