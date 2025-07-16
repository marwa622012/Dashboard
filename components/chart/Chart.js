'use client';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

const data = [
  { name: 'Apr', value: 50 },
  { name: 'May', value: 40 },
  { name: 'Jun', value: 300 },
  { name: 'Jul', value: 250 },
  { name: 'Aug', value: 500 },
  { name: 'Sep', value: 280 },
  { name: 'Oct', value: 400 },
  { name: 'Nov', value: 260 },
  { name: 'Dec', value: 520 },
];
import './Chart.css'

export default function SalesOverviewChart() {
  return (
    <div className="p-4 rounded shadow bg-white chart rounded-4">
      <h6 className="fw-bold mb-0">Sales Overview</h6>
      <p className="text-secondary mb-4" style={{ fontSize: '0.9rem' }}>
        4% more in 2021
      </p>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5e72e4" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#5e72e4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#5e72e4"
            fill="url(#colorValue)"
            strokeWidth={3}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
