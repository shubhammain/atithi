
import type { WeddingEvent, RoomAssignment, TransportDetail, WeddingProject, Guest, PlannerTask, Vendor, SeatingChart, Announcement, PlannerUser } from './types';
import { PlaceHolderImages } from './placeholder-images';

const venueName = "The Greenland Adventure Village and Resort, Ramtek";
const venueLink = "https://maps.app.goo.gl/rYhZpw2y9z4q8A4C6";

export const weddingEvents: WeddingEvent[] = [
  {
    id: 'welcome',
    name: 'Bride Family Arrival and Welcome',
    date: 'November 29, 2025',
    time: '9:00 AM',
    venue: venueName,
    venueLink: venueLink,
    description: 'The bride\'s family arrives and the celebrations begin with a warm welcome.',
    dressCode: 'Casual & Comfortable',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'breakfast1',
    name: 'Breakfast',
    date: 'November 29, 2025',
    time: '9:00 AM - 10:00 AM',
    venue: venueName,
    venueLink: venueLink,
    description: 'Start the day with a delicious breakfast spread.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Poha', description: 'Flattened rice with onions, potatoes, and spices.', tags: ['veg'] },
        { name: 'Idli Sambar', description: 'Steamed rice cakes with lentil-based vegetable stew.', tags: ['veg'] },
        { name: 'Tea & Coffee', description: 'Assorted teas and freshly brewed coffee.', tags: ['veg', 'contains-dairy'] }
    ],
  },
  {
    id: 'foam-party',
    name: 'Foam Party & Fun Games',
    date: 'November 29, 2025',
    time: '12:00 PM - 2:00 PM',
    venue: `${venueName} - Poolside`,
    venueLink: venueLink,
    description: 'Get ready for some fun in the sun with a foam party and exciting games!',
    dressCode: 'Swimwear / Poolside Casual',
    dressCodeInspiration: [],
    menu: [
      { name: 'Fruit Platters', description: 'Assortment of fresh seasonal fruits.', tags: ['veg'] },
      { name: 'Mini Pizzas', description: 'Small bites of cheesy goodness.', tags: ['veg', 'contains-dairy'] },
      { name: 'Cocktails & Mocktails', description: 'Refreshing drinks to beat the heat.', tags: [] },
    ],
  },
  {
    id: 'lunch1',
    name: 'Lunch',
    date: 'November 29, 2025',
    time: '1:00 PM - 3:00 PM',
    venue: venueName,
    venueLink: venueLink,
    description: 'Refuel with a hearty lunch.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Paneer Butter Masala', description: 'Cottage cheese in a creamy tomato gravy.', tags: ['veg', 'contains-dairy'] },
        { name: 'Dal Makhani', description: 'Black lentils and kidney beans in a rich, buttery sauce.', tags: ['veg', 'contains-dairy'] },
        { name: 'Chicken Biryani', description: 'Aromatic rice dish with spiced chicken.', tags: ['non-veg'] }
    ],
  },
  {
    id: 'hi-tea',
    name: 'Hi-Tea',
    date: 'November 29, 2025',
    time: '5:00 PM - 5:30 PM',
    venue: venueName,
    venueLink: venueLink,
    description: 'A quick break with tea, coffee, and snacks.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Samosas', description: 'Fried pastry with a savory filling of spiced potatoes.', tags: ['veg'] },
        { name: 'Assorted Cookies', description: 'A selection of freshly baked cookies.', tags: ['veg', 'contains-dairy'] }
    ],
  },
  {
    id: 'sangeet',
    name: 'Sangeet and Engagement',
    date: 'November 29, 2025',
    time: '7:00 PM onwards',
    venue: venueName,
    venueLink: venueLink,
    description: 'An evening of music, dance, and celebration as we get engaged.',
    dressCode: 'Bright & Festive - Lehengas, Shararas, Kurtas.',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'haldi',
    name: 'Haldi',
    date: 'November 29, 2025',
    time: '11:30 PM - 1:30 AM',
    venue: venueName,
    venueLink: venueLink,
    description: 'A traditional ceremony where turmeric paste is applied to the bride and groom.',
    dressCode: 'Yellow Attire',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'breakfast2',
    name: 'Breakfast',
    date: 'November 30, 2025',
    time: '8:00 AM - 9:30 AM',
    venue: venueName,
    venueLink: venueLink,
    description: 'Good morning! Join us for breakfast before the main event.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Parathas', description: 'Indian flatbread with various fillings.', tags: ['veg', 'contains-dairy'] },
        { name: 'Omelettes', description: 'Made to order with your choice of fillings.', tags: ['non-veg'] }
    ],
  },
  {
    id: 'baraat',
    name: 'Baraat',
    date: 'November 30, 2025',
    time: '10:00 AM - 11:30 AM',
    venue: `Procession to ${venueName}`,
    venueLink: venueLink,
    description: 'The groom\'s procession with music and dancing.',
    dressCode: 'Traditional Indian Attire',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'varmala',
    name: 'Varmala',
    date: 'November 30, 2025',
    time: '12:00 PM',
    venue: venueName,
    venueLink: venueLink,
    description: 'The exchanging of garlands between the bride and groom.',
    dressCode: 'Traditional Indian Attire',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'lunch2',
    name: 'Lunch',
    date: 'November 30, 2025',
    time: '1:00 PM - 4:00 PM',
    venue: venueName,
    venueLink: venueLink,
    description: 'A grand feast to celebrate our union.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Assorted Indian Breads', description: 'Naan, Roti, and Parathas.', tags: ['veg', 'contains-dairy'] },
        { name: 'Mixed Vegetable Curry', description: 'Seasonal vegetables in a flavorful gravy.', tags: ['veg'] },
        { name: 'Mutton Rogan Josh', description: 'A classic aromatic lamb dish.', tags: ['non-veg'] }
    ],
  },
  {
    id: 'saptapadi',
    name: 'Saptapadi',
    date: 'November 30, 2025',
    time: '4:30 PM - 6:00 PM',
    venue: venueName,
    venueLink: venueLink,
    description: 'The seven sacred vows of marriage.',
    dressCode: 'Traditional Indian Attire',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'dinner',
    name: 'Dinner',
    date: 'November 30, 2025',
    time: '7:30 PM - 9:00 PM',
    venue: venueName,
    venueLink: venueLink,
    description: 'Join us for a delicious dinner.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Dal Tadka', description: 'Yellow lentils tempered with spices.', tags: ['veg'] },
        { name: 'Butter Chicken', description: 'Classic chicken in a creamy tomato sauce.', tags: ['non-veg', 'contains-dairy'] }
    ],
  },
  {
    id: 'afterparty',
    name: 'Afterparty',
    date: 'November 30, 2025',
    time: '9:00 PM onwards',
    venue: venueName,
    venueLink: venueLink,
    description: 'Let\'s dance the night away!',
    dressCode: 'Party Wear',
    dressCodeInspiration: [],
    menu: [],
  },
  {
    id: 'breakfast3',
    name: 'Breakfast',
    date: 'December 1, 2025',
    time: '8:00 AM - 9:00 AM',
    venue: venueName,
    venueLink: venueLink,
    description: 'Enjoy a final breakfast with us before you depart.',
    dressCode: '',
    dressCodeInspiration: [],
    menu: [
        { name: 'Scrambled Eggs', description: 'Fluffy scrambled eggs.', tags: ['non-veg', 'contains-dairy'] },
        { name: 'Toast and Jam', description: 'Classic breakfast toast with butter and jam.', tags: ['veg', 'contains-dairy'] }
    ],
  },
  {
    id: 'checkout',
    name: 'Checkout and Depart',
    date: 'December 1, 2025',
    time: '10:00 AM',
    venue: venueName,
    venueLink: venueLink,
    description: 'Thank you for being a part of our special celebration. Time to say our goodbyes!',
    dressCode: 'Travel Wear',
    dressCodeInspiration: [],
    menu: [],
  },
];

