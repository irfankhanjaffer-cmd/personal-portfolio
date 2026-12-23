export function EditorialRule({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-[1px] w-full bg-white/[0.08] ${className}`}
    />
  );
}
