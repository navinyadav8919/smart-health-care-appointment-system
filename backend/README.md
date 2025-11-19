# Smart Healthcare Backend (Flask)

## Setup Instructions

### 1. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Run the Application
```bash
python app.py
```

The API will start at `http://localhost:5000`

### 3. Test the API
Visit: `http://localhost:5000/api/health`

## API Endpoints

### Patients
- POST /api/patients - Register new patient
- GET /api/patients/:id - Get patient details
- PUT /api/patients/:id - Update patient

### Doctors
- POST /api/doctors/assign - Get doctor recommendations
- GET /api/doctors - List all doctors
- GET /api/doctors/:id - Get doctor details
- GET /api/doctors/specializations - Get all specializations

### Appointments
- POST /api/appointments - Create appointment
- GET /api/appointments/:id - Get appointment
- GET /api/appointments/patient/:id - Get patient appointments
- PUT /api/appointments/:id - Update appointment
- DELETE /api/appointments/:id - Cancel appointment

### Emergency
- POST /api/emergency/sos - Trigger SOS
- POST /api/emergency/hospitals/nearby - Find nearby hospitals
- POST /api/emergency/first-aid - Get first aid instructions
- POST /api/emergency/first-aid/speak - Speak instructions
- GET /api/emergency/videos - Get emergency videos

### Medical Records
- POST /api/medical-records - Create record
- GET /api/medical-records/patient/:id - Get patient records
- GET /api/medical-records/:id - Get specific record
- PUT /api/medical-records/:id - Update record
- DELETE /api/medical-records/:id - Delete record

## Database
SQLite database will be created automatically at `backend/database.db`

## Sample Data
The application seeds sample data including:
- 2 Hospitals
- 6 Doctors (various specializations)
- 1 Sample Patient (John Doe, ID: 1)
