import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(${import.meta.env.VITE_API_URL}/auth/register, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role: 'USER' })
    });
    const data = await res.json();
    if (data.access_token) {
      localStorage.setItem('token', data.access_token);
      navigate('/');
    } else {
      alert('Registration failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Register</h2>
      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }} />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }} />
      <button type="submit" style={{ padding: '8px 16px' }}>Register</button>
      <p style={{ marginTop: '10px' }}>Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}

export default RegisterPage;
