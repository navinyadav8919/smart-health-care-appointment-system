from models import Doctor, db

class DoctorAssignmentService:
    """AI-based doctor assignment based on disease/issue"""

    DISEASE_SPECIALIZATION_MAP = {
        'heart': 'Cardiology', 'chest pain': 'Cardiology', 'blood pressure': 'Cardiology', 'cardiac': 'Cardiology',
        'skin': 'Dermatology', 'rash': 'Dermatology', 'acne': 'Dermatology', 'allergy': 'Dermatology',
        'bone': 'Orthopedics', 'fracture': 'Orthopedics', 'joint': 'Orthopedics', 'back pain': 'Orthopedics', 'knee': 'Orthopedics',
        'headache': 'Neurology', 'migraine': 'Neurology', 'seizure': 'Neurology', 'brain': 'Neurology',
        'stomach': 'Gastroenterology', 'digestion': 'Gastroenterology', 'liver': 'Gastroenterology', 'abdomen': 'Gastroenterology',
        'ear': 'ENT', 'nose': 'ENT', 'throat': 'ENT', 'hearing': 'ENT',
        'eye': 'Ophthalmology', 'vision': 'Ophthalmology', 'sight': 'Ophthalmology',
        'fever': 'General Medicine', 'cold': 'General Medicine', 'cough': 'General Medicine', 'flu': 'General Medicine', 'diabetes': 'General Medicine',
    }

    @staticmethod
    def assign_doctors(disease_issue):
        disease_lower = disease_issue.lower()
        specialization = 'General Medicine'

        for keyword, spec in DoctorAssignmentService.DISEASE_SPECIALIZATION_MAP.items():
            if keyword in disease_lower:
                specialization = spec
                break

        doctors = Doctor.query.filter_by(specialization=specialization).all()
        if not doctors:
            doctors = Doctor.query.filter_by(specialization='General Medicine').all()

        available_doctors = [d for d in doctors if d.availability]
        unavailable_doctors = [d for d in doctors if not d.availability]

        available_doctors.sort(key=lambda x: x.rating, reverse=True)
        unavailable_doctors.sort(key=lambda x: x.rating, reverse=True)

        return {
            'specialization': specialization,
            'available_doctors': [d.to_dict() for d in available_doctors],
            'unavailable_doctors': [d.to_dict() for d in unavailable_doctors]
        }

    @staticmethod
    def get_all_specializations():
        specializations = db.session.query(Doctor.specialization).distinct().all()
        return [s[0] for s in specializations]
