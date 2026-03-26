# 📸 InstaLite — Mini Instagram Clone

A full-stack Instagram-like web app where users can upload images with captions and view them in a responsive Pinterest-style feed.

---

## 🚀 Preview

### 📰 Feed Page

![Feed](./screenshots/feed.png)

### 📤 Create Post

![home](./screenshots/home.png)

> 📌 Add your screenshots inside a `/screenshots` folder

---

## ✨ Features

* 📤 Upload post (image + caption)
* 🖼️ Cloud image storage (ImageKit)
* 📰 Dynamic feed from backend
* 🎨 Responsive Pinterest-style layout
* ⚡ Full stack integration (React + Express)

---

## 🛠️ Tech Stack

**Frontend**

* React.js
* Tailwind CSS
* Axios

**Backend**

* Node.js
* Express.js
* Multer
* ImageKit

---

## 📁 Folder Structure

```id="sk6i3l"
instalite/
│
├── frontend/
│   ├── src/
│   │   ├── components/pages/
│   │   │   ├── Feed.jsx
│   │   │   └── CreatePost.jsx
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── services/
│   │   └── storage.service.js
│   ├── app.js
│   └── package.json
│
├── screenshots/
│   ├── feed.png
│   └── create.png
│
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```id="e4w8az"
git clone https://github.com/ViJaya-kh22/InstaLight_Mini_Project.git
```

---

### 2️⃣ Backend Setup

```id="0b6d8r"
cd backend
npm install
```

Create `.env` file:

```id="0q4m8v"
IMAGEKIT_PUBLIC_KEY=your_key
IMAGEKIT_PRIVATE_KEY=your_key
IMAGEKIT_URL_ENDPOINT=your_url
```

Run backend:

```id="g63r8o"
npm start
```

---

### 3️⃣ Frontend Setup

```id="7yq5gq"
cd frontend
npm install
npm run dev
```

---

## 🌐 API Endpoints

* `POST /create-post` → Upload post
* `GET /posts` → Fetch posts

---

## ⚠️ Important Notes

* `.env` file is excluded from GitHub for security
* Never expose ImageKit private key
* Add file size & type validation in production

---

## 🚀 Future Improvements

* 🔐 Authentication system
* ❤️ Like & comment feature
* 📌 Save posts
* 🔄 Infinite scroll

---

## 👨‍💻 Author

* Vijaya khavnekar

---

## ⭐ Support

If you like this project, give it a star ⭐ on GitHub!
