import React, { useState, useEffect } from 'react';
import { assignDoctors, createAppointment } from '../services/api';
import { Calendar, User, FileText, Send, Check, AlertCircle } from 'lucide-react';

const AppointmentForm = ({ patientId = 1 }) => {
  const [formData, setFormData] = useState({
    disease_issue: '',
    appointment_date: '',
    notes: ''
  });
  const [doctors, setDoctors] = useState({ available: [], unavailable: [] });
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [specialization, setSpecialization] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleDiseaseChange = async (e) => {
    const disease = e.target.value;
    setFormData({ ...formData, disease_issue: disease });
    setSelectedDoctor(null);

    if (disease.length > 2) {
      try {
        const response = await assignDoctors(disease);
        setDoctors({
          available: response.data.available_doctors || [],
          unavailable: response.data.unavailable_doctors || []
        });
        setSpecialization(response.data.specialization);
      } catch (err) {
        console.error('Error fetching doctors:', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await createAppointment({
        patient_id: patientId,
        doctor_id: selectedDoctor,
        disease_issue: formData.disease_issue,
        appointment_date: new Date(formData.appointment_date).toISOString(),
        notes: formData.notes
      });

      setSuccess(true);
      setFormData({ disease_issue: '', appointment_date: '', notes: '' });
      setDoctors({ available: [], unavailable: [] });
      setSelectedDoctor(null);

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create appointment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">
          <Calendar />
          Book Appointment
        </h2>
      </div>

      {success && (
        <div className="alert alert-success">
          <Check size={20} />
          Appointment booked successfully!
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Disease / Health Issue</label>
          <input
            type="text"
            className="form-control"
            value={formData.disease_issue}
            onChange={handleDiseaseChange}
            placeholder="e.g., Chest pain, Fever, Skin rash..."
            required
          />
          {specialization && (
            <small style={{ color: 'var(--primary-color)', marginTop: '0.5rem', display: 'block' }}>
              Recommended Specialization: <strong>{specialization}</strong>
            </small>
          )}
        </div>

        {(doctors.available.length > 0 || doctors.unavailable.length > 0) && (
          <div className="form-group">
            <label className="form-label">Select Doctor</label>
            <div className="grid grid-2">
              {doctors.available.map((doctor) => (
                <div
                  key={doctor.id}
                  className={`doctor-card ${selectedDoctor === doctor.id ? 'selected' : ''}`}
                  onClick={() => setSelectedDoctor(doctor.id)}
                >
                  <div className="doctor-header">
                    <div>
                      <div className="doctor-name">{doctor.name}</div>
                      <div className="doctor-specialization">{doctor.specialization}</div>
                    </div>
                    <span className="availability-badge badge-available">Available</span>
                  </div>
                  <div className="doctor-info">
                    <div>⭐ Rating: {doctor.rating}/5</div>
                    <div>💼 Experience: {doctor.experience} years</div>
                    <div>💰 Fee: ${doctor.consultation_fee}</div>
                  </div>
                </div>
              ))}

              {doctors.unavailable.map((doctor) => (
                <div key={doctor.id} className="doctor-card" style={{ opacity: 0.6 }}>
                  <div className="doctor-header">
                    <div>
                      <div className="doctor-name">{doctor.name}</div>
                      <div className="doctor-specialization">{doctor.specialization}</div>
                    </div>
                    <span className="availability-badge badge-unavailable">Unavailable</span>
                  </div>
                  <div className="doctor-info">
                    <div>⭐ Rating: {doctor.rating}/5</div>
                    <div>💼 Experience: {doctor.experience} years</div>
                    <div>💰 Fee: ${doctor.consultation_fee}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Appointment Date & Time</label>
          <input
            type="datetime-local"
            className="form-control"
            value={formData.appointment_date}
            onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
            min={new Date().toISOString().slice(0, 16)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Additional Notes (Optional)</label>
          <textarea
            className="form-control"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Any specific concerns or symptoms..."
            rows="3"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || !selectedDoctor}
        >
          {loading ? 'Booking...' : (
            <>
              <Send size={20} />
              Book Appointment
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
