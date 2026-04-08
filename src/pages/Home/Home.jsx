import { useEffect, useState } from "react";
import KartuPemain from "../../components/KartuPemain/KartuPemain";
import "./Home.css";
import ModalPemain from "../../components/modal/ModalPemain";
import FormPemain from "../../components/FormPemain/FormPemain";

const Home = () => {
  const [posisiAktif, setPosisiAktif] = useState("Semua");
  const [pemainDipilih, setPemainDipilih] = useState(null);
  const [dataPemain, setDataPemain] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/pemain")
      .then((res) => res.json())
      .then((data) => setDataPemain(data));
  }, []);

  if (!dataPemain) return <p>Loading...</p>;

  const pemainTampil =
    posisiAktif === "Semua"
      ? dataPemain
      : dataPemain.filter((p) => p.posisi === posisiAktif);

  const posisi = ["Semua", "Goalkeeper", "Defender", "Midfielder", "Forward"];

  const hapusPemain = (id) => {
    fetch(`http://localhost:3000/pemain/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setDataPemain(dataPemain.filter((p) => p.id !== id));
      });
  };

  const tambahPemain = (formData) => {
    fetch("http://localhost:3000/pemain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        setDataPemain([...dataPemain, { ...formData, id: data.id }]);
      });
  };

  return (
    <div>
      <FormPemain onTambah={tambahPemain} />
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
            key={p.id}
            nama={p.nama}
            posisi={p.posisi}
            nomor_punggung={p.nomor_punggung}
            negara={p.negara}
            foto={p.foto}
            data={p}
            onClick={() => setPemainDipilih(p)}
            onHapus={() => hapusPemain(p.id)}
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
