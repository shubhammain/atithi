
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

interface RSVPSummaryProps {
  guestData: Guest[];
  totalGuests: number;
}

export default function RSVPSummary({ guestData, totalGuests }: RSVPSummaryProps) {
  const chartData = useMemo(() => {
    const confirmed = guestData.filter(g => g.rsvpStatus === 'Confirmed').reduce((acc, g) => acc + 1 + g.accompanyingGuests.length, 0);
    const pending = guestData.filter(g => g.rsvpStatus === 'Pending').reduce((acc, g) => acc + 1 + g.accompanyingGuests.length, 0);
    const declined = guestData.filter(g => g.rsvpStatus === 'Declined').reduce((acc, g) => acc + 1 + g.accompanyingGuests.length, 0);
    
    return [
      { status: "Confirmed", count: confirmed, fill: "hsl(var(--primary))" },
      { status: "Pending", count: pending, fill: "hsl(var(--accent))" },
      { status: "Declined", count: declined, fill: "hsl(var(--destructive))" },
    ];
  }, [guestData]);

  const confirmedCount = chartData.find(d => d.status === 'Confirmed')?.count || 0;

  const chartConfig = {
    count: {
      label: "Guests",
    },
    Confirmed: {
      label: "Confirmed",
      color: "hsl(var(--primary))",
    },
    Pending: {
      label: "Pending",
      color: "hsl(var(--accent))",
    },
    Declined: {
        label: "Declined",
        color: "hsl(var(--destructive))",
    },
  };

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <CardTitle>RSVP Overview</CardTitle>
        <CardDescription>
          {confirmedCount} of {totalGuests} guests have confirmed so far.
        </CardDescription>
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
                nameKey="status"
                innerRadius={60}
                strokeWidth={5}
              />
              <ChartLegend
                content={<ChartLegendContent nameKey="status" />}
                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
