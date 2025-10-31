import React, { useState } from "react";
import HomePage from "./components/HomePage";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [district, setDistrict] = useState("");

  return (
    <div>
      {!district ? (
        <HomePage onSelectDistrict={(d) => {
          if (!d) return alert("Please select a district");
          setDistrict(d);
        }} />
      ) : (
        <Dashboard district={district} onBack={() => setDistrict("")} />
      )}
    </div>
  );
}
