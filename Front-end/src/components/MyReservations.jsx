import { useEffect, useState } from 'react';
import API from '../services/api';
import '../assest/Style.css';


export default function MyReservations() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    API.get('/reservations/mine')
      .then((res) => setReservations(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!reservations.length) {
    return <p style={{ textAlign: 'center', marginTop: '20px' }}>No reservations found.</p>;
  }

  return (
    <div className="my-reservations">
      <h2>My Reservations</h2>
      {reservations.map((resv) => (
        <div className="reservation-card" key={resv._id}>
          <h4>{resv.room?.title}</h4>
          <p>Date: {new Date(resv.date).toLocaleDateString()}</p>
          <p>Total Price: ${resv.totalPrice}</p>
          <p>
            Status:{' '}
            <span
              className={`status ${
                resv.status.toLowerCase()
              }`}
            >
              {resv.status}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
