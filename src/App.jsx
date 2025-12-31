import PlayerSections from "./components/PlayerSections";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

export default function App() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/players")
      .then(res => res.json())
      .then(data => setPlayers(data));
  }, []);

  return (
    <>
      <Navbar />
      <PlayerSections players={players} />
    </>
  );
}
