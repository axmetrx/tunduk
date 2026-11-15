// Icon — спрайттан иконканы тартат.
// name — иконканын аты, мис. "bell" -> #i-bell.
// className аркылуу өлчөмүн/түсүн өзгөртсө болот (ico--sm, ico--lg ж.б.).
export default function Icon({ name, className = "" }) {
  return (
    <svg className={`ico ${className}`.trim()} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
