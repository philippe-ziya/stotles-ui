import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Sector,
  XAxis,
  YAxis,
} from "recharts";
import { PieSectorDataItem } from "recharts/types/polar/Pie";
import { CurveType } from "recharts/types/shape/Curve";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "./Chart";

type ChartProps = {
  config: React.ComponentProps<typeof ChartContainer>["config"];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartData: any[] | undefined;
  tooltipIndicator?: React.ComponentProps<typeof ChartTooltipContent>["indicator"];
  tooltipCursor?: React.ComponentProps<typeof ChartTooltip>["cursor"];
  showCartesianGrid?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showTooltip?: boolean;
  showLegend?: boolean;

  /* Chart Specific Props */
  // Line Chart
  lineChartCurve: CurveType;
};

const meta: Meta<ChartProps> = {
  title: "Design System v4 / Chart",
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    config: {
      control: "object",
    },
    chartData: {
      control: "object",
    },
    tooltipIndicator: {
      control: "inline-radio",
      options: ["line", "dot", "dashed"],
    },
    tooltipCursor: {
      control: "boolean",
      description:
        "Controls what appears when the cursor is over a chart element e.g. vertical line if line chart, darkened background if bars. Can be more than just a boolean but simplified for Storybook",
    },
    showCartesianGrid: {
      control: "boolean",
    },
    showXAxis: {
      control: "boolean",
    },
    showYAxis: {
      control: "boolean",
    },
    showTooltip: {
      control: "boolean",
    },
    showLegend: {
      control: "boolean",
    },
    lineChartCurve: {
      control: "inline-radio",
      options: [
        "basis",
        "basisClosed",
        "basisOpen",
        "bumpX",
        "bumpY",
        "bump",
        "linear",
        "linearClosed",
        "natural",
        "monotoneX",
        "monotoneY",
        "monotone",
        "step",
        "stepBefore",
        "stepAfter",
      ],
    },
  },
};

export default meta;
type Story = StoryObj<ChartProps>;

const chartConfig = {
  desktop: {
    label: "Desktop",
  },
  mobile: {
    label: "Mobile",
    color: "sysChart2",
  },
};
const chartData6Months = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

export const barChart: Story = {
  args: {
    config: chartConfig,
    chartData: chartData6Months,
  },
  parameters: {
    controls: {
      exclude: ["lineChartCurve"],
    },
  },
  render: (args) => (
    <ChartContainer config={args.config}>
      <BarChart accessibilityLayer data={args.chartData}>
        {args.showCartesianGrid !== false && <CartesianGrid vertical={false} />}
        {args.showXAxis !== false && (
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
        )}
        {args.showYAxis !== false && <YAxis tickLine={false} tickMargin={10} axisLine={false} />}
        {args.showTooltip !== false && (
          <ChartTooltip
            content={<ChartTooltipContent indicator={args.tooltipIndicator} />}
            cursor={args.tooltipCursor}
          />
        )}
        {args.showLegend !== false && <ChartLegend content={<ChartLegendContent />} />}
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
};

export const lineChart: Story = {
  args: {
    config: chartConfig,
    chartData: chartData6Months,
  },
  render: (args) => (
    <ChartContainer config={args.config}>
      <LineChart
        accessibilityLayer
        data={args.chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        {args.showCartesianGrid !== false && <CartesianGrid vertical={false} />}
        {args.showXAxis !== false && (
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
        )}
        {args.showTooltip !== false && (
          <ChartTooltip
            content={<ChartTooltipContent hideLabel indicator={args.tooltipIndicator} />}
            cursor={args.tooltipCursor}
          />
        )}
        {args.showLegend !== false && <ChartLegend content={<ChartLegendContent />} />}
        <Line
          dataKey="desktop"
          type={args.lineChartCurve}
          stroke="var(--color-desktop)"
          strokeWidth={2}
          dot={{
            fill: "var(--color-desktop)",
          }}
          activeDot={{
            r: 6,
          }}
        />
      </LineChart>
    </ChartContainer>
  ),
};

export const pieChart: Story = {
  args: {
    config: {
      chrome: {
        label: "Chrome",
        color: "sysPrimaryDefault",
      },
      safari: {
        label: "Safari",
      },
      firefox: {
        label: "Firefox",
        color: "#CADBFE",
      },
      edge: {
        label: "Edge",
        color: "oklch(0.5 0.2396 262.83)",
      },
      other: {
        label: "Other",
        color: "sysChart5",
      },
      visitors: {
        label: "Visitors",
      },
    },
    chartData: [
      { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
      { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
      { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
      { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
      { browser: "other", visitors: 90, fill: "var(--color-other)" },
    ],
  },
  parameters: {
    controls: {
      exclude: ["showCartesianGrid", "showXAxis", "showYAxis", "lineChartCurve"],
    },
  },
  render: (args) => (
    <ChartContainer config={args.config}>
      <PieChart accessibilityLayer>
        {args.showTooltip !== false && (
          <ChartTooltip
            content={<ChartTooltipContent hideLabel indicator={args.tooltipIndicator} />}
            cursor={args.tooltipCursor}
          />
        )}
        {args.showLegend !== false && <ChartLegend content={<ChartLegendContent />} />}
        <Pie
          data={args.chartData}
          dataKey="visitors"
          nameKey="browser"
          innerRadius={60}
          strokeWidth={5}
          activeIndex={0}
          activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => (
            <Sector {...props} outerRadius={outerRadius + 40} />
          )}
        />
      </PieChart>
    </ChartContainer>
  ),
};
