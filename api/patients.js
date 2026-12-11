const { MongoClient, ObjectId } = require("mongodb");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://mohamedkador549_db_user:uU7ksfJqkDyJIznf@cluster0.qukm3ui.mongodb.net/hepatotwin_prod?retryWrites=true&w=majority";

let cachedClient = null;

async function getClient() {
  if (cachedClient) return cachedClient;
  const client = new MongoClient(MONGODB_URI, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });
  await client.connect();
  cachedClient = client;
  return client;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const client = await getClient();
    const db = client.db("hepatotwin_prod");
    const now = new Date().toISOString();

    if (req.method === "GET") {
      const patients = await db.collection("patients").find({}).toArray();
      const visits = await db.collection("clinical_visits").find({}).toArray();
      return res.status(200).json({ success: true, count: patients.length, patients, visits });
    }

    if (req.method === "POST") {
      const newPatient = req.body;
      if (!newPatient || !newPatient.name) {
        return res.status(400).json({ error: "Missing patient name" });
      }
      newPatient.created_at = now;
      newPatient.updated_at = now;
      const result = await db.collection("patients").insertOne(newPatient);

      // Audit log in MongoDB
      await db.collection("access_logs").insertOne({
        action: "PATIENT_CREATED",
        patient_name: newPatient.name,
        patient_mrn: newPatient.mrn || "NEW",
        timestamp: now,
        ip: req.headers["x-forwarded-for"] || "client-web"
      });

      return res.status(201).json({ success: true, insertedId: result.insertedId, patient: newPatient });
    }

    if (req.method === "PUT") {
      const payload = req.body;

      // Case 1: Bulk roster sync
      if (payload && Array.isArray(payload.patients)) {
        for (const p of payload.patients) {
          const filter = p.mrn ? { mrn: p.mrn } : { id: p.id };
          const updateDoc = { ...p, updated_at: now };
          delete updateDoc._id;
          await db.collection("patients").updateOne(filter, { $set: updateDoc }, { upsert: true });
        }
        await db.collection("access_logs").insertOne({
          action: "ROSTER_SYNC",
          count: payload.patients.length,
          timestamp: now,
          ip: req.headers["x-forwarded-for"] || "client-web"
        });
        return res.status(200).json({ success: true, message: "Bulk roster synced to MongoDB Atlas", count: payload.patients.length });
      }

      // Case 2: Single patient update
      const p = payload;
      if (!p || (!p.id && !p.mrn)) {
        return res.status(400).json({ error: "Missing patient identifier (id or mrn)" });
      }
      const filter = p.mrn ? { mrn: p.mrn } : { id: p.id };
      const updateDoc = { ...p, updated_at: now };
      delete updateDoc._id;

      await db.collection("patients").updateOne(filter, { $set: updateDoc }, { upsert: true });

      // Audit log in MongoDB
      await db.collection("access_logs").insertOne({
        action: "PATIENT_UPDATED",
        patient_name: p.name || "",
        patient_mrn: p.mrn || p.id,
        timestamp: now,
        ip: req.headers["x-forwarded-for"] || "client-web"
      });

      return res.status(200).json({ success: true, message: "Patient updated in MongoDB Atlas", patient: p });
    }

    if (req.method === "DELETE") {
      const payload = req.body || req.query || {};
      if (payload.clear_all === true || req.query.clear_all === "true") {
        await db.collection("patients").deleteMany({});
        await db.collection("access_logs").insertOne({
          action: "ALL_PATIENTS_CLEARED",
          timestamp: now,
          ip: req.headers["x-forwarded-for"] || "client-web"
        });
        return res.status(200).json({ success: true, message: "All patients purged from MongoDB Atlas" });
      }

      const filter = payload.mrn ? { mrn: payload.mrn } : (payload.id ? { id: payload.id } : null);
      if (!filter) {
        return res.status(400).json({ error: "Missing patient identifier (id or mrn)" });
      }
      await db.collection("patients").deleteOne(filter);
      await db.collection("access_logs").insertOne({
        action: "PATIENT_DELETED",
        patient_mrn: payload.mrn || payload.id,
        timestamp: now,
        ip: req.headers["x-forwarded-for"] || "client-web"
      });
      return res.status(200).json({ success: true, message: "Patient deleted from MongoDB Atlas" });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("MongoDB patients API error:", err);
    return res.status(500).json({ error: err.message });
  }
};
