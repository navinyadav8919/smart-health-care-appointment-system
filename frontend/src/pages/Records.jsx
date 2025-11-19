import React from 'react';
import MedicalRecords from '../components/MedicalRecords';
import { FileText } from 'lucide-react';

const Records = () => {
  return (
    <div className="container">
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <FileText color="var(--success-color)" />
        Medical Records
      </h1>

      <MedicalRecords patientId={1} />
    </div>
  );
};

export default Records;
