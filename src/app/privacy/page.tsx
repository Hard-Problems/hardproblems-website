import type { Metadata } from 'next';
import Link from 'next/link';

// Without this the page inherits the layout's site-wide title and
// description, which nine pages were sharing verbatim. openGraph and
// twitter are set too: Next does not derive them from `title`, and each
// replaces the layout's wholesale rather than merging, so `card` is
// repeated here. The segment's own opengraph-image.tsx still supplies
// the image — except here, where the route has none of its own and so
// inherits the root /opengraph-image. Naming it is required: an
// explicit openGraph block replaces the parent's rather than merging,
// so leaving `images` out silently drops the card image.
export const metadata: Metadata = {
  // Its own address. Without this a page has no opinion about which
  // URL is the real one, and anything that reaches it with a query
  // string or tracking parameter attached is free to treat that as a
  // separate page. See /jobs, which has carried one for this reason.
  alternates: { canonical: '/privacy' },
  title: 'Privacy notice — Hard Problems',
  description:
    'What personal information Hard Problems collects, how and why we use it, our lawful bases for doing so, and the data protection rights you have.',
  openGraph: {
    title: 'Privacy notice',
    description:
      'What personal information Hard Problems collects, how and why we use it, our lawful bases for doing so, and the data protection rights you have.',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/opengraph-image'],
    title: 'Privacy notice',
    description:
      'What personal information Hard Problems collects, how and why we use it, our lawful bases for doing so, and the data protection rights you have.'
  }
};

