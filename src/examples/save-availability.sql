UPDATE calendar
SET morning_open = :is_open
WHERE slot = :slot
  AND lease_id = :lease
  AND expires_at > :tick;
