const {JSDOM}=require('jsdom'),fs=require('fs'),{open,sleep}=require('./drive');
(async()=>{const h=fs.readFileSync('dist/index.html','utf8');const errs=[];const {VirtualConsole}=require('jsdom');const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(e.message));
const blobs=[];const d=new JSDOM(h,{url:'https://hoichikov4.org/diagram/guide/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.URL.createObjectURL=b=>{blobs.push(b);return 'blob:1'};w.URL.revokeObjectURL=()=>{}}});const w=d.window,D=w.document;
console.log('ошибки',errs.filter(e=>!/navigation/.test(e)));
console.log('карточек с картинкой',D.querySelectorAll('.card .pv svg').length,'рисунков',D.querySelectorAll('.fig').length,'шагов',D.querySelectorAll('.rec .steps>li').length);
const ids=[...D.querySelectorAll('[id]')].map(e=>e.id);const main=ids.filter(i=>!/^g\d+_/.test(i));console.log('повторы id',main.filter((v,i)=>main.indexOf(v)!==i));
for(const a of D.querySelectorAll('a[href^="#"]'))if(!D.getElementById(a.getAttribute('href').slice(1)))console.log('битая ссылка',a.getAttribute('href'));
for(const u of h.matchAll(/(?:href|src)="(https?:[^"]+)"/g))if(!/hoichikov4\.org/.test(u[1]))console.log('внешний адрес',u[1]);
D.getElementById('theme').click();console.log('светлая',D.documentElement.className);
D.querySelector('[data-file=karta]').click();console.log('файл',blobs.length&&blobs[0].size);
// каждый файл открывается в обеих версиях редактора
for(const repo of [process.argv[2]||require('path').join(__dirname,'../..')]){const A=await open(repo);for(const f of fs.readdirSync('dist/shemy')){const r=JSON.parse(fs.readFileSync('dist/shemy/'+f));const c=A.t.cleanDoc(r);await A.t.newDoc(c,r.images);const {svg}=A.t.buildSvg(A.t.doc,A.t.images,{pad:20});if(c.items.length!==r.items.length)console.log('потеряно',f,r.items.length,c.items.length);}console.log(repo,'файлы открылись');}
process.exit()})()
