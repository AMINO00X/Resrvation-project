import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import '../assest/Style.css';

export default function CreateRoom() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [capacity, setCapacity] = useState('');
  const [amenities, setAmenities] = useState('');
  const [images, setImages] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    API.post('/rooms', {
      title,
      description,
      price: Number(price),
      capacity: Number(capacity),
      amenities: amenities.split(',').map(a => a.trim()),
      images: images.split(',').map(img => img.trim())
    })
      .then(() => {
        alert('Room created successfully!');
        navigate('/');
      })
      .catch((err) => {
        alert(err.response?.data?.message || 'Error creating room');
      });
  };

  return (
    <div className="create-room">
      <h2>Create New Room</h2>
      <form className="create-room-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Room title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Room description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price per night"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Amenities (comma separated)"
          value={amenities}
          onChange={(e) => setAmenities(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URLs (comma separated)"
          value={images}
          onChange={(e) => setImages(e.target.value)}
        />
        <button type="submit">Create Room</button>
      </form>
    </div>
  );
}
