import MgnregaModel from "../models/MgnregaModel.js";


export const getDistricts = async (req, res) => {
  try {
    const districts = await MgnregaModel.distinct("district_name");
    res.json(districts);
  } catch (err) {
    res.status(500).json({ message: "Error fetching districts", error: err.message });
  }
};

export const getPerformance = async (req, res) => {
  try {
    const { district } = req.query;

    const data = await MgnregaModel.find({
      district_name: { $regex: district, $options: "i" },
    });

    if (!data.length) {
      return res.status(404).json({ message: `No data found for ${district}` });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching performance data",
      error: err.message,
    });
  }
};


export const locateFromLatLon = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    // Example: use reverse geocoding or static map for testing
    res.json({ district: "Sample District", lat, lon });
  } catch (err) {
    res.status(500).json({ message: "Error locating district", error: err.message });
  }
};
