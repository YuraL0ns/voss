import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, MapPinIcon } from "./icons";

export function EventCard({ event, featured = false }) {
  const registrationHref = event.registrationUrl || `/events/${event.slug}#distances`;

  return (
    <article className={`event-card accent-${event.accent} ${featured ? "event-card-featured" : ""}`}>
      <Link className="event-card-image" href={`/events/${event.slug}`} aria-label={`О событии ${event.title}`}>
        <Image src={event.image} alt="" fill sizes={featured ? "(max-width: 800px) 100vw, 50vw" : "(max-width: 800px) 100vw, 28vw"} />
        <span className="event-date-box"><strong>{event.day}</strong><small>{event.month}</small></span>
        <span className="event-status-icon" data-tooltip={event.statusLabel} tabIndex="0">
          <i className={`status-dot status-${event.status}`} />
        </span>
      </Link>
      <div className="event-card-body">
        <span className="event-format">{event.format}</span>
        <h3><Link href={`/events/${event.slug}`}>{event.title}</Link></h3>
        <p className="event-place"><MapPinIcon />{event.place}</p>
        <div className="distance-list">
          {event.distances.map((distance) => <span key={distance}>{distance}</span>)}
        </div>
        <div className="event-card-actions">
          <Link className="event-card-link" href={`/events/${event.slug}`}>
            О событии <ArrowIcon />
          </Link>
          <Link className="event-registration-link" href={registrationHref}>
            Регистрация <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
