import type { CSSProperties } from 'react';

interface PixelArtProps {
  className: string;
  grid: string[][];
}

function formatCharacterName(className: string): string {
  return className
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

export default function PixelArt({ className, grid }: PixelArtProps) {
  const displayName = formatCharacterName(className);
  const style: CSSProperties & { '--columns': number } = {
    '--columns': Math.max(1, ...grid.map((row) => row.length)),
  };

  return (
    <div className="pixelArt" role="img" aria-label={displayName} style={style}>
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className={`${className} wrapper`}>
          {row.map((color, colIndex) => (
            <div key={colIndex} className={color} />
          ))}
        </div>
      ))}
      <div className="pixelArtTooltip" aria-hidden="true">{displayName}</div>
    </div>
  );
}
