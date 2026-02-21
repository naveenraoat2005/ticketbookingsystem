import { useApp }             from "./context/AppContext";
import { PAGES }              from "./constants";
import Navbar                 from "./components/layout/Navbar";
import AuthModal              from "./components/auth/AuthModal";
import LoginRequiredModal     from "./components/auth/LoginRequiredModal";
import ToastManager           from "./components/ui/ToastManager";
import HomePage               from "./pages/HomePage";
import BookingPage            from "./pages/BookingPage";
import TicketsPage            from "./pages/TicketsPage";
import AdminPage              from "./pages/AdminPage";
import "./index.css";

function AppShell() {
  const { currentPage, toasts } = useApp();

  return (
    <>
      <Navbar />

      <main>
        {currentPage === PAGES.HOME    && <HomePage    />}
        {currentPage === PAGES.BOOKING && <BookingPage />}
        {currentPage === PAGES.TICKETS && <TicketsPage />}
        {currentPage === PAGES.ADMIN   && <AdminPage   />}
      </main>

      {/* Global modals */}
      <AuthModal />
      <LoginRequiredModal />

      {/* Toasts */}
      <ToastManager toasts={toasts} />
    </>
  );
}

export default AppShell;
