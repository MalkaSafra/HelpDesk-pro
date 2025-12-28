# 🎫 Help Desk System

A modern, full-stack help desk ticketing system built with React, TypeScript, and Node.js.

## 📋 Overview

This Help Desk System is a comprehensive support ticket management platform that enables organizations to efficiently handle customer support requests. The system provides role-based access control with three distinct user roles, each with specific capabilities and interfaces.

### Key Features

- 🎯 **Role-Based Access Control** - Three user roles with specific permissions
- 🎫 **Ticket Management** - Create, view, update, and delete support tickets
- 📊 **Priority & Status Tracking** - Organize tickets by priority and status
- 💬 **Comment System** - Add comments and updates to tickets
- 🔍 **Advanced Filtering** - Sort and filter tickets by multiple criteria
- 📱 **Responsive Design** - Modern UI built with Material-UI
- ✅ **Form Validation** - Comprehensive input validation for all forms
- 🔐 **Secure Authentication** - JWT-based authentication system

---

## 👥 User Roles

### 1. 👨‍💼 Admin
**Full system control and management capabilities**

**Capabilities:**
- ✅ View and manage all tickets in the system
- ✅ Create users
- ✅ Assign tickets to agents
- ✅ Change ticket status and priority
- ✅ Access user management panel
- ✅ Filter and sort all tickets

**Dashboard Features:**
- User Management table with detailed information
- Ticket Management with advanced filtering
- Sidebar with sort and filter options
- User creation modal with validation

---

### 2. 🧑‍💻 Agent
**Handles assigned support tickets**

**Capabilities:**
- ✅ View tickets assigned to them
- ✅ Update ticket status (Open → In Progress → Closed)
- ✅ Add comments to tickets
- ✅ Filter and sort assigned tickets
- ✅ View ticket statistics (Pending, In Progress, Completed)
- ❌ Cannot create or delete tickets
- ❌ Cannot assign tickets to other agents

**Dashboard Features:**
- Agent Panel with sidebar
- Statistics cards showing ticket breakdown
- Advanced filtering by priority and status
- Ticket list with detailed information

---

### 3. 👤 Customer
**Creates and tracks support requests**

**Capabilities:**
- ✅ Create new support tickets
- ✅ View their own tickets
- ✅ Add comments to their tickets
- ✅ Track ticket status and updates
- ❌ Cannot see other customers' tickets
- ❌ Cannot change ticket status
- ❌ Cannot delete tickets

**Dashboard Features:**
- Create New Ticket button with form
- View all personal tickets
- Add comments to tickets
- Ticket status tracking

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Material-UI (MUI)** - Component library
- **React Router** - Navigation
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **SQLite** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd help-desk
```

#### 2. Setup Backend (API)

```bash
# Navigate to API directory
cd helpdesk-api-main

# Install dependencies
npm install

# Build TypeScript
npm run build

# Start the server
npm run dev
```

The API will run on **http://localhost:4000**

#### 3. Setup Frontend (Client)

Open a new terminal:

```bash
# Navigate to client directory
cd helpdesk-client/helpdesk-client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The client will run on **http://localhost:5173** (or another port if 5173 is in use)

---

## 📁 Project Structure

```
help-desk/
├── helpdesk-api-main/          # Backend API
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   ├── services/           # Business logic
│   │   ├── repositories/       # Database access
│   │   ├── middleware/         # Auth, error handling
│   │   ├── models/             # Data models
│   │   └── routes/             # API routes
│   ├── data/
│   │   └── app.db             # SQLite database
│   └── package.json
│
└── helpdesk-client/
    └── helpdesk-client/        # Frontend React App
        ├── src/
        │   ├── components/     # Reusable components
        │   ├── pages/          # Page components
        │   ├── context/        # React Context & hooks
        │   ├── services/       # API calls
        │   ├── guards/         # Route protection
        │   ├── utils/          # Utility functions
        │   └── types/          # TypeScript types
        └── package.json
```

---

## 🔐 Default Users

The system comes with pre-configured users for testing:

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | password| Admin |
| agent@example.com | password| Agent |
| customer@example.com | password| Customer |

---

## 🎨 Features in Detail

### Ticket Management
- **Create Tickets** - Customers can create tickets with subject, description, and priority
- **Assign Tickets** - Admins can assign tickets to specific agents
- **Status Updates** - Track ticket progress (Open → Closed)
- **Comments** - Add updates and communication on tickets
- **Delete Tickets** - Admins can delete tickets (with confirmation)

### Filtering & Sorting
- **Sort by:** Date, Priority, Status
- **Filter by:** Priority Level (Low/Medium/High), Status (Open/Closed)
- **Order:** Ascending or Descending
- **Reset Filters** - Quick reset to default view

### Form Validation
All forms include comprehensive validation:
- **Name:** 2-50 characters, letters and spaces only
- **Email:** Valid email format, max 100 characters
- **Password:** Minimum 6 characters
- Real-time validation feedback
- Helper text and error messages

### User Interface
- **Modern Design** - Clean, professional Material-UI components
- **Responsive** - Works on desktop, tablet, and mobile
- **Loading States** - Skeleton screens and spinners
- **Error Handling** - User-friendly error messages
- **Empty States** - Helpful messages when no data exists

---

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Tickets
- `GET /api/tickets` - Get all tickets (filtered by role)
- `GET /api/tickets/:id` - Get single ticket
- `POST /api/tickets` - Create new ticket
- `PATCH /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

### Comments
- `GET /api/tickets/:id/comments` - Get ticket comments
- `POST /api/tickets/:id/comments` - Add comment

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user

### Statuses & Priorities
- `GET /api/statuses` - Get all statuses
- `GET /api/priorities` - Get all priorities

---

## 📝 Development Scripts

### Backend
```bash
npm run dev        # Start development server with hot reload
npm run build      # Build TypeScript to JavaScript
npm start          # Start production server
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

---

## 🐛 Troubleshooting

### Port Already in Use
If you see "Port already in use" error:
- Backend: Change port in `helpdesk-api-main/src/index.ts`
- Frontend: Vite will automatically use another port

### Database Issues
If database errors occur:
```bash
cd helpdesk-api-main
npm run reset-db   # Reset database (if script exists)
```

### Clear Browser Cache
If you see old data:
- Press `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)
- Or clear browser cache in DevTools

---

## 🔮 Future Enhancements

Potential features for future versions:
- 📧 Email notifications
- 📎 File attachments
- 🔔 Real-time updates (WebSockets)
- 📊 Advanced analytics dashboard
- 🌐 Multi-language support
- 🎨 Theme customization
- 📱 Mobile app

---

## 📄 License

This project is for educational purposes.

---

## 👨‍💻 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code documentation
3. Contact the development team

---

**Built with ❤️ using React, TypeScript, and Material-UI**

