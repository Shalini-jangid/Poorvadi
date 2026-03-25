# Smart Dashboard Application

A responsive, high-performance dashboard built with **React.js**, **Tailwind CSS**, and **Framer Motion**. This application interacts with the [FakeStoreAPI](https://fakestoreapi.com/) to manage product listings, search, and filtering.

## 🚀 Key Features

- **Dynamic Product Grid**: Fetches live data from FakeStoreAPI.
- **Advanced Filtering**: Categorize products effortlessly.
- **Instant Search**: Global search synchronization between Navbar and Dashboard.
- **Detailed Product View**: Deep-dive into product specifications with a premium UI.
- **Management Form**: Add or Edit products with robust validation (React Hook Form + Zod).
- **Responsive & Premium UI**: Optimized for all screen sizes with smooth micro-animations.

## 🛠️ Tech Stack

- **Core**: React.js (Vite)
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
- **Form Management**: React Hook Form
- **Validation**: Zod
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📦 Setup Instructions

1.  **Clone the repository** (or navigate to the project directory).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  **Open in browser**: Navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## 💡 Assumptions & Improvements

### Assumptions
- **API Persistence**: FakeStoreAPI is used for demonstration. Note that `POST`, `PUT`, and `DELETE` requests are simulated by the API and won't persist data permanently on their servers.
- **Image URLs**: The form expects a valid URL for the product image.

### Potential Improvements
- **Auth System**: Implement user authentication for protected routes.
- **Persistence**: Add a local state management library (like Zustand or Redux) or use React Query for caching API responses.
- **Dark Mode**: Add a theme switcher for a better user experience in different lighting conditions.
- **Success Toasts**: Replace standard `alert()` calls with a more polished toast notification system (e.g., `sonner` or `react-hot-toast`).
