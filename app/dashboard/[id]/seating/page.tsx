
import SeatingPlanner from "@/components/dashboard/seating/SeatingPlanner";

export default function SeatingPage() {
    return (
        <div>
            <div className="mb-8">
                <h2 className="text-2xl font-bold font-headline">Seating Chart Planner</h2>
                <p className="text-muted-foreground">
                    Drag and drop guests to arrange seating for your events.
                </p>
            </div>
            <SeatingPlanner />
        </div>
    );
}
