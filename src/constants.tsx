
import { Service, Testimonial, Feature } from './types';

export const BUSINESS_INFO = {
  name: 'Garris Plumbing',
  primaryPhone: '864-912-8004',
  secondaryPhone: '843-624-3529',
  phone: '864-912-8004', // Default for CTAs
  email: 'service@garrisplumbing.com',
  hours: 'Mon-Sun: 24/7 Emergency Service',
  address: '123 Plumber Lane, YourTown, ST 12345',
  serviceAreas: ['Downtown', 'West End', 'Riverdale', 'Maple Grove', 'Harbor District', 'South Heights']
};

export const SERVICES: Service[] = [
  {
    id: 'drain-cleaning',
    title: 'Drain Cleaning',
    description: 'Stubborn clogs? Our high-pressure jetting and professional snaking clear any blockage fast.',
    icon: 'Droplets'
  },
  {
    id: 'leak-detection',
    title: 'Leak Detection & Repair',
    description: 'Pinpoint accuracy using thermal imaging and acoustic tech to stop leaks before they cause damage.',
    icon: 'Search'
  },
  {
    id: 'water-heaters',
    title: 'Water Heater Experts',
    description: 'Repair and installation of tankless and traditional water heaters. Reliable hot water guaranteed.',
    icon: 'Thermometer'
  },
  {
    id: 'fixtures',
    title: 'Toilet & Fixture Repair',
    description: 'From running toilets to dripping faucets, we fix all bathroom and kitchen hardware with precision.',
    icon: 'Wrench'
  },
  {
    id: 'emergency',
    title: 'Emergency Plumbing',
    description: 'Burst pipe at 3 AM? We are available 24/7 for all critical plumbing emergencies.',
    icon: 'AlertCircle'
  },
  {
    id: 'commercial',
    title: 'Light Commercial',
    description: 'Reliable plumbing solutions for local small businesses, offices, and restaurants.',
    icon: 'Building2'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah J.',
    location: 'Maple Grove',
    text: "Had a burst pipe under the sink on a Sunday. Garris Plumbing was here in 30 minutes. Professional, honest, and the price was fair.",
    rating: 5
  },
  {
    id: '2',
    name: 'Michael R.',
    location: 'Downtown',
    text: "Used them for a full water heater replacement. Upfront pricing with no hidden fees. Definitely my new go-to plumbers.",
    rating: 5
  },
  {
    id: '3',
    name: 'David L.',
    location: 'Harbor District',
    text: "Great communication. They texted when they were on their way and left the house cleaner than they found it!",
    rating: 5
  }
];

export const WHY_CHOOSE_US: Feature[] = [
  {
    title: 'Upfront Pricing',
    description: 'No surprises. You get a clear, honest quote before any work begins.'
  },
  {
    title: 'On-Time Service',
    description: 'We respect your schedule. If we are running late, we let you know immediately.'
  },
  {
    title: 'Skilled Technicians',
    description: 'Our team is fully licensed, insured, and background-checked for your peace of mind.'
  },
  {
    title: 'Respect for Your Home',
    description: 'We use floor protectors and clean up thoroughly after every job.'
  }
];
