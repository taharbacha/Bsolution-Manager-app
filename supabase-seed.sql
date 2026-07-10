-- Clear existing data (optional, ensures a clean slate)
TRUNCATE TABLE payouts, invoices, quota_history, jobs, content_records, freelancers, clients RESTART IDENTITY CASCADE;

-- Insert Clients (using hardcoded UUIDs to link them easily)
INSERT INTO clients (id, name, type, "isActive", "monthlyQuota") VALUES
('a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 'Tech Solutions', 'monthly', true, 10),
('b2c3d4e5-f6a7-4b5c-9d0e-123456789abc', 'Studio Creatif', 'one-time', true, null),
('e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'Agence Horizon', 'monthly', true, 5);

-- Insert Freelancers
INSERT INTO freelancers (id, name, "isActive") VALUES
('c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'Jean Dupont', true),
('d4e5f6a7-b8c9-4d5e-1f2a-3456789abcde', 'Alice Martin', true),
('f6a7b8c9-d0e1-4f2a-3b4c-5d6e7f8a9b0c', 'Marc Leroy', false);

-- Insert Quota History
INSERT INTO quota_history (id, "clientId", quota, "startDate") VALUES
(uuid_generate_v4(), 'a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 10, (EXTRACT(EPOCH FROM NOW() - INTERVAL '30 days') * 1000)::bigint),
(uuid_generate_v4(), 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 5, (EXTRACT(EPOCH FROM NOW() - INTERVAL '15 days') * 1000)::bigint);

-- Insert Jobs
INSERT INTO jobs (id, "clientId", "freelancerId", type, description, status, "assignedDate", "completedDate") VALUES
(uuid_generate_v4(), 'a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 'c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'Article Blog', 'Article SEO sur l''intelligence artificielle', 'done', (EXTRACT(EPOCH FROM NOW() - INTERVAL '5 days') * 1000)::bigint, (EXTRACT(EPOCH FROM NOW() - INTERVAL '2 days') * 1000)::bigint),
(uuid_generate_v4(), 'b2c3d4e5-f6a7-4b5c-9d0e-123456789abc', 'd4e5f6a7-b8c9-4d5e-1f2a-3456789abcde', 'Vidéo TikTok', 'Montage vidéo promotionnelle (15s)', 'pending', (EXTRACT(EPOCH FROM NOW() - INTERVAL '1 day') * 1000)::bigint, null),
(uuid_generate_v4(), 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'Copywriting', 'Séquence de 3 emails de bienvenue', 'in-progress', (EXTRACT(EPOCH FROM NOW() - INTERVAL '3 days') * 1000)::bigint, null);

-- Insert Content Records
INSERT INTO content_records (id, "clientId", "freelancerId", type, status, date) VALUES
(uuid_generate_v4(), 'a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 'c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'Article', 'publié', (EXTRACT(EPOCH FROM NOW() - INTERVAL '2 days') * 1000)::bigint),
(uuid_generate_v4(), 'a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 'c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'Post LinkedIn', 'brouillon', (EXTRACT(EPOCH FROM NOW()) * 1000)::bigint),
(uuid_generate_v4(), 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'd4e5f6a7-b8c9-4d5e-1f2a-3456789abcde', 'Vidéo', 'programmé', (EXTRACT(EPOCH FROM NOW() + INTERVAL '1 day') * 1000)::bigint);

-- Insert Invoices
INSERT INTO invoices (id, "clientId", "referenceId", "amountOwed", "amountPaid", "paymentStatus", "dueDate") VALUES
(uuid_generate_v4(), 'a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 'INV-2023-001', 1500.00, 1500.00, 'paid', (EXTRACT(EPOCH FROM NOW() - INTERVAL '10 days') * 1000)::bigint),
(uuid_generate_v4(), 'b2c3d4e5-f6a7-4b5c-9d0e-123456789abc', 'INV-2023-002', 800.00, 0.00, 'unpaid', (EXTRACT(EPOCH FROM NOW() + INTERVAL '15 days') * 1000)::bigint),
(uuid_generate_v4(), 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'INV-2023-003', 1200.00, 600.00, 'partial', (EXTRACT(EPOCH FROM NOW() + INTERVAL '5 days') * 1000)::bigint);

-- Insert Payouts
INSERT INTO payouts (id, "freelancerId", "recordId", "clientId", "agreedRate", "amountPaid", "paymentStatus") VALUES
(uuid_generate_v4(), 'c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'REC-001', 'a1b2c3d4-e5f6-4a5b-8c9d-0123456789ab', 300.00, 300.00, 'paid'),
(uuid_generate_v4(), 'd4e5f6a7-b8c9-4d5e-1f2a-3456789abcde', 'REC-002', 'b2c3d4e5-f6a7-4b5c-9d0e-123456789abc', 150.00, 0.00, 'unpaid'),
(uuid_generate_v4(), 'c3d4e5f6-a7b8-4c5d-0e1f-23456789abcd', 'REC-003', 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 400.00, 100.00, 'partial');
