export interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
}

const timeline: TimelineEvent[] = [
  { year: '2012', title: 'Evolution of Restaurants', desc: 'Sarab opens its first 20-seat diner on Flavor Street. Within 3 months, lines stretch around the block every evening as word of our food spreads.' },
  { year: '2015', title: 'Fine Dining & The Concept', desc: 'Expanding the vision - we introduced our signature tasting menu and hired our first Michelin-trained chef, elevating our craft to remarkable new heights.' },
  { year: '2019', title: 'Modern Fast Food Origins', desc: 'Launched our signature fast-food line, merging gourmet quality with speed and convenience. Within 6 months we won 3 prestigious culinary awards nationally.' },
  { year: '2026', title: 'National Expansion', desc: 'Now operating in 8 cities across the US with an online delivery platform handling 10,000+ orders weekly - and growing every single day.' },
];

export default timeline;
