from flask import Blueprint, request, jsonify
from models import db, Patient

patients_bp = Blueprint('patients', __name__)

@patients_bp.route('/api/patients', methods=['POST'])
def create_patient():
    try:
        data = request.json
        required_fields = ['name', 'email', 'phone', 'age', 'gender']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        existing_patient = Patient.query.filter_by(email=data['email']).first()
        if existing_patient:
            return jsonify({'error': 'Email already registered'}), 400

        patient = Patient(
            name=data['name'], email=data['email'], phone=data['phone'],
            age=data['age'], gender=data['gender'],
            blood_group=data.get('blood_group', ''),
            address=data.get('address', ''),
            emergency_contact=data.get('emergency_contact', '')
        )

        db.session.add(patient)
        db.session.commit()

        return jsonify({'message': 'Patient registered successfully', 'patient': patient.to_dict()}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@patients_bp.route('/api/patients/<int:patient_id>', methods=['GET'])
def get_patient(patient_id):
    patient = Patient.query.get(patient_id)
    if not patient:
        return jsonify({'error': 'Patient not found'}), 404
    return jsonify(patient.to_dict()), 200

@patients_bp.route('/api/patients/<int:patient_id>', methods=['PUT'])
def update_patient(patient_id):
    patient = Patient.query.get(patient_id)
    if not patient:
        return jsonify({'error': 'Patient not found'}), 404

    data = request.json
    updatable_fields = ['name', 'phone', 'age', 'blood_group', 'address', 'emergency_contact']
    for field in updatable_fields:
        if field in data:
            setattr(patient, field, data[field])

    db.session.commit()
    return jsonify({'message': 'Patient updated successfully', 'patient': patient.to_dict()}), 200
