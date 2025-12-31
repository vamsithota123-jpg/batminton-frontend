export default function TournamentDraw({ matches }) {
  return (
    <div className="draw">
      {["Quarterfinal", "Semifinal", "Final"].map(round => (
        <div key={round}>
          <h3>{round}</h3>
          {matches.filter(m => m.round === round).map((m, i) => (
            <div className="match" key={i}>
              <p>{m.player1} vs {m.player2}</p>
              <strong>{m.score}</strong>
              <span>Winner: {m.winner}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
