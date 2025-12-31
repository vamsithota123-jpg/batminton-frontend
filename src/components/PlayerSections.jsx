import PlayerGrid from "./PlayerGrid";

export default function PlayerSections({ players }) {
  const quarterFinals = players.slice(0, 8);
  const semiFinals = players.slice(8, 16);
  const finals = players.slice(16, 20);

  return (
    <div>
      <Section title="Quarterfinals" players={quarterFinals} />
      <Section title="Semifinals" players={semiFinals} />
      <Section title="Final" players={finals} />
    </div>
  );
}

function Section({ title, players }) {
  if (!players.length) return null;

  return (
    <div style={{ marginBottom: "60px" }}>
      <h2 style={sectionTitle}>{title}</h2>
      <PlayerGrid players={players} />
    </div>
  );
}

const sectionTitle = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#facc15",
  fontSize: "28px"
};
