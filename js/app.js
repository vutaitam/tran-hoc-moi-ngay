(() => {
const $=id=>document.getElementById(id);
const app=$('app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]];} return a;};
const pick=a=>a[Math.random()*a.length|0];
const KW=new Set('def return if elif else for while in and or not break continue True False None pass'.split(' '));
const BI=new Set('print input int float str len range sum max min type append sort round abs insert'.split(' '));
const hl=src=>src.replace(/(#.*$)|("[^"\n]*"?|'[^'\n]*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([^#"'\w]+|.)/gm,(m,c,s,n,w)=>{
  if(c) return '<span class="tc">'+esc(c)+'</span>';
  if(s) return '<span class="ts">'+esc(s)+'</span>';
  if(n) return '<span class="tn">'+n+'</span>';
  if(w) return KW.has(w)?'<span class="tk">'+w+'</span>':BI.has(w)?'<span class="tb">'+w+'</span>':w;
  return esc(m);
});
const chem=s=>esc(s).replace(/([A-Za-z\)\]])(\d+)/g,'$1<sub>$2</sub>').replace(/\)n\b/g,')<sub>n</sub>').replace(/(→|⇌)\{([^}]*)\}/g,(m,ar,cd)=>{ const w=Math.max(1.4,cd.replace(/<[^>]+>/g,'').length*.27); return `<span class="arr" style="min-width:${w}em"><small>${cd}</small><i style="transform:scaleX(${(w/1.05).toFixed(2)})">${ar}</i></span>`; });
const codeBlock=c=>c?(C.chem?`<div class="eq">${chem(c)}</div>`:C.plain?`<div class="verse">${esc(c)}</div>`:`<pre class="code">${hl(c)}</pre>`):'';
const tx=s=>C.chem?chem(s):esc(s);
const inl=s=>C.chem?chem(s):C.plain?esc(s):hl(s);

/* ---------- icons ---------- */
const sv=(s,v,b)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`;
const I={
  user:(s=24)=>sv(s,0,'<circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M4 21c.6-4.4 4-6.6 8-6.6s7.4 2.2 8 6.6z" fill="currentColor"/>'),
  coin:(s=20)=>sv(s,0,'<circle cx="12" cy="12.6" r="10.6" fill="#D98E04"/><circle cx="12" cy="11.4" r="10.2" fill="#FFC83D"/><circle cx="12" cy="11.4" r="6.8" fill="#FFD866" stroke="#E9A10B" stroke-width="1.5"/><path d="M12 7.4l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill="#E9A10B"/><path d="M5.6 7.6a8 8 0 0 1 4.6-4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".75"/>'),
  flame:(s=22,off)=>sv(s,0,`<path d="M12 1.8c1.2 4 6.6 6.2 6.6 12.4a6.6 6.6 0 0 1-13.2 0c0-3.2 1.7-5.3 3.3-6.4 0 2.1 1 3.2 2.1 3.2-1-3.2 0-6.5 1.2-9.2z" fill="${off?'#B8BED3':'#FF8A1F'}"/><path d="M12 11.2c.7 2.1 3.2 3.2 3.2 6.2a3.2 3.2 0 0 1-6.4 0c0-1.7.9-2.8 1.7-3.4 0 1 .5 1.7 1.1 1.7-.4-1.6 0-3.1.4-4.5z" fill="${off?'#DADFEE':'#FFD23F'}"/>`),
  shield:(s=22)=>sv(s,0,'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#5BBBFF" stroke="#1F7FD1" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 7v10M7.7 9.5l8.6 5M16.3 9.5l-8.6 5" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>'),
  bulb:(s=22)=>sv(s,0,'<path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" fill="#FFD23F" stroke="#D39A0E" stroke-width="1.5"/><rect x="8.5" y="18" width="7" height="2.4" rx="1" fill="#8A93B5"/><path d="M10 22h4" stroke="#8A93B5" stroke-width="2" stroke-linecap="round"/><path d="M9.4 7.6a3.4 3.4 0 0 1 3-2.2" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/>'),
  star:(s=24)=>sv(s,0,'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="currentColor"/><path d="M8.6 9.6l2.2-.3" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>'),
  check:(s=24)=>sv(s,0,'<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  cross:(s=24)=>sv(s,0,'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'),
  lock:(s=24)=>sv(s,0,'<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" stroke-width="2.4" fill="none"/>'),
  trophy:(s=24)=>sv(s,0,'<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#FFC83D" stroke="#B57F06" stroke-width="1.4"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" stroke="#B57F06" stroke-width="1.6" fill="none"/><path d="M10.5 13h3v3.5h-3z" fill="#E9A10B"/><rect x="7.5" y="16.5" width="9" height="4" rx="1.2" fill="#8A5A12"/><path d="M9.6 5.4v2.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>'),
  loop:(s=24)=>sv(s,0,'<path d="M4.5 12a7.5 7.5 0 0 1 13.2-4.9M19.5 12a7.5 7.5 0 0 1-13.2 4.9" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M18 3.2v4.2h-4.2M6 20.8v-4.2h4.2" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  book:(s=24)=>sv(s,0,'<path d="M3 5.5C6 4 9 4 12 6c3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v13.5" stroke="currentColor" stroke-width="2"/>'),
  target:(s=24)=>sv(s,0,'<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity=".15"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>'),
  bag:(s=24)=>sv(s,0,'<path d="M4.5 8h15l-1.2 12.5H5.7z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  sound:(s=24,on)=>sv(s,0,`<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>${on?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}`),
  close:(s=24)=>sv(s,0,'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
  books:(s=24)=>sv(s,0,'<rect x="3" y="5" width="5" height="15" rx="1.2" fill="#3B4CCA"/><rect x="9" y="3" width="5" height="17" rx="1.2" fill="#12955F"/><path d="M15.5 6.2l4.6-1.4 3 14.4-4.6 1.4z" fill="#E0592F"/>'),
  flask:(s=24)=>sv(s,0,'<path d="M9 2.5h6M10 2.5v6L4.6 18.4A2 2 0 0 0 6.4 21.5h11.2a2 2 0 0 0 1.8-3.1L14 8.5v-6" fill="#EAF6FF" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M7.2 14h9.6l2.1 4a1.2 1.2 0 0 1-1.1 1.7H6.2a1.2 1.2 0 0 1-1.1-1.7z" fill="#2BD39B"/><circle cx="10.5" cy="17" r="1.1" fill="#fff"/><circle cx="13.6" cy="15.6" r=".8" fill="#fff"/>'),
  quill:(s=24)=>sv(s,0,'<path d="M20.5 3.5C13 4 7.5 9 6 17l1.6.4C9 12 12.5 8.6 17 7c-3 2.4-5.3 5.6-6.6 9.6 3.6-.6 7.3-3.6 9-8.4.6-1.6.9-3.2 1.1-4.7z" fill="#9C4A2F" stroke="#5E2A18" stroke-width="1.3" stroke-linejoin="round"/><path d="M3.5 20.5L7.6 16" stroke="#1B2340" stroke-width="2" stroke-linecap="round"/>'),
  cards:(s=24)=>sv(s,0,'<rect x="6.5" y="3" width="13" height="16" rx="2.5" fill="currentColor" opacity=".35" transform="rotate(8 13 11)"/><rect x="4" y="5" width="13" height="16" rx="2.5" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M7.5 10h6M7.5 13.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  atom:(s=24)=>sv(s,0,'<rect x="3" y="3" width="18" height="18" rx="4.5" fill="#12895C"/><ellipse cx="12" cy="12" rx="6.5" ry="2.6" fill="none" stroke="#fff" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="6.5" ry="2.6" fill="none" stroke="#fff" stroke-width="1.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="6.5" ry="2.6" fill="none" stroke="#fff" stroke-width="1.4" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.7" fill="#FFC83D"/>'),
  bolt:(s=24)=>sv(s,0,'<path d="M13.5 2L4.5 13.5h6L9.5 22l10-12.5h-6.2z" fill="#FFC83D" stroke="#D39A0E" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 6l-3.6 5" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>'),
  wheel:(s=24)=>sv(s,0,'<circle cx="12" cy="12" r="9.5" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M12 12V2.5A9.5 9.5 0 0 1 21.5 12z" fill="#FFC83D"/><path d="M12 12H2.5A9.5 9.5 0 0 1 12 2.5z" fill="#E5484D"/><path d="M12 12v9.5A9.5 9.5 0 0 1 2.5 12z" fill="#12955F"/><path d="M12 12h9.5a9.5 9.5 0 0 1-9.5 9.5z" fill="#3B4CCA"/><circle cx="12" cy="12" r="2.2" fill="#fff" stroke="currentColor" stroke-width="1.5"/>'),
  calc:(s=24)=>sv(s,0,'<rect x="3" y="3" width="18" height="18" rx="4.5" fill="#2B72D6"/><text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">√x</text>'),
  abc:(s=24)=>sv(s,0,'<rect x="3" y="3" width="18" height="18" rx="4.5" fill="#E0592F"/><text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">Aa</text>'),
  pen:(s=24)=>sv(s,0,'<path d="M4 20l1.2-4.6L16.3 4.3a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.5 6.1l3.4 3.4M4 20l4.6-1.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  exam:(s=24)=>sv(s,0,'<rect x="4.5" y="3.5" width="15" height="18" rx="2.5" fill="#fff" stroke="currentColor" stroke-width="1.8"/><rect x="8.5" y="2" width="7" height="3.5" rx="1.2" fill="#E0592F"/><path d="M8 10h8M8 13.5h8M8 17h5" stroke="#9AA3C6" stroke-width="1.6" stroke-linecap="round"/><circle cx="17" cy="17.5" r="3.6" fill="#12955F"/><path d="M15.4 17.5l1.1 1.1 2-2.1" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>'),
  term:(s=24)=>sv(s,0,'<rect x="2.5" y="4" width="19" height="16" rx="3" fill="#1E2442"/><path d="M6.5 9.5l3 2.5-3 2.5M11.5 15h5" stroke="#FFC83D" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  chat:(s=24)=>sv(s,0,'<path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-8.5l-5 4v-4H4A1.5 1.5 0 0 1 2.5 16V6A1.5 1.5 0 0 1 4 4.5z" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="11" r="1.4" fill="currentColor"/><circle cx="12" cy="11" r="1.4" fill="currentColor"/><circle cx="16" cy="11" r="1.4" fill="currentColor"/>'),
  send:(s=24)=>sv(s,0,'<path d="M3.5 11.5L20 4l-6.5 16.5-2.6-6.4z" fill="currentColor"/><path d="M10.9 14.1L20 4" stroke="#fff" stroke-width="1.4" opacity=".6"/>'),
  stop:(s=24)=>sv(s,0,'<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/>'),
  brain:(s=24)=>sv(s,0,'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1V5a3 3 0 0 1 3-1z" fill="#FF9FC2" stroke="#C93D72" stroke-width="1.5" stroke-linejoin="round"/>')
};
function chestSVG(open){
  const bands='<rect x="27" y="{y}" width="7" height="{h}" fill="#F0B21C" stroke="#946A05" stroke-width="1.5"/><rect x="66" y="{y}" width="7" height="{h}" fill="#F0B21C" stroke="#946A05" stroke-width="1.5"/>';
  if(!open) return `<svg class="chest" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="38" ry="5" fill="#000" opacity=".12"/>
    <rect x="16" y="44" width="68" height="42" rx="5" fill="#B5652A" stroke="#6E3712" stroke-width="3"/>
    <path d="M16 47V34Q16 15 50 15Q84 15 84 34V47Z" fill="#D27F3A" stroke="#6E3712" stroke-width="3" stroke-linejoin="round"/>
    ${bands.replace(/\{y\}/g,'16').replace(/\{h\}/g,'69')}
    <path d="M16 47H84" stroke="#6E3712" stroke-width="3"/>
    <rect x="43" y="40" width="14" height="16" rx="3" fill="#FFC83D" stroke="#946A05" stroke-width="2"/><circle cx="50" cy="46.5" r="2.2" fill="#6E3712"/><path d="M50 47v4" stroke="#6E3712" stroke-width="2"/>
    <path d="M23 31Q25 22 40 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/></svg>`;
  return `<svg class="chest" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="cgl"><stop offset="0" stop-color="#FFE58A"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient></defs>
    <circle cx="50" cy="40" r="44" fill="url(#cgl)"/><ellipse cx="50" cy="90" rx="38" ry="5" fill="#000" opacity=".12"/>
    <path d="M18 46L24 14Q50 6 76 14L82 46Z" fill="#C27034" stroke="#6E3712" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 13L28 46M70 13L72 46" stroke="#F0B21C" stroke-width="6"/>
    <path d="M19 45h62v8H19z" fill="#4A2408"/>
    <circle cx="35" cy="46" r="7" fill="#FFC83D" stroke="#D98E04" stroke-width="1.5"/><circle cx="49" cy="42" r="7" fill="#FFD866" stroke="#D98E04" stroke-width="1.5"/><circle cx="63" cy="45" r="7" fill="#FFC83D" stroke="#D98E04" stroke-width="1.5"/>
    <rect x="16" y="49" width="68" height="37" rx="5" fill="#B5652A" stroke="#6E3712" stroke-width="3"/>
    ${bands.replace(/\{y\}/g,'49').replace(/\{h\}/g,'37')}
    <rect x="43" y="54" width="14" height="14" rx="3" fill="#FFC83D" stroke="#946A05" stroke-width="2"/>
    <path d="M50 4v8M28 10l4 6M72 10l-4 6M14 24l7 3M86 24l-7 3" stroke="#FFC83D" stroke-width="3" stroke-linecap="round"/></svg>`;
}

/* ---------- mascot & wardrobe ---------- */
const SKINS={
  indigo:{n:'Chàm Python',p:0,b:'#4757D6',l:'#8592FF',d:'#26318A',belly:'#FFD45C'},
  leaf:{n:'Lá non',p:150,b:'#38A954',l:'#86E096',d:'#1D6B33',belly:'#FFF0A8'},
  mango:{n:'Xoài chín',p:150,b:'#F39A19',l:'#FFD06A',d:'#A65E00',belly:'#FFF3C4'},
  lotus:{n:'Hồng sen',p:180,b:'#E3679A',l:'#FFA9C8',d:'#9C335E',belly:'#FFE6F0'},
  mint:{n:'Bạc hà',p:180,b:'#1CB2A3',l:'#78E8DA',d:'#0B6F66',belly:'#E4FFF9'},
  galaxy:{n:'Thiên hà',p:350,b:'#3D2C82',l:'#8664EA',d:'#170F3D',belly:'#F2C6FF',stars:1},
  gold:{n:'Hoàng kim',p:700,b:'#E6B123',l:'#FFEA94',d:'#8F6606',belly:'#FFF8DD',shine:1},
  sonmai:{n:'Sơn mài',p:0,ex:'epic',b:'#B3261E',l:'#F07A6E',d:'#5E0F0B',belly:'#F2C14E',shine:1},
  rainbow:{n:'Cầu vồng',p:0,ex:'legend',b:'#7C6BFF',l:'#B9AEFF',d:'#3B2C9E',belly:'#FFFFFF',rainbow:1}
};
const ITEMS={
  hat:[['cap','Mũ lưỡi trai',80],['beanie','Mũ len',100],['nonla','Nón lá',120],['phones','Tai nghe',160],['grad','Mũ tốt nghiệp',200],['wizard','Mũ phù thuỷ',300],['khanxep','Khăn xếp',140],['crown','Vương miện',500],['quaithao','Nón quai thao',0,'rare'],['trangnguyen','Mũ trạng nguyên',0,'epic']],
  glasses:[['round','Kính cận',60],['sun','Kính râm',90],['heart','Kính trái tim',120],['pixel','Kính pixel',150],['goggles','Kính bảo hộ',110],['g3d','Kính 3D',0,'rare']],
  neck:[['scarf','Khăn len đỏ',50],['stripe','Khăn sọc',60],['bow','Nơ tím',70],['chain','Dây chuyền {}',250],['flask','Mặt dây bình cầu',180],['khanran','Khăn rằn',0,'rare']]
};
const POWER=[
  {id:'freeze',n:'Khiên giữ chuỗi',p:50,max:2,d:'Hôm nào lỡ quên học, khiên tự giữ chuỗi ngày cho em.'},
  {id:'hints',n:'Bóng đèn gợi ý',p:20,max:5,d:'Loại bớt đáp án sai khi bí. Câu đã dùng gợi ý sẽ được ôn lại sớm.'}
];
const CATS=[['chest','Rương'],['theme','Giao diện'],['hat','Mũ'],['glasses','Kính'],['neck','Phụ kiện'],['skin','Màu da'],['power','Vật phẩm']];
const VB={hat:'34 -34 116 116',glasses:'50 8 84 74',neck:'44 22 96 96',skin:'4 -6 152 162'};

