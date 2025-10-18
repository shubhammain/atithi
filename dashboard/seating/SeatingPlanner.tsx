
"use client";

import { useState, useMemo, DragEvent, useRef, useEffect, TouchEvent, MouseEvent as ReactMouseEvent } from "react";
import {
  initialGuests,
  initialSeatingChart,
  weddingEvents,
} from "@/lib/data";
import type { SeatingTable, Seat, Guest, SeatingChart } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Armchair, Sofa, Users, Plus, Minus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const mainEventIds = ['lunch1', 'sangeet', 'lunch2', 'dinner', 'afterparty'];
const selectableEvents = weddingEvents.filter(e => mainEventIds.includes(e.id));

type Point = { x: number; y: number };

export default function SeatingPlanner() {
  const [selectedEvent, setSelectedEvent] = useState(selectableEvents[0].id);
  const [seatingChart, setSeatingChart] = useState<SeatingChart>(initialSeatingChart);
  const [allGuests] = useState<Guest[]>(initialGuests);

  // Guest Drag State
  const [draggedGuestId, setDraggedGuestId] = useState<string | null>(null);
  const [draggedGuestFrom, setDraggedGuestFrom] = useState<{tableId: string, seatId: string} | null>(null);
  
  // Table Name Edit State
  const [editingTable, setEditingTable] = useState<{id: string, name: string} | null>(null);
  const editInputRef = useRef<HTMLInputElement>(null);

  // Unified Table Drag State for Mouse and Touch
  const [draggedTableId, setDraggedTableId] = useState<string | null>(null);
  const [dropZone, setDropZone] = useState<{ row: number; col: number } | null>(null);
  const [isDraggingTable, setIsDraggingTable] = useState(false);
  const [dragOffset, setDragOffset] = useState<Point>({ x: 0, y: 0 });
  const [ghostPosition, setGhostPosition] = useState<Point | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);


  const assignedGuestIds = useMemo(() => {
    const ids = new Set<string>();
    seatingChart.tables.forEach((table) => {
      table.seats.forEach((seat) => {
        if (seat.guestId) {
          ids.add(seat.guestId);
        }
      });
    });
    return ids;
  }, [seatingChart]);

  const unassignedGuests = useMemo(() => {
    return allGuests.filter(
      (guest) =>
        !assignedGuestIds.has(guest.id) &&
        guest.assignedEvents.includes(selectedEvent)
    );
  }, [allGuests, assignedGuestIds, selectedEvent]);
  
  const getGuestById = (id: string) => allGuests.find(g => g.id === id);


  // --- Guest Drag and Drop Handlers ---
  const handleGuestDragStart = (e: DragEvent<HTMLDivElement>, guestId: string, from?: {tableId: string, seatId: string}) => {
    setDraggedGuestId(guestId);
    setDraggedGuestFrom(from || null);
    e.dataTransfer.setData("text/plain", guestId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDropOnSeat = (e: DragEvent<HTMLDivElement>, tableId: string, seatId: string) => {
    e.preventDefault();
    if (!draggedGuestId) return;

    setSeatingChart(currentChart => {
      const newChart = JSON.parse(JSON.stringify(currentChart));
      const targetTable = newChart.tables.find((t: SeatingTable) => t.id === tableId);
      const targetSeat = targetTable?.seats.find((s: Seat) => s.id === seatId);

      // If target seat is already occupied by another guest, do nothing.
      if (targetSeat && targetSeat.guestId) return currentChart;
      
      if (targetSeat) {
        // If guest was dragged from another seat, clear that seat
        if (draggedGuestFrom) {
            const sourceTable = newChart.tables.find((t: SeatingTable) => t.id === draggedGuestFrom.tableId);
            const sourceSeat = sourceTable?.seats.find((s: Seat) => s.id === draggedGuestFrom.seatId);
            if (sourceSeat) sourceSeat.guestId = null;
        }
        targetSeat.guestId = draggedGuestId;
      }
      return newChart;
    });

    handleGuestDragEnd();
  };

  const handleDropOnUnassigned = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!draggedGuestId || !draggedGuestFrom) return;
    
     setSeatingChart(currentChart => {
      const newChart = JSON.parse(JSON.stringify(currentChart));
       const sourceTable = newChart.tables.find((t: SeatingTable) => t.id === draggedGuestFrom.tableId);
       const sourceSeat = sourceTable?.seats.find((s: Seat) => s.id === draggedGuestFrom.seatId);
       if (sourceSeat) sourceSeat.guestId = null;
       return newChart;
    });
    handleGuestDragEnd();
  }
  
  const handleGuestDragEnd = () => {
    setDraggedGuestId(null);
    setDraggedGuestFrom(null);
  };


  // --- Table Drag and Drop Handlers (Mouse & Touch) ---
  const handleTableDragStart = (e: DragEvent<HTMLDivElement> | TouchEvent<HTMLDivElement>, tableId: string) => {
    // Prevent guest drag from firing on table drag
    if (e.target !== e.currentTarget) {
        e.stopPropagation();
        return;
    }
    
    setDraggedTableId(tableId);
    setIsDraggingTable(true);
    
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as DragEvent).clientX;
      clientY = (e as DragEvent).clientY;
      if ('dataTransfer' in e) {
        e.dataTransfer.effectAllowed = "move";
        // Use a transparent image as a drag preview for mouse events
        const img = new Image();
        img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
        e.dataTransfer.setDragImage(img, 0, 0);
      }
    }
    
    const offsetX = clientX - rect.left;
    const offsetY = clientY - rect.top;

    setDragOffset({ x: offsetX, y: offsetY });
    setGhostPosition({ x: clientX - offsetX, y: clientY - offsetY });
  };
  
  const handleTableDragMove = (e: ReactMouseEvent | globalThis.TouchEvent) => {
    if (!isDraggingTable || !gridRef.current) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as ReactMouseEvent).clientX;
      clientY = (e as ReactMouseEvent).clientY;
    }

    if(clientX === undefined || clientY === undefined) return;


    setGhostPosition({ x: clientX - dragOffset.x, y: clientY - dragOffset.y });

    const gridRect = gridRef.current.getBoundingClientRect();
    const relativeX = clientX - gridRect.left;
    const relativeY = clientY - gridRect.top;
    
    const colWidth = gridRect.width / seatingChart.grid.cols;
    const rowHeight = gridRect.height / seatingChart.grid.rows;

    const col = Math.floor(relativeX / colWidth) + 1;
    const row = Math.floor(relativeY / rowHeight) + 1;

    if (col >= 1 && col <= seatingChart.grid.cols && row >= 1 && row <= seatingChart.grid.rows) {
      if (!dropZone || dropZone.row !== row || dropZone.col !== col) {
        setDropZone({ row, col });
      }
    } else {
      setDropZone(null);
    }
  };
  
  const handleTableDragEnd = () => {
    if (isDraggingTable && draggedTableId && dropZone) {
      setSeatingChart(prev => {
        const tableToMove = prev.tables.find(t => t.id === draggedTableId);
        if (!tableToMove) return prev;
        
        const colSpan = getColSpan(tableToMove);
        const newCol = Math.max(1, Math.min(dropZone.col, prev.grid.cols - colSpan + 1));

        const newTables = prev.tables.map(table =>
          table.id === draggedTableId ? { ...table, gridPosition: { row: dropZone.row, col: newCol } } : table
        );
        return { ...prev, tables: newTables };
      });
    }
    
    setIsDraggingTable(false);
    setDraggedTableId(null);
    setDropZone(null);
    setGhostPosition(null);
  };

  useEffect(() => {
    if (isDraggingTable) {
      const handleMouseMove = (e: globalThis.MouseEvent) => handleTableDragMove(e as unknown as ReactMouseEvent);
      const handleTouchMove = (e: globalThis.TouchEvent) => {
          if (e.cancelable) e.preventDefault();
          handleTableDragMove(e);
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('mouseup', handleTableDragEnd);
      window.addEventListener('touchend', handleTableDragEnd);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('mouseup', handleTableDragEnd);
        window.removeEventListener('touchend', handleTableDragEnd);
      };
    }
  }, [isDraggingTable, dragOffset, dropZone]);


  // --- Generic Drag Handlers ---
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if(isDraggingTable) {
        handleTableDragMove(e as unknown as ReactMouseEvent);
    }
  };


  // --- Table/Seat Management ---
  const getColSpan = (table: SeatingTable) => {
      // Dynamic colSpan based on number of seats
      const baseSeats = table.seatType === 'sofa' ? 2 : 1;
      return table.seats.length * baseSeats;
  };

  const addTable = (seatType: 'chair' | 'sofa', seatCount: number, name: string) => {
    const newTable: SeatingTable = {
        id: `table-${Date.now()}`,
        name: `${name} ${seatingChart.tables.filter(t => t.name.startsWith(name)).length + 1}`,
        seats: Array.from({ length: seatCount }, (_, i) => ({ id: `s-${Date.now()}-${i}`, guestId: null })),
        seatType,
        gridPosition: { row: 1, col: 1 },
    };
    setSeatingChart(prev => ({ ...prev, tables: [...prev.tables, newTable] }));
  };

  const removeTable = (tableId: string) => {
    setSeatingChart(prev => ({
        ...prev,
        tables: prev.tables.filter(table => table.id !== tableId),
    }));
  };

  const addSeat = (tableId: string) => {
      setSeatingChart(prev => ({
          ...prev,
          tables: prev.tables.map(table => {
              if (table.id === tableId) {
                  return { ...table, seats: [...table.seats, { id: `s-${Date.now()}`, guestId: null }] };
              }
              return table;
          })
      }));
  };

  const removeSeat = (tableId: string, seatId: string) => {
    setSeatingChart(prev => ({
        ...prev,
        tables: prev.tables.map(table => {
            if (table.id === tableId) {
                if (table.seats.length > 1) {
                    return { ...table, seats: table.seats.filter(s => s.id !== seatId) };
                }
            }
            return table;
        })
    }));
  };

  const handleTableNameChange = (tableId: string, newName: string) => {
    setSeatingChart(prev => ({
        ...prev,
        tables: prev.tables.map(table => 
            table.id === tableId ? { ...table, name: newName } : table
        )
    }));
  };
  
  useEffect(() => {
    if (editingTable && editInputRef.current) {
        editInputRef.current.focus();
    }
  }, [editingTable]);

  const handleEditNameBlur = () => {
    if (editingTable) {
        handleTableNameChange(editingTable.id, editingTable.name);
        setEditingTable(null);
    }
  };

  const handleEditNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        handleEditNameBlur();
    }
  };


  const renderGridCells = () => {
    const cells = [];
    for (let row = 1; row <= seatingChart.grid.rows; row++) {
      for (let col = 1; col <= seatingChart.grid.cols; col++) {
        const isDropHighlight = dropZone?.row === row && dropZone?.col === col && isDraggingTable;
        cells.push(
          <div
            key={`${row}-${col}`}
            className={cn(
                "border border-dashed border-gray-200 rounded-md",
                isDropHighlight && "bg-green-100 border-green-500"
            )}
            style={{gridRow: row, gridColumn: col}}
            onDragOver={handleDragOver}
          ></div>
        );
      }
    }
    return cells;
  };
  
  const GhostTable = () => {
      if (!ghostPosition || !draggedTableId) return null;
      const table = seatingChart.tables.find(t => t.id === draggedTableId);
      if (!table) return null;
      
      const colSpan = getColSpan(table);
      const gridRect = gridRef.current?.getBoundingClientRect();
      if (!gridRect) return null;

      const cellWidth = gridRect.width / seatingChart.grid.cols;
      const cellHeight = gridRect.height / seatingChart.grid.rows;

      return (
          <div
              className="fixed p-2 rounded-lg bg-card/70 backdrop-blur-sm shadow-2xl border flex flex-col items-center z-50 pointer-events-none"
              style={{
                  left: ghostPosition.x,
                  top: ghostPosition.y,
                  width: cellWidth * colSpan,
                  height: cellHeight,
              }}
          >
            <h4 className="font-bold text-center mb-1 text-xs">{table.name}</h4>
            <div className={cn("flex justify-center w-full h-full gap-2", table.seatType === 'sofa' ? 'gap-2' : 'gap-1')}>
                {table.seats.map(seat => {
                    const SeatIcon = table.seatType === 'sofa' ? Sofa : Armchair;
                    return (
                        <div key={seat.id} className="border rounded-md flex-grow flex items-center justify-center bg-muted/30">
                             <SeatIcon className="h-4/6 w-4/6 text-muted-foreground/50" />
                        </div>
                    )
                })}
            </div>
          </div>
      )
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle>Event Guests</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Select Event</label>
              <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger><SelectValue placeholder="Select an event" /></SelectTrigger>
                <SelectContent>
                  {selectableEvents.map((event) => (
                    <SelectItem key={event.id} value={event.id}>{event.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             <Card onDrop={handleDropOnUnassigned} onDragOver={handleDragOver} className="bg-muted/50">
                <CardHeader className="p-4"><CardTitle className="text-base">Unassigned Guests ({unassignedGuests.length})</CardTitle></CardHeader>
                <CardContent className="p-2">
                    <ScrollArea className="h-96">
                      <div className="space-y-2 p-2">
                        {unassignedGuests.map((guest) => (
                           <div key={guest.id} draggable onDragStart={(e) => handleGuestDragStart(e, guest.id)} onDragEnd={handleGuestDragEnd} className="p-2 border rounded-md bg-card cursor-grab active:cursor-grabbing flex items-center gap-3">
                             <Avatar className="h-8 w-8 border"><AvatarFallback>{guest.leadGuestName.charAt(0)}</AvatarFallback></Avatar>
                            <div className="flex-1">
                                <p className="text-sm font-medium">{guest.leadGuestName}</p>
                                {guest.accompanyingGuests.length > 0 && <p className="text-xs text-muted-foreground">+{guest.accompanyingGuests.length} guests</p>}
                            </div>
                            <Users className="h-4 w-4 text-muted-foreground" />
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <div className="mb-4 p-2 border rounded-lg bg-card flex items-center justify-between flex-wrap gap-4">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button>
                        <span><Plus className="mr-2"/> Add Table</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => addTable('chair', 4, 'Round Table')}>Round Table (4 seats)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => addTable('chair', 6, 'Rectangle Table')}>Rectangle Table (6 seats)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => addTable('sofa', 3, 'Sofa Lounge')}>Sofa Lounge (3 seats)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => addTable('chair', 1, 'Single Chair')}>Single Chair</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Label htmlFor="grid-cols" className="text-sm font-medium">Width:</Label>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setSeatingChart(p => ({...p, grid: {...p.grid, cols: Math.max(3, p.grid.cols - 1)}}))}><Minus/></Button>
                    <Input id="grid-cols" className="w-14 h-8 text-center" value={seatingChart.grid.cols} readOnly />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setSeatingChart(p => ({...p, grid: {...p.grid, cols: p.grid.cols + 1}}))}><Plus/></Button>
                </div>
                 <div className="flex items-center gap-2">
                    <Label htmlFor="grid-rows" className="text-sm font-medium">Height:</Label>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setSeatingChart(p => ({...p, grid: {...p.grid, rows: Math.max(3, p.grid.rows - 1)}}))}><Minus/></Button>
                    <Input id="grid-rows" className="w-14 h-8 text-center" value={seatingChart.grid.rows} readOnly />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setSeatingChart(p => ({...p, grid: {...p.grid, rows: p.grid.rows + 1}}))}><Plus/></Button>
                </div>
            </div>
        </div>
        <ScrollArea className="w-full h-[80vh] whitespace-nowrap rounded-lg border bg-secondary/20 p-4"
          style={{
            backgroundImage: 'linear-gradient(rgba(128,128,128,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div 
            ref={gridRef} 
            className="relative grid gap-1" 
            style={{gridTemplateColumns: `repeat(${seatingChart.grid.cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${seatingChart.grid.rows}, minmax(0, 1fr))`}}
            onDragOver={handleDragOver}
          >
             {renderGridCells()}
             {seatingChart.tables.map((table) => {
              const colSpan = getColSpan(table);
              return (
              <div 
                key={table.id}
                draggable
                onDragStart={(e) => handleTableDragStart(e, table.id)}
                onTouchStart={(e) => handleTableDragStart(e, table.id)}
                className={cn(
                    "p-2 rounded-lg bg-card shadow-lg border relative group flex flex-col items-center z-10 touch-none cursor-grab active:cursor-grabbing",
                    isDraggingTable && draggedTableId === table.id && "opacity-30"
                )}
                style={{
                    gridRow: table.gridPosition.row,
                    gridColumn: `${table.gridPosition.col} / span ${colSpan}`,
                }}>
                  {editingTable?.id === table.id ? (
                      <Input
                          ref={editInputRef}
                          value={editingTable.name}
                          onChange={(e) => setEditingTable({ ...editingTable, name: e.target.value })}
                          onBlur={handleEditNameBlur}
                          onKeyDown={handleEditNameKeyDown}
                          className="font-bold text-center mb-1 text-xs h-6"
                      />
                  ) : (
                      <h4 
                          className="font-bold text-center mb-1 text-xs cursor-text"
                          onClick={() => setEditingTable({id: table.id, name: table.name})}
                      >
                          {table.name}
                      </h4>
                  )}
                  <div className={cn("flex justify-center w-full h-full gap-2", table.seatType === 'sofa' ? 'gap-2' : 'gap-1')}>
                      {table.seats.map(seat => {
                          const guest = seat.guestId ? getGuestById(seat.guestId) : null;
                          const SeatIcon = table.seatType === 'sofa' ? Sofa : Armchair;
                          return (
                              <div
                                  key={seat.id}
                                  onDrop={(e) => handleDropOnSeat(e, table.id, seat.id)}
                                  onDragOver={handleDragOver}
                                  className={cn("border rounded-md flex flex-col flex-grow items-center justify-center p-0.5 text-center transition-colors relative group/seat text-[9px]",
                                      !guest && "bg-muted/30 border-dashed hover:bg-muted hover:border-solid",
                                      draggedGuestId && !guest && "bg-green-100 border-green-500",
                                  )}
                              >
                                  {guest ? (
                                      <div draggable onDragStart={(e) => handleGuestDragStart(e, guest.id, {tableId: table.id, seatId: seat.id})} onDragEnd={handleGuestDragEnd} className="font-medium cursor-grab active:cursor-grabbing w-full h-full flex flex-col items-center justify-center bg-card rounded-md">
                                          <Avatar className="h-5 w-5 border mb-0.5"><AvatarFallback className="text-[9px]">{guest.leadGuestName.charAt(0)}</AvatarFallback></Avatar>
                                          <p className="truncate w-full leading-tight">{guest.leadGuestName.split(' ')[0]}</p>
                                          {guest.accompanyingGuests.length > 0 && <Badge variant="secondary" className="mt-0.5 scale-75 p-0.5 leading-none">+{guest.accompanyingGuests.length}</Badge>}
                                      </div>
                                  ) : (
                                      <SeatIcon className="h-4/6 w-4/6 text-muted-foreground/50" />
                                  )}
                                  <Button variant="destructive" size="icon" className="absolute -top-1.5 -right-1.5 h-4 w-4 opacity-0 group-hover/seat:opacity-100 z-20" onClick={() => removeSeat(table.id, seat.id)}><Trash2 className="h-2.5 w-2.5"/></Button>
                              </div>
                          )
                      })}
                  </div>
                  <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 flex gap-0.5 z-20">
                    <Button variant="outline" size="icon" className="h-5 w-5" onClick={() => addSeat(table.id)}><Plus className="h-3 w-3"/></Button>
                    <Button variant="destructive" size="icon" className="h-5 w-5" onClick={() => removeTable(table.id)}><Trash2 className="h-3 w-3"/></Button>
                  </div>
              </div>
              )
            })}
          </div>
          <GhostTable />
        </ScrollArea>
      </div>
    </div>
  );
}

    

    