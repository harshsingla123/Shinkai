"use client";
import {
  Brain,
  CalendarClock,
  ChartColumnStacked,
  ChartPie,
  LineChart,
  Lightbulb,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { format, formatDistanceToNow } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import PageHeader from "@/components/custom/PageHeader";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sequential aqua ramp for min → median → max
const SALARY_COLORS = {
  min: "#1d6b78",
  median: "#34b3bf",
  max: "#86ecf2",
};

const StatCard = ({ title, icon: Icon, iconClassName, children }) => (
  <Card className="card-hover h-full gap-4">
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        {title}
      </CardTitle>
      <span className="icon-tile size-9">
        <Icon className={`size-4 ${iconClassName ?? ""}`} />
      </span>
    </CardHeader>
    <CardContent className="mt-auto space-y-3">{children}</CardContent>
  </Card>
);

const DashboardView = ({ insights }) => {
  const salaryData = insights.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,
  }));

  const getDemandLevelInfo = (demandLevel) => {
    switch (demandLevel.toLowerCase()) {
      case "high":
        return { value: 90, color: "bg-success" };
      case "medium":
        return { value: 60, color: "bg-warning" };
      case "low":
        return { value: 30, color: "bg-destructive" };
      default:
        return { value: 0, color: "bg-muted-foreground" };
    }
  };

  const getMarketOutlookInfo = (marketOutlook) => {
    switch (marketOutlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-success" };
      case "neutral":
        return { icon: LineChart, color: "text-warning" };
      case "negative":
        return { icon: TrendingDown, color: "text-destructive" };
      default:
        return { icon: LineChart, color: "text-muted-foreground" };
    }
  };

  const demandLevel = getDemandLevelInfo(insights.demandLevel);

  const OutlookIcon = getMarketOutlookInfo(insights.marketOutlook).icon;
  const outlookColor = getMarketOutlookInfo(insights.marketOutlook).color;

  const lastUpdatedDate = format(new Date(insights.lastUpdated), "dd/MM/yyyy");
  const nextUpdateDistance = formatDistanceToNow(
    new Date(insights.nextUpdatedAt),
    { addSuffix: true }
  );
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Dashboard"
        title="Industry Insights"
        description="Live market signals, salary ranges and skills for your industry."
        actions={
          <Badge variant="outline" className="gap-1.5 px-3 py-1 text-xs">
            <CalendarClock className="size-3.5" />
            Last updated {lastUpdatedDate}
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Market Outlook"
          icon={OutlookIcon}
          iconClassName={outlookColor}
        >
          <div
            className={`text-3xl font-bold capitalize tracking-tight ${outlookColor}`}
          >
            {insights.marketOutlook.toLowerCase()}
          </div>
          <p className="text-xs text-muted-foreground">
            Next update {nextUpdateDistance}
          </p>
        </StatCard>

        <StatCard title="Industry Growth" icon={ChartPie}>
          <div className="text-3xl font-bold tracking-tight">
            {insights.growthRate.toFixed(1)}%
          </div>
          <Progress value={insights.growthRate} />
        </StatCard>

        <StatCard title="Demand Level" icon={ChartColumnStacked}>
          <div className="text-3xl font-bold capitalize tracking-tight">
            {insights.demandLevel.toLowerCase()}
          </div>
          <Progress
            value={demandLevel.value}
            indicatorClassName={demandLevel.color}
          />
        </StatCard>

        <StatCard title="Top Skills" icon={Brain}>
          <div className="flex flex-wrap gap-1.5">
            {insights.topSkills.map((skill) => (
              <Badge variant="secondary" key={skill}>
                {skill}
              </Badge>
            ))}
          </div>
        </StatCard>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Salary Ranges by Role</CardTitle>
          <CardDescription>
            Minimum, median and maximum salaries (in thousands)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData} barGap={4}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "currentColor", fontSize: 12, opacity: 0.6 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "currentColor", fontSize: 12, opacity: 0.6 }}
                />
                <Tooltip
                  cursor={{ fill: "currentColor", fillOpacity: 0.05 }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border bg-popover px-3 py-2 text-popover-foreground shadow-lg">
                          <p className="mb-1 text-sm font-semibold">{label}</p>
                          {payload.map((item, index) => (
                            <p
                              key={index}
                              className="flex items-center gap-2 text-xs text-muted-foreground"
                            >
                              <span
                                className="size-2 rounded-full"
                                style={{ background: item.color }}
                              />
                              {item.name}:{" "}
                              <span className="font-medium text-foreground">
                                ${item.value}K
                              </span>
                            </p>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
                  // keep min → median → max order (default sorts by name)
                  itemSorter={(item) =>
                    Object.keys(SALARY_COLORS).indexOf(item.dataKey)
                  }
                  formatter={(value) => (
                    <span className="text-muted-foreground">{value}</span>
                  )}
                />

                <Bar
                  dataKey="min"
                  fill={SALARY_COLORS.min}
                  name="Min Salary (K)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="median"
                  fill={SALARY_COLORS.median}
                  name="Median Salary (K)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="max"
                  fill={SALARY_COLORS.max}
                  name="Max Salary (K)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="h-full">
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="space-y-1.5">
              <CardTitle className="text-lg">Key Industry Trends</CardTitle>
              <CardDescription>Current trends shaping the industry</CardDescription>
            </div>
            <span className="icon-tile size-9">
              <TrendingUp className="size-4" />
            </span>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {insights.keyTrends.map((trend, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <span className="bg-brand mt-1.5 size-2 shrink-0 rounded-full" />
                  <span className="leading-relaxed">{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="h-full">
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="space-y-1.5">
              <CardTitle className="text-lg">Recommended Skills</CardTitle>
              <CardDescription>Skills to consider developing</CardDescription>
            </div>
            <span className="icon-tile size-9">
              <Lightbulb className="size-4" />
            </span>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {insights.recommendedSkills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="border-primary/30 bg-primary/5 px-3 py-1 text-sm"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;
