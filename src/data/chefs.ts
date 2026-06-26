export interface Chef {
  id: number;
  name: string;
  role: string;
  img: string;
  exp: string;
}

const chefs: Chef[] = [
  { id: 1, name: 'Alice Mortal', role: 'Head Chef', img: '/img/chefs/1.jpg', exp: '12 years experience' },
  { id: 2, name: 'Michael Corn', role: 'Grill Master', img: '/img/chefs/2.jpg', exp: '8 years experience' },
  { id: 3, name: 'Faz Chowdel', role: 'Pastry Chef', img: '/img/chefs/3.jpg', exp: '10 years experience' },
  { id: 4, name: 'William Latnum', role: 'Pizza Artisan', img: '/img/chefs/4.jpg', exp: '9 years experience' },
];

export default chefs;
