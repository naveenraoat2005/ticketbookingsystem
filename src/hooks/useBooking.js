import { useState, useMemo, useCallback } from "react";
import {
  MOVIES_DB,
  THEATERS_DB,
  INITIALLY_BOOKED_SEATS,
  SEAT_ROWS,
  SEATS_PER_ROW,
} from "../constants";
import {
  generateDates,
  formatDate,
  getPersistedBookedSeats,
  createBooking,
  saveBooking,
  getAllMovies,
  getAllTheaters,
  getTheatersForMovie,
} from "../utils";

const EMPTY_BOOKING = {
  movie:         null,
  theater:       null,
  showTime:      null,
  selectedSeats: [],
};

export function useBooking() {
  const dates        = useMemo(() => generateDates(7), []);
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [booking, setBooking]           = useState(EMPTY_BOOKING);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  // Seats that are booked globally (not just for this session)
  const [persistedSeats, setPersistedSeats] = useState(() => getPersistedBookedSeats());
  const allBookedSeats = useMemo(
    () => [...new Set([...INITIALLY_BOOKED_SEATS, ...persistedSeats])],
    [persistedSeats]
  );

  // Derived values
  const theaters = useMemo(() => {
    if (!booking.movie) return [];
    
    // Get admin-added theaters for this movie
    const adminTheaters = getTheatersForMovie(booking.movie.id);
    if (adminTheaters.length > 0) {
      return adminTheaters;
    }
    
    // Fall back to default theaters from constants
    return THEATERS_DB[booking.movie.id] ?? [];
  }, [booking.movie]);

  const total = useMemo(
    () => (booking.movie ? booking.movie.price * booking.selectedSeats.length : 0),
    [booking.movie, booking.selectedSeats]
  );

  const allSeats = useMemo(
    () =>
      SEAT_ROWS.flatMap((row) =>
        Array.from({ length: SEATS_PER_ROW }, (_, i) => {
          const id = `${row}${i + 1}`;
          return { id, booked: allBookedSeats.includes(id), selected: booking.selectedSeats.includes(id) };
        })
      ),
    [allBookedSeats, booking.selectedSeats]
  );

  // ── Handlers ────────────────────────────────────────────────────────────────

  const selectDate = useCallback((date) => {
    setSelectedDate(date);
    setBooking(EMPTY_BOOKING);
  }, []);

  const selectMovie = useCallback((movie) => {
    setBooking({ ...EMPTY_BOOKING, movie });
  }, []);

  const selectShowTime = useCallback((theater, showTime) => {
    setBooking((prev) => ({ ...prev, theater, showTime, selectedSeats: [] }));
  }, []);

  const toggleSeat = useCallback((seatId) => {
    setBooking((prev) => {
      if (allBookedSeats.includes(seatId)) return prev;
      const already = prev.selectedSeats.includes(seatId);
      return {
        ...prev,
        selectedSeats: already
          ? prev.selectedSeats.filter((s) => s !== seatId)
          : [...prev.selectedSeats, seatId],
      };
    });
  }, [allBookedSeats]);

  const resetBooking = useCallback(() => {
    setSelectedDate(dates[0]);
    setBooking(EMPTY_BOOKING);
  }, [dates]);

  /**
   * Completes the booking, persists it, and calls back with the new booking record.
   * Returns a Promise that resolves when done.
   */
  const completeBooking = useCallback(
    (currentUser) =>
      new Promise((resolve, reject) => {
        if (!booking.movie || !booking.theater || !booking.showTime || booking.selectedSeats.length === 0) {
          reject(new Error("Please complete all selections before paying."));
          return;
        }
        setIsProcessing(true);
        // Simulate async payment processing
        setTimeout(() => {
          try {
            const newBooking = createBooking({
              movie:    booking.movie,
              theater:  booking.theater,
              showTime: booking.showTime,
              date:     formatDate(selectedDate),
              seats:    booking.selectedSeats,
              user:     currentUser,
            });
            saveBooking(newBooking);
            // Update local booked-seat cache so the grid refreshes instantly
            setPersistedSeats((prev) => [...prev, ...booking.selectedSeats]);
            resetBooking();
            setIsProcessing(false);
            resolve(newBooking);
          } catch (err) {
            setIsProcessing(false);
            reject(err);
          }
        }, 800);
      }),
    [booking, selectedDate, resetBooking]
  );

  return {
    // data
    dates,
    selectedDate,
    booking,
    paymentMethod,
    isProcessing,
    theaters,
    total,
    allSeats,
    allBookedSeats,
    // actions
    selectDate,
    selectMovie,
    selectShowTime,
    toggleSeat,
    resetBooking,
    completeBooking,
    setPaymentMethod,
    // formatted date
    formattedDate: formatDate(selectedDate),
  };
}
