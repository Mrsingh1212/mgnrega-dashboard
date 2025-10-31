import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { fetchAndStoreData } from "./utils/fetchData.js";
import mgnregaRoutes from "./routes/mgnregaRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    fetchAndStoreData(); // optional auto-refresh
  })
  .catch((err) => console.error(err));

app.use("/api/mgnrega", mgnregaRoutes);

app.listen(process.env.PORT || 5000, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);

app.get("/api/test", (req, res) => {
  res.json({ message: "Frontend-Backend connection successful 🎉" });
});

// Example locate route
app.get("/api/mgnrega/locate", async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon)
    return res.status(400).json({ error: "Missing coordinates" });

  // Example: use a simple district mapping
  // In production, use reverse geocoding (like Nominatim or Google Maps API)
  if (lon > 72 && lon < 73 && lat > 18 && lat < 20)
    return res.json({ district: "Raigad" });
  else
    return res.status(404).json({ error: "District not found" });
});
