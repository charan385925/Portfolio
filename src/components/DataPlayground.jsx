import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, TrendingUp, RotateCcw, Database } from 'lucide-react';
import { demoResearchDataset } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';

const DOMAINS = ['All', 'AI & Data', 'Genomics', 'Climate', 'Systems'];
const PERIODS = [
  { id: 'All', label: 'All Quarters (Q1–Q4)' },
  { id: 'Q1-Q2', label: 'H1 (Q1–Q2)' },
  { id: 'Q3-Q4', label: 'H2 (Q3–Q4)' },
];

export default function DataPlayground() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isDark } = useTheme();
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedPeriod, setSelectedPeriod] = useState('All');
  const [chartType, setChartType] = useState('bar'); // 'bar' | 'line'
  const [hoveredRow, setHoveredRow] = useState(null);

  const filteredData = useMemo(() => {
    return demoResearchDataset.filter((row) => {
      const domainMatch =
        selectedDomain === 'All' || row.domain === selectedDomain;
      const periodMatch =
        selectedPeriod === 'All' || row.periodGroup === selectedPeriod;
      return domainMatch && periodMatch;
    });
  }, [selectedDomain, selectedPeriod]);

  // Real dynamic KPI calculations on filtered demonstration data
  const kpis = useMemo(() => {
    const count = filteredData.length;
    const totalBudget = filteredData.reduce((acc, r) => acc + r.budget, 0);
    const avgDuration = count
      ? (filteredData.reduce((acc, r) => acc + r.durationMonths, 0) / count).toFixed(1)
      : '0.0';
    const totalTeam = filteredData.reduce((acc, r) => acc + r.teamSize, 0);
    return { count, totalBudget, avgDuration, totalTeam };
  }, [filteredData]);

  const maxBudget = useMemo(() => {
    const vals = filteredData.map((r) => r.budget);
    return Math.max(150000, ...vals);
  }, [filteredData]);

  const resetFilters = () => {
    setSelectedDomain('All');
    setSelectedPeriod('All');
    setHoveredRow(null);
  };

  // SVG chart dimensions
  const chartW = 680;
  const chartH = 260;
  const padL = 58;
  const padR = 24;
  const padT = 22;
  const padB = 46;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  return (
    <section id="playground" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        {/* Section Heading */}
        <motion.div
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                03 /
              </span>
              <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                Data Playground
              </h2>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              Interactive analytical dashboard built on a sample{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                demonstration dataset
              </strong>{' '}
              modeled after my Research Database schema. Filter domains and quarters to inspect live calculations.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] md:self-auto">
            <Database className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Demonstration Sample Data</span>
          </span>
        </motion.div>

        {/* Controls Bar */}
        <div
          className={`mb-8 flex flex-wrap items-center justify-between gap-4 py-4 ${
            isDark
              ? 'dark-bento-card px-5'
              : 'border-y border-[var(--border)]'
          }`}
        >
          {/* Domain Filter */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by research domain">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Domain:
            </span>
            {DOMAINS.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          {/* Period + Chart Type + Reset */}
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="playground-period" className="sr-only">
              Filter by quarter range
            </label>
            <select
              id="playground-period"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            >
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>

            <div
              role="group"
              aria-label="Chart type"
              className="flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setChartType('bar')}
                aria-pressed={chartType === 'bar'}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  chartType === 'bar'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bar</span>
              </button>
              <button
                type="button"
                onClick={() => setChartType('line')}
                aria-pressed={chartType === 'line'}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  chartType === 'line'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Line</span>
              </button>
            </div>

            {(selectedDomain !== 'All' || selectedPeriod !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Theme-Adaptive Layout: 2x2 Bento KPIs + Inspector Left & Large Chart Right in Dark Mode vs Editorial Stacked Row in Light Mode */}
        {isDark ? (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Dark Mode Left Column: 2x2 Modular KPI Bento Grid + Record Inspector */}
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-4">
              <div className="grid grid-cols-1 gap-3 min-[340px]:grid-cols-2 sm:gap-4">
                {[
                  { label: 'Records', value: String(kpis.count) },
                  {
                    label: 'Allocation',
                    value: `$${kpis.totalBudget.toLocaleString()}`,
                  },
                  { label: 'Avg Months', value: `${kpis.avgDuration}` },
                  { label: 'Researchers', value: String(kpis.totalTeam) },
                ].map((kpi) => (
                  <BentoTile key={kpi.label} className="px-4 py-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                      {kpi.label}
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {kpi.value}
                    </p>
                  </BentoTile>
                ))}
              </div>

              <BentoTile className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Record Inspector (Demo)
                  </span>

                  {hoveredRow ? (
                    <div className="mt-4 space-y-3">
                      <div>
                        <p className="font-mono text-xs text-[var(--text-secondary)]">
                          {hoveredRow.id} · {hoveredRow.quarter}
                        </p>
                        <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                          {hoveredRow.project}
                        </h4>
                      </div>
                      <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
                        <div className="flex justify-between py-2">
                          <dt className="text-[var(--text-secondary)]">Domain</dt>
                          <dd className="font-semibold text-[var(--text-primary)]">{hoveredRow.domain}</dd>
                        </div>
                        <div className="flex justify-between py-2">
                          <dt className="text-[var(--text-secondary)]">Agency</dt>
                          <dd className="font-medium text-[var(--text-primary)]">{hoveredRow.agency}</dd>
                        </div>
                        <div className="flex justify-between py-2">
                          <dt className="text-[var(--text-secondary)]">Demo Budget</dt>
                          <dd className="font-mono font-bold text-[var(--accent)]">
                            ${hoveredRow.budget.toLocaleString()}
                          </dd>
                        </div>
                        <div className="flex justify-between py-2">
                          <dt className="text-[var(--text-secondary)]">Duration</dt>
                          <dd className="text-[var(--text-primary)]">{hoveredRow.durationMonths} months</dd>
                        </div>
                        <div className="flex justify-between py-2">
                          <dt className="text-[var(--text-secondary)]">Team Size</dt>
                          <dd className="text-[var(--text-primary)]">{hoveredRow.teamSize} members</dd>
                        </div>
                      </dl>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                      <p className="font-semibold text-[var(--text-primary)]">
                        Hover or focus any bar/point
                      </p>
                      <p>
                        Inspect simulated relational records joining project allocation, funding agency, duration, and team count.
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-5 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-secondary)]">
                  Sample demonstration figures only.
                </p>
              </BentoTile>
            </div>

            {/* Dark Mode Right Column: Large Analytical Chart Bento Module */}
            <BentoTile className="p-4 sm:p-6 lg:col-span-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                  Research Allocation by Project (Demo)
                </h3>
                <span className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
                  {chartType.toUpperCase()} VIEW
                </span>
              </div>

              <div className="w-full">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="h-auto w-full"
                  role="img"
                  aria-label="Interactive research allocation chart"
                >
                  {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                    const y = padT + innerH - t * innerH;
                    const val = Math.round((maxBudget * t) / 1000);
                    return (
                      <g key={t}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={chartW - padR}
                          y2={y}
                          stroke="var(--border)"
                          strokeDasharray={t === 0 ? undefined : '4 4'}
                        />
                        <text
                          x={padL - 8}
                          y={y + 4}
                          textAnchor="end"
                          fill="var(--text-secondary)"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          ${val}k
                        </text>
                      </g>
                    );
                  })}

                  {chartType === 'bar' &&
                    filteredData.map((row, idx) => {
                      const slotW = innerW / Math.max(1, filteredData.length);
                      const barW = Math.min(44, slotW * 0.56);
                      const x = padL + idx * slotW + (slotW - barW) / 2;
                      const h = (row.budget / maxBudget) * innerH;
                      const y = padT + innerH - h;
                      const active = hoveredRow?.id === row.id;

                      return (
                        <g
                          key={row.id}
                          tabIndex={0}
                          onClick={() => setHoveredRow(row)}
                          onMouseEnter={() => setHoveredRow(row)}
                          onMouseLeave={() => setHoveredRow(null)}
                          onFocus={() => setHoveredRow(row)}
                          className="cursor-pointer focus:outline-none"
                        >
                          <rect
                            x={x}
                            y={y}
                            width={barW}
                            height={Math.max(2, h)}
                            rx="5"
                            fill={active ? 'var(--accent-secondary)' : 'var(--accent)'}
                            fillOpacity={active ? 1 : 0.85}
                          />
                          <text
                            x={x + barW / 2}
                            y={chartH - 18}
                            textAnchor="middle"
                            fill="var(--text-secondary)"
                            fontSize="10"
                          >
                            {row.project.split(' ')[0]}
                          </text>
                          <text
                            x={x + barW / 2}
                            y={chartH - 5}
                            textAnchor="middle"
                            fill="var(--accent-secondary)"
                            fontSize="9.5"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {row.quarter}
                          </text>
                        </g>
                      );
                    })}

                  {chartType === 'line' && filteredData.length > 0 && (
                    <>
                      <polyline
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2.5"
                        points={filteredData
                          .map((row, idx) => {
                            const slotW = innerW / Math.max(1, filteredData.length);
                            const x = padL + idx * slotW + slotW / 2;
                            const y = padT + innerH - (row.budget / maxBudget) * innerH;
                            return `${x},${y}`;
                          })
                          .join(' ')}
                      />
                      {filteredData.map((row, idx) => {
                        const slotW = innerW / Math.max(1, filteredData.length);
                        const x = padL + idx * slotW + slotW / 2;
                        const y = padT + innerH - (row.budget / maxBudget) * innerH;
                        const active = hoveredRow?.id === row.id;
                        return (
                          <g
                            key={row.id}
                            tabIndex={0}
                            onClick={() => setHoveredRow(row)}
                            onMouseEnter={() => setHoveredRow(row)}
                            onMouseLeave={() => setHoveredRow(null)}
                            onFocus={() => setHoveredRow(row)}
                            className="cursor-pointer focus:outline-none"
                          >
                            <circle
                              cx={x}
                              cy={y}
                              r={active ? 7 : 5}
                              fill={active ? 'var(--accent-secondary)' : 'var(--surface)'}
                              stroke="var(--accent)"
                              strokeWidth="2.5"
                            />
                            <text
                              x={x}
                              y={chartH - 18}
                              textAnchor="middle"
                              fill="var(--text-secondary)"
                              fontSize="10"
                            >
                              {row.project.split(' ')[0]}
                            </text>
                            <text
                              x={x}
                              y={chartH - 5}
                              textAnchor="middle"
                              fill="var(--accent-secondary)"
                              fontSize="9.5"
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {row.quarter}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  )}
                </svg>
              </div>
            </BentoTile>
          </div>
        ) : (
        <>
        {/* Light & Pro Modes: Clean Open KPI Strip + Split Plane */}
        <div className="mb-8 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:grid-cols-4">
          {[
            { label: 'Demo Records', value: String(kpis.count) },
            {
              label: 'Demo Allocation',
              value: `$${kpis.totalBudget.toLocaleString()}`,
            },
            { label: 'Avg Duration', value: `${kpis.avgDuration} mo` },
            { label: 'Total Researchers', value: String(kpis.totalTeam) },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="border-l-2 border-[var(--accent)] px-4 py-3"
            >
              <p className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {kpi.value}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                {kpi.label}
              </p>
            </div>
          ))}
        </div>

        {/* Chart + Inspector Split */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Accessible SVG Chart */}
          <div className="min-w-0 border-y border-[var(--border)] bg-[var(--surface)]/45 p-4 sm:p-6 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                Research Allocation by Project (Demo)
              </h3>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                Tap or hover any data point
              </span>
            </div>

            <div className="w-full">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-auto w-full"
                role="img"
                aria-label="Interactive research allocation chart"
              >
                {/* Y-axis gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const y = padT + innerH - t * innerH;
                  const val = Math.round((maxBudget * t) / 1000);
                  return (
                    <g key={t}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="var(--border)"
                        strokeDasharray={t === 0 ? undefined : '4 4'}
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="var(--text-secondary)"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        ${val}k
                      </text>
                    </g>
                  );
                })}

                {chartType === 'bar' &&
                  filteredData.map((row, idx) => {
                    const slotW = innerW / Math.max(1, filteredData.length);
                    const barW = Math.min(44, slotW * 0.56);
                    const x = padL + idx * slotW + (slotW - barW) / 2;
                    const h = (row.budget / maxBudget) * innerH;
                    const y = padT + innerH - h;
                    const active = hoveredRow?.id === row.id;

                    return (
                      <g
                        key={row.id}
                        tabIndex={0}
                        onMouseEnter={() => setHoveredRow(row)}
                        onMouseLeave={() => setHoveredRow(null)}
                        onFocus={() => setHoveredRow(row)}
                        onBlur={() => setHoveredRow(null)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={Math.max(2, h)}
                          rx="5"
                          fill={active ? 'var(--text-primary)' : 'var(--accent)'}
                          fillOpacity={active ? 0.95 : 0.82}
                        />
                        <text
                          x={x + barW / 2}
                          y={chartH - 18}
                          textAnchor="middle"
                          fill="var(--text-secondary)"
                          fontSize="10"
                        >
                          {row.project.split(' ')[0]}
                        </text>
                        <text
                          x={x + barW / 2}
                          y={chartH - 5}
                          textAnchor="middle"
                          fill="var(--accent)"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {row.quarter}
                        </text>
                      </g>
                    );
                  })}

                {chartType === 'line' && filteredData.length > 0 && (
                  <>
                    <polyline
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.5"
                      points={filteredData
                        .map((row, idx) => {
                          const slotW = innerW / Math.max(1, filteredData.length);
                          const x = padL + idx * slotW + slotW / 2;
                          const y = padT + innerH - (row.budget / maxBudget) * innerH;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                    {filteredData.map((row, idx) => {
                      const slotW = innerW / Math.max(1, filteredData.length);
                      const x = padL + idx * slotW + slotW / 2;
                      const y = padT + innerH - (row.budget / maxBudget) * innerH;
                      const active = hoveredRow?.id === row.id;
                      return (
                        <g
                          key={row.id}
                          tabIndex={0}
                          onClick={() => setHoveredRow(row)}
                          onMouseEnter={() => setHoveredRow(row)}
                          onMouseLeave={() => setHoveredRow(null)}
                          onFocus={() => setHoveredRow(row)}
                          className="cursor-pointer focus:outline-none"
                        >
                          <circle
                            cx={x}
                            cy={y}
                            r={active ? 7 : 5}
                            fill={active ? 'var(--text-primary)' : 'var(--surface)'}
                            stroke="var(--accent)"
                            strokeWidth="2.5"
                          />
                          <text
                            x={x}
                            y={chartH - 18}
                            textAnchor="middle"
                            fill="var(--text-secondary)"
                            fontSize="10"
                          >
                            {row.project.split(' ')[0]}
                          </text>
                          <text
                            x={x}
                            y={chartH - 5}
                            textAnchor="middle"
                            fill="var(--accent)"
                            fontSize="9.5"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {row.quarter}
                          </text>
                        </g>
                      );
                    })}
                  </>
                )}
              </svg>
            </div>
          </div>

          {/* Interactive Row Detail Inspector / Tooltip Panel */}
          <div className="flex flex-col justify-between border-l-2 border-[var(--accent)] bg-[var(--surface)]/45 p-6 lg:col-span-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Record Inspector (Demo)
              </span>

              {hoveredRow ? (
                <div className="mt-4 space-y-3">
                  <div>
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      {hoveredRow.id} · {hoveredRow.quarter}
                    </p>
                    <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {hoveredRow.project}
                    </h4>
                  </div>
                  <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
                    <div className="flex justify-between py-2">
                      <dt className="text-[var(--text-secondary)]">Domain</dt>
                      <dd className="font-semibold text-[var(--text-primary)]">{hoveredRow.domain}</dd>
                    </div>
                    <div className="flex justify-between py-2">
                      <dt className="text-[var(--text-secondary)]">Agency</dt>
                      <dd className="font-medium text-[var(--text-primary)]">{hoveredRow.agency}</dd>
                    </div>
                    <div className="flex justify-between py-2">
                      <dt className="text-[var(--text-secondary)]">Demo Budget</dt>
                      <dd className="font-mono font-bold text-[var(--accent)]">
                        ${hoveredRow.budget.toLocaleString()}
                      </dd>
                    </div>
                    <div className="flex justify-between py-2">
                      <dt className="text-[var(--text-secondary)]">Duration</dt>
                      <dd className="text-[var(--text-primary)]">{hoveredRow.durationMonths} months</dd>
                    </div>
                    <div className="flex justify-between py-2">
                      <dt className="text-[var(--text-secondary)]">Team Size</dt>
                      <dd className="text-[var(--text-primary)]">{hoveredRow.teamSize} members</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <div className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                  <p className="font-semibold text-[var(--text-primary)]">
                    Hover or focus any bar/point
                  </p>
                  <p>
                    Inspect simulated relational records joining project allocation, funding agency, duration, and team count.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-6 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-secondary)]">
              Note: Sample figures above are for interactive demonstration only and are not claimed as real production outcomes.
            </p>
          </div>
        </div>
        </>
        )}
      </div>
    </section>
  );
}