function itemSVG(cat,id,u){
  if(!id) return '';
  if(cat==='hat') return ({
    cap:`<g transform="translate(92 24) rotate(-8)"><path d="M-27 6Q-28-25 0-25Q28-25 27 6Z" fill="#E5484D" stroke="#9E2329" stroke-width="2.5"/><path d="M-10-24Q-6-8-8 5M10-24Q6-8 8 5" stroke="#C7363C" stroke-width="2" fill="none"/><path d="M4 4Q32 0 47 9Q30 15 2 10Z" fill="#C7363C" stroke="#9E2329" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-25" r="3.5" fill="#9E2329"/><path d="M-19-12Q-15-20-8-21" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".5"/></g>`,
    beanie:`<g transform="translate(92 26)"><path d="M-30 4Q-31-27 0-27Q31-27 30 4Z" fill="#2B72D6" stroke="#174A95" stroke-width="2.5"/><path d="M-14-24Q-12-8-13 3M0-27V3M14-24Q12-8 13 3" stroke="#1F5BB0" stroke-width="2" fill="none"/><rect x="-33" y="-3" width="66" height="13" rx="6.5" fill="#FFC83D" stroke="#B57F06" stroke-width="2.5"/><path d="M-24 0v7M-16 0v7M-8 0v7M0 0v7M8 0v7M16 0v7M24 0v7" stroke="#E9A10B" stroke-width="1.6"/><circle cx="0" cy="-30" r="8" fill="#F4F6FF" stroke="#B9C0DA" stroke-width="2"/><path d="M-20-12Q-16-20-8-22" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".4"/></g>`,
    nonla:`<g transform="translate(92 25)"><defs><linearGradient id="st${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCEBB0"/><stop offset="1" stop-color="#D4A94E"/></linearGradient></defs><path d="M-50 8L0-31L50 8Q0 19-50 8Z" fill="url(#st${u})" stroke="#8C6A22" stroke-width="2.5" stroke-linejoin="round"/><path d="M-34-3Q0 5 34-3M-19-15Q0-10 19-15" stroke="#A9832F" stroke-width="1.6" fill="none"/><path d="M-8-24L-30 2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".45"/></g>`,
    phones:`<g transform="translate(92 48)"><path d="M-34 4C-38-42 38-42 34 4" stroke="#2A2F4A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-30-14C-24-34 24-34 30-14" stroke="#58608A" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="-45" y="-9" width="15" height="26" rx="7" fill="#E5484D" stroke="#9E2329" stroke-width="2.5"/><rect x="30" y="-9" width="15" height="26" rx="7" fill="#E5484D" stroke="#9E2329" stroke-width="2.5"/><rect x="-42" y="-4" width="4" height="14" rx="2" fill="#fff" opacity=".45"/><rect x="33" y="-4" width="4" height="14" rx="2" fill="#fff" opacity=".45"/></g>`,
    grad:`<g transform="translate(92 22)"><path d="M-21-2V9Q0 17 21 9V-2Z" fill="#232842" stroke="#0E1122" stroke-width="2.5"/><path d="M0-19L43-6L0 7L-43-6Z" fill="#2E3456" stroke="#0E1122" stroke-width="2.5" stroke-linejoin="round"/><path d="M-24-10L0-17" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".3"/><path d="M0-6L31-3V14" stroke="#FFC83D" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M27 13h7l1.5 10h-10z" fill="#FFC83D" stroke="#B57F06" stroke-width="1.5" stroke-linejoin="round"/><circle cx="0" cy="-6" r="3.4" fill="#FFC83D"/></g>`,
    wizard:`<g transform="translate(92 24) rotate(-6)"><ellipse cx="0" cy="2" rx="40" ry="8.5" fill="#4A2E9E" stroke="#2A1866" stroke-width="2.5"/><path d="M-22 1L4-52Q8-57 11-50L23 1Q0 7-22 1Z" fill="#6A44D0" stroke="#2A1866" stroke-width="2.5" stroke-linejoin="round"/><path d="M-19-6Q0 0 21-6" stroke="#FFC83D" stroke-width="4.5" fill="none"/><path d="M-3-27l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#FFC83D"/><circle cx="8" cy="-38" r="2" fill="#FFE58A"/><circle cx="12" cy="-14" r="1.6" fill="#FFE58A"/><path d="M-12-14L2-44" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".3"/></g>`,
    quaithao:`<g transform="translate(92 22)"><ellipse cx="0" cy="4" rx="46" ry="10" fill="#2A2F4A" stroke="#0E1122" stroke-width="2.5"/><ellipse cx="0" cy="1" rx="30" ry="6" fill="#3D4468"/><path d="M-30-1Q0 6 30-1" stroke="#FFC83D" stroke-width="2" fill="none"/><path d="M-44 7v7M-36 10v7M-26 12v7M-16 13v7M-6 14v7M4 14v7M14 13v7M24 12v7M34 10v7M42 8v7" stroke="#FFC83D" stroke-width="2.2" stroke-linecap="round"/></g>`,
    trangnguyen:`<g transform="translate(92 24)"><ellipse cx="-38" cy="-11" rx="15" ry="6" fill="#1B1F33" stroke="#E9A10B" stroke-width="2" transform="rotate(-14 -38 -11)"/><ellipse cx="38" cy="-11" rx="15" ry="6" fill="#1B1F33" stroke="#E9A10B" stroke-width="2" transform="rotate(14 38 -11)"/><path d="M-24 4Q-26-23 0-25Q26-23 24 4Z" fill="#1B1F33" stroke="#0B0D18" stroke-width="2.5"/><rect x="-26" y="-3" width="52" height="9" rx="4" fill="#E9A10B" stroke="#946A05" stroke-width="2"/><circle cx="0" cy="-13" r="4" fill="#E5484D" stroke="#946A05" stroke-width="1.5"/></g>`,
    khanxep:`<g transform="translate(92 25)"><path d="M-31 7Q-33-17 0-18Q33-17 31 7Q0 13-31 7Z" fill="#2A2F4A" stroke="#0E1122" stroke-width="2.5"/><path d="M-31 1Q0 8 31 1M-29-6Q0 1 29-6M-24-12Q0-6 24-12" stroke="#4F5884" stroke-width="2.2" fill="none"/><path d="M-18-15Q-12-19-4-19" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".35"/></g>`,
    crown:`<g transform="translate(92 22)"><defs><linearGradient id="cg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEC9C"/><stop offset="1" stop-color="#EDAA12"/></linearGradient></defs><path d="M-26 8L-28-17L-13-5L0-23L13-5L28-17L26 8Z" fill="url(#cg${u})" stroke="#946A05" stroke-width="2.5" stroke-linejoin="round"/><rect x="-27" y="3" width="54" height="9" rx="3" fill="#E9A10B" stroke="#946A05" stroke-width="2"/><circle cx="0" cy="7.5" r="3.6" fill="#E5484D"/><circle cx="-15" cy="7.5" r="2.7" fill="#2B72D6"/><circle cx="15" cy="7.5" r="2.7" fill="#12955F"/><circle cx="0" cy="-23" r="2.8" fill="#FFF6D2"/><circle cx="-28" cy="-17" r="2.4" fill="#FFF6D2"/><circle cx="28" cy="-17" r="2.4" fill="#FFF6D2"/></g>`
  })[id]||'';
  if(cat==='glasses') return ({
    round:`<g transform="translate(92 44)"><circle cx="-12" cy="0" r="11.5" fill="rgba(200,230,255,.22)" stroke="#1B2340" stroke-width="3"/><circle cx="12" cy="0" r="11.5" fill="rgba(200,230,255,.22)" stroke="#1B2340" stroke-width="3"/><path d="M-23.5-2L-33-6M23.5-2L33-6" stroke="#1B2340" stroke-width="3" stroke-linecap="round"/><path d="M-18-5q3-3 6-3M6-5q3-3 6-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/></g>`,
    sun:`<g transform="translate(92 44)"><path d="M-28-8H-2Q0 11-15 11Q-28 11-28-8Z" fill="#1B2340" stroke="#0B0F20" stroke-width="2" stroke-linejoin="round"/><path d="M28-8H2Q0 11 15 11Q28 11 28-8Z" fill="#1B2340" stroke="#0B0F20" stroke-width="2" stroke-linejoin="round"/><path d="M-28-8H28" stroke="#0B0F20" stroke-width="3.5" stroke-linecap="round"/><path d="M-28-7L-35-10M28-7L35-10" stroke="#0B0F20" stroke-width="3" stroke-linecap="round"/><path d="M-22-4L-17 5M7-4L12 5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></g>`,
    heart:`<g transform="translate(92 44)"><path d="M-1-1h2M-27-3L-34-7M27-3L34-7" stroke="#D63A7A" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(-13 0) scale(1.3)"><path d="M0 7C-13-1-10-14 0-8C10-14 13-1 0 7Z" fill="rgba(255,111,160,.6)" stroke="#D63A7A" stroke-width="2" stroke-linejoin="round"/></g><g transform="translate(13 0) scale(1.3)"><path d="M0 7C-13-1-10-14 0-8C10-14 13-1 0 7Z" fill="rgba(255,111,160,.6)" stroke="#D63A7A" stroke-width="2" stroke-linejoin="round"/></g><path d="M-21-6l3-2M5-6l3-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`,
    g3d:`<g transform="translate(92 44)"><rect x="-31" y="-11" width="62" height="22" rx="6" fill="#fff" stroke="#1B2340" stroke-width="2.5"/><rect x="-27" y="-7" width="22" height="14" rx="3" fill="#FF4D5E" opacity=".85"/><rect x="5" y="-7" width="22" height="14" rx="3" fill="#33D1E6" opacity=".85"/><path d="M-31-4L-37-8M31-4L37-8" stroke="#1B2340" stroke-width="3" stroke-linecap="round"/></g>`,
    goggles:`<g transform="translate(92 44)"><path d="M-35 0H35" stroke="#2A2F4A" stroke-width="5" stroke-linecap="round"/><rect x="-30" y="-11" width="27" height="21" rx="9" fill="rgba(150,225,255,.38)" stroke="#1FA597" stroke-width="3.5"/><rect x="3" y="-11" width="27" height="21" rx="9" fill="rgba(150,225,255,.38)" stroke="#1FA597" stroke-width="3.5"/><path d="M-3-1h6" stroke="#1FA597" stroke-width="3.5"/><path d="M-24-5l5-3M9-5l5-3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`,
    pixel:`<g transform="translate(92 44)" shape-rendering="crispEdges" fill="#111"><rect x="-32" y="-8" width="64" height="4"/><rect x="-28" y="-4" width="24" height="6"/><rect x="-26" y="2" width="20" height="4"/><rect x="-24" y="6" width="16" height="3"/><rect x="4" y="-4" width="24" height="6"/><rect x="6" y="2" width="20" height="4"/><rect x="8" y="6" width="16" height="3"/><rect x="-24" y="-3" width="4" height="3" fill="#fff"/><rect x="-20" y="0" width="3" height="3" fill="#fff"/><rect x="8" y="-3" width="4" height="3" fill="#fff"/><rect x="12" y="0" width="3" height="3" fill="#fff"/></g>`
  })[id]||'';
  if(cat==='neck') return ({
    scarf:`<g transform="translate(92 73)"><path d="M-29-6Q0 12 29-6L31 3Q0 23-31 3Z" fill="#E5484D" stroke="#9E2329" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 8L23 31L11 33L4 11Z" fill="#D63B40" stroke="#9E2329" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 32l-1 5M17 31.5v5M21 31l1 5" stroke="#9E2329" stroke-width="2" stroke-linecap="round"/><path d="M-19 3Q0 13 19 3" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/></g>`,
    stripe:`<g transform="translate(92 73)"><defs><clipPath id="sc${u}"><path d="M-29-6Q0 12 29-6L31 3Q0 23-31 3Z"/></clipPath></defs><path d="M-29-6Q0 12 29-6L31 3Q0 23-31 3Z" fill="#2B72D6"/><g clip-path="url(#sc${u})" stroke="#fff" stroke-width="5"><path d="M-22-8v30M-10-8v30M2-8v30M14-8v30M26-8v30"/></g><path d="M-29-6Q0 12 29-6L31 3Q0 23-31 3Z" fill="none" stroke="#174A95" stroke-width="2.5" stroke-linejoin="round"/><path d="M-14 8L-24 30L-12 32L-6 11Z" fill="#2B72D6" stroke="#174A95" stroke-width="2.5" stroke-linejoin="round"/><path d="M-21 24l10 2" stroke="#fff" stroke-width="4"/></g>`,
    bow:`<g transform="translate(92 78)"><path d="M0 0L-18-11Q-23 0-18 11Z" fill="#7C4DDB" stroke="#4A2A99" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 0L18-11Q23 0 18 11Z" fill="#7C4DDB" stroke="#4A2A99" stroke-width="2.5" stroke-linejoin="round"/><rect x="-5.5" y="-5.5" width="11" height="11" rx="3" fill="#9B74F0" stroke="#4A2A99" stroke-width="2.5"/><path d="M-15-5l5 2" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/></g>`,
    khanran:`<g transform="translate(92 73)"><defs><pattern id="kr${u}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#1B2340"/><rect width="4" height="4" fill="#F4F6FF"/><rect x="4" y="4" width="4" height="4" fill="#F4F6FF"/></pattern></defs><path d="M-29-6Q0 12 29-6L31 3Q0 23-31 3Z" fill="url(#kr${u})" stroke="#0E1122" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 8L23 31L11 33L4 11Z" fill="url(#kr${u})" stroke="#0E1122" stroke-width="2.5" stroke-linejoin="round"/></g>`,
    flask:`<g transform="translate(92 72)"><path d="M-27-4Q0 15 27-4" stroke="#9AA3C6" stroke-width="2.5" fill="none"/><path d="M-3.5 5h7v6l7.5 13a2 2 0 0 1-1.7 3h-18.6a2 2 0 0 1-1.7-3l7.5-13z" fill="#EAF6FF" stroke="#1B2340" stroke-width="2" stroke-linejoin="round"/><path d="M-6.6 18h13.2l3.3 6a1.2 1.2 0 0 1-1 1.8h-17.8a1.2 1.2 0 0 1-1-1.8z" fill="#2BD39B"/><circle cx="-1.5" cy="21.5" r="1.4" fill="#fff"/><circle cx="2.5" cy="19.8" r=".9" fill="#fff"/></g>`,
    chain:`<g transform="translate(92 72)"><path d="M-27-4Q0 19 27-4" stroke="#E9A10B" stroke-width="3.2" fill="none" stroke-dasharray="3 2"/><circle cx="0" cy="13" r="9.5" fill="#FFC83D" stroke="#946A05" stroke-width="2.2"/><text x="0" y="16.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#946A05">{}</text></g>`
  })[id]||'';
  return '';
}
let MU=0;
function mascot(mood='happy',look,vb){
  look=look||S.eq; const k=SKINS[look.skin]||SKINS.indigo, u='m'+(++MU); const lv= look.lv!=null ? look.lv : levelOf(S.total||0);
  const B='M28 136C18 112 52 106 76 112C104 119 128 108 122 88C117 72 92 78 88 66';
  const eyes= mood==='joy'
    ? '<path d="M71 47q9-11 18 0M95 47q9-11 18 0" stroke="#1B2340" stroke-width="3.8" fill="none" stroke-linecap="round"/>'
    : `<circle cx="80" cy="44" r="10.5" fill="#fff" stroke="${k.d}" stroke-width="2"/><circle cx="104" cy="44" r="10.5" fill="#fff" stroke="${k.d}" stroke-width="2"/>
       <circle cx="81.5" cy="${mood==='sad'?47.5:45.5}" r="5.6" fill="#1B2340"/><circle cx="105.5" cy="${mood==='sad'?47.5:45.5}" r="5.6" fill="#1B2340"/>
       <circle cx="79.4" cy="${mood==='sad'?45:42.6}" r="2.1" fill="#fff"/><circle cx="103.4" cy="${mood==='sad'?45:42.6}" r="2.1" fill="#fff"/>
       ${mood==='sad'?`<path d="M69 31l12 4M115 31l-12 4" stroke="${k.d}" stroke-width="3" stroke-linecap="round"/>`:''}`;
  const mouth= mood==='sad' ? '<path d="M86 66q6-5 12 0" stroke="#1B2340" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : mood==='joy' ? '<path d="M82.5 58q9.5 14 19 0z" fill="#1B2340"/><path d="M87 63.5q5 3.2 10 0" stroke="#FF7FA0" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : '<path d="M85 60q7 7.5 14 0" stroke="#1B2340" stroke-width="3" fill="none" stroke-linecap="round"/>';
  const stars= k.stars ? '<g fill="#fff"><circle cx="44" cy="116" r="1.4"/><circle cx="66" cy="110" r="1"/><circle cx="106" cy="115" r="1.5"/><circle cx="121" cy="95" r="1"/><circle cx="104" cy="28" r="1.3"/><circle cx="72" cy="58" r="1"/><circle cx="113" cy="64" r="1.3"/><circle cx="90" cy="70" r=".9"/></g>' : '';
  const shine= k.shine ? '<g fill="#fff"><path d="M128 20l1.8-5 1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8z"/><path d="M40 98l1.3-3.6 1.3 3.6 3.6 1.3-3.6 1.3-1.3 3.6-1.3-3.6-3.6-1.3z" opacity=".85"/></g>' : '';
  return `<svg class="mascot" viewBox="${vb||'0 -32 160 190'}" aria-hidden="true"><defs>
    <radialGradient id="h${u}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${k.l}"/><stop offset=".6" stop-color="${k.b}"/><stop offset="1" stop-color="${k.d}"/></radialGradient>
    ${k.rainbow?`<linearGradient id="g${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FF5E5E"/><stop offset=".2" stop-color="#FFB443"/><stop offset=".4" stop-color="#FFE34D"/><stop offset=".6" stop-color="#4CD98A"/><stop offset=".8" stop-color="#4DA8FF"/><stop offset="1" stop-color="#9B6BFF"/></linearGradient>`:`<linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${k.l}"/><stop offset=".55" stop-color="${k.b}"/><stop offset="1" stop-color="${k.d}"/></linearGradient>`}
    <radialGradient id="au${u}"><stop offset=".45" stop-color="#FFE58A" stop-opacity=".9"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient></defs>
    ${lv>=5?`<circle cx="92" cy="46" r="52" fill="url(#au${u})" class="aura"/>`:''}
    <ellipse cx="74" cy="152" rx="54" ry="6.5" fill="#000" opacity=".1"/>
    <path d="M17 134Q21 153 38 157Q32 146 39 134Z" fill="url(#g${u})" stroke="${k.d}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${B}" fill="none" stroke="${k.d}" stroke-width="27" stroke-linecap="round"/>
    <path d="${B}" fill="none" stroke="url(#g${u})" stroke-width="21.5" stroke-linecap="round"/>
    <path d="${B}" fill="none" stroke="${k.belly}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2.5 9" transform="translate(2 4)" opacity=".9"/>
    <path d="${B}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="translate(-3 -5)" opacity=".28"/>
    <ellipse cx="92" cy="48" rx="33" ry="28" fill="url(#h${u})" stroke="${k.d}" stroke-width="3"/>
    <ellipse cx="79" cy="31" rx="11" ry="5" fill="#fff" opacity=".35" transform="rotate(-18 79 31)"/>
    ${stars}
    <ellipse cx="68" cy="57" rx="5.6" ry="3.6" fill="#FF7FA0" opacity=".55"/><ellipse cx="116" cy="57" rx="5.6" ry="3.6" fill="#FF7FA0" opacity=".55"/>
    ${eyes}${mouth}
    ${lv>=4?`<path d="M64 58q-16 1-28 13M66 63q-12 4-20 15" stroke="${k.d}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M120 58q16 1 28 13M118 63q12 4 20 15" stroke="${k.d}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:''}
    ${lv>=3?`<path d="M77 25q-6-13 2-19q0 9 6 15z" fill="#FFD866" stroke="${k.d}" stroke-width="2" stroke-linejoin="round"/><path d="M107 25q6-13-2-19q0 9-6 15z" fill="#FFD866" stroke="${k.d}" stroke-width="2" stroke-linejoin="round"/>`:''}
    ${itemSVG('neck',look.neck,u)}${itemSVG('glasses',look.glasses,u)}${itemSVG('hat',look.hat,u)}${shine}${lv>=5?'<g fill="#FFE58A"><path d="M30 30l1.6-4.4 1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6z"/><path d="M140 60l1.3-3.6 1.3 3.6 3.6 1.3-3.6 1.3-1.3 3.6-1.3-3.6-3.6-1.3z"/></g>':''}
  </svg>`;
}

/* ---------- state ---------- */
/* ---------- tài khoản trên thiết bị: mỗi tài khoản một kho dữ liệu riêng ---------- */
const BASE_KEY='tran-code-v1', ACC_KEY='tran-acc-v1', GOAL=40, H=3600000;
let ACC={cur:null,users:{}}; try{ const a=JSON.parse(localStorage.getItem(ACC_KEY)||'null'); if(a&&a.users) ACC=a; }catch(e){}
const accSave=()=>{ try{ localStorage.setItem(ACC_KEY,JSON.stringify(ACC)); }catch(e){} };
const keyFor=n=>n?BASE_KEY+':u:'+n:BASE_KEY;
const KEY= ACC.cur&&ACC.users[ACC.cur] ? keyFor(ACC.cur) : BASE_KEY;
const curUser= KEY===BASE_KEY ? null : ACC.cur;
const LV=[0,150,500,1200,2500,5000];
const LVN=['Trăn con','Trăn tập sự','Trăn chăm chỉ','Trăn thông thái','Trăn Trạng nguyên','Rồng Trăn'];
const LVD=['','Trăn bắt đầu lớn nhanh!','Trăn ngày càng chăm chỉ!','Trăn mọc sừng rồng!','Trăn có râu rồng oai phong!','Trăn hoá rồng, toả hào quang vàng!'];
const levelOf=t=>{ let l=0; LV.forEach((v,i)=>{ if(t>=v) l=i; }); return l; };
const THEMES={
  indigo:{n:'Chàm Trăn',p:0,sw:['#EEF1F8','#3B4CCA','#FFC83D']},
  lacquer:{n:'Sơn mài',p:300,sw:['#F6EBDD','#B3261E','#E9A10B']},
  ocean:{n:'Đại dương',p:300,sw:['#E6F4F7','#0F7C9A','#5EE1D4']},
  bamboo:{n:'Rừng tre',p:300,sw:['#EEF4E6','#3E8E3A','#B6D96C']},
  night:{n:'Đêm sao',p:500,sw:['#161033','#8C7BFF','#FFE58A']}
};
const DECO={
  indigo:['<svg viewBox="0 0 48 48"><path d="M24 4l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="#FFC83D" opacity=".75"/></svg>','<svg viewBox="0 0 48 48"><rect x="8" y="10" width="14" height="28" rx="2" fill="#3B4CCA" opacity=".55"/><rect x="24" y="8" width="14" height="30" rx="2" fill="#12955F" opacity=".55"/><path d="M6 40h36" stroke="#9AA3C6" stroke-width="3" stroke-linecap="round"/></svg>'],
  lacquer:['<svg viewBox="0 0 48 60"><path d="M24 2v8" stroke="#946A05" stroke-width="2"/><ellipse cx="24" cy="28" rx="16" ry="18" fill="#D63B30"/><path d="M12 22h24M10 30h28M12 38h24" stroke="#F2C14E" stroke-width="1.6" opacity=".8"/><rect x="18" y="8" width="12" height="4" rx="1" fill="#E9A10B"/><rect x="18" y="44" width="12" height="4" rx="1" fill="#E9A10B"/><path d="M24 48v10" stroke="#E9A10B" stroke-width="2"/></svg>','<svg viewBox="0 0 56 40"><path d="M28 34C20 24 18 12 28 4c10 8 8 20 0 30z" fill="#F7A6B9"/><path d="M28 34C18 30 8 22 8 12c10 0 18 10 20 22zM28 34c10-4 20-12 20-22-10 0-18 10-20 22z" fill="#EE7F9D"/><path d="M6 36h44" stroke="#3E8E3A" stroke-width="3" stroke-linecap="round" opacity=".6"/></svg>'],
  ocean:['<svg viewBox="0 0 56 36"><path d="M6 18c8-12 26-14 36 0-10 14-28 12-36 0z" fill="#FF9B54"/><path d="M42 18l10-8v16z" fill="#FF7A3D"/><circle cx="16" cy="16" r="2.5" fill="#1B2340"/><path d="M22 10c2 4 2 12 0 16" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></svg>','<svg viewBox="0 0 40 48"><circle cx="20" cy="36" r="8" fill="none" stroke="#5EC6E8" stroke-width="2.5"/><circle cx="10" cy="18" r="5" fill="none" stroke="#5EC6E8" stroke-width="2"/><circle cx="28" cy="10" r="4" fill="none" stroke="#5EC6E8" stroke-width="2"/></svg>'],
  bamboo:['<svg viewBox="0 0 40 64"><rect x="16" y="2" width="8" height="60" rx="3" fill="#6FB24A"/><path d="M15 18h10M15 36h10M15 52h10" stroke="#3E8E3A" stroke-width="2.5"/><path d="M24 20c10-6 14-4 14-4-4 6-10 8-14 6zM16 38c-10-6-14-4-14-4 4 6 10 8 14 6z" fill="#8BC34A"/></svg>','<svg viewBox="0 0 48 40"><path d="M6 34C10 14 30 4 44 6c-2 16-18 28-38 28z" fill="#8BC34A"/><path d="M8 32C20 22 30 14 40 10" stroke="#3E8E3A" stroke-width="2" fill="none"/></svg>'],
  night:['<svg viewBox="0 0 48 48"><path d="M30 6a18 18 0 1 0 12 30A15 15 0 0 1 30 6z" fill="#FFE58A"/></svg>','<svg viewBox="0 0 48 48"><path d="M24 6l3.5 10.5L38 20l-10.5 3.5L24 34l-3.5-10.5L10 20l10.5-3.5z" fill="#FFE58A" opacity=".85"/><circle cx="40" cy="38" r="2.5" fill="#fff"/><circle cx="8" cy="40" r="1.8" fill="#fff"/></svg>']
};
const applyTheme=()=>{ document.documentElement.dataset.skin=S.theme||'indigo'; };
let S={coins:0,total:0,streak:0,lastDay:'',todayCoins:0,todayDate:'',days:[],done:{},boss:{},srs:{},draft:{},sound:true,own:{},eq:{skin:'indigo',hat:null,glasses:null,neck:null},freeze:0,hints:2,q:null,theme:'indigo',flash:{},spinDate:'',lvSeen:0};
try{ const old=JSON.parse(localStorage.getItem(KEY)||'{}');
  if(old.coins==null && old.xp!=null){ old.coins=old.xp; old.total=old.xp; old.todayCoins=old.todayXp||0; }
  Object.assign(S,old); }catch(e){}
S.eq=Object.assign({skin:'indigo',hat:null,glasses:null,neck:null},S.eq||{}); S.days=S.days||[];
const save=()=>{ if(window.__noSave) return; try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} };
S.flash=S.flash||{}; if(S.lvSeen==null) S.lvSeen=levelOf(S.total||0);
const COURSES={
  ls2:{id:'ls2',n:'Lịch sử & Địa lí 9',lb:'Sử Địa · cuối kì I',s:'Ôn thi cuối kì I',units:LSDL_CK,chem:false,plain:true,mode:'lsdl',pfx:'ls2:',ic:'book',cdh:'Cuối học kì I · Năm học 2026–2027',cds:'THCS Giảng Võ · Sử Bài 6, 7; Địa Bài 10, 12. Đề 60 phút, 100% trắc nghiệm. Mỗi chủ đề có thẻ nhớ, mẹo nhớ nhanh và bài luyện nhiều dạng; học lần lượt từ trên xuống.',note:'Soạn theo hướng dẫn ôn tập cuối HK I của trường, nội dung bám sách Kết nối tri thức. Số liệu và tên địa danh nên đối chiếu thêm với sách giáo khoa và vở ghi. Đề thử do app biên soạn, tự canh 60 phút; app chữa và lặp câu sai để học, không chấm theo thang điểm thi chính thức.',greet:'Ôn Sử và Địa cho kì thi cuối kì nào!',sub:'Mốc lịch sử, bản đồ giao thông và vùng núi phía Bắc · cuối HK I.',dcv:'LSDL_DC2',dct:'Đề cương cuối HK I · Lịch sử & Địa lí 9',dci:'THCS Giảng Võ · 2026–2027. Thời gian 60 phút, 100% trắc nghiệm (chọn đáp án đúng và đúng/sai). Phạm vi: Sử Bài 6, 7; Địa Bài 10, 12.',dcn:'Thẻ nhớ đầu mỗi chủ đề nhắc lại mốc và số liệu trọng tâm; các bài luyện có phần giải thích.',subj:'Lịch sử & Địa lí 9 (Kết nối tri thức), ôn cuối HK I: Sử Bài 6 hoạt động của Nguyễn Ái Quốc và sự thành lập Đảng Cộng sản Việt Nam (1918–1930), Bài 7 phong trào cách mạng Việt Nam 1930–1939; Địa Bài 10 dịch vụ, Bài 12 vùng Trung du và miền núi phía Bắc. Hướng dẫn từng bước, không làm hộ'},
  hk2:{id:'hk2',n:'KHTN 9',lb:'KHTN · cuối kì I',s:'Ôn thi cuối kì I',units:KHTN_CK,chem:true,plain:true,mode:'khtn',pfx:'hk2:',ic:'atom',cdh:'Cuối học kì I · Năm học 2026 – 2027',cds:'Theo hướng dẫn ôn tập KHTN 9: Lí Bài 8 (Thấu kính), Hoá Bài 20 (Hợp kim, gang, thép), Sinh Bài 38 (Nucleic acid và gene). Mở sẵn tất cả, học theo thứ tự em thích.',note:'Đề thi: 60 phút, 100% trắc nghiệm theo 3 dạng (nhiều lựa chọn, đúng/sai, trả lời ngắn). Câu hỏi tính toán được máy đổi số mỗi lần; các bài đều có thẻ nhớ và mẹo nhớ nhanh. Hãy đối chiếu thêm với sách giáo khoa và vở ghi.',greet:'Vào phòng ôn KHTN cuối kì nào!',sub:'Thấu kính, hợp kim – gang – thép, DNA và gene · cuối HK I.',dcv:'KHTN_DC2',dct:'Đề cương cuối HK I · KHTN 9',dci:'Thời gian 60 phút. 100% trắc nghiệm theo 3 dạng: nhiều lựa chọn, đúng/sai, trả lời ngắn. Phạm vi: Vật lí Bài 8; Hoá học Bài 20; Sinh học Bài 38.',dck:'Thấu kính hội tụ: 1/f = 1/d + 1/d′ · A′B′/AB = d′/d · FF′ = 2f\nẢnh thật: d′ = d.f/(d − f) · Ảnh ảo (hội tụ): d′ = d.f/(f − d) · Phân kì: d′ = d.f/(d + f)\nGang: 2–5% C · Thép: dưới 2% C · Fe2O3 + 3CO → 2Fe + 3CO2\nDNA: A = T, G = C · N = 2A + 2G · L = (N/2).3,4 Å · H = 2A + 3G · chu kì xoắn = N/20',dcn:'Mỗi câu lí thuyết cũng có trong bộ thẻ ghi nhớ ở đầu từng chặng.',subj:'Khoa học tự nhiên 9 (Kết nối tri thức), ôn cuối HK I: Vật lí Bài 8 thấu kính, Hoá học Bài 20 tách kim loại và hợp kim (gang, thép), Sinh học Bài 38 nucleic acid và gene. Hướng dẫn từng bước, không làm hộ'},
  ls:{id:'ls',n:'Lịch sử & Địa lí 9',lb:'Sử Địa · giữa kì I',s:'Ôn thi giữa kì I',units:LSDL_HK,chem:false,plain:true,mode:'lsdl',pfx:'ls:',ic:'book',cdh:'Giữa học kì I · Năm học 2026–2027',cds:'THCS Giảng Võ · Sử Bài 2, 3; Địa Bài 3, 5. Đề 60 phút, 40 câu: 20 Sử + 20 Địa, gồm chọn đáp án và đúng/sai. Chọn chủ đề rồi học lần lượt.',note:'Theo đề cương trường và số liệu Địa lí 2024 của giáo viên. Mỗi chủ đề có thẻ nhớ, bài luyện và đề cương hỏi–đáp. Đề thử do app biên soạn, tự canh 60 phút; app chữa và lặp câu sai để học, không chấm theo thang điểm thi chính thức.'},
  hk:{id:'hk',n:'KHTN 9',lb:'KHTN · giữa kì I',s:'Ôn thi học kì',units:KHTN_HK,chem:true,plain:true,mode:'khtn',pfx:'hk:',ic:'atom',cdh:'Giữa học kì I · Năm học 2026 – 2027',cds:'Theo đề cương ôn tập KHTN 9: Bài 4, 5, 19, 37. Mở sẵn tất cả, học theo thứ tự em thích.',note:'Đề thi: 60 phút, 100% trắc nghiệm theo 3 dạng (nhiều lựa chọn, đúng/sai, trả lời ngắn). Lí thuyết và bài tập soạn theo đề cương; số liệu bài tập được máy đổi mới mỗi lần.'},
  py:{id:'py',n:'Python',s:'Tin học 10',units:UNITS,chem:false,plain:false,mode:'py',pfx:'',ic:'term',gl:['>_','x = 5','input()','if :','for i','while','[ ]','def'],note:'Nội dung bám phần lập trình Python của Tin học 10.'},
  hoa:{id:'hoa',n:'Hoá học 9',s:'KHTN 9',units:HOA,chem:true,plain:true,mode:'chem',pfx:'hoa:',ic:'flask',note:'Nội dung bám phần Hoá học của Khoa học tự nhiên 9 (chương trình 2018).'},
  van:{id:'van',n:'Ngữ văn 9',s:'Kết nối tri thức',units:VAN,chem:false,plain:true,mode:'van',pfx:'van:',ic:'quill',note:'Bám các thể loại, tác phẩm và kiến thức tiếng Việt trọng tâm của Ngữ văn 9 cùng dạng bài thi vào lớp 10. Ngữ liệu trích dẫn là ca dao và văn học trung đại.'},
  on10:{id:'on10',g10:true,n:'Ôn thi vào 10',s:'Ngữ văn',units:ON10,chem:false,plain:true,mode:'van',pfx:'on10:',ic:'exam',note:'Hệ thống lí thuyết và dạng bài theo cấu trúc ôn thi vào 10 môn Ngữ văn. Ví dụ là ca dao, văn học trung đại hoặc ngữ liệu do app tự soạn.'}
};
let C=COURSES[S.course]||COURSES.py;
const inCourse=(id,c=C)=> c.pfx ? id.startsWith(c.pfx) : !/^[a-z0-9]+:/.test(id);
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dk(new Date());
const yesterday=()=>{const d=new Date(); d.setDate(d.getDate()-1); return dk(d);};
const streakNow=()=> (S.lastDay===today()||S.lastDay===yesterday()) ? S.streak : 0;
const todayCoins=()=> S.todayDate===today()? S.todayCoins : 0;
const owns=(cat,id)=> (cat==='skin'&&id==='indigo') || (cat==='theme'&&id==='indigo') || !!S.own[cat+'_'+id];

