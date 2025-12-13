import useSimulationStore from '../../store/simulationStore'

export default function CacheConfig() {
	const config = useSimulationStore((s) => s.config)
	const setConfig = useSimulationStore((s) => s.setConfig)

	return (
		<div className="mt-4 space-y-3">
			<label className="block text-sm">Cache size</label>
			<input
				type="number"
				value={config.cache_size}
				onChange={(e) => setConfig({ cache_size: Number(e.target.value) })}
				className="w-full border rounded px-2 py-1"
			/>

			<label className="block text-sm">Algorithm</label>
			<select
				value={config.algorithm}
				onChange={(e) => setConfig({ algorithm: e.target.value })}
				className="w-full border rounded px-2 py-1"
			>
				<option>LRU</option>
				<option>LFU</option>
				<option>FIFO</option>
			</select>
		</div>
	)
}
