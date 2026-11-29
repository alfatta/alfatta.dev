// @ts-check

import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// lastmod per post, read from frontmatter (updatedDate, else pubDate).
const postDates = new Map();
for (const file of readdirSync('./src/content/blog')) {
	const slug = file.replace(/\.mdx?$/, '');
	const front = readFileSync(`./src/content/blog/${file}`, 'utf8');
	const field = (name) =>
		front.match(new RegExp(`^${name}:\\s*["']?([^"'\\n]+)["']?\\s*$`, 'm'))?.[1];
	const date = new Date(field('updatedDate') ?? field('pubDate') ?? '');
	if (!Number.isNaN(date.valueOf())) postDates.set(`/blog/${slug}/`, date);
}

// https://astro.build/config
export default defineConfig({
	site: 'https://alfatta.dev',
	trailingSlash: 'always',
	integrations: [mdx(), sitemap({
			serialize(item) {
				const lastmod = postDates.get(new URL(item.url).pathname);
				if (lastmod) item.lastmod = lastmod.toISOString();
				return item;
			},
		})],
	markdown: {
		// Code tokens read from the palette so both themes stay in system.
		shikiConfig: { theme: 'css-variables' },
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
