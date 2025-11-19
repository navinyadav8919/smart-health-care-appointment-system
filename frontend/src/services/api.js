import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

export const createPatient = (data) => api.post('/patients', data);
export const getPatient = (id) => api.get(`/patients/${id}`);
export const updatePatient = (id, data) => api.put(`/patients/${id}`, data);

export const assignDoctors = (diseaseIssue) => api.post('/doctors/assign', { disease_issue: diseaseIssue });
export const getAllDoctors = (params) => api.get('/doctors', { params });
export const getDoctor = (id) => api.get(`/doctors/${id}`);
export const getSpecializations = () => api.get('/doctors/specializations');

export const createAppointment = (data) => api.post('/appointments', data);
export const getAppointment = (id) => api.get(`/appointments/${id}`);
export const getPatientAppointments = (patientId) => api.get(`/appointments/patient/${patientId}`);
export const updateAppointment = (id, data) => api.put(`/appointments/${id}`, data);
export const cancelAppointment = (id) => api.delete(`/appointments/${id}`);

export const triggerSOS = (data) => api.post('/emergency/sos', data);
export const getNearbyHospitals = (data) => api.post('/emergency/hospitals/nearby', data);
export const getFirstAid = (emergencyType) => api.post('/emergency/first-aid', { emergency_type: emergencyType });
export const speakFirstAid = (emergencyType) => api.post('/emergency/first-aid/speak', { emergency_type: emergencyType });
export const getEmergencyVideos = (category) => api.get('/emergency/videos', { params: { category } });

export const createMedicalRecord = (data) => api.post('/medical-records', data);
export const getPatientRecords = (patientId, type) => api.get(`/medical-records/patient/${patientId}`, { params: { type } });
export const getMedicalRecord = (id) => api.get(`/medical-records/${id}`);
export const updateMedicalRecord = (id, data) => api.put(`/medical-records/${id}`, data);
export const deleteMedicalRecord = (id) => api.delete(`/medical-records/${id}`);

export default api;
