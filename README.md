# 🏥 Smart Healthcare Appointment System

A comprehensive full-stack healthcare management system with appointment booking, AI-powered doctor assignment, emergency services, and digital medical records.

## 🌟 Features

### 📅 Appointment Management
- **AI-Powered Doctor Assignment**: Automatically recommends specialists based on symptoms
- **Multiple Doctor Options**: Choose from available doctors with ratings and experience
- **Real-time Availability**: See which doctors are currently available
- **Appointment Tracking**: View, update, and cancel appointments

### 🚨 Emergency Services
- **One-Click SOS**: Emergency alert with automatic location detection
- **Nearby Hospitals**: Find closest hospitals with directions (up to 10km radius)
- **First Aid Instructions**: Step-by-step guidance for common emergencies
- **Voice Instructions**: Text-to-speech for hands-free first aid
- **Tutorial Videos**: Educational videos for emergency procedures
- **Emergency Contacts**: Quick access to ambulance, police, fire services

### 📋 Medical Records
- **Digital Storage**: Secure storage of diagnoses, prescriptions, lab reports
- **Easy Management**: Add, view, and delete medical records
- **Doctor Notes**: Track which doctor provided each record
- **Date Tracking**: Organize records chronologically

### 🩺 Smart Features
- Disease-to-specialization mapping (Cardiology, Dermatology, Orthopedics, etc.)
- Doctor rating and experience system
- Hospital location mapping with coordinates
- Emergency type categorization
- Consultation fee transparency

## 🛠️ Technology Stack

### Backend (Flask)
- **Flask 3.0** - Web framework
- **SQLAlchemy** - ORM
- **SQLite** - Database
- **Flask-CORS** - Cross-origin support
- **pyttsx3** - Text-to-speech
- **geopy** - Location services

### Frontend (React)
- **React 18** - UI framework
- **React Router v6** - Navigation
- **Axios** - API client
- **Lucide React** - Icons
- **CSS3** - Modern styling

## 📁 Project Structure

```
smart-healthcare-system/
├── backend/                    # Flask Backend
│   ├── routes/                # API routes
│   │   ├── appointments.py
│   │   ├── doctors.py
│   │   ├── patients.py
│   │   ├── emergency.py
│   │   └── medical_records.py
│   ├── services/              # Business logic
│   │   ├── doctor_assignment.py
│   │   ├── first_aid_service.py
│   │   └── location_service.py
│   ├── app.py                # Main application
│   ├── models.py             # Database models
│   ├── config.py             # Configuration
│   └── requirements.txt      # Dependencies
│
└── frontend/                  # React Frontend
    ├── src/
    │   ├── components/       # Reusable components
    │   ├── pages/           # Page components
    │   ├── services/        # API integration
    │   ├── App.jsx          # Main app
    │   └── App.css          # Styles
    └── package.json         # Dependencies
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install Python dependencies**
```bash
pip install -r requirements.txt
```

3. **Run the Flask server**
```bash
python app.py
```

Backend will start at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install npm dependencies**
```bash
npm install
```

3. **Start React development server**
```bash
npm start
```

Frontend will open at `http://localhost:3000`

## 📊 Sample Data

The system comes pre-seeded with:
- **2 Hospitals** (City General Hospital, St. Mary Medical Center)
- **6 Doctors** across specializations:
  - Dr. Sarah Johnson (Cardiology)
  - Dr. Michael Chen (Neurology)
  - Dr. Emily Davis (Dermatology)
  - Dr. Robert Martinez (Orthopedics)
  - Dr. Jessica Lee (General Medicine)
  - Dr. David Brown (ENT)
- **1 Sample Patient** (John Doe, ID: 1)

## 🔌 API Endpoints

### Patients
- `POST /api/patients` - Register patient
- `GET /api/patients/:id` - Get patient
- `PUT /api/patients/:id` - Update patient

### Doctors
- `POST /api/doctors/assign` - Get doctor recommendations
- `GET /api/doctors` - List doctors
- `GET /api/doctors/:id` - Get doctor details

### Appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/patient/:id` - Get patient appointments
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

### Emergency
- `POST /api/emergency/sos` - Trigger SOS
- `POST /api/emergency/hospitals/nearby` - Find hospitals
- `POST /api/emergency/first-aid` - Get first aid
- `POST /api/emergency/first-aid/speak` - Voice instructions
- `GET /api/emergency/videos` - Emergency videos

### Medical Records
- `POST /api/medical-records` - Create record
- `GET /api/medical-records/patient/:id` - Get records
- `PUT /api/medical-records/:id` - Update record
- `DELETE /api/medical-records/:id` - Delete record

## 🎨 Design Features

- **Modern UI**: Clean, professional healthcare interface
- **Responsive**: Mobile-friendly design
- **Accessibility**: High contrast, readable fonts
- **Color System**: Consistent teal/blue color scheme
- **Smooth Animations**: Hover effects and transitions
- **Status Badges**: Visual indicators for availability, status
- **Card Layout**: Organized, scannable information

## 🔐 Security Notes

This is a demonstration project. For production use:
- Implement proper authentication (JWT, OAuth)
- Add authorization and role-based access
- Encrypt sensitive data
- Use HTTPS
- Add input validation and sanitization
- Implement rate limiting
- Use environment variables for secrets

## 📝 License

This project is open source and available for educational purposes.

## 👥 Authors

Smart Healthcare Development Team

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Support

Give a ⭐️ if this project helped you!
