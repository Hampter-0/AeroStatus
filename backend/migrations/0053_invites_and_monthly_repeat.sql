-- Invite emails hold a sign-up link, so they don't belong in the delivery log.
DELETE FROM deliveries WHERE kind = 'invite';

-- The day of the month a monthly series repeats on. After a short month it
-- goes back to this day instead of staying on the 28th.
ALTER TABLE maintenance ADD COLUMN repeat_day INTEGER;