/* toasts (queued, top of screen) */
const TQ=[]; let tBusy=false;
function toast(msg,icon){ TQ.push([msg,icon]); if(!tBusy) nextToast(); }
function nextToast(){ const it=TQ.shift(); if(!it){ tBusy=false; return; } tBusy=true;
  const el=document.createElement('div'); el.className='toast'; el.innerHTML=(it[1]?I[it[1]](20):'')+'<span>'+esc(it[0])+'</span>';
  document.body.appendChild(el); setTimeout(()=>{ el.classList.add('out'); setTimeout(()=>{ el.remove(); nextToast(); },260); },2100); }

function addCoins(n){
  const t=today();
  if(S.todayDate!==t){ S.todayDate=t; S.todayCoins=0; }
  if(S.lastDay!==t){
    S.streak = S.lastDay===yesterday() ? S.streak+1 : 1; S.lastDay=t;
    if(!S.days.includes(t)){ S.days.push(t); S.days=S.days.slice(-60); }
    const ms={3:20,7:50,14:100,30:200,60:300,100:500}[S.streak];
    if(ms){ n+=ms; toast(`Chuỗi ${S.streak} ngày! Thưởng ${ms} vàng`,'flame'); }
  }
  const before=S.todayCoins; S.coins+=n; S.total+=n; S.todayCoins+=n;
  if(before<GOAL && S.todayCoins>=GOAL){ S.coins+=10; S.total+=10; S.todayCoins+=10; toast('Đạt mục tiêu hôm nay! Thưởng 10 vàng','coin'); }
  const lv=levelOf(S.total); if(lv>(S.lvSeen||0)){ S.lvSeen=lv; S.pendingLv=lv; if(screen==='home') setTimeout(()=>{ if(S.pendingLv!=null&&screen==='home'){ const v=S.pendingLv; S.pendingLv=null; save(); levelUp(v); } },900); }
  save();
}
function levelUp(lv){
  const m=document.createElement('div'); m.className='modal lvup';
  m.innerHTML=`<div class="mcard"><div class="lvburst">${mascot('joy')}</div><div class="lvtag">Cấp ${lv+1}</div><h3>${LVN[lv]}</h3><p>${LVD[lv]}</p><button class="btn" id="lvok">Tuyệt vời!</button></div>`;
  document.body.appendChild(m); confetti(); tone('done'); m.querySelector('#lvok').onclick=()=>{ m.remove(); if(screen==='home') home(); };
}
(function guardStreak(){
  if(!S.lastDay || !S.streak) return;
  const gap=Math.round((new Date(today()+'T00:00:00')-new Date(S.lastDay+'T00:00:00'))/864e5)-1;
  if(gap>=1 && S.freeze>=gap){ S.freeze-=gap; S.lastDay=yesterday(); save(); setTimeout(()=>toast(`Khiên đã giữ chuỗi ${S.streak} ngày cho em!`,'shield'),600); }
})();

/* daily quests */
const QPOOL=[
  {id:'l1',t:'Hoàn thành 1 bài học',m:'lessons',g:1,r:10,ic:'books'},
  {id:'l2',t:'Hoàn thành 2 bài học',m:'lessons',g:2,r:20,ic:'books'},
  {id:'c10',t:'Trả lời đúng 10 câu',m:'correct',g:10,r:10,ic:'check'},
  {id:'c20',t:'Trả lời đúng 20 câu',m:'correct',g:20,r:20,ic:'check'},
  {id:'k5',t:'Đúng 5 câu liên tiếp',m:'combo',g:5,r:15,ic:'flame'},
  {id:'p1',t:'Làm 1 bài không sai câu nào',m:'perfect',g:1,r:20,ic:'star'},
  {id:'r1',t:'Hoàn thành 1 lượt ôn tập',m:'review',g:1,r:15,ic:'brain'},
  {id:'f1',t:'Chơi 1 lượt Tia chớp 60 giây',m:'flash',g:1,r:15,ic:'bolt'}
];
function quests(){
  const t=today();
  if(!S.q||S.q.date!==t){
    let h=7; for(const ch of t) h=(h*31+ch.charCodeAt(0))>>>0;
    const rnd=()=>{ h=(h*1103515245+12345)>>>0; return h/4294967296; };
    const anyDone=Object.keys(S.done).length>0;
    const ls=QPOOL.filter(q=>q.m==='lessons'), ot=QPOOL.filter(q=>q.m!=='lessons'&&(anyDone||(q.m!=='review'&&q.m!=='flash')));
    const a=ls[rnd()*ls.length|0], rest=ot.map(q=>[rnd(),q]).sort((x,y)=>x[0]-y[0]).slice(0,2).map(x=>x[1]);
    S.q={date:t,ids:[a.id,...rest.map(q=>q.id)],p:{},claimed:[]}; save();
  }
  return S.q;
}
function bump(m,v=1,isMax){
  const q=quests(); q.p[m]= isMax ? Math.max(q.p[m]||0,v) : (q.p[m]||0)+v;
  q.ids.forEach(id=>{ const d=QPOOL.find(x=>x.id===id);
    if(d&&d.m===m&&q.p[m]>=d.g&&!q.claimed.includes(id)){ q.claimed.push(id); addCoins(d.r); toast(`Xong nhiệm vụ: ${d.t} · +${d.r} vàng`,'coin'); } });
  save();
}

/* spaced repetition */
const GAP=[0,4,24,72,168,384,840];
function srs(id,ok){ const cur=S.srs[id]; const box= ok ? Math.min(6,(cur?cur.box:1)+1) : 1; S.srs[id]={box,due:Date.now()+GAP[box]*H}; save(); }
const due=()=>Object.entries(S.srs).filter(([,v])=>v.due<=Date.now()).sort((a,b)=>a[1].due-b[1].due).map(([id])=>id);
const getQ=id=>{ const c=Object.values(COURSES).find(c=>inCourse(id,c)); if(!c) return undefined; const rest=id.slice(c.pfx.length); if(rest.startsWith('g-')){ const nm=rest.slice(2).split('~')[0]; return GEN[nm]?GEN[nm]():undefined; } const [u,l,i]=rest.split('-').map(Number); return c.units[u]?.lessons[l]?.qs?.[i]; };
const nodesOf=(c=C)=>{ const a=[]; c.units.forEach((u,ui)=>{ u.lessons.forEach((_,li)=>a.push({u:ui,l:li})); if(u.boss) a.push({u:ui,boss:true}); }); return a; };
const isDone=(n,c=C)=> n.boss ? !!S.boss[c.pfx+n.u] : !!S.done[c.pfx+n.u+'-'+n.l];
const frontier=(c=C)=>{ const N=nodesOf(c), i=N.findIndex(n=>!c.units[n.u].free&&!isDone(n,c)); return i<0?N.length:i; };
function nodeStates(c=C){ const N=nodesOf(c), st=N.map(n=>isDone(n,c)?'done':'locked'); const m=frontier(c); if(m<N.length) st[m]='cur';
  c.units.forEach((u,ui)=>{ if(!u.free) return; const i=N.findIndex((n,j)=>n.u===ui&&st[j]!=='done'); if(i>=0) st[i]='cur'; }); return {N,st}; }
const dueC=()=>due().filter(id=>inCourse(id));
const lessonsDone=(c=C)=>Object.keys(S.done).filter(k=>inCourse(k,c)).length;
const lessonsTotal=c=>c.units.reduce((s,u)=>s+u.lessons.length,0);

