import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(Booking confirmed for  on  from  to );
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Book a Space</h2>
      <select value={space} onChange={e => setSpace(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }}>
        <option value="">Select Space</option>
        <option value="Room A">Room A</option>
        <option value="Room B">Room B</option>
        <option value="Study Hall">Study Hall</option>
      </select>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }} />
      <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }} />
      <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }} />
      <button type="submit" style={{ padding: '8px 16px' }}>Book Now</button>
    </form>
  );
}

export default SpaceBookingPage;
