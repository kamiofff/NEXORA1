import { useEffect, useMemo, useState } from 'react';
import { TrendingUp, TrendingDown, Activity, Users, DollarSign, Zap } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { AnimatedCounter } from '@/components/AnimatedCounter';

type DataPoint = { label: string; value: number };

const initialData: DataPoint[] = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 58 },
  { label: 'Wed', value: 51 },
  { label: 'Thu', value: 73 },
  { label: 'Fri', value: 66 },
  { label: 'Sat', value: 88 },
  { label: 'Sun', value: 79 },
];

const activityFeed = [
  { user: 'Alex K.', action: 'deployed v2.4.1', time: '2m ago', color: '#22d3ee' },
  { user: 'System', action: 'auto-scaled to 8 nodes', time: '14m ago', color: '#2dd4bf' },
  { user: 'Maria L.', action: 'merged PR #482', time: '31m ago', color: '#67e8f9' },
  { user: 'CI/CD', action: 'build passed in 1m 12s', time: '45m ago', color: '#5eead4' },
  { user: 'Jordan P.', action: 'created incident #39', time: '1h ago', color: '#22d3ee' },
];

const tableRows = [
  { id: 'API-9012', endpoint: '/api/v2/users', status: 'operational', latency: 42, rps: 1240 },
  { id: 'API-9013', endpoint: '/api/v2/orders', status: 'degraded', latency: 280, rps: 860 },
  { id: 'API-9014', endpoint: '/api/v2/search', status: 'operational', latency: 65, rps: 3120 },
  { id: 'API-9015', endpoint: '/api/v2/auth', status: 'operational', latency: 38, rps: 540 },
];

