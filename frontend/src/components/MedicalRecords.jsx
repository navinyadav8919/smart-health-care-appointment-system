import React, { useState, useEffect } from 'react';
import { getPatientRecords, createMedicalRecord, deleteMedicalRecord } from '../services/api';
import { FileText, Plus, Trash2, Calendar } from 'lucide-react';

const MedicalRecords = ({ patientId = 1 }) => {
  const [records, setRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    record_type: 'diagnosis',
    title: '',
    description: '',
    doctor_name: '',
    record_date: new Date().toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await getPatientRecords(patientId);
      setRecords(response.data);
    } catch (error) {
      console.error('Error fetching records:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMedicalRecord({
        patient_id: patientId,
        ...formData,
        record_date: new Date(formData.record_date).toISOString()
      });

      setFormData({
        record_type: 'diagnosis',
        title: '',
        description: '',
        doctor_name: '',
        record_date: new Date().toISOString().split('T')[0]
      });
      setShowForm(false);
      fetchRecords();
    } catch (error) {
      alert('Error creating record: ' + error.message);
    }
  };

  const handleDelete = async (recordId) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await deleteMedicalRecord(recordId);
        fetchRecords();
      } catch (error) {
        alert('Error deleting record: ' + error.message);
      }
    }
  };

  const getBadgeClass = (type) => {
    switch (type) {
      case 'diagnosis': return 'badge-diagnosis';
      case 'prescription': return 'badge-prescription';
      case 'lab_report': return 'badge-lab-report';
      default: return 'badge-diagnosis';
    }
  };

  return (
    <div className="card">
      <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="card-title">
          <FileText />
          Digital Medical Records
        </h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} />
          Add Record
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1.5rem', background: 'var(--bg-primary)', borderRadius: '12px' }}>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Record Type</label>
              <select
                className="form-control"
                value={formData.record_type}
                onChange={(e) => setFormData({ ...formData, record_type: e.target.value })}
              >
                <option value="diagnosis">Diagnosis</option>
                <option value="prescription">Prescription</option>
                <option value="lab_report">Lab Report</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-control"
                value={formData.record_date}
                onChange={(e) => setFormData({ ...formData, record_date: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Annual Checkup, Blood Test Results"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Doctor Name</label>
            <input
              type="text"
              className="form-control"
              value={formData.doctor_name}
              onChange={(e) => setFormData({ ...formData, doctor_name: e.target.value })}
              placeholder="Dr. Name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Details about the medical record..."
              rows="4"
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn btn-primary">
              <Plus size={20} />
              Add Record
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="spinner"></div>
      ) : records.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
          No medical records found. Add your first record above.
        </div>
      ) : (
        <table className="records-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Title</th>
              <th>Doctor</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={16} />
                    {new Date(record.record_date).toLocaleDateString()}
                  </div>
                </td>
                <td>
                  <span className={`badge ${getBadgeClass(record.record_type)}`}>
                    {record.record_type.replace('_', ' ')}
                  </span>
                </td>
                <td style={{ fontWeight: 500 }}>{record.title}</td>
                <td>{record.doctor_name || '-'}</td>
                <td style={{ maxWidth: '300px' }}>
                  {record.description.length > 100
                    ? record.description.substring(0, 100) + '...'
                    : record.description}
                </td>
                <td>
                  <button
                    className="btn btn-danger"
                    style={{ padding: '0.5rem' }}
                    onClick={() => handleDelete(record.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MedicalRecords;
