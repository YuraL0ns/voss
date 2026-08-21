"use client";

import { useEffect, useState } from "react";
import { partners } from "@/lib/content";

export default function SliderHome() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div>
      {partners.map((partner, index) => (
        <div
          key={index}
          className={`slide ${currentSlide === index ? "active" : ""}`}
        >
          <img src={partner.image} alt={partner.name} />
          <p>{partner.name}</p>
        </div>
      ))}
    </div>
  );
}
