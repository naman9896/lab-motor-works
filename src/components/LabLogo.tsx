/* eslint-disable @next/next/no-img-element */

// White version of the supplied transparent logo (logos/rbg-lab-motor-group.png).
export default function LabLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/logos/lab-white.png"
      alt="LAB Motor Group"
      width={792}
      height={196}
      className={className}
    />
  );
}
