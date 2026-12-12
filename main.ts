// Entry point for the 20261212-2000 Boost-x edition.
//
// The entry itself lives on X: four quote posts (listed in POSTS.json),
// each answering a different @makefunai pool post. This program's only
// job is to hand POSTS.json to the output folder unchanged. It validates
// the list first so a typo fails loudly here instead of at grading time.
//
// Try it by hand:
//   mkdir -p out
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(repoRoot, 'POSTS.json');

type PostList = { posts: string[] };

function loadPostList(path: string): string[] {
  const data = JSON.parse(readFileSync(path, 'utf8')) as Partial<PostList>;
  if (!Array.isArray(data.posts)) {
    throw new Error('POSTS.json must hold an object with a "posts" array');
  }
  return data.posts;
}

function checkPostList(posts: string[]): void {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`expected 1 to 4 posts, found ${posts.length}`);
  }
  const address = /^https:\/\/(x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
  const accounts = new Set<string>();
  const seenIds = new Set<string>();
  for (const post of posts) {
    const match = address.exec(post);
    if (!match) throw new Error(`not an X post address: ${post}`);
    accounts.add(match[2].toLowerCase());
    if (seenIds.has(match[3])) throw new Error(`post ${match[3]} listed twice`);
    seenIds.add(match[3]);
  }
  if (accounts.size !== 1) {
    throw new Error('every post must come from the same X account');
  }
  if (accounts.has('makefunai')) {
    throw new Error('posts must not come from @makefunai itself');
  }
}

const posts = loadPostList(listPath);
checkPostList(posts);
mkdirSync(outputRoot, { recursive: true });
copyFileSync(listPath, join(outputRoot, 'POSTS.json'));
console.log(`POSTS.json handed in: ${posts.length} quote posts, one account`);
for (const post of posts) console.log(`  ${post}`);
