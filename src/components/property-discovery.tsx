import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";

const categories = [
  { number: "01", name: "Residential", descriptor: "Homes and apartments", copy: "Explore residential property listings and review the information supplied for each opportunity.", href: "/properties?type=Residential", art: "residential" },
  { number: "02", name: "Commercial", descriptor: "Workplaces and retail", copy: "Explore commercial property listings, from workspaces to retail and mixed-use assets.", href: "/properties?type=Commercial", art: "commercial" },
  { number: "03", name: "Hospitality", descriptor: "Hotels and serviced stays", copy: "Explore hospitality property listings and understand the details provided for each asset.", href: "/properties?type=Hospitality", art: "hospitality" },
] as const;

function PropertyArt({ type }: { type: (typeof categories)[number]["art"] }) {
  if (type === "residential") return <svg viewBox="0 0 420 260" aria-hidden="true"><path d="M0 220h420" stroke="currentColor"/><path d="M66 220V94l72-48 72 48v126M88 220v-76h42v76M151 113h36v38h-36M98 104h28v27H98M224 220V70h112v150M244 70V40h72v30M246 98h25v31h-25M289 98h25v31h-25M246 151h25v31h-25M289 151h25v31h-25" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M0 220c85-14 135-14 210 0s140 13 210 0" stroke="currentColor" opacity=".5"/></svg>;
  if (type === "commercial") return <svg viewBox="0 0 420 260" aria-hidden="true"><path d="M0 220h420" stroke="currentColor"/><path d="M82 220V54h98v166M98 54V30h66v24M112 80h18v28h-18M145 80h18v28h-18M112 127h18v28h-18M145 127h18v28h-18M112 174h18v28h-18M145 174h18v28h-18M218 220V86h125v134M236 86V58h89v28M239 108h24v29h-24M279 108h24v29h-24M239 155h24v29h-24M279 155h24v29h-24" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M0 220c85-14 135-14 210 0s140 13 210 0" stroke="currentColor" opacity=".5"/></svg>;
  return <svg viewBox="0 0 420 260" aria-hidden="true"><path d="M0 220h420" stroke="currentColor"/><path d="M66 220V91l144-56 144 56v129M89 100h242M108 100v120M312 100v120M153 100v120M267 100v120M108 139h204M108 178h204M174 220v-57h72v57" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M0 220c85-14 135-14 210 0s140 13 210 0" stroke="currentColor" opacity=".5"/></svg>;
}

export function PropertyDiscovery() {
  return (
    <section className="investor-property-types page-section" id="property-types" aria-labelledby="investor-property-types-title">
      <Container>
        <div className="investor-property-types__heading">
          <div><span className="investor-section-index">02</span><Eyebrow>Explore property categories</Eyebrow><h2 id="investor-property-types-title">Start with the kind of property you want to understand.</h2></div>
          <p>Explore the categories represented in Renxt&apos;s property marketplace. Published listings and their supporting information will vary.</p>
        </div>
        <div className="investor-category-grid">
          {categories.map((category) => (
            <Link className={"investor-category-card investor-category-card--" + category.art} href={category.href} key={category.name}>
              <div className="investor-category-card__art"><PropertyArt type={category.art}/><span>Illustrative architecture</span></div>
              <div className="investor-category-card__body"><span className="investor-category-card__number">{category.number} / CATEGORY</span><h3>{category.name}</h3><span className="investor-category-card__descriptor">{category.descriptor}</span><p>{category.copy}</p><span className="investor-category-card__link">Explore {category.name}<i aria-hidden="true">↗</i></span></div>
            </Link>
          ))}
        </div>
        <p className="investor-property-types__note">The illustrations above are conceptual and are not active Renxt property listings.</p>
      </Container>
    </section>
  );
}
