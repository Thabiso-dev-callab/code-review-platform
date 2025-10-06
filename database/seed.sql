-- seed.sql
INSERT INTO users (name, email, password, role) VALUES
('Alice Reviewer', 'alice@example.com', '$2b$10$abcdefghijklmnopqrstuv', 'reviewer'),
('Bob Submitter', 'bob@example.com', '$2b$10$abcdefghijklmnopqrstuv', 'submitter');

-- create a sample project (replace UUIDs if needed)
INSERT INTO projects (name, description, created_by) VALUES
('Example Project', 'A sample project for testing', (SELECT id FROM users WHERE email='alice@example.com'));

INSERT INTO project_members (project_id, user_id, role)
SELECT p.id, u.id, 'reviewer' FROM projects p, users u WHERE p.name='Example Project' AND u.email='alice@example.com';

INSERT INTO submissions (project_id, title, content, status, submitter_id)
SELECT p.id, 'Sample submission', 'console.log("hello world")', 'pending', u.id FROM projects p, users u WHERE p.name='Example Project' AND u.email='bob@example.com';
