import { cn } from "@/lib/utils";

interface BlinkingCursorProps {
  className?: string;
  color?: string;
  height?: string;
  width?: string;
}

export default function BlinkingCursor({
  className,
  color = "#22D3EE",
  height = "1.1em",
  width = "2px",
}: BlinkingCursorProps) {
  return (
    <span
      className={cn("cursor-blink inline-block align-middle ml-[1px]", className)}
      style={{
        width,
        height,
        backgroundColor: color,
        borderRadius: "0px",
      }}
      aria-hidden="true"
    />
  );
}