/* ---------- AI tutor (optional) ---------- */
let sample=null, screen='home';
(async()=>{ try{ if(window.claude&&typeof claude.use==='function'){ sample=await claude.use('sample'); if(sample&&screen==='boss') bossButton(); } }catch(e){} })();
const aiErr=e=>{ const c=e&&e.code; if(c==='not_granted'){ sample=null; return 'Gia sư AI chưa được cho phép trong lần mở này.'; } if(c==='rate_limited') return 'Gia sư đang bận, thử lại sau ít phút nhé.'; if(c==='cancelled') return ''; return 'Chưa kết nối được gia sư, thử lại sau nhé.'; };
const md=t=>esc(t).replace(/```(?:python)?\n?([\s\S]*?)```/g,(m,c)=>'<pre>'+c+'</pre>').replace(/`([^`\n]+)`/g,'<code class="inl">$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>').replace(/<pre>([\s\S]*?)<\/pre>/g,(m,c)=>'<pre>'+c.replace(/<br>/g,'\n')+'</pre>');

/* ---------- sound & fx ---------- */
let actx;
function tone(kind){
  if(!S.sound) return;
  const seq={ok:[[660,.1],[990,.16]],bad:[[311,.14],[233,.22]],done:[[523,.11],[659,.11],[784,.11],[1047,.32]],tap:[[880,.04]],coin:[[1319,.07],[1760,.18]],buy:[[784,.08],[988,.08],[1319,.22]]}[kind];
  try{ actx=actx||new (window.AudioContext||window.webkitAudioContext)(); let t=actx.currentTime;
    for(const [f,d] of seq){ const o=actx.createOscillator(), g=actx.createGain(); o.type= kind==='coin'?'square':'triangle'; o.frequency.value=f;
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(kind==='tap'?.05:kind==='coin'?.06:.2,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t+d+.03); t+=d*.85; } }catch(e){}
}
const buzz=p=>{ try{ navigator.vibrate&&navigator.vibrate(p); }catch(e){} };
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(){
  if(reduced()) return;
  const box=document.createElement('div'); box.className='confetti'; const cols=['#3B4CCA','#FFC83D','#12955F','#E0592F','#7C4DDB','#2B72D6','#C93D72'];
  for(let i=0;i<70;i++){ const s=document.createElement('i'); s.style.left=Math.random()*100+'%'; s.style.background=cols[i%cols.length];
    s.style.animationDelay=Math.random()*.5+'s'; s.style.animationDuration=1.6+Math.random()*1.3+'s'; s.style.setProperty('--dx',(Math.random()*180-90)+'px'); box.appendChild(s); }
  document.body.appendChild(box); setTimeout(()=>box.remove(),3500);
}
function burst(el,n=14){
  if(reduced()||!el) return; const r=el.getBoundingClientRect();
  for(let i=0;i<n;i++){ const c=document.createElement('div'); c.className='fly'; c.innerHTML=I.coin(24);
    c.style.left=(r.left+r.width/2-12)+'px'; c.style.top=(r.top+r.height/2-12)+'px';
    const a=Math.random()*Math.PI*2, d=50+Math.random()*90; c.style.setProperty('--x',Math.cos(a)*d+'px'); c.style.setProperty('--y',(Math.sin(a)*d-70)+'px');
    c.style.animationDelay=Math.random()*.15+'s'; document.body.appendChild(c); setTimeout(()=>c.remove(),1400); }
}

/* ---------- home: learn / quests / shop ---------- */
let tab='learn', SH={cat:'chest',sel:null};
function cheapest(){ let m=120; for(const c of ['hat','glasses','neck']) ITEMS[c].forEach(([id,,p,ex])=>{ if(!ex&&!owns(c,id)) m=Math.min(m,p); }); Object.entries(SKINS).forEach(([id,s])=>{ if(!s.ex&&!owns('skin',id)) m=Math.min(m,s.p); }); Object.entries(THEMES).forEach(([id,t])=>{ if(!owns('theme',id)) m=Math.min(m,t.p); }); return m; }
/* ---------- đăng nhập, hồ sơ, sao lưu ---------- */
const cleanName=s=>String(s||'').trim().replace(/\s+/g,' ');
const hashPin=async(name,pin,salt,scheme)=>{
  const s=salt+'|'+name+'|'+pin;
  if(scheme!=='fnv'){ try{ if(window.crypto&&crypto.subtle){ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)); return 'sha:'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); } }catch(e){} }
  let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return 'fnv:'+(h>>>0).toString(16);
};
const userName=()=> curUser&&ACC.users[curUser] ? ACC.users[curUser].name : '';
const avatarHTML=(n,big)=>`<span class="avt${big?' big':''}" aria-hidden="true">${n?esc(n.trim().charAt(0).toUpperCase()):I.user(big?34:20)}</span>`;
function modalShell(inner,cls=''){
  document.querySelector('.modal.auth')?.remove();
  const m=document.createElement('div'); m.className='modal auth'; m.innerHTML=`<div class="mcard acard ${cls}" role="dialog" aria-modal="true">${inner}</div>`;
  m.addEventListener('pointerdown',e=>{ if(e.target===m) m.remove(); });
  document.body.appendChild(m); return m;
}
const reloadClean=()=>{ window.__noSave=true; location.reload(); };
function openAuth(mode='in'){
  const hasGuest=!!localStorage.getItem(BASE_KEY), up=mode==='up';
  const m=modalShell(`<div class="atabs"><button data-m="in" class="${up?'':'on'}">Đăng nhập</button><button data-m="up" class="${up?'on':''}">Tạo tài khoản</button></div>
    <label class="afl">Tên tài khoản<input id="aName" class="tin ct" autocomplete="username" maxlength="24" placeholder="ví dụ: minh_anh"></label>
    <label class="afl">Mã PIN (ít nhất 4 ký tự)<input id="aPin" class="tin ct" type="password" autocomplete="${up?'new-password':'current-password'}" maxlength="32"></label>
    ${up?`<label class="achk"><input type="checkbox" id="aMig" ${hasGuest?'checked':'disabled'}> Chuyển tiến độ đang có trên máy này vào tài khoản mới</label>`:''}
    <div class="aerr" id="aErr" role="alert"></div>
    <button class="btn" id="aGo">${up?'Tạo tài khoản':'Đăng nhập'}</button>
    <p class="anote">Tài khoản được lưu ngay trên thiết bị này, mỗi tài khoản có tiến độ riêng. Muốn học tiếp trên máy khác, dùng "Sao lưu tiến độ" trong hồ sơ.</p>
    <button class="linkbtn" id="aX">Đóng</button>`);
  m.querySelectorAll('.atabs button').forEach(b=>b.onclick=()=>openAuth(b.dataset.m));
  m.querySelector('#aX').onclick=()=>m.remove();
  const err=t=>{ m.querySelector('#aErr').textContent=t; buzz&&buzz(20); };
  const go=async()=>{
    const name=cleanName(m.querySelector('#aName').value), pin=m.querySelector('#aPin').value, key=name.toLowerCase();
    if(name.length<2||name.length>24||!/^[\p{L}\p{N} _.\-]+$/u.test(name)) return err('Tên dài 2–24 ký tự, chỉ gồm chữ, số, dấu cách, gạch dưới, gạch ngang hoặc dấu chấm.');
    if(pin.length<4) return err('Mã PIN cần ít nhất 4 ký tự.');
    const btn=m.querySelector('#aGo'); btn.disabled=true;
    try{
      if(!up){
        const u=ACC.users[key]; if(!u){ btn.disabled=false; return err('Chưa có tài khoản này. Chọn "Tạo tài khoản" nhé.'); }
        const h=await hashPin(name,pin,u.salt,u.hash.startsWith('fnv:')?'fnv':'sha');
        if(h!==u.hash){ btn.disabled=false; return err('Sai mã PIN, thử lại nhé.'); }
      } else {
        if(ACC.users[key]){ btn.disabled=false; return err('Tên này đã có người dùng trên máy. Hãy đăng nhập hoặc chọn tên khác.'); }
        const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
        ACC.users[key]={name,salt,hash:await hashPin(name,pin,salt),created:Date.now()};
        if(m.querySelector('#aMig')?.checked){ try{ const g=localStorage.getItem(BASE_KEY); if(g) localStorage.setItem(keyFor(key),g); }catch(e){} }
      }
      save(); ACC.cur=key; accSave(); try{ navigator.storage?.persist?.(); }catch(e){}
      reloadClean();
    }catch(e){ btn.disabled=false; err('Có lỗi khi lưu tài khoản, thử lại nhé.'); }
  };
  m.querySelector('#aGo').onclick=go;
  m.querySelectorAll('input.tin').forEach(i=>i.onkeydown=e=>{ if(e.key==='Enter') go(); });
  setTimeout(()=>m.querySelector('#aName').focus(),50);
}
function exportData(){
  save();
  const data={app:'tran',v:1,user:userName()||'khách',at:new Date().toISOString(),data:S};
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  a.download='tran-tien-do-'+(curUser||'khach')+'-'+today()+'.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  toast('Đã tạo file sao lưu tiến độ','check');
}
function importData(file){
  const fr=new FileReader();
  fr.onload=()=>{ try{ const o=JSON.parse(fr.result); if(!(o&&o.app==='tran'&&o.data&&typeof o.data==='object'&&o.data.done)) throw 0;
      if(!confirm('Thay toàn bộ tiến độ hiện tại bằng bản sao lưu'+(o.user?' của "'+o.user+'"':'')+'?')) return;
      localStorage.setItem(KEY,JSON.stringify(o.data)); reloadClean();
    }catch(e){ toast('File này không phải bản sao lưu của Trăn','lock'); } };
  fr.readAsText(file);
}
function openProfile(){
  const nm=userName(), lv=levelOf(S.total), rows=Object.values(COURSES).map(c=>[c,lessonsDone(c),lessonsTotal(c)]).filter(r=>r[1]>0);
  const prog=rows.length?rows.map(([c,d,t])=>{ const p=Math.round(100*d/t); return `<div class="prow"><div><b>${esc(c.lb||c.n)}</b><small>${d}/${t} bài · ${p}%</small></div><div class="pbar mini${p>=100?' done':''}"><i style="width:${p}%"></i></div></div>`; }).join(''):'<p class="anote">Chưa học bài nào. Bắt đầu một bài để tiến độ hiện ở đây.</p>';
  const m=modalShell(`<div class="phead">${avatarHTML(nm,true)}<div><b>${nm?esc(nm):'Khách'}</b><small>${nm?'Đã đăng nhập · dữ liệu lưu trên máy này':'Chưa đăng nhập · tiến độ vẫn được lưu trên máy này'}</small></div></div>
    <div class="pstats"><div><b>${LVN[lv]}</b><small>Cấp ${lv+1}</small></div><div><b>${S.total}</b><small>Kinh nghiệm</small></div><div><b>${streakNow()}</b><small>Ngày liên tiếp</small></div></div>
    <div class="plist">${prog}</div>
    <div class="pbtns">${nm?'':'<button class="btn" id="pIn">Đăng nhập</button><button class="btn ghost" id="pUp">Tạo tài khoản</button>'}
      <button class="btn ghost" id="pEx">Sao lưu tiến độ</button><button class="btn ghost" id="pIm">Khôi phục từ file</button>
      ${nm?'<button class="btn ghost" id="pOut">Đăng xuất</button><button class="linkbtn dang" id="pDel">Xoá tài khoản này</button>':''}
      <input type="file" id="pFile" accept="application/json,.json" hidden></div>
    <button class="linkbtn" id="pX">Đóng</button>`,'pcard');
  const on=(id,f)=>{ const e=m.querySelector('#'+id); e&&(e.onclick=f); };
  on('pX',()=>m.remove()); on('pIn',()=>openAuth('in')); on('pUp',()=>openAuth('up')); on('pEx',exportData);
  on('pIm',()=>m.querySelector('#pFile').click()); m.querySelector('#pFile').onchange=e=>{ if(e.target.files[0]) importData(e.target.files[0]); };
  on('pOut',()=>{ save(); ACC.cur=null; accSave(); reloadClean(); });
  on('pDel',()=>{ if(confirm('Xoá tài khoản "'+nm+'" và toàn bộ tiến độ của tài khoản này trên máy? Không thể hoàn tác.')){ delete ACC.users[curUser]; try{ localStorage.removeItem(KEY); }catch(e){} ACC.cur=null; accSave(); reloadClean(); } });
}
addEventListener('pagehide',()=>{ try{ save(); }catch(e){} });
document.addEventListener('visibilitychange',()=>{ document.documentElement.classList.toggle('idle',document.hidden); if(document.hidden){ try{ save(); }catch(e){} } });
if(curUser){ try{ navigator.storage?.persist?.(); }catch(e){} }

function home(t){
  if(t) tab=t; screen='home'; applyTheme();
  if(S.pendingLv!=null){ const v=S.pendingLv; S.pendingLv=null; save(); setTimeout(()=>levelUp(v),500); }
  const st=streakNow(), tc=todayCoins();
  app.innerHTML=`<div class="screen home">
    <header class="hud">
      <button class="chip prof" id="prof" aria-label="${userName()?'Hồ sơ của '+esc(userName()):'Đăng nhập hoặc hồ sơ'}" title="${userName()?esc(userName()):'Đăng nhập / hồ sơ'}">${avatarHTML(userName())}</button>
      <div class="chip fire" title="Chuỗi ngày học liên tiếp">${I.flame(24,!st)} <b style="color:${st?'#F07A1A':'var(--muted)'}">${st}</b></div>
      <div class="chip coin" title="Vàng">${I.coin(24)} <b>${S.coins}</b></div>
      <div class="ring" style="--p:${Math.min(1,tc/GOAL)}" title="Mục tiêu hôm nay: ${GOAL} vàng"><span>${Math.min(tc,999)}/${GOAL}</span></div>
      <button class="chip snd" id="snd" aria-label="Bật hoặc tắt âm thanh" style="color:var(--muted)">${I.sound(24,S.sound)}</button>
    </header>
    <div class="scroll" id="scroll">${tab==='learn'?learnView():tab==='quests'?questView():shopView()}</div>
    <nav class="nav">
      <button class="tabb${tab==='learn'?' on':''}" data-t="learn">${I.book(26)}Học</button>
      <button class="tabb${tab==='quests'?' on':''}" data-t="quests">${I.target(26)}Nhiệm vụ${S.spinDate!==today()&&tab!=='quests'?'<span class="dot"></span>':''}</button>
      <button class="tabb${tab==='shop'?' on':''}" data-t="shop">${I.bag(26)}Cửa hàng${S.coins>=cheapest()&&tab!=='shop'?'<span class="dot"></span>':''}</button>
    </nav></div>`;
  $('prof').onclick=()=>{ tone('tap'); openProfile(); };
  $('snd').onclick=()=>{ S.sound=!S.sound; save(); $('snd').innerHTML=I.sound(24,S.sound); tone('tap'); };
  app.querySelectorAll('.tabb').forEach(b=>b.onclick=()=>{ if(b.dataset.t!==tab){ tone('tap'); home(b.dataset.t); } });
  if(tab==='learn') wireLearn(); else if(tab==='shop') wireShop();
  else { const g=$('goshop'); g&&(g.onclick=()=>{ SH.cat='power'; SH.sel=null; home('shop'); }); app.querySelectorAll('.lenb').forEach(b=>b.onclick=()=>{ S.len=+b.dataset.len; save(); tone('tap'); home('quests'); }); $('spin')&&($('spin').onclick=spinWheel); }
}
function learnView(){
  const NODES=nodesOf(), ST=nodeStates().st, fr=frontier(), d=dueC().length, anyDone=lessonsDone()>0, st=streakNow(), tc=todayCoins();
  let greet, sub='';
  if(C.id==='ls'||C.id==='ls2'){ greet=anyDone?'Cùng ôn Sử và Địa tiếp nhé!':(C.greet||'Khám phá lịch sử và địa lí nào!'); sub=C.sub||'Mốc thời gian, số liệu và bản đồ kiến thức · giữa HK I.'; }
  else if(C.id==='hk2'&&fr===0){ greet=C.greet; sub=C.sub; }
  else if(fr===0){ greet= C.chem?'Vào phòng thí nghiệm nào!':C.mode==='van'?'Cùng khám phá văn chương nào!':'Chào em! Mình là Trăn.'; sub='Học xong mỗi bài sẽ có vàng để sắm đồ cho mình đấy.'; }
  else if(fr>=NODES.length){ greet='Em đã đi hết bản đồ!'; sub='Ôn tập đều đặn để nhớ thật lâu nhé.'; }
  else if(d){ greet='Có vài câu sắp quên rồi.'; sub='Ôn nhanh trước, rồi học bài mới nhé!'; }
  else if(tc>=GOAL){ greet='Đạt mục tiêu hôm nay rồi!'; sub='Học thêm một bài để kiếm thêm vàng không?'; }
  else { greet= st>1 ? `Chuỗi ${st} ngày rồi đấy!` : 'Sẵn sàng học tiếp chưa?'; sub=`Còn ${GOAL-tc} vàng nữa là đạt mục tiêu hôm nay.`; }
  let units='';
  C.units.forEach((u,ui)=>{
    let nodes='';
    NODES.forEach((n,idx)=>{ if(n.u!==ui) return;
      const s=ST[idx];
      const x=Math.round(Math.sin(idx*1.05)*62);
      const les=!n.boss&&u.lessons[n.l], deep=les&&les.deep, wr=les&&les.write, fcl=les&&les.fc; const icon= n.boss ? I.trophy(38) : s==='done' ? (fcl?I.cards(32):I.check(32)) : s==='locked' ? I.lock(28) : fcl ? I.cards(34) : wr ? I.pen(34) : deep ? I.brain(36) : I.star(34);
      const label= n.boss ? `Thử thách chặng ${ui+1}` : `Bài ${n.l+1}: ${u.lessons[n.l].card.h}`;
      const dz= idx%3===1 ? `<span class="deco" style="${x>0?'right':'left'}:calc(100% + ${30+Math.abs(x)}px)">${(DECO[S.theme]||DECO.indigo)[idx%2]}</span>` : '';
      nodes+=`<div class="nw" style="transform:translateX(${x}px)">${dz}${s==='cur'?`<div class="tip">${n.boss?'Thử thách':wr?'Bài viết':fcl?'Lật thẻ':'Bắt đầu'}</div>`:''}<button class="node ${s}${n.boss?' boss':''}" data-n="${idx}" aria-label="${esc(label)}" title="${esc(label)}">${icon}</button></div>`;
    });
    if(u.free&&!(ui>0&&C.units[ui-1].free)) units+=`<div class="cdhead"><b>${esc(C.cdh||'Luyện chuyên đề')}</b><small>${esc(C.cds||'Mở sẵn: học bất cứ lúc nào, không cần đi hết lộ trình chính.')}</small></div>`;
    units+=`<section class="unit${u.free?' free':''}" style="--uc:${u.c}"><div class="ub"><span class="gl" aria-hidden="true">${esc(u.gl||(C.gl&&C.gl[ui])||'')}</span><small>${u.free?'Chuyên đề':'Chặng '+(ui+1)}</small><h2>${esc(u.t)}</h2><p>${tx(u.s)}</p></div><div class="path">${nodes}</div></section>`;
  });
  const crd=(c,nm)=>`<button class="crs${c===C?' on':''}" data-c="${c.id}" title="${esc(c.n+' · '+c.s)}"><span class="ci">${I[c.ic](30)}</span><span><b>${nm}</b><small>${lessonsDone(c)}/${lessonsTotal(c)} bài</small></span></button>`;
  const swBody=`<div class="cgrp"><div class="cgh">Học trên lớp</div><div class="courses">${Object.values(COURSES).filter(c=>!c.g10).map(c=>crd(c,c.lb||c.n)).join('')}</div></div>`
    +`<div class="cgrp g10"><div class="cgh">${I.exam(18)} Ôn thi vào 10</div><div class="courses">${Object.values(COURSES).filter(c=>c.g10).map(c=>crd(c,c.s)).join('')}<a class="crs crs-ext" href="chuyen-tin/bai-giang/index.html" title="Ôn chuyên Tin vào 10 · bài giảng và đề thi"><span class="ci">${I.term(30)}</span><span><b>Chuyên Tin</b><small>Bài giảng · đề</small></span></a></div></div>`;
  const cDone=lessonsDone(), cTot=lessonsTotal(C), cPct=cTot?Math.round(100*cDone/cTot):0, swOpen=!!S.swOpen;
  const swWrap=`<section class="cursel${swOpen?' open':''}"><button class="curbar" id="swTog" aria-expanded="${swOpen}" aria-controls="swBody"><span class="ci">${I[C.ic]?I[C.ic](30):''}</span><span class="cinfo"><small>Đang học</small><b>${esc(C.lb||C.n)}</b><span class="pbar mini${cPct>=100?' done':''}"><i style="width:${cPct}%"></i></span></span><span class="cnum">${cDone}/${cTot}<small>bài</small></span><span class="chev" aria-hidden="true"></span></button><div class="curwrap" id="swBody"><div class="curin">${swBody}</div></div></section>`;
  const hbc= C.mode==='van' ? `<button class="hbcard" id="openHB"><span class="ci">${I.book(30)}</span><span><b>Sổ tay lí thuyết Ngữ văn</b><small>${HANDBOOK.length} chuyên đề: sơ đồ, bảng, công thức trả lời</small></span></button>` : '';
  const lv=levelOf(S.total), nx=LV[lv+1], pct= nx ? Math.round(100*(S.total-LV[lv])/(nx-LV[lv])) : 100;
  const fb=lessonsDone()>=2 ? `<button class="flashcard" id="flash"><span class="fi">${I.bolt(30)}</span><span><b>Tia chớp 60 giây</b><small>Trả lời thật nhanh, sai bị trừ 3 giây · Kỷ lục ${S.flash[C.id]||0}</small></span></button>` : '';
  const hasDC=['hk','ls','hk2','ls2'].includes(C.id);
  const dcb= hasDC ? `<button class="review dcbtn" id="openDC"><span class="ri">${I.book(26)}</span><span><b>Đề cương & đáp án lí thuyết</b><small>Trả lời đủ các câu hỏi lí thuyết trong hướng dẫn ôn tập ${C.id==='hk2'||C.id==='ls2'?'cuối':'giữa'} HK I</small></span></button>` : '';
  const kis= hasDC ? `<div class="kis"><b>Các kì ôn tập tiếp theo</b>${['Giữa học kì II','Cuối học kì II'].map(k=>`<div class="ki">${I.lock(20)}<span>${k}<small>Gửi ảnh đề cương khi có để Trăn tạo phần ôn</small></span></div>`).join('')}</div>` : '';
  return `${swWrap}${C.id==='on10'?hbc:''}<div class="lvcard"><div class="lvm">${mascot(tc>=GOAL?'joy':'happy')}</div><div class="lvb"><div class="lvt"><span class="lvchip">Cấp ${lv+1}</span><b>${LVN[lv]}</b></div><div class="pbar lvbar"><i style="width:${pct}%"></i></div><small>${nx?`${S.total}/${nx} kinh nghiệm · còn ${nx-S.total} để lên cấp`:'Cấp tối đa: Rồng Trăn!'}</small><div class="lvg">${esc(greet)} <span>${esc(sub)}</span></div></div></div><div class="tools">${dcb}${fb}
    ${anyDone?`<button class="review${d?' due':''}" id="review"><span class="ri">${I.loop(26)}</span><span><b>${d?'Ôn tập':'Luyện trộn'}</b><small>${d?`${Math.min(d,8)} câu sắp quên, ôn ngay cho nhớ lâu`:'8 câu ngẫu nhiên từ các bài đã học'}</small></span></button>`:''}</div>
    ${C.id==='van'?hbc:''}${units}${kis}<p class="note">${esc(C.note)}</p>`;
}
function wireLearn(){
  $('swTog')&&($('swTog').onclick=()=>{ S.swOpen=!S.swOpen; save(); tone('tap'); document.querySelector('.cursel').classList.toggle('open',S.swOpen); $('swTog').setAttribute('aria-expanded',String(S.swOpen)); });
  app.querySelectorAll('.crs[data-c]').forEach(b=>b.onclick=()=>{ if(b.dataset.c===C.id){ S.swOpen=false; save(); home('learn'); return; } C=COURSES[b.dataset.c]; S.course=C.id; S.swOpen=false; save(); tone('tap'); home('learn'); });
  $('review')&&($('review').onclick=startReview);
  $('openHB')&&($('openHB').onclick=()=>{ tone('tap'); openHB(); });
  $('flash')&&($('flash').onclick=()=>{ tone('tap'); startFlash(); });
  $('openDC')&&($('openDC').onclick=()=>{ tone('tap'); openDC(); });
  app.querySelectorAll('.node').forEach(b=>b.onclick=()=>{
    const idx=+b.dataset.n, n=nodesOf()[idx];
    if(nodeStates().st[idx]==='locked'){ toast('Hoàn thành bài trước để mở khoá nhé','lock'); buzz(20); return; }
    tone('tap'); n.boss ? startBoss(n.u) : C.units[n.u].lessons[n.l].write ? startBoss(n.u,n.l) : C.units[n.u].lessons[n.l].fc ? startDeck(n.u,n.l) : startLesson(n.u,n.l);
  });
  const cur=app.querySelector('.node.cur'); if(cur) requestAnimationFrame(()=>cur.scrollIntoView({block:'center'}));
}
function questView(){
  const st=streakNow(), q=quests(), tc=todayCoins();
  const now=new Date(), dow=(now.getDay()+6)%7, mon=new Date(now); mon.setDate(now.getDate()-dow);
  const labels=['T2','T3','T4','T5','T6','T7','CN']; let week='';
  for(let i=0;i<7;i++){ const d=new Date(mon); d.setDate(mon.getDate()+i); const k=dk(d); const on=S.days.includes(k);
    week+=`<div>${labels[i]}<i class="${on?'on':''}${i===dow?' now':''}">${on?'<span style="color:#fff">'+I.check(16)+'</span>':''}</i></div>`; }
  const rows=q.ids.map(id=>{ const d=QPOOL.find(x=>x.id===id); const p=Math.min(q.p[d.m]||0,d.g), c=q.claimed.includes(id);
    return `<div class="qrow"><div class="qico">${I[d.ic](26)}</div><div class="qmain"><b>${esc(d.t)}</b><div class="pbar${c?' done':''}"><i style="width:${100*p/d.g}%"></i></div></div><div class="qrew${c?' claimed':''}">${c?I.check(22):I.coin(20)+'+'+d.r}</div></div>`; }).join('');
  const allC=Object.values(COURSES), tL=allC.reduce((s,c)=>s+lessonsTotal(c),0), tB=allC.reduce((s,c)=>s+c.units.filter(u=>u.boss).length,0), nLessons=Object.keys(S.done).length, nBoss=Object.keys(S.boss).length, mem=Object.values(S.srs).filter(v=>v.box>=4).length;
  const lenP=`<div class="panel"><h3>Độ dài mỗi bài học</h3><div class="lenrow">${[['Nhẹ',8],['Chuẩn',12],['Chăm',16]].map(([t,n],i)=>`<button class="lenb${(S.len??1)===i?' on':''}" data-len="${i}"><b>${t}</b><small>${n} câu</small></button>`).join('')}</div><p class="note" style="text-align:left;margin:8px 0 0">Mỗi bài gồm câu mới, câu biến thể do máy sinh và câu ôn xen kẽ từ bài đã học. Áp dụng từ bài tiếp theo.</p></div>`;
  const free=S.spinDate!==today();
  const wheelP=`<div class="panel wheelp"><h3>${I.wheel(24)} Vòng quay may mắn</h3><div class="wheelwrap"><div class="pointer"></div><div class="wheel" id="wheel">${wheelSVG()}</div></div><button class="btn" id="spin" ${!free&&S.coins<40?'disabled':''}>${free?'Quay miễn phí hôm nay':`Quay thêm${I.coin(20)}40`}</button></div>`;
  return wheelP+lenP+`<div class="panel"><div class="streakbig">${I.flame(58,!st)}<div><b>${st}</b><span>${st?'ngày học liên tiếp':'Học một bài để bắt đầu chuỗi'}</span></div></div>
      <div class="week">${week}</div>
      <div class="shieldrow">${I.shield(22)}<span style="white-space:nowrap">Khiên giữ chuỗi: ${S.freeze}/2</span><button class="linkbtn" id="goshop" style="margin-left:auto;white-space:nowrap">Mua thêm</button></div></div>
    <div class="panel"><h3>Nhiệm vụ hôm nay</h3>${rows}
      <div class="qrow"><div class="qico">${I.coin(26)}</div><div class="qmain"><b>Kiếm ${GOAL} vàng hôm nay</b><div class="pbar${tc>=GOAL?' done':''}"><i style="width:${Math.min(100,100*tc/GOAL)}%"></i></div></div><div class="qrew${tc>=GOAL?' claimed':''}">${tc>=GOAL?I.check(22):I.coin(20)+'+10'}</div></div>
      <p class="note" style="text-align:left;margin:8px 0 0">Nhiệm vụ đổi mới mỗi ngày. Xong là vàng tự cộng vào.</p></div>
    <div class="panel"><h3>Thành tích</h3><div class="statgrid">
      <div class="sg">${I.coin(28)}<div><b>${S.total}</b><span>vàng đã kiếm</span></div></div>
      <div class="sg">${I.books(28)}<div><b>${nLessons}/${tL}</b><span>bài đã học</span></div></div>
      <div class="sg">${I.trophy(28)}<div><b>${nBoss}/${tB}</b><span>thử thách</span></div></div>
      <div class="sg">${I.brain(28)}<div><b>${mem}</b><span>câu đã nhớ lâu</span></div></div></div></div>`;
}
const RAR={rare:['Hiếm','#2B72D6'],epic:['Sử thi','#7C4DDB'],legend:['Huyền thoại','#E9A10B']};
const EXCL=()=>{ const out=[]; ['hat','glasses','neck'].forEach(c=>ITEMS[c].forEach(([id,n,p,ex])=>{ if(ex) out.push({cat:c,id,n,ex}); })); Object.entries(SKINS).forEach(([id,s])=>{ if(s.ex) out.push({cat:'skin',id,n:s.n,ex:s.ex}); }); return out; };
function shopItems(cat){
  if(cat==='skin') return Object.entries(SKINS).map(([id,s])=>({id,n:s.n,p:s.p,ex:s.ex}));
  if(cat==='power') return POWER;
  if(cat==='theme') return Object.entries(THEMES).map(([id,t])=>({id,n:t.n,p:t.p,sw:t.sw}));
  if(cat==='chest') return EXCL().map(x=>({...x,id:x.cat+':'+x.id}));
  return ITEMS[cat].map(([id,n,p,ex])=>({id,n,p,ex}));
}
const swatch=sw=>`<div class="sw" style="--a:${sw[0]};--b:${sw[1]};--c:${sw[2]}"><i></i><i></i><i></i></div>`;
function shopView(){
  const cat=SH.cat, items=shopItems(cat);
  const sel=SH.sel ? items.find(x=>x.id===SH.sel) : null;
  const look={...S.eq}; if(sel&&!['power','theme','chest'].includes(cat)) look[cat]=sel.id;
  let act='', stageArt=mascot(sel&&!['power','theme','chest'].includes(cat)?'joy':'happy',look);
  if(cat==='chest'){ stageArt=`<div class="bigchest">${chestSVG(false)}</div>`;
    act=`<div class="nm">Rương bí ẩn</div><div class="ds">Có thể ra: đồ độc quyền (Hiếm, Sử thi, Huyền thoại), bóng đèn, khiên hoặc 40–160 vàng. Đồ độc quyền chỉ có trong rương.</div><button class="btn" id="mystery" ${S.coins<120?'disabled':''}>${S.coins<120?`Còn thiếu ${120-S.coins} vàng`:`Mở rương${I.coin(20)}120`}</button>`; }
  else if(!sel) act=`<div class="ds">${cat==='theme'?'Chọn giao diện để đổi màu sắc và cảnh vật trên bản đồ.':'Chạm vào món đồ để mặc thử cho Trăn.'}</div>`;
  else if(cat==='power'){ const have=S[sel.id]||0;
    act=`<div class="nm">${esc(sel.n)}</div><div class="ds">${esc(sel.d)} Đang có ${have}/${sel.max}.</div>`+
      (have>=sel.max?`<button class="btn" disabled>Đã đầy</button>`:`<button class="btn" id="buy" ${S.coins<sel.p?'disabled':''}>${S.coins<sel.p?`Còn thiếu ${sel.p-S.coins} vàng`:`Mua${I.coin(20)}${sel.p}`}</button>`); }
  else if(cat==='theme'){ const own=owns('theme',sel.id), on=(S.theme||'indigo')===sel.id; stageArt=`<div class="themeprev">${swatch(sel.sw)}</div>`;
    act=`<div class="nm">${esc(sel.n)}</div>`+(!own?`<button class="btn" id="buy" ${S.coins<sel.p?'disabled':''}>${S.coins<sel.p?`Còn thiếu ${sel.p-S.coins} vàng`:`Mua${I.coin(20)}${sel.p}`}</button>`: on?`<button class="btn" disabled>Đang dùng</button>`:`<button class="btn okb" id="equip">Dùng giao diện này</button>`); }
  else { const own=owns(cat,sel.id), on=S.eq[cat]===sel.id;
    act=`<div class="nm">${esc(sel.n)}${sel.ex?` <span class="rar" style="--r:${RAR[sel.ex][1]}">${RAR[sel.ex][0]}</span>`:''}</div>`+
      (!own ? (sel.ex?`<button class="btn ghost" id="gochest">Chỉ có trong Rương bí ẩn</button>`:`<button class="btn" id="buy" ${S.coins<sel.p?'disabled':''}>${S.coins<sel.p?`Còn thiếu ${sel.p-S.coins} vàng`:`Mua${I.coin(20)}${sel.p}`}</button>`)
       : on ? (cat==='skin'?`<button class="btn" disabled>Đang dùng</button>`:`<button class="btn ghost" id="unequip">Tháo ra</button>`)
       : `<button class="btn okb" id="equip">Mặc vào</button>`); }
  const cards=items.map(it=>{
    let thumb, pr, cls='';
    if(cat==='power'){ thumb=`<div class="pw">${it.id==='freeze'?I.shield(60):I.bulb(60)}</div>`; pr=`<div class="pr">${I.coin(16)}${it.p}</div>`; }
    else if(cat==='theme'){ thumb=`<div class="pw">${swatch(it.sw)}</div>`; const own=owns('theme',it.id), on=(S.theme||'indigo')===it.id; pr= on?`<div class="pr eq">Đang dùng</div>`: own?`<div class="pr own">Đã có</div>`:`<div class="pr">${I.coin(16)}${it.p}</div>`; if(on) cls=' eqd'; }
    else if(cat==='chest'){ const [c,id]=it.id.split(':'); const own=owns(c,id); thumb=`<div class="${own?'':'locked'}">${mascot('happy',c==='skin'?{skin:id}:{skin:S.eq.skin,[c]:id},VB[c])}</div>`; pr=`<div class="pr rarl" style="--r:${RAR[it.ex][1]}">${own?'Đã sở hữu':RAR[it.ex][0]}</div>`; cls=' rarc'; }
    else { const lk= cat==='skin' ? {skin:it.id} : {skin:S.eq.skin,[cat]:it.id}; thumb=mascot('happy',lk,VB[cat]);
      const own=owns(cat,it.id), on=S.eq[cat]===it.id;
      pr= on?`<div class="pr eq">Đang dùng</div>` : own?`<div class="pr own">Đã có</div>` : it.ex?`<div class="pr rarl" style="--r:${RAR[it.ex][1]}">${RAR[it.ex][0]}</div>`:`<div class="pr">${I.coin(16)}${it.p}</div>`; if(on) cls=' eqd'; if(it.ex) cls+=' rarc'; }
    const poor= cat==='power' ? S.coins<it.p : (cat!=='chest'&&!it.ex&&!owns(cat==='theme'?'theme':cat,it.id)&&S.coins<it.p);
    return `<button class="itm${SH.sel===it.id?' sel':''}${cls}${poor?' poor':''}" data-id="${it.id}" aria-label="${esc(it.n)}" style="${it.ex?'--r:'+RAR[it.ex][1]:''}">${thumb}<div class="nm">${esc(it.n)}</div>${pr}</button>`;
  }).join('');
  return `<div class="stage"><div class="bal">${I.coin(22)}${S.coins}</div>${stageArt}<div class="act">${act}</div></div>
    <div class="cats">${CATS.map(([c,n])=>`<button class="cat${c===cat?' on':''}" data-c="${c}">${n}</button>`).join('')}</div>
    ${cat==='chest'?'<p class="note" style="text-align:left;margin:0 0 8px">Bộ sưu tập đồ độc quyền</p>':''}<div class="shopgrid">${cards}</div>`;
}
function wireShop(){
  const sc=$('scroll'), keep=()=>{ const y=sc.scrollTop; home('shop'); $('scroll').scrollTop=y; };
  app.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{ SH.cat=b.dataset.c; SH.sel=null; tone('tap'); home('shop'); });
  app.querySelectorAll('.itm').forEach(b=>b.onclick=()=>{ if(SH.cat==='chest'){ const [c,id]=b.dataset.id.split(':'); if(owns(c,id)){ SH.cat=c; SH.sel=id; home('shop'); } else toast('Mở rương bí ẩn để có món này','bag'); return; } SH.sel= SH.sel===b.dataset.id ? null : b.dataset.id; tone('tap'); keep(); });
  const cat=SH.cat;
  $('mystery')&&($('mystery').onclick=()=>{ if(S.coins<120) return; S.coins-=120; save(); openMystery(); });
  $('gochest')&&($('gochest').onclick=()=>{ SH.cat='chest'; SH.sel=null; home('shop'); });
  $('buy')&&($('buy').onclick=()=>{
    const it=shopItems(cat).find(x=>x.id===SH.sel); if(!it||S.coins<it.p) return;
    S.coins-=it.p;
    if(cat==='power'){ S[it.id]=(S[it.id]||0)+1; toast(`Đã mua ${it.n}`,it.id==='freeze'?'shield':'bulb'); }
    else if(cat==='theme'){ S.own['theme_'+it.id]=true; S.theme=it.id; toast(`Đã đổi sang giao diện ${it.n}!`,'bag'); confetti(); }
    else { S.own[cat+'_'+it.id]=true; S.eq[cat]=it.id; toast(`Trăn đã có ${it.n}!`,'bag'); confetti(); }
    save(); tone('buy'); buzz(15); keep();
  });
  $('equip')&&($('equip').onclick=()=>{ if(cat==='theme') S.theme=SH.sel; else S.eq[cat]=SH.sel; save(); tone('tap'); keep(); });
  $('unequip')&&($('unequip').onclick=()=>{ S.eq[cat]=null; save(); tone('tap'); keep(); });
}
function openMystery(){
  const roll=Math.random(), locked=EXCL().filter(x=>!owns(x.cat,x.id)); let rw;
  if(roll<0.36&&locked.length){ const w={rare:5,epic:2.5,legend:1}; let tot=locked.reduce((s,x)=>s+w[x.ex],0), r=Math.random()*tot; rw=locked.find(x=>(r-=w[x.ex])<=0)||locked[0]; S.own[rw.cat+'_'+rw.id]=true; rw={kind:'item',...rw}; }
  else if(roll<0.56){ S.hints=Math.min(9,(S.hints||0)+2); rw={kind:'hints'}; }
  else if(roll<0.66&&(S.freeze||0)<2){ S.freeze=(S.freeze||0)+1; rw={kind:'freeze'}; }
  else { const c=40+Math.floor(Math.random()*121); addCoins(c); rw={kind:'coins',c}; }
  save();
  const m=document.createElement('div'); m.className='modal mys';
  m.innerHTML=`<div class="mcard"><div class="mchest shake">${chestSVG(false)}</div><p class="mwait">Đang mở rương…</p></div>`;
  document.body.appendChild(m); tone('tap');
  setTimeout(()=>{ let art,title,sub,col='#E9A10B';
    if(rw.kind==='item'){ col=RAR[rw.ex][1]; art=mascot('joy',rw.cat==='skin'?{...S.eq,skin:rw.id}:{...S.eq,[rw.cat]:rw.id}); title=rw.n; sub=`Đồ độc quyền · ${RAR[rw.ex][0]}`; }
    else if(rw.kind==='hints'){ art=`<div class="mico">${I.bulb(90)}</div>`; title='2 bóng đèn gợi ý'; sub='Dùng khi bí trong bài học'; }
    else if(rw.kind==='freeze'){ art=`<div class="mico">${I.shield(90)}</div>`; title='1 khiên giữ chuỗi'; sub='Tự bảo vệ chuỗi ngày học'; }
    else { art=`<div class="mico">${I.coin(90)}</div>`; title=`${rw.c} vàng`; sub=rw.c>=120?'Lời to rồi!':'Một chút vàng cho lần sau'; }
    m.innerHTML=`<div class="mcard reveal" style="--r:${col}"><div class="rayz"></div>${art}<h3>${title}</h3><p>${sub}</p>${rw.kind==='item'?`<button class="btn okb" id="wear">Mặc ngay</button>`:''}<button class="btn ${rw.kind==='item'?'ghost':''}" id="mok">Tuyệt!</button></div>`;
    tone(rw.kind==='item'?'done':'coin'); if(rw.kind==='item'||rw.kind==='coins') confetti();
    const close=()=>{ m.remove(); if(screen==='home') home(); };
    m.querySelector('#mok').onclick=close;
    const wr=m.querySelector('#wear'); wr&&(wr.onclick=()=>{ S.eq[rw.cat]=rw.id; save(); close(); });
  },1300);
}
/* ---------- daily wheel ---------- */
const WHEEL=[{t:'10',k:'c',v:10,w:20,c:'#FFC83D'},{t:'Gợi ý ×2',k:'h',w:14,c:'#5BBBFF'},{t:'20',k:'c',v:20,w:20,c:'#FF8FA3'},{t:'Khiên',k:'f',w:7,c:'#7C83FF'},{t:'30',k:'c',v:30,w:15,c:'#8BD27A'},{t:'Rương',k:'m',w:9,c:'#E0592F'},{t:'50',k:'c',v:50,w:11,c:'#FFB443'},{t:'100',k:'c',v:100,w:4,c:'#9B6BFF'}];
function wheelSVG(){ const n=WHEEL.length, R=100; let s='';
  WHEEL.forEach((seg,i)=>{ const a0=(i*360/n-90)*Math.PI/180, a1=((i+1)*360/n-90)*Math.PI/180; const x0=R+R*Math.cos(a0), y0=R+R*Math.sin(a0), x1=R+R*Math.cos(a1), y1=R+R*Math.sin(a1);
    const am=((i+.5)*360/n-90); s+=`<path d="M${R} ${R}L${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${seg.c}" stroke="#fff" stroke-width="2"/><text transform="rotate(${am+90} ${R} ${R})" x="${R}" y="${R-62}" text-anchor="middle" font-size="${seg.t.length>4?11:15}" font-weight="800" fill="#1B2340" font-family="Baloo 2,sans-serif">${seg.t}</text>`; });
  return `<svg viewBox="0 0 200 200">${s}<circle cx="100" cy="100" r="16" fill="#fff" stroke="#1B2340" stroke-width="3"/></svg>`; }
function spinWheel(){
  const free=S.spinDate!==today(); if(!free){ if(S.coins<40) return; S.coins-=40; } S.spinDate=today(); save();
  let r=Math.random()*WHEEL.reduce((s,x)=>s+x.w,0), idx=0; for(let i=0;i<WHEEL.length;i++){ r-=WHEEL[i].w; if(r<=0){ idx=i; break; } }
  const seg=360/WHEEL.length, target=360*6+(360-(idx*seg+seg/2))+((Math.random()-.5)*seg*.6);
  const w=$('wheel'); $('spin').disabled=true; w.style.transition='transform 3.4s cubic-bezier(.12,.75,.16,1)'; w.style.transform=`rotate(${target}deg)`; tone('tap');
  setTimeout(()=>{ const s=WHEEL[idx];
    if(s.k==='c'){ addCoins(s.v); toast(`Vòng quay: +${s.v} vàng!`,'coin'); burst(w,10); tone('coin'); }
    else if(s.k==='h'){ S.hints=Math.min(9,(S.hints||0)+2); save(); toast('Vòng quay: +2 bóng đèn gợi ý','bulb'); tone('coin'); }
    else if(s.k==='f'){ if((S.freeze||0)<2){ S.freeze=(S.freeze||0)+1; toast('Vòng quay: +1 khiên giữ chuỗi','shield'); } else { addCoins(30); toast('Khiên đã đầy, đổi thành 30 vàng','coin'); } save(); tone('coin'); }
    else { toast('Vòng quay: một Rương bí ẩn miễn phí!','bag'); setTimeout(openMystery,400); }
    setTimeout(()=>{ if(screen==='home'&&tab==='quests') home('quests'); },1600);
  },3500);
}
/* ---------- flashcard decks ---------- */
let DK=null;
const rich=s=>tx(s).replace(/\n/g,'<br>');
function startDeck(u,l){
  const les=C.units[u].lessons[l]; S.fc=S.fc||{}; screen='deck';
  const ids=les.fc.map((_,i)=>`${C.pfx}${u}-${l}-c${i}`);
  const order=les.fc.map((_,i)=>i).sort((x,y)=>((S.fc[ids[x]]||0)-(S.fc[ids[y]]||0)));
  DK={u,l,les,ids,queue:order,known:0,total:les.fc.length,miss:0};
  drawDeck();
}
function drawDeck(){
  const i=DK.queue[0], c=DK.les.fc[i], box=S.fc[DK.ids[i]]||0;
  app.innerHTML=`<div class="screen deck"><div class="ltop"><button class="x" id="dquit" aria-label="Thoát">${I.close(26)}</button><div class="bar"><i style="width:${100*DK.known/DK.total}%"></i></div><span class="dcount">${DK.known}/${DK.total}</span></div>
    <div class="lbody"><div class="dhint" id="dhint">Đọc câu hỏi, tự trả lời trong đầu rồi chạm để lật thẻ</div>
      <div class="fscene"><div class="fcard" id="fcard" role="button" tabindex="0" aria-label="Lật thẻ">
        <div class="fface front"><span class="ftag">${esc(c.tag||DK.les.card.h)}</span><div class="ftxt">${rich(c.f)}</div><span class="fturn">${I.loop(18)} Chạm để lật</span>${box>=3?'<span class="fmem">Đã thuộc</span>':''}</div>
        <div class="fface back"><div class="ftxt">${rich(c.b)}</div></div></div></div></div>
    <div class="foot" id="dfoot"><button class="btn" id="dflip">Lật thẻ</button></div></div>`;
  const flip=()=>{ const f=$('fcard'); if(f.classList.contains('flip')) return; f.classList.add('flip'); tone('tap'); $('dhint').textContent='Em trả lời đúng, đủ ý chưa?';
    $('dfoot').innerHTML=`<div class="frow"><button class="btn badb" id="dno">Chưa nhớ</button><button class="btn okb" id="dyes">Nhớ rồi</button></div>`;
    $('dno').onclick=()=>{ S.fc[DK.ids[i]]=0; DK.miss++; DK.queue.push(DK.queue.shift()); save(); tone('bad'); drawDeck(); };
    $('dyes').onclick=()=>{ S.fc[DK.ids[i]]=Math.min(5,(S.fc[DK.ids[i]]||0)+1); DK.known++; DK.queue.shift(); save(); tone('ok'); bump('correct'); DK.queue.length?drawDeck():deckDone(); }; };
  $('fcard').onclick=flip; $('fcard').onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); flip(); } }; $('dflip').onclick=flip;
  $('dquit').onclick=()=>{ DK=null; home('learn'); };
}
function deckDone(){
  const key=`${C.pfx}${DK.u}-${DK.l}`, first=!S.done[key], acc=Math.round(100*DK.total/(DK.total+DK.miss));
  S.done[key]={acc:Math.max(acc,S.done[key]?.acc||0)}; const got=first?15:5; addCoins(got); bump('lessons'); if(!DK.miss) bump('perfect'); save(); tone('done'); confetti();
  const d=DK; DK=null;
  app.innerHTML=`<div class="screen"><div class="rbody">${mascot('joy')}<h1>${d.miss?'Thuộc hết bộ thẻ!':'Nhớ trọn vẹn!'}</h1><p>${esc(d.les.card.h)}</p>
    <div class="stats"><div class="stat" style="--sc:#12955F"><span>Số thẻ</span><b>${d.total}</b></div><div class="stat" style="--sc:#E5484D"><span>Lần quên</span><b>${d.miss}</b></div><div class="stat" style="--sc:#D39A0E"><span>Vàng</span><b>+${got}</b></div></div></div>
    <div class="foot frow"><button class="btn ghost" id="dagain">Lật lại</button><button class="btn" id="dhome">Về bản đồ</button></div></div>`;
  $('dhome').onclick=()=>home('learn'); $('dagain').onclick=()=>startDeck(d.u,d.l);
}
function openDC(){
  document.querySelector('.hbov')?.remove();
  const ov=document.createElement('div'); ov.className='hbov';
  const ls=C.id==='ls'||C.id==='ls2', v2=!!C.dcv;
  const sec=((v2?window[C.dcv]:ls?window.LSDL_DC:window.HK_DC)||[]).map((s,si)=>`<div class="hbpart">${esc(s.t)}</div>${s.qa.map(([q,a],k)=>`<details class="dcq"${si===0&&k===0?' open':''}><summary><span class="dcn">${k+1}</span>${tx(q)}</summary><div class="dca">${rich(a)}</div></details>`).join('')}`).join('');
  ov.innerHTML=`<div class="hbsheet" role="dialog" aria-label="Đề cương ôn tập"><div class="ltop"><button class="x" id="dcClose" aria-label="Đóng">${I.close(26)}</button><div class="btitle">${v2?C.dct:'Đề cương giữa HK I · '+(ls?'Lịch sử & Địa lí 9':'KHTN 9')}</div></div>
    <div class="lbody"><div class="hb-box"><b>Hướng ra đề</b><p>${v2?C.dci:ls?'THCS Giảng Võ · 2026–2027. Thời gian 60 phút, 40 câu: 20 Lịch sử + 20 Địa lí, gồm chọn đáp án và đúng/sai. Phạm vi: Sử Bài 2, 3; Địa Bài 3, 5. Số liệu Địa lí theo giáo viên, năm 2024.':'Thời gian 60 phút. 100% trắc nghiệm theo 3 dạng: nhiều lựa chọn, đúng/sai, trả lời ngắn. Phạm vi: Bài 4, 5, 19, 37.'}</p></div>
    ${v2?(C.dck?`<div class="hb-box key"><b>Công thức cần nhớ</b><p>${rich(C.dck)}</p></div>`:''):ls?'':`<div class="hb-box key"><b>Công thức cần nhớ</b><p>${rich('A = F.s    P = A/t\nsin i / sin r = n21 = n2/n1    n = c/v (c = 3.10⁸ m/s)\nGóc với mặt phân cách = 90° − r\nFe + CuSO4: khối lượng thanh tăng 8 g ứng với 1 mol Fe')}</p></div>`}${sec}
    <p class="note">${v2?C.dcn:ls?'Thẻ nhớ đầu mỗi chủ đề nhắc lại mốc và số liệu trọng tâm; các bài luyện có phần giải thích.':'Mỗi câu lí thuyết cũng có trong bộ thẻ ghi nhớ ở đầu từng chặng.'}</p></div></div>`;
  document.body.appendChild(ov); ov.querySelector('#dcClose').onclick=()=>ov.remove();
}
/* ---------- lightning round ---------- */
let FL=null;
function startFlash(){
  const pool=[]; Object.keys(S.done).filter(k=>inCourse(k)).forEach(k=>{ const [u,l]=k.slice(C.pfx.length).split('-').map(Number); (C.units[u]?.lessons[l]?.qs||[]).forEach(q=>{ if(q.t==='mc') pool.push(q); }); });
  if(pool.length<6){ toast('Học thêm vài bài để mở Tia chớp nhé','bolt'); return; }
  screen='flash'; FL={pool:shuffle(pool),i:0,score:0,combo:0,end:Date.now()+60000,lock:false};
  app.innerHTML=`<div class="screen flash"><div class="ltop"><button class="x" id="fquit" aria-label="Thoát">${I.close(26)}</button><div class="bar fbar"><i id="ftime" style="width:100%"></i></div><span class="fscore" id="fscore">0</span></div><div class="lbody" id="fbody"></div><div class="fcombo" id="fcombo"></div></div>`;
  $('fquit').onclick=()=>{ FL=null; home('learn'); };
  flashQ(); const tick=()=>{ if(!FL) return; const left=FL.end-Date.now(); $('ftime').style.width=Math.max(0,left/600)+'%'; $('ftime').classList.toggle('low',left<10000); if(left<=0) return flashEnd(); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
}
function flashQ(){
  if(!FL) return; if(FL.i>=FL.pool.length){ FL.pool=shuffle(FL.pool); FL.i=0; }
  const q=FL.pool[FL.i++]; FL.q=q; FL.lock=false; const ord=shuffle(q.o.map((_,i)=>i));
  $('fbody').innerHTML=`<div class="qwrap fq"><h2 class="qh">${tx(q.q)}</h2>${q.svg||''}${codeBlock(q.code)}<div class="opts">${ord.map(i=>`<button class="opt${q.code&&!C.plain?' mono':''}" data-i="${i}">${tx(q.o[i])}</button>`).join('')}</div></div>`;
  $('fbody').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ if(FL.lock) return; FL.lock=true; const i=+b.dataset.i, ok=i===q.a;
    if(ok){ FL.combo++; FL.score+= FL.combo>=5?2:1; b.classList.add('right'); tone('tap'); }
    else { FL.combo=0; FL.end-=3000; b.classList.add('wrong'); $('fbody').querySelector(`.opt[data-i="${q.a}"]`).classList.add('right'); tone('bad'); buzz(30); }
    $('fscore').textContent=FL.score; $('fcombo').innerHTML= FL.combo>=3?`${I.flame(22)} Combo ${FL.combo}${FL.combo>=5?' · x2 điểm':''}`:'';
    setTimeout(flashQ, ok?220:900); });
}
function flashEnd(){
  if(!FL) return; const sc=FL.score; FL=null; const best=S.flash[C.id]||0, rec=sc>best; if(rec) S.flash[C.id]=sc; save();
  if(sc>0) addCoins(sc); bump('flash'); tone('done'); if(rec&&sc>0) confetti();
  app.innerHTML=`<div class="screen"><div class="rbody">${mascot(sc>=10?'joy':'happy')}<h1>${rec&&sc>0?'Kỷ lục mới!':'Hết giờ!'}</h1><p>Tia chớp 60 giây · ${esc(C.n)}</p>
    <div class="stats"><div class="stat" style="--sc:#D39A0E"><span>Điểm</span><b>${sc}</b></div><div class="stat" style="--sc:#7C4DDB"><span>Kỷ lục</span><b>${Math.max(sc,best)}</b></div><div class="stat" style="--sc:#12955F"><span>Vàng</span><b>+${sc}</b></div></div></div>
    <div class="foot frow"><button class="btn ghost" id="fhome">Về bản đồ</button><button class="btn" id="fagain">Chơi lại</button></div></div>`;
  $('fhome').onclick=()=>home('learn'); $('fagain').onclick=startFlash;
}

/* ---------- lesson engine ---------- */
let L=null, Q={};
function startLesson(u,l){
  const les=C.units[u].lessons[l];
  const queue=buildQueue(u,l);
  L={kind:'lesson',u,l,deep:!!les.deep,card:les.card,queue,total:queue.length,done:0,first:0,tried:new Set(),combo:0,maxCombo:0,t0:Date.now()};
  frame(); showCard();
}
const LENS=[8,12,16];
function buildQueue(u,l){
  const les=C.units[u].lessons[l], target=Math.max(LENS[S.len??1],les.min||0);
  const base=les.qs.map((q,i)=>({id:`${C.pfx}${u}-${l}-${i}`,q})), extra=[];
  if(les.fixed) return base;
  (les.gen||[]).forEach(([nm,n])=>{ for(let k=0;k<n;k++){ if(base.length+extra.length>=target) break; const q=GEN[nm]&&GEN[nm](); if(q) extra.push({id:`${C.pfx}g-${nm}~${k}`,q,tag:'Biến thể'}); } });
  const pool=[]; Object.keys(S.done).filter(k=>inCourse(k)&&k!==C.pfx+u+'-'+l).forEach(k=>{ const [uu,ll]=k.slice(C.pfx.length).split('-').map(Number); (C.units[uu]?.lessons[ll]?.qs||[]).forEach((q,i)=>pool.push({id:`${C.pfx}${uu}-${ll}-${i}`,q,tag:'Ôn xen kẽ'})); });
  shuffle(pool).slice(0,Math.max(0,target-base.length-extra.length)).forEach(x=>extra.push(x));
  return base.concat(shuffle(extra));
}
function startReview(){
  let ids=dueC().slice(0,8);
  if(!ids.length){ const pool=[]; Object.keys(S.done).filter(k=>inCourse(k)).forEach(k=>{ const [u,l]=k.slice(C.pfx.length).split('-').map(Number); (C.units[u]?.lessons[l]?.qs||[]).forEach((_,i)=>pool.push(`${C.pfx}${u}-${l}-${i}`)); }); ids=shuffle(pool).slice(0,8); }
  ids=shuffle(ids).filter(getQ); if(!ids.length) return;
  L={kind:'review',queue:ids.map(id=>({id,q:getQ(id)})),total:ids.length,done:0,first:0,tried:new Set(),combo:0,maxCombo:0,t0:Date.now()};
  frame(); step();
}
function frame(){
  screen='lesson';
  app.innerHTML=`<div class="screen"><div class="ltop"><button class="x" id="quit" aria-label="Thoát bài">${I.close(26)}</button><div class="bar"><i id="bar" style="width:0%"></i></div><span class="combo" id="combo"></span><span class="lcoin" id="lcoin">${I.coin(20)}0</span><button class="tbtn" id="tut" aria-label="Hỏi gia sư" title="Hỏi gia sư" hidden>${I.chat(22)}</button></div><div class="lbody" id="lbody"></div><div class="foot" id="foot"></div></div>`;
  $('quit').onclick=confirmQuit;
  $('tut').onclick=()=>openTutor('q');
}
function top(){ const tb=$('tut'); if(tb) tb.hidden=!sample||!L.queue.length||$('go')!==null; $('bar').style.width=(100*L.done/L.total)+'%'; $('combo').innerHTML= L.combo>=3 ? `${I.flame(20)}${L.combo}` : ''; $('lcoin').innerHTML=I.coin(20)+(L.first*2); }
function showCard(){
  const c=L.card;
  $('lbody').innerHTML=`<div class="qwrap card">${mascot('happy')}<div class="kicker">${c.k||(L.deep?'Đào sâu':'Bí kíp mới')}</div><h2>${tx(c.h.replace(/^Đào sâu: (.)/,(m,x)=>x.toUpperCase()))}</h2><p>${tx(c.p).replace(/\n/g,'<br>')}</p>${c.svg||''}${codeBlock(c.code)}${C.units[L.u].hb?`<button class="btn ghost hbbtn" id="hbBtn">${I.book(20)} Xem sơ đồ trong sổ tay</button>`:''}</div>`;
  $('foot').innerHTML=`<button class="btn" id="go">Luyện ngay</button>`;
  $('go').onclick=()=>{ tone('tap'); step(); };
  $('hbBtn')&&($('hbBtn').onclick=()=>openHB(C.units[L.u].hb));
}
const ready=v=>{ const b=$('check'); if(b) b.disabled=!v; };

const T={
  mc:{
    render(q){ Q.ord=shuffle(q.o.map((_,i)=>i)); return codeBlock(q.code)+`<div class="opts">${Q.ord.map((i,k)=>`<button class="opt${q.code&&!C.plain?' mono':''}" data-i="${i}"><span class="k">${k+1}</span>${tx(q.o[i])}</button>`).join('')}</div>`; },
    wire(q,box){ box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ if(Q.locked) return; box.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b)); Q.sel=+b.dataset.i; ready(true); tone('tap'); }); },
    hint(q,box){ const wrong=shuffle(q.o.map((_,i)=>i).filter(i=>i!==q.a)).slice(0,2); box.querySelectorAll('.opt').forEach(b=>{ if(wrong.includes(+b.dataset.i)){ b.classList.add('gone'); b.classList.remove('sel'); if(Q.sel===+b.dataset.i){ Q.sel=undefined; ready(false);} } }); },
    check:q=>Q.sel===q.a,
    reveal(q,ok,box){ box.querySelectorAll('.opt').forEach(b=>{ const i=+b.dataset.i; if(i===q.a) b.classList.add('right'); else if(i===Q.sel) b.classList.add('wrong'); b.classList.remove('sel'); }); },
    answer:q=>C.plain?`<b>${tx(q.o[q.a])}</b>`:`<code class="inl">${esc(q.o[q.a])}</code>`, plain:q=>q.o[q.a], given:q=>q.o[Q.sel]
  },
  fill:{
    render(q){ Q.f=Array(q.a.length).fill(null); Q.lk=[]; Q.bank=shuffle(q.bank.map((_,i)=>i));
      const parts=q.code.split('___'); let h=''; parts.forEach((p,k)=>{ h+=inl(p); if(k<parts.length-1) h+=`<button class="slot" data-k="${k}" aria-label="Ô trống ${k+1}"></button>`; });
      return `${q.prose?`<div class="cloze">${h}</div>`:C.chem?`<div class="eq">${h}</div>`:C.plain?`<div class="verse">${h}</div>`:`<pre class="code">${h}</pre>`}<div class="bank">${Q.bank.map(i=>`<button class="tok${C.plain?' ct':''}" data-b="${i}">${tx(q.bank[i])}</button>`).join('')}</div>`; },
    wire(q,box){
      Q.upd=()=>{ box.querySelectorAll('.slot').forEach(s=>{ const k=+s.dataset.k, b=Q.f[k]; s.innerHTML=b==null?'':tx(q.bank[b]); s.classList.toggle('f',b!=null); s.classList.toggle('lk',!!Q.lk[k]); });
        box.querySelectorAll('.tok').forEach(t=>t.classList.toggle('used',Q.f.includes(+t.dataset.b))); ready(Q.f.every(v=>v!=null)); };
      box.querySelectorAll('.tok').forEach(t=>t.onclick=()=>{ if(Q.locked) return; const k=Q.f.indexOf(null); if(k<0) return; Q.f[k]=+t.dataset.b; tone('tap'); Q.upd(); });
      box.querySelectorAll('.slot').forEach(s=>s.onclick=()=>{ const k=+s.dataset.k; if(Q.locked||Q.lk[k]) return; Q.f[k]=null; Q.upd(); });
    },
    hint(q){ const k=Q.f.findIndex((b,i)=>b==null||q.bank[b]!==q.a[i]); if(k<0) return;
      const b=q.bank.findIndex((t,i)=>t===q.a[k]&&!Q.f.some((x,j)=>x===i&&j!==k)); Q.f=Q.f.map((x,j)=>x===b&&j!==k?null:x); Q.f[k]=b; Q.lk[k]=true; Q.upd(); },
    check:q=>Q.f.every((b,k)=>q.bank[b]===q.a[k]),
    reveal(q,ok,box){ box.querySelectorAll('.slot').forEach(s=>{ const k=+s.dataset.k; s.classList.remove('lk'); s.classList.add(q.bank[Q.f[k]]===q.a[k]?'right':'wrong'); }); },
    answer:q=>{ let k=0; return codeBlock(q.code.replace(/___/g,()=>q.a[k++])); },
    plain:q=>q.a.join(', '), given:q=>Q.f.map(b=>q.bank[b]).join(', ')
  },
  order:{
    canon(q,i){ for(const s of (q.swap||[])) if(s.includes(i)) return Math.min(...s); return i; },
    render(q){ let p; do{ p=shuffle(q.lines.map((_,i)=>i)); }while(q.lines.length>1 && p.every((v,i)=>v===i)); Q.pool=p; Q.ans=[];
      return `<div class="ordans" id="oa"></div><div class="pool" id="op"></div>`; },
    wire(q,box){
      const line=(i,w)=>`<button class="ln${C.plain?' cl':''}" data-i="${i}" data-w="${w}">${inl(q.lines[i])}</button>`;
      Q.draw=()=>{ $('oa').innerHTML=Q.ans.map(i=>line(i,'a')).join(''); $('op').innerHTML=Q.pool.map(i=>line(i,'p')).join('');
        box.querySelectorAll('.ln').forEach(b=>b.onclick=()=>{ if(Q.locked) return; const i=+b.dataset.i;
          if(b.dataset.w==='p'){ Q.pool=Q.pool.filter(x=>x!==i); Q.ans.push(i); } else { Q.ans=Q.ans.filter(x=>x!==i); Q.pool.push(i); }
          tone('tap'); Q.draw(); });
        ready(Q.pool.length===0); };
      Q.draw();
    },
    hint(q){ let m=0; while(m<Q.ans.length && T.order.canon(q,Q.ans[m])===T.order.canon(q,m)) m++;
      const n=Math.min(q.lines.length,m+1); Q.ans=Array.from({length:n},(_,i)=>i); Q.pool=shuffle(q.lines.map((_,i)=>i).filter(i=>i>=n)); Q.draw(); },
    check(q){ return Q.ans.every((v,k)=>T.order.canon(q,v)===T.order.canon(q,k)); },
    reveal(q,ok){ $('oa').classList.add(ok?'right':'wrong'); },
    answer:q=>C.chem?`<b>${q.lines.map(tx).join(' → ')}</b>`:C.plain?`<div class="olist">${q.lines.map((l,i)=>`<div><b>${i+1}.</b> ${tx(l)}</div>`).join('')}</div>`:codeBlock(q.lines.join('\n')), plain:q=>q.lines.join(C.plain?' → ':'\n'), given:q=>Q.ans.map(i=>q.lines[i]).join('\n')
  },
  type:{
    norm:s=>{ let v=String(s||'').trim().replace(/\s+/g,' ').replace(/^["']|["']$/g,'').replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)); if(C.mode==='khtn'){ let w=v.toLowerCase().replace(/\s+/g,'').replace(/−/g,'-').replace(/,/g,'.'); const st=w.replace(/(°|độ|%|kj|j|w|gam|kg|g|lít|l|km\/s|m\/s|cm|å|nu|n)$/,''); return /^-?\d+(\.\d+)?(\/\d+)?$/.test(st)?String(st.includes('/')?st:+st):w; }
    return C.mode==='math'?v.replace(/\s+/g,'').replace(/−/g,'-').replace(/,/g,'.').replace(/^[a-z]+=/i,'').replace(/%$/,'').toLowerCase():C.mode==='en'?v.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]+$/,''):C.chem?v.replace(/ /g,'').toLowerCase():C.plain?v.toLowerCase().replace(/[.,!?;:]+$/,''):v; },
    render(q){ return codeBlock(q.code)+`<input class="tin${C.plain?' ct':''}" id="tin" placeholder="${C.mode==='khtn'?'Gõ đáp số, ví dụ 1,12':C.chem?'Gõ câu trả lời, ví dụ H2O':C.plain?'Gõ câu trả lời':'Gõ kết quả vào đây'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Câu trả lời"><div class="hinttxt" id="htxt"></div>`; },
    wire(q){ const i=$('tin'); i.oninput=()=>{ Q.val=i.value; ready(i.value.trim()!==''); if(C.chem&&!Q.hinted) $('htxt').innerHTML=/[A-Za-z)]\d/.test(i.value)?`<span style="color:var(--muted)">Xem trước: </span>${chem(i.value)}`:''; }; setTimeout(()=>{ if(matchMedia('(pointer:fine)').matches) i.focus(); },60); },
    hint(q){ const a=q.a[0], n=a.length>3?2:1; $('htxt').innerHTML=`${I.bulb(18)} Đáp án có ${a.length} ký tự, bắt đầu bằng <code class="inl">${esc(a.slice(0,n))}</code>`; },
    check(q){ const n=T.type.norm, g=n(Q.val), A=q.a.map(n); if(A.includes(g)) return true; if(C.mode==='van'){ const s=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d'); return A.map(s).includes(s(g)); } return false; },
    reveal(q,ok){ const i=$('tin'); i.readOnly=true; i.classList.add(ok?'right':'wrong'); },
    answer:q=>C.plain?`<b>${tx(q.a[0])}</b>`:`<code class="inl">${esc(q.a[0])}</code>`, plain:q=>q.a[0], given:()=>Q.val
  },
  bug:{
    render(q){ return `<div class="bugs">${q.lines.map((l,i)=>`<button class="bugline${C.plain?' cl':''}" data-i="${i}"><span class="no">${i+1}</span><span>${inl(l)}</span></button>`).join('')}</div>`; },
    wire(q,box){ box.querySelectorAll('.bugline').forEach(b=>b.onclick=()=>{ if(Q.locked) return; box.querySelectorAll('.bugline').forEach(x=>x.classList.toggle('sel',x===b)); Q.sel=+b.dataset.i; ready(true); tone('tap'); }); },
    hint(q,box){ const keep=pick(q.lines.map((_,i)=>i).filter(i=>i!==q.a)); box.querySelectorAll('.bugline').forEach(b=>{ const i=+b.dataset.i; if(i!==q.a&&i!==keep){ b.classList.add('gone'); if(Q.sel===i){ Q.sel=undefined; b.classList.remove('sel'); ready(false);} } }); },
    check:q=>Q.sel===q.a,
    reveal(q,ok,box){ box.querySelectorAll('.bugline').forEach(b=>{ const i=+b.dataset.i; b.classList.remove('sel'); if(i===q.a) b.classList.add('right'); else if(i===Q.sel) b.classList.add('wrong'); }); },
    answer:q=>C.plain?`<b>${tx(q.lines[q.a])}</b>`:`dòng ${q.a+1}`, plain:q=>`${C.plain?'phát biểu':'dòng'} ${q.a+1}: ${q.lines[q.a]}`, given:q=>`${C.plain?'phát biểu':'dòng'} ${Q.sel+1}: ${q.lines[Q.sel]}`
  }
};
function atoms(f){ const st=[{}]; let i=0; while(i<f.length){ const ch=f[i];
  if(ch==='('){ st.push({}); i++; }
  else if(ch===')'){ i++; let m=''; while(/\d/.test(f[i]||'')) m+=f[i++]; const g=st.pop(), t=st[st.length-1]; for(const k in g) t[k]=(t[k]||0)+g[k]*(+m||1); }
  else if(/[A-Z]/.test(ch)){ let el=ch; i++; while(/[a-z]/.test(f[i]||'')) el+=f[i++]; let m=''; while(/\d/.test(f[i]||'')) m+=f[i++]; const t=st[st.length-1]; t[el]=(t[el]||0)+(+m||1); }
  else i++; } return st[0]; }
const gcdN=(x,y)=>y?gcdN(y,x%y):x;
const balStr=(q,c)=>{ const t=(f,i)=>(c[i]>1?c[i]:'')+f; return q.r.map((f,i)=>t(f,i)).join(' + ')+' '+(q.rev?'⇌':'→')+(q.cond?'{'+q.cond+'}':'')+' '+q.p.map((f,j)=>t(f,q.r.length+j)).join(' + '); };
function balCount(q,c){ const L={},Rr={},order=[]; const add=(o,f,k)=>{ const at=atoms(f); for(const e in at){ if(!order.includes(e)) order.push(e); o[e]=(o[e]||0)+at[e]*k; } };
  q.r.forEach((f,i)=>add(L,f,c[i])); q.p.forEach((f,j)=>add(Rr,f,c[q.r.length+j])); return {L,R:Rr,order}; }
T.tf={
  render(q){ Q.v=q.items.map(()=>null); Q.lk=[];
    return codeBlock(q.code)+`<div class="tft">${q.items.map((it,i)=>`<div class="tfr" data-r="${i}"><span class="tfl">${'abcd'[i]})</span><span class="tfs">${tx(it.s)}</span><span class="tfb"><button class="tfo" data-i="${i}" data-v="1" aria-label="Ý ${'abcd'[i]} đúng">Đ</button><button class="tfo" data-i="${i}" data-v="0" aria-label="Ý ${'abcd'[i]} sai">S</button></span></div>`).join('')}</div>`; },
  wire(q,box){ box.querySelectorAll('.tfo').forEach(b=>b.onclick=()=>{ if(Q.locked) return; const i=+b.dataset.i; if(Q.lk[i]) return; Q.v[i]=b.dataset.v==='1'; box.querySelectorAll(`.tfo[data-i="${i}"]`).forEach(x=>x.classList.toggle('on',x===b)); tone('tap'); ready(Q.v.every(v=>v!==null)); }); },
  hint(q,box){ const i=q.items.findIndex((it,k)=>!Q.lk[k]&&Q.v[k]!==it.a); const k= i>=0 ? i : q.items.findIndex((_,k)=>!Q.lk[k]); if(k<0) return; Q.v[k]=q.items[k].a; Q.lk[k]=true; box.querySelectorAll(`.tfo[data-i="${k}"]`).forEach(x=>{ x.classList.toggle('on',(x.dataset.v==='1')===q.items[k].a); x.classList.add('lk'); }); },
  check:q=>q.items.every((it,i)=>Q.v[i]===it.a),
  reveal(q,ok,box){ box.querySelectorAll('.tfr').forEach((r,i)=>{ const good=Q.v[i]===q.items[i].a; r.classList.add(good?'right':'wrong'); if(!good) r.insertAdjacentHTML('beforeend',`<span class="tfa">Đáp án: ${q.items[i].a?'Đúng':'Sai'}</span>`); }); },
  answer:q=>q.items.map((it,i)=>`<b>${'abcd'[i]})</b> ${it.a?'Đúng':'Sai'}`).join(' · '), plain:q=>q.items.map((it,i)=>`${'abcd'[i]}) ${it.a?'Đúng':'Sai'}`).join('; '), given:q=>Q.v.map((v,i)=>`${'abcd'[i]}) ${v===null?'?':v?'Đúng':'Sai'}`).join('; ')
};
T.match={
  render(q){ Q.m=q.pairs.map(()=>null); Q.lk=[]; Q.sel=0; Q.rb=shuffle(q.pairs.map((_,i)=>i));
    return `<div class="mt">${q.pairs.map((p,i)=>`<button class="mrow" data-i="${i}"><span class="ml">${tx(p[0])}</span><span class="mr" id="mr${i}"></span></button>`).join('')}</div><div class="bank mbank">${Q.rb.map(j=>`<button class="tok ct mtok" data-j="${j}">${tx(q.pairs[j][1])}</button>`).join('')}</div>`; },
  wire(q,box){
    Q.upd=()=>{ box.querySelectorAll('.mrow').forEach(r=>{ const i=+r.dataset.i, j=Q.m[i]; r.classList.toggle('cur',Q.sel===i&&j==null&&!Q.locked); r.classList.toggle('f',j!=null); r.classList.toggle('lk',!!Q.lk[i]); $('mr'+i).innerHTML= j==null?'<span class="mq">chọn ở dưới</span>':tx(q.pairs[j][1]); });
      box.querySelectorAll('.mtok').forEach(t=>t.classList.toggle('used',Q.m.includes(+t.dataset.j))); ready(Q.m.every(v=>v!=null)); };
    box.querySelectorAll('.mrow').forEach(r=>r.onclick=()=>{ if(Q.locked) return; const i=+r.dataset.i; if(Q.lk[i]) return; Q.m[i]=null; Q.sel=i; tone('tap'); Q.upd(); });
    box.querySelectorAll('.mtok').forEach(t=>t.onclick=()=>{ if(Q.locked) return; const j=+t.dataset.j; if(Q.m.includes(j)) return; let i=Q.sel; if(i==null||i<0||Q.m[i]!=null) i=Q.m.indexOf(null); if(i<0) return; Q.m[i]=j; Q.sel=Q.m.indexOf(null); tone('tap'); Q.upd(); });
    Q.upd(); },
  hint(q){ const i=q.pairs.findIndex((p,k)=>!Q.lk[k]&&!(Q.m[k]!=null&&q.pairs[Q.m[k]][1]===p[1])); if(i<0) return; const k=Q.m.indexOf(i); if(k>=0) Q.m[k]=null; Q.m[i]=i; Q.lk[i]=true; Q.sel=Q.m.indexOf(null); Q.upd(); },
  check:q=>q.pairs.every((p,i)=>Q.m[i]!=null&&q.pairs[Q.m[i]][1]===p[1]),
  reveal(q,ok,box){ box.querySelectorAll('.mrow').forEach(r=>{ const i=+r.dataset.i, good=Q.m[i]!=null&&q.pairs[Q.m[i]][1]===q.pairs[i][1]; r.classList.remove('cur'); r.classList.add(good?'right':'wrong'); if(!good) r.insertAdjacentHTML('beforeend',`<span class="tfa">Đúng: ${tx(q.pairs[i][1])}</span>`); }); },
  answer:q=>`<div class="olist">${q.pairs.map(p=>`<div>${tx(p[0])} → <b>${tx(p[1])}</b></div>`).join('')}</div>`,
  plain:q=>q.pairs.map(p=>p[0]+' → '+p[1]).join('; '), given:q=>q.pairs.map((p,i)=>p[0]+' → '+(Q.m[i]==null?'?':q.pairs[Q.m[i]][1])).join('; ')
};
T.grp={
  render(q){ Q.v=q.items.map(()=>null); Q.lk=[];
    return codeBlock(q.code)+`<div class="gcats">${q.cats.map((c,k)=>`<span class="gc gc${k}"><b>${k+1}</b>${tx(c)}</span>`).join('')}</div><div class="tft">${q.items.map((it,i)=>`<div class="tfr grow" data-r="${i}"><span class="tfs">${tx(it.s)}</span><span class="tfb">${q.cats.map((c,k)=>`<button class="tfo go gc${k}" data-i="${i}" data-v="${k}" aria-label="${esc(it.s)}: ${esc(c)}">${k+1}</button>`).join('')}</span></div>`).join('')}</div>`; },
  wire(q,box){ box.querySelectorAll('.go').forEach(b=>b.onclick=()=>{ if(Q.locked) return; const i=+b.dataset.i; if(Q.lk[i]) return; Q.v[i]=+b.dataset.v; box.querySelectorAll(`.go[data-i="${i}"]`).forEach(x=>x.classList.toggle('on',x===b)); tone('tap'); ready(Q.v.every(v=>v!==null)); }); },
  hint(q,box){ const i=q.items.findIndex((it,k)=>!Q.lk[k]&&Q.v[k]!==it.c); if(i<0) return; Q.v[i]=q.items[i].c; Q.lk[i]=true; box.querySelectorAll(`.go[data-i="${i}"]`).forEach(x=>{ x.classList.toggle('on',+x.dataset.v===q.items[i].c); x.classList.add('lk'); }); },
  check:q=>q.items.every((it,i)=>Q.v[i]===it.c),
  reveal(q,ok,box){ box.querySelectorAll('.grow').forEach((r,i)=>{ const good=Q.v[i]===q.items[i].c; r.classList.add(good?'right':'wrong'); if(!good) r.insertAdjacentHTML('beforeend',`<span class="tfa">Đúng: nhóm ${q.items[i].c+1}</span>`); }); },
  answer:q=>`<div class="olist">${q.cats.map((c,k)=>`<div><b>${k+1}. ${tx(c)}:</b> ${q.items.filter(it=>it.c===k).map(it=>tx(it.s)).join(', ')||'—'}</div>`).join('')}</div>`,
  plain:q=>q.cats.map((c,k)=>c+': '+q.items.filter(it=>it.c===k).map(it=>it.s).join(', ')).join('; '), given:q=>q.items.map((it,i)=>it.s+' → '+(Q.v[i]==null?'?':q.cats[Q.v[i]])).join('; ')
};
T.bal={
  render(q){ Q.c=q.a.map(()=>1); Q.lk=[];
    const term=(f,i)=>`<div class="bt"><div class="bs"><button class="bb" data-i="${i}" data-d="1" aria-label="Tăng hệ số của ${f}">▲</button><input class="bc" data-i="${i}" type="number" inputmode="numeric" min="1" max="30" value="1" aria-label="Hệ số của ${f}"><button class="bb" data-i="${i}" data-d="-1" aria-label="Giảm hệ số của ${f}">▼</button></div><div class="bf">${chem(f)}</div></div>`;
    const ar= q.cond ? chem((q.rev?'⇌':'→')+'{'+q.cond+'}') : (q.rev?'⇌':'→');
    return `<div class="beq">${q.r.map((f,i)=>term(f,i)).join('<span class="bp">+</span>')}<span class="ba">${ar}</span>${q.p.map((f,j)=>term(f,q.r.length+j)).join('<span class="bp">+</span>')}</div><div class="bscale" id="bscale"></div><div class="btab" id="btab"></div><div class="hinttxt" id="bnote"></div>`; },
  wire(q,box){
    Q.draw=()=>{ box.querySelectorAll('.bc').forEach(inp=>{ const i=+inp.dataset.i; if(document.activeElement!==inp) inp.value=Q.c[i]; inp.disabled=!!Q.lk[i]||!!Q.locked; inp.classList.toggle('lk',!!Q.lk[i]); });
      const {L,R:Rr,order}=balCount(q,Q.c); let tl=0,tr=0,allok=true;
      const rows=order.map(e=>{ const l=L[e]||0,r=Rr[e]||0; tl+=l; tr+=r; const ok=l===r; if(!ok) allok=false; return `<tr class="${ok?'ok':'no'}"><td>${e}</td><td>${l}</td><td>${r}</td><td>${ok?'✓':'✗'}</td></tr>`; }).join('');
      $('btab').innerHTML=`<table><thead><tr><th>Nguyên tố</th><th>Vế trái</th><th>Vế phải</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
      const ang= allok?0:Math.max(-14,Math.min(14,(tr-tl)*2.5));
      $('bscale').innerHTML=`<svg viewBox="0 0 220 74" aria-hidden="true"><path d="M104 74 L110 22 L116 74Z" fill="var(--muted)"/><g transform="rotate(${ang} 110 22)" style="transition:transform .3s"><line x1="22" y1="22" x2="198" y2="22" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><path d="M22 22 L6 48 H38 Z" fill="${allok?'#12955F':'#FFC83D'}" opacity=".85"/><path d="M198 22 L182 48 H214 Z" fill="${allok?'#12955F':'#FFC83D'}" opacity=".85"/><text x="22" y="64" text-anchor="middle" font-size="11" fill="var(--muted)">trái ${tl}</text><text x="198" y="64" text-anchor="middle" font-size="11" fill="var(--muted)">phải ${tr}</text></g><circle cx="110" cy="22" r="5" fill="var(--ink)"/></svg><span class="${allok?'bal-ok':''}">${allok?'Đã cân bằng số nguyên tử':'Chưa cân bằng'}</span>`; };
    box.querySelectorAll('.bb').forEach(b=>b.onclick=()=>{ if(Q.locked) return; const i=+b.dataset.i; if(Q.lk[i]) return; Q.c[i]=Math.max(1,Math.min(30,Q.c[i]+(+b.dataset.d))); tone('tap'); Q.draw(); });
    box.querySelectorAll('.bc').forEach(inp=>inp.oninput=()=>{ const v=parseInt(inp.value,10); if(v>=1&&v<=30){ Q.c[+inp.dataset.i]=v; Q.draw(); } });
    box.querySelectorAll('.bc').forEach(inp=>inp.onblur=()=>{ inp.value=Q.c[+inp.dataset.i]; });
    Q.draw(); ready(true);
  },
  hint(q){ const i=Q.c.findIndex((v,k)=>v!==q.a[k]&&!Q.lk[k]); if(i<0) return; Q.c[i]=q.a[i]; Q.lk[i]=true; Q.draw(); },
  check(q){ const {L,R:Rr,order}=balCount(q,Q.c); const bal=order.every(e=>(L[e]||0)===(Rr[e]||0)); Q.minErr= bal && Q.c.reduce(gcdN)!==1; return bal && !Q.minErr; },
  reveal(q,ok){ Q.draw(); if(Q.minErr) $('bnote').textContent='Đã đủ số nguyên tử nhưng hệ số chưa tối giản: hãy chia cho ước chung.'; },
  answer:q=>`<div class="eq">${chem(balStr(q,q.a))}</div>`, plain:q=>balStr(q,q.a).replace(/\{([^}]*)\}/g,'($1)'), given:q=>balStr(q,Q.c).replace(/\{([^}]*)\}/g,'($1)')
};
const codeOf=q=> q.t==='match' ? q.pairs.map(p=>p[0]+'  ↔  ?').join('\n')+'\nCác lựa chọn: '+q.pairs.map(p=>p[1]).join('; ') : q.t==='grp' ? 'Nhóm: '+q.cats.join(' | ')+'\n'+q.items.map(it=>'- '+it.s).join('\n') : q.t==='tf' ? (q.code?q.code+'\n':'')+q.items.map((it,i)=>'abcd'[i]+') '+it.s).join('\n') : q.t==='bal' ? balStr(q,q.a.map(()=>1)).replace(/\{([^}]*)\}/g,'($1)')+' (chưa cân bằng)' : q.t==='bug'||q.t==='order' ? q.lines.join('\n') : (q.code||'');

