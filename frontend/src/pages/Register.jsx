import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { register, clearError } from '../store/slices/authSlice';
import { BookOpen } from 'lucide-react';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password2) return alert('Passwords do not match');
    const result = await dispatch(register(form));
    if (register.fulfilled.match(result)) navigate('/login');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <BookOpen size={32} />
          <h1>StudySprint</h1>
        </div>
        <h2>Create account</h2>
        <p className="auth-subtitle">Start your productivity journey</p>
        {error && <div className="error-banner">{typeof error === 'string' ? error : 'Registration failed'}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { field: 'username', label: 'Username', type: 'text' },
            { field: 'email', label: 'Email', type: 'email' },
            { field: 'password', label: 'Password', type: 'password' },
            { field: 'password2', label: 'Confirm Password', type: 'password' },
          ].map(({ field, label, type }) => (
            <div className="form-group" key={field}>
              <label>{label}</label>
              <input type={type} value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} required placeholder={`Enter ${label.toLowerCase()}`} />
            </div>
          ))}
          <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login" onClick={() => dispatch(clearError())}>Sign in</Link></p>
      </div>
    </div>
  );
}
