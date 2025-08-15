import { Link } from 'react-router-dom';
import '../assest/Style.css';

export default function RoomCard({ room }) {
  return (
    <div className="room-card">
      {room.images && room.images[0] && (
        <img src={room.images[0]} alt={room.title} className="room-image" />
      )}
      <div className="room-content">
        <h3>{room.title}</h3>
        <p>{room.description}</p>
        <p className="room-price">Price: ${room.price}</p>
        <Link className="room-link" to={`/rooms/${room._id}`}>View Details</Link>
      </div>
    </div>
  );
}
