// Собирает одну страницу: тексты рецептов + схемы по шагам, снятые с настоящего редактора в тёмной и светлой теме
const fs=require('fs'),R=require('./recipes'),{execSync}=require('child_process');
const b64=(f,t)=>`data:image/${t};base64,`+fs.readFileSync(f).toString('base64');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const vars=new Map(), pics=new Map();
const varOf=(d,l)=>{const k=d+'|'+l;if(!vars.has(k))vars.set(k,'--s'+vars.size);return vars.get(k)};
let gid=0;
function norm(svg,pre){ // свои id, без служебных полей, картинки отдельно
  svg=svg.replace(/ data-[\w-]+="[^"]*"/g,'').replace(/ pointer-events="[^"]*"/g,'').replace(/ xmlns="[^"]*"/g,'');
  const ids=[...new Set([...svg.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]))];
  ids.forEach((id,k)=>{svg=svg.split(`"${id}"`).join(`"${pre}${k}"`).split(`#${id})`).join(`#${pre}${k})`)});
  return svg.replace(/<image ([^>]*?)href="(data:[^"]+)"([^>]*?)(\/>|><\/image>)/g,(m,a,h,c)=>{ if(!pics.has(h))pics.set(h,'im'+pics.size); return `<use ${a}href="#${pics.get(h)}"${c}/>`.replace(/ preserveAspectRatio="[^"]*"/,'')});
}
function merge(d,l,where){
  const re=/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, a=d.match(re)||[], b=l.match(re)||[];
  if(d.replace(re,'~')!==l.replace(re,'~')){const x=d.replace(re,'~'),y=l.replace(re,'~');let i=0;while(x[i]===y[i])i++;throw new Error('темы расходятся: '+where+' '+x.slice(i-80,i+60)+' / '+y.slice(i-80,i+60))}
  let k=0;return d.replace(re,m=>{const q=b[k++];return q.toLowerCase()===m.toLowerCase()?m:`var(${varOf(m,q)})`});
}
const out={};
for(const r of R){
  const j=JSON.parse(fs.readFileSync(`out/j/${r.id}.json`))[0];
  const vb=s=>s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const S=j.steps.map((s,k)=>{ if(!s.d)return null; const pre='g'+(gid++)+'_'; const m=merge(norm(s.d,pre),norm(s.l,pre),r.id+' '+(k+1)); return {m,v:vb(s.d)}});
  const X0=Math.min(...S.filter(Boolean).map(s=>s.v[0])),X1=Math.max(...S.filter(Boolean).map(s=>s.v[0]+s.v[2]));
  out[r.id]={file:j.file,svg:S.map(s=>{ if(!s)return null; const [,y,,h]=s.v; let H=h,Y=y; const min=(X1-X0)*.26; if(H<min){Y-= (min-H)/2;H=min}
    const body=s.m.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<rect [^>]*?\/>|<rect [^>]*?><\/rect>/,''); // первый прямоугольник: фон, его даёт страница
    return {html:`<svg class="sx" viewBox="${X0} ${Y.toFixed(1)} ${X1-X0} ${H.toFixed(1)}" style="--w:${Math.round(X1-X0)}px" role="img">${body}</svg>`}})};
}
// картинки один раз на всю страницу
let sym='';
for(const [h,id] of pics){ const f=`img/_${id}`; const t=h.slice(11,h.indexOf(';')); fs.writeFileSync(f+'.'+t,Buffer.from(h.split(',')[1],'base64')); if(t==='png')execSync(`convert ${f}.png -quality 82 ${f}.webp`); const [w,hh]=execSync(`identify -format '%w %h' ${f}.webp`).toString().split(' '); sym+=`<symbol id="${id}" viewBox="0 0 ${w} ${hh}"><image width="${w}" height="${hh}" href="${b64(f+'.webp','webp')}"/></symbol>`; }
const files={}; for(const r of R){const f=out[r.id].file; f.name=r.title; files[r.id]=f; for(const k in f.images){ if(f.images[k].startsWith('data:image/png')&&pics.has(f.images[k]))f.images[k]=b64(`img/_${pics.get(f.images[k])}.webp`,'webp'); }}
const names={vlast:1};
const recipe=(r,n)=>{
  const o=out[r.id], file=`<button type="button" class="btn" data-file="${r.id}">Скачать готовую схему</button>`;
  const how=r.tpl?`<p><b>Быстро:</b> откройте <a href="https://hoichikov4.org/diagram/">редактор</a>, нажмите <b>Заготовки</b> и выберите <b>${r.tpl}</b>. ${r.quick}</p>`
    : r.map?`<p><b>Быстро:</b> ${r.quick}</p>`
    : `<p><b>Быстро:</b> <span class="new">нажмите <b>Заготовки</b> и выберите <b>${r.title}</b>.</span><span class="old">скачайте готовую схему и откройте её: <b>Файл</b> → <b>Открыть файл схемы</b>. После обновления она появится и в окне «Заготовки».</span> ${r.quick}</p>`;
  const steps=r.steps.map(([t,,,upd],k)=>`<li${upd?' class="u"':''}><div class="t">${upd?'<span class="upd">после обновления</span> ':''}${t}</div>${o.svg[k]?`<figure class="fig" tabindex="0" role="button" aria-label="Увеличить: ${esc(r.title)}, шаг ${k+1}">${o.svg[k].html}</figure>`:''}</li>`).join('\n');
  const bad=r.bad.map(([a,c,old])=>`<li${old?' class="old"':''}><b>${a}.</b> ${c}</li>`).join('');
  return `<section id="${r.id}" class="rec"><h3><span class="n">${n}</span>${r.title}</h3><p class="when">${r.when}</p>
<div class="box">${how}<div class="acts">${file}</div></div>
<h4>С нуля</h4><ol class="steps">${steps}</ol><h4>Если что-то не так</h4><ul class="bad">${bad}</ul></section>`;
};
const css=':root{'+[...vars].map(([k,v])=>v+':'+k.split('|')[0]).join(';')+'}html.light{'+[...vars].map(([k,v])=>v+':'+k.split('|')[1]).join(';')+'}';
const cards=R.map(r=>`<a class="card" href="#${r.id}" data-prev="${r.id}"><span class="pv"></span><b>${r.title}</b><small>${r.when.split(/[.:]/)[0]}</small></a>`).join('');
let html=fs.readFileSync('page.html','utf8')
 .replace('/*VARS*/',()=>css).replace('<!--SYM-->',()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${sym}</defs></svg>`)
 .replace('<!--TOC-->',()=>R.map(r=>`<a href="#${r.id}">${r.title}</a>`).join(''))
 .replace('<!--CARDS-->',()=>cards).replace('<!--RECIPES-->',()=>R.map((r,k)=>recipe(r,k+1)).join('\n'))
 .replace('/*FILES*/',()=>JSON.stringify(files).replace(/</g,'\\u003c'));
html=html.replace(/\{\{img:(\w+)\}\}/g,(m,n)=>b64(`img/${n}.webp`,'webp'));
if(/\u2014/.test(html))console.log('есть длинное тире');
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);
fs.mkdirSync('dist/shemy',{recursive:true});R.forEach((r,k)=>fs.writeFileSync(`dist/shemy/${String(k+1).padStart(2,'0')}-${r.id}.json`,JSON.stringify(files[r.id])));
console.log('страница',Math.round(html.length/1024),'КБ, переменных',vars.size,'картинок',pics.size);
