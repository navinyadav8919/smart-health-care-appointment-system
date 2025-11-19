import React, { useState } from 'react';
import { triggerSOS, getNearbyHospitals, getFirstAid, speakFirstAid } from '../services/api';
import { AlertCircle, MapPin, Phone, Volume2, Check, FileText } from 'lucide-react';

const EmergencySOS = ({ patientId = 1 }) => {
  const [location, setLocation] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [firstAid, setFirstAid] = useState(null);
  const [emergencyType, setEmergencyType] = useState('heart attack');
  const [loading, setLoading] = useState(false);
  const [sosTriggered, setSosTriggered] = useState(false);

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const loc = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            };
            setLocation(loc);
            resolve(loc);
          },
          (error) => reject(error)
        );
      } else {
        reject(new Error('Geolocation not supported'));
      }
    });
  };

  const handleSOSClick = async () => {
    setLoading(true);
    try {
      const loc = await getLocation();

      const sosResponse = await triggerSOS({
        patient_id: patientId,
        emergency_type: emergencyType,
        latitude: loc.latitude,
        longitude: loc.longitude
      });

      setSosTriggered(true);

      const hospitalsResponse = await getNearbyHospitals({
        latitude: loc.latitude,
        longitude: loc.longitude,
        radius_km: 10
      });

      setHospitals(hospitalsResponse.data);

      alert(`SOS Triggered!\n\nEmergency Contacts:\nAmbulance: ${sosResponse.data.emergency_contacts.ambulance}\nPolice: ${sosResponse.data.emergency_contacts.police}`);
    } catch (error) {
      alert('Error triggering SOS: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGetFirstAid = async () => {
    try {
      const response = await getFirstAid(emergencyType);
      setFirstAid(response.data);
    } catch (error) {
      alert('Error getting first aid instructions');
    }
  };

  const handleSpeakInstructions = async () => {
    try {
      await speakFirstAid(emergencyType);
    } catch (error) {
      alert('Error speaking instructions');
    }
  };

  return (
    <div className="grid">
      <div className="card" style={{ textAlign: 'center' }}>
        <div className="card-header">
          <h2 className="card-title" style={{ justifyContent: 'center' }}>
            <AlertCircle />
            Emergency SOS
          </h2>
        </div>

        <div className="form-group">
          <label className="form-label">Emergency Type</label>
          <select
            className="form-control"
            value={emergencyType}
            onChange={(e) => setEmergencyType(e.target.value)}
          >
            <option value="heart attack">Heart Attack</option>
            <option value="choking">Choking</option>
            <option value="bleeding">Severe Bleeding</option>
            <option value="burns">Burns</option>
            <option value="fracture">Fracture</option>
            <option value="seizure">Seizure</option>
            <option value="unconscious">Unconscious</option>
            <option value="allergic reaction">Allergic Reaction</option>
          </select>
        </div>

        <button
          className="sos-button"
          onClick={handleSOSClick}
          disabled={loading}
          style={{ margin: '2rem auto' }}
        >
          {loading ? 'SENDING...' : 'SOS'}
        </button>

        {sosTriggered && (
          <div className="alert alert-success">
            <Check size={20} />
            Emergency services have been notified!
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
          <button className="btn btn-warning" onClick={handleGetFirstAid}>
            <FileText size={20} />
            Get First Aid
          </button>
          <button className="btn btn-primary" onClick={handleSpeakInstructions}>
            <Volume2 size={20} />
            Speak Instructions
          </button>
        </div>
      </div>

      {firstAid && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">First Aid: {firstAid.emergency_type}</h3>
          </div>
          <ol style={{ paddingLeft: '1.5rem' }}>
            {firstAid.instructions.map((instruction, index) => (
              <li key={index} style={{ marginBottom: '0.75rem', fontSize: '1.05rem' }}>
                {instruction}
              </li>
            ))}
          </ol>
        </div>
      )}

      {hospitals.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <MapPin />
              Nearby Hospitals
            </h3>
          </div>
          {hospitals.map((hospital) => (
            <div key={hospital.id} className="hospital-card">
              <div className="hospital-name">{hospital.name}</div>
              <div className="hospital-distance">📍 {hospital.distance_km} km away</div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                {hospital.address}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={`tel:${hospital.emergency_phone}`} className="btn btn-danger" style={{ textDecoration: 'none' }}>
                  <Phone size={18} />
                  {hospital.emergency_phone}
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ textDecoration: 'none' }}
                >
                  <MapPin size={18} />
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmergencySOS;
