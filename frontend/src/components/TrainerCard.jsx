/**
 * TrainerCard — reusable component that renders trainer details.
 *
 * Props:
 *   - name: string          — trainer's name
 *   - specialization: string — trainer's specialization (e.g. "Yoga", "CrossFit")
 *   - available: boolean     — whether the trainer is currently available
 *
 * The appearance changes based on the `available` prop using conditional CSS classes.
 * Uses an object map to keep the conditional clean.
 */

// Object map for availability label
const availabilityMap = {
  true: 'Available',
  false: 'Fully Booked',
};

function TrainerCard({ name, specialization, available }) {
  return (
    <div className={`trainer-card ${available ? 'trainer-available' : 'trainer-booked'}`}>
      <div className="trainer-card-header">
        <div className="trainer-avatar">
          {name?.charAt(0)?.toUpperCase()}
        </div>
        <div className="trainer-info">
          <h3 className="trainer-name">{name}</h3>
          <p className="trainer-specialization">{specialization}</p>
        </div>
      </div>
      <div className="trainer-card-footer">
        <span className={`availability-badge ${available ? 'badge-available' : 'badge-booked'}`}>
          {availabilityMap[available]}
        </span>
      </div>
    </div>
  );
}

export default TrainerCard;
