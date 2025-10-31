import express from "express";
import Mgnrega from "../models/MgnregaModel.js";
const router = express.Router();

// Get all data
router.get("/", async (req, res) => {
  try {
    const data = await Mgnrega.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get data by state
router.get("/state/:state", async (req, res) => {
  try {
    const state = req.params.state.toUpperCase();
    const data = await Mgnrega.find({ state_name: state });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get data by district
router.get("/district/:district", async (req, res) => {
  try {
    const district = req.params.district.toUpperCase();
    const data = await Mgnrega.find({ district_name: district });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
