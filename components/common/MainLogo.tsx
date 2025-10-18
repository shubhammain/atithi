import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

export function MainLogo({ className, ...props }: React.HTMLAttributes<SVGElement>) {
  return (
    <Heart
      className={cn("text-primary", className)}
      {...props}
    />
  );
}
