
"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { WeddingProjectCard } from "@/components/dashboard/WeddingProjectCard";
import { weddingProjects as initialWeddingProjects } from "@/lib/data";
import { PlusCircle, Filter, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import type { WeddingProject } from "@/lib/types";
import CreateWeddingForm from "@/components/dashboard/CreateWeddingForm";

export default function DashboardPage() {
  const plannerName = "Jessica"; // Placeholder for logged-in user

  const [projects, setProjects] = useState<WeddingProject[]>(initialWeddingProjects);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);

  const [filters, setFilters] = useState({
    city: "all",
    month: "all",
    year: "all",
  });

  const uniqueValues = useMemo(() => {
    const cities = new Set<string>();
    const months = new Set<string>();
    const years = new Set<string>();

    projects.forEach((project) => {
      cities.add(project.city);
      const date = new Date(project.weddingDate);
      months.add(date.toLocaleString("default", { month: "long" }));
      years.add(date.getFullYear().toString());
    });

    return {
      cities: ["all", ...Array.from(cities)],
      months: ["all", ...Array.from(months)],
      years: ["all", ...Array.from(years)],
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const date = new Date(project.weddingDate);
      const projectMonth = date.toLocaleString("default", { month: "long" });
      const projectYear = date.getFullYear().toString();

      const cityMatch =
        filters.city === "all" || project.city === filters.city;
      const monthMatch =
        filters.month === "all" || projectMonth === filters.month;
      const yearMatch = filters.year === "all" || projectYear === filters.year;

      return cityMatch && monthMatch && yearMatch;
    });
  }, [projects, filters]);

  const handleFilterChange = (filterType: "city" | "month" | "year") => (value: string) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
  };

  const clearFilters = () => {
    setFilters({ city: "all", month: "all", year: "all" });
  };
  
  const hasActiveFilters = filters.city !== 'all' || filters.month !== 'all' || filters.year !== 'all';

  const handleCreateWedding = (newProjectData: Omit<WeddingProject, 'id' | 'guestCount'>) => {
    const newProject: WeddingProject = {
      ...newProjectData,
      id: `w${projects.length + 1}`,
      guestCount: 0,
    };
    setProjects(prev => [...prev, newProject]);
    setIsCreateFormOpen(false);
  };

  return (
    <div className="container py-12 px-4 md:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">
            Welcome, {plannerName}!
          </h1>
          <p className="mt-2 text-muted-foreground md:text-lg">
            Here are your current wedding projects.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
                <span className="sr-only">Open filters</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Filters</h4>
                  <p className="text-sm text-muted-foreground">
                    Refine your wedding project list.
                  </p>
                </div>
                <div className="grid gap-2">
                   <Select value={filters.city} onValueChange={handleFilterChange("city")}>
                      <SelectTrigger>
                        <SelectValue placeholder="City" />
                      </SelectTrigger>
                      <SelectContent>
                        {uniqueValues.cities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city === "all" ? "All Cities" : city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={filters.month} onValueChange={handleFilterChange("month")}>
                      <SelectTrigger>
                        <SelectValue placeholder="Month" />
                      </SelectTrigger>
                      <SelectContent>
                        {uniqueValues.months.map((month) => (
                          <SelectItem key={month} value={month}>
                            {month === "all" ? "All Months" : month}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={filters.year} onValueChange={handleFilterChange("year")}>
                      <SelectTrigger>
                        <SelectValue placeholder="Year" />
                      </SelectTrigger>
                      <SelectContent>
                        {uniqueValues.years.map((year) => (
                          <SelectItem key={year} value={year}>
                            {year === "all" ? "All Years" : year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Button onClick={() => setIsCreateFormOpen(true)}>
            <PlusCircle className="mr-2" />
            Create New Wedding
          </Button>
        </div>
      </div>
      
      {hasActiveFilters && (
        <div className="flex items-center gap-2 mb-8 text-sm">
          <span className="text-muted-foreground">Active filters:</span>
          {filters.city !== 'all' && <Badge variant="secondary">{filters.city}</Badge>}
          {filters.month !== 'all' && <Badge variant="secondary">{filters.month}</Badge>}
          {filters.year !== 'all' && <Badge variant="secondary">{filters.year}</Badge>}
           <Button variant="ghost" size="sm" onClick={clearFilters} className="h-auto p-1 -mr-1">
              <X className="h-4 w-4" />
              <span className="sr-only">Clear filters</span>
            </Button>
        </div>
      )}


      {filteredProjects.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <WeddingProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">No wedding projects match your filter criteria.</p>
        </div>
      )}

      <CreateWeddingForm 
        isOpen={isCreateFormOpen}
        onClose={() => setIsCreateFormOpen(false)}
        onSave={handleCreateWedding}
      />
    </div>
  );
}
