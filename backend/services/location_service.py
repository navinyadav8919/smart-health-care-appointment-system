from geopy.distance import geodesic
from models import Hospital

class LocationService:
    """Find nearby hospitals based on user location"""

    @staticmethod
    def find_nearby_hospitals(user_lat, user_lon, radius_km=10):
        hospitals = Hospital.query.filter(
            Hospital.latitude.isnot(None),
            Hospital.longitude.isnot(None)
        ).all()

        user_location = (user_lat, user_lon)
        hospital_distances = []

        for hospital in hospitals:
            hospital_location = (hospital.latitude, hospital.longitude)
            distance = geodesic(user_location, hospital_location).kilometers

            if distance <= radius_km:
                hospital_data = hospital.to_dict()
                hospital_data['distance_km'] = round(distance, 2)
                hospital_distances.append(hospital_data)

        hospital_distances.sort(key=lambda x: x['distance_km'])
        return hospital_distances

    @staticmethod
    def find_nearest_emergency_hospital(user_lat, user_lon):
        emergency_hospitals = Hospital.query.filter_by(has_emergency=True).filter(
            Hospital.latitude.isnot(None),
            Hospital.longitude.isnot(None)
        ).all()

        if not emergency_hospitals:
            emergency_hospitals = Hospital.query.filter(
                Hospital.latitude.isnot(None),
                Hospital.longitude.isnot(None)
            ).all()

        user_location = (user_lat, user_lon)
        nearest = None
        min_distance = float('inf')

        for hospital in emergency_hospitals:
            hospital_location = (hospital.latitude, hospital.longitude)
            distance = geodesic(user_location, hospital_location).kilometers

            if distance < min_distance:
                min_distance = distance
                nearest = hospital

        if nearest:
            result = nearest.to_dict()
            result['distance_km'] = round(min_distance, 2)
            return result

        return None

    @staticmethod
    def get_directions_url(user_lat, user_lon, hospital_lat, hospital_lon):
        return f"https://www.google.com/maps/dir/{user_lat},{user_lon}/{hospital_lat},{hospital_lon}"
