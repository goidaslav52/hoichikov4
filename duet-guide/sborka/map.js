const {Resvg}=require('@resvg/resvg-js');const fs=require('fs');const {execSync}=require('child_process');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
<rect width="1200" height="800" fill="#a9c4cf"/>
<path d="M90 120C160 40 330 70 430 60S640 20 760 70s260 20 330 110 50 210 10 330-120 190-260 210-250-40-370 0-250 40-320-60-90-150-70-260-40-170 20-240z" fill="#e6dfca" stroke="#7d8f95" stroke-width="4"/>
<path d="M560 48C540 160 640 200 600 310s40 150-10 250 10 120-20 165C480 745 330 760 260 690 60 640 80 470 70 400S30 190 90 120C160 40 330 70 430 60s90-14 130-12z" fill="#c9d3b4"/>
<path d="M560 48C540 160 640 200 600 310s40 150-10 250 10 120-20 165" fill="none" stroke="#6d6a5a" stroke-width="5" stroke-dasharray="16 10"/>
<path d="M330 70C300 200 380 260 340 380s60 170 20 340" fill="none" stroke="#8db3c4" stroke-width="9" stroke-linecap="round"/>
<path d="M880 90c40 120-60 190-10 300s-40 180 10 300" fill="none" stroke="#8db3c4" stroke-width="9" stroke-linecap="round"/>
<g fill="#b3a988" opacity=".8"><path d="M690 210l22-38 22 38zM722 226l22-38 22 38zM700 250l22-38 22 38zM180 520l22-38 22 38zM212 540l22-38 22 38z"/></g>
<g fill="#333"><circle cx="210" cy="300" r="9"/><circle cx="450" cy="600" r="7"/><circle cx="985" cy="330" r="9"/><circle cx="760" cy="560" r="7"/></g>
<g font-family="Liberation Sans" font-size="26" fill="#333" text-anchor="middle"><text x="210" y="340">Город А</text><text x="985" y="370">Город Б</text></g>
<g font-family="Liberation Sans" font-size="42" fill="#5a5a4a" text-anchor="middle" opacity=".7" letter-spacing="4"><text x="250" y="610">СТРАНА А</text><text x="875" y="665">СТРАНА Б</text></g></svg>`;
fs.writeFileSync('out/map.png',new Resvg(svg).render().asPng());execSync('convert out/map.png -quality 80 out/map.webp');console.log(fs.statSync('out/map.webp').size);
