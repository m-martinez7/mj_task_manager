# MJ – Task Manager

A complete, production-ready web application for task management with authentication, real-time updates, and a modern dark UI.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected routes
- Secure password hashing with bcrypt

### Task Management
- Create, read, update, delete tasks
- Task fields: title, description, priority, status, due date
- Search by title/description
- Filter by status and priority
- Sort by due date or creation date

### Dashboard
- Real-time task statistics
- Pie charts for task visualization by status and priority
- Responsive layout

### Calendar View
- Monthly calendar display
- Task due date visualization
- Interactive date selection
- Task details for selected dates

### UI/UX
- Dark modern theme with purple, black, navy, and pink colors
- Fully responsive design
- Smooth animations and transitions
- Mobile-friendly navigation

## Tech Stack

### Backend
- **Node.js** + **Express** - REST API server
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Joi** - Input validation
- **JSON files** - Data persistence (no database required)
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate limiting** - API protection

### Frontend
- **React** + **TypeScript** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **date-fns** - Date utilities

## Project Structure

```
mj-task-manager/
├── server/                 # Backend API
│   ├── src/
│   │   ├── app.js         # Express app setup
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Authentication middleware
│   │   ├── routes/        # API routes
│   │   └── services/      # Business logic
│   ├── data/              # JSON data files
│   └── package.json
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── App.tsx        # Main app component
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd mj-task-manager/server
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The API server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd mj-task-manager/client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The React app will run on `http://localhost:3000`

### Environment Variables

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Create a `.env` file in the server directory:

```env
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
CLIENT_URL=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/stats` - Get task statistics

### Health Check
- `GET /api/health` - Server health check

## Data Models

### User
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@example.com",
  "password": "hashed_password",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Task
```json
{
  "id": 1,
  "title": "Complete project",
  "description": "Finish the task manager project",
  "priority": "high",
  "status": "in_progress",
  "dueDate": "2024-01-15T00:00:00.000Z",
  "ownerUserId": 1,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Security headers with Helmet
- Input validation with Joi
- Protected routes for authenticated users

## Development

### Running in Development Mode

1. Start the backend server:
```bash
cd server && npm run dev
```

2. Start the frontend development server:
```bash
cd client && npm run dev
```

3. Open `http://localhost:3000` in your browser

### Building for Production

#### Backend
```bash
cd server
npm start
```

#### Frontend
```bash
cd client
npm run build
```

## Default User

The application comes with a default admin user:
- Email: `admin@example.com`
- Password: `admin123`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
