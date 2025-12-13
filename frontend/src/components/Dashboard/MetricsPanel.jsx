import useSimulationStore from '../../store/simulationStore'

export default function MetricsPanel() {
	const metrics = useSimulationStore((s) => s.metrics)

	const last = metrics.length ? metrics[metrics.length - 1] : null

	return (
		<div className="space-y-3">
			<div>
				<div className="text-xs text-slate-500">Hits</div>
				<div className="text-2xl font-semibold">{last?.hits ?? '-'} </div>
			</div>
			<div>
				<div className="text-xs text-slate-500">Misses</div>
				<div className="text-2xl font-semibold">{last?.misses ?? '-'} </div>
			</div>
			<div>
				<div className="text-xs text-slate-500">Hit ratio</div>
				<div className="text-2xl font-semibold">{last?.hit_ratio ? `${(last.hit_ratio * 100).toFixed(1)}%` : '-'} </div>
			</div>
		</div>
	)
}
