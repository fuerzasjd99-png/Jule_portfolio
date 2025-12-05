"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"

const chartData = [
  { skill: "Team Collaboration", proficiency: 90 },
  { skill: "Project Management", proficiency: 75 },
  { skill: "Public Speaking", proficiency: 80 },
  { skill: "Problem Solving", proficiency: 95 },
  { skill: "UI/UX Design", proficiency: 70 },
]

const chartConfig = {
  proficiency: {
    label: "Proficiency",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export default function SkillsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="skill"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
            domain={[0, 100]}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar
            dataKey="proficiency"
            fill="hsl(var(--accent))"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
