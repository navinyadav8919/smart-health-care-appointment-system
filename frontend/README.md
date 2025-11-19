# Smart Healthcare Frontend (React)

## Setup Instructions

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

### 🏠 Home Page
- Overview of all features
- Quick navigation to main sections
- Key benefits and features

### 📅 Appointments
- **Book Appointments**: Enter symptoms and get AI-recommended doctors
- **Doctor Selection**: Choose from available doctors with ratings and experience
- **View Appointments**: See all scheduled, completed, and cancelled appointments
- **Cancel Appointments**: Cancel scheduled appointments

### 🚨 Emergency Services
- **SOS Button**: One-click emergency alert with location
- **Nearby Hospitals**: Find hospitals within 10km radius with directions
- **First Aid**: Get step-by-step first aid instructions
- **Voice Instructions**: Text-to-speech for hands-free guidance
- **Tutorial Videos**: Watch emergency procedure videos

### 📋 Medical Records
- **Digital Storage**: Store diagnoses, prescriptions, and lab reports
- **Easy Access**: View all records in organized table
- **Add Records**: Create new medical records
- **Delete Records**: Remove outdated information

## Technology Stack
- **React 18** - UI framework
- **React Router v6** - Navigation
- **Axios** - API calls
- **Lucide React** - Icons
- **CSS3** - Styling with modern design

## Project Structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── AppointmentForm.jsx
│   │   ├── EmergencySOS.jsx
│   │   ├── EmergencyVideos.jsx
│   │   └── MedicalRecords.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Appointments.jsx
│   │   ├── Emergency.jsx
│   │   └── Records.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
└── package.json
```

## API Integration
All API calls are centralized in `src/services/api.js` and connect to the Flask backend at `http://localhost:5000`

## Sample User
The app uses Patient ID: 1 (John Doe) for testing. In production, implement proper authentication.

## Browser Requirements
- Modern browser with ES6+ support
- Geolocation API support for emergency features
- JavaScript enabled
