from flask import Blueprint, request, jsonify
from models import db, Appointment, Patient, Doctor
from services.doctor_assignment import DoctorAssignmentService
from datetime import datetime

appointments_bp = Blueprint('appointments', __name__)

@appointments_bp.route('/api/appointments', methods=['POST'])
def create_appointment():
    try:
        data = request.json
        required_fields = ['patient_id', 'disease_issue', 'appointment_date']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        patient = Patient.query.get(data['patient_id'])
        if not patient:
            return jsonify({'error': 'Patient not found'}), 404

        doctor_id = data.get('doctor_id')
        if not doctor_id:
            assignment = DoctorAssignmentService.assign_doctors(data['disease_issue'])
            if assignment['available_doctors']:
                doctor_id = assignment['available_doctors'][0]['id']
            else:
                return jsonify({'error': 'No doctors available', 'message': 'All doctors are currently unavailable. Please try emergency services.'}), 404

        doctor = Doctor.query.get(doctor_id)
        if not doctor:
            return jsonify({'error': 'Doctor not found'}), 404

        appointment_date = datetime.fromisoformat(data['appointment_date'].replace('Z', '+00:00'))

        appointment = Appointment(
            patient_id=data['patient_id'],
            doctor_id=doctor_id,
            disease_issue=data['disease_issue'],
            appointment_date=appointment_date,
            notes=data.get('notes', '')
        )

        db.session.add(appointment)
        db.session.commit()

        return jsonify({'message': 'Appointment created successfully', 'appointment': appointment.to_dict()}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@appointments_bp.route('/api/appointments/<int:appointment_id>', methods=['GET'])
def get_appointment(appointment_id):
    appointment = Appointment.query.get(appointment_id)
    if not appointment:
        return jsonify({'error': 'Appointment not found'}), 404
    return jsonify(appointment.to_dict()), 200

@appointments_bp.route('/api/appointments/patient/<int:patient_id>', methods=['GET'])
def get_patient_appointments(patient_id):
    appointments = Appointment.query.filter_by(patient_id=patient_id).order_by(Appointment.appointment_date.desc()).all()
    return jsonify([apt.to_dict() for apt in appointments]), 200

@appointments_bp.route('/api/appointments/<int:appointment_id>', methods=['PUT'])
def update_appointment(appointment_id):
    appointment = Appointment.query.get(appointment_id)
    if not appointment:
        return jsonify({'error': 'Appointment not found'}), 404

    data = request.json
    if 'appointment_date' in data:
        appointment.appointment_date = datetime.fromisoformat(data['appointment_date'].replace('Z', '+00:00'))
    if 'status' in data:
        appointment.status = data['status']
    if 'notes' in data:
        appointment.notes = data['notes']

    db.session.commit()
    return jsonify({'message': 'Appointment updated successfully', 'appointment': appointment.to_dict()}), 200

@appointments_bp.route('/api/appointments/<int:appointment_id>', methods=['DELETE'])
def cancel_appointment(appointment_id):
    appointment = Appointment.query.get(appointment_id)
    if not appointment:
        return jsonify({'error': 'Appointment not found'}), 404

    appointment.status = 'cancelled'
    db.session.commit()
    return jsonify({'message': 'Appointment cancelled successfully'}), 200
