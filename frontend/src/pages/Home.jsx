import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, AlertCircle, FileText, Activity, Users, Award } from 'lucide-react';

const Home = () => {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
          Welcome to Smart Healthcare
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
          Your comprehensive healthcare management system
        </p>
      </div>

      <div className="grid grid-3">
        <Link to="/appointments" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
            <Calendar size={48} color="var(--primary-color)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Book Appointments</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Schedule appointments with specialized doctors based on your health concerns
            </p>
          </div>
        </Link>

        <Link to="/emergency" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
            <AlertCircle size={48} color="var(--danger-color)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Emergency Services</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Quick access to emergency SOS, first aid instructions, and nearby hospitals
            </p>
          </div>
        </Link>

        <Link to="/records" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
            <FileText size={48} color="var(--success-color)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Medical Records</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Access and manage your digital medical records securely
            </p>
          </div>
        </Link>
      </div>

      <div className="grid grid-2" style={{ marginTop: '3rem' }}>
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Activity color="var(--primary-color)" />
            Key Features
          </h3>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '2' }}>
            <li>AI-powered doctor assignment based on symptoms</li>
            <li>Multiple doctor options with ratings and availability</li>
            <li>Voice-enabled first aid instructions</li>
            <li>Real-time hospital location mapping</li>
            <li>Emergency SOS with automatic alert system</li>
            <li>Digital medical record management</li>
            <li>Emergency tutorial videos</li>
          </ul>
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Award color="var(--success-color)" />
            Why Choose Us
          </h3>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '2' }}>
            <li>24/7 availability and support</li>
            <li>Experienced medical professionals</li>
            <li>Quick appointment booking</li>
            <li>Emergency response integration</li>
            <li>Secure and private</li>
            <li>User-friendly interface</li>
            <li>Comprehensive healthcare solutions</li>
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginTop: '3rem', background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)', color: 'white', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: 'white' }}>Emergency? Don't Wait!</h2>
        <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
          Get immediate access to emergency services, first aid instructions, and nearby hospitals
        </p>
        <Link to="/emergency" style={{ textDecoration: 'none' }}>
          <button className="btn btn-danger" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            <AlertCircle size={24} />
            Access Emergency Services
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
