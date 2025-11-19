import React from 'react';
import EmergencySOS from '../components/EmergencySOS';
import EmergencyVideos from '../components/EmergencyVideos';
import { AlertCircle } from 'lucide-react';

const Emergency = () => {
  return (
    <div className="container">
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <AlertCircle color="var(--danger-color)" />
        Emergency Services
      </h1>

      <div className="alert alert-error" style={{ marginBottom: '2rem' }}>
        <AlertCircle size={24} />
        <div>
          <strong>In case of life-threatening emergency:</strong>
          <br />
          Call Ambulance: 108 | Police: 100 | Fire: 101
        </div>
      </div>

      <EmergencySOS patientId={1} />

      <div style={{ marginTop: '2rem' }}>
        <EmergencyVideos />
      </div>
    </div>
  );
};

export default Emergency;
