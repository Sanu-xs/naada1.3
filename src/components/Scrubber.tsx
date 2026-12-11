import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: number;
  max: number;
  disabled?: boolean;
  className?: string;
  onChange?: (value: number) => void;
  onCommit?: (value: number) => void;
};

/** Thin slider used for the song position and the volume. */
export function Scrubber({ label, value, max, disabled = false, className, onChange, onCommit }: Props) {
  return (
    <SliderPrimitive.Root
      className={cn(
        "group relative flex h-5 w-full touch-none items-center select-none data-disabled:opacity-50",
        className,
      )}
      value={[Math.min(value, max)]}
      max={max > 0 ? max : 1}
      step={1}
      disabled={disabled}
      onValueChange={(values) => onChange?.(values[0] ?? 0)}
      onValueCommit={(values) => onCommit?.(values[0] ?? 0)}
    >
      <SliderPrimitive.Track className="bg-foreground/15 relative h-1 w-full grow overflow-hidden rounded-full">
        <SliderPrimitive.Range className="bg-brand absolute h-full" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={label}
        className="bg-foreground focus-visible:ring-ring block size-3.5 rounded-full opacity-0 shadow-md transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:outline-hidden [@media(hover:none)]:opacity-100"
      />
    </SliderPrimitive.Root>
  );
}
