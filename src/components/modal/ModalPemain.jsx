import "./ModalPemain.css";

function ModalPemain(props) {
  return (
    <div>
      <div className="modal">
        <div className="modal-konten">
          <button onClick={props.onTutup}>x</button>
          {props.pemain.foto ? (
            <img
              src={props.pemain.foto}
              alt="Pemain-Barcelona"
              id="modal-foto"
            />
          ) : (
            <p>Tidak Ada Foto Pemain</p>
          )}

          <h2>{props.pemain.nama}</h2>
          <p>Posisi: {props.pemain.posisi}</p>
          <p>No Punggung: {props.pemain.nomor_punggung}</p>
          <p>Negara: {props.pemain.negara}</p>
        </div>
      </div>
    </div>
  );
}

export default ModalPemain;
