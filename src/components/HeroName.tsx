interface HeroNameProps {
  name: string;
}

export default function HeroName({ name }: HeroNameProps) {
  const iIndex = name.toLowerCase().indexOf("i");

  if (iIndex === -1) return <>{name}</>;

  return (
    <span aria-label={name}>
      <span className="hero-name-text" aria-hidden="true">{name.slice(0, iIndex)}</span>
      <span className="relative inline-block" aria-hidden="true">
        <span className="hero-name-text">{"ı"}</span>
        <span className="absolute left-1/2 top-[-0.12em] -translate-x-1/2 text-[0.42em] leading-none text-[var(--accent)]">
          ★
        </span>
      </span>
      <span className="hero-name-text" aria-hidden="true">{name.slice(iIndex + 1)}</span>
    </span>
  );
}
