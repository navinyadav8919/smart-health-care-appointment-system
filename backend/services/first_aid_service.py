import pyttsx3
import threading
import queue

class FirstAidService:
    """Provides voice-based first aid instructions"""
    
    FIRST_AID_INSTRUCTIONS = {
        'heart attack': [
            'Call emergency services immediately',
            'Have the person sit down and rest',
            'If they have aspirin, give them 300mg to chew',
            'Loosen any tight clothing',
            'Monitor their breathing and pulse',
            'Be prepared to perform CPR if needed'
        ],
        'choking': [
            'Encourage coughing if they can',
            'Perform 5 back blows between shoulder blades',
            'Then perform 5 abdominal thrusts (Heimlich maneuver)',
            'Repeat until object is dislodged',
            'Call emergency services if unsuccessful'
        ],
        'bleeding': [
            'Apply direct pressure to the wound with a clean cloth',
            'Elevate the injured area above heart level if possible',
            'Do not remove embedded objects',
            'Apply additional cloths if blood soaks through',
            'Call emergency services for severe bleeding'
        ],
        'burns': [
            'Cool the burn with running water for 10-20 minutes',
            'Remove jewelry and tight clothing before swelling',
            'Cover with a sterile, non-stick bandage',
            'Do not apply ice, butter, or ointments',
            'Seek medical attention for severe burns'
        ],
        'fracture': [
            'Do not move the injured person unless necessary',
            'Immobilize the injured area',
            'Apply ice packs to reduce swelling',
            'Do not try to realign the bone',
            'Call emergency services'
        ],
        'seizure': [
            'Protect the person from injury by moving nearby objects',
            'Place something soft under their head',
            'Turn them on their side to keep airway clear',
            'Do not restrain them or put anything in their mouth',
            'Time the seizure and call emergency if it lasts over 5 minutes'
        ],
        'unconscious': [
            'Check for responsiveness by tapping and shouting',
            'Call emergency services immediately',
            'Check for breathing and pulse',
            'If no breathing, begin CPR',
            'Place in recovery position if breathing'
        ],
        'allergic reaction': [
            'Call emergency services if severe',
            'Use epinephrine auto-injector if available',
            'Have the person lie down with legs elevated',
            'Loosen tight clothing',
            'Monitor breathing and be prepared for CPR'
        ]
    }
    
    def __init__(self):
        """Initialize without creating engine immediately"""
        self.speech_queue = queue.Queue()
        self.is_speaking = False
    
    def get_instructions(self, emergency_type):
        """Get first aid instructions for emergency type"""
        emergency_lower = emergency_type.lower()
        
        for key, instructions in self.FIRST_AID_INSTRUCTIONS.items():
            if key in emergency_lower or emergency_lower in key:
                return {
                    'emergency_type': key.title(),
                    'instructions': instructions
                }
        
        return {
            'emergency_type': 'General Emergency',
            'instructions': [
                'Stay calm and assess the situation',
                'Call emergency services immediately',
                'Ensure the area is safe',
                'Do not move the injured person unless in immediate danger',
                'Provide comfort and reassurance',
                'Wait for professional help to arrive'
            ]
        }
    
    def speak_instructions(self, emergency_type):
        """Speak first aid instructions using text-to-speech (non-blocking)"""
        instructions_data = self.get_instructions(emergency_type)
        
        # Check if already speaking
        if self.is_speaking:
            return {
                'success': False,
                'message': 'Already speaking. Please wait.',
                'instructions': instructions_data
            }
        
        # Start speaking in a separate thread
        def speak_thread():
            self.is_speaking = True
            try:
                # Create a new engine instance for this thread
                engine = pyttsx3.init()
                engine.setProperty('rate', 150)
                engine.setProperty('volume', 1.0)
                
                # Create intro message
                intro = f"First aid instructions for {instructions_data['emergency_type']}."
                engine.say(intro)
                
                # Speak each instruction with numbering
                for i, instruction in enumerate(instructions_data['instructions'], 1):
                    message = f"Step {i}. {instruction}"
                    engine.say(message)
                
                # Run and wait
                engine.runAndWait()
                engine.stop()
                
            except Exception as e:
                print(f"Speech error: {e}")
            finally:
                self.is_speaking = False
        
        # Start the thread
        thread = threading.Thread(target=speak_thread, daemon=True)
        thread.start()
        
        return {
            'success': True,
            'message': 'Speaking instructions',
            'instructions': instructions_data
        }