function step(){
  const {q}=L.queue[0]; Q={}; top();
  const box=$('lbody');
  box.innerHTML=`<div class="qwrap">${(L.kind==='review'||L.queue[0].tag)?`<span class="tag">${L.kind==='review'?'Ôn tập':L.queue[0].tag}</span>`:''}<h2 class="qh${q.q.length>130?' sm':''}">${tx(q.q)}</h2>${q.svg||''}${T[q.t].render(q)}</div>`;
  box.scrollTop=0; T[q.t].wire(q,box);
  footCheck(); top(); if(q.t==='bal') ready(true);
  if(sample&&!S.tipTutor){ S.tipTutor=1; save(); toast('Bí chỗ nào thì chạm biểu tượng trò chuyện ở góc trên để hỏi gia sư nhé','chat'); }
}
function footCheck(){
  const showHint=S.hints>0 && !Q.hinted;
  $('foot').innerHTML=`<div class="frow">${showHint?`<button class="hintb" id="hint" aria-label="Dùng gợi ý, còn ${S.hints}">${I.bulb(24)}${S.hints}</button>`:''}<button class="btn" id="check" disabled>Kiểm tra</button></div>`;
  const ok=Q.ready; $('check').onclick=check;
  $('hint')&&($('hint').onclick=()=>{ const q=L.queue[0].q; if(Q.locked) return; S.hints--; save(); Q.hinted=true; T[q.t].hint(q,$('lbody')); tone('coin'); const was=!$('check').disabled; footCheck(); ready(was || (q.t==='fill'&&Q.f.every(v=>v!=null)) || (q.t==='order'&&Q.pool.length===0) || (q.t==='tf'&&Q.v.every(v=>v!==null)) || (q.t==='grp'&&Q.v.every(v=>v!==null)) || (q.t==='match'&&Q.m.every(v=>v!=null)) || q.t==='bal'); });
}
const OKW=['Chuẩn luôn!','Tuyệt vời!','Chính xác!','Quá đỉnh!','Giỏi lắm!','Đúng rồi!'];
function check(){
  const it=L.queue[0], q=it.q, ok=T[q.t].check(q), fresh=!L.tried.has(it.id), first=fresh&&!Q.hinted;
  Q.locked=true; T[q.t].reveal(q,ok,$('lbody'));
  if(fresh) srs(it.id, ok&&!Q.hinted&&!Q.asked);
  if(ok){ L.done++; if(first) L.first++; L.combo++; L.maxCombo=Math.max(L.maxCombo,L.combo); tone('ok'); buzz(12); bump('correct'); bump('combo',L.combo,true); }
  else { L.tried.add(it.id); L.combo=0; tone('bad'); buzz([30,40,30]); }
  top();
  const extra= ok&&first ? `<span class="lcoin" style="margin-left:auto">+2${I.coin(20)}</span>` : '';
  $('foot').innerHTML=`<div class="sheet ${ok?'ok':'bad'}"><div class="shm ${ok?'hop':'droop'}">${mascot(ok?'joy':'sad',null,'26 -14 132 132')}</div>
    <div class="sh-h"><span class="${ok?'ok-ic':'bad-ic'}">${ok?I.check(18):I.cross(18)}</span>${ok?pick(OKW):'Chưa đúng rồi'}${ok&&L.combo>=3?`<span style="font-size:16px;display:flex;align-items:center">${I.flame(18)}${L.combo}</span>`:''}${extra}</div>
    ${ok?'':`<div class="sh-a">Đáp án đúng: ${T[q.t].answer(q)}</div>`}
    <p class="sh-w">${tx(q.w)}${ok?'':' Câu này sẽ quay lại ở cuối bài.'}${ok&&Q.hinted?' Câu đã dùng gợi ý sẽ được ôn lại sớm.':''}</p>
    <div class="sh-btns">${sample?`<button class="btn ghost" id="ask">Hỏi gia sư</button>`:''}<button class="btn ${ok?'okb':'badb'}" id="next">Tiếp tục</button></div></div>`;
  $('next').onclick=()=>{ L.queue.shift(); if(!ok) L.queue.push(it); L.queue.length ? step() : finish(); };
  $('ask')&&($('ask').onclick=()=>openTutor('q'));
}
function finish(){
  const acc=Math.round(100*L.first/L.total), perfect=L.first===L.total, secs=Math.round((Date.now()-L.t0)/1000);
  let base, chest;
  if(L.kind==='lesson'){ const k=C.pfx+L.u+'-'+L.l, replay=!!S.done[k]; base=L.first*2+(replay?4:10)+(perfect?5:0); S.done[k]={acc:Math.max(acc,S.done[k]?.acc||0)}; chest=4+(Math.random()*9|0)+(perfect?4:0); }
  else { base=L.total+5; chest=2+(Math.random()*5|0); }
  addCoins(base); tone('done'); if(perfect) confetti();
  if(L.kind==='lesson'){ bump('lessons'); if(perfect) bump('perfect'); } else bump('review');
  result({base,chest,acc,secs,perfect,title: perfect?'Hoàn hảo!':(L.kind==='review'?'Ôn xong rồi!':'Xong bài rồi!'),
    sub: L.kind==='review' ? 'Ôn đúng lúc sắp quên là cách nhớ lâu nhất.' : perfect ? 'Không sai câu nào. Đỉnh thật!' : 'Những câu sai sẽ quay lại trong phần Ôn tập.'});
}
function result(r){
  screen='result';
  app.innerHTML=`<div class="screen"><div class="rbody">
    <div class="rhero">${mascot('joy')}<div class="chestwrap" id="chest">${chestSVG(false)}</div></div>
    <div class="gain" id="gain"></div>
    <h1>${esc(r.title)}</h1><p>${esc(r.sub)}</p>
    <div class="stats">
      <div class="stat" style="--sc:#D39A0E"><span>Vàng</span><b>+${r.base}</b></div>
      <div class="stat" style="--sc:#12955F"><span>Chính xác</span><b>${r.acc}%</b></div>
      <div class="stat" style="--sc:#2B72D6"><span>Thời gian</span><b>${Math.floor(r.secs/60)}:${String(r.secs%60).padStart(2,'0')}</b></div>
    </div>
    <p class="goal" id="goal"></p>
  </div><div class="foot"><button class="btn" id="cont">Mở rương thưởng</button></div></div>`;
  const goal=()=>{ const tc=todayCoins(), st=streakNow(); $('goal').innerHTML=`${I.flame(20)} Chuỗi ${st} ngày · ${tc>=GOAL?'Đã đạt mục tiêu hôm nay':`Còn ${GOAL-tc} vàng nữa là đạt mục tiêu hôm nay`}`; };
  goal();
  let opened=false;
  const open=()=>{ if(opened) return; opened=true; const w=$('chest'); w.innerHTML=chestSVG(true); w.classList.add('opened');
    addCoins(r.chest); tone('coin'); setTimeout(()=>tone('coin'),140); burst(w,16); buzz([10,30,10]);
    $('gain').innerHTML=`+${r.chest} ${I.coin(28)} từ rương`; goal(); $('cont').textContent='Tiếp tục'; };
  $('chest').onclick=open;
  $('cont').onclick=()=>{ if(!opened) return open(); tone('tap'); home('learn'); };
}
function confirmQuit(){
  const m=document.createElement('div'); m.className='modal';
  m.innerHTML=`<div class="mcard">${mascot('sad')}<h3>Dừng bài giữa chừng?</h3><p>Còn ${L.total-L.done} câu nữa thôi. Thoát bây giờ sẽ mất vàng và rương của bài này.</p><button class="btn" id="stay">Học tiếp</button><button class="btn ghost" id="leave">Thoát</button></div>`;
  document.body.appendChild(m);
  m.querySelector('#stay').onclick=()=>m.remove();
  m.querySelector('#leave').onclick=()=>{ m.remove(); home(); };
  m.onclick=e=>{ if(e.target===m) m.remove(); };
}

