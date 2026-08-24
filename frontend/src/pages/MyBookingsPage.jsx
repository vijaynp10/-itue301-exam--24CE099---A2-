import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * MyBookingsPage — fetches the logged-in member's bookings
 * from GET /api/v1/bookings/my and displays them.
 * Includes ability to cancel a booking via PATCH /:id/status.
 */
function MyBookingsPage() {
  const { token } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5001/api/v1/bookings/my', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      setBookings(data.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      const res = await fetch(
        `http://localhost:5001/api/v1/bookings/${bookingId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      // Refresh bookings list
      fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  };

  // Status badge styling map
  const statusStyles = {
    booked: 'status-booked',
    attended: 'status-attended',
    cancelled: 'status-cancelled',
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p className="page-subtitle">View and manage your class reservations</p>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading bookings…</p>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          <span>⚠️</span> {error}
        </div>
      )}

      {!loading && !error && bookings.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">📅</span>
          <h3>No bookings yet</h3>
          <p>Head over to the Classes page to book your first session!</p>
        </div>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-class-name">{booking.className}</div>
                <div className="booking-details">
                  <span className="booking-detail">
                    🏋️ {booking.trainerId?.name || 'Unknown Trainer'}
                    <span className="detail-sub">
                      {booking.trainerId?.specialization}
                    </span>
                  </span>
                  <span className="booking-detail">
                    📅 {new Date(booking.date).toLocaleDateString('en-IN', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="booking-detail">⏰ {booking.timeSlot}</span>
                </div>
              </div>

              <div className="booking-card-actions">
                <span className={`status-badge ${statusStyles[booking.status]}`}>
                  {booking.status}
                </span>

                {booking.status === 'booked' && (
                  <div className="action-buttons">
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => handleStatusUpdate(booking._id, 'attended')}
                    >
                      Mark Attended
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleStatusUpdate(booking._id, 'cancelled')}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookingsPage;
