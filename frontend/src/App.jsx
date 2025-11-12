import React, { useEffect, useState, useMemo } from "react";

// TODO: 

function PoliticoCard({ name, image, position, biography }) {
  console.log("Card");
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <h3>{position}</h3>
      <p>{biography}</p>
    </div>
  );
}
// TODO: 
const MemorizzaCard = React.memo(PoliticoCard)

// TODO: 

function App() {
  const [politico, setPolitico] = useState([]);

  const [ricerca, setRicerca] = useState("");
  //API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3333/politicians");
        const json = await response.json();
        setPolitico(json);
      } catch (error) {
        console.error("Errore durante il fetch:", error);
      }
    };
    fetchData();
  }, []);

  // funzione filtraggio
  const filteredPolitico = useMemo(() => {
    return politico.filter((politico) => {
      const Name = politico.name.toLowerCase().includes(ricerca.toLowerCase());
      const Biography = politico.biography
        .toLowerCase()
        .includes(ricerca.toLowerCase());
      return Name || Biography;
    });
  }, [politico, ricerca]);

  return (
    <>
      <h1>Lista Politici</h1>
      <input
        type="text"
        placeholder="Cerca per nome"
        value={ricerca}
        onChange={(e) => setRicerca(e.target.value)}
      ></input>
      <ul>
        {filteredPolitico.map((politico ) => (
         <MemorizzaCard key={politico.id} {...politico}/>
        ))}
      </ul>
    </>
  );
}

export default App;
