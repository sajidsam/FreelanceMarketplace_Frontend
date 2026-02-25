# KajKori - Freelance Task Marketplace

## Purpose

**KajKori** is a full-stack Freelance Task Marketplace platform that helps individuals and businesses find skilled freelancers for small and medium tasks, and helps freelancers discover work opportunities. Users can post tasks, browse active listings, view task details, place bids, and manage their posted tasks based on skills, budget, and deadlines.

**Live Site URL:** [https://freelance-marketplace-frontend-lemon.vercel.app/](https://freelance-marketplace-frontend-lemon.vercel.app/)

---

## Key Features

* **Dynamic Home & Featured Tasks by Deadline:** Interactive hero section with `react-simple-typewriter`, multi-slide project banner carousel, service categories, and a dynamic 6-card Featured Tasks section sorted by nearest deadlines first.
* **Email/Password & Google Authentication:** Dedicated Login (`/login`) and Register (`/register` with `Name`, `Email`, `photoURL`, and strict uppercase/lowercase/6+ character password validation) powered by Firebase Authentication with session persistence on page reload.
* **Protected Task Management (CRUD):** Private routes for **Add Task** (`/add-task`), **Task Details** (`/tasks/:id`), **My Posted Tasks** (`/my-tasks` table view), and **Update Task** (`/update-task/:id`) with read-only user identity fields.
* **Interactive Bidding & Opportunity Counter:** Freelancers can submit proposals and track `"You bid for {bidsCount} opportunities."` at the top of the Task Details page, while clients can inspect submitted bids per task.
* **Toast & SweetAlert2 Feedback:** Clean error/success feedback using `react-hot-toast` and SweetAlert2 delete confirmation dialogs without native browser alerts.
* **Dark/Light Theme Toggle & Tooltips:** Persistent class-based dark/light mode toggle in the responsive Navbar and interactive `react-tooltip` hints across navigation and workspace controls.

---

## npm Packages Used

* `react` & `react-dom`
* `react-router` & `react-router-dom`
* `firebase`
* `axios`
* `zustand`
* `tailwindcss` & `@tailwindcss/vite`
* `lucide-react`, `react-icons`, & `@fortawesome/react-fontawesome`
* `react-hot-toast`
* `sweetalert2`
* `react-simple-typewriter`
* `react-tooltip`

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
│   ├── UpdateTask.jsx
│   ├── Profile.jsx
│   ├── Login.jsx
│   ├── Register.jsx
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
│   ├── formatters.js
│   └── notify.js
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

3. Configure environment variables in `.env` (see `.env.example`):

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

4. Run locally:

   ```bash
   npm run dev
   ```

---

## License

This project is open-source and available under the MIT License.
