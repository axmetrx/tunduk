import SectionTitle from "./SectionTitle.jsx";
import ServiceTile from "./ServiceTile.jsx";

// ServicesGrid — плиткалардын тору. items тизмесинен өзү түзөт.
export default function ServicesGrid({ title, items }) {
  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      <div className="grid">
        {items.map((s) => (
          <ServiceTile key={s.name} img={s.img} icon={s.icon} name={s.name} meta={s.meta} />
        ))}
      </div>
    </>
  );
}
