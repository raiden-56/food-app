export interface Testimonial {
  id: number;
  name: string;
  role: string;
  img: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  { id: 1, name: 'Monica Wilber', role: 'Regular Customer', img: '/img/testimonial/1.jpg', text: 'Honestly the best burgers I\'ve ever had. The smash burger is incredible - perfectly crispy edges, juicy inside, and those pickles! We come every Friday now.', rating: 5 },
  { id: 2, name: 'Cameron Fox', role: 'Food Blogger', img: '/img/testimonial/2.jpg', text: 'Ordered delivery and the food arrived hot and fresh in 22 minutes. Portions are generous. Sarab has become my go-to comfort food spot without question.', rating: 5 },
  { id: 3, name: 'Priya Sharma', role: 'Food Enthusiast', img: '/img/testimonial/3.jpg', text: 'The truffle pasta blew my mind. I didn\'t expect that quality from a fast food place. Great ambiance, super friendly staff. Highly recommended!', rating: 5 },
  { id: 4, name: 'David Park', role: 'Corporate Client', img: '/img/testimonial/4.jpg', text: 'Catered our office party of 50 people and everything was flawless. Fresh, delicious, on time and well presented. Nashville chicken was the absolute star!', rating: 5 },
];

export default testimonials;
