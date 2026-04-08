import "./KartuPemain.css";

function KartuPemain(props) {
  return (
    <div className="kartu-pemain" onClick={props.onClick}>
      {props.foto ? (
        <img src={props.foto} alt={props.nama} />
      ) : (
        <p>Foto Tidak Ada</p>
      )}
      <h3>
        {props.nomor_punggung}. {props.nama}
      </h3>
      <p>Posisi: {props.posisi}</p>
      <p>Negara: {props.negara}</p>
      <button
        onClick={(e) => {
          e.stopPropagation();
          props.onHapus();
        }}
      >
        Hapus
      </button>
    </div>
  );
}

export default KartuPemain;
