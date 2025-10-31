import mongoose from "mongoose";

const MgnregaSchema = new mongoose.Schema({
  state_name: { type: String, required: true },
  district_name: { type: String, required: true },
  month: String,
  year: Number,
  households_worked: Number,
  total_persondays: Number,
  women_percentage: Number,
  avg_wage_rate: Number,
  total_expenditure: Number,
  date_fetched: { type: Date, default: Date.now }
});

const MgnregaModel = mongoose.model("Mgnrega", MgnregaSchema);
export default MgnregaModel;
