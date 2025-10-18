"use client";

import type { WeddingProject } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Users } from "lucide-react";
import Link from "next/link";

interface WeddingProjectCardProps {
  project: WeddingProject;
}

export function WeddingProjectCard({ project }: WeddingProjectCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{project.coupleNames}</CardTitle>
        <CardDescription>{project.templateName} Template</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{project.weddingDate}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{project.guestCount} Guests</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/dashboard/${project.id}`}>Manage</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
