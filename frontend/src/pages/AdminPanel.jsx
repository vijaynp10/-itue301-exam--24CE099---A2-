import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * AdminPanel — lazy-loaded via React.lazy + Suspense in App.jsx.
 * Shows overview stats and allows managing trainers.
 */
function AdminPanel() {
  const { token } = useAuth();

  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:5001/api/v1/trainers');
        const data = await res.json();
        if (data.success) setTrainers(data.data);
      } catch (err) {
        console.error('Failed to fetch trainers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const availableCount = trainers.filter((t) => t.available).length;
  const bookedCount = trainers.filter((t) => !t.available).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Admin Panel</h1>
        <p className="page-subtitle">Manage trainers and monitor the gym roster</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card stat-total">
          <span className="stat-number">{trainers.length}</span>
          <span className="stat-label">Total Trainers</span>
        </div>
        <div className="stat-card stat-available">
          <span className="stat-number">{availableCount}</span>
          <span className="stat-label">Available</span>
        </div>
        <div className="stat-card stat-booked">
          <span className="stat-number">{bookedCount}</span>
          <span className="stat-label">Fully Booked</span>
        </div>
      </div>

      {/* Trainers Table */}
      <section className="admin-section">
        <h2>Trainer Roster</h2>
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading…</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {trainers.map((trainer) => (
                  <tr key={trainer._id}>
                    <td>{trainer.name}</td>
                    <td>{trainer.specialization}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          trainer.available ? 'status-booked' : 'status-cancelled'
                        }`}
                      >
                        {trainer.available ? 'Available' : 'Fully Booked'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminPanel;
