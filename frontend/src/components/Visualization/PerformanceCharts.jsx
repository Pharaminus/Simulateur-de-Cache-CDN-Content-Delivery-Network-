import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function PerformanceCharts({ data = [] }) {
	// data is expected to be an array of objects with timestamp, hits, misses
	const chartData = data.map((d, i) => ({
		name: i,
		hits: d.hits || 0,
		misses: d.misses || 0,
		hit_ratio: d.hit_ratio ? Math.round(d.hit_ratio * 100) : 0,
	}))

	return (
		<div style={{ width: '100%', height: 360 }}>
			<ResponsiveContainer>
				<LineChart data={chartData}>
					<XAxis dataKey="name" />
					<YAxis />
					<Tooltip />
					<Legend />
					<Line type="monotone" dataKey="hits" stroke="#10b981" strokeWidth={2} dot={false} />
					<Line type="monotone" dataKey="misses" stroke="#ef4444" strokeWidth={2} dot={false} />
					<Line type="monotone" dataKey="hit_ratio" stroke="#3b82f6" strokeWidth={2} dot={false} />
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}

