
"use client";

import { useState, useRef, useEffect } from 'react';
import type { PlannerTask } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlannerTaskItemProps {
    task: PlannerTask;
    onUpdate: (task: PlannerTask) => void;
    onDelete: (taskId: string) => void;
}

export default function PlannerTaskItem({ task, onUpdate, onDelete }: PlannerTaskItemProps) {
    const [isEditing, setIsEditing] = useState(task.isNew || false);
    const [text, setText] = useState(task.text);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleBlur = () => {
        setIsEditing(false);
        onUpdate({ ...task, text, isNew: false });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleBlur();
        }
    };
    
    const handleToggleCompletion = () => {
        onUpdate({ ...task, isCompleted: !task.isCompleted });
    };


    return (
        <div className="flex items-center space-x-3 group">
            <Checkbox
              id={`task-${task.id}`}
              checked={task.isCompleted}
              onCheckedChange={handleToggleCompletion}
            />
            {isEditing ? (
                <Input
                    ref={inputRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    className="flex-1 h-8"
                />
            ) : (
                <span
                    onClick={() => setIsEditing(true)}
                    className={cn(
                        "flex-1 cursor-pointer py-1",
                        task.isCompleted && "text-muted-foreground line-through",
                        !text && "text-muted-foreground italic"
                    )}
                >
                    {text || 'New Task...'}
                </span>
            )}
             <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 opacity-0 group-hover:opacity-100"
                onClick={() => onDelete(task.id)}
            >
                <Trash2 className="h-4 w-4 text-destructive" />
                <span className="sr-only">Delete Task</span>
            </Button>
        </div>
    );
}
