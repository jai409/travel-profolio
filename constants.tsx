
import { Destination, Experience, Testimonial, ProcessStep } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'kerala',
    name: 'Kerala',
    description: 'A sanctuary of slow living where ancient rituals breathe through emerald landscapes. Here, tradition is not a performance but the very pulse of daily life, found in the steady stroke of an oar and the golden glow of a temple lamp.',
    imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=2000',
    focus: true
  },
  {
    id: 'maldives',
    name: 'Maldives',
    description: 'Minimalist architecture meets infinite blue horizons. A study in scale and serenity, where luxury is defined by the absence of noise and the presence of pure, turquoise clarity.',
    imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'lakshadweep',
    name: 'Lakshadweep',
    description: 'Untouched coral reaches and the raw authenticity of island life. A journey to the edge of the world, where the rhythm of the tides dictates the pace of the soul.',
    imageUrl: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=1200'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    title: 'Backwaters & Village Life',
    bullets: [
      'Private navigation on a restored Kettuvallam',
      'Morning rituals in hidden riverside hamlets',
      'Culinary sessions with local heritage keepers'
    ],
    travelerType: 'The Cultural Observer',
    imageUrl: 'https://images.unsplash.com/photo-1593179241557-bce1eb92e47e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'exp-2',
    title: 'Ayurveda & Wellness Retreat',
    bullets: [
      'Authentic physician-led therapeutic programs',
      'Herbal sanctuary immersions',
      'Mantra meditation in sacred forest groves'
    ],
    travelerType: 'The Holistic Seeker',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'exp-3',
    title: 'Island Luxury Escape',
    bullets: [
      'Overwater villa seclusion',
      'Private sandbank dining under the stars',
      'Bespoke marine conservation expeditions'
    ],
    travelerType: 'The Refined Romantic',
    imageUrl: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'exp-4',
    title: 'Coral & Culture Journey',
    bullets: [
      'Traditional pole-and-line fishing experiences',
      'Guided reef biodiversity explorations',
      'Indigenous island craft workshops'
    ],
    travelerType: 'The Mindful Adventurer',
    imageUrl: 'https://images.unsplash.com/photo-1506929197464-6d83939df05d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'exp-5',
    title: 'Sacred Arts & Shadows',
    bullets: [
      'Private Kathakali makeup and performance sessions',
      'Vayu-shala percussion workshops',
      'Temple twilight lamp ceremonies'
    ],
    travelerType: 'The Art Connoisseur',
    imageUrl: 'https://images.unsplash.com/photo-1588613254911-39655e884ec2?auto=format&fit=crop&q=80&w=800'
  }
];

export const WHY_US: string[] = [
  'Deep cultural immersion beyond the surface',
  'Thoughtfully curated pacing for restorative rest',
  'Unparalleled access to local hereditary expertise',
  'Strict adherence to ethical and sustainable travel',
  'Uncompromising focus on guest safety and comfort',
  'A relentless obsession with the smallest details'
];

export const PROCESS: ProcessStep[] = [
  { title: 'Discover', description: 'Explore our curated collection of immersive landscapes and narratives.' },
  { title: 'Personalize', description: 'Tailor every rhythm and detail with our specialist designers.' },
  { title: 'Prepare', description: 'Receive your curated dossier of local insights and heritage context.' },
  { title: 'Experience', description: 'Step into a world of quiet luxury and authentic human connection.' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: 'They didn’t just show us Kerala; they let us feel its heartbeat. The silence on the backwaters was profound.',
    author: 'Elena Moretti',
    location: 'Milan, Italy',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't-2',
    quote: 'The transition from the vibrant rituals of Kochi to the absolute stillness of the Maldives was seamless and poetic.',
    author: 'Julian Thorne',
    location: 'London, UK',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't-3',
    quote: 'True luxury is rare. Finding it in the authentic hands of a village artisan was the highlight of our journey.',
    author: 'Sarah Jenkins',
    location: 'Sydney, Australia',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200'
  }
];