export let initialGuests: Guest[] = [
    {
        id: 'guest-1',
        leadGuestSuffix: 'Mr.',
        leadGuestName: 'Amit Sharma',
        accompanyingGuests: ['Sunita Sharma'],
        assignedEvents: ['welcome', 'breakfast1', 'sangeet', 'haldi', 'baraat', 'varmala', 'lunch2', 'saptapadi', 'dinner', 'afterparty', 'breakfast3', 'checkout'],
        uniqueCode: 'SHUB-AHSK',
        side: 'Groom',
        group: 'Immediate Family',
        rsvpStatus: 'Confirmed',
    },
    {
        id: 'guest-2',
        leadGuestSuffix: 'Ms.',
        leadGuestName: 'Priya Singh',
        accompanyingGuests: [],
        assignedEvents: ['sangeet', 'haldi', 'varmala', 'lunch2', 'saptapadi', 'dinner', 'afterparty'],
        uniqueCode: 'SHUB-PRIS',
        side: 'Bride',
        group: 'Friend',
        rsvpStatus: 'Confirmed',
    },
    {
        id: 'guest-3',
        leadGuestSuffix: 'Mr.',
        leadGuestName: 'Rohan Gupta',
        accompanyingGuests: ['Meena Gupta', 'Anil Gupta', 'Sonia Gupta'],
        assignedEvents: ['welcome', 'breakfast1', 'foam-party', 'lunch1', 'hi-tea', 'sangeet', 'haldi', 'breakfast2', 'baraat', 'varmala', 'lunch2', 'saptapadi', 'dinner', 'afterparty', 'breakfast3-a', 'breakfast3-b', 'checkout'],
        uniqueCode: 'SHUB-ROGUP',
        side: 'Groom',
        group: 'Extended Family',
        rsvpStatus: 'Pending',
    },
     {
        id: 'guest-4',
        leadGuestSuffix: 'Smt.',
        leadGuestName: 'Lata Devi',
        accompanyingGuests: [],
        assignedEvents: [],
        uniqueCode: 'SHUB-LADE',
        side: 'Bride',
        group: 'Immediate Family',
        rsvpStatus: 'Declined',
    },
];


export const initialRoomAssignments: RoomAssignment[] = [
    {
      id: 'room-1',
      guestId: 'guest-1',
      hotel: 'The Greenland Adventure Village and Resort, Ramtek',
      roomNumber: '201',
      checkIn: 'November 28, 2025',
      checkOut: 'December 1, 2025',
    },
    {
      id: 'room-2',
      guestId: 'guest-3',
      hotel: 'The Greenland Adventure Village and Resort, Ramtek',
      roomNumber: '202 & 203',
      checkIn: 'November 28, 2025',
      checkOut: 'December 1, 2025',
    },
    {
      id: 'room-3',
      guestId: 'guest-2',
      hotel: 'The Greenland Adventure Village and Resort, Ramtek',
      roomNumber: '305',
      checkIn: 'November 29, 2025',
      checkOut: 'December 1, 2025',
    },
];

export const initialTransportDetails: TransportDetail[] = [
    {
        id: 'airport-pickup',
        vehicleType: 'Luxury Coach',
        pickupLocation: 'Dr. Babasaheb Ambedkar International Airport (NAG)',
        dropoffLocation: 'The Greenland Adventure Village and Resort, Ramtek',
        schedule: [
            { time: '2:00 PM, Nov 28', note: 'For international & early domestic arrivals' },
            { time: '5:00 PM, Nov 28', note: 'For domestic arrivals' },
            { time: '10:00 AM, Nov 29', note: 'Final airport pickup' },
        ],
        estimatedDuration: 'Approx. 1 hour 30 minutes',
        contact: { name: 'Mr. Singh (Transport Coordinator)', phone: '+91 98765 43210' },
        totalSeats: 30,
        seatsAvailable: 12,
        pendingRequests: 3,
    },
    {
        id: 'station-pickup',
        vehicleType: 'Shuttle Buses',
        pickupLocation: 'Nagpur Junction Railway Station (NGP)',
        dropoffLocation: 'The Greenland Adventure Village and Resort, Ramtek',
        schedule: [
            { time: '6:00 PM, Nov 29', note: 'Main pickup for train arrivals' },
            { time: '9:00 AM, Nov 30', note: 'Morning pickup' },
        ],
        estimatedDuration: 'Approx. 1 hour 45 minutes',
        contact: { name: 'Hotel Concierge', phone: '+91 12345 67890' },
        totalSeats: 50,
        seatsAvailable: 25,
        pendingRequests: 5,
    },
     {
        id: 'return-drop',
        vehicleType: 'Shuttle Buses & Coaches',
        pickupLocation: 'The Greenland Adventure Village and Resort, Ramtek',
        dropoffLocation: 'Airport (NAG) & Railway Station (NGP)',
        schedule: [
            { time: '11:00 AM, Dec 1', note: 'Coordinated drop-off for both locations' },
            { time: '2:00 PM, Dec 1', note: 'Final drop-off for both locations' },
        ],
        estimatedDuration: 'Approx. 1 hour 30-45 minutes',
        contact: { name: 'Mr. Singh (Transport Coordinator)', phone: '+91 98765 43210' },
        totalSeats: 50,
        seatsAvailable: 30,
        pendingRequests: 0,
    }
];

export const weddingProjects: WeddingProject[] = [
    {
        id: 'w1',
        coupleNames: 'Shreya & Shubham',
        weddingDate: 'November 30, 2025',
        guestCount: 250,
        templateName: 'Modern Minimalist',
        city: 'Nagpur',
        budget: 5000000,
    },
    {
        id: 'w2',
        coupleNames: 'Priya & Rohan',
        weddingDate: 'February 14, 2026',
        guestCount: 150,
        templateName: 'Destination Beach',
        city: 'Goa',
    },
    {
        id: 'w3',
        coupleNames: 'Aisha & Sameer',
        weddingDate: 'April 8, 2026',
        guestCount: 500,
        templateName: 'Punjabi Big Fat Wedding',
        city: 'Delhi',
    }
];


