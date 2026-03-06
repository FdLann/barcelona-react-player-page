import "./KartuPemain.css";

function KartuPemain(props) {
  return (
    <div className="kartu-pemain">
      {props.foto ? (
        <img src={props.foto} alt={props.nama} onClick={props.onClick} />
      ) : (
        <p>Foto Tidak Ada</p>
      )}
      <h3>
        {props.nomorPunggung}. {props.nama}
      </h3>
      <p>Posisi: {props.posisi}</p>
      <p>Negara: {props.negara}</p>
    </div>
  );
}

export default KartuPemain;
