crud-app/
│
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── assets/                  # Images, icons, fonts
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Layout.jsx
│   │   │   ├── ui/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Table.jsx
│   │   │   │   └── StatCard.jsx
│   │   │   └── users/
│   │   │       ├── UserTable.jsx
│   │   │       ├── UserForm.jsx
│   │   │       └── UserModal.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Main dashboard with stats
│   │   │   ├── Users.jsx            # Users CRUD page
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js               # Axios API calls
│   │   ├── hooks/
│   │   │   └── useUsers.js          # Custom hook for user data
│   │   ├── context/
│   │   │   └── AppContext.jsx       # Global state
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/                          # Node + Express Backend
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   └── userController.js        # CRUD logic
│   ├── models/
│   │   └── User.js                  # Mongoose schema
│   ├── routes/
│   │   └── userRoutes.js            # API routes
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── .env                         # PORT, MONGO_URI
│   ├── server.js                    # Entry point
│   └── package.json
│
└── README.md