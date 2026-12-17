export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="ambient-light-primary absolute -top-36 left-1/4 h-[34rem] w-[34rem] rounded-full" />
      <div className="ambient-light-secondary absolute -bottom-44 right-1/5 h-[30rem] w-[30rem] rounded-full" />
    </div>
  );
}
