
"use client";

import { useState, useMemo, useEffect } from 'react';
import type { PlannerTask } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import PlannerTaskItem from './PlannerTaskItem';

interface UpcomingTasksProps {
  tasks: PlannerTask[];
}

export default function UpcomingTasks({ tasks: initialTasks }: UpcomingTasksProps) {
  const [tasks, setTasks] = useState<PlannerTask[]>(initialTasks);

   useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  const handleTaskUpdate = (updatedTask: PlannerTask) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  };
  
  const handleTaskDelete = (taskId: string) => {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }

  const handleAddTask = () => {
    const newTask: PlannerTask = {
        id: `task-${Date.now()}`,
        text: '',
        isCompleted: false,
        isNew: true, // Flag to auto-focus
        department: 'Admin', // Default department, can be changed
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (a.isCompleted === b.isCompleted) {
        return 0;
      }
      return a.isCompleted ? 1 : -1;
    });
  }, [tasks]);

  return (
    <Card className="col-span-full">
      <CardHeader className='flex-row items-center justify-between'>
        <div className='space-y-1.5'>
            <CardTitle>Planner Checklist</CardTitle>
        </div>
        <Button variant="outline" size="sm" onClick={handleAddTask}><Plus className="mr-2 h-4 w-4"/>Add Task</Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="space-y-2 pr-6">
            {sortedTasks.map(task => (
              <PlannerTaskItem 
                key={task.id} 
                task={task} 
                onUpdate={handleTaskUpdate}
                onDelete={handleTaskDelete}
               />
            ))}
             {tasks.length === 0 && (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                    <p>No tasks found for your department.</p>
                </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
