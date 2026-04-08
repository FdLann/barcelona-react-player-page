import React, { useState } from "react";

const FormPemain = (props) => {
  const [formData, setFormData] = useState({
    nama: "",
    posisi: "",
    nomor_punggung: "",
    negara: "",
    foto: "",
  });

  const handleSubmit = () => {
    if (
      !formData.nama ||
      !formData.posisi ||
      !formData.nomor_punggung ||
      !formData.negara ||
      !formData.foto
    ) {
      alert("Semua field harus diisi!");
      return;
    }

    props.onTambah(formData);

    setFormData({
      nama: "",
      posisi: "",
      nomor_punggung: "",
      negara: "",
      foto: "",
    });
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nama Pemain"
        value={formData.nama}
        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
      />
      <input
        type="text"
        placeholder="Posisi"
        value={formData.posisi}
        onChange={(e) => setFormData({ ...formData, posisi: e.target.value })}
      />
      <input
        type="text"
        placeholder="Nomor Punggung"
        value={formData.nomor_punggung}
        onChange={(e) =>
          setFormData({ ...formData, nomor_punggung: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Negara"
        value={formData.negara}
        onChange={(e) => setFormData({ ...formData, negara: e.target.value })}
      />
      <input
        type="text"
        placeholder="Foto"
        value={formData.foto}
        onChange={(e) => setFormData({ ...formData, foto: e.target.value })}
      />
      <button onClick={handleSubmit}>Tambah Pemain</button>
    </div>
  );
};

export default FormPemain;
