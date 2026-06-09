import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    college: "IIT-H",
    placement: 92,
  },
  {
    college: "NIT-W",
    placement: 89,
  },
  {
    college: "IIIT-H",
    placement: 95,
  },
  {
    college: "JNTUH",
    placement: 80,
  },
  {
    college: "VIT",
    placement: 88,
  },
];

export default function PlacementChart() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-4">
        Placement Analytics
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="college" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="placement"
            fill="#2563eb"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}