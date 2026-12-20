"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

const categories = [
  {
    name: "Residential",
    number: "01",
    shortDescription: "Homes and apartments",
    description: "Homes, apartments and residential spaces.",
    detail: "Explore residential properties and review the information provided for each listing.",
    href: "/properties?type=Residential",
    imageClass: "residential",
    imageLabel: "Illustrative photograph of contemporary residential architecture. Not a Renxt listing.",
  },
  {
    name: "Commercial",
    number: "02",
    shortDescription: "Offices and mixed-use spaces",
    description: "Offices, retail and mixed-use properties.",
    detail: "Explore commercial properties and review the information provided for each listing.",
    href: "/properties?type=Commercial",
    imageClass: "commercial",
    imageLabel: "Illustrative photograph of a contemporary commercial building. Not a Renxt listing.",
  },
  {
    name: "Hospitality",
    number: "03",
    shortDescription: "Hotels and resorts",
    description: "Hotels, resorts and serviced stays.",
    detail: "Explore hospitality properties and review the information provided for each listing.",
    href: "/properties?type=Hospitality",
    imageClass: "hospitality",
    imageLabel: "Illustrative photograph of a hospitality resort. Not a Renxt listing.",
  },
] as const;

type CategoryName = (typeof categories)[number]["name"];

function CategoryIcon({ name }: { name: CategoryName }) {
  if (name === "Residential") {
    return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="m3 12 11-9 11 9v13H3zM10 25V15h8v10" /></svg>;
  }
  if (name === "Commercial") {
    return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 25V8l8-5 8 5v17M19 25V5h6v20M1 25h26M7 12h.1M14 12h.1M7 17h.1M14 17h.1M22 9h.1M22 14h.1M22 19h.1" /></svg>;
  }
  return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 25V5h22v20M1 25h26M7 9h4M17 9h4M7 14h4M17 14h4M11 25v-6h6v6" /></svg>;
}

function SectionMarker() {
  return <div className="home-section-marker" aria-hidden="true"><span>01</span><i /></div>;
}

export function PropertyDiscovery() {
  const [activeCategory, setActiveCategory] = useState<CategoryName>("Residential");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = categories.find((category) => category.name === activeCategory) ?? categories[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index + categories.length - 1) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveCategory(categories[nextIndex].name);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section className="home-discovery page-section" id="property-types" aria-labelledby="home-discovery-title">
      <div className="container">
        <div className="home-discovery__layout">
          <div className="home-discovery__intro">
            <SectionMarker />
            <p className="eyebrow">Explore opportunities</p>
            <h2 id="home-discovery-title">Find the right property type.</h2>
            <p className="home-discovery__intro-copy">
              Browse residential, commercial and hospitality properties.
              Choose a category to explore the information available for each listing.
            </p>
          </div>

          <div className="home-discovery__visual">
            <div
              className={"home-discovery__image home-discovery__image--" + selected.imageClass}
              key={selected.name}
              role="img"
              aria-label={selected.imageLabel}
            >
              <span className="home-discovery__image-caption">Illustrative imagery · Not a Renxt listing</span>
              <span className="home-discovery__image-index">{selected.number} / 03</span>
            </div>

            <div className="home-discovery__selector" role="tablist" aria-label="Choose a property category">
              {categories.map((category, index) => {
                const isSelected = category.name === activeCategory;
                return (
                  <button
                    className={"home-discovery__option" + (isSelected ? " is-active" : "")}
                    type="button"
                    role="tab"
                    id={"home-discovery-tab-" + category.imageClass}
                    aria-selected={isSelected}
                    aria-controls="home-discovery-panel"
                    tabIndex={isSelected ? 0 : -1}
                    key={category.name}
                    ref={(element) => { tabRefs.current[index] = element; }}
                    onClick={() => setActiveCategory(category.name)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    <span className="home-discovery__option-icon"><CategoryIcon name={category.name} /></span>
                    <span className="home-discovery__option-copy">
                      <strong>{category.name}</strong>
                      <small>{category.shortDescription}</small>
                    </span>
                    <span className="home-discovery__option-arrow" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="home-discovery__detail"
          id="home-discovery-panel"
          role="tabpanel"
          aria-labelledby={"home-discovery-tab-" + selected.imageClass}
          tabIndex={0}
        >
          <span className="home-discovery__detail-icon"><CategoryIcon name={selected.name} /></span>
          <div className="home-discovery__detail-copy">
            <span className="home-discovery__detail-label">Selected category</span>
            <h3>{selected.name}</h3>
            <p>{selected.detail}</p>
          </div>
          <Link className="home-discovery__action" href={selected.href}>
            Explore {selected.name} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="home-discovery__note">
          Property information and supporting documents vary by listing.
        </p>
      </div>
    </section>
  );
}
