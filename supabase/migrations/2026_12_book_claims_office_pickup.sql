-- Office pickup for book claims.
--
-- The job-board research thank-you form (/research/address/<code>)
-- lets participants who come to the office collect their book in
-- person instead of having it posted. Those rows carry a name and an
-- email only, so the columns that only matter for posting can no
-- longer be NOT NULL.
--
-- `delivery` is 'post' or 'office'. Existing rows, and every row from
-- the survey book-draw form (which only posts), default to 'post'.
--
-- Run this before deploying the code that offers office pickup: until
-- it is applied, an office-pickup submission fails to insert. Posted
-- claims keep working either way, since they do not send `delivery`.

alter table book_giveaway_claims
  add column if not exists delivery text not null default 'post'
    check (delivery in ('post', 'office'));

alter table book_giveaway_claims alter column phone drop not null;
alter table book_giveaway_claims alter column address_line1 drop not null;
alter table book_giveaway_claims alter column city drop not null;
alter table book_giveaway_claims alter column country drop not null;

-- Posted claims still need the address every country has.
alter table book_giveaway_claims
  add constraint book_giveaway_claims_post_has_address
    check (
      delivery <> 'post'
      or (phone is not null and address_line1 is not null
          and city is not null and country is not null)
    );
