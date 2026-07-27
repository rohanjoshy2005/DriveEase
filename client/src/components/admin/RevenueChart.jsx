import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./adminComponents.css";

const data = [
  { month: "Jan", revenue: 120000 },
  { month: "Feb", revenue: 145000 },
  { month: "Mar", revenue: 138000 },
  { month: "Apr", revenue: 170000 },
  { month: "May", revenue: 185000 },
  { month: "Jun", revenue: 210000 },
  { month: "Jul", revenue: 235000 },
];

function RevenueChart() {
  return (
    <div className="chart-card">

      <div className="chart-header">

        <div>
          <h2>Revenue Overview</h2>

          <p>
            Monthly revenue generated
          </p>
        </div>

      </div>

      <div className="chart-container">

        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={4}
              dot={{
                r: 5,
              }}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default RevenueChart;