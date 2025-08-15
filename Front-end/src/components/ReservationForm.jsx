import { useState } from 'react';
import API from '../services/api';
import '../assest/Style.css';

export default function CreateReservationForm({ roomId, price }) {
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    API.post('/reservations', {
      room: roomId,
      date,
      totalPrice: price
    })
      .then((res) => {
        alert('Reservation created!');
        console.log(res.data);
      })
      .catch((err) => {
        alert(err.response?.data?.message || 'Error');
      });
  };

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <label>
        Reservation Date:
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </label>
      <button type="submit">Reserve</button>
    </form>
  );
}
