# InstaLight

A full-stack photo sharing app built as part of my MERN stack learning journey.

Live demo: [add link after deploying]

---

## Features

- Register and log in with JWT authentication
- Upload photos with captions (stored on ImageKit)
- Pinterest-style masonry feed
- Like posts
- Delete your posts
- Edit your profile (username + bio)
- Profile page with your personal photo grid
- Protected routes — only logged-in users can access the app

---

## Tech stack

**Frontend** — React, Tailwind CSS, Axios, React Router, React Toastify

**Backend** — Node.js, Express, MongoDB, Mongoose, Multer, bcrypt, JWT

**Storage** — ImageKit

---

## Folder structure

instalight/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   └── .env
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── services/
│   └── .env
├── .gitignore
└── README.md
---

## Running locally

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

PORT=3000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
IMAGEKIT_PRIVATE_KEY=your_key
CLIENT_URL=http://localhost:5173
```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file:

VITE_API_URL=http://localhost:3000/api

```bash
npm run dev
```

---

## Screenshots

![Home](screenshots/home.png)
![Feed](screenshots/feed.png)
![Profile](screenshots/profile.png)

---

## Author

Vijaya Khavnekar