import sys
import os
import json

def main():
    if len(sys.argv) < 2:
        print("Usage: python upload_to_mongodb.py <MONGODB_CONNECTION_STRING>")
        print("Example:")
        print('  python upload_to_mongodb.py "mongodb+srv://hepatotwin_admin:DoctorTarek2026!@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority"')
        sys.exit(1)

    uri = sys.argv[1]
    
    try:
        from pymongo import MongoClient
    except ImportError:
        print("Installing pymongo...")
        import subprocess
        subprocess.check_call([sys.executable, "-m", "pip", "install", "pymongo[srv]"])
        from pymongo import MongoClient

    print("Connecting to MongoDB Atlas...")
    client = MongoClient(uri)
    db = client["hepatotwin_prod"]
    
    # 1. Doctors
    with open("mongodb_data/doctors.json", "r", encoding="utf-8") as f:
        doctors = json.load(f)
    db.doctors.delete_many({})
    db.doctors.insert_many(doctors)
    print(f"✅ Uploaded {len(doctors)} doctors to collection 'doctors'")

    # 2. Patients
    with open("mongodb_data/patients.json", "r", encoding="utf-8") as f:
        patients = json.load(f)
    db.patients.delete_many({})
    db.patients.insert_many(patients)
    print(f"✅ Uploaded {len(patients)} patients to collection 'patients'")

    # 3. Clinical Visits
    with open("mongodb_data/clinical_visits.json", "r", encoding="utf-8") as f:
        visits = json.load(f)
    db.clinical_visits.delete_many({})
    db.clinical_visits.insert_many(visits)
    print(f"✅ Uploaded {len(visits)} clinical visits to collection 'clinical_visits'")

    print("\n🎉 All database collections successfully created and seeded in MongoDB Atlas!")
    print(f"Database Name: hepatotwin_prod")
    print(f"Collections: doctors, patients, clinical_visits")

if __name__ == "__main__":
    main()
