import SectionTitle from "./SectionTitle.jsx";
import ServiceTile from "./ServiceTile.jsx";

export default function ServicesGrid({ title, items, onSelect }) {
  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      <div className="grid">
        {items.map((s) => (
          <ServiceTile
            key={s.name}
            img={s.img}
            icon={s.icon}
            name={s.name}
            meta={s.meta}
            onClick={() => onSelect?.(s)}
          />
        ))}
      </div>
    </>
  );
}
