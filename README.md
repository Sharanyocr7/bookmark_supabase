# 🔖 Smart Bookmark Manager (Next.js + Supabase + Google OAuth)

## 🚀 Project Overview

**Smart Bookmark Manager** is a full-stack web application that allows users to securely store, manage, and access bookmarks from anywhere.
It integrates modern authentication, cloud database storage, real-time updates, and seamless deployment to provide a scalable bookmark management solution.

This project demonstrates full-stack engineering skills including authentication workflows, database security, cloud deployment, and modern frontend architecture.

---

## ✨ Key Features

### 🔐 Authentication

* Google OAuth login via Supabase Auth
* Secure session handling
* No password storage required

### 📌 Bookmark Management (CRUD)

* Add bookmarks (title + URL)
* View saved bookmarks instantly
* Delete bookmarks
* Persistent cloud storage

### ⚡ Real-Time Updates

* Database changes sync automatically
* Supabase Realtime integration

### 🛡 Database Security

* Row Level Security (RLS) enabled
* Users can only access their own bookmarks

### 🌍 Cloud Deployment

* Frontend deployed on Vercel
* Backend powered by Supabase (PostgreSQL + Auth + Realtime)

---

## 🧠 Tech Stack

### Frontend

* Next.js (React framework)
* TypeScript
* Tailwind CSS
* Client-side routing

### Backend / Cloud Services

* Supabase PostgreSQL Database
* Supabase Authentication (Google OAuth)
* Supabase Realtime subscriptions

### Deployment & DevOps

* Vercel hosting
* Environment variables configuration
* CI/CD deployment pipeline

---

## 📂 Project Architecture

```
Next.js Frontend
      │
      ▼
Supabase Auth → Database (PostgreSQL)
      │
      ▼
Realtime Updates
      │
      ▼
Vercel Deployment
```

---

## ⚠️ Challenges Faced & Solutions

### 1️⃣ OAuth Configuration Issues

* Initial login failures due to incorrect redirect URLs.
* Fixed by configuring matching callback URLs in both:

  * Google Cloud Console
  * Supabase Auth settings.

### 2️⃣ Deployment Environment Variables

* Vercel build initially failed (`supabaseUrl is required`).
* Resolved by adding environment variables:

  * `NEXT_PUBLIC_SUPABASE_URL`
  * `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### 3️⃣ Database Security Policies

* Implementing Row Level Security required careful policy setup.
* Ensured each user accesses only their bookmarks.

### 4️⃣ Real-time Sync Setup

* Required enabling database publications in Supabase.
* Configured realtime subscriptions correctly.

---

## 🎯 Learning Outcomes

This project strengthened my understanding of:

* Full-stack cloud application development
* OAuth authentication integration
* Database security policies (RLS)
* Real-time data synchronization
* Production deployment workflows
* Environment configuration best practices

---

## 🔮 Future Improvements

* AI-based bookmark categorization
* Bookmark tagging & folders
* Search functionality
* Browser extension integration
* Mobile responsive optimization
* Analytics dashboard

---

## ⚙️ Local Setup Instructions

### 1️⃣ Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/bookmark_supabase.git
cd bookmark_supabase
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4️⃣ Run development server

```bash
npm run dev
```

---

## 🌐 Live Deployment

Deployed on **Vercel** with Supabase backend.
(Replace with your deployed URL)

---

## 👨‍💻 Author

**Sharanyo Chatterjee**
Information Science & Engineering Student
AI / Full-Stack Developer

* GitHub: https://github.com/Sharanyocr7
* LinkedIn: https://linkedin.com/in/sharanyo-chatterjee

---

## 📜 License

This project is open-source and available for learning and demonstration purposes.

---

⭐ If you find this project useful, feel free to star the repository!