/* ---------- boss challenge ---------- */
let B=null;
function startBoss(u,l){
  const isW=l!=null, les=isW?C.units[u].lessons[l]:null;
  screen='boss'; const b=isW?les.w:C.units[u].boss; B={u,l,b,tries:0,key:C.pfx+u+(isW?'-'+l:''),write:isW};
  const KEYS= C.mode==='van' ? [['“','“'],['”','”'],['…','…'],['–',' – '],[':',': '],[';','; '],['(','('],[')',')'],['/',' / ']] : C.chem ? [['→',' → '],['+',' + '],['⇌',' ⇌ '],['↑','↑'],['↓','↓'],['t°','t°'],['(','('],[')',')'],['2','2'],['3','3'],['⇒','⇒']] : [['⇥','    '],[':',':'],['(','('],[')',')'],['"','"'],['=','='],['[','['],[']',']'],['+','+'],['<','<'],['>','>'],['%','%'],[',',','],['#','#']];
  app.innerHTML=`<div class="screen" style="--uc:${C.units[u].c}"><div class="ltop"><button class="x" id="quit" aria-label="Về bản đồ">${I.close(26)}</button><div class="btitle" style="display:flex;align-items:center;gap:6px">${isW?I.pen(24)+' Bài viết':I.trophy(26)+' Thử thách chặng '+(u+1)}</div><span class="lcoin" style="margin-left:auto">${I.coin(20)}+${isW?20:30}</span>${sample?`<button class="tbtn" id="tut" aria-label="Hỏi gia sư" title="Hỏi gia sư">${I.chat(22)}</button>`:''}</div>
    <div class="lbody" id="lbody">
      <div class="bq">${mascot('happy')}<p>${tx(b.q)}</p></div>
      ${isW&&les.card.p?`<div class="hb-box"><b>${I.bulb(18)} Gợi ý làm bài</b><p>${tx(les.card.p.replace(/^Gợi ý:\s*/,''))}</p></div>`:''}${isW&&C.units[u].hb?`<button class="btn ghost hbbtn" id="hbBtn" style="margin-bottom:12px">${I.book(20)} Xem sơ đồ trong sổ tay</button>`:''}
      <div class="editor"><div class="keys">${KEYS.map(([k],i)=>`<button data-k="${i}" aria-label="Chèn ${k==='⇥'?'4 dấu cách':k}">${k}</button>`).join('')}</div>
      <textarea id="ed"${C.plain?' class="ct"':''} spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="${C.chem?'Viết câu trả lời ở đây. Ví dụ: Fe + CuSO4 → FeSO4 + Cu':C.plain?'Viết đoạn văn của em ở đây…':'# Viết code Python ở đây'}" aria-label="Khung trả lời"></textarea><div class="edprev" id="edprev"></div></div>
      <div id="bfb"></div>
    </div><div class="foot"><button class="btn" id="submit"></button></div></div>`;
  const ed=$('ed'); ed.value=S.draft[B.key]||''; const prev=()=>{ if(C.chem) $('edprev').innerHTML=ed.value.trim()?chem(ed.value):''; }; prev();
  let tmr; const keep=()=>{ prev(); clearTimeout(tmr); tmr=setTimeout(()=>{ S.draft[B.key]=ed.value; save(); },400); };
  const ins=t=>{ ed.focus(); ed.setRangeText(t,ed.selectionStart,ed.selectionEnd,'end'); keep(); };
  app.querySelectorAll('.keys button').forEach(btn=>{ btn.onpointerdown=e=>e.preventDefault(); btn.onclick=()=>ins(KEYS[+btn.dataset.k][1]); });
  ed.addEventListener('input',keep);
  ed.addEventListener('keydown',e=>{
    if(C.plain) return;
    if(e.key==='Tab'){ e.preventDefault(); ins('    '); }
    else if(e.key==='Enter'){ e.preventDefault(); const line=ed.value.slice(0,ed.selectionStart).split('\n').pop(); let ind=line.match(/^ */)[0]; if(/:\s*$/.test(line)) ind+='    '; ins('\n'+ind); }
  });
  $('quit').onclick=()=>{ S.draft[B.key]=ed.value; save(); home('learn'); };
  $('tut')&&($('tut').onclick=()=>openTutor('boss'));
  $('hbBtn')&&($('hbBtn').onclick=()=>openHB(C.units[u].hb));
  bossButton();
}
function bossButton(){ const s=$('submit'); if(!s||!B||s.dataset.done) return; s.textContent= sample ? 'Nộp bài cho gia sư chấm' : 'Xong rồi, so với bài mẫu'; s.onclick= sample ? gradeAI : selfCheck; }
async function gradeAI(){
  const code=$('ed').value.trim(), fb=$('bfb'), s=$('submit');
  if(code.length<8){ toast(C.plain?'Viết câu trả lời trước rồi hẵng nộp nhé':'Viết code trước rồi hẵng nộp nhé'); return; }
  s.disabled=true; fb.innerHTML=`<div class="fb"><span class="dots">Gia sư đang chạy thử bài của em</span></div>`; fb.scrollIntoView({block:'nearest'});
  const prompt= C.mode==='van' ? `Bạn là giáo viên Ngữ văn chấm đoạn văn của học sinh lớp 9 ở Việt Nam (chương trình 2018).\nĐề bài: ${B.b.q}\nTiêu chí đạt: ${B.b.crit}\nĐoạn văn của học sinh:\n${code}\nHãy đánh giá theo tiêu chí: đúng yêu cầu đề, có câu chủ đề, đủ ý, dẫn chứng phù hợp, liên kết mạch lạc, chính tả và diễn đạt, độ dài gần đúng yêu cầu. Chấm công bằng, khích lệ; đạt khi đáp ứng cơ bản các tiêu chí dù chưa hay. TUYỆT ĐỐI không viết lại đoạn văn hay viết sẵn câu cho học sinh chép.` : C.chem ? `Bạn là giáo viên Hoá học chấm bài cho học sinh lớp 9 ở Việt Nam (môn Khoa học tự nhiên 9, chương trình 2018, tên chất theo IUPAC như sách mới).
Đề bài: ${B.b.q}
Tiêu chí đạt: ${B.b.crit}
Bài làm của học sinh (chỉ số trong công thức có thể viết bằng số thường, ví dụ H2O):
${code}
Hãy kiểm tra công thức, cân bằng phương trình, điều kiện phản ứng và lập luận. Chấp nhận cách diễn đạt khác nếu đúng bản chất. Viết sai công thức hoặc chưa cân bằng thì chưa đạt.` : `Bạn là giáo viên Tin học chấm bài Python cho học sinh lớp 9–10 ở Việt Nam.
Đề bài: ${B.b.q}
Tiêu chí đạt: ${B.b.crit}
Bài làm của học sinh (Python 3):
\`\`\`python
${code}
\`\`\`
Hãy chạy thử bài làm trong đầu với vài bộ dữ liệu. Chấp nhận mọi cách giải đúng; bỏ qua khác biệt nhỏ về chữ hiển thị nếu không ảnh hưởng kết quả. Lỗi cú pháp thì chưa đạt.`;
  const tail=`
Trả về DUY NHẤT một đối tượng JSON, không kèm chữ nào khác:
{"dat": true hoặc false, "nhan_xet": "1–2 câu tiếng Việt, khen cụ thể điều làm tốt và nêu lỗi chính nếu có", "goi_y": "nếu chưa đạt: một gợi ý hướng suy nghĩ, TUYỆT ĐỐI không viết lời giải hoàn chỉnh hay bài đã sửa sẵn; nếu đạt: một ý nâng cao nhỏ để thử thêm"}`;
  try{
    const r=await sample.json(prompt+'\n'+tail,{modelTier:'default'});
    B.tries++;
    if(r&&r.dat){ passBoss(B.write?20:30,r); }
    else{
      fb.innerHTML=`<div class="fb bad"><h3>Gần được rồi!</h3><p>${md(r?.nhan_xet||'Bài chưa đạt yêu cầu.')}</p>${r?.goi_y?`<p><b>Gợi ý:</b> ${md(r.goi_y)}</p>`:''}${B.tries>=2?`<button class="linkbtn" id="showsol">${C.mode==='van'?'Xem dàn ý gợi ý':'Xem bài mẫu'}</button><div id="sol"></div>`:''}</div>`;
      $('showsol')&&($('showsol').onclick=()=>{ $('sol').innerHTML=codeBlock(B.b.sol)+`<p>${C.mode==='van'?'Dựa vào dàn ý, em tự viết lại đoạn văn theo cách của mình rồi nộp lần nữa nhé.':'Đọc hiểu bài mẫu, rồi tự gõ lại theo cách của em và nộp lần nữa nhé.'}</p>`; $('showsol').remove(); });
      tone('bad'); s.disabled=false; s.textContent='Nộp lại';
    }
  }catch(e){ const m=aiErr(e); fb.innerHTML=`<div class="fb"><p>${esc(m||'Đã dừng chấm.')}</p></div>`; s.disabled=false; if(!sample) bossButton(); }
}
function selfCheck(){
  const code=$('ed').value.trim(), fb=$('bfb');
  if(code.length<8){ toast(C.plain?'Tự viết câu trả lời trước rồi hẵng so với bài mẫu nhé':'Tự viết code trước rồi hẵng so với bài mẫu nhé'); return; }
  fb.innerHTML=`<div class="fb"><h3>${C.mode==='van'?'Dàn ý gợi ý':'Bài mẫu'}</h3><p>Không cần giống từng chữ. Em kiểm tra xem bài mình có làm đúng các ý này không: ${tx(B.b.crit)}</p>${codeBlock(B.b.sol)}<div class="row"><button class="btn okb" id="yes">Bài mình đúng ý</button><button class="btn ghost" id="no">Mình sửa tiếp</button></div></div>`;
  fb.scrollIntoView({block:'nearest'});
  $('yes').onclick=()=>passBoss(B.write?10:15,null);
  $('no').onclick=()=>{ fb.innerHTML=''; $('ed').focus(); };
}
function passBoss(n,r){
  const store= B.write ? S.done : S.boss; const firstTime=!store[B.key]; store[B.key]= B.write ? {acc:100} : true; S.draft[B.key]=$('ed').value; if(B.write&&firstTime) bump('lessons'); const got=firstTime?n:Math.round(n/3); addCoins(got); tone('done'); confetti();
  const fb=$('bfb');
  fb.innerHTML=`<div class="fb ok"><h3 style="display:flex;align-items:center;gap:6px">${B.write?I.pen(24)+' Hoàn thành bài viết!':I.trophy(26)+' Vượt qua thử thách!'} +${got} ${I.coin(22)}</h3>${r?`<p>${md(r.nhan_xet||'')}</p>${r.goi_y?`<p><b>Thử thêm:</b> ${md(r.goi_y)}</p>`:''}`:(C.mode==='van'?'<p>Tự viết được một đoạn văn hoàn chỉnh là bước tiến lớn nhất. Chặng mới đã mở!</p>':C.chem?'<p>Tự trình bày được cả bài là bước tiến lớn nhất. Chặng mới đã mở!</p>':'<p>Tự viết được chương trình hoàn chỉnh là bước tiến lớn nhất. Chặng mới đã mở!</p>')}</div>`;
  fb.scrollIntoView({block:'nearest'}); burst(fb.querySelector('h3'),12);
  const s=$('submit'); s.dataset.done='1'; s.disabled=false; s.className='btn okb'; s.textContent='Về bản đồ'; s.onclick=()=>home('learn');
}

