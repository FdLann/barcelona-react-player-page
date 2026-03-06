import { useState } from "react";
import KartuPemain from "../../components/KartuPemain/KartuPemain";
import pemain from "../../data/pemain";
import "./Home.css";
import ModalPemain from "../../components/modal/ModalPemain";

const Home = () => {
  const [posisiAktif, setPosisiAktif] = useState("Semua");
  const [pemainDipilih, setPemainDipilih] = useState(null);

  const pemainTampil =
    posisiAktif === "Semua"
      ? pemain
      : pemain.filter((p) => p.posisi === posisiAktif);

  const posisi = ["Semua", "Goalkeeper", "Defender", "Midfielder", "Forward"];
  return (
    <div>
      <div className="filter-tombol">
        {posisi.map((p) => (
          <button
            key={p}
            onClick={() => setPosisiAktif(p)}
            className={posisiAktif === p ? "aktif" : ""}
          >
            {p}
          </button>
        ))}
      </div>
      <h1 className="judul">FC Barcelona - Skuad</h1>
      <img
        src="https://img.uefa.com/imgml/TP/teams/logos/700x700/50080.png"
        alt=""
        className="logo-gambar"
      />
      <div className="daftar-pemain">
        {pemainTampil.map((p) => (
          <KartuPemain
            key={p.nomorPunggung}
            nama={p.nama}
            posisi={p.posisi}
            nomorPunggung={p.nomorPunggung}
            negara={p.negara}
            foto={p.foto}
            data={p}
            onClick={() => setPemainDipilih(p)}
          />
        ))}
      </div>
      {pemainDipilih && (
        <ModalPemain
          pemain={pemainDipilih}
          onTutup={() => setPemainDipilih(null)}
        />
      )}
    </div>
  );
};

export default Home;
