# InstaLight

A full-stack photo sharing app built as part of my MERN stack learning journey.

🔗 Live demo: https://insta-light-mini-project.vercel.app

---

## Screenshots

### Home
![Home](Screenshots/home.png)

### Feed
![Feed](Screenshots/feed.png)

### Profile
![Profile](Screenshots/profile.png)

---

## Features

- Register and log in with JWT authentication
- Upload photos with captions (stored on ImageKit)
- Pinterest-style masonry feed
- Like posts
- Delete your own posts (from profile)
- Edit your profile (username + bio)
- Profile page with your personal photo grid
- Protected routes — only logged-in users can access the app

---

## Tech stack

**Frontend** — React, Tailwind CSS, Axios, React Router, React Toastify

**Backend** — Node.js, Express, MongoDB, Mongoose, Multer, bcrypt, JWT

**Storage** — ImageKit

**Deployed on** — Vercel (frontend) · Render (backend)

---

## Folder structure

Insta_light/
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── services/
│   ├── .env
│   ├── package.json
│   └── server.js
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── .env
│   ├── index.html
│   └── package.json
├── Screenshots/
├── .gitignore
└── README.md
---

## Running locally

### Backend

```bash
cd Backend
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
cd Frontend
npm install
```

Create a `.env` file:

VITE_API_URL=http://localhost:3000/api

```bash
npm run dev
```

---

## Author

Vijaya Khavnekar · [GitHub](https://github.com/ViJaya-kh22)