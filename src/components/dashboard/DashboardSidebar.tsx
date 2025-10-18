
"use client";

import { useAuth } from "@/context/AuthContext";
import { plannerUsers } from "@/lib/data";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Settings,
  LogOut,
  BedDouble,
  Bus,
  Home,
  WalletCards,
  Armchair,
  Send,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/schedule", icon: Calendar, label: "Schedule", department: "Schedule" },
  { href: "/guests", icon: Users, label: "Guest List", department: "Guest List" },
  { href: "/seating", icon: Armchair, label: "Seating", department: "Seating" },
  { href: "/communication", icon: Send, label: "Communication", department: "Communication" },
  { href: "/accommodation", icon: BedDouble, label: "Accommodation", department: "Accommodation" },
  { href: "/transportation", icon: Bus, label: "Transportation", department: "Transportation" },
  { href: "/vendors", icon: WalletCards, label: "Vendors & Budget", department: "Vendors & Budget" },
];

const adminNavItems = [
    { href: "/team", icon: UsersRound, label: "Team", department: "Admin"},
]

export default function DashboardSidebar() {
  const { plannerId, plannerDepartment, logout } = useAuth();
  const params = useParams();
  const router = useRouter();

  const planner = plannerUsers.find(p => p.id === plannerId);

  if (!planner) {
    // This could redirect to login or show an error
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/business-login');
  };

  const hasAccess = (department: string) => {
    if (plannerDepartment === 'Admin') return true;
    return plannerDepartment === department;
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={planner.avatarUrl} alt={planner.name} />
            <AvatarFallback>
              {planner.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold">{planner.name}</span>
            <span className="text-xs text-muted-foreground">
              {planner.department}
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: "All Projects" }}>
              <Link href="/dashboard">
                <Home />
                All Projects
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <Separator className="my-1" />

        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: "Overview" }}>
                    <Link href={`/dashboard/${params.id}`}>
                        <LayoutDashboard />
                        Overview
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            {navItems.filter(item => hasAccess(item.department)).map(item => (
                 <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild tooltip={{ children: item.label }}>
                        <Link href={`/dashboard/${params.id}${item.href}`}>
                            <item.icon />
                            {item.label}
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
             {plannerDepartment === 'Admin' && <Separator className="my-1" />}
             {adminNavItems.filter(item => hasAccess(item.department)).map(item => (
                 <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild tooltip={{ children: item.label }}>
                        <Link href={`/dashboard/${params.id}${item.href}`}>
                            <item.icon />
                            {item.label}
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
             <Separator className="my-1" />
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: "Settings" }}>
                    <Link href={`/dashboard/${params.id}/settings`}>
                        <Settings />
                        Settings
                    </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip={{ children: "Logout" }}>
              <LogOut />
              Logout
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
