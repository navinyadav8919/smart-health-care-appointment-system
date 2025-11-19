from flask import Flask, jsonify
from flask_cors import CORS
from config import config
from models import db
from routes.appointments import appointments_bp
from routes.doctors import doctors_bp
from routes.patients import patients_bp
from routes.emergency import emergency_bp
from routes.medical_records import medical_records_bp

def create_app(config_name='development'):
    app = Flask(__name__)
    app.config.from_object(config[config_name])
    CORS(app)
    db.init_app(app)

    app.register_blueprint(appointments_bp)
    app.register_blueprint(doctors_bp)
    app.register_blueprint(patients_bp)
    app.register_blueprint(emergency_bp)
    app.register_blueprint(medical_records_bp)

    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({'status': 'healthy', 'message': 'Smart Healthcare API is running'}), 200

    with app.app_context():
        db.create_all()
        seed_database()

    return app

def seed_database():
    from models import Doctor, Hospital, Patient

    if Doctor.query.first():
        return

    hospitals = [
        Hospital(name='City General Hospital', address='123 Main St, Downtown',
                phone='555-0100', emergency_phone='555-0911',
                latitude=40.7128, longitude=-74.0060, has_emergency=True, has_icu=True),
        Hospital(name='St. Mary Medical Center', address='456 Health Ave, Midtown',
                phone='555-0200', emergency_phone='555-0922',
                latitude=40.7589, longitude=-73.9851, has_emergency=True, has_icu=True)
    ]

    for hospital in hospitals:
        db.session.add(hospital)
    db.session.commit()

    doctors_data = [
        {'name': 'Dr. Sarah Johnson', 'specialization': 'Cardiology', 'email': 'sarah.johnson@hospital.com',
         'phone': '555-1001', 'experience': 15, 'rating': 4.8, 'availability': True, 'consultation_fee': 150.0, 'hospital_id': 1},
        {'name': 'Dr. Michael Chen', 'specialization': 'Neurology', 'email': 'michael.chen@hospital.com',
         'phone': '555-1002', 'experience': 12, 'rating': 4.9, 'availability': True, 'consultation_fee': 180.0, 'hospital_id': 1},
        {'name': 'Dr. Emily Davis', 'specialization': 'Dermatology', 'email': 'emily.davis@hospital.com',
         'phone': '555-1003', 'experience': 8, 'rating': 4.7, 'availability': True, 'consultation_fee': 120.0, 'hospital_id': 2},
        {'name': 'Dr. Robert Martinez', 'specialization': 'Orthopedics', 'email': 'robert.martinez@hospital.com',
         'phone': '555-1004', 'experience': 20, 'rating': 4.9, 'availability': False, 'consultation_fee': 200.0, 'hospital_id': 2},
        {'name': 'Dr. Jessica Lee', 'specialization': 'General Medicine', 'email': 'jessica.lee@hospital.com',
         'phone': '555-1005', 'experience': 10, 'rating': 4.6, 'availability': True, 'consultation_fee': 100.0, 'hospital_id': 1},
        {'name': 'Dr. David Brown', 'specialization': 'ENT', 'email': 'david.brown@hospital.com',
         'phone': '555-1006', 'experience': 14, 'rating': 4.8, 'availability': True, 'consultation_fee': 130.0, 'hospital_id': 2}
    ]

    for doctor_data in doctors_data:
        doctor = Doctor(**doctor_data)
        db.session.add(doctor)

    patient = Patient(name='John Doe', email='john.doe@email.com', phone='555-2001',
                     age=35, gender='Male', blood_group='O+',
                     address='789 Patient Rd, Suburbs', emergency_contact='555-2002')
    db.session.add(patient)

    db.session.commit()
    print("✅ Database seeded with sample data")

if __name__ == '__main__':
    app = create_app()
    print("🏥 Smart Healthcare API starting...")
    print("📍 API running at: http://localhost:5000")
    print("📊 Health check: http://localhost:5000/api/health")
    app.run(debug=True, port=5000)
