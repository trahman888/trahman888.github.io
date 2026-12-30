interface HeroNameProps {
  name: string;
}

export default function HeroName({ name }: HeroNameProps) {
  const iIndex = name.toLowerCase().indexOf("i");

  if (iIndex === -1) return <>{name}</>;

  return (
    <span>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {name.slice(0, iIndex)}
        <span className="relative inline-block">
          {"ı"}
          <span className="absolute left-1/2 top-[0.15em] h-[0.16em] w-[0.16em] -translate-x-1/2 rounded-full bg-[var(--accent)]" />
        </span>
        {name.slice(iIndex + 1)}
      </span>
    </span>
  );
}
