-- Deleting an account is counted as well. It is a thing of its own, so somebody who has voted a lot can still delete it.
alter table public.idea_uses drop constraint idea_uses_what_check;
alter table public.idea_uses add constraint idea_uses_what_check check (what in ('idea', 'answer', 'change', 'deletion'));
