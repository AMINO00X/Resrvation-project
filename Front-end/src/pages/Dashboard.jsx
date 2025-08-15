import { useEffect, useState } from 'react';
import API from '../services/api';
import '../assest/Style.css';

export default function Dashboard() {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = () => {
    API.get('/reservations')
      .then((res) => setReservations(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = (id, newStatus) => {
    API.put(`/reservations/${id}/status`, { status: newStatus })
      .then(() => {
        alert(`Reservation ${newStatus}`);
        fetchReservations(); // refresh list
      })
      .catch((err) => {
        alert(err.response?.data?.message || 'Error updating status');
      });
  };

  if (!reservations.length) {
    return <p style={{ textAlign: 'center', marginTop: '20px' }}>No reservations found (admin view).</p>;
  }

  return (
    <div className="dashboard">
      <h2>All Reservations (Admin)</h2>
      {reservations.map((resv) => (
        <div className="reservation-card" key={resv._id}>
          <h4>{resv.room?.title}</h4>
          <p>User: {resv.user?.name} ({resv.user?.email})</p>
          <p>Date: {new Date(resv.date).toLocaleDateString()}</p>
          <p>Total Price: ${resv.totalPrice}</p>
          <p>Status: <span className={`status ${resv.status.toLowerCase()}`}>{resv.status}</span></p>

          {resv.status === 'pending' && (
            <div className="reservation-actions">
              <button onClick={() => updateStatus(resv._id, 'confirmed')}>Accept</button>
              <button onClick={() => updateStatus(resv._id, 'canceled')} className="cancel">Refuse</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
