from flask import Blueprint, request, jsonify
from models import Doctor
from services.doctor_assignment import DoctorAssignmentService

doctors_bp = Blueprint('doctors', __name__)

@doctors_bp.route('/api/doctors/assign', methods=['POST'])
def assign_doctors():
    data = request.json
    if 'disease_issue' not in data:
        return jsonify({'error': 'disease_issue is required'}), 400

    result = DoctorAssignmentService.assign_doctors(data['disease_issue'])
    return jsonify(result), 200

@doctors_bp.route('/api/doctors', methods=['GET'])
def get_all_doctors():
    specialization = request.args.get('specialization')
    availability = request.args.get('availability')

    query = Doctor.query
    if specialization:
        query = query.filter_by(specialization=specialization)
    if availability is not None:
        avail_bool = availability.lower() == 'true'
        query = query.filter_by(availability=avail_bool)

    doctors = query.all()
    return jsonify([doctor.to_dict() for doctor in doctors]), 200

@doctors_bp.route('/api/doctors/<int:doctor_id>', methods=['GET'])
def get_doctor(doctor_id):
    doctor = Doctor.query.get(doctor_id)
    if not doctor:
        return jsonify({'error': 'Doctor not found'}), 404
    return jsonify(doctor.to_dict()), 200

@doctors_bp.route('/api/doctors/specializations', methods=['GET'])
def get_specializations():
    specializations = DoctorAssignmentService.get_all_specializations()
    return jsonify(specializations), 200
