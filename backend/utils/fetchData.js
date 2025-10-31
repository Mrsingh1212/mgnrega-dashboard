// utils/fetchData.js
import axios from "axios";
import MgnregaData from "../models/MgnregaModel.js";

export const fetchAndStoreData = async () => {
  try {
    console.log("🔄 Fetching data from data.gov.in...");

    // ✅ Correct resource ID
    const url = "https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722";

    const response = await axios.get(url, {
      params: {
        "api-key": process.env.DATA_GOV_API_KEY, // 👈 correct key format
        format: "json",
        limit: 500,
      },
    });

    if (!response.data.records || response.data.records.length === 0) {
      throw new Error("No records found in API response");
    }

    const records = response.data.records;
    console.log(`✅ ${records.length} records fetched from API.`);

    for (const r of records) {
      await MgnregaData.findOneAndUpdate(
        {
          state_name: r.state_name,
          district_name: r.district_name,
        },
        {
          state_name: r.state_name,
          district_name: r.district_name,
          households_worked: Number(r["Total No. of Households worked"] || 0),
          total_persondays: Number(r["Total Persondays Generated"] || 0),
          women_percentage: Number(r["% of Women Persondays"] || 0),
          avg_wage_rate: Number(r["Average Wage Rate (Rs.)"] || 0),
          total_expenditure: Number(r["Total Exp. (Rs. in Lakhs)"] || 0),
        },
        { upsert: true, new: true }
      );
    }

    console.log("✅ All data saved to MongoDB successfully.");
  } catch (err) {
    console.error("❌ Error fetching or saving data:", err.response?.data || err.message);
  }
};
