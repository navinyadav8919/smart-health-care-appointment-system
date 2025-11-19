from flask import Blueprint, request, jsonify
from models import db, MedicalRecord, Patient
from datetime import datetime

medical_records_bp = Blueprint('medical_records', __name__)

@medical_records_bp.route('/api/medical-records', methods=['POST'])
def create_record():
    try:
        data = request.json
        required_fields = ['patient_id', 'record_type', 'title', 'record_date']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        patient = Patient.query.get(data['patient_id'])
        if not patient:
            return jsonify({'error': 'Patient not found'}), 404

        record_date = datetime.fromisoformat(data['record_date'].replace('Z', '+00:00'))

        record = MedicalRecord(
            patient_id=data['patient_id'], record_type=data['record_type'],
            title=data['title'], description=data.get('description', ''),
            doctor_name=data.get('doctor_name', ''), record_date=record_date,
            file_url=data.get('file_url', '')
        )

        db.session.add(record)
        db.session.commit()

        return jsonify({'message': 'Medical record created successfully', 'record': record.to_dict()}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@medical_records_bp.route('/api/medical-records/patient/<int:patient_id>', methods=['GET'])
def get_patient_records(patient_id):
    record_type = request.args.get('type')
    query = MedicalRecord.query.filter_by(patient_id=patient_id)
    if record_type:
        query = query.filter_by(record_type=record_type)
    records = query.order_by(MedicalRecord.record_date.desc()).all()
    return jsonify([record.to_dict() for record in records]), 200

@medical_records_bp.route('/api/medical-records/<int:record_id>', methods=['GET'])
def get_record(record_id):
    record = MedicalRecord.query.get(record_id)
    if not record:
        return jsonify({'error': 'Record not found'}), 404
    return jsonify(record.to_dict()), 200

@medical_records_bp.route('/api/medical-records/<int:record_id>', methods=['PUT'])
def update_record(record_id):
    record = MedicalRecord.query.get(record_id)
    if not record:
        return jsonify({'error': 'Record not found'}), 404

    data = request.json
    if 'title' in data: record.title = data['title']
    if 'description' in data: record.description = data['description']
    if 'doctor_name' in data: record.doctor_name = data['doctor_name']
    if 'file_url' in data: record.file_url = data['file_url']

    db.session.commit()
    return jsonify({'message': 'Record updated successfully', 'record': record.to_dict()}), 200

@medical_records_bp.route('/api/medical-records/<int:record_id>', methods=['DELETE'])
def delete_record(record_id):
    record = MedicalRecord.query.get(record_id)
    if not record:
        return jsonify({'error': 'Record not found'}), 404

    db.session.delete(record)
    db.session.commit()
    return jsonify({'message': 'Record deleted successfully'}), 200
