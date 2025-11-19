import React, { useState, useEffect } from 'react';
import AppointmentForm from '../components/AppointmentForm';
import { getPatientAppointments, cancelAppointment } from '../services/api';
import { Calendar, Clock, User, FileText, X, Check } from 'lucide-react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const patientId = 1; // In production, get from auth context

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await getPatientAppointments(patientId);
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await cancelAppointment(appointmentId);
        fetchAppointments();
      } catch (error) {
        alert('Error cancelling appointment');
      }
    }
  };

  const getStatusBadge = (status) => {
    const classes = {
      scheduled: 'badge-available',
      completed: 'badge-prescription',
      cancelled: 'badge-unavailable'
    };
    return classes[status] || 'badge-available';
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Calendar color="var(--primary-color)" />
        Appointments
      </h1>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <AppointmentForm patientId={patientId} />

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Clock />
              Your Appointments
            </h2>
          </div>

          {loading ? (
            <div className="spinner"></div>
          ) : appointments.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              No appointments found. Book your first appointment!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  style={{
                    padding: '1.5rem',
                    border: '2px solid var(--border-color)',
                    borderRadius: '12px',
                    background: 'var(--bg-primary)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div>
                      <h4 style={{ marginBottom: '0.25rem' }}>{appointment.doctor_name}</h4>
                      <div style={{ color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: 500 }}>
                        {appointment.doctor_specialization}
                      </div>
                    </div>
                    <span className={`availability-badge ${getStatusBadge(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    <strong>Issue:</strong> {appointment.disease_issue}
                  </div>

                  <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    <strong>Date:</strong> {new Date(appointment.appointment_date).toLocaleString()}
                  </div>

                  {appointment.notes && (
                    <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      <strong>Notes:</strong> {appointment.notes}
                    </div>
                  )}

                  {appointment.status === 'scheduled' && (
                    <button
                      className="btn btn-danger"
                      style={{ width: '100%' }}
                      onClick={() => handleCancel(appointment.id)}
                    >
                      <X size={18} />
                      Cancel Appointment
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
