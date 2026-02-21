import { useState, useMemo, useEffect } from "react";
import { useApp }            from "../context/AppContext";
import { useBooking }        from "../hooks/useBooking";
import { MOVIES_DB }         from "../constants";
import { getAllMovies }      from "../utils";
import StepBadge             from "../components/ui/StepBadge";
import BookingFilters        from "../components/booking/BookingFilters";
import DatePicker            from "../components/booking/DatePicker";
import MovieSelector         from "../components/booking/MovieSelector";
import TheaterSelector       from "../components/booking/TheaterSelector";
import SeatMap               from "../components/booking/SeatMap";
import PaymentPanel          from "../components/booking/PaymentPanel";
import BookingSummary        from "../components/booking/BookingSummary";

const sectionCard = {
  background:    "var(--card)",
  borderRadius:  "var(--radius)",
  padding:       "1.5rem",
  boxShadow:     "var(--shadow-sm)",
  marginBottom:  "1.5rem",
};

export default function BookingPage() {
  const { currentUser, openLoginRequired, navigateTo, addToast } = useApp();

  const [allMovies, setAllMovies] = useState(() => {
    const adminMovies = getAllMovies();
    return adminMovies.length > 0 
      ? [...adminMovies, ...MOVIES_DB.filter(m => !adminMovies.some(am => am.title === m.title))]
      : MOVIES_DB;
  });

  useEffect(() => {
    const adminMovies = getAllMovies();
    setAllMovies(adminMovies.length > 0 
      ? [...adminMovies, ...MOVIES_DB.filter(m => !adminMovies.some(am => am.title === m.title))]
      : MOVIES_DB);
  }, []);

  const {
    dates, selectedDate,
    booking, paymentMethod, isProcessing,
    theaters, total, allSeats,
    formattedDate,
    selectDate, selectMovie, selectShowTime,
    toggleSeat, resetBooking, completeBooking,
    setPaymentMethod,
  } = useBooking();

  const [filterLang, setFilterLang] = useState({ english: false, hindi: false });
  const [maxPrice,   setMaxPrice]   = useState(500);

  const filteredMovies = useMemo(() => {
    return allMovies.filter((m) => {
      const priceOk = m.price <= maxPrice;
      const langOk  =
        (!filterLang.english && !filterLang.hindi) ||
        (filterLang.english && m.language === "English") ||
        (filterLang.hindi   && m.language === "Hindi");
      return priceOk && langOk;
    });
  }, [maxPrice, filterLang, allMovies]);

  async function handleCompleteBooking() {
    if (!currentUser) { openLoginRequired(); return; }
    try {
      const newBooking = await completeBooking(currentUser);
      addToast(`Booking Confirmed! ID: ${newBooking.id}`, "success");
      navigateTo("tickets");
    } catch (err) {
      addToast(err.message, "error");
    }
  }

  function handleCancelBooking() {
    if (window.confirm("Cancel this booking?")) resetBooking();
  }

  return (
    <div style={{ padding: "2rem 1rem", minHeight: "calc(100vh - 64px)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem", animation: "fadeIn 0.5s ease-out" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            Book Your Tickets
          </h1>
          <p style={{ color: "var(--muted)" }}>Select your movie, theater, and seats</p>
        </div>

        {/* 3-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "250px 1fr 300px", gap: "2rem" }}>
          {/* ── Filters sidebar ── */}
          <BookingFilters
            filterLang={filterLang}
            maxPrice={maxPrice}
            onLangChange={(lang, val) => setFilterLang((prev) => ({ ...prev, [lang]: val }))}
            onPriceChange={setMaxPrice}
          />

          {/* ── Main steps ── */}
          <main>
            {/* Step 1 – Date */}
            <div style={sectionCard}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <StepBadge>1</StepBadge> Select Date
              </h2>
              <DatePicker dates={dates} selectedDate={selectedDate} onSelect={selectDate} />
            </div>

            {/* Step 2 – Movie */}
            <div style={sectionCard}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <StepBadge>2</StepBadge> Select Movie
              </h2>
              <MovieSelector
                movies={filteredMovies}
                selectedMovie={booking.movie}
                onSelect={selectMovie}
              />
            </div>

            {/* Step 3 – Theater (conditional) */}
            {booking.movie && (
              <div style={sectionCard}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <StepBadge>3</StepBadge> Select Theater &amp; Showtime
                </h2>
                <TheaterSelector
                  theaters={theaters}
                  selectedTheater={booking.theater}
                  selectedShowTime={booking.showTime}
                  onSelectShowTime={selectShowTime}
                />
              </div>
            )}

            {/* Step 4 – Seats (conditional) */}
            {booking.theater && booking.showTime && (
              <div style={sectionCard}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <StepBadge>4</StepBadge> Select Seats
                </h2>
                <SeatMap seats={allSeats} onToggle={toggleSeat} />
                {booking.selectedSeats.length > 0 && (
                  <p style={{ textAlign: "center", color: "var(--primary)", fontWeight: 600, marginTop: "0.5rem" }}>
                    {booking.selectedSeats.length} seat{booking.selectedSeats.length > 1 ? "s" : ""} selected — Total: ₹{total}
                  </p>
                )}
              </div>
            )}

            {/* Step 5 – Payment (conditional) */}
            {booking.selectedSeats.length > 0 && (
              <div style={sectionCard}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <StepBadge>5</StepBadge> Payment
                </h2>
                <PaymentPanel
                  booking={booking}
                  formattedDate={formattedDate}
                  total={total}
                  paymentMethod={paymentMethod}
                  isProcessing={isProcessing}
                  onPaymentMethodChange={setPaymentMethod}
                  onComplete={handleCompleteBooking}
                  onCancel={handleCancelBooking}
                />
              </div>
            )}
          </main>

          {/* ── Summary sidebar ── */}
          <BookingSummary booking={booking} formattedDate={formattedDate} total={total} />
        </div>
      </div>
    </div>
  );
}
