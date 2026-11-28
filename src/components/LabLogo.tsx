/* eslint-disable @next/next/no-img-element */

// Tinted versions of the supplied transparent logo (logos/rbg-lab-motor-group.png).
// "navy" for light backgrounds, "white" for the blue hero/footer.
export default function LabLogo({
  className = "",
  tone = "navy",
}: {
  className?: string;
  tone?: "navy" | "white";
}) {
  return (
    <img
      src={tone === "white" ? "/logos/lab-white.png" : "/logos/lab-navy.png"}
      alt="LAB Motor Group"
      width={792}
      height={196}
      className={className}
    />
  );
}
