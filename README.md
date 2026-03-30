# KajKori - Freelance Marketplace

A modern, responsive **Freelance Marketplace** web application built with **React**, **Tailwind CSS**, **React Router**, and **Firebase Authentication**. This platform allows clients to post projects and freelancers to browse, filter, and bid on tasks in an interactive workspace.

**Live Demo:** [Click here](https://freelance-marketplace-frontend-lemon.vercel.app/)

---

## Features

* **Home Page** – Hero search, trending task carousel, service categories, featured tasks by deadline, and testimonials.
* **Add Task** – Interactive task creation studio with live preview card, deadline selection, and budget range validation.
* **Browse Tasks** – Keyword search, category filter, max-budget slider, sorting (`Newest`, `Budget`, `Most Proposals`), and quick bid modal.
* **Task Details (`/tasks/:id`)** – Dedicated task overview page with client rating, required skills, and proposal submission form.
* **My Workspace (`/my-tasks`)** – Dual Freelancer & Client dashboard for tracking/withdrawing submitted bids, editing posted tasks, hiring applicants, and marking tasks completed.
* **Profile Settings (`/profile`)** – Protected route (`PrivateRoute`) for viewing workspace metrics and updating display name & headline.
* **Authentication (`/sign-in`, `/sign-up`)** – Email/password and Google sign-in via Firebase Auth with local session persistence.
* **Dark & Light Mode** – Persistent theme toggle in the responsive navigation bar.

---

## Tech Stack

* **Frontend:** React 19, React Router v7, Zustand
* **Styling:** Tailwind CSS v4
* **Icons:** Lucide React, React Icons, FontAwesome
* **Auth & HTTP:** Firebase Authentication, Axios
* **Deployment:** Vercel

---

## Folder Structure

```
src/
├── Components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Carousel.jsx
│   ├── PrivateRoute.jsx
│   ├── LoadingSpinner.jsx
│   ├── BackToTopButton.jsx
│   ├── ScrollToTop.jsx
│   └── RouteTitle.jsx
├── Pages/
│   ├── Home.jsx
│   ├── AddTask.jsx
│   ├── BrowseTask.jsx
│   ├── TaskDetails.jsx
│   ├── MyTask.jsx
│   ├── Profile.jsx
│   ├── SignIn.jsx
│   └── NotFound.jsx
├── Providers/
│   ├── AuthContext.js
│   └── AuthProvider.jsx
├── hooks/
│   └── useAuthUser.js
├── services/
│   └── taskService.js
├── store/
│   └── useAuthStore.js
├── utils/
│   └── formatters.js
├── data/
│   └── defaultTasks.js
├── config/
│   └── firebase.config.js
├── Layout/
│   └── HomeLayout.jsx
├── Routes/
│   └── AllRoutes.jsx
├── App.jsx
└── main.jsx
```

---

## Setup & Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/sajidsam/FreelanceMarketplace_Frontend.git
   cd FreelanceMarketplace_Frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:

   ```env
   VITE_API_URL=http://localhost:5000
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) to view in your browser.

---

## Deployment

This project is deployed on **Vercel**. Changes pushed to the `main` branch automatically update the live site.

**Live Link:** [https://freelance-marketplace-frontend-lemon.vercel.app/](https://freelance-marketplace-frontend-lemon.vercel.app/)

---

## License

This project is open-source and available under the MIT License.
