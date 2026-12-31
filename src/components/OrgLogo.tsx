export type OrgLogoType =
  | "kvon"
  | "srm"
  | "glasgow"
  | "google"
  | "ibm"
  | "school"
  | "apna-ghar";

export function OrgLogo({ type, className = "" }: { type: OrgLogoType; className?: string }) {
  return (
    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 font-mono text-xs text-white ${className}`}>
      {type === "kvon" ? "AS" : "PCE"}
    </span>
  );
}
