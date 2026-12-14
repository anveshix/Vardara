import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Transformer } from 'markmap-lib';
import { Markmap } from 'markmap-view';
import { 
  Maximize2, 
  Search, 
  Download, 
  Copy, 
  Check, 
  ListTree, 
  Network, 
  Code, 
  Plus, 
  Sparkles, 
  ChevronDown, 
  ChevronRight, 
  FileCode, 
  RotateCcw,
  Globe,
  Compass,
  GitMerge,
  Palette,
  Eye,
  Layers
} from 'lucide-react';

const transformer = new Transformer();

export interface MindMapData {
  title: string;
  branches?: {
    name: string;
    leaves?: string[];
    color?: string;
  }[];
}

function normalizeMindMap(input: any): MindMapData {
  if (!input) return { title: 'Mind Map', branches: [] };
  // Already in expected shape
  if (Array.isArray(input.branches)) {
    return {
      title: input.title || input.name || 'Mind Map',
      branches: input.branches.map((b: any) => ({
        name: b?.name || b?.title || 'Branch',
        leaves: Array.isArray(b?.leaves) ? b.leaves : Array.isArray(b?.children) ? b.children.map((c: any) => c?.name || c?.title || String(c)) : [],
        color: b?.color,
      })),
    };
  }
  // Factory/alternate shape: { name, children: [{ name, children: [{name}] }] }
  if (Array.isArray(input.children)) {
    return {
      title: input.title || input.name || 'Mind Map',
      branches: input.children.map((b: any) => ({
        name: b?.name || b?.title || 'Branch',
        leaves: Array.isArray(b?.children)
          ? b.children.map((c: any) => {
              if (typeof c === 'string') return c;
              const leafName = c?.name || c?.title || 'Item';
              if (Array.isArray(c?.children) && c.children.length > 0) {
                const sub = c.children.map((g: any) => g?.name || g?.title).filter(Boolean).join(', ');
                return sub ? `${leafName} (${sub})` : leafName;
              }
              return leafName;
            })
          : Array.isArray(b?.leaves) ? b.leaves : [],
      })),
    };
  }
  return { title: input.title || input.name || 'Mind Map', branches: [] };
}

