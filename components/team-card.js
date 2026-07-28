export function TeamCard({ person, index }) {
  return (
    <article className="team-card">
      <span className="team-number">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h2>{person.name}</h2>
        <p>{person.role}</p>
      </div>
    </article>
  );
}
