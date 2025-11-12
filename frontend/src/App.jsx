import { useEffect, useState,useMemo } from "react";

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
const filteredPolitico = useMemo(()=>{
 return politico.filter((politico) => {
 const Name = politico.name.toLowerCase().includes(ricerca.toLowerCase())
 const Biography = politico.biography.toLowerCase().includes(ricerca.toLowerCase())
 return Name || Biography
});
},[politico,ricerca]);

  return (
    <>
    <div className=""></div>
      <h1>Lista Politici</h1>
      <input
        type="text"
        placeholder="Cerca per nome"
        value={ricerca}
        onChange={(e) => setRicerca(e.target.value)}
      ></input>
      <ul>
        {filteredPolitico.map((politico, i) => (
          <li key={i}>
            <div className="card">
              <img src={politico.image} alt={politico.name} />
              <h2>{politico.name}</h2>
              <h3>{politico.position}</h3>
              <p>{politico.biography}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
