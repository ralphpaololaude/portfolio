import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from "src/config";
import { filterPublishedPosts, sortPostsByDate } from '../utils/posts';

const [blogPosts, projectPosts] = await Promise.all([
  getCollection('blog'),
  getCollection('projects'),
]);
const posts = sortPostsByDate(filterPublishedPosts([...blogPosts, ...projectPosts]));

export default rss({
  title: `${SITE_CONFIG.author} — Blog & Projects`,
  description: SITE_CONFIG.description,
  site: 'https://portfolio.ralphlaude.com',
  items: posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.date,
    link: `/${post.collection}/${post.id}/`,
    categories: post.data.tags,
  })),
});
