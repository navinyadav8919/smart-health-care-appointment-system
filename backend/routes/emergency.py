from flask import Blueprint, request, jsonify
from models import db, EmergencyContact
from services.first_aid_service import FirstAidService
from services.location_service import LocationService
from config import Config

emergency_bp = Blueprint('emergency', __name__)
first_aid_service = FirstAidService()

@emergency_bp.route('/api/emergency/sos', methods=['POST'])
def trigger_sos():
    try:
        data = request.json
        emergency = EmergencyContact(
            patient_id=data.get('patient_id'),
            emergency_type=data.get('emergency_type', 'unknown'),
            latitude=data.get('latitude'),
            longitude=data.get('longitude')
        )

        db.session.add(emergency)
        db.session.commit()

        nearest_hospital = None
        if data.get('latitude') and data.get('longitude'):
            nearest_hospital = LocationService.find_nearest_emergency_hospital(data['latitude'], data['longitude'])

        return jsonify({
            'message': 'Emergency SOS triggered',
            'emergency_id': emergency.id,
            'emergency_contacts': Config.EMERGENCY_CONTACTS,
            'nearest_hospital': nearest_hospital
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@emergency_bp.route('/api/emergency/hospitals/nearby', methods=['POST'])
def get_nearby_hospitals():
    data = request.json
    if 'latitude' not in data or 'longitude' not in data:
        return jsonify({'error': 'latitude and longitude required'}), 400

    radius = data.get('radius_km', 10)
    hospitals = LocationService.find_nearby_hospitals(data['latitude'], data['longitude'], radius)
    return jsonify(hospitals), 200

@emergency_bp.route('/api/emergency/first-aid', methods=['POST'])
def get_first_aid():
    data = request.json
    if 'emergency_type' not in data:
        return jsonify({'error': 'emergency_type is required'}), 400

    instructions = first_aid_service.get_instructions(data['emergency_type'])
    return jsonify(instructions), 200

@emergency_bp.route('/api/emergency/first-aid/speak', methods=['POST'])
def speak_first_aid():
    data = request.json
    if 'emergency_type' not in data:
        return jsonify({'error': 'emergency_type is required'}), 400

    result = first_aid_service.speak_instructions(data['emergency_type'])
    return jsonify(result), 200

@emergency_bp.route('/api/emergency/videos', methods=['GET'])
def get_emergency_videos():
    videos = [
        {'id': 1, 'title': 'CPR - Cardiopulmonary Resuscitation', 'description': 'Learn how to perform CPR on adults',
         'thumbnail': 'https://i.ytimg.com/vi/DUaxt8OlT3o/maxresdefault.jpg',
         'url': 'https://www.youtube.com/watch?v=hTS6gtaTHcI', 'duration': '3:45', 'category': 'Life-Saving'},
        {'id': 2, 'title': 'Heimlich Maneuver for Choking', 'description': 'How to help someone who is choking',
         'thumbnail': 'https://img.youtube.com/vi/7CgtIgSyAiU/maxresdefault.jpg',
         'url': 'https://www.youtube.com/watch?v=7CgtIgSyAiU', 'duration': '2:30', 'category': 'Choking'},
        {'id': 3, 'title': 'How to Stop Severe Bleeding', 'description': 'Emergency bleeding control techniques',
         'thumbnail': 'https://static01.nyt.com/images/2017/10/05/well/family/well-bleed-firstaid/well-bleed-firstaid-superJumbo.jpg',
         'url': 'https://www.youtube.com/watch?v=mhBe7Q6mH3U', 'duration': '4:15', 'category': 'Bleeding'},
        {'id': 4, 'title': 'First Aid for Burns', 'description': 'Treating burns and scalds',
         'thumbnail': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAdyUPnC-Rj6EiT3rybM-mHla5Zs7arKbS4Q&s',
         'url': 'https://www.youtube.com/watch?v=zaDkQ6SFJpQ', 'duration': '3:20', 'category': 'Burns'},
        {'id': 5, 'title': 'How to Treat a Fracture', 'description': 'Immobilizing broken bones',
         'thumbnail': 'https://www.verywellhealth.com/thmb/QCMLtLkHBWJfO4VRGjChCt1hEkI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/how-to-heal-a-broken-bone-quickly-2549327-5bb7c3c5c9e77c0051574e48.png',
         'url': 'https://www.youtube.com/watch?v=sPzXAVNVJr0', 'duration': '5:00', 'category': 'Fractures'}
    ]

    category = request.args.get('category')
    if category:
        videos = [v for v in videos if v['category'].lower() == category.lower()]

    return jsonify(videos), 200
