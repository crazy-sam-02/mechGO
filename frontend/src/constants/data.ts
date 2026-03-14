export const serviceCategories = [
  { id: '1', title: 'Engine Care', subtitle: 'Oil, filters, tune-ups', icon: 'settings' },
  { id: '2', title: 'Brake Service', subtitle: 'Pads, discs, bleeding', icon: 'disc' },
  { id: '3', title: 'Battery Rescue', subtitle: 'Jump-start & replace', icon: 'battery-charging' },
  { id: '4', title: 'Tire Help', subtitle: 'Puncture & replacement', icon: 'car-sport' },
  { id: '5', title: 'Diagnostics', subtitle: 'On-site inspection', icon: 'construct' },
];

export const featuredMechanics = [
  {
    id: 'm1',
    name: 'Arjun Mehta',
    rating: 4.9,
    distance: '1.2 km',
    specialty: 'Engine, Diagnostics',
  },
  { id: 'm2', name: 'Sana Kapoor', rating: 4.8, distance: '2.5 km', specialty: 'Brakes, Tires' },
  {
    id: 'm3',
    name: 'Ravi Sharma',
    rating: 4.7,
    distance: '3.1 km',
    specialty: 'Battery, Electrical',
  },
];

export const upcomingBookings = [
  {
    id: 'b1',
    service: 'Brake Service',
    status: 'En route',
    date: 'Today, 3:30 PM',
    price: 'INR 899',
    address: '22 Riverline, Sector 4',
  },
  {
    id: 'b2',
    service: 'Battery Rescue',
    status: 'Confirmed',
    date: 'Tomorrow, 10:00 AM',
    price: 'INR 699',
    address: 'North Ave, Block C',
  },
];

export const pastBookings = [
  {
    id: 'b3',
    service: 'Diagnostics',
    status: 'Completed',
    date: '12 Mar, 11:00 AM',
    price: 'INR 499',
    address: 'Lake View, Phase 2',
  },
  {
    id: 'b4',
    service: 'Tire Help',
    status: 'Completed',
    date: '09 Mar, 6:45 PM',
    price: 'INR 299',
    address: 'Market Road, 5th',
  },
];

export const jobRequests = [
  {
    id: 'j1',
    customer: 'Karan Patel',
    issue: "Bike won't start",
    distance: '2.1 km',
    payout: 'INR 420',
  },
  { id: 'j2', customer: 'Neha Roy', issue: 'Brake noise', distance: '4.8 km', payout: 'INR 650' },
  { id: 'j3', customer: 'Imran Khan', issue: 'Flat tire', distance: '3.4 km', payout: 'INR 320' },
];

export const adminStats = [
  { id: 's1', label: 'Total Bookings', value: '12,480', delta: '+12%' },
  { id: 's2', label: 'Active Mechanics', value: '1,128', delta: '+4%' },
  { id: 's3', label: 'Monthly Revenue', value: 'INR 4.2M', delta: '+9%' },
];

export const usersList = [
  { id: 'u1', name: 'Aditi Verma', status: 'Active', rides: 18 },
  { id: 'u2', name: 'Rahul Nair', status: 'Active', rides: 11 },
  { id: 'u3', name: 'Tara Singh', status: 'Blocked', rides: 4 },
];

export const mechanicsList = [
  { id: 'm4', name: 'Vikram Rao', status: 'Approved', rating: 4.8 },
  { id: 'm5', name: 'Sara Ali', status: 'Pending', rating: 4.6 },
  { id: 'm6', name: 'Arman Gupta', status: 'Approved', rating: 4.7 },
];

export const bookingRecords = [
  {
    id: 'r1',
    service: 'Engine Care',
    customer: 'Vanshika',
    status: 'Resolved',
    amount: 'INR 1,150',
  },
  { id: 'r2', service: 'Brake Service', customer: 'Amol', status: 'Dispute', amount: 'INR 780' },
  { id: 'r3', service: 'Diagnostics', customer: 'Sonal', status: 'Resolved', amount: 'INR 520' },
];

export const nearbyMechanics = [
  {
    id: 'nm1',
    name: 'Arjun Mehta',
    rating: 4.9,
    distance: '1.2 km',
    specialty: 'Engine, Diagnostics',
    eta: '12 mins',
    price: 'INR 599',
    experience: '8 years experience',
    highlights: ['Certified technician', '95% acceptance rate', 'Top rated in your area'],
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    availableNow: true,
  },
  {
    id: 'nm2',
    name: 'Sana Kapoor',
    rating: 4.8,
    distance: '2.5 km',
    specialty: 'Brakes, Tires',
    eta: '18 mins',
    price: 'INR 549',
    experience: '6 years experience',
    highlights: ['Quick diagnostics', 'Service warranty', 'Brake specialist'],
    image:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1200&auto=format&fit=crop',
    availableNow: false,
  },
  {
    id: 'nm3',
    name: 'Ravi Sharma',
    rating: 4.7,
    distance: '3.1 km',
    specialty: 'Battery, Electrical',
    eta: '22 mins',
    price: 'INR 499',
    experience: '5 years experience',
    highlights: ['Electrical expert', 'Transparent pricing', 'Fast response'],
    image:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
    availableNow: true,
  },
];

export const paymentMethods = [
  { id: 'pm1', label: 'UPI', detail: 'Google Pay, PhonePe, Paytm' },
  { id: 'pm2', label: 'Credit/Debit Card', detail: 'Visa, MasterCard, RuPay' },
  { id: 'pm3', label: 'Cash', detail: 'Pay after service completion' },
];

export const currentJobs = [
  {
    id: 'cj1',
    customer: 'Karan Patel',
    issue: 'Bike will not start',
    distance: '2.1 km',
    eta: '8 mins',
    status: 'On the way',
  },
  {
    id: 'cj2',
    customer: 'Neha Roy',
    issue: 'Brake noise',
    distance: '4.8 km',
    eta: '16 mins',
    status: 'Diagnosing',
  },
];

export const reportHighlights = [
  { id: 'rh1', label: 'Monthly Bookings', value: '2,480', meta: '+8% MoM' },
  { id: 'rh2', label: 'Avg. Ticket Size', value: 'INR 740', meta: '+5% MoM' },
  { id: 'rh3', label: 'Resolution Time', value: '32 mins', meta: '-3 mins' },
];

export const reportRows = [
  { id: 'rr1', title: 'Operations Summary', meta: 'Generated 2 hours ago', status: 'Ready' },
  { id: 'rr2', title: 'Mechanic Performance', meta: 'Generated yesterday', status: 'Ready' },
  { id: 'rr3', title: 'Customer Satisfaction', meta: 'Generated 3 days ago', status: 'Queued' },
];
