import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';

export default function AgentSignup() {
  const [form, setForm] = useState({
    name: '', age: '', gender: '', phone: '', email: '', password: '', confirmPassword: '', region: '', address: '', specialization: '', experience: '', education: ''
  });
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    const agentId = 'A' + Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const user = { ...form, id: agentId, role: 'agent' };
    login(user);
    showToast('Signup successful! Welcome to AgriConnect.', 'success');
    navigate('/agent-dashboard');
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="card p-4">
            <h2 className="mb-4 text-success">Agent Signup</h2>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" name="age" value={form.age} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">Gender</label>
                  <select className="form-control" name="gender" value={form.gender} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input type="password" className="form-control" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Region/Constituency</label>
                  <select className="form-control" name="region" value={form.region} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option value="North Region">North Region</option>
                    <option value="South Region">South Region</option>
                    <option value="East Region">East Region</option>
                    <option value="West Region">West Region</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Address</label>
                  <input type="text" className="form-control" name="address" value={form.address} onChange={handleChange} required />
                </div>
              </div>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Specialization</label>
                  <select className="form-control" name="specialization" value={form.specialization} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option value="Crop Management">Crop Management</option>
                    <option value="Soil Science">Soil Science</option>
                    <option value="Pest Control">Pest Control</option>
                    <option value="Irrigation">Irrigation</option>
                    <option value="Organic Farming">Organic Farming</option>
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Years of Experience</label>
                  <input type="number" className="form-control" name="experience" value={form.experience} onChange={handleChange} required />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Education</label>
                  <select className="form-control" name="education" value={form.education} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option value="BSc Agriculture">BSc Agriculture</option>
                    <option value="MSc Agriculture">MSc Agriculture</option>
                    <option value="PhD Agriculture">PhD Agriculture</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-primary-custom w-100">Sign Up</button>
            </form>
            <div className="mt-3 text-center">
              <span>Already have an account? <a href="/agent-login">Login</a></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 