import useSimulationStore from '../../store/simulationStore'

export default function TrafficConfig() {
	const config = useSimulationStore((s) => s.config)
	const setConfig = useSimulationStore((s) => s.setConfig)

	return (
		<div className="mt-4 space-y-3">
			<label className="block text-sm">Traffic pattern</label>
			<select
				value={config.traffic_pattern}
				onChange={(e) => setConfig({ traffic_pattern: e.target.value })}
				className="w-full border rounded px-2 py-1"
			>
				<option value="uniform">Uniform</option>
				<option value="zipf">Zipf</option>
				<option value="hotspot">Hotspot</option>
			</select>

			<label className="block text-sm">Request rate (req/s)</label>
			<input type="range" min="1" max="1000" defaultValue="100" className="w-full" />
		</div>
	)
}
