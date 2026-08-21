import Image from "next/image";

export function TeamCard({ person, index }) {
  return (
    <article className="team-card">
      <div className="team-photo">
        <Image
          src={person.image}
          alt={person.name}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"
        />
        <span className="team-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="team-card-copy">
        <h2>{person.name}</h2>
        <p>{person.role}</p>
      </div>
    </article>
  );
}
