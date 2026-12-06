# 🎬 Cineflow – Movie Streaming Platform

Cineflow is a full-stack movie platform where users can explore movies, discover different genres, watch trailers, and access movie links. It also includes an admin dashboard for managing movies, users, and viewing platform statistics.

## ✨ Features

### User Features
- User registration and login with JWT authentication.
- Browse and search movies.
- Filter movies by genre, release year, and language.
- View detailed movie information, posters, and ratings.
- Watch movie trailers and access movie links through YouTube.
- Add and remove movies from a personal watchlist.
- Manage profile and change password.
- Forgot and reset password functionality.

### Admin Features
- Admin dashboard with graphical analytics.
- Add, update, and delete movies.
- Manage registered users.
- View movie statistics, ratings, and genre distribution.
- Monitor recent user registrations and activity.

## 🛠️ Technologies Used

| Frontend | Backend | Database & Tools |
|---|---|---|
| React.js | Node.js | MongoDB |
| Tailwind CSS | Express.js | Mongoose |
| Axios | JWT | Recharts |
| React Router | bcryptjs | Nodemailer |
| Lucide React | REST API | YouTube |

## 📁 Project Structure

```text
Cineflow/
│
├── Backend/
│   ├── src/
│   │   ├── Config/
│   │   ├── Controller/
│   │   ├── Middleware/
│   │   ├── Model/
│   │   └── Routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```
---

## 🔗 Main API Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies` | Get all movies |
| GET | `/api/movies/:id` | Get movie details |
| POST | `/api/movies` | Add a movie |
| PUT | `/api/movies/:id` | Update a movie |
| DELETE | `/api/movies/:id` | Delete a movie |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |
| GET | `/api/watchlist` | Get watchlist |
| GET | `/api/dashboard/stats` | Get dashboard statistics |

*Protected routes require JWT authentication. Admin operations require admin authorization.*

## 🔐 Authentication and Security

- JWT-based user authentication.
- Password hashing using bcryptjs.
- Protected routes and admin authorization.
- Password reset through email verification.
- Single-device login session management.

## 📊 Admin Dashboard

The admin dashboard provides:
- Total movies and registered users.
- Average movie rating.
- Featured movie statistics.
- Active users and new registrations.
- Genre distribution chart.
- Movie release year chart.
- Recent movies and user registrations.

## ⚠️ Disclaimer

Cineflow is developed for educational and learning purposes only. Movie titles, posters, images, trailers, videos, and other third-party content belong to their respective copyright owners. Cineflow does not claim ownership of such content.

## 👨‍💻 Author

Developed as a full-stack web development project using React.js, Node.js, Express.js, and MongoDB.

---

**Cineflow – Discover. Explore. Enjoy. 🎬**