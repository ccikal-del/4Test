import { MetricCard, MetricsGlobalProps } from '../type/global';

function buildSparklinePaths(values: number[], width = 100, height = 32) {
    if (values.length === 0) {
        return {
            linePath: `M 0 ${height - 4} L ${width} ${height - 4}`,
            areaPath: `M 0 ${height - 4} L ${width} ${height - 4} L ${width} ${height} L 0 ${height} Z`,
        };
    }

    const pts = values.length === 1 ? [values[0], values[0]] : values;
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const span = max - min || 1;
    const padY = 4;

    const coords = pts.map((val, idx) => {
        const x = (idx / (pts.length - 1)) * width;
        const y = height - padY - ((val - min) / span) * (height - padY * 2);
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    });

    const linePath = coords
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
        .join(' ');
    const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

    return { linePath, areaPath };
}

function MetricCardItem({ card }: { card: MetricCard }) {
    const { linePath, areaPath } = buildSparklinePaths(card.data.sparkline);
    const isPositive = card.data.changePercent > 0;
    const absPercent = Math.abs(card.data.changePercent);

    return (
        <div
            className={`group relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-b ${card.gradient} via-[#121215] to-[#121215] p-4 shadow-md`}
        >
            <div className="mb-3 flex items-center justify-between">
                <span
                    className={`text-[11px] font-semibold tracking-wider uppercase ${card.accentText}`}
                >
                    {card.title}
                </span>
                <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${card.iconBg}`}
                >
                    <span className="material-symbols-outlined text-[16px]">
                        {card.icon}
                    </span>
                </div>
            </div>
            <div>
                <div className="mb-1 text-3xl font-bold tracking-tight text-[#fafafa]">
                    {card.data.count}
                </div>
                <div
                    className={`flex items-center gap-1 text-[11px] font-medium ${card.accentText}`}
                >
                    <span className="material-symbols-outlined text-[14px]">
                        {isPositive ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                    <span>{absPercent}%</span>
                    <span className="ml-1 font-normal text-[#71717a]">
                        vs prev period
                    </span>
                </div>
            </div>
            <div className="mt-3 w-full pt-2">
                <svg
                    className={`h-11 w-full overflow-visible ${card.accentText}`}
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 32"
                >
                    <path
                        d={linePath}
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                    />
                    <path d={areaPath} fill="currentColor" fillOpacity="0.08" />
                </svg>
            </div>
        </div>
    );
}

function MetricsGlobalSection({ metricCards }: MetricsGlobalProps) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:col-span-6">
            {metricCards.map((card) => (
                <MetricCardItem key={card.key} card={card} />
            ))}
        </div>
    );
}

export default MetricsGlobalSection;
