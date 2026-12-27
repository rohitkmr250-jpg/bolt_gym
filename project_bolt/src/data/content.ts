import {
  Dumbbell,
  UserCog,
  HeartPulse,
  Flower2,
  Flame,
  Beef,
  Users,
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const;

export const IMAGES = {
  heroBg: 'https://images.pexels.com/photos/4753884/pexels-photo-4753884.jpeg?auto=compress&cs=tinysrgb&w=1600',
  aboutMain: 'https://images.pexels.com/photos/6739128/pexels-photo-6739128.jpeg?auto=compress&cs=tinysrgb&w=1200',
  aboutSecondary: 'https://images.pexels.com/photos/19025674/pexels-photo-19025674.jpeg?auto=compress&cs=tinysrgb&w=900',
  ctaBanner: 'https://images.pexels.com/photos/5327456/pexels-photo-5327456.jpeg?auto=compress&cs=tinysrgb&w=1600',
};

export const PROGRAMS = [
  {
    title: 'Strength & Power',
    desc: 'Barbell-focused programming to build raw strength, improve posture, and increase full-body power.',
    img: 'https://images.pexels.com/photos/5327551/pexels-photo-5327551.jpeg?auto=compress&cs=tinysrgb&w=900',
    tag: 'Most Popular',
  },
  {
    title: 'HIIT Cardio',
    desc: 'High-intensity interval training that torches calories, boosts endurance, and elevates your heart rate.',
    img: 'https://images.pexels.com/photos/416754/pexels-photo-416754.jpeg?auto=compress&cs=tinysrgb&w=900',
    tag: 'Fat Burn',
  },
  {
    title: 'Personal Training',
    desc: '1-on-1 coaching tailored to your goals, with personalized programming and accountability.',
    img: 'https://images.pexels.com/photos/4944980/pexels-photo-4944980.jpeg?auto=compress&cs=tinysrgb&w=900',
    tag: '1-on-1',
  },
];

export const WHY_CHOOSE = [
  { icon: Dumbbell, title: 'State-of-the-Art Equipment', desc: 'Over 80 premium machines and free-weight stations maintained to perfection.' },
  { icon: UserCog, title: 'Certified Expert Trainers', desc: 'Our coaches hold internationally recognized certifications and real results.' },
  { icon: HeartPulse, title: 'Personalized Plans', desc: 'Every member gets a tailored program built around their body and goals.' },
  { icon: Users, title: 'Supportive Community', desc: 'Train alongside a motivating community that pushes you to show up.' },
];

export const STATS = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '3.2K+', label: 'Active Members' },
  { value: '40+', label: 'Weekly Classes' },
  { value: '25', label: 'Expert Trainers' },
];

export const SERVICES = [
  { icon: Dumbbell, title: 'Weight Training', desc: 'Build muscle and increase strength with structured free-weight and machine programming.' },
  { icon: UserCog, title: 'Personal Training', desc: 'One-on-one sessions with dedicated coaches focused entirely on your transformation.' },
  { icon: HeartPulse, title: 'Cardio Training', desc: 'Improve heart health and stamina on premium treadmills, rowers, and bikes.' },
  { icon: Flower2, title: 'Yoga & Meditation', desc: 'Restore balance, flexibility, and mental clarity in our dedicated studio.' },
  { icon: Flame, title: 'Weight Loss Programs', desc: 'Science-backed nutrition and training combos designed to shed fat sustainably.' },
  { icon: Beef, title: 'Muscle Building', desc: 'Hypertrophy-focused protocols to pack on lean mass the right way.' },
  { icon: Users, title: 'Group Fitness Classes', desc: 'High-energy group sessions from spin to bootcamp that keep you coming back.' },
];

