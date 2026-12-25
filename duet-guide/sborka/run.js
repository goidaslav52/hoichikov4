const {open}=require('./drive'),R=require('./recipes'),fs=require('fs');const {Resvg}=require('@resvg/resvg-js');
const repo=process.argv[2]||require('path').join(__dirname,'../..'),only=process.argv[3],outF=process.argv[4]||'out/data.json';
const WEBP='data:image/webp;base64,'+fs.readFileSync('out/map.webp').toString('base64'),PNG='data:image/png;base64,'+fs.readFileSync('out/map.png').toString('base64');
(async()=>{const out=[];let bad=0;
for(const r of R){ if(only&&only!=='all'&&!only.split(',').includes(r.id))continue;
 const res={id:r.id,steps:[]};
 for(const light of [false,true]){
  const A=await open(repo,{light}); A.newer=fs.existsSync(repo+'/diagram/templates.json'); await A.menu('Файл','Новая схема');
  const steps=[];
  for(let k=0;k<r.steps.length;k++){ const [html,f,sh]=r.steps[k],shots=[]; const S=()=>{shots.push(A.ser(A.shot()))};
   try{ await f(A,S);}catch(e){bad++;console.log('✗',r.id,'шаг',k+1,light?'light':'dark',e.message.split('\n')[0], e.stack.split('\n').filter(l=>/recipes/.test(l))[0]||'')}
   if(sh)shots.push(A.ser(A.shot({clean:sh==='clean'})));
   steps.push(shots[shots.length-1]||null);
  }
  const T=A.toasts.filter(t=>t[0]==='!'); if(T.length)console.log('тосты',r.id,T);
  // самопроверка: стрелки, повисшие концами, и наложение блоков
  if(!light){const I=A.t.doc.items; console.log(r.id,'блоков',I.filter(i=>i.t==='node').length,'стрелок',I.filter(i=>i.t==='edge').length,'отмен',A.t.hist);
   const N=I.filter(i=>i.t==='node'&&!['frame','text'].includes(i.shape)&&!i.lock);for(let a=0;a<N.length;a++)for(let b=a+1;b<N.length;b++){const p=N[a],q=N[b];if(p.x<q.x+q.w&&q.x<p.x+p.w&&p.y<q.y+q.h&&q.y<p.y+p.h)console.log('  налезают:',p.text,'|',q.text)}
   for(const n of N)if(n.x%10||n.y%10)console.log('  не по сетке:',n.text.slice(0,20),n.x,n.y);
   res.file=A.file();}
  steps.forEach((s,k)=>{(res.steps[k]=res.steps[k]||{})[light?'l':'d']=s});
  A.win.close();
 }
 out.push(res);
 res.steps.forEach((s,k)=>{ for(const m of ['d','l'])if(s[m]){fs.writeFileSync(`out/${r.id}-${k+1}${m}.png`,new Resvg(s[m].split(WEBP).join(PNG),{font:{defaultFontFamily:'Liberation Sans'},fitTo:{mode:'width',value:900}}).render().asPng());}});
}
fs.writeFileSync(outF,JSON.stringify(out));console.log('ошибок',bad);process.exit()})().catch(e=>{console.error(e);process.exit(1)});
