# FitBoat Gym Management System - PRD
## Product Requirements Document

**Product**: Gym Management Control Panel  
**Version**: 1.0  
**Date**: May 19, 2026

---

## 1. Overview

A comprehensive gym management system that provides business owners and managers with tools to manage memberships, members, fitness plans, payments, staff, and detailed analytics.

---

## 2. Core Modules

### 2.1 Dashboard
**Purpose**: Quick overview of gym operations  
**Key Metrics**:
- Active Members (count)
- Today Plan Expiry (count)
- Today Collection (INR amount)
- Week Collection (INR amount)
- Pending Balance (INR amount)
- Today Renewal (count)
- Month Renewal (count)
- Member Present (count)

**Widgets**:
- Collection vs Expenses Chart (monthly view)
- Membership Expiries Tab
- Membership Overdues Tab
- Birthdays & Anniversaries section
- Quick stats cards with icons

---

### 2.2 Members Management
**Purpose**: Manage gym members/users  
**Features**:
- View all members
- Active members list
- Inactive members list
- Member profile with details
- Add/Edit member information
- Filter and search functionality
- Member status tracking

**Member Information**:
- Name, Email, Phone
- Membership type
- Join date
- Expiry date
- Payment status
- Contact details

---

### 2.3 Memberships
**Purpose**: Manage membership plans and versions  
**Features**:
- All Memberships view
- Master Memberships management
- Membership versions
- Create/Edit membership plans
- Pricing details
- Duration (daily, monthly, yearly)
- Benefits per plan
- Referral program tracking

**Membership Details**:
- Plan name
- Duration
- Price
- Active status
- Member count

---

### 2.4 Reports
**Purpose**: Generate business insights and reports  
**Features**:
- Collection reports
- Member analytics
- Revenue reports
- Attendance reports
- Performance metrics
- Export/Download reports
- Date range filtering

---

### 2.5 Finance/Billing
**Purpose**: Track payments and financial data  
**Features**:
- Payment collection tracking
- Pending payments/balance
- Invoice generation
- Payment history
- Collection vs Expenses analysis
- Monthly/yearly revenue tracking
- Payment methods
- Refund management

---

### 2.6 Diet Plans
**Purpose**: Manage nutrition plans for members  
**Features**:
- Create/Edit diet plans
- Assign plans to members
- Dietary preferences
- Meal planning
- Nutrition tracking
- Diet plan library

---

### 2.7 Workout Plans
**Purpose**: Manage fitness training programs  
**Features**:
- Create/Edit workout plans
- Exercise library
- Assign plans to members
- Workout tracking
- Progress monitoring
- Different intensity levels

---

### 2.8 Insights/Analytics
**Purpose**: Data analysis and visualization  
**Features**:
- Member growth trends
- Revenue analytics
- Attendance patterns
- Performance dashboards
- Charts and graphs
- Custom reports

---

### 2.9 Leads Management
**Purpose**: Track potential customers  
**Features**:
- Lead tracking
- Lead source tracking
- Conversion tracking
- Follow-up management
- Lead status updates

---

### 2.10 Staff Management
**Purpose**: Manage gym staff  
**Features**:
- Staff directory
- Role assignment
- Performance tracking
- Schedule management
- Access control

---

### 2.11 Messaging
**Purpose**: Communication with members  
**Features**:
- Send messages/notifications
- SMS/Email capabilities
- Bulk messaging
- Template messages
- Message history

---

### 2.12 Member App Integration
**Purpose**: Mobile app interface management  
**Features**:
- Member app settings
- Push notification management
- App features configuration

---

### 2.13 Settings
**Purpose**: System configuration  
**Features**:
- Account settings
- Business information
- User preferences
- Notification settings
- Payment gateway setup
- Backup/Data management

---

## 3. Technical Architecture

### 3.1 Frontend
- **Framework**: React 18+ with Next.js
- **UI Components**: Material-UI / Custom components
- **State Management**: Redux/Context API
- **Charts**: Chart.js / Recharts
- **Styling**: Tailwind CSS + CSS Modules

### 3.2 Backend (Reference)
- **API**: RESTful endpoints
- **Authentication**: JWT token-based
- **Database**: SQL-based (MySQL/PostgreSQL)
- **Currency**: INR (Indian Rupees)

### 3.3 Features
- Real-time dashboards
- Data export (PDF, Excel)
- Advanced filtering and search
- Role-based access control
- Responsive design
- Mobile-friendly interface

---

## 4. User Types
1. **Admin/Owner**: Full system access
2. **Manager**: Limited admin capabilities
3. **Trainer**: View assigned members and plans
4. **Member**: Member app interface

---

## 5. Design System

### Colors
- **Primary**: Teal/Dark Green (#1B7F7E)
- **Accent**: Red (alerts/warnings)
- **Secondary**: Grays for UI
- **Text**: Dark gray for primary, light gray for secondary
- **Background**: White/Light gray

### Typography
- **Headlines**: Bold, clear hierarchy
- **Body**: Clean, readable sans-serif
- **Interactive**: Clear hover states

### Components
- Cards with icons for key metrics
- Charts for data visualization
- Tables for lists
- Modal dialogs for forms
- Navigation breadcrumbs
- Search and filter bars

---

## 6. Key Features to Implement

✅ Dashboard with KPIs  
✅ Member CRUD operations  
✅ Membership plan management  
✅ Financial tracking  
✅ Reporting and analytics  
✅ Notifications/Messaging  
✅ Staff management  
✅ Diet and workout plans  
✅ Lead tracking  
✅ Settings/Configuration  
✅ Mobile responsiveness  
✅ Data export capabilities  

---

## 7. Success Metrics

- System uptime: 99.9%
- Page load time: <2 seconds
- Support for 1000+ members
- Real-time data updates
- Secure data handling

---

## 8. Timeline

- Phase 1: Core modules (Dashboard, Members, Memberships)
- Phase 2: Finance and Reporting
- Phase 3: Plans and Analytics
- Phase 4: Advanced features (Messaging, Lead Management)
- Phase 5: Mobile app integration and Polish
