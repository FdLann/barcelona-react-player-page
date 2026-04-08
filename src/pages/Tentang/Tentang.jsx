import React, { useEffect, useState } from "react";
import "./Tentang.css";

const Tentang = () => {
  const [tim, setTim] = useState(null);

  useEffect(() => {
    fetch(
      "https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=Barcelona",
    )
      .then((res) => res.json())
      .then((data) => {
        setTim(data.teams[0]);
      });
  }, []);

  if (!tim) return <p>Loading...</p>;

  return (
    <div className="tentang-container">
      <h1 className="judul">{tim.strTeam}</h1>
      <p className="deskripsi">{tim.strDescriptionEN?.slice(0, 900)}...</p>

      <div className="coach-section">
        <div className="coach-card">
          <img src={tim.strBadge} alt="Logo Barcelona" className="coach-img" />

          <div className="coach-content">
            <h3>{tim.strTeam}</h3>
            <p className="role">{tim.strLeague}</p>

            <div className="coach-year">
              <span>🏟 {tim.strStadium}</span>
              <span>📅 {tim.intFormedYear}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tentang;
