
-- Employee Leave Management Seed Data

USE employee_leave;

INSERT INTO leave_types (name, description, max_days)
VALUES
(
    'Casual Leave',
    'Leave for personal reasons',
    12
),
(
    'Sick Leave',
    'Leave due to illness or medical reasons',
    12
),
(
    'Annual Leave',
    'Planned annual vacation leave',
    20
)
ON DUPLICATE KEY UPDATE
    description = VALUES(description),
    max_days = VALUES(max_days);
