import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Leaf, Beef, Flame } from "lucide-react";

type Tag = "veg" | "non-veg" | "spicy" | "contains-dairy";

const DairyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5s-3 3.5-3 5.5a7 7 0 0 0 7 7z" />
  </svg>
);

const tagInfo: Record<
  Tag,
  {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    label: string;
    className: string;
  }
> = {
  veg: {
    icon: Leaf,
    label: "Veg",
    className:
      "text-green-700 border-green-500/30 bg-green-500/10 hover:bg-green-500/20",
  },
  "non-veg": {
    icon: Beef,
    label: "Non-Veg",
    className:
      "text-red-700 border-red-500/30 bg-red-500/10 hover:bg-red-500/20",
  },
  spicy: {
    icon: Flame,
    label: "Spicy",
    className:
      "text-orange-700 border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20",
  },
  "contains-dairy": {
    icon: DairyIcon,
    label: "Dairy",
    className:
      "text-blue-700 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20",
  },
};

export default function MenuTag({ tag }: { tag: Tag }) {
  const { icon: Icon, label, className } = tagInfo[tag];

  return (
    <Badge
      variant="outline"
      className={cn("flex gap-1.5 items-center py-1 px-2", className)}
    >
      <Icon className="h-3.5 w-3.5" />
      <span className="text-xs font-semibold">{label}</span>
    </Badge>
  );
}
