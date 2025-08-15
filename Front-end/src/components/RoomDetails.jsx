import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../services/api';
import ReservationForm from './ReservationForm';
import '../assest/Style.css';


export default function RoomDetails() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);

  useEffect(() => {
    API.get(`/rooms/${id}`)
      .then((res) => setRoom(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!room) return <p>Loading...</p>;

  return (
    <div className="room-details">
      <h2>{room.title}</h2>
      {room.images && room.images[0] && (
        <img src={room.images[0]} alt={room.title} className="room-details-image" />
      )}
      <p className="room-details-description">{room.description}</p>
      <p className="room-details-price">Price: ${room.price}</p>
      <ReservationForm roomId={room._id} price={room.price} />
    </div>

  );
}
