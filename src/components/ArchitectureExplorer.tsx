import { ArrowRight, Layers, Server } from 'lucide-react';
import { useState } from 'react';
import { ARCHITECTURE_BLUEPRINTS, ArchitectureNode } from '../data/portfolioData';

export default function ArchitectureExplorer() {
  const [blueprintIndex, setBlueprintIndex] = useState(0);
  const activeBlueprint = ARCHITECTURE_BLUEPRINTS[blueprintIndex];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    activeBlueprint.nodes[1].id
  );

  const selectedNode: ArchitectureNode =
    activeBlueprint.nodes.find((n) => n.id === selectedNodeId) ??
    activeBlueprint.nodes[0];

  const handleBlueprintChange = (idx: number) => {
    setBlueprintIndex(idx);
    setSelectedNodeId(ARCHITECTURE_BLUEPRINTS[idx].nodes[1].id);
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 shadow-xs">
      {/* Top Bar: Blueprint Selector */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
            <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Interactive System Blueprints</span>
          </div>
          <span className="font-mono-tech text-xs text-slate-500 dark:text-zinc-400">
            {activeBlueprint.period}
          </span>
        </div>

        {/* Segmented Control */}
        <div
          role="tablist"
          aria-label="System Architecture Blueprints"
          className="mt-4 grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-zinc-900"
        >
          {ARCHITECTURE_BLUEPRINTS.map((bp, idx) => {
            const isSelected = idx === blueprintIndex;
            const shortLabel =
              idx === 0 ? 'Airtel MoMo' : idx === 1 ? 'Rubavu Port' : 'Magerwa';
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleBlueprintChange(idx)}
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-zinc-50">
            {activeBlueprint.title}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            {activeBlueprint.organization}
          </p>
        </div>
      </div>

      {/* Interactive SVG Node Topology */}
      <div className="my-5 relative rounded-xl border border-slate-100 dark:border-zinc-800/80 bg-slate-50/70 dark:bg-[#0B0D11] p-3">
        <svg
          viewBox="0 0 430 265"
          className="w-full h-auto select-none"
          role="img"
          aria-label={`${activeBlueprint.title} interactive node diagram`}
        >
          <defs>
            <pattern
              id="grid-dots"
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="2"
                cy="2"
                r="0.8"
                className="fill-slate-300 dark:fill-zinc-700"
              />
            </pattern>
            <marker
              id="arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1 L 10 5 L 0 9 z"
                className="fill-slate-400 dark:fill-zinc-600"
              />
            </marker>
            <marker
              id="arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-blue-600 dark:fill-blue-400" />
            </marker>
          </defs>

          <rect width="430" height="265" fill="url(#grid-dots)" rx="8" />

          {/* Edges */}
          {activeBlueprint.edges.map((edge) => {
            const fromNode = activeBlueprint.nodes.find((n) => n.id === edge.from);
            const toNode = activeBlueprint.nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            const isConnected =
              selectedNode.id === fromNode.id || selectedNode.id === toNode.id;

            const dx = toNode.x - fromNode.x;
            const dy = toNode.y - fromNode.y;
            const len = Math.hypot(dx, dy) || 1;
            const padStart = 42;
            const padEnd = 46;
            const x1 = fromNode.x + (dx / len) * padStart;
            const y1 = fromNode.y + (dy / len) * (dy === 0 ? 0 : 22);
            const x2 = toNode.x - (dx / len) * padEnd;
            const y2 = toNode.y - (dy / len) * (dy === 0 ? 0 : 24);

            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={isConnected ? 2 : 1.5}
                strokeDasharray={isConnected ? undefined : '4 3'}
                markerEnd={isConnected ? 'url(#arrow-active)' : 'url(#arrow-muted)'}
                className={
                  isConnected
                    ? 'stroke-blue-600 dark:stroke-blue-400 transition-colors duration-150'
                    : 'stroke-slate-300 dark:stroke-zinc-700 transition-colors duration-150'
                }
              />
            );
          })}

          {/* Interactive Nodes */}
          {activeBlueprint.nodes.map((node) => {
            const active = node.id === selectedNode.id;
            const boxW = 128;
            const boxH = 54;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - boxW / 2}, ${node.y - boxH / 2})`}
                onClick={() => setSelectedNodeId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedNodeId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={active}
                aria-label={`Inspect ${node.label}`}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  width={boxW}
                  height={boxH}
                  rx="10"
                  strokeWidth={active ? 1.75 : 1}
                  className={
                    active
                      ? 'fill-white dark:fill-zinc-800 stroke-blue-600 dark:stroke-blue-400'
                      : 'fill-white/95 dark:fill-zinc-900 stroke-slate-200 dark:stroke-zinc-700 hover:stroke-slate-400 dark:hover:stroke-zinc-500'
                  }
                />
                <text
                  x={12}
                  y={20}
                  className="text-[9px] font-medium fill-slate-500 dark:fill-zinc-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {node.layer}
                </text>
                <text
                  x={12}
                  y={38}
                  className={`text-[11.5px] font-semibold ${
                    active
                      ? 'fill-blue-700 dark:fill-blue-300'
                      : 'fill-slate-900 dark:fill-zinc-100'
                  }`}
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-[11px] text-center text-slate-500 dark:text-zinc-400">
          Select any node above to inspect its architectural role and protocol
        </p>
      </div>

      {/* Selected Node Inspection Panel */}
      <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {selectedNode.label}
            </span>
          </div>
          <span className="font-mono-tech text-xs text-blue-700 dark:text-blue-300">
            {selectedNode.protocol}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
          {selectedNode.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-zinc-400">
          {selectedNode.technologies.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span className="font-mono-tech text-[11px] text-slate-700 dark:text-zinc-300">
                {tech}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
        <span>Click tabs to switch system domain</span>
        <a
          href="#projects"
          className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
        >
          View all 8 systems <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
