import { supabase } from './supabaseClient';

// ─── Create Booking ──────────────────────────────────────────────────────────
export async function createBooking(bookingData) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .insert([
        {
          ...bookingData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to create booking');
  }
}

// ─── Get Booking by ID ───────────────────────────────────────────────────────
export async function getBookingById(id) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching booking:', error);
    return null;
  }
}

// ─── Get User Bookings ───────────────────────────────────────────────────────
export async function getUserBookings(userId) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    return [];
  }
}

// ─── Get Booked Seats ────────────────────────────────────────────────────────
export async function getBookedSeats(movieId, theaterId, dateStr) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('seats')
      .eq('movie_id', movieId)
      .eq('theater_id', theaterId)
      .eq('booking_date', dateStr)
      .eq('status', 'Confirmed');

    if (error) throw error;

    // Flatten all booked seats
    const allSeats = data?.flatMap(booking => booking.seats || []) || [];
    return [...new Set(allSeats)];
  } catch (error) {
    console.error('Error fetching booked seats:', error);
    return [];
  }
}

// ─── Cancel Booking ──────────────────────────────────────────────────────────
export async function cancelBooking(bookingId) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status: 'Cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to cancel booking');
  }
}

// ─── Update Booking Status ───────────────────────────────────────────────────
export async function updateBookingStatus(bookingId, status) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to update booking status');
  }
}
