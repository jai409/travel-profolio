
export interface Destination {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  focus?: boolean;
}

export interface Experience {
  id: string;
  title: string;
  bullets: string[];
  travelerType: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  imageUrl: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}