export const initialTasks: PlannerTask[] = [
  { id: 'task-1', text: 'Finalize catering menu with The Tuli Imperial', isCompleted: true, department: 'Vendors & Budget' },
  { id: 'task-2', text: 'Confirm decorator final design', isCompleted: true, department: 'Vendors & Budget' },
  { id: 'task-3', text: 'Send out digital invitations', isCompleted: true, department: 'Guest List' },
  { id: 'task-4', text: 'Book accommodation for out-of-town guests', isCompleted: false, department: 'Accommodation' },
  { id: 'task-5', text: 'Arrange transportation from airport/station', isCompleted: false, department: 'Transportation' },
  { id: 'task-6', text: 'Follow up with 25 pending RSVPs', isCompleted: false, department: 'Guest List' },
  { id: 'task-7', text: 'Final payment for photographer due next week', isCompleted: false, department: 'Vendors & Budget' },
];

export const initialVendors: Vendor[] = [
    {
        id: 'vendor-1',
        name: 'The Tuli Imperial',
        category: 'Catering',
        contact: { name: 'Mr. Khanna', phone: '9876543210' },
        totalCost: 1500000,
        amountPaid: 750000,
        status: 'Partially Paid',
        dueDate: new Date('2025-11-15'),
        reminder: true,
        department: 'Vendors & Budget',
    },
    {
        id: 'vendor-2',
        name: 'Elegance Decorators',
        category: 'Decorator',
        contact: { name: 'Sonia', phone: '9876512345' },
        totalCost: 800000,
        amountPaid: 800000,
        status: 'Paid',
        dueDate: new Date('2025-10-20'),
        reminder: false,
        department: 'Vendors & Budget',
    },
     {
        id: 'vendor-3',
        name: 'Memories by Rohan',
        category: 'Photographer',
        contact: { name: 'Rohan', phone: '9123456789' },
        totalCost: 450000,
        amountPaid: 100000,
        status: 'Pending',
        dueDate: new Date('2025-11-25'),
        reminder: true,
        department: 'Vendors & Budget',
    },
    {
        id: 'vendor-4',
        name: 'Nagpur Taxi Service',
        category: 'Transportation',
        contact: { name: 'Raj', phone: '9988776655' },
        totalCost: 500000,
        amountPaid: 200000,
        status: 'Partially Paid',
        dueDate: new Date('2025-11-28'),
        reminder: true,
        department: 'Transportation',
    },
];

export const initialSeatingChart: SeatingChart = {
    grid: { rows: 8, cols: 12 },
    tables: [
        {
            id: 'table-1',
            name: 'Bride\'s Family',
            seats: [
                { id: 's1-1', guestId: null },
                { id: 's1-2', guestId: null },
                { id: 's1-3', guestId: null },
            ],
            seatType: 'chair',
            gridPosition: { row: 1, col: 1 },
        },
        {
            id: 'table-2',
            name: 'Groom\'s Family',
            seats: [
                { id: 's2-1', guestId: null },
                { id: 's2-2', guestId: null },
                { id: 's2-3', guestId: null },
            ],
            seatType: 'chair',
            gridPosition: { row: 1, col: 4 },
        },
        {
            id: 'table-3',
            name: 'Friends Lounge',
            seats: [
                { id: 's3-1', guestId: null },
                { id: 's3-2', guestId: null },
            ],
            seatType: 'sofa',
            gridPosition: { row: 3, col: 2 },
        }
    ]
};

export const initialAnnouncements: Announcement[] = [
    {
        id: 'anno-1',
        title: 'Welcome to the Celebration!',
        message: 'We are so excited to have you join us for the wedding festivities of Shreya & Shubham. Please check the schedule page for a full itinerary. We can\'t wait to celebrate with you!',
        sentAt: 'November 25, 2025, 10:00 AM',
        sentTo: 'All Guests',
    },
    {
        id: 'anno-2',
        title: 'Sangeet Practice for Groom\'s Side',
        message: 'A friendly reminder for all members of the groom\'s family and friends: we will have a final practice for our Sangeet performance today at 4:00 PM in the small banquet hall. Be there!',
        sentAt: 'November 28, 2025, 1:00 PM',
        sentTo: 'Groom\'s Side',
    }
];


export let plannerUsers: PlannerUser[] = [
  {
    id: 'planner-1',
    name: 'Jessica (Admin)',
    email: 'jessica@vivaha.com',
    password: 'password', // In a real app, this would be hashed
    department: 'Admin',
    avatarUrl: 'https://picsum.photos/seed/planner-avatar/40/40',
  },
  {
    id: 'planner-2',
    name: 'Mike',
    email: 'mike@vivaha.com',
    password: 'password',
    department: 'Transportation',
    avatarUrl: 'https://picsum.photos/seed/planner-mike/40/40',
  },
  {
    id: 'planner-3',
    name: 'Chloe',
    email: 'chloe@vivaha.com',
    password: 'password',
    department: 'Guest List',
    avatarUrl: 'https://picsum.photos/seed/planner-chloe/40/40',
  },
];
    
