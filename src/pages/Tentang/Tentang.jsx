import React, { useEffect, useState } from "react";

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
    <div>
      <h1>{tim.strTeam}</h1>
      <img src={tim.strBadge} alt="Logo Barcelona" />
      <p>Stadion: {tim.strStadium}</p>
      <p>Berdiri: {tim.intFormedYear}</p>
      <p>{tim.strDescriptionEN}</p>
    </div>
  );
};

export default Tentang;
