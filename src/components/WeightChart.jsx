import React, { PureComponent } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default class WeightChart extends PureComponent {
  render() {
    const postList = Array.isArray(this.props.post) ? this.props.post : [];
    const data = [...postList]
      .filter((item) => item && item.date && item.weight !== undefined && item.weight !== "")
      .sort((a, b) => String(a.date).localeCompare(String(b.date)))
      .slice(-30)
      .map((item) => ({
        name: item.date,
        weight: Number(item.weight),
      }));

    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          width={400}
          height={250}
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        > 
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis domain={['auto', 'auto']} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="weight" stroke="#8884d8" activeDot={{ r: 5 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    );
  }
}
