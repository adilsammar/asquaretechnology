import { useEffect, useRef, useState } from 'react';

const nodes = [
  { id: 'core',  x: 50, y: 50, type: 'hub',      size: 14 },
  { id: 'fw',    x: 50, y: 20, type: 'security',  size: 9  },
  { id: 'sw1',   x: 22, y: 38, type: 'switch',    size: 8  },
  { id: 'sw2',   x: 78, y: 38, type: 'switch',    size: 8  },
  { id: 'sw3',   x: 22, y: 68, type: 'switch',    size: 8  },
  { id: 'sw4',   x: 78, y: 68, type: 'switch',    size: 8  },
  { id: 'cctv1', x: 8,  y: 20, type: 'camera',    size: 6  },
  { id: 'cctv2', x: 92, y: 20, type: 'camera',    size: 6  },
  { id: 'ap1',   x: 8,  y: 50, type: 'wireless',  size: 6  },
  { id: 'ap2',   x: 92, y: 50, type: 'wireless',  size: 6  },
  { id: 'srv',   x: 50, y: 82, type: 'server',    size: 9  },
  { id: 'bkp',   x: 35, y: 90, type: 'backup',    size: 6  },
  { id: 'mon',   x: 65, y: 90, type: 'monitor',   size: 6  },
  { id: 'lock1', x: 20, y: 88, type: 'lock',      size: 6  },
  { id: 'lock2', x: 80, y: 88, type: 'lock',      size: 6  },
  { id: 'cloud', x: 50, y: 7,  type: 'cloud',     size: 8  },
];

const edges = [
  ['cloud', 'fw'], ['fw', 'core'],
  ['core', 'sw1'], ['core', 'sw2'], ['core', 'sw3'], ['core', 'sw4'], ['core', 'srv'],
  ['sw1', 'cctv1'], ['sw1', 'ap1'],
  ['sw2', 'cctv2'], ['sw2', 'ap2'],
  ['sw3', 'lock1'], ['sw4', 'lock2'],
  ['srv', 'bkp'], ['srv', 'mon'],
];

// Light-theme colors per node type
const typeColors = {
  hub:      '#2563EB',
  security: '#EF4444',
  switch:   '#60A5FA',
  camera:   '#A78BFA',
  wireless: '#34D399',
  server:   '#3B82F6',
  backup:   '#F59E0B',
  monitor:  '#EC4899',
  lock:     '#8B5CF6',
  cloud:    '#2563EB',
};

export default function NetworkTopology() {
  const [packets, setPackets] = useState([]);
  const packetRef = useRef(0);

  const getNode = (id) => nodes.find(n => n.id === id);

  useEffect(() => {
    const interval = setInterval(() => {
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const reversed = Math.random() > 0.5 ? [...edge].reverse() : edge;
      const id = packetRef.current++;
      const toNode = getNode(reversed[1]);
      setPackets(prev => [
        ...prev.slice(-18),
        { id, from: reversed[0], to: reversed[1], progress: 0, color: typeColors[toNode?.type ?? 'hub'] },
      ]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let raf;
    const animate = () => {
      setPackets(prev =>
        prev.map(p => ({ ...p, progress: p.progress + 0.025 })).filter(p => p.progress < 1)
      );
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const getPacketPos = (packet) => {
    const from = getNode(packet.from);
    const to   = getNode(packet.to);
    if (!from || !to) return { x: 0, y: 0 };
    return {
      x: from.x + (to.x - from.x) * packet.progress,
      y: from.y + (to.y - from.y) * packet.progress,
    };
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
        <defs>
          {/* Light grid */}
          <pattern id="lightgrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <line x1="10" y1="0" x2="10" y2="10" stroke="rgba(37,99,235,0.06)" strokeWidth="0.3" />
            <line x1="0" y1="10" x2="10" y2="10" stroke="rgba(37,99,235,0.06)" strokeWidth="0.3" />
          </pattern>
          {/* Glow for hub */}
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grid background */}
        <rect width="100" height="100" fill="url(#lightgrid)" />

        {/* Edges — light dashed lines */}
        {edges.map(([fromId, toId], i) => {
          const from = getNode(fromId);
          const to   = getNode(toId);
          if (!from || !to) return null;
          return (
            <line
              key={i}
              x1={from.x} y1={from.y}
              x2={to.x}   y2={to.y}
              stroke="rgba(37,99,235,0.18)"
              strokeWidth="0.5"
              strokeDasharray="2 2"
            />
          );
        })}

        {/* Hub glow halo */}
        {nodes.filter(n => n.type === 'hub').map(node => (
          <circle key={`halo-${node.id}`} cx={node.x} cy={node.y} r={node.size + 5} fill="url(#hubGlow)" />
        ))}

        {/* Data packets */}
        {packets.map(packet => {
          const pos = getPacketPos(packet);
          const opacity = 1 - packet.progress * 0.4;
          return (
            <g key={packet.id}>
              <circle cx={pos.x} cy={pos.y} r="0.8" fill={packet.color} opacity={opacity} />
              <circle cx={pos.x} cy={pos.y} r="1.8" fill="none" stroke={packet.color} strokeWidth="0.25" opacity={opacity * 0.4} />
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map(node => {
          const color = typeColors[node.type];
          return (
            <g key={node.id}>
              {/* Outer halo for hubs */}
              {node.type === 'hub' && (
                <circle cx={node.x} cy={node.y} r={node.size * 1.5} fill="url(#hubGlow)" />
              )}
              {/* Node circle: white fill, colored stroke */}
              <circle
                cx={node.x} cy={node.y}
                r={node.size * 0.65}
                fill={node.type === 'hub' ? '#EFF6FF' : 'white'}
                stroke={color}
                strokeWidth={node.type === 'hub' ? '1.2' : '0.8'}
              />
              {/* Inner dot */}
              <circle
                cx={node.x} cy={node.y}
                r={node.size * 0.22}
                fill={color}
                opacity={0.9}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
