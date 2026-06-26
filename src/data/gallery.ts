export interface GalleryItem {
  id: number;
  img: string;
  title: string;
  desc: string;
}

const galleryItems: GalleryItem[] = [
  { id: 0, img: '/img/portfolio/work1.jpg', title: 'Gourmet Burgers', desc: 'Our award-winning smash burgers, hand-crafted with 100% premium beef, aged cheddar and house-made sauces.' },
  { id: 1, img: '/img/portfolio/work2.jpg', title: 'Wood-Fired Pizza', desc: 'Authentic Neapolitan-style pizzas fired at 900°F in our wood-burning stone oven for the perfect char.' },
  { id: 2, img: '/img/portfolio/work3.jpg', title: 'Crispy Fried Chicken', desc: 'Double-brined, hand-battered chicken fried to golden perfection using our 15-spice secret blend.' },
  { id: 3, img: '/img/portfolio/work4.jpg', title: 'Sweet Desserts', desc: 'Handcrafted desserts - from molten lava cakes to artisan ice cream sundaes and seasonal pastries.' },
  { id: 4, img: '/img/portfolio/work5.jpg', title: 'Fresh Wraps & Rolls', desc: 'Loaded fresh wraps packed with grilled proteins, crunchy vegetables and our house-made sauces.' },
];

export default galleryItems;
