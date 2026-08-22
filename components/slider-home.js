"use client";

import { partners } from "@/lib/content";

export default function SliderHome() {
  if (!partners?.length) {
    return null;
  }

  return (
    <section className="partners-section page-gutter">
      <div className="partners-heading">
        <div>
          <span className="eyebrow eyebrow-dark">Партнёры проекта</span>
          <h2>Вместе создаем спортивные события</h2>
        </div>

        <p>
          Поддержка, ресурсы и экспертиза партнёров помогают идеям становится
          стартам, а стартам — частью споривной жизни региона.
        </p>
      </div>

      <div className="partners-grid">
        {partners.map((partner) => {
          const content = (
            <div className="partner-card-inner">
              <img
                src={partner.image}
                alt={partner.name}
                loading="lazy"
                draggable="false"
              />
            </div>
          );

          if (!partner.url) {
            return (
              <div className="partner-card" key={partner.name}>
                {content}
              </div>
            );
          }

          return (
            <a
              className="partner-card"
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${partner.name} — открыть сайт партнёра`}
              key={partner.name}
            >
              {content}
            </a>
          );
        })}
      </div>

      <style jsx>{`
        .partners-section {
          padding-block: clamp(50px, 6vw, 85px);
        }

        .partners-heading {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(320px, 0.45fr);
          align-items: end;
          justify-content: space-between;
          gap: clamp(30px, 5vw, 70px);
          margin-bottom: clamp(28px, 4vw, 45px);
        }

        .partners-heading h2 {
          max-width: 620px;
          margin: 18px 0 0;
          font-family: var(--font-display);
          font-size: clamp(44px, 4.7vw, 76px);
          font-weight: 400;
          line-height: 0.92;
          letter-spacing: -0.035em;
          text-transform: uppercase;
        }

        .partners-heading p {
          max-width: 420px;
          margin: 0 0 4px;
          color: var(--graphite);
          font-size: 18px;
          line-height: 1.5;
        }

        .partners-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .partner-card {
          min-width: 0;
          min-height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(28px, 4vw, 48px);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          background: #fff;
          text-decoration: none;
          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .partner-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 0, 0, 0.16);
          box-shadow: 0 14px 35px rgba(0, 0, 0, 0.06);
        }

        .partner-card-inner {
          width: 100%;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .partner-card img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          filter: grayscale(1);
          opacity: 0.72;
          transition:
            opacity 0.25s ease,
            filter 0.25s ease,
            transform 0.25s ease;
        }

        .partner-card:hover img {
          opacity: 1;
          filter: grayscale(0);
          transform: scale(1.03);
        }

        @media (max-width: 1100px) {
          .partners-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 800px) {
          .partners-heading {
            grid-template-columns: 1fr;
            align-items: start;
          }

          .partners-heading p {
            max-width: 620px;
          }

          .partners-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .partner-card {
            min-height: 150px;
          }

          .partner-card-inner {
            height: 70px;
          }
        }

        @media (max-width: 520px) {
          .partners-grid {
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }

          .partner-card {
            min-height: 125px;
            padding: 22px;
          }

          .partner-card-inner {
            height: 58px;
          }
        }
      `}</style>
    </section>
  );
}
