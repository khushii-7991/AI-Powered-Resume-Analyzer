
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

function SkillsChart({ matching, missing }) {

  const data = [
    {
      name: 'Matching Skills',
      value: matching
    },
    {
      name: 'Missing Skills',
      value: missing
    }
  ].filter(item => item.value > 0);

  const colors = {
    'Matching Skills': '#22c55e',
    'Missing Skills': '#ef4444'
  };

  return (
    <div className="chart-card">

      <h2>Technical Skill Coverage</h2>

      {data.length === 0 ? (

        <p>No required technical skills identified.</p>

      ) : (

        <ResponsiveContainer width="100%" height={280}>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
            >

              {data.map(item => (
                <Cell
                  key={item.name}
                  fill={colors[item.name]}
                />
              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      )}

    </div>
  );
}

export default SkillsChart;
