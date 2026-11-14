const { MongoClient } = require("mongodb");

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
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const client = await getClient();
    const db = client.db("hepatotwin_prod");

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
      newPatient.created_at = new Date().toISOString();
      const result = await db.collection("patients").insertOne(newPatient);
      return res.status(201).json({ success: true, insertedId: result.insertedId, patient: newPatient });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("MongoDB patients API error:", err);
    return res.status(500).json({ error: err.message });
  }
};
