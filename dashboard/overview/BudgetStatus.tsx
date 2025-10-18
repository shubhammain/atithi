
"use client";

import { IndianRupee, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { PlannerDepartment } from '@/lib/types';

interface BudgetStatusProps {
    data: {
        total: number;
        spent: number;
    },
    projectId: string;
    department: PlannerDepartment | null;
}

export default function BudgetStatus({ data, projectId, department }: BudgetStatusProps) {
    const remaining = data.total - data.spent;
    const spentPercentage = data.total > 0 ? (data.spent / data.total) * 100 : 0;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    }
    
    const canManageExpenses = department === 'Admin' || department === 'Vendors & Budget';

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Budget Status</CardTitle>
                <CardDescription>
                    {department === 'Admin' ? 'Total budget vs. amount spent.' : `Expenses for ${department} department.`}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow">
                <div>
                    <div className='flex justify-between items-baseline mb-1'>
                        <span className="text-2xl font-bold">{formatCurrency(data.spent)}</span>
                        {department === 'Admin' && <span className="text-sm text-muted-foreground"> of {formatCurrency(data.total)}</span>}
                    </div>
                     <Progress value={spentPercentage} />
                </div>
                {department === 'Admin' && (
                    <div className='flex items-center text-muted-foreground'>
                        <IndianRupee className='h-4 w-4 mr-2 text-green-500'/>
                        <span className='font-bold text-green-600'>{formatCurrency(remaining)}</span>
                        <span className='ml-1'>remaining</span>
                    </div>
                )}
            </CardContent>
            {canManageExpenses && (
                <CardFooter>
                    <Button asChild variant="secondary" className="w-full">
                        <Link href={`/dashboard/${projectId}/vendors`}>
                            Manage Expenses <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </CardFooter>
            )}
        </Card>
    );
}
