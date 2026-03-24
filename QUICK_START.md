# SecureStack Quick Start Guide

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- Supabase account with database configured
- Environment variables set

### Environment Variables
Add these to your `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
```

### Installation
```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000 in browser
```

## Application Flow

### 1. Authentication
- **New Users**: Go to `/register` and create account
- **Existing Users**: Go to `/login` with email/password
- **Session**: Token stored in secure HTTP-only cookies
- **Auto-logout**: 15-minute inactivity timeout

### 2. Dashboard Overview
- **Home Page**: Shows 4 key metrics
  - Open Incidents
  - Critical Vulnerabilities
  - Compliance Frameworks
  - Security Score (0-100)
- **Recent Incidents**: List of 5 most recent incidents
- **Real-time Updates**: Data fetches on page load

### 3. Incident Management
- **Create**: Click "New Incident" button
- **Fields**: Title, Description, Severity (critical/high/medium/low)
- **Status**: auto-set to "open"
- **Delete**: Click trash icon to remove
- **Filter**: By severity level (click status badges)

### 4. Compliance Tracking
- **Add Framework**: Click "Add Framework" button
- **Standard Frameworks**: ISO 27001, SOC 2, GDPR, HIPAA, etc.
- **Status Options**: in-progress, compliant, non-compliant
- **Track Progress**: Update status as work completes

### 5. Vulnerability Management
- **Add Vulnerability**: Click "Add Vulnerability" button
- **CVSS Score**: 0-10 scale (higher = more severe)
- **Severity**: auto-mapped from CVSS (9+ = critical)
- **Status**: Track as open/in-progress/resolved
- **Remediation**: Update status when fixes deployed

### 6. Access Logs
- **View-Only**: Shows all access attempts
- **Columns**: Action, Resource, Status, Details, Time
- **Filtering**: Filter by status (success/failure)
- **Export**: Copy data to clipboard (right-click)
- **Real-time**: Updates automatically

### 7. Reports
- **Generate PDF**: Click "Generate PDF" button
- **Includes**:
  - Executive summary
  - Incident breakdown
  - Vulnerability assessment
  - Compliance status
  - Security recommendations
- **Download**: Automatically downloads as PDF

### 8. Audit Trail
- **Full History**: All user actions logged
- **Data**: User ID, Action, Entity, Changes, Timestamp, IP
- **Color Coded**: CREATE (green), UPDATE (blue), DELETE (red)
- **JSON Changes**: Shows before/after state
- **Compliance**: Required for audit requirements

### 9. Settings
- **Account Info**: View email and name
- **Security**: Change password (coming soon)
- **2FA**: Two-factor auth (coming soon)
- **Notifications**: Email alerts and preferences
- **Session**: View login status and sign out

## Key Features

### Security Features
- JWT tokens with 15-min expiration
- Refresh tokens with 7-day expiration
- Bcrypt password hashing
- Row Level Security in database
- Audit logging of all actions
- Secure HTTP-only cookies

### Data Management
- Real-time filtering and searching
- Severity color coding
- Status tracking for all resources
- Soft deletes with audit trail
- User data isolation

### Reporting
- PDF generation with charts
- Executive summary
- Detailed incident analysis
- Compliance overview
- Security recommendations

## Common Tasks

### Add a Critical Incident
1. Click "Incidents" in sidebar
2. Click "New Incident"
3. Enter title and description
4. Set Severity to "Critical"
5. Click "Create Incident"

### Track ISO 27001 Compliance
1. Click "Compliance" in sidebar
2. Click "Add Framework"
3. Enter "ISO 27001" as framework
4. Set Status to "in-progress"
5. Add compliance requirements in description
6. Update status to "compliant" when done

### Generate Security Report
1. Click "Reports" in sidebar
2. Click "Generate PDF"
3. PDF downloads with comprehensive summary
4. Save or email to stakeholders

### Review Audit Trail
1. Click "Audit Trail" in sidebar
2. Scroll through all actions
3. Click on entry to see JSON changes
4. Export for compliance records

### Monitor Access
1. Click "Access Logs" in sidebar
2. Review all access attempts
3. Filter by status (success/failure)
4. Investigate failed attempts

## Troubleshooting

### Login Issues
- Check email/password are correct
- Verify account was created
- Clear cookies and try again
- Check browser console for errors

### Data Not Loading
- Refresh the page
- Check internet connection
- Verify Supabase is connected
- Check environment variables

### PDF Generation Failed
- Check you have incidents/vulnerabilities
- Ensure network connection is stable
- Try generating again
- Check browser console for errors

### Audit Trail Empty
- This is normal for new accounts
- Actions populate as you use the app
- Check after creating incidents

## API Endpoints Reference

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout
GET  /api/auth/me
```

### Core Data
```
GET  /api/incidents
POST /api/incidents
GET  /api/incidents/[id]
PUT  /api/incidents/[id]
DELETE /api/incidents/[id]

GET  /api/compliance
POST /api/compliance

GET  /api/vulnerabilities
POST /api/vulnerabilities

GET  /api/access-logs
GET  /api/audit-trail

POST /api/reports/generate
```

## Support

For issues or questions:
1. Check the documentation
2. Review environment variables
3. Check browser console for errors
4. Verify Supabase connection
5. Restart development server

---

**SecureStack v1.0.0** - Production Ready
