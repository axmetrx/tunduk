export default function PromoCarousel({ items, onSelect }) {
  return (
    <section className="promo" aria-label="Акции">
      {items.map((p, i) => (
        <div
          key={i}
          className={`promo__card ${p.variant ? `promo__card--${p.variant}` : ""}`.trim()}
          onClick={() => onSelect?.(p)}
          role="button"
          tabIndex={0}
        >
          {p.img ? (
            <img className="promo__img" src={p.img} alt={p.title || ""} draggable={false} />
          ) : (
            p.title
          )}
        </div>
      ))}
    </section>
  );
}
