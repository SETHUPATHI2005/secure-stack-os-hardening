-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE compliance ENABLE ROW LEVEL SECURITY;
ALTER TABLE vulnerabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_trail ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table (users can only see their own record)
CREATE POLICY "Users can view own record" ON users
  FOR SELECT USING (id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

-- RLS Policies for incidents table
CREATE POLICY "Users can view own incidents" ON incidents
  FOR SELECT USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can insert incidents" ON incidents
  FOR INSERT WITH CHECK (user_id::text = auth.jwt() ->> 'sub');

CREATE POLICY "Users can update own incidents" ON incidents
  FOR UPDATE USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can delete own incidents" ON incidents
  FOR DELETE USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

-- RLS Policies for compliance table
CREATE POLICY "Users can view own compliance" ON compliance
  FOR SELECT USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can insert compliance" ON compliance
  FOR INSERT WITH CHECK (user_id::text = auth.jwt() ->> 'sub');

CREATE POLICY "Users can update own compliance" ON compliance
  FOR UPDATE USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

-- RLS Policies for vulnerabilities table
CREATE POLICY "Users can view own vulnerabilities" ON vulnerabilities
  FOR SELECT USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can insert vulnerabilities" ON vulnerabilities
  FOR INSERT WITH CHECK (user_id::text = auth.jwt() ->> 'sub');

CREATE POLICY "Users can update own vulnerabilities" ON vulnerabilities
  FOR UPDATE USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

-- RLS Policies for access_logs table
CREATE POLICY "Users can view own access logs" ON access_logs
  FOR SELECT USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can insert access logs" ON access_logs
  FOR INSERT WITH CHECK (user_id::text = auth.jwt() ->> 'sub');

-- RLS Policies for policies table
CREATE POLICY "Users can view own policies" ON policies
  FOR SELECT USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can insert policies" ON policies
  FOR INSERT WITH CHECK (user_id::text = auth.jwt() ->> 'sub');

CREATE POLICY "Users can update own policies" ON policies
  FOR UPDATE USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

-- RLS Policies for audit_trail table
CREATE POLICY "Users can view own audit trail" ON audit_trail
  FOR SELECT USING (user_id::text = auth.jwt() ->> 'sub' OR auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Users can insert audit trail" ON audit_trail
  FOR INSERT WITH CHECK (user_id::text = auth.jwt() ->> 'sub');
