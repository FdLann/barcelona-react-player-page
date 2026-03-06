import React from "react";
import "./Tentang.css";

const Tentang = () => {
  return (
    <div className="tentang-container">
      <h1 className="judul">Tentang FC Barcelona</h1>

      <p className="deskripsi">
        FC Barcelona (sering disebut Barça) adalah salah satu klub sepak bola
        paling terkenal dan sukses di dunia. Klub ini berasal dari kota
        Barcelona di wilayah Catalonia, Spanyol.
      </p>

      <div className="coach-section">
        <h2>Pelatih Saat Ini</h2>

        <div className="coach-card">
          <img
            src="https://assets.laliga.com/squad/2025/t178/man52340/2048x2225/man52340_t178_2025_1_001_000.png"
            alt="Hansi Flick"
            className="coach-img"
          />

          <div className="coach-content">
            <h3>Hansi Flick</h3>
            <p className="role">Head Coach</p>

            <div className="coach-year">
              <span>Mulai Melatih</span>
              <strong>2024</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tentang;
