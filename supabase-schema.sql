-- Drop existing tables to start fresh
DROP TABLE IF EXISTS payouts CASCADE;
DROP TABLE IF EXISTS invoices CASCADE;
DROP TABLE IF EXISTS quota_history CASCADE;
DROP TABLE IF EXISTS jobs CASCADE;
DROP TABLE IF EXISTS content_records CASCADE;
DROP TABLE IF EXISTS freelancers CASCADE;
DROP TABLE IF EXISTS clients CASCADE;

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clients Table
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  "isActive" BOOLEAN DEFAULT true,
  "monthlyQuota" INTEGER
);

-- Freelancers Table
CREATE TABLE freelancers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  "isActive" BOOLEAN DEFAULT true
);

-- Content Records Table
CREATE TABLE content_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "clientId" UUID REFERENCES clients(id) ON DELETE CASCADE,
  "freelancerId" UUID REFERENCES freelancers(id) ON DELETE SET NULL,
  type TEXT NOT NULL,
  status TEXT NOT NULL,
  date BIGINT NOT NULL
);

-- Jobs Table
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "clientId" UUID REFERENCES clients(id) ON DELETE CASCADE,
  "freelancerId" UUID REFERENCES freelancers(id) ON DELETE SET NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  "assignedDate" BIGINT NOT NULL,
  "completedDate" BIGINT
);

-- Quota History Table
CREATE TABLE quota_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "clientId" UUID REFERENCES clients(id) ON DELETE CASCADE,
  quota INTEGER NOT NULL,
  "startDate" BIGINT NOT NULL
);

-- Invoices Table
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "clientId" UUID REFERENCES clients(id) ON DELETE CASCADE,
  "referenceId" TEXT NOT NULL,
  "amountOwed" NUMERIC NOT NULL,
  "amountPaid" NUMERIC DEFAULT 0,
  "paymentStatus" TEXT NOT NULL DEFAULT 'unpaid',
  "dueDate" BIGINT NOT NULL
);

-- Payouts Table
CREATE TABLE payouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "freelancerId" UUID REFERENCES freelancers(id) ON DELETE CASCADE,
  "recordId" TEXT,
  "clientId" UUID REFERENCES clients(id) ON DELETE SET NULL,
  "agreedRate" NUMERIC NOT NULL,
  "amountPaid" NUMERIC DEFAULT 0,
  "paymentStatus" TEXT NOT NULL DEFAULT 'unpaid'
);