export function InteractiveDemo() {
  const [data, setData] = useState<DataPoint[]>(initialData);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [range, setRange] = useState<'7D' | '30D' | '90D'>('7D');

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((d) => ({
          ...d,
          value: Math.max(20, Math.min(100, d.value + (Math.random() - 0.45) * 8)),
        }))
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const avg = useMemo(() => data.reduce((s, d) => s + d.value, 0) / data.length, [data]);

  const chartPoints = data.map((d, i) => ({
    x: (i / (data.length - 1)) * 100,
    y: 100 - ((d.value - min) / (max - min || 1)) * 80 - 10,
    ...d,
  }));

  const linePath = chartPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');
  const areaPath = `${linePath} L 100 100 L 0 100 Z`;

  return (
    <section id="demo" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal-500/5 blur-[150px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive Demo"
            title={
              <>
                Built to be <span className="text-accent-gradient">experienced</span>.
              </>
            }
            description="A live, working dashboard. Data updates in realtime — hover the chart, switch ranges, watch the metrics move."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 overflow-hidden rounded-3xl glass-strong shadow-2xl shadow-black/40">
            {/* Dashboard header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
                </div>
                <span className="ml-2 font-mono text-xs text-white/40">nexora-dashboard · live</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-white/5 p-1 ring-1 ring-white/10">
                {(['7D', '30D', '90D'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      range === r ? 'bg-white text-ink-950' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-px bg-white/5 lg:grid-cols-4">
              <StatCard icon={DollarSign} label="Revenue" value={48290} prefix="$" trend={12.4} />
              <StatCard icon={Users} label="Active Users" value={4218} trend={8.2} />
              <StatCard icon={Zap} label="API Calls" value={184320} trend={-2.1} />
              <StatCard icon={Activity} label="Avg Latency" value={42} suffix="ms" trend={5.6} />
            </div>

            {/* Chart + Activity */}
            <div className="grid gap-px bg-white/5 lg:grid-cols-3">
              {/* Chart */}
              <div className="bg-ink-900/40 p-5 sm:p-7 lg:col-span-2">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Traffic Overview</h3>
                    <p className="mt-0.5 text-xs text-white/40">Requests per day · updating live</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-400" />
                    </span>
                    Live
                  </div>
                </div>

                <div className="relative h-56 w-full sm:h-64">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* grid lines */}
                    {[20, 40, 60, 80].map((y) => (
                      <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="0.2" />
                    ))}
                    <path d={areaPath} fill="url(#chartGrad)" />
                    <path d={linePath} fill="none" stroke="#22d3ee" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    {chartPoints.map((p, i) => (
                      <g key={i}>
                        <rect
                          x={p.x - 5}
                          y={0}
                          width={10}
                          height={100}
                          fill="transparent"
                          onMouseEnter={() => setHoverIdx(i)}
                          onMouseLeave={() => setHoverIdx(null)}
                        />
                        {hoverIdx === i && (
                          <circle cx={p.x} cy={p.y} r="1.5" fill="#22d3ee" stroke="#050507" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                        )}
                      </g>
                    ))}
                  </svg>

                  {/* Tooltip */}
                  {hoverIdx !== null && (
                    <div
                      className="pointer-events-none absolute -translate-x-1/2 rounded-lg glass-strong px-3 py-2 text-xs"
                      style={{
                        left: `${chartPoints[hoverIdx].x}%`,
                        top: `${chartPoints[hoverIdx].y}%`,
                        transform: 'translate(-50%, -130%)',
                      }}
                    >
                      <div className="font-mono text-white/40">{data[hoverIdx].label}</div>
                      <div className="font-semibold text-white">{Math.round(data[hoverIdx].value)} req/s</div>
                    </div>
                  )}

                  {/* X labels */}
                  <div className="mt-2 flex justify-between px-1">
                    {data.map((d) => (
                      <span key={d.label} className="font-mono text-[10px] text-white/30">{d.label}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-6 border-t border-white/5 pt-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/30">Average</div>
                    <div className="mt-0.5 text-lg font-semibold text-white">{Math.round(avg)} req/s</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/30">Peak</div>
                    <div className="mt-0.5 text-lg font-semibold text-white">{Math.round(max)} req/s</div>
                  </div>
                </div>
              </div>

              {/* Activity feed */}
              <div className="bg-ink-900/40 p-5 sm:p-7">
                <h3 className="text-sm font-semibold text-white">Activity</h3>
                <p className="mt-0.5 text-xs text-white/40">Recent events</p>
                <div className="mt-5 space-y-4">
                  {activityFeed.map((a, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="relative flex flex-col items-center">
                        <span className="mt-1 h-2 w-2 rounded-full" style={{ background: a.color }} />
                        {i < activityFeed.length - 1 && (
                          <span className="mt-1 h-full w-px flex-1 bg-white/5" />
                        )}
                      </div>
                      <div className="pb-1">
                        <div className="text-xs text-white/70">
                          <span className="font-semibold text-white">{a.user}</span>{' '}
                          {a.action}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-white/30">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-ink-900/40 p-5 sm:p-7">
              <h3 className="text-sm font-semibold text-white">API Endpoints</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[480px] text-left">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="pb-3 font-mono text-[10px] uppercase tracking-wider text-white/30">ID</th>
                      <th className="pb-3 font-mono text-[10px] uppercase tracking-wider text-white/30">Endpoint</th>
                      <th className="pb-3 font-mono text-[10px] uppercase tracking-wider text-white/30">Status</th>
                      <th className="pb-3 text-right font-mono text-[10px] uppercase tracking-wider text-white/30">Latency</th>
                      <th className="pb-3 text-right font-mono text-[10px] uppercase tracking-wider text-white/30">RPS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row) => (
                      <tr key={row.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                        <td className="py-3 font-mono text-xs text-white/40">{row.id}</td>
                        <td className="py-3 font-mono text-xs text-white/70">{row.endpoint}</td>
                        <td className="py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ${
                              row.status === 'operational'
                                ? 'bg-signal-500/10 text-signal-400 ring-signal-500/20'
                                : 'bg-yellow-400/10 text-yellow-300 ring-yellow-400/20'
                            }`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${row.status === 'operational' ? 'bg-signal-400' : 'bg-yellow-400'}`} />
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3 text-right font-mono text-xs text-white/60">{row.latency}ms</td>
                        <td className="py-3 text-right font-mono text-xs text-white/60">{row.rps.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  prefix = '',
  suffix = '',
  trend,
}: {
  icon: typeof Activity;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend: number;
}) {
  const up = trend >= 0;
  return (
    <div className="bg-ink-900/40 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
          <Icon size={16} className="text-white/60" strokeWidth={1.75} />
        </div>
        <span
          className={`flex items-center gap-0.5 text-xs font-medium ${up ? 'text-signal-400' : 'text-red-400'}`}
        >
          {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(trend)}%
        </span>
      </div>
      <div className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {prefix}
        <AnimatedCounter value={value} />
        {suffix}
      </div>
      <div className="mt-1 text-xs text-white/40">{label}</div>
    </div>
  );
}
