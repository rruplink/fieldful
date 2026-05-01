import type { FlowerId } from "@/lib/data/types";

export function FlowerGlyph({
  flowerId,
  anchor,
  size = "normal"
}: {
  flowerId: FlowerId;
  anchor?: boolean;
  size?: "small" | "normal" | "large";
}) {
  const dimensions = size === "small" ? "h-10 w-10" : size === "large" ? "h-24 w-24" : "h-16 w-16";

  return (
    <span className={`${dimensions} inline-flex items-center justify-center`} title={anchor ? "First field signpost" : flowerId}>
      <img
        alt={anchor ? "First gratitude signpost" : `${flowerId} flower`}
        className="h-full w-full object-contain object-bottom drop-shadow-sm"
        draggable={false}
        src={anchor ? "/images/sign1.png" : `/images/${flowerId}1.png`}
      />
    </span>
  );
}
