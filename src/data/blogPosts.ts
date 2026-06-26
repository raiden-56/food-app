export interface BlogPost {
  id: number;
  img: string;
  day: string;
  month: string;
  tag: string;
  title: string;
  author: string;
  comments: string;
}

const blogPosts: BlogPost[] = [
  { id: 1, img: '/img/blog/1.jpg', day: '14', month: 'Mar', tag: 'Food & Health', title: 'Healthy Fast Food: A Myth or Beautiful Reality', author: 'James Writer', comments: '24 Comments' },
  { id: 2, img: '/img/blog/2.jpg', day: '28', month: 'Feb', tag: 'Food Science', title: 'Is Fast Food Getting Healthier? Here\'s What We Found', author: 'Sarah Grain', comments: '18 Comments' },
  { id: 3, img: '/img/blog/3.jpg', day: '05', month: 'Jan', tag: 'Recipes', title: 'Innovative Hot Chickpeas Flake Crackin\' Recipe at Home', author: 'Chef Marcus', comments: '32 Comments' },
];

export default blogPosts;