export const TRAINERS = [
  {
    name: 'Marcus Reid',
    role: 'Head Strength Coach',
    exp: '12+ years',
    specs: ['Powerlifting', 'Olympic Lifting'],
    img: 'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Elena Cortez',
    role: 'Personal Trainer',
    exp: '8+ years',
    specs: ['Fat Loss', 'Body Recomp'],
    img: 'https://images.pexels.com/photos/863986/pexels-photo-863986.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Jordan Blake',
    role: 'Conditioning Specialist',
    exp: '10+ years',
    specs: ['HIIT', 'Athletic Performance'],
    img: 'https://images.pexels.com/photos/21633393/pexels-photo-21633393.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Priya Sharma',
    role: 'Yoga & Mobility Coach',
    exp: '9+ years',
    specs: ['Vinyasa', 'Recovery'],
    img: 'https://images.pexels.com/photos/3931231/pexels-photo-3931231.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const GALLERY = [
  { src: 'https://images.pexels.com/photos/19025671/pexels-photo-19025671.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Barbells and weight plates' },
  { src: 'https://images.pexels.com/photos/416754/pexels-photo-416754.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Dumbbell training with coach' },
  { src: 'https://images.pexels.com/photos/8436610/pexels-photo-8436610.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Group yoga class' },
  { src: 'https://images.pexels.com/photos/5327456/pexels-photo-5327456.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Barbell lift' },
  { src: 'https://images.pexels.com/photos/3916766/pexels-photo-3916766.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Dumbbell rack' },
  { src: 'https://images.pexels.com/photos/3931061/pexels-photo-3931061.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Training on gym machine' },
  { src: 'https://images.pexels.com/photos/8436685/pexels-photo-8436685.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Yoga studio session' },
  { src: 'https://images.pexels.com/photos/4720776/pexels-photo-4720776.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Barbell press' },
];

export const PLANS = [
  {
    name: 'Basic',
    period: 'Monthly',
    price: 39,
    featured: false,
    benefits: [
      'Full gym floor access',
      'Locker room & showers',
      '2 group classes / month',
      'Fitness assessment',
    ],
  },
  {
    name: 'Standard',
    period: 'Quarterly',
    price: 99,
    featured: true,
    benefits: [
      'Everything in Basic',
      'Unlimited group classes',
      '1 personal training session / month',
      'Custom workout plan',
      'Nutrition guide',
    ],
  },
  {
    name: 'Premium',
    period: 'Annual',
    price: 299,
    featured: false,
    benefits: [
      'Everything in Standard',
      '4 personal training sessions / month',
      'InBody composition scans',
      'Recovery & sauna access',
      'Priority class booking',
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah K.',
    result: 'Lost 18kg in 6 months',
    quote: 'IRONFORGE completely changed how I see fitness. The trainers actually care, and the community keeps me accountable every single day.',
    img: 'https://images.pexels.com/photos/4944980/pexels-photo-4944980.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'David M.',
    result: 'Bench press 60kg → 120kg',
    quote: 'The strength program is no joke. My numbers went through the roof and I finally feel strong and confident in my own body.',
    img: 'https://images.pexels.com/photos/17944268/pexels-photo-17944268.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Aisha R.',
    result: 'Marathon finisher',
    quote: 'The cardio and conditioning classes built my endurance from nothing to a full marathon. Best decision I ever made for my health.',
    img: 'https://images.pexels.com/photos/3931231/pexels-photo-3931231.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export const FACILITIES = [
  'Strength & free-weight zone',
  'Cardio theatre with 40+ machines',
  'Dedicated yoga & mobility studio',
  'Functional training rig',
  'Recovery & sauna suites',
  'Nutrition & smoothie bar',
];

export const GYM = {
  name: 'IRONFORGE',
  address: '24 Forge Street, Downtown District, Metropolis 10001',
  phone: '+1 (555) 018-7788',
  whatsapp: '15550187788',
  email: 'hello@ironforge.gym',
  hours: [
    { day: 'Mon – Fri', time: '5:00 AM – 11:00 PM' },
    { day: 'Saturday', time: '6:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '7:00 AM – 6:00 PM' },
  ],
};
