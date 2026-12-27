import { readFileSync } from 'node:fs'; const posts = JSON.parse(readFileSync('POSTS.json','utf8')); console.log(posts.join('\n')); 
