
"use client";

import { useState, useEffect } from "react";
import type { WeddingProject } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ProjectSettingsFormProps {
    project: WeddingProject;
    onSave: (project: WeddingProject) => void;
}

export default function ProjectSettingsForm({ project, onSave }: ProjectSettingsFormProps) {
    const [formData, setFormData] = useState<WeddingProject>(project);

    useEffect(() => {
        setFormData(project);
    }, [project]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };
    
    const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value ? parseInt(e.target.value, 10) : undefined;
        setFormData({ ...formData, budget: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Wedding Project Details</CardTitle>
                <CardDescription>Update the core details of this wedding event.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="coupleNames">Couple's Names</Label>
                        <Input id="coupleNames" value={formData.coupleNames} onChange={handleChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="weddingDate">Wedding Date</Label>
                        <Input id="weddingDate" value={formData.weddingDate} onChange={handleChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" value={formData.city} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="budget">Total Budget (INR)</Label>
                        <Input id="budget" type="number" placeholder="e.g., 5000000" value={formData.budget || ''} onChange={handleBudgetChange} />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit">Save Project Changes</Button>
                </CardFooter>
            </form>
        </Card>
    );
}