export default function Page() {
  return (
    <>
      <section className="left">
        <h1 className="page-title">Privacy notice</h1>
        <p>
          This is the Hard Problems customer privacy notice. This privacy notice
          tells you what to expect us to do with your personal information.
        </p>
        <ul>
          <li>
            <Link href="#contact">Contact details</Link>
          </li>
          <li>
            <Link href="#info">What information we collect, use, and why</Link>
          </li>
          <li>
            <Link href="#lawful">Lawful bases and data protection rights</Link>
          </li>
          <li>
            <Link href="#cookies">Analytics</Link>
          </li>
          <li>
            <Link href="#processors">
              Service providers and international transfers
            </Link>
          </li>
          <li>
            <Link href="#where">Where we get personal information from</Link>
          </li>
          <li>
            <Link href="#research">User research</Link>
          </li>
          <li>
            <Link href="#keep">How long we keep information</Link>
          </li>
          <li>
            <Link href="#complain">How to complain</Link>
          </li>
        </ul>

        <h2 className="heading-section space-top-large" id="contact">
          Contact details
        </h2>
        <dl>
          <dt>Post</dt>
          <dd>Hard Problems, 1 Rivington Place, LONDON, EC2A 3BA, GB</dd>
          <dt>Email</dt>
          <dd>contact@hardproblems.com</dd>
        </dl>

        <h2 className="heading-section space-top-large" id="info">
          What information we collect, use, and why
        </h2>
        <p>
          We collect or use the following information to receive donations or
          funding and organize fundraising activities:
          <br />
          <span className="tag">Names and contact details</span>
        </p>
        <p>
          We collect or use the following personal information for service
          updates or marketing purposes:
          <br />
          <span className="tag">Names and contact details</span>
        </p>
        <p>
          We collect or use the following personal information to deliver
          personalized job alerts you have signed up for:
          <br />
          <span className="tag">Email addresses</span>
          <br />
          <span className="tag">Saved job-filter preferences</span>
        </p>
        <p>
          We collect or use the following personal information from people
          applying to use the Hard Problems coworking space:
          <br />
          <span className="tag">Names and contact details</span>
          <br />
          <span className="tag">
            Professional profile URLs (LinkedIn or website)
          </span>
          <br />
          <span className="tag">
            A description of the &lsquo;hard problem&rsquo; you work on
          </span>
          <br />
          <span className="tag">
            Your organisation and free-form scheduling notes
          </span>
        </p>
        <p>
          We collect or use the following personal information from people
          suggesting a podcast guest:
          <br />
          <span className="tag">Your name and (optionally) your email</span>
          <br />
          <span className="tag">
            The suggested guest&rsquo;s name and profile URL
          </span>
          <br />
          <span className="tag">A short recommendation you provide</span>
        </p>
        <p>
          We collect or use the following personal information from people who
          apply to take part in our user research (see{' '}
          <Link href="#research">User research</Link>):
          <br />
          <span className="tag">Email address</span>
          <br />
          <span className="tag">
            Professional role, years of experience and country
          </span>
          <br />
          <span className="tag">
            Answers about your job search and use of our job board
          </span>
          <br />
          <span className="tag">Your preferred session time and time zone</span>
        </p>
        <p>
          We collect or use the following personal information for dealing with
          queries, complaints or claims:
          <br />
          <span className="tag">Names and contact details</span>
        </p>
        <p>
          We also collect or use the following information for dealing with
          queries, complaints or claims:
          <br />
          <span className="tag">Names and contact details</span>
        </p>

        <h2 className="heading-section space-top-large" id="lawful">
          Lawful bases and data protection rights
        </h2>
        <p>
          Under UK data protection law, we must have a “lawful basis” for
          collecting and using your personal information. There is a list of
          possible lawful bases in the UK GDPR. You can find out more about
          lawful bases on the ICO’s website.
        </p>
        <p>
          Which lawful basis we rely on may affect your data protection rights
          which are in brief set out below. You can find out more about your
          data protection rights and the exemptions which may apply on the ICO’s
          website:
        </p>
        <ul>
          <li>
            <b>Your right of access</b> - You have the right to ask us for
            copies of your personal information. You can request other
            information such as details about where we get personal information
            from and who we share personal information with. There are some
            exemptions which means you may not receive all the information you
            ask for. You can read more about this right here.
          </li>
          <li>
            <b>Your right to rectification</b> - You have the right to ask us to
            correct or delete personal information you think is inaccurate or
            incomplete. You can read more about this right here.
          </li>
          <li>
            <b>Your right to erasure</b> - You have the right to ask us to
            delete your personal information. You can read more about this right
            here.
          </li>
          <li>
            <b>Your right to restriction of processing</b> - You have the right
            to ask us to limit how we can use your personal information. You can
            read more about this right here.
          </li>
          <li>
            <b>Your right to object to processing</b> - You have the right to
            object to the processing of your personal data. You can read more
            about this right here.
          </li>
          <li>
            <b>Your right to data portability</b> - You have the right to ask
            that we transfer the personal information you gave us to another
            organization, or to you. You can read more about this right here.
          </li>
          <li>
            <b>Your right to withdraw consent</b> – When we use consent as our
            lawful basis you have the right to withdraw your consent at any
            time. You can read more about this right here.
          </li>
        </ul>
        <p>
          If you make a request, we must respond to you without undue delay and
          in any event within one month.
        </p>
        <p>
          To make a data protection rights request, please contact us using the
          contact details at the top of this privacy notice.
        </p>

        <div className="feature">
          <h3>Our lawful bases for the collection and use of your data</h3>

          <p>
            Our lawful bases for collecting or using personal information to{' '}
            <b>receive funding and organize fundraising activities</b> are:
          </p>
          <p className="indent">
            Consent - we have permission from you after we gave you all the
            relevant information. All of your data protection rights may apply,
            except the right to object. To be clear, you do have the right to
            withdraw your consent at any time.
          </p>
          <p>
            Our lawful bases for collecting or using personal information for{' '}
            <b>service updates or marketing purposes</b> are:
          </p>
          <p className="indent">
            Consent - we have permission from you after we gave you all the
            relevant information. All of your data protection rights may apply,
            except the right to object. To be clear, you do have the right to
            withdraw your consent at any time.
          </p>
          <p>
            Our lawful bases for collecting or using personal information for{' '}
            <b>dealing with queries, complaints or claims</b> are:
          </p>
          <p className="indent">
            Consent - we have permission from you after we gave you all the
            relevant information. All of your data protection rights may apply,
            except the right to object. To be clear, you do have the right to
            withdraw your consent at any time.
          </p>
          <p>
            Our lawful bases for collecting or using personal information to{' '}
            <b>deliver personalized job alerts you have signed up for</b> are:
          </p>
          <p className="indent">
            Consent - you confirm your email address by clicking a link we send
            you (double opt-in) after we gave you all the relevant information
            about what we will send and how often. All of your data protection
            rights may apply, except the right to object. You can withdraw your
            consent at any time by clicking the unsubscribe link in any
            job-alert email, or by contacting us using the details at the top of
            this privacy notice.
          </p>
          <p>
            Our lawful bases for collecting or using personal information to{' '}
            <b>select and contact user research participants</b> are:
          </p>
          <p className="indent">
            Consent - you tick a box on the form agreeing to be contacted about
            our research. All of your data protection rights may apply, except
            the right to object. You can withdraw your consent at any time by
            contacting us using the details at the top of this privacy notice.
          </p>
        </div>

        <h2 className="heading-section space-top-large" id="cookies">
          Analytics
        </h2>
        <p>
          We use <b>PostHog</b> to understand how visitors use the site. When
          you visit hardproblems.com, PostHog runs in your browser and captures
          an anonymized view of your activity, including the pages you visit,
          interactions such as clicking on a job listing, an approximate
          location derived from your IP address, the device and browser you use,
          and how you arrived at the site.
        </p>
        <p>
          <b>We run PostHog in cookieless mode.</b> PostHog does not set cookies
          on hardproblems.com and does not write to your browser&rsquo;s local
          storage. Sessions are reconstructed in memory for the duration of a
          page load and discarded; nothing about your browser is persisted
          between visits. Because we do not identify individual users, most
          visitors remain anonymous.
        </p>
        <p>
          Analytics data is processed by PostHog Inc. in the United States. We
          use the US cloud region of PostHog.
        </p>

        <h2 className="heading-section space-top-large" id="processors">
          Service providers and international transfers
        </h2>
        <p>
          We use the following third-party processors to operate the website and
          our services. Some of them process data outside the UK and EEA; where
          they do, we rely on the UK/EU&ndash;US Data Privacy Framework where
          the provider is certified, and on Standard Contractual Clauses as
          additional safeguards.
        </p>
        <dl>
          <dt>Vercel</dt>
          <dd>
            Website hosting. Vercel processes server logs which include IP
            addresses for the purpose of operating and securing the site. Vercel
            Inc. is based in the United States.
          </dd>
          <dt>Cloudflare</dt>
          <dd>
            DNS and content delivery. Cloudflare processes IP addresses to
            deliver the site and protect against abuse. Cloudflare, Inc. is
            based in the United States.
          </dd>
          <dt>PostHog</dt>
          <dd>
            Product analytics — captures anonymized page views and interactions
            on the site (see the <Link href="#cookies">Analytics</Link> section
            above). PostHog Inc. is based in the United States.
          </dd>
          <dt>Beehiiv</dt>
          <dd>
            Email newsletter delivery. If you subscribe to our newsletter your
            email address is stored by Beehiiv on our behalf. Beehiiv Inc. is
            based in the United States.
          </dd>
          <dt>Resend</dt>
          <dd>
            Transactional email delivery for job alerts. If you sign up for job
            alerts, we send confirmation and daily-digest emails through Resend
            on our behalf; Resend receives your email address and the content of
            each message it delivers. Resend, Inc. is based in the United
            States.
          </dd>
          <dt>Supabase</dt>
          <dd>
            Managed database used to store job-alert subscribers, their saved
            filter preferences, a log of which listings have already been sent
            to each subscriber, and user research applications. Supabase Inc. is
            based in the United States.
          </dd>
          <dt>Slack</dt>
          <dd>
            Internal team messaging. When you apply to take part in our user
            research, a copy of your answers, including your email address, is
            posted to a private channel that only the Hard Problems team can
            see. Slack Technologies, LLC is based in the United States.
          </dd>
          <dt>Luma</dt>
          <dd>
            Event RSVPs and attendee management. When you RSVP to one of our
            events you do so on Luma&rsquo;s platform, where Luma processes your
            name, email address, and other information you provide for that
            event on our behalf. Luma also sets its own cookies and may track
            usage of its platform. Luma AI, Inc. is based in the United States.
          </dd>
        </dl>

        <h2 className="heading-section space-top-large" id="where">
          Where we get personal information from
        </h2>
        <p>Directly from you</p>

        <h2 className="heading-section space-top-large" id="survey">
          The annual survey
        </h2>
        <p>
          Once a year we run a survey about working in design (for example,{' '}
          <Link href="/survey/2026">
            “What we want from work: A Design &amp; Product Survey”
          </Link>
          ). Your answers are <strong>anonymous</strong>. We do not ask who you
          are, we do not record your IP address with your answers, and nothing
          in the questionnaire is used to identify you.
        </p>
        <p>
          When you submit the survey we store your answers, the time you sent
          them, and a short label indicating where you found the link (for
          example <em>smashing-magazine</em>, taken from the shared URL). Until
          you press &ldquo;Send my answers&rdquo;, your answers are kept only in
          your own browser, so you can leave at any point and nothing is sent.
          Answers to the optional bonus questions afterwards are added to the
          same response if you choose to send them.
        </p>
        <p>
          Separately, our analytics record how far through the survey visitors
          get — which step is reached, and whether the survey is finished — so
          we can see where people stop. These records never include your
          answers. They use the same cookieless{' '}
          <Link href="#cookies">analytics</Link> as the rest of the site.
        </p>
        <p>
          We do not collect your email address with the survey. If you join our
          newsletter at the end, our newsletter provider records that you signed
          up from the survey page, so we know you took part (for example, to
          enter you in the book draw). Your email is never linked to your
          answers: we cannot tell which response, if any, belongs to a
          subscriber.
        </p>
        <p>
          <strong>If you win the book draw.</strong> Winners are sent a private
          link to a form asking for a name, postal address, phone number and
          email address, so that we can post the book &mdash; the phone number
          is there because couriers ask for one on international parcels. These
          details are stored separately from the survey answers and are never
          linked to them, and we delete them once the books have arrived. Our
          lawful basis is your consent, which you give by sending us the form.
        </p>
        <p>
          Our lawful basis for the anonymous answers is legitimate interest
          (understanding the design profession in order to publish research).
          Our lawful basis for the newsletter is your consent, which you can
          withdraw at any time.
        </p>
        <p>
          <strong>Deleting a response.</strong> Because the answers are
          anonymous, once they are sent we have no way to tell which response is
          yours, so we cannot find or delete an individual response. Please do
          not include personal details, such as your name or employer, in the
          written answers.
        </p>

        <h2 className="heading-section space-top-large" id="research">
          User research
        </h2>
        <p>
          From time to time we invite people to a user research session to help
          us improve Hard Problems, for example how people find work through our
          site. To take part you fill in a short form about your role, your job
          search and how you use our job board. If you&rsquo;d like to join a
          session, you also give us your email address and a time that suits
          you, and agree to be contacted.
        </p>
        <p>
          We use your answers only to choose participants and arrange sessions.
          Your answers are confidential: only the Hard Problems team can see
          them, we never publish them in a way that identifies you, and we never
          share them for anyone else&rsquo;s marketing. Being selected is not
          guaranteed, and taking part is always optional.
        </p>
        <p>
          <strong>Thank-you books.</strong> People who take part in a session
          are offered a book to thank them. Choosing one takes you to a private
          link asking for your name and email address, and, if you would like
          the book posted to you, a postal address and phone number &mdash; the
          phone number is there because couriers ask for one on international
          parcels. If you would rather collect the book from our office, we ask
          only for your name and email address and store no address at all.
          These details are kept separately from your research answers, we use
          them only to get the book to you, and we delete them once you have it.
          Our lawful basis is your consent, which you give by sending us the
          form.
        </p>
        <p>
          To withdraw or have your answers deleted at any time, contact us using
          the details at the top of this privacy notice.
        </p>

        <h2 className="heading-section space-top-large" id="keep">
          How long we keep information
        </h2>
        <p>
          Newsletter email addresses are kept until you unsubscribe from the
          newsletter.
        </p>
        <p>
          Job-alert email addresses and saved filter preferences are kept until
          you unsubscribe, at which point the record is permanently deleted
          within 30 days.
        </p>
        <p>
          When you sign up for a job alert we record a truncated version of your
          IP address (the last octet is zeroed for IPv4, or the address is
          reduced to its /48 prefix for IPv6) as an anti-abuse signal. We do not
          keep the full address.
        </p>
        <p>
          Contact information provided for the purpose of attending an event or
          applying for a service are removed after 3 months.
        </p>
        <p>
          Anonymous survey answers are kept indefinitely so that each year can
          be compared with the last.
        </p>
        <p>
          User research applications, including your email address, are deleted
          within 3 months of the research round ending.
        </p>
        <p>
          Details given so that we can get a book to you &mdash; an address from
          a book-draw winner, or the name, email address and any address given
          by a user research participant choosing a thank-you book &mdash; are
          deleted once the book has reached you, and within 3 months at the
          latest.
        </p>

        <h2 className="heading-section space-top-large">Last updated</h2>
        <p>7 December 2026</p>
      </section>
      <section className="right">
        <h2 className="heading-section" id="complain">
          How to complain
        </h2>
        <p>
          If you have any concerns about our use of your personal data, you can
          make a complaint to us using the contact details at the top of this
          privacy notice.
        </p>
        <p>
          If you remain unhappy with how we’ve used your data after raising a
          complaint with us, you can also complain to the ICO (Information
          Commissioner’s Office).
        </p>
        <p>The ICO’s address:</p>
        <p className="indent">
          Information Commissioner’s Office.
          <br />
          Wycliffe House
          <br />
          Water Lane
          <br />
          Wilmslow
          <br />
          Cheshire
          <br />
          SK9 5AF
        </p>
        <p>Helpline number: 0303 123 1113</p>
        <p>
          Website:{' '}
          <Link href="https://www.ico.org.uk/make-a-complaint">
            ico.org.uk/make-a-complaint
          </Link>
        </p>
      </section>
    </>
  );
}