/* ---------- tutor chat (per question) ---------- */
const CHATS=new Map(); let TU=null;
const TNAME={match:'ghép đôi',grp:'phân loại vào nhóm',tf:'đúng/sai 4 ý',bal:'cân bằng phương trình (em chỉnh hệ số)',mc:'trắc nghiệm',fill:'điền vào chỗ trống',order:'sắp xếp theo thứ tự',type:'tự gõ đáp án',bug:'tìm dòng lỗi'};
const mdx=t=>{ const h=md(t); return C.chem ? h.split(/(<[^>]+>)/).map(p=>p.startsWith('<')?p:p.replace(/([A-Za-z\)])(\d+)/g,'$1<sub>$2</sub>')).join('') : h; };
function tutorCtx(){
  const subj= C.subj ? C.subj : C.mode==='lsdl' ? 'Lịch sử & Địa lí 9 (Kết nối tri thức), ôn giữa HK I: Sử Bài 2 châu Âu và Mỹ 1918–1945, Bài 3 châu Á 1918–1945; Địa Bài 3 lao động và việc làm, Bài 5 nông nghiệp. Ưu tiên số liệu giáo viên năm 2024 trong câu hỏi và lời giải; không tự thay bằng số liệu năm khác, không suy diễn mức tăng 13,8% hoặc hệ số 3,5 lần còn chưa rõ. Hướng dẫn từng bước, không làm hộ' : C.mode==='khtn' ? 'Khoa học tự nhiên 9 (Kết nối tri thức): Vật lí, Hoá học, Sinh học — ôn thi giữa học kì I (công và công suất, khúc xạ ánh sáng, dãy hoạt động hoá học, quy luật Mendel). Hướng dẫn từng bước, không làm hộ' : C.mode==='math' ? 'Toán 9 (chương trình 2018), ôn thi vào 10' : C.mode==='en' ? 'Tiếng Anh 9, ôn thi vào 10 (giải thích bằng tiếng Việt, ví dụ bằng tiếng Anh)' : C.mode==='van' ? 'Ngữ văn 9 (chương trình 2018, bộ sách Kết nối tri thức)' : C.chem ? 'Hoá học lớp 9 (Khoa học tự nhiên 9, chương trình 2018; dùng tên chất theo IUPAC như sách giáo khoa mới, ví dụ ethylic alcohol, acetic acid)' : 'Lập trình Python (Tin học 10)';
  const base=`Bạn là "Trăn", gia sư ${subj} thân thiện của một học sinh lớp 9–10 ở Việt Nam, đang trò chuyện ngay trong app luyện tập. Xưng "mình", gọi học sinh là "em". Trả lời bằng tiếng Việt, ngắn gọn (khoảng 40–90 từ), dễ hiểu, khích lệ. Không dùng tiêu đề markdown. ${C.chem?'Viết công thức hoá học dạng thường như H2O, CO2. ':''}Chỉ bàn về nội dung học tập; nếu em hỏi chuyện ngoài lề thì vui vẻ kéo về bài.`;
  if(TU.kind==='boss'){
    const draft=($('ed')?.value||'').trim();
    return `${base}

Em đang làm bài THỬ THÁCH tự luận.
Đề bài: ${B.b.q}
Tiêu chí chấm (chỉ để bạn tham khảo, không đọc nguyên văn cho em): ${B.b.crit}
Bài làm hiện tại của em: ${draft?'\n'+draft:'(chưa viết gì)'}

Quy tắc bắt buộc: KHÔNG viết hộ lời giải hoàn chỉnh, không đưa ${C.mode==='van'?'đoạn văn hoàn chỉnh, câu văn viết sẵn để chép hay bài sửa lại':C.chem?'phương trình hay đáp án hoàn chỉnh của đề':'đoạn code giải được đề hay code đã sửa sẵn'}. Được phép: gợi ý hướng làm từng bước, đặt câu hỏi dẫn dắt, chỉ ra chỗ sai trong bài của em (nói dòng nào, sai kiểu gì) để em tự sửa, giải thích khái niệm bằng ví dụ nhỏ KHÁC với đề. Nếu em xin lời giải, từ chối nhẹ nhàng và đưa một gợi ý cụ thể hơn.`;
  }
  const q=TU.q, code=codeOf(q), done=TU.locked;
  let opts='';
  if(q.t==='mc') opts='Các phương án (thứ tự trên màn hình của em đã bị xáo, nên đừng gọi phương án bằng số hay chữ cái):\n'+q.o.map(o=>'- '+o).join('\n');
  else if(q.t==='fill') opts='Các lựa chọn để điền: '+q.bank.join(', ');
  else if(q.t==='bug') opts='Các dòng/phát biểu:\n'+q.lines.map((l,i)=>`${i+1}. ${l}`).join('\n');
  else if(q.t==='order') opts='Các mục cần sắp xếp (đã bị xáo trộn): '+shuffle(q.lines).join(' | ');
  let s=`${base}

Câu hỏi hiện tại (dạng ${q.t==='bug'&&C.plain?'tìm phát biểu hoặc câu sai':TNAME[q.t]}): ${q.q}
${code&&q.t!=='bug'&&q.t!=='order'?(C.plain&&!C.chem?'Nội dung kèm theo:\n'+code:C.chem?'Nội dung kèm theo:\n'+code.replace(/\{([^}]*)\}/g,'($1)'):'Đoạn code:\n```python\n'+code+'\n```')+'\n':''}${opts?opts+'\n':''}`;
  if(done){
    s+=`
Em ĐÃ trả lời: ${TU.given} — kết quả: ${TU.ok?'ĐÚNG':'SAI'}.
Đáp án đúng: ${T[q.t].plain(q)}
Giải thích chuẩn: ${q.w}

Bây giờ hãy giải thích thoải mái: vì sao đáp án đúng, em có thể đã hiểu nhầm ở đâu, cho ví dụ tương tự. Nếu em xin câu tương tự để luyện, hãy ra MỘT câu mới cùng dạng (không kèm đáp án), chờ em trả lời rồi chấm và giải thích.`;
  } else {
    s+=`
Đáp án đúng (CHỈ để bạn định hướng gợi ý — TUYỆT ĐỐI không nói ra): ${T[q.t].plain(q)}

Em CHƯA trả lời câu này. Nhiệm vụ: giúp em tự tìm ra đáp án. Quy tắc bắt buộc: không nói đáp án, không loại trừ hay chỉ thẳng vào phương án cụ thể nào, không xác nhận đúng/sai khi em đoán thử (hãy bảo em bấm Kiểm tra). Được phép: nhắc lại khái niệm, đưa ví dụ nhỏ KHÁC với câu hỏi, đặt câu hỏi dẫn dắt từng bước. Nếu em xin đáp án, từ chối nhẹ nhàng và đưa một gợi ý rõ hơn.`;
  }
  return s;
}
function openTutor(kind){
  if(!sample){ toast('Gia sư AI chưa sẵn sàng trong lần mở này'); return; }
  const id= kind==='boss' ? 'boss:'+B.key : L.queue[0].id;
  if(!CHATS.has(id)) CHATS.set(id,{msgs:[],state:null});
  const ch=CHATS.get(id);
  TU={kind,id,ch,q:kind==='q'?L.queue[0].q:null,locked:kind==='q'&&!!Q.locked,ok:null,given:null,ctl:null,busy:false};
  if(TU.locked){ const q=TU.q; TU.ok=T[q.t].check(q); TU.given=T[q.t].given(q); }
  const state= kind==='boss'?'boss':TU.locked?(TU.ok?'right':'wrong'):'open';
  if(ch.msgs.length && ch.state==='open' && state!=='open') ch.msgs.push({role:'note',text:`Em đã trả lời: ${TU.ok?'đúng rồi':'chưa đúng'}. Giờ mình giải thích thoải mái nhé!`});
  ch.state=state;
  const sub= state==='boss'?'Gợi ý và chỉ lỗi, không viết hộ bài':state==='open'?'Gợi ý để em tự tìm ra đáp án':'Đã có kết quả, hỏi gì cũng được';
  const qtext= kind==='boss'?B.b.q:TU.q.q;
  const ov=document.createElement('div'); ov.className='tutor'; ov.id='tutor';
  ov.innerHTML=`<div class="tsheet" role="dialog" aria-label="Hỏi đáp với gia sư">
    <div class="thead">${mascot('happy',S.eq,'34 -34 116 116')}<div><b>Gia sư Trăn</b><small>${sub}</small></div><button class="x" id="tclose" aria-label="Đóng">${I.close(26)}</button></div>
    <div class="tq">${tx(qtext)}</div>
    <div class="tmsgs" id="tmsgs" aria-live="polite"></div>
    <div class="tchips" id="tchips"></div>
    <div class="trow"><textarea id="tinput" rows="1" placeholder="Hỏi gia sư về câu này…" aria-label="Câu hỏi cho gia sư"></textarea><button class="tsend" id="tsend" aria-label="Gửi">${I.send(22)}</button></div>
  </div>`;
  document.body.appendChild(ov);
  ov.onclick=e=>{ if(e.target===ov) closeTutor(); };
  $('tclose').onclick=closeTutor;
  const inp=$('tinput');
  inp.addEventListener('input',()=>{ inp.style.height='auto'; inp.style.height=Math.min(120,inp.scrollHeight)+'px'; });
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey&&matchMedia('(pointer:fine)').matches){ e.preventDefault(); tSend(inp.value); } });
  $('tsend').onclick=()=>{ if(TU.busy){ TU.ctl&&TU.ctl.abort(); } else tSend(inp.value); };
  drawChat();
  if(matchMedia('(pointer:fine)').matches) setTimeout(()=>inp.focus(),80);
}
function closeTutor(){ if(TU&&TU.busy&&TU.ctl) TU.ctl.abort(); $('tutor')?.remove(); TU=null; }
function chipsFor(){
  const st=TU.ch.state;
  if(st==='boss') return ['Mình nên bắt đầu thế nào?','Xem giúp bài mình sai ở đâu','Giải thích lại yêu cầu đề'];
  if(st==='open') return ['Cho mình một gợi ý nhỏ','Giải thích lại khái niệm này','Mình nên bắt đầu từ đâu?'];
  if(st==='wrong') return ['Vì sao mình sai?','Giải thích đáp án đúng','Cho mình ví dụ khác','Ra câu tương tự để mình luyện'];
  return ['Giải thích sâu hơn','Có bẫy nào hay gặp không?','Ra câu tương tự để mình luyện'];
}
function drawChat(){
  const box=$('tmsgs'); if(!box) return;
  const greet= TU.ch.state==='boss' ? 'Mình không viết hộ bài đâu, nhưng sẽ gợi ý từng bước và chỉ lỗi để em tự sửa. Em đang vướng ở đâu?'
    : TU.ch.state==='open' ? 'Bí à? Hỏi mình nhé. Mình sẽ gợi ý để em tự tìm ra đáp án, chứ không nói luôn đâu.'
    : TU.ch.state==='wrong' ? 'Sai một lần là nhớ lâu hơn đấy! Em muốn mình giải thích chỗ nào?' : 'Làm tốt lắm! Em muốn hiểu sâu thêm chỗ nào không?';
  let h=`<div class="msg a local">${esc(greet)}</div>`;
  TU.ch.msgs.forEach(m=>{
    if(m.role==='note') h+=`<div class="msg note">${esc(m.text)}</div>`;
    else if(m.role==='user') h+=`<div class="msg u${m.failed?' dim':''}">${esc(m.text)}</div>`;
    else h+=`<div class="msg a${m.err?' err':''}">${m.pending&&!m.text?'<span class="dots">Trăn đang nghĩ</span>':mdx(m.text)}</div>`;
  });
  box.innerHTML=h; box.scrollTop=box.scrollHeight;
  $('tchips').innerHTML= TU.busy ? '' : chipsFor().map(c=>`<button class="tchip">${esc(c)}</button>`).join('');
  $('tchips').querySelectorAll('.tchip').forEach(b=>b.onclick=()=>tSend(b.textContent));
  const sb=$('tsend'); sb.classList.toggle('stop',TU.busy); sb.innerHTML= TU.busy?I.stop(20):I.send(22); sb.setAttribute('aria-label',TU.busy?'Dừng':'Gửi');
}
async function tSend(text){
  text=String(text||'').trim(); if(!text||!TU||TU.busy) return;
  const me=TU, msgs=me.ch.msgs;
  if(me.kind==='q'&&!me.locked) Q.asked=true;
  const um={role:'user',text}, bot={role:'assistant',text:'',pending:true};
  msgs.push(um,bot);
  const inp=$('tinput'); inp.value=''; inp.style.height='auto';
  me.busy=true; me.ctl=new AbortController(); drawChat();
  let turns=[], first=true;
  for(const m of msgs){ if(m===bot) break; if(m.failed||m.role==='note') continue;
    if(m.role==='user'){ turns.push({role:'user',content: first ? tutorCtx()+'\n\n---\nTin nhắn đầu tiên của em: '+m.text : m.text}); first=false; }
    else turns.push({role:'assistant',content:m.text}); }
  if(turns.length>11) turns=[turns[0],...turns.slice(-10)];
  const paint=()=>{ if(TU!==me) return; const box=$('tmsgs'); const el=box&&box.lastElementChild; if(el){ el.innerHTML=mdx(bot.text); box.scrollTop=box.scrollHeight; } };
  try{
    await sample(turns,{modelTier:'quick',cache:false,signal:me.ctl.signal,onText:({text})=>{ bot.text=text; bot.pending=false; paint(); }});
    if(!bot.text){ bot.text='Mình chưa nghĩ ra câu trả lời, em hỏi lại theo cách khác nhé.'; bot.err=true; um.failed=bot.failed=true; }
  }catch(e){
    if(e&&e.text){ bot.text=e.text; }
    else { bot.text= e&&e.code==='cancelled' ? 'Đã dừng.' : aiErr(e)||'Có lỗi, thử lại nhé.'; bot.err=true; um.failed=bot.failed=true; }
  }finally{ bot.pending=false; me.busy=false; if(TU===me) drawChat(); }
}

