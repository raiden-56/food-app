export interface Category {
  filter: string;
  name: string;
  img: string;
  count: string;
}

const categories: Category[] = [
  { filter: 'all', name: 'All Items', img: '/img/category/1.jpg', count: '99 items' },
  { filter: 'burgers', name: 'Burgers', img: '/img/category/2.jpg', count: '24 items' },
  { filter: 'pizza', name: 'Pizza', img: '/img/category/3.jpg', count: '18 items' },
  { filter: 'chicken', name: 'Fried Chicken', img: '/img/category/4.jpg', count: '15 items' },
  { filter: 'wraps', name: 'Wraps', img: '/img/category/5.jpg', count: '12 items' },
  { filter: 'desserts', name: 'Desserts', img: '/img/category/6.jpg', count: '20 items' },
];

export const filterButtons = [
  'all', 'burgers', 'pizza', 'chicken', 'wraps', 'desserts', 'pasta',
];

export default categories;
