import { useEffect, useState } from 'react';
import API from '../services/api';
import RoomCard from '../components/RoomCard';
import '../assest/Style.css';

export default function Home() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    API.get('/rooms')
      .then((res) => setRooms(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="home">
      <h1>Available Rooms</h1>
      <div className="rooms-grid">
        {rooms.map((room) => (
          <RoomCard key={room._id} room={room} />
        ))}
      </div>
    </div>
  );
}
