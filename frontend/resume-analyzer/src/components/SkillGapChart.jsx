
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

function SkillGapChart({ matching, missing }) {

  const data = [
    {
      name: 'Matching',
      count: matching,
      color: '#22c55e'
    },
    {
      name: 'Missing',
      count: missing,
      color: '#ef4444'
    }
  ];

  return (
    <div className="chart-card">

      <h2>Skill Gap Analysis</h2>

      {matching + missing === 0 ? (

        <p>No required technical skills available for comparison.</p>

      ) : (

        <ResponsiveContainer width="100%" height={280}>

          <BarChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
            />

            <XAxis
              dataKey="name"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
              allowDecimals={false}
            />

            <Tooltip />

            <Bar
              dataKey="count"
              radius={[6, 6, 0, 0]}
              maxBarSize={80}
            >

              {data.map(item => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      )}

    </div>
  );
}

export default SkillGapChart;
