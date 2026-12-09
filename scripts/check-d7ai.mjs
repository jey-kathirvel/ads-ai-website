import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html = readFileSync('index.html','utf8');
const css = readFileSync('assets/css/d7-enterprise.css','utf8');
const php = readFileSync('api/contact.php','utf8');
const checks = [
  ['Aurora hero', html.includes('hero d7-aurora') && css.includes('.hero.d7-aurora')],
  ['Illustrative dashboard', html.includes('not live performance data')],
  ['Responsive dashboard', css.includes('@media(max-width:575px)') && css.includes('.d7-screen')],
  ['HTML document', html.includes('<!DOCTYPE html>')],
  ['SEO canonical', html.includes('href="https://d7ai.in/"')],
  ['Theme included', html.includes('assets/css/d7-enterprise.css')],
  ['Favicon included', html.includes('assets/img/d7-favicon.svg')],
  ['Primary anchors', ['home','services','products','technology','portfolio','contact'].every(x => html.includes('id="'+x+'"'))],
  ['D7 branding', html.includes('D7 DIGITAL ENGINEERING')],
  ['Contact endpoint', html.includes('/api/contact.php')],
  ['Unverified metrics removed', !/150\+|35\+|99%|50\+|20\+|98%/.test(html)],
  ['Balanced divs', (html.match(/<div(?:\s|>)/g)||[]).length === (html.match(/<\/div>/g)||[]).length],
  ['Balanced CSS braces', (css.match(/{/g)||[]).length === (css.match(/}/g)||[]).length],
  ['D7 SMTP configuration', php.includes('/etc/d7ai/contact-smtp.php')]
];
for (const [label, okay] of checks) {
  console.log((okay ? 'PASS ' : 'FAIL ') + label);
  assert.ok(okay, label);
}