/* ---------- handbook (sổ tay lí thuyết) ---------- */
const HBC={}; let HBQ='';
const hbHTML=h=> HBC[h.id] || (HBC[h.id]=h.body());
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
function openHB(openId){
  document.querySelector('.hbov')?.remove();
  const ov=document.createElement('div'); ov.className='hbov';
  ov.innerHTML=`<div class="hbsheet" role="dialog" aria-label="Sổ tay lí thuyết">
    <div class="ltop"><button class="x" id="hbClose" aria-label="Đóng">${I.close(26)}</button><div class="btitle">Sổ tay lí thuyết</div></div>
    <div class="hbsearch"><input id="hbq" placeholder="Tìm: ẩn dụ, câu đặc biệt, lục bát…" value="${esc(HBQ)}" aria-label="Tìm trong sổ tay"></div>
    <div class="lbody" id="hbList"></div></div>`;
  document.body.appendChild(ov);
  const draw=()=>{
    const q=fold(HBQ.trim()); let h='', last='';
    HANDBOOK.forEach(s=>{
      const body=hbHTML(s); const hit=!q || fold(s.t+' '+body.replace(/<[^>]+>/g,' ')).includes(q);
      if(!hit) return;
      if(s.part!==last){ h+=`<div class="hbpart">${esc(s.part)}</div>`; last=s.part; }
      h+=`<details class="hbsec" id="hb-${s.id}" ${(openId===s.id||q)?'open':''}><summary>${esc(s.t)}</summary><div class="hbbody">${body}</div></details>`;
    });
    $('hbList').innerHTML= h || '<p class="note">Không tìm thấy mục phù hợp.</p>';
  };
  draw();
  $('hbq').oninput=e=>{ HBQ=e.target.value; draw(); };
  $('hbClose').onclick=()=>ov.remove();
  if(openId) requestAnimationFrame(()=>document.getElementById('hb-'+openId)?.scrollIntoView({block:'start'}));
}

/* ---------- keyboard ---------- */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.querySelector('.tutor')){ closeTutor(); return; }
  if(e.key==='Escape'&&document.querySelector('.hbov')){ document.querySelector('.hbov').remove(); return; }
  if(document.querySelector('.hbov')) return;
  if(e.target.tagName==='TEXTAREA'||document.querySelector('.modal')||document.querySelector('.tutor')) return;
  if(e.key==='Enter'){ const b=$('next')||$('check')||$('go')||$('cont'); if(b&&!b.disabled){ e.preventDefault(); b.click(); } }
  else if(/^[1-4]$/.test(e.key) && e.target.tagName!=='INPUT' && screen==='lesson' && !Q.locked){ const o=document.querySelectorAll('.opt')[+e.key-1]; o&&o.click(); }
});
window.__curQ=()=>L&&L.queue&&L.queue[0]&&L.queue[0].q;
applyTheme(); home('learn');
(function splash(){ let seen=false; try{ seen=sessionStorage.getItem('tran-splash')==='1'; sessionStorage.setItem('tran-splash','1'); }catch(e){}
  if(seen||location.hash==='#test') return;
  const s=document.createElement('div'); s.className='splash';
  s.innerHTML=`<div class="splogo">${mascot('joy',{skin:'indigo',lv:0},'40 -2 104 104')}</div><div class="wm">Trăn</div><div class="tagl">Học mỗi ngày · Lớn mỗi ngày</div><div class="spbar"><i></i></div>`;
  document.body.appendChild(s); const go=()=>{ s.classList.add('out'); setTimeout(()=>s.remove(),400); }; s.onclick=go; setTimeout(go, matchMedia('(prefers-reduced-motion: reduce)').matches?300:1500);
})();
})();

