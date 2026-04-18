# HR Dashboard

A modern, responsive frontend HR management dashboard built with React, Redux, and Tailwind CSS.

> **Note:** This is a **frontend-only project**. It does not include a backend API or database integration. All data is managed through mock data and Redux state management for demonstration purposes.

## Features

### 🔐 Authentication
- **Role-based access control** with Admin and Employee roles
- **Secure login page** with role-based redirects
- **Protected routes** to ensure authorized access

### 👥 Employee Management
- **Employee table** with sorting and filtering capabilities
- **Employee profiles** with detailed information
- **Department-wise organization** of employees
- **Employee statistics** and overview

### 📅 Attendance Management
- **Attendance calendar** for tracking daily attendance
- **Attendance records** with multiple status options (Present, Absent, Leave, Half Day)
- **Attendance statistics** and summaries
- **Daily attendance summaries** showing present/absent counts
- **Attendance filtering** by date range and status

### 🗓️ Leave Management
- **Leave request submission** for employees
- **Leave request approvals** for administrators
- **Leave balance tracking** with leave type breakdown
- **Leave history** and status tracking
- **Multiple leave types support** (Sick Leave, Casual Leave, Earned Leave, etc.)
- **Leave status management** (Pending, Approved, Rejected)

### 📊 Dashboard Analytics
- **Admin dashboard** with key HR metrics
- **Employee dashboard** with personal statistics
- **Visual charts and cards** for data representation
- **Quick view modals** for detailed information
- **Stat cards** showing important metrics

### 🎨 User Interface
- **Responsive design** that works on desktop and mobile devices
- **Dark/Light mode support** (via Tailwind CSS)
- **Intuitive navigation** with sidebar and topbar
- **Reusable UI components** (buttons, badges, inputs, modals, etc.)
- **Filter bars** for advanced data filtering
- **Empty states** for better UX

### ⚙️ Admin Features
- **Full system overview** with comprehensive statistics
- **Employee management** and monitoring
- **Attendance management** and oversight
- **Leave request approvals** and rejections
- **Department management**

### 👤 Employee Features
- **Personal dashboard** with key statistics
- **Submit leave requests**
- **View leave balance** and history
- **Check personal attendance** records
- **View assigned information**

## Tech Stack

- **React** - UI library
- **Redux & Redux Toolkit** - State management
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling
- **PostCSS** - CSS processing
- **JavaScript (ES6+)** - Programming language

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── layout/         # Layout components (Admin, Employee, Sidebar, Topbar)
│   ├── shared/         # Shared components (Tables, Cards, Calendar)
│   └── ui/             # UI components (Button, Input, Badge, etc.)
├── features/           # Redux slices and selectors
│   ├── auth/           # Authentication
│   ├── employees/      # Employee management
│   ├── attendance/     # Attendance management
│   └── leaves/         # Leave management
├── pages/              # Page components
│   ├── LoginPage.jsx
│   ├── admin/          # Admin pages
│   └── employee/       # Employee pages
├── hooks/              # Custom React hooks
├── constants/          # Constants and mock data
├── utils/              # Utility functions
├── router/             # Route configuration
├── store/              # Redux store setup
└── styles/             # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd HR-dashboard
```

2. Install dependencies:
```bash
npm install
```

### Running the Project

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Build for Production

Create an optimized production build:
```bash
npm run build
```

## Mock Data

This project uses mock data for demonstration purposes. All employee, attendance, and leave data is defined in the `src/constants/mockData/` directory and managed through Redux state.

### Default Login Credentials

**Admin:**
- Username: admin
- Password: admin123

**Employee:**
- Username: employee
- Password: employee123

## Important Notes

⚠️ **Frontend Only**: This project is designed as a frontend demonstration. To use in production, you will need to:

1. **Integrate a backend API** for data persistence
2. **Setup a database** (SQL or NoSQL) for storing:
   - Employee information
   - Attendance records
   - Leave requests
   - User authentication data
3. **Implement real authentication** with JWT tokens or similar
4. **Replace mock data** with actual API calls
5. **Add proper error handling** for API failures
6. **Implement validation** on both frontend and backend

## Future Enhancements

- Backend API integration
- Real database implementation
- Advanced reporting and analytics
- Email notifications for leave approvals
- Calendar integration
- Export functionality (PDF, Excel)
- Multi-language support
- Accessibility improvements

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please refer to the project documentation or create an issue in the repository.
