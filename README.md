# SecureStack - Enterprise Security Management Platform

A complete, production-ready security management application built with Next.js 15, React 19, and Supabase.

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/yourusername/securestack)
[![Status](https://img.shields.io/badge/status-production%20ready-green.svg)](#)
[![License](https://img.shields.io/badge/license-MIT-brightgreen.svg)](#)

## Overview

SecureStack is an enterprise-grade security management platform designed to help organizations:
- Track security incidents and respond to threats
- Manage compliance frameworks (ISO 27001, SOC 2, GDPR, etc.)
- Monitor vulnerabilities with CVSS scoring
- Audit all security-related activities
- Generate comprehensive security reports
- Monitor access logs and user activities

## Key Features

### Security Management
- **Incident Tracking** - Create, track, and resolve security incidents
- **Vulnerability Management** - Monitor CVEs with CVSS scores
- **Compliance Tracking** - Manage multiple compliance frameworks
- **Access Logs** - Audit all user access and activities
- **Audit Trail** - Full audit history with change tracking

### Authentication & Security
- JWT-based authentication with secure HTTP-only cookies
- Bcrypt password hashing
- Refresh token rotation (15min/7day)
- Token versioning for multi-device logout
- Row Level Security (RLS) for data isolation
- Comprehensive audit logging

### Reporting
- PDF security reports with charts
- Executive summaries
- Incident analysis and recommendations
- Compliance status overview
- Vulnerability assessment reports

### User Experience
- Professional dark theme with blue accents
- Mobile-responsive design
- Real-time data updates
- Intuitive sidebar navigation
- Form validation and error handling

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT + HTTP-only cookies
- **PDF Generation**: pdfkit
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Getting Started

### Prerequisites
- Node.js 18 or higher
- pnpm (recommended) or npm
- Supabase account
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/securestack.git
cd securestack
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
Create `.env.local` with:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
```

4. **Run database migrations**
```bash
# Execute migrations in Supabase dashboard or via CLI
psql -h your-db-host -U postgres -d your-db-name < scripts/01-create-tables.sql
psql -h your-db-host -U postgres -d your-db-name < scripts/02-enable-rls.sql
```

5. **Start development server**
```bash
pnpm dev
```

6. **Open in browser**
Visit `http://localhost:3000`

## Project Structure

```
securestack/
├── app/
│   ├── api/                 # API endpoints
│   │   ├── auth/           # Authentication routes
│   │   ├── incidents/      # Incident management
│   │   ├── compliance/     # Compliance management
│   │   ├── vulnerabilities/# Vulnerability tracking
│   │   ├── access-logs/    # Access logging
│   │   ├── audit-trail/    # Audit trail
│   │   └── reports/        # Report generation
│   ├── dashboard/          # Main dashboard
│   ├── incidents/          # Incident management UI
│   ├── compliance/         # Compliance UI
│   ├── vulnerabilities/    # Vulnerability UI
│   ├── access-logs/        # Access logs UI
│   ├── audit-trail/        # Audit trail UI
│   ├── reports/            # Reports UI
│   ├── settings/           # User settings
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/             # Reusable UI components
│   ├── sidebar.tsx         # Navigation sidebar
│   ├── protected-layout.tsx# Protected route wrapper
│   └── ui/                 # shadcn/ui components
├── context/                # React context providers
│   └── auth-context.tsx    # Authentication provider
├── lib/                    # Utility functions
│   ├── supabase.ts         # Supabase client
│   ├── auth.ts             # Authentication utilities
│   ├── jwt.ts              # JWT utilities
│   └── utils.ts            # General utilities
├── scripts/                # Database migrations
│   ├── 01-create-tables.sql
│   └── 02-enable-rls.sql
├── public/                 # Static assets
├── IMPLEMENTATION_COMPLETE.md  # Full documentation
├── QUICK_START.md              # Quick start guide
├── DELIVERABLES_CHECKLIST.md   # Feature checklist
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
└── next.config.mjs         # Next.js config
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout and invalidate session
- `GET /api/auth/me` - Get current user info

### Incidents
- `GET /api/incidents` - List all incidents
- `POST /api/incidents` - Create new incident
- `GET /api/incidents/[id]` - Get incident details
- `PUT /api/incidents/[id]` - Update incident
- `DELETE /api/incidents/[id]` - Delete incident

### Compliance
- `GET /api/compliance` - List compliance frameworks
- `POST /api/compliance` - Add compliance framework
- `DELETE /api/compliance/[id]` - Remove framework

### Vulnerabilities
- `GET /api/vulnerabilities` - List vulnerabilities
- `POST /api/vulnerabilities` - Add vulnerability
- `DELETE /api/vulnerabilities/[id]` - Remove vulnerability

### Logs & Reports
- `GET /api/access-logs` - Get access logs
- `GET /api/audit-trail` - Get audit trail
- `POST /api/reports/generate` - Generate PDF report

## Database Schema

### Tables
1. **users** - User accounts and authentication
2. **security_incidents** - Security incidents tracking
3. **compliance_records** - Compliance framework tracking
4. **vulnerabilities** - Vulnerability management
5. **access_logs** - Access and activity logs
6. **security_policies** - Security policy storage
7. **audit_trail** - Comprehensive audit logging

All tables include:
- `id` (UUID primary key)
- `user_id` (FK to users)
- `created_at` (timestamp)
- `updated_at` (timestamp)
- `deleted_at` (soft delete support)

## Usage Examples

### Create an Incident
```typescript
const response = await fetch('/api/incidents', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    title: 'Suspicious login attempt',
    description: 'Multiple failed login attempts detected',
    severity: 'high'
  })
});
```

### Generate Security Report
```typescript
const response = await fetch('/api/reports/generate', {
  method: 'POST',
  credentials: 'include'
});
const blob = await response.blob();
// Download or process PDF
```

### Fetch Incidents
```typescript
const response = await fetch('/api/incidents', {
  credentials: 'include'
});
const incidents = await response.json();
```

## Security Features

- **Authentication**: JWT tokens with secure HTTP-only cookies
- **Password Security**: Bcrypt hashing with salt rounds
- **Database Security**: Row Level Security (RLS) policies
- **Data Protection**: Encrypted connections (HTTPS ready)
- **Audit Logging**: All user actions tracked
- **Input Validation**: Client and server-side validation
- **Error Handling**: Safe error messages without data leakage
- **CORS**: Properly configured for secure cross-origin requests

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Yes |
| `JWT_SECRET` | Secret for JWT signing | Yes |

## Performance Optimizations

- Server-side rendering for fast initial load
- Client-side data fetching with caching
- Optimized images and assets
- CSS minification via Tailwind
- Database indexes on frequently queried fields
- Efficient API response payloads

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add JWT_SECRET
vercel deploy
```

### Deploy to Other Platforms

Works with any Node.js hosting:
- Railway
- Render
- Heroku
- AWS EC2
- DigitalOcean
- etc.

## Testing

### Manual Testing Checklist
- [ ] User registration works
- [ ] User login works
- [ ] Create incident
- [ ] Add compliance framework
- [ ] Add vulnerability
- [ ] Generate PDF report
- [ ] Check audit trail
- [ ] Review access logs
- [ ] Mobile responsiveness
- [ ] Logout functionality

### Running Tests
```bash
# Unit tests (when available)
pnpm test

# E2E tests (when available)
pnpm test:e2e

# Build check
pnpm build
```

## Troubleshooting

### Login Issues
- Verify email format is correct
- Check password is entered correctly
- Ensure account was created
- Clear browser cookies and try again

### Database Connection Issues
- Verify environment variables are set correctly
- Check Supabase project is active
- Ensure database migrations were executed
- Check network connectivity

### PDF Generation Issues
- Ensure you have incidents/vulnerabilities data
- Check network connection is stable
- Verify pdfkit is installed
- Try generating again

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For support, issues, or questions:
1. Check the documentation files
2. Review the troubleshooting section
3. Open an issue on GitHub
4. Contact support team

## Roadmap

### Version 1.1
- [ ] Password change functionality
- [ ] Two-factor authentication
- [ ] Additional report types
- [ ] Email notifications

### Version 1.2
- [ ] Multi-organization support
- [ ] Advanced filtering and search
- [ ] CSV/Excel export
- [ ] Webhook integrations

### Version 1.3
- [ ] API key management
- [ ] Custom dashboards
- [ ] Advanced analytics
- [ ] Machine learning alerts

## Credits

Built with:
- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Supabase](https://supabase.com/)

## Changelog

### Version 1.0.0 (March 24, 2026)
- Initial release
- Full incident management
- Compliance tracking
- Vulnerability management
- Access logs and audit trail
- PDF report generation
- Professional UI with dark theme

---

**SecureStack** - Making enterprise security management simple and effective.

For more information, visit the documentation files included in the project.