// Color Palettes for Mind Map Customization
const MINDMAP_PALETTES = [
  {
    id: 'forest',
    name: 'Sage Forest',
    colors: ['#1B4332', '#52B788', '#E76F51', '#E9C46A', '#264653', '#2A9D8F'],
    bg: 'bg-[#F9F6F1]'
  },
  {
    id: 'cyber',
    name: 'Neon Cyber',
    colors: ['#06B6D4', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'],
    bg: 'bg-[#0F172A]'
  },
  {
    id: 'sunset',
    name: 'Sunset Ember',
    colors: ['#EA580C', '#D97706', '#E11D48', '#7C3AED', '#059669', '#DB2777'],
    bg: 'bg-[#FFFBEB]'
  },
  {
    id: 'indigo',
    name: 'Indigo Velvet',
    colors: ['#4338CA', '#0284C7', '#0D9488', '#D97706', '#7C3AED', '#2563EB'],
    bg: 'bg-[#F5F3FF]'
  }
];

export default function MindMapView({ mindmap: initialMindMap }: { mindmap: any }) {
  const [mindmap, setMindmap] = useState<MindMapData>(normalizeMindMap(initialMindMap));
  const [viewMode, setViewMode] = useState<'map' | 'radial' | 'spherical' | 'flow' | 'outline' | 'markdown'>('map');
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [collapsedBranches, setCollapsedBranches] = useState<Record<number, boolean>>({});
  const [selectedNode, setSelectedNode] = useState<{ title: string; detail?: string } | null>(null);

  // New branch modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBranchName, setNewBranchName] = useState('');
  const [newLeafText, setNewLeafText] = useState('');

  // 3D Spherical rotation states
  const [rotX, setRotX] = useState(0.3);
  const [rotY, setRotY] = useState(0.5);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const svgRef = useRef<SVGSVGElement>(null);
  const mmRef = useRef<Markmap | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const projectedNodesRef = useRef<any[]>([]);
  const hasDraggedRef = useRef(false);

  const activePalette = MINDMAP_PALETTES[paletteIndex];

  useEffect(() => {
    if (initialMindMap) {
      setMindmap(normalizeMindMap(initialMindMap));
    }
  }, [initialMindMap]);

  // Convert mindmap object into Markdown format for Markmap
  const markdownText = useMemo(() => {
    if (!mindmap) return '# Mind Map\n';
    let md = `# ${mindmap.title || 'Mind Map'}\n`;
    mindmap.branches?.forEach((branch) => {
      md += `## ${branch.name}\n`;
      branch.leaves?.forEach((leaf) => {
        md += `- ${leaf}\n`;
      });
    });
    return md;
  }, [mindmap]);

  // Render Markmap Interactive SVG Tree
  useEffect(() => {
    if (!mindmap || !svgRef.current || viewMode !== 'map') return;

    let timer: NodeJS.Timeout;
    const { root } = transformer.transform(markdownText);

    const renderMap = () => {
      if (!svgRef.current) return;
      
      if (svgRef.current.clientWidth === 0 || svgRef.current.clientHeight === 0) {
        timer = setTimeout(renderMap, 100);
        return;
      }

      try {
        if (!mmRef.current) {
          mmRef.current = Markmap.create(svgRef.current, {
            color: (node: any) => {
              const colors = activePalette.colors;
              return colors[(node.depth || 0) % colors.length];
            },
            paddingX: 20,
            autoFit: true,
          }, root);
        } else {
          mmRef.current.setData(root);
          mmRef.current.fit();
        }
      } catch (e) {
        console.error("Markmap render error:", e);
      }
    };

    timer = setTimeout(renderMap, 50);

    return () => {
      clearTimeout(timer);
      if (mmRef.current) {
        try {
          mmRef.current.destroy();
        } catch {}
        mmRef.current = null;
      }
    };
  }, [mindmap, markdownText, viewMode, activePalette]);

  // Render 3D Spherical Orbit Canvas View
  useEffect(() => {
    if (viewMode !== 'spherical' || !canvasRef.current || !mindmap) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let autoAngle = 0;

    const branches = mindmap.branches || [];
    const palette = activePalette.colors;

    // Create 3D Nodes
    const nodes: Array<{
      x: number;
      y: number;
      z: number;
      label: string;
      color: string;
      size: number;
      isCenter?: boolean;
      parentIdx?: number;
    }> = [];

    // Center Node
    nodes.push({ x: 0, y: 0, z: 0, label: mindmap.title, color: palette[0], size: 24, isCenter: true });

    // Orbital Branches
    const R1 = branches.length > 5 ? 240 : 200;
    const R2 = 120;

    branches.forEach((b, bIdx) => {
      const color = palette[(bIdx + 1) % palette.length];
      const theta = (bIdx / Math.max(branches.length, 1)) * Math.PI * 2;
      const phi = (bIdx % 2 === 0 ? 0.6 : -0.6) * (1 - (bIdx % 3) * 0.15);

      const bx = R1 * Math.cos(theta) * Math.cos(phi);
      const by = R1 * Math.sin(phi);
      const bz = R1 * Math.sin(theta) * Math.cos(phi);

      const bNodeIdx = nodes.length;
      nodes.push({ x: bx, y: by, z: bz, label: b.name, color, size: 16, parentIdx: 0 });

      // Leaves
      const leaves = b.leaves || [];
      leaves.forEach((leaf, lIdx) => {
        const lTheta = theta + ((lIdx - (leaves.length - 1) / 2) * 0.35);
        const lPhi = phi + ((lIdx % 2 === 0 ? 0.3 : -0.3));

        const lx = bx + R2 * Math.cos(lTheta) * Math.cos(lPhi);
        const ly = by + R2 * Math.sin(lPhi);
        const lz = bz + R2 * Math.sin(lTheta) * Math.cos(lPhi);

        nodes.push({ x: lx, y: ly, z: lz, label: leaf, color, size: 10, parentIdx: bNodeIdx });
      });
    });

    const render3D = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const focalLength = 400;

      if (!isDragging) {
        autoAngle += 0.005;
      }

      const currentRotX = rotX;
      const currentRotY = rotY + autoAngle;

      // Project 3D to 2D
      const projected = nodes.map((node, idx) => {
        // Rotate around Y
        let x1 = node.x * Math.cos(currentRotY) - node.z * Math.sin(currentRotY);
        let z1 = node.x * Math.sin(currentRotY) + node.z * Math.cos(currentRotY);

        // Rotate around X
        let y2 = node.y * Math.cos(currentRotX) - z1 * Math.sin(currentRotX);
        let z2 = node.y * Math.sin(currentRotX) + z1 * Math.cos(currentRotX);

        const scale = focalLength / (focalLength + z2 + 300);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        return {
          idx,
          px,
          py,
          scale,
          z2,
          color: node.color,
          label: node.label,
          size: node.size * scale,
          parentIdx: node.parentIdx,
          isCenter: node.isCenter
        };
      });

      // Sort by depth z2 (back to front)
      projected.sort((a, b) => a.z2 - b.z2);
      
      // Store for hit detection
      projectedNodesRef.current = projected;

      // Draw Orbit Connectors
      projected.forEach(p => {
        if (p.parentIdx !== undefined) {
          const parent = projected.find(n => n.idx === p.parentIdx);
          if (parent) {
            ctx.beginPath();
            ctx.moveTo(parent.px, parent.py);
            ctx.lineTo(p.px, p.py);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = Math.max(0.15, Math.min(0.8, (p.z2 + 300) / 600));
            ctx.lineWidth = p.isCenter ? 2.5 : 1.2;
            ctx.stroke();
          }
        }
      });

      // Draw Spherical Nodes
      projected.forEach(p => {
        const alpha = Math.max(0.3, Math.min(1, (p.z2 + 350) / 600));
        ctx.globalAlpha = alpha;

        // Glowing sphere shadow
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size + 4, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * 0.3;
        ctx.fill();

        // Node core sphere
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = p.isCenter ? 3 : 1.5;
        ctx.stroke();

        // Label
        if (p.size > 6) {
          ctx.font = `${p.isCenter ? 'bold 15px' : '600 12px'} Plus Jakarta Sans, sans-serif`;
          ctx.fillStyle = activePalette.id === 'cyber' ? '#F8FAFC' : '#1E293B';
          ctx.textAlign = 'center';
          ctx.fillText(p.label, p.px, p.py + p.size + 14);
        }
      });

      animId = requestAnimationFrame(render3D);
    };

    render3D();

    return () => cancelAnimationFrame(animId);
  }, [viewMode, mindmap, activePalette, rotX, rotY, isDragging]);

  const handleRecenter = () => {
    if (mmRef.current) {
      mmRef.current.fit();
    }
    setRotX(0.3);
    setRotY(0.5);
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdownText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mindmap.title.replace(/\s+/g, '_')}_MindMap.md`;
    a.click();
  };

  const handleDownloadSVG = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgRef.current);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mindmap.title.replace(/\s+/g, '_')}_MindMap.svg`;
    a.click();
  };

  const toggleBranch = (idx: number) => {
    setCollapsedBranches(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleAddBranch = () => {
    if (!newBranchName.trim()) return;
    const leaves = newLeafText.split('\n').filter(l => l.trim().length > 0);
    const updatedBranches = [...(mindmap.branches || []), { name: newBranchName, leaves }];
    setMindmap({ ...mindmap, branches: updatedBranches });
    setNewBranchName('');
    setNewLeafText('');
    setShowAddModal(false);
  };

  const filteredBranches = useMemo(() => {
    if (!searchQuery) return mindmap.branches || [];
    const q = searchQuery.toLowerCase();
    return (mindmap.branches || []).filter(b => 
      b.name.toLowerCase().includes(q) || 
      b.leaves?.some(l => l.toLowerCase().includes(q))
    );
  }, [mindmap, searchQuery]);

  if (!mindmap) return <div className="p-8 text-center text-pine font-bold">No mindmap data available.</div>;

  return (
    <div className="w-full flex flex-col space-y-4">
      {/* MindMap Skill Header & Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-linden shadow-xs">
        
        {/* Left: View Mode Toggles (Tree, Circular Radial, Spherical 3D, Process Flow, Outline, MD) */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setViewMode('map')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === 'map' ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'
            }`}
            title="Classic Interactive Tree Map"
          >
            <Network size={14} /> Tree Map
          </button>

          <button
            onClick={() => setViewMode('radial')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === 'radial' ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'
            }`}
            title="Concentric Radial Circular Map"
          >
            <Compass size={14} /> Radial Circular
          </button>

          <button
            onClick={() => setViewMode('spherical')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === 'spherical' ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'
            }`}
            title="3D Orbital Spherical Network"
          >
            <Globe size={14} /> 3D Spherical
          </button>

          <button
            onClick={() => setViewMode('flow')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === 'flow' ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'
            }`}
            title="Structured Flowchart Diagram"
          >
            <GitMerge size={14} /> Process Flow
          </button>

          <button
            onClick={() => setViewMode('outline')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === 'outline' ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'
            }`}
            title="Structured Knowledge Outline"
          >
            <ListTree size={14} /> Outline
          </button>

          <button
            onClick={() => setViewMode('markdown')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === 'markdown' ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'
            }`}
            title="Markdown Source Spec"
          >
            <Code size={14} /> Markdown
          </button>
        </div>

        {/* Right: Palette Switcher, Search & Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Color Palette Switcher */}
          <div className="flex items-center gap-1 bg-parchment p-1 rounded-xl border border-linden">
            <Palette size={13} className="text-moss ml-1 mr-0.5" />
            {MINDMAP_PALETTES.map((pal, pIdx) => (
              <button
                key={pal.id}
                onClick={() => setPaletteIndex(pIdx)}
                className={`w-4 h-4 rounded-full transition-transform cursor-pointer border border-black/20 ${pIdx === paletteIndex ? 'scale-125 ring-2 ring-moss' : 'hover:scale-110'}`}
                style={{ backgroundColor: pal.colors[0] }}
                title={`Theme: ${pal.name}`}
              />
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-[140px] sm:max-w-[180px]">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-pine/50" />
            <input
              type="text"
              placeholder="Search concepts..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-7 pr-2.5 py-1 rounded-xl text-xs bg-parchment/60 border border-linden focus:outline-none focus:ring-2 focus:ring-moss font-medium text-pine"
            />
          </div>

          <button
            onClick={handleRecenter}
            className="px-2.5 py-1.5 rounded-xl font-bold text-xs bg-parchment text-pine hover:bg-linden transition-all flex items-center gap-1 cursor-pointer"
            title="Recenter Map View"
          >
            <RotateCcw size={13} /> Recenter
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-2.5 py-1.5 rounded-xl font-bold text-xs bg-wheat/50 text-pine hover:bg-wheat transition-all flex items-center gap-1 cursor-pointer border border-wheat"
            title="Add new branch or node"
          >
            <Plus size={13} /> Branch
          </button>

          <button
            onClick={handleDownloadSVG}
            className="px-2.5 py-1.5 rounded-xl font-bold text-xs bg-linden/50 text-pine hover:bg-linden transition-all flex items-center gap-1 cursor-pointer"
            title="Download SVG Vector Graphic"
          >
            <Download size={13} /> SVG
          </button>

          <button
            onClick={handleCopyMarkdown}
            className="px-2.5 py-1.5 rounded-xl font-bold text-xs bg-parchment text-pine hover:bg-linden transition-all flex items-center gap-1 cursor-pointer"
            title="Copy Markdown to Clipboard"
          >
            {copied ? <Check size={13} className="text-moss" /> : <Copy size={13} />}
          </button>
        </div>

      </div>

      {/* View Content Canvas */}
      <div className={`w-full h-[620px] rounded-3xl border border-linden overflow-hidden relative shadow-inner ${activePalette.bg}`}>
        
        {/* VIEW 1: INTERACTIVE MARKMAP SVG */}
        {viewMode === 'map' && (
          <div className="w-full h-full relative">
            <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-2xl shadow-sm z-10 backdrop-blur-md border border-linden/80">
              <h3 className="font-caveat text-2xl text-pine font-bold leading-tight">{mindmap.title}</h3>
              <p className="text-xs text-moss font-semibold">Pan & zoom tree connections • {activePalette.name}</p>
            </div>
            <svg className="w-full h-full block" ref={svgRef} />
          </div>
        )}

        {/* VIEW 2: CIRCULAR RADIAL MAP */}
        {viewMode === 'radial' && (
          <div className="w-full h-full relative p-6 overflow-auto flex items-center justify-center">
            <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-2xl shadow-sm z-10 backdrop-blur-md border border-linden/80">
              <h3 className="font-caveat text-2xl text-pine font-bold leading-tight">{mindmap.title}</h3>
              <p className="text-xs text-moss font-semibold">Concentric Radial Node Spectrum</p>
            </div>

            <svg className="w-[1000px] h-[800px] min-w-[1000px] overflow-visible" viewBox="0 0 1000 800">
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Central Core Node */}
              <g className="cursor-pointer" onClick={() => setSelectedNode({ title: mindmap.title, detail: 'Central Core Subject' })}>
                <circle cx="500" cy="400" r="46" fill={activePalette.colors[0]} filter="url(#glow)" />
                <circle cx="500" cy="400" r="42" fill={activePalette.colors[0]} stroke="#FFFFFF" strokeWidth="3" />
                <text x="500" y="404" textAnchor="middle" fill="#FFFFFF" className="font-bold text-xs pointer-events-none">
                  {mindmap.title.length > 14 ? mindmap.title.substring(0, 12) + '...' : mindmap.title}
                </text>
              </g>

              {/* Radial Branches & Leaves */}
              {filteredBranches.map((branch, bIdx) => {
                const totalB = filteredBranches.length || 1;
                const angle = (bIdx / totalB) * 2 * Math.PI - Math.PI / 2;
                const R1 = 200;
                const bx = 500 + R1 * Math.cos(angle);
                const by = 400 + R1 * Math.sin(angle);
                const branchColor = activePalette.colors[(bIdx + 1) % activePalette.colors.length];

                const leaves = branch.leaves || [];

                return (
                  <g key={bIdx}>
                    {/* Connecting Spline to Branch */}
                    <path
                      d={`M 500 400 Q ${(500 + bx) / 2 + (bIdx % 2 === 0 ? 15 : -15)} ${(400 + by) / 2} ${bx} ${by}`}
                      fill="none"
                      stroke={branchColor}
                      strokeWidth="3"
                      strokeDasharray="none"
                      opacity="0.8"
                    />

                    {/* Branch Node */}
                    <g 
                      className="cursor-pointer transition-transform hover:scale-110 origin-center"
                      style={{ transformOrigin: `${bx}px ${by}px` }}
                      onClick={() => setSelectedNode({ title: branch.name, detail: `Branch with ${leaves.length} key concepts` })}
                    >
                      <circle cx={bx} cy={by} r="28" fill={branchColor} stroke="#FFFFFF" strokeWidth="2.5" />
                      <text x={bx} y={by + 4} textAnchor="middle" fill="#FFFFFF" className="font-bold text-[11px] pointer-events-none">
                        {branch.name.length > 12 ? branch.name.substring(0, 10) + '..' : branch.name}
                      </text>
                    </g>

                    {/* Radial Sub-Leaves */}
                    {leaves.map((leaf, lIdx) => {
                      const maxSpread = ((2 * Math.PI) / totalB) * 0.85;
                      const spread = Math.min(maxSpread, leaves.length * 0.25);
                      const lAngle = leaves.length <= 1 ? angle : angle - (spread / 2) + ((lIdx) / (leaves.length - 1)) * spread;
                      
                      const R2 = 340;
                      const lx = 500 + R2 * Math.cos(lAngle);
                      const ly = 400 + R2 * Math.sin(lAngle);

                      return (
                        <g key={lIdx}>
                          <line x1={bx} y1={by} x2={lx} y2={ly} stroke={branchColor} strokeWidth="1.5" opacity="0.5" strokeDasharray="3 3" />
                          <g 
                            className="cursor-pointer group"
                            onClick={() => setSelectedNode({ title: leaf, detail: `Sub-concept under ${branch.name}` })}
                          >
                            <circle cx={lx} cy={ly} r="14" fill="#FFFFFF" stroke={branchColor} strokeWidth="2" className="group-hover:fill-slate-100 transition-colors" />
                            <text x={lx} y={ly + 3} textAnchor="middle" fill={branchColor} className="font-extrabold text-[9px] pointer-events-none">
                              {lIdx + 1}
                            </text>
                            
                            {/* Make text clickable and highlight on hover by relying on the group */}
                            <text 
                              x={lx + (Math.cos(lAngle) > 0 ? 18 : -18)} 
                              y={ly + 4} 
                              textAnchor={Math.cos(lAngle) > 0 ? 'start' : 'end'} 
                              fill="#1E293B" 
                              className="font-semibold text-[11px] group-hover:fill-moss transition-colors select-none"
                            >
                              {leaf}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {/* VIEW 3: 3D SPHERICAL ORBIT CANVAS */}
        {viewMode === 'spherical' && (
          <div 
            className="w-full h-full relative cursor-grab active:cursor-grabbing"
            onMouseDown={e => {
              setIsDragging(true);
              hasDraggedRef.current = false;
              setDragStart({ x: e.clientX, y: e.clientY });
            }}
            onMouseMove={e => {
              if (!isDragging) return;
              hasDraggedRef.current = true;
              const dx = e.clientX - dragStart.x;
              const dy = e.clientY - dragStart.y;
              setRotY(prev => prev + dx * 0.008);
              setRotX(prev => prev - dy * 0.008);
              setDragStart({ x: e.clientX, y: e.clientY });
            }}
            onMouseUp={e => {
              setIsDragging(false);
              if (!hasDraggedRef.current && canvasRef.current) {
                const rect = canvasRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Find clicked node (search from front to back, so reverse projectedNodesRef)
                const nodes = [...projectedNodesRef.current].reverse();
                for (const node of nodes) {
                  const dist = Math.hypot(node.px - x, node.py - y);
                  if (dist <= node.size + 8) { // + padding for easier clicking
                    setSelectedNode({ title: node.label, detail: node.isCenter ? 'Central Core Subject' : 'Mind Map Concept' });
                    break;
                  }
                }
              }
            }}
            onMouseLeave={() => setIsDragging(false)}
          >
            <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-2xl shadow-sm z-10 backdrop-blur-md border border-linden/80 pointer-events-none">
              <h3 className="font-caveat text-2xl text-pine font-bold leading-tight">{mindmap.title}</h3>
              <p className="text-xs text-moss font-semibold">Interactive 3D Orbital Mind Map • Drag to rotate • Click nodes</p>
            </div>
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        )}

        {/* VIEW 4: STRUCTURED PROCESS FLOW */}
        {viewMode === 'flow' && (
          <div className="w-full h-full p-6 md:p-8 overflow-y-auto space-y-6">
            <div className="border-b border-linden pb-3">
              <h3 className="font-caveat text-3xl font-bold text-pine">{mindmap.title}</h3>
              <p className="text-xs font-semibold text-moss">Directional Process Flowchart & Branch Pathways</p>
            </div>

            <div className="space-y-6">
              {filteredBranches.map((branch, bIdx) => {
                const bColor = activePalette.colors[(bIdx + 1) % activePalette.colors.length];
                const leaves = branch.leaves || [];

                return (
                  <div key={bIdx} className="bg-white/80 rounded-3xl p-6 border border-linden shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl text-white font-extrabold text-xs flex items-center justify-center shadow-xs" style={{ backgroundColor: bColor }}>
                        0{bIdx + 1}
                      </span>
                      <h4 className="font-extrabold text-lg text-pine">{branch.name}</h4>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-parchment text-pine border border-linden">
                        {leaves.length} Key Steps
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                      {leaves.map((leaf, lIdx) => (
                        <div key={lIdx} className="p-4 rounded-2xl bg-parchment/60 border border-linden/70 flex items-center justify-between text-xs font-bold text-pine shadow-2xs">
                          <span>{leaf}</span>
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: bColor }} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 5: TREE OUTLINE VIEW */}
        {viewMode === 'outline' && (
          <div className="w-full h-full p-6 md:p-8 overflow-y-auto space-y-4 bg-white">
            <div className="border-b border-linden pb-3 mb-4">
              <h3 className="font-caveat text-3xl font-bold text-pine">{mindmap.title}</h3>
              <p className="text-xs font-semibold text-moss">Hierarchical structured knowledge breakdown</p>
            </div>

            <div className="space-y-3">
              {filteredBranches.map((branch, idx) => {
                const isCollapsed = collapsedBranches[idx];
                const leaves = branch.leaves || [];
                const bColor = activePalette.colors[(idx + 1) % activePalette.colors.length];

                return (
                  <div key={idx} className="bg-parchment/40 rounded-2xl border border-linden p-4 transition-all hover:bg-parchment/70">
                    <button
                      onClick={() => toggleBranch(idx)}
                      className="w-full flex items-center justify-between text-left cursor-pointer font-bold text-pine text-base"
                    >
                      <div className="flex items-center gap-2">
                        <span className="p-1 rounded-lg text-white" style={{ backgroundColor: bColor }}>
                          {isCollapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                        </span>
                        <span className="text-pine font-extrabold">{branch.name}</span>
                        <span className="text-xs text-pine/60 bg-white px-2 py-0.5 rounded-full border border-linden font-bold">
                          {leaves.length} items
                        </span>
                      </div>
                    </button>

                    {!isCollapsed && leaves.length > 0 && (
                      <div className="mt-3 pl-8 space-y-2 border-l-2 ml-3" style={{ borderColor: bColor }}>
                        {leaves.map((leaf, lIdx) => (
                          <div key={lIdx} className="bg-white p-3 rounded-xl border border-linden/60 text-xs font-semibold text-pine flex items-center gap-2 shadow-2xs">
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: bColor }} />
                            <span>{leaf}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 6: MARKDOWN SOURCE CODE VIEW */}
        {viewMode === 'markdown' && (
          <div className="w-full h-full p-6 bg-slate-900 text-emerald-400 font-mono text-sm overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-700">
              <span className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-2">
                <Code size={16} className="text-emerald-400" /> Mindmap Markdown Spec
              </span>
              <button
                onClick={handleCopyMarkdown}
                className="px-3 py-1 rounded-lg bg-emerald-800/50 hover:bg-emerald-700/50 text-emerald-200 text-xs font-bold transition-all cursor-pointer"
              >
                {copied ? 'Copied to Clipboard' : 'Copy Spec'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed">
              {markdownText}
            </pre>
          </div>
        )}

      </div>

      {/* Node Detail Spotlight Modal */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-3 border border-linden shadow-2xl">
            <div className="flex items-center gap-2 text-moss">
              <Sparkles size={20} />
              <span className="text-xs font-black uppercase tracking-wider">Concept Spotlight</span>
            </div>
            <h4 className="font-extrabold text-xl text-pine">{selectedNode.title}</h4>
            {selectedNode.detail && (
              <p className="text-xs text-pine/80 font-medium leading-relaxed bg-parchment p-3 rounded-xl border border-linden">
                {selectedNode.detail}
              </p>
            )}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedNode(null)}
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-pine text-white hover:bg-depth cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Branch Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full space-y-4 border border-linden shadow-2xl">
            <h3 className="font-caveat text-3xl font-bold text-pine flex items-center gap-2">
              <Sparkles className="text-moss" size={24} /> Add Mind Map Branch
            </h3>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-pine/70 block mb-1">Branch Name</label>
              <input
                type="text"
                placeholder="e.g., Strategic Planning"
                value={newBranchName}
                onChange={e => setNewBranchName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-linden font-bold text-pine focus:outline-none focus:ring-2 focus:ring-moss"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-pine/70 block mb-1">Sub-topics / Leaves (One per line)</label>
              <textarea
                rows={4}
                placeholder={`Goal Alignment\nResource Allocation\nRisk Assessment`}
                value={newLeafText}
                onChange={e => setNewLeafText(e.target.value)}
                className="w-full p-4 rounded-xl border border-linden font-medium text-xs text-pine focus:outline-none focus:ring-2 focus:ring-moss"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-parchment text-pine hover:bg-linden"
              >
                Cancel
              </button>
              <button
                onClick={handleAddBranch}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-moss text-white hover:bg-pine shadow-sm"
              >
                Add Branch
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

