export interface Testimonial {
  id: string;
  author: string;
  source: string;
  rating: number;
  quote: string;
  sort_order: number;
}

export const testimonials: Testimonial[] = [
  { id: "t1", author: "Daniel R.", source: "Google", rating: 5, quote: "Vehicle was spotless, comfortable and smoke-free. Driver was early and professional.", sort_order: 1 },
  { id: "t2", author: "Aisha K.", source: "Google", rating: 5, quote: "Excellent service. Top notch. Super clean vehicle and a courteous chauffeur.", sort_order: 2 },
  { id: "t3", author: "Michael T.", source: "Google", rating: 5, quote: "Flawless airport pickup — they tracked my delayed flight and were waiting when I landed.", sort_order: 3 },
  { id: "t4", author: "Sophie L.", source: "Google", rating: 5, quote: "Booked the limousine for our wedding. Punctual, elegant, and beyond accommodating.", sort_order: 4 },
  { id: "t5", author: "Raj P.", source: "Google", rating: 5, quote: "Use them for every corporate roadshow now. Reliable, discreet, always on time.", sort_order: 5 },
];
