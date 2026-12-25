// Проверяет обещания гайда, которых нет в рецептах
const {open}=require('./drive');const repo=process.argv[2];
(async()=>{const ok=(n,v)=>console.log(v?'✓':'✗',n);
const A=await open(repo);await A.menu('Файл','Новая схема');const I=()=>A.t.doc.items,sel=()=>A.t.byId([...A.t.sel][0]);
await A.dbl({x:0,y:0});await A.type('Один');ok('двойной щелчок по пустому месту ставит блок',I().length===1&&I()[0].text==='Один');
await A.key('Tab');await A.type('Два');ok('Tab при выделенном блоке добавляет связанный',I().length===3);
await A.click(await A.dot('Один','b'));await A.key('Escape',{},A.d.getElementById('edit'));ok('нажатие на синюю точку добавляет блок',I().filter(i=>i.t==='node').length===3); console.log('   он встал', JSON.stringify(['x','y'].map(k=>I().filter(i=>i.t==='node')[2][k])));
await A.key('z',{ctrlKey:true});
await A.click('Два');await A.key('d',{ctrlKey:true});ok('Ctrl+D копирует',I().filter(i=>i.text==='Два').length===2);
await A.key('Delete');ok('Delete удаляет',I().filter(i=>i.text==='Два').length===1);
await A.tool('Рамка');await A.drag({x:-120,y:-90},{x:120,y:90});await A.type('Рамка 1');const x0=A.node('Один').x;await A.drag({x:-120,y:60},{x:-160,y:60});ok('рамка тянет содержимое',A.node('Один').x!==x0);
await A.click(await A.dot('Два','r'));await A.type('Три');await A.click('Один');await A.key('Delete');ok('стрелки уходят вместе с блоком',!I().some(i=>i.t==='edge'&&(i.a.id&&!A.t.byId(i.a.id))));
// привязка и освобождение
await A.tool('Стрелка');await A.drag({x:0,y:400},{x:200,y:400});const e=sel();
if(A.newer=require('fs').existsSync(repo+'/diagram/templates.json')){await A.click('Два');const id=await A.link('Два','b','Три');await A.check('конец');const E=A.t.byId(id);ok('галочка «конец» отвязывает',!E.b.id&&E.fb);await A.check('середину');ok('галочка «середину» закрепляет',!!E.m);await A.check('конец',false);await A.check('начало');ok('галочка «начало» отвязывает',!E.a.id&&E.fa);}
// портрет в блоке, замок
const im=await A.addImage('data:image/webp;base64,UklGRg==',1200,800);await A.side('Закрепить, чтобы не сдвинуть');await A.tool('Удар');await A.drag({x:im.x+100,y:im.y+100},{x:im.x+200,y:im.y+100});ok('по закреплённой карте удар идёт свободно',!sel().a.id&&!sel().b.id);
await A.btn('Слои');const lay=[...A.d.querySelectorAll('.lay')].find(l=>l.querySelector('[title="Открепить"]'));ok('на вкладке «Слои» есть замок карты',!!lay);lay.querySelector('[title="Открепить"]').click();ok('замок снимается',!im.lock);A.d.querySelector('[data-tab=props]').click();await A.click({x:im.x+30,y:im.y+im.h-20});ok('у картинки есть «Заменить»',!!([...A.d.querySelectorAll('#panel button')].find(b=>b.textContent==='Заменить')));
await A.click({x:-900,y:-700});await A.side('Расставить шаги');ok('«Расставить шаги» ставит номера',I().some(i=>i.st));await A.side('Сбросить');ok('«Сбросить» убирает',!I().some(i=>i.st));
for(const [b,items] of [['Файл',['Новая схема','Мои схемы','Сделать копию схемы','Открыть файл схемы','Скачать файл схемы']],['Скачать',['Картинка PNG','PNG большого размера','Вектор SVG','Прозрачный фон','Файл схемы (открыть потом)']]]){await A.btn(b,A.d.getElementById('top'));const t=[...A.d.querySelectorAll('.menu button')].map(q=>q.textContent);ok('меню «'+b+'»: '+t.join(', '),items.every(i=>t.includes(i)));A.d.querySelector('.menu').remove();}
if(A.newer){await A.btn('Заготовки');const t=[...A.d.querySelectorAll('.dlg .card b')].map(b=>b.textContent);console.log('заготовки:',t.join(', '));}
process.exit()})().catch(e=>{console.error(e.stack.slice(0,500));process.exit(1)});
