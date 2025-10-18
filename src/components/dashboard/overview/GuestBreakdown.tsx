
"use client";

import { Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { Guest } from "@/lib/types";
import { useMemo } from "react";

interface GuestBreakdownProps {
  guestData: Guest[];
}

export default function GuestBreakdown({ guestData }: GuestBreakdownProps) {
  const chartData = useMemo(() => {
    const brideSide = guestData.filter(g => g.side === 'Bride').reduce((acc, g) => acc + 1 + g.accompanyingGuests.length, 0);
    const groomSide = guestData.filter(g => g.side === 'Groom').reduce((acc, g) => acc + 1 + g.accompanyingGuests.length, 0);
    return [
      { side: "Bride", count: brideSide, fill: "hsl(var(--primary))" },
      { side: "Groom", count: groomSide, fill: "hsl(var(--accent))" },
    ];
  }, [guestData]);

  const chartConfig = {
    count: {
      label: "Guests",
    },
    Bride: {
      label: "Bride's Side",
      color: "hsl(var(--primary))",
    },
    Groom: {
      label: "Groom's Side",
      color: "hsl(var(--accent))",
    },
  };

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <CardTitle>Guest Breakdown</CardTitle>
        <CardDescription>Bride's side vs. Groom's side.</CardDescription>
      </CardHeader>
      <CardContent className="h-64 flex items-center justify-center">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full max-w-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="side"
                innerRadius={60}
                strokeWidth={5}
              />
              <ChartLegend
                content={<ChartLegendContent nameKey="side" />}
                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/2 [&>*]:justify-center"
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
