import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { fetchDistricts, locateFromLatLon } from "../api/api";
import { districts as mockDistricts } from "../mock/mockdata.js";
import { MapPin, Globe2, ArrowRight } from "lucide-react";

export default function HomePage({ onSelectDistrict }) {
  const { t, i18n } = useTranslation();
  const [districts, setDistricts] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    fetchDistricts()
      .then((d) => {
        if (Array.isArray(d) && d.length) setDistricts(d);
        else setDistricts(mockDistricts);
      })
      .catch(() => setDistricts(mockDistricts));
  }, []);

  const handleAutoDetect = () => {
    if (!navigator.geolocation) {
      alert("Location not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await locateFromLatLon(latitude, longitude);
          if (res && res.district) {
            setSelected(res.district);
          } else {
            alert("District not found, please select manually.");
          }
        } catch (e) {
          alert("Unable to detect district. Select manually.");
        }
      },
      () => alert("Allow location access to auto-detect")
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 p-6">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full text-center bg-white rounded-3xl shadow-2xl p-8"
      >
        <motion.h1
          className="text-4xl font-extrabold text-blue-700 mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {t("Our Voice, Our Rights")}
        </motion.h1>

        <motion.p
          className="text-gray-600 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t("Explore district-level employment, wages, and person-days with real-time insights and through open MGNREGA performance data.")}
        </motion.p>

        <motion.button
          onClick={handleAutoDetect}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-2xl shadow-md flex items-center justify-center gap-2 w-full mb-5"
        >
          <MapPin size={20} />
          {t("autoDetect")}
        </motion.button>

        <motion.select
          className="border border-gray-300 p-3 rounded-2xl w-full focus:ring-2 focus:ring-blue-400 transition-all"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <option value="">{t("selectDistrict")}</option>
          {districts.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </motion.select>

        <div className="flex gap-3 justify-center mt-6">
          <motion.button
            onClick={() => onSelectDistrict(selected)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!selected}
            className={`px-6 py-3 rounded-2xl text-white flex items-center justify-center gap-2 shadow-md transition-all duration-300 ${
              selected
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {t("viewPerformance")}
            <ArrowRight size={18} />
          </motion.button>

          <motion.button
            whileHover={{ rotate: 10, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() =>
              i18n.changeLanguage(i18n.language === "en" ? "hi" : "en")
            }
            className="px-4 py-3 rounded-2xl border border-gray-400 flex items-center justify-center gap-2"
          >
            <Globe2 size={18} />
            {i18n.language === "en" ? "हिंदी" : "EN"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
