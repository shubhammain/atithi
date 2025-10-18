
import type { ImagePlaceholder } from './placeholder-images';

export type MenuItem = {
  name: string;
  description: string;
  tags: ('veg' | 'non-veg' | 'spicy' | 'contains-dairy')[];
};

export type WeddingEvent = {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  venueLink: string;
  dressCode: string;
  dressCodeInspiration: ImagePlaceholder[];
  menu: MenuItem[];
  description: string;
};

export type RoomAssignment = {
    id: string;
    guestId: string; // Link to Guest.id
    hotel: string;
    roomNumber: string;
    checkIn: string;
    checkOut: string;
};

export type TransportDetail = {
  id: string;
  vehicleType: string;
  pickupLocation: string;
  dropoffLocation: string;
  schedule: { time: string; note: string }[];
  estimatedDuration: string;
  contact: { name: string; phone: string };
  totalSeats: number;
  seatsAvailable: number;
  pendingRequests: number; // For admin dashboard
};

export type WeddingProject = {
    id: string;
    coupleNames: string;
    weddingDate: string;
    guestCount: number;
    templateName: string;
    city: string;
    budget?: number; // Optional budget
}

export const GUEST_SIDES = ['Bride', 'Groom'] as const;
export type GuestSide = typeof GUEST_SIDES[number];

export const GUEST_GROUPS = ['Immediate Family', 'Extended Family', 'Friend', 'VIP', 'Vendor'] as const;
export type GuestGroup = typeof GUEST_GROUPS[number];

export const RSVP_STATUSES = ['Confirmed', 'Pending', 'Declined'] as const;
export type RsvpStatus = typeof RSVP_STATUSES[number];


export type Guest = {
  id: string;
  leadGuestSuffix: string;
  leadGuestName: string;
  accompanyingGuests: string[];
  assignedEvents: string[]; // Array of event IDs
  uniqueCode: string;
  side: GuestSide;
  group: GuestGroup;
  rsvpStatus: RsvpStatus;
};

export type PricingTier = {
  name: string;
  price: string;
  priceSuffix: string;
  description: string;
  features: string[];
  isFeatured: boolean;
};

export const PLANNER_DEPARTMENTS = [
  'Admin',
  'Schedule',
  'Guest List',
  'Seating',
  'Communication',
  'Accommodation',
  'Transportation',
  'Vendors & Budget',
] as const;
export type PlannerDepartment = typeof PLANNER_DEPARTMENTS[number];


export type PlannerTask = {
  id: string;
  text: string;
  isCompleted: boolean;
  isNew?: boolean; // Optional flag for new tasks
  department: PlannerDepartment;
};

export type Vendor = {
  id: string;
  name: string;
  category: string;
  contact: {
    name: string;
    phone: string;
  };
  totalCost: number;
  amountPaid: number;
  status: 'Paid' | 'Partially Paid' | 'Pending';
  dueDate?: Date;
  reminder?: boolean;
  department: PlannerDepartment;
};

export type Seat = {
  id: string;
  guestId: string | null;
};

export type SeatingTable = {
  id: string;
  name: string;
  seats: Seat[];
  seatType: 'chair' | 'sofa';
  gridPosition: {
    row: number;
    col: number;
  };
};

export type SeatingChart = {
    grid: {
        rows: number;
        cols: number;
    },
    tables: SeatingTable[];
}

export type Announcement = {
  id: string;
  title: string;
  message: string;
  sentAt: string;
  sentTo: 'All Guests' | 'Bride\'s Side' | 'Groom\'s Side' | 'Specific Guests';
};

export type PlannerUser = {
  id: string;
  name: string;
  email: string;
  password?: string; // In a real app, this would be hashed
  department: PlannerDepartment;
  avatarUrl: string;
  dob?: Date;
};
    
