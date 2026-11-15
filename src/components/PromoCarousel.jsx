// PromoCarousel — жогорку жарнама карточкалары (жанга сүрүлөт).
// items — content.js'тен келген тизме.
export default function PromoCarousel({ items }) {
  return (
    <section className="promo" aria-label="Акции">
      {items.map((p, i) => (
        <div
          key={i}
          className={`promo__card ${p.variant ? `promo__card--${p.variant}` : ""}`.trim()}
        >
          {p.img ? (
            <img className="promo__img" src={p.img} alt={p.title || ""} />
          ) : (
            p.title
          )}
        </div>
      ))}
    </section>
  );
}
