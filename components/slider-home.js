import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./icons";
import { partners } from "@/lib/content";

const groups = ["paid", "federal", "regional"];

function PartnerContent({ partner }) {
  return partner.image ? (
    <Image src={partner.image} alt={partner.name} width={160} height={72} sizes="160px" />
  ) : (
    <span>{partner.name}</span>
  );
}

export default function PartnersShowcase() {
  return (
    <section className="partners-section page-gutter">
      <div className="partners-heading">
        <div><span className="eyebrow eyebrow-dark">Партнёры проекта</span><h2>Вместе создаём спортивные события</h2></div>
        <div className="partners-heading-action"><p>Поддержка партнёров превращает идеи в старты и развивает спортивную жизнь региона.</p></div>
      </div>
      <div className="partner-groups">
        {groups.map((group) => <div className="partners-strip" key={group}>
          {partners.filter((partner) => partner.group === group).map((partner) => {
            const content = <PartnerContent partner={partner} />;
            return partner.url ? <a className="partner-logo" href={partner.url} target="_blank" rel="noopener noreferrer" key={partner.name}>{content}</a> : <div className="partner-logo partner-logo-inactive" key={partner.name}>{content}</div>;
          })}
        </div>)}
      </div>
      <div className="partners-cta"><Link className="button button-dark" href="/partners">Стать партнёром <ArrowIcon /></Link></div>
    </section>
  );
}
