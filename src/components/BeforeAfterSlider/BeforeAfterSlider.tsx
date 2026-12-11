import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeCaption?: string;
  afterCaption?: string;
  title?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeCaption,
  afterCaption,
  title,
}) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(rawPct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-3">
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-serif text-xl font-semibold text-[#1B3B2B]">{title}</h4>
          <span className="text-xs font-medium text-[#536259]">
            Drag slider or use arrow keys to compare
          </span>
        </div>
      )}

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#1C2621] shadow-md touch-none"
      >
        {/* After image (full base) */}
        <img
          src={afterImage}
          alt={afterCaption || `${title || 'Project'} After`}
          draggable={false}
          className="pointer-events-none h-full w-full object-cover"
        />

        {/* Before image (clipped left side) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeCaption || `${title || 'Project'} Before`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#1C2621]/80 px-3 py-1 text-xs font-semibold text-[#F8F5EE] backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#1B3B2B]/90 px-3 py-1 text-xs font-semibold text-[#F8F5EE] backdrop-blur-sm">
          {afterLabel}
        </span>

        {/* Divider line & handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1B3B2B] text-[#F8F5EE] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible keyboard slider control */}
      <div className="flex items-center gap-3 px-1">
        <span className="text-xs font-semibold text-[#6E543E]">{beforeLabel}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Before and after comparison slider${title ? ` for ${title}` : ''}`}
          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#DCE5DD] accent-[#1B3B2B]"
        />
        <span className="text-xs font-semibold text-[#1B3B2B]">{afterLabel}</span>
      </div>

      {(beforeCaption || afterCaption) && (
        <div className="grid gap-2 text-xs text-[#536259] sm:grid-cols-2">
          {beforeCaption && (
            <p className="rounded-xl bg-[#EFE9DC]/70 px-3 py-2">{beforeCaption}</p>
          )}
          {afterCaption && (
            <p className="rounded-xl bg-[#EDF2EE] px-3 py-2">{afterCaption}</p>
          )}
        </div>
      )}
    </div>
  );
};
