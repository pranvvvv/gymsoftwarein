# FitBoat Modern - Modern Gym Management System

A production-ready, beautifully designed gym management system built with React, Next.js, TypeScript, and Tailwind CSS. Inspired by the FitBoat platform with premium design aesthetics applied using the frontend-design skill.

## 🎯 Features

### Core Modules
- ✅ **Dashboard** - Real-time KPIs and metrics
- ✅ **Members Management** - Add, edit, manage members
- ✅ **Memberships** - Create and manage plans
- ✅ **Finance** - Track payments and revenue
- ✅ **Reports** - Generate business insights
- ✅ **Diet Plans** - Nutrition management
- ✅ **Workout Plans** - Training programs
- ✅ **Staff Management** - Employee tracking
- ✅ **Messaging** - SMS/Email campaigns
- ✅ **Leads Management** - Prospect tracking
- ✅ **Analytics** - Deep insights
- ✅ **Settings** - System configuration

## 🎨 Design Philosophy

**Frontend-Design Skill Applied:**
- **Bold Aesthetic Direction**: Teal/primary green gradient with modern minimalism
- **Premium Typography**: Clear hierarchy with distinctive fonts
- **High-Impact Visuals**: Smooth animations, glass morphism effects
- **Context-Aware Design**: Every component serves a purpose
- **Intentional Color Palette**: Dominant teal with strategic accents
- **Production Grade**: No generic AI aesthetics

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ or higher
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd fitboat-modern

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
# Edit .env.local with your API endpoints

# Run development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Default Credentials
- **Username**: 6304308774
- **Password**: pranav123

## 📁 Project Structure

```
fitboat-modern/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable components
│   │   ├── Layout.tsx    # Main layout with navigation
│   │   └── Card.tsx      # Reusable card component
│   ├── pages/            # Next.js pages (routes)
│   │   ├── index.tsx     # Login page
│   │   ├── dashboard.tsx # Dashboard
│   │   ├── members.tsx   # Members page
│   │   ├── memberships.tsx
│   │   ├── finance.tsx
│   │   ├── reports.tsx
│   │   ├── diet-plans.tsx
│   │   ├── workout-plans.tsx
│   │   ├── staff.tsx
│   │   ├── messaging.tsx
│   │   ├── leads.tsx
│   │   ├── insights.tsx
│   │   ├── member-app.tsx
│   │   ├── settings.tsx
│   │   └── _app.tsx
│   ├── styles/           # Global styles
│   ├── types/            # TypeScript types
│   ├── lib/              # Utilities
│   └── store/            # State management (Zustand)
├── tailwind.config.js    # Tailwind config
├── tsconfig.json         # TypeScript config
├── next.config.js        # Next.js config
└── package.json          # Dependencies
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+
- **UI Library**: React 18+
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Heroicons
- **Animations**: Framer Motion
- **Notifications**: React Hot Toast

## 🎯 Available Pages

| Page | URL | Purpose |
|------|-----|---------|
| Login | `/` | Authentication |
| Dashboard | `/dashboard` | Overview & KPIs |
| Members | `/members` | Member management |
| Memberships | `/memberships` | Plan management |
| Finance | `/finance` | Payment tracking |
| Reports | `/reports` | Business reports |
| Diet Plans | `/diet-plans` | Nutrition plans |
| Workout Plans | `/workout-plans` | Training programs |
| Staff | `/staff` | Employee management |
| Messaging | `/messaging` | Communications |
| Leads | `/leads` | Prospect tracking |
| Insights | `/insights` | Analytics |
| Member App | `/member-app` | App settings |
| Settings | `/settings` | System config |

## 🎨 Color Scheme

```
Primary: Teal (#14b8a6, #0d9488)
Accent: Pink (#ec4899)
Success: Green
Warning: Yellow
Error: Red
Neutral: Grays
```

## 📊 Dashboard Features

- **KPI Cards**: 8 real-time metrics
- **Charts**: Collection vs Expenses bar chart
- **Pie Chart**: Membership distribution
- **Line Chart**: Revenue trends
- **Quick Stats**: Expirations, birthdays, renewals
- **Status Indicators**: Color-coded alerts

## 👥 Member Management

- Search & filter functionality
- Status tracking (active/inactive)
- Membership type display
- Expiry date tracking
- Pending balance visualization
- Quick member profile access

## 💳 Membership Plans

- Plan card display with pricing
- Benefits list per plan
- Active member count
- Plan management interface
- Referral program tracking
- Master membership configuration

## 💰 Finance Module

- Revenue tracking
- Expense management
- Transaction history
- Payment method tracking
- Net profit calculation

## 🎓 Diet & Workout Plans

- Customizable meal plans
- Exercise library
- Difficulty levels
- Calorie tracking
- Nutrition macros
- Member assignment

## 📱 Staff Management

- Staff directory
- Role assignment
- Contact information
- Performance tracking
- Salary management

## 📧 Messaging

- SMS campaigns
- Email broadcasting
- Push notifications
- Message templates
- Recipient filtering
- Delivery tracking

## 🎯 Lead Management

- Lead source tracking
- Status pipeline
- Follow-up scheduling
- Conversion tracking
- Lead history

## 📈 Analytics & Reports

- Member growth trends
- Revenue analytics
- Attendance patterns
- Performance metrics
- Custom reports
- Data export (PDF, Excel)

## 🔒 Security Features

- JWT authentication
- Role-based access control
- Secure password handling
- Data encryption
- API security

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables
```
NEXT_PUBLIC_API_URL=https://your-api.com
DATABASE_URL=your-database-connection
JWT_SECRET=your-jwt-secret
```

### Recommended Hosting
- Vercel (easiest for Next.js)
- AWS Amplify
- DigitalOcean
- Railway
- Netlify

## 📝 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Real-time notifications
- [ ] Video tutorials
- [ ] Social media integration
- [ ] AI-powered recommendations
- [ ] Advanced analytics dashboard
- [ ] API webhook system
- [ ] Third-party integrations
- [ ] Member portal
- [ ] Wearable device integration

## 🐛 Common Issues

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - Free to use for commercial projects

## 👨‍💻 Support

For issues or questions, please contact: support@fitboat-modern.com

---

**Built with ⚡ Premium Design | Powered by Frontend-Design Skill**

*Last Updated: May 19, 2026*
