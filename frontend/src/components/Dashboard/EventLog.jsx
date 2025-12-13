import useSimulationStore from '../../store/simulationStore'

export default function EventLog() {
	const events = useSimulationStore((s) => s.events)

	return (
		<div className="h-80 overflow-auto border rounded p-2 bg-slate-50">
			{events.length === 0 && <div className="text-sm text-slate-500">No events yet.</div>}
			<ul className="space-y-2">
				{events.slice().reverse().map((e, idx) => (
					<li key={idx} className="text-sm text-slate-700">{e}</li>
				))}
			</ul>
		</div>
	)
}
