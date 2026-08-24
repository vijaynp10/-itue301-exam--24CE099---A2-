import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import TrainerCard from '../components/TrainerCard';

/**
 * ClassesPage — fetches trainers via GET /api/v1/trainers on mount,
 * displays them via TrainerCard, and includes a booking form + search filter.
 *
 * State:
 *   - trainers / loading / error: for the API call
 *   - searchTerm: client-side filter by specialization
 *   - selectedTrainer / className / date / timeSlot: booking form state
 *   - bookingMsg: feedback after booking submission
 */
function ClassesPage() {
  const { token } = useAuth();

  // ── Trainer fetch state ──────────────────────────────────
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ── Search filter ────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState('');

  // ── Booking form state ───────────────────────────────────
  const [selectedTrainer, setSelectedTrainer] = useState('');
  const [className, setClassName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // ── Fetch trainers on mount ──────────────────────────────
  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5001/api/v1/trainers');
        const data = await res.json();

        if (!data.success) throw new Error(data.message);

        setTrainers(data.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch trainers');
      } finally {
        setLoading(false);
      }
    };

    fetchTrainers();
  }, []);

  // ── Client-side search: derive filtered list without new API call ──
  const filteredTrainers = trainers.filter((t) =>
    t.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ── Get selected trainer's name for display ──────────────
  const selectedTrainerObj = trainers.find((t) => t._id === selectedTrainer);

  // ── Handle booking submission ────────────────────────────
  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingMsg('');
    setBookingError('');
    setBookingLoading(true);

    try {
      const res = await fetch('http://localhost:5001/api/v1/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          trainerId: selectedTrainer,
          className,
          date,
          timeSlot,
        }),
      });

      const data = await res.json();

      if (!data.success) throw new Error(data.message || 'Booking failed');

      setBookingMsg('🎉 Class booked successfully!');
      // Reset form
      setSelectedTrainer('');
      setClassName('');
      setDate('');
      setTimeSlot('');
    } catch (err) {
      setBookingError(err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Classes & Trainers</h1>
        <p className="page-subtitle">Browse trainers and book your next session</p>
      </div>

      {/* ── Booking Form ──────────────────────────────────── */}
      <section className="booking-section">
        <h2>Book a Class</h2>

        {bookingMsg && <div className="alert alert-success">{bookingMsg}</div>}
        {bookingError && <div className="alert alert-error">⚠️ {bookingError}</div>}

        {selectedTrainerObj && (
          <div className="selected-trainer-preview">
            <span>Selected Trainer:</span>
            <strong> {selectedTrainerObj.name}</strong>
            <span className="preview-spec"> — {selectedTrainerObj.specialization}</span>
          </div>
        )}

        <form onSubmit={handleBooking} className="booking-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="trainer-select">Trainer</label>
              <select
                id="trainer-select"
                value={selectedTrainer}
                onChange={(e) => setSelectedTrainer(e.target.value)}
                required
              >
                <option value="">Select a trainer</option>
                {trainers
                  .filter((t) => t.available)
                  .map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.name} — {t.specialization}
                    </option>
                  ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="class-name">Class Name</label>
              <input
                id="class-name"
                type="text"
                placeholder="e.g. Morning Yoga"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="class-date">Date</label>
              <input
                id="class-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="time-slot">Time Slot</label>
              <select
                id="time-slot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                required
              >
                <option value="">Select time slot</option>
                <option value="06:00 - 07:00">06:00 – 07:00</option>
                <option value="07:00 - 08:00">07:00 – 08:00</option>
                <option value="08:00 - 09:00">08:00 – 09:00</option>
                <option value="09:00 - 10:00">09:00 – 10:00</option>
                <option value="10:00 - 11:00">10:00 – 11:00</option>
                <option value="17:00 - 18:00">17:00 – 18:00</option>
                <option value="18:00 - 19:00">18:00 – 19:00</option>
                <option value="19:00 - 20:00">19:00 – 20:00</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={bookingLoading}>
            {bookingLoading ? 'Booking…' : 'Book Class'}
          </button>
        </form>
      </section>

      {/* ── Trainers Section ──────────────────────────────── */}
      <section className="trainers-section">
        <div className="trainers-header">
          <h2>Our Trainers</h2>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by specialization…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              id="trainer-search"
            />
          </div>
        </div>

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading trainers…</p>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}

        {!loading && !error && (
          <div className="trainer-grid">
            {filteredTrainers.length > 0 ? (
              filteredTrainers.map((trainer) => (
                <TrainerCard
                  key={trainer._id}
                  name={trainer.name}
                  specialization={trainer.specialization}
                  available={trainer.available}
                />
              ))
            ) : (
              <p className="no-results">No trainers found for "{searchTerm}"</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default ClassesPage;
