"use client";

import { ReduxStateType } from "@/app/redux";
import { asset } from "@/lib/utils";
import { ArrowUpRight, Flag, Headphones, PencilLine, type LucideIcon } from "lucide-react";
import { useState } from "react";

interface Props {
  information: ReduxStateType["constants"]["data"];
}

const icons: Record<string, LucideIcon> = {
  racing: Flag,
  music: Headphones,
  arts: PencilLine,
};

export default function PassionContainer({ information }: Props) {
  const interests = information.passion;
  const [activeId, setActiveId] = useState(interests[0].id);
  const active = interests.find((item) => item.id === activeId) ?? interests[0];
  const Icon = icons[active.icon] ?? PencilLine;

  return (
    <section className="passion-section" aria-labelledby="passion-heading">
      <h2 id="passion-heading" className="passion-head">
        personal interests
      </h2>

      <div data-aos="fade-up" className="passion-headers" role="tablist" aria-label="Personal interests">
        {interests.map((item) => (
          <button
            key={item.id}
            id={`passion-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={item.id === active.id}
            aria-controls="passion-panel"
            className={
              "a-visual-passion" + (item.id === active.id ? " active-visual-passion" : "")
            }
            onClick={() => setActiveId(item.id)}
            onMouseEnter={() => setActiveId(item.id)}
            onFocus={() => setActiveId(item.id)}
          >
            {item.heading}
          </button>
        ))}
      </div>

      <div
        key={active.id}
        id="passion-panel"
        role="tabpanel"
        aria-labelledby={`passion-tab-${active.id}`}
        className="visual-passion-section passion-fade"
      >
        <div className="passion-details-section">
          <span className="passion-icon" aria-hidden="true">
            <Icon />
          </span>
          <h3>{active.title}</h3>
          <p>
            {active.description}
            {active.link && (
              <>
                {" "}
                <a
                  href={active.link.url}
                  className="passion-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {active.link.name}
                  <ArrowUpRight className="passion-link-icon" aria-hidden="true" />
                </a>
              </>
            )}
          </p>
        </div>

        <div
          className="passion-thumbnail"
          role="img"
          aria-label={active.imgAlt}
          style={{ backgroundImage: `url(${asset(active.img)})` }}
        ></div>
      </div>

      {/* Preload the other images so switching is instant. */}
      <div hidden>
        {interests.map((item) => (
          <link key={item.id} rel="prefetch" href={asset(item.img)} as="image" />
        ))}
      </div>
    </section>
  );
}
