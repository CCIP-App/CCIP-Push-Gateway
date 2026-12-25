-- Retire pre-release snapshots that used the organizer as the notification title.
DELETE FROM push_records WHERE json_extract(content_json, '$.version') = 1;
