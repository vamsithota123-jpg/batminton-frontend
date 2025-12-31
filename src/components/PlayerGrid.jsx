import "./PlayerGrid.css";

export default function PlayerGrid({ players }) {
  return (
    <div className="grid">
      {players.map((p) => (
        <div className="card" key={p._id}>
          <img src={p.imageUrl} alt={p.name} />
          <h4>{p.name}</h4>
          <span>{p.category}</span>
        </div>
      ))}
    </div>
  );
}
