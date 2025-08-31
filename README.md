# Login System - Assignment 4

A full-stack authentication system built with ReactJS frontend, ExpressJS backend, and MongoDB database integration.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **JWT Tokens**: Stateless authentication with JSON Web Tokens
- **Password Security**: Bcrypt hashing for secure password storage
- **Form Validation**: Client and server-side validation
- **Protected Routes**: Route protection based on authentication status
- **Responsive Design**: Modern, mobile-friendly UI
- **MongoDB Integration**: Persistent user data storage
- **Real-time Updates**: Dynamic UI updates based on authentication state

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with CSS variables and animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation

## 📁 Project Structure

```
Assignment4/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── App.js         # Main app component
│   │   ├── App.css        # Global styles
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
├── server.js              # Express server
├── package.json           # Backend dependencies
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **npm** or **yarn** package manager

### Installation

1. **Clone and navigate to the project**
   ```bash
   cd Assignment4
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   npm run install-client
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/login-system
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

5. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # Start MongoDB service
   mongod
   ```

6. **Run the application**

   **Option 1: Run both frontend and backend simultaneously**
   ```bash
   npm run dev
   ```

   **Option 2: Run separately**
   
   Backend (Terminal 1):
   ```bash
   npm run server
   ```
   
   Frontend (Terminal 2):
   ```bash
   npm run client
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 Configuration

### MongoDB Connection

The application connects to MongoDB using the `MONGODB_URI` environment variable. You can:

- Use a local MongoDB instance: `mongodb://localhost:27017/login-system`
- Use MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/login-system`

### JWT Secret

Change the `JWT_SECRET` in production to a strong, unique secret key.

### Port Configuration

The backend runs on port 5000 by default. You can change this via the `PORT` environment variable.

## 📱 Usage

### User Registration

1. Navigate to `/register`
2. Fill in username, email, and password
3. Confirm password
4. Submit the form

### User Login

1. Navigate to `/login`
2. Enter email and password
3. Submit the form
4. Upon successful login, you'll be redirected to the dashboard

### Dashboard

- View your user information
- See system features and statistics
- Logout when done

## 🔒 Security Features

- **Password Hashing**: Passwords are hashed using bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Both client and server-side validation
- **CORS Protection**: Cross-origin resource sharing configuration
- **Environment Variables**: Sensitive data stored in environment variables

## 🧪 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/profile` - Get user profile (protected)

### Health Check
- `GET /api/health` - Server health status

## 🎨 UI Features

- **Responsive Design**: Works on all device sizes
- **Modern Animations**: Smooth transitions and hover effects
- **Accessibility**: Proper focus states and semantic HTML
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during operations

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env` file
   - Verify network access for remote databases

2. **Port Already in Use**
   - Change the port in `.env` file
   - Kill processes using the port

3. **Module Not Found Errors**
   - Run `npm install` in both root and client directories
   - Clear node_modules and reinstall

4. **CORS Issues**
   - Check that the backend is running on the correct port
   - Verify proxy configuration in client/package.json

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in your `.env` file.

## 📚 Learning Resources

- [React Documentation](https://reactjs.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Introduction](https://jwt.io/introduction/)

## 🤝 Contributing

This is an assignment project, but feel free to:
- Report bugs
- Suggest improvements
- Add new features
- Improve documentation

## 📄 License

This project is created for educational purposes as part of Assignment 4.

## 👨‍💻 Author

Student - Assignment 4 Submission

---

**Happy Coding! 🚀**
