// og/OGCompass.tsx
type Coordinate = {
  x: number;
  y: number;
};

type Props = {
  coordinate: Coordinate;
};

export function OGCompass({ coordinate }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        width: 500,
        height: 500,
        position: 'relative',
        color: 'white',
      }}
    >
      <svg width="500" height="500" viewBox="0 0 500 500">
        <defs>
          <marker
            id="arrow"
            markerWidth="10"
            markerHeight="10"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="white" />
          </marker>
          <marker
            id="arrow-neg"
            markerWidth="10"
            markerHeight="10"
            refX="0"
            refY="3"
            orient="auto"
          >
            <path d="M6,0 L0,3 L6,6 Z" fill="white" />
          </marker>
        </defs>

        {/* نقطه کاربر */}
        <circle
          cx={250 + coordinate.x * 18}
          cy={250 - coordinate.y * 18}
          r="8"
          fill="#ef4444"
        />

        {/* گرید */}
        <g stroke="rgba(255,255,255,0.3)" strokeDasharray="4,4">
          <line x1="100" y1="65" x2="100" y2="435" />
          <line x1="150" y1="65" x2="150" y2="435" />
          <line x1="200" y1="65" x2="200" y2="435" />
          <line x1="300" y1="65" x2="300" y2="435" />
          <line x1="350" y1="65" x2="350" y2="435" />
          <line x1="400" y1="65" x2="400" y2="435" />

          <line x1="65" y1="100" x2="435" y2="100" />
          <line x1="65" y1="150" x2="435" y2="150" />
          <line x1="65" y1="200" x2="435" y2="200" />
          <line x1="65" y1="300" x2="435" y2="300" />
          <line x1="65" y1="350" x2="435" y2="350" />
          <line x1="65" y1="400" x2="435" y2="400" />
        </g>

        {/* محور افقی */}
        <line
          x1="50"
          y1="250"
          x2="450"
          y2="250"
          stroke="white"
          strokeWidth="2"
          markerStart="url(#arrow-neg)"
          markerEnd="url(#arrow)"
        />

        {/* محور عمودی */}
        <line
          x1="250"
          y1="40"
          x2="250"
          y2="460"
          stroke="white"
          strokeWidth="2"
          markerStart="url(#arrow-neg)"
          markerEnd="url(#arrow)"
        />
      </svg>

      {/* ✅ متن‌ها بیرون SVG */}

      <div
        style={{
          position: 'absolute',
          display: 'flex',
          justifyContent: 'flex-end',
          paddingRight: 15,
          width: 50,
          left: 0,
          top: '50%',
          transform: 'translateY(-14px)',
          fontSize: 16,
        }}
      >
        چپ
      </div>

      <div
        style={{
          position: 'absolute',
          display: 'flex',
          justifyContent: 'flex-start',
          paddingLeft: 15,
          width: 50,
          right: 0,
          top: '50%',
          transform: 'translateY(-14px)',
          fontSize: 16,
        }}
      >
        راست
      </div>

      <div
        style={{
          position: 'absolute',
          display: 'flex',
          justifyContent: 'center',
          top: 5,
          right: 0,
          left: 15,
          textAlign: 'center',
          fontSize: 16,
        }}
      >
        <span>اقتدارگرا</span>
      </div>

      <div
        style={{
          position: 'absolute',
          display: 'flex',
          justifyContent: 'center',
          bottom: 5,
          right: 0,
          left: 5,
          textAlign: 'center',
          fontSize: 16,
        }}
      >
        آزادی خواه
      </div>
    </div>
  );
}
