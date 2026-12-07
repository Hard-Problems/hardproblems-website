-- Winners of the survey book draw: which book they chose and where to
-- post it (/giveaway/<code>).
--
-- Same Supabase project as the other form tables; the server-side
-- Secret Key bypasses RLS. The anon key must never touch this table —
-- every row is a named person's home address and phone number, which
-- makes it the most sensitive table in this project.
--
-- Retention: this exists to get a book into the post. Once the books
-- have arrived, clear it out:
--   delete from book_giveaway_claims where submitted_at < now() - interval '90 days';
--
-- A winner who submits twice leaves two rows and the later one is the
-- correction, so post to the most recent row per email:
--   select distinct on (email) * from book_giveaway_claims
--     order by email, submitted_at desc;

create table if not exists book_giveaway_claims (
  id             uuid primary key default gen_random_uuid(),
  submitted_at   timestamptz not null default now(),

  -- Which book. `book` is the stable id the form posts
  -- ('how-design-makes-the-world' | 'why-design-is-hard');
  -- `book_title` is the title as it was shown, kept so a row still
  -- reads correctly if a title is ever reworded.
  book           text not null,
  book_title     text,

  -- Contact. The phone number is for the courier, not for us.
  full_name      text not null,
  email          text not null,
  phone          text not null,

  -- Mailing address. International, so only the three lines every
  -- country has are NOT NULL: plenty of addresses have no second
  -- line, no region and no postal code.
  address_line1  text not null,
  address_line2  text,
  city           text not null,
  region         text,
  postcode       text,
  country        text not null,

  note           text,
  source         text not null default 'survey-book-draw'
);

alter table book_giveaway_claims enable row level security;

create index if not exists book_giveaway_claims_submitted_at_idx
  on book_giveaway_claims (submitted_at desc);

-- Finding a winner's latest row by email is the one lookup this table
-- gets, both for posting the book and for honouring a deletion request.
create index if not exists book_giveaway_claims_email_idx
  on book_giveaway_claims (email, submitted_at desc);
