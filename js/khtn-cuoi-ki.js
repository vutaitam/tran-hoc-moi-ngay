/* ===== KHTN 9 · cuối HK I · Vật lí Bài 8 (Thấu kính) · Hóa học Bài 20 (Tách kim loại, hợp kim) · Sinh học Bài 38 (Nucleic acid và gene) ===== */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const nf=(x,d=2)=>String(+(+x).toFixed(d)).replace('.',',');
const nv=(x,d=2)=>{ const c=nf(x,d); return [c,c.replace(',','.')]; };
const mc=(q,correct,cands,w)=>{ const o=[String(correct)]; for(const c of cands){ const s=String(c); if(!o.includes(s)) o.push(s); if(o.length===4) break; } let k=1; while(o.length<4){ o.push(String(correct).replace(/\d+/,m=>String(+m+k*7))); k++; } return {t:'mc',q,o,a:0,w}; };
const ty=(q,a,w)=>({t:'type',q,a,w});
const tf=(q,items,w)=>({t:'tf',q,items,w});
const M=(q,o,w)=>({t:'mc',q,o,a:0,w});
const TF=(q,items,w)=>({t:'tf',q,items:items.map(([s,a])=>({s,a})),w});
const Ty=(q,a,w)=>({t:'type',q,a,w});
const F=(q,code,bank,a,w)=>({t:'fill',q,code,bank,a,w,prose:1});
const O=(q,lines,w)=>({t:'order',q,lines,w});
const P=(q,pairs,w)=>({t:'match',q,pairs,w});
const G=(q,cats,items,w)=>({t:'grp',q,cats,items:items.map(([s,c])=>({s,c})),w});
const L=(h,p,qs,gen,o={})=>({card:{h,p,...(o.svg?{svg:o.svg}:{}),...(o.k?{k:o.k}:{})},qs,gen:gen||[],...(o.min?{min:o.min}:{})});
const FC=(h,cards)=>({fc:cards.map(([f,b])=>({f,b})),card:{h,p:'Tự trả lời trong đầu rồi mới lật thẻ. Chưa nhớ thì thẻ quay lại cuối lượt.',k:'Thẻ ghi nhớ'},qs:[]});

/* ---------- Hình vẽ tia sáng qua thấu kính (SVG tự tính) ---------- */
const lensSVG=(kind,f,d,h=34,cap)=>{
  const X=180,Y=90,hc=kind==='ht'; const fS=f, dd=d;
  const imD= hc ? dd*fS/(dd-fS) : -dd*fS/(dd+fS);   // d' có dấu: > 0 ảnh thật (bên phải), < 0 ảnh ảo
  const bx=X-dd, by=Y-h, ix=X+imD, iy=Y+h*imD/dd;
  const real= hc && dd>fS;
  const ln=(x1,y1,x2,y2,c,dash,w=1.6)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${dash?' stroke-dasharray="4 3"':''}/>`;
  const arr=(x,y1,y2,c)=>`<line x1="${x.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="2.4"/><path d="M${(x-4).toFixed(1)},${(y2+(y2<y1?7:-7)).toFixed(1)} L${x.toFixed(1)},${y2.toFixed(1)} L${(x+4).toFixed(1)},${(y2+(y2<y1?7:-7)).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
  const tx=(x,y,t,c='currentColor',a='middle')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="11" font-weight="700" fill="${c}" text-anchor="${a}">${t}</text>`;
  const R1='#E0592F', R2='#2E7FC1', OB='#7C4DDB', IM='#12955F';
  let s=`<svg viewBox="0 0 360 180" class="lens" role="img" aria-label="Sơ đồ tia sáng qua thấu kính ${hc?'hội tụ':'phân kì'}" style="width:100%;max-width:420px;display:block;margin:10px auto"><rect x="0" y="0" width="360" height="180" rx="12" fill="none"/>`;
  s+=ln(8,Y,352,Y,'currentColor',false,1)+`<path d="M${X-4},${Y-7} L${X},${Y} L${X-4},${Y+7}" fill="none" stroke="none"/>`;
  s+= hc ? `<path d="M${X},18 Q${X+15},${Y} ${X},162 Q${X-15},${Y} ${X},18Z" fill="rgba(80,150,220,.16)" stroke="currentColor" stroke-width="1.6"/>` : `<path d="M${X-9},18 L${X+9},18 Q${X-3},${Y} ${X+9},162 L${X-9},162 Q${X+3},${Y} ${X-9},18Z" fill="rgba(80,150,220,.16)" stroke="currentColor" stroke-width="1.6"/>`;
  for(const [x,t] of [[X-fS,'F'],[X+fS,'F′']]) s+=`<circle cx="${x}" cy="${Y}" r="2.6" fill="currentColor"/>`+tx(x,Y+15,t);
  s+=tx(X,Y+15,'O')+tx(X+10,34,'Δ','currentColor','start').replace('Δ','');
  // vật
  s+=arr(bx,Y,by,OB)+tx(bx,Y+14,'A',OB)+tx(bx-2,by-6,'B',OB);
  // tia 1: song song trục -> sau thấu kính
  const dir1= hc ? [fS,h] : [fS,-h];            // hướng sau thấu kính
  const endX=352, t1=(endX-X)/dir1[0];
  s+=ln(bx,by,X,by,R1);
  if(hc){
    if(real){ const sl1=(iy-by)/(ix-X), ex=Math.min(endX,ix+22); s+=ln(X,by,ix,iy,R1)+ln(ix,iy,ex,iy+sl1*(ex-ix),R1,false,1.2); }
    else { s+=ln(X,by,endX,by+dir1[1]*t1,R1)+ln(X,by,ix,iy,R1,true); }
  } else { s+=ln(X,by,endX,by+dir1[1]*t1,R1)+ln(X,by,ix,iy,R1,true)+ln(X-0.01,by,X-fS,Y,R1,true); }
  // tia 2: qua quang tâm
  const sl=(Y-by)/(X-bx); s+=ln(bx,by,X,Y,R2)+ln(X,Y,endX,Y+sl*(endX-X),R2);
  if(!real) s+=ln(bx,by,ix,iy,R2,true);
  // ảnh
  const ic= real?IM:IM;
  if(Math.abs(iy-Y)>1) s+=(real?arr(ix,Y,iy,ic):`<g opacity=".85">${arr(ix,Y,iy,ic).replace(/stroke-width="2.4"/g,'stroke-width="2.4" stroke-dasharray="4 3"')}</g>`)+tx(ix,Y+(iy>Y?-6:15),'A′',ic)+tx(ix-2,iy+(iy>Y?14:-6),'B′',ic);
  if(cap) s+=`<text x="180" y="176" font-size="10.5" fill="currentColor" text-anchor="middle" opacity=".8">${cap}</text>`;
  return s+`</svg>`;
};
window.lensSVG=lensSVG;
const nature=(kind,d,f)=>{ if(kind==='pk') return 'ảnh ảo, cùng chiều, nhỏ hơn vật'; if(d>2*f) return 'ảnh thật, ngược chiều, nhỏ hơn vật'; if(d===2*f) return 'ảnh thật, ngược chiều, bằng vật'; if(d>f) return 'ảnh thật, ngược chiều, lớn hơn vật'; return 'ảnh ảo, cùng chiều, lớn hơn vật'; };
const NAT=['ảnh thật, ngược chiều, nhỏ hơn vật','ảnh thật, ngược chiều, bằng vật','ảnh thật, ngược chiều, lớn hơn vật','ảnh ảo, cùng chiều, lớn hơn vật','ảnh ảo, cùng chiều, nhỏ hơn vật'];

/* ---------- Bộ sinh câu hỏi số liệu ---------- */
const LP=[[10,15],[20,30],[12,18],[15,20],[10,20],[20,40],[15,30],[12,24],[10,12],[8,12],[6,9],[30,45],[20,25],[18,24],[16,20]];
const DNAV=()=>({A:ri(3,9)*100,G:ri(4,12)*100});
Object.assign(GEN,{
 ck_lens_img(){ const kind=pk(['ht','ht','ht','pk']); const f=pk([40,50]); let d; if(kind==='ht') d=pk([Math.round(f*2.6),f*2,Math.round(f*1.5),Math.round(f*.55)]); else d=pk([Math.round(f*1.5),f*2,Math.round(f*.8)]);
   const ans=nature(kind,d,f); return {t:'mc',svg:lensSVG(kind,f,d,32),q:`Quan sát hình: vật AB đặt trước thấu kính ${kind==='ht'?'hội tụ':'phân kì'}. Ảnh A′B′ của vật là`,o:[ans,...sh(NAT.filter(x=>x!==ans)).slice(0,3)],a:0,w:`Thấu kính ${kind==='ht'?'hội tụ':'phân kì'}, vật ${kind==='pk'?'ở bất kì vị trí nào':d>2*f?'ngoài 2f':d===2*f?'đúng 2f':d>f?'trong khoảng f đến 2f':'trong tiêu cự'}: ${ans}.`}; },
 ck_lens_d(){ const [f,d]=pk(LP), h=pk([2,3,4,5,6,8]); const dp=d*f/(d-f); return ty(`Vật sáng AB cao ${h} cm đặt vuông góc với trục chính của một thấu kính hội tụ (A nằm trên trục chính), cách thấu kính ${d} cm. Thấu kính có tiêu cự ${f} cm. Tính khoảng cách từ ảnh A′B′ đến thấu kính (cm).`,nv(dp),`Dùng hai cặp tam giác đồng dạng: A′B′/AB = d′/d và A′B′/AB = (d′ − f)/f ⇒ d′/d = (d′ − f)/f ⇒ d′ = d.f/(d − f) = ${d}.${f}/${d-f} = ${nf(dp)} cm.`); },
 ck_lens_h(){ const [f,d]=pk(LP), h=pk([2,3,4,5,6,8,10]); const dp=d*f/(d-f), hp=h*dp/d; return ty(`Vật sáng AB cao ${h} cm đặt vuông góc với trục chính của thấu kính hội tụ tiêu cự ${f} cm, cách thấu kính ${d} cm (d > f). Tính chiều cao của ảnh A′B′ (cm).`,nv(hp),`Tam giác đồng dạng cho d′/d = (d′ − f)/f ⇒ d′ = d.f/(d − f) = ${nf(dp)} cm. Rồi A′B′/AB = d′/d ⇒ A′B′ = ${h} . ${nf(dp)} / ${d} = ${nf(hp)} cm.`); },
 ck_lens_tf(){ const [f,d]=pk(LP.filter(x=>x[1]>x[0]*1.2)), h=pk([3,4,5,6]); const dp=d*f/(d-f), hp=h*dp/d; const wrongP=dp+pk([5,10,15]); const big=hp>h;
   return tf(`Vật sáng AB cao ${h} cm vuông góc trục chính của thấu kính hội tụ, A nằm trên trục, cách thấu kính ${d} cm; tiêu cự ${f} cm. Các nhận định sau đúng hay sai?`,sh([
    {s:'Ảnh A′B′ là ảnh thật.',a:true},{s:`Ảnh cách thấu kính ${nf(dp)} cm.`,a:true},{s:'Ảnh cùng chiều với vật.',a:false},{s:`Ảnh cao ${nf(big?hp-pk([1,2]):hp+pk([1,2]))} cm.`,a:false}]),
    `Vật ngoài tiêu cự nên ảnh thật, ngược chiều. d′ = ${nf(dp)} cm; A′B′ = ${nf(hp)} cm.`); },
 ck_lens_f(){ const f=pk([10,12,15,18,20,25,30]); const kind=pk(['pk','ht']);
   if(kind==='pk') return ty(`Tia tới song song với trục chính của một thấu kính phân kì, cho tia ló có đường kéo dài cắt trục chính tại một điểm cách quang tâm O của thấu kính ${f} cm. Độ lớn tiêu cự của thấu kính là bao nhiêu cm?`,[String(f)],`Đường kéo dài của tia ló đi qua tiêu điểm F nên f = OF = ${f} cm.`);
   return ty(`Một thấu kính hội tụ có tiêu cự ${f} cm. Khoảng cách giữa hai tiêu điểm F và F′ là bao nhiêu cm?`,[String(2*f)],`FF′ = 2f = ${2*f} cm.`); },
 ck_alloy_c(){ const n=pk([0.005,0.006,0.007,0.008,0.009,0.01]), m=10, pc=+(n*12/m*100).toFixed(2), V=+(n*24.79).toFixed(5);
   return ty(`Nung một mẫu thép thường có khối lượng ${m} gam trong O2 dư, thu được ${nf(V,5)} lít khí CO2 (ở đkc, 1 mol khí chiếm 24,79 lít). Tính thành phần phần trăm theo khối lượng của carbon trong mẫu thép (làm tròn 2 chữ số thập phân).`,nv(pc),`n(CO2) = ${nf(V,5)} : 24,79 = ${nf(n,3)} mol = n(C). m(C) = ${nf(n*12,3)} g. %C = ${nf(n*12,3)} / ${m} . 100 = ${nf(pc)}%.`); },
 ck_gang_kg(){ const x=pk([60,70,80,90]), T=pk([1,2,5]), y=pk([94,95,96]); const fe2o3=T*1000*x/100, fe=fe2o3*112/160, gang=fe/(y/100);
   const sub=Math.random()<.4; if(sub) return ty(`Một loại quặng hematite chứa ${x}% Fe2O3 về khối lượng (các tạp chất còn lại không chứa sắt). Tính khối lượng (kg) Fe2O3 có trong ${T} tấn quặng trên.`,[String(fe2o3)],`${T} tấn = ${T*1000} kg. m(Fe2O3) = ${T*1000} . ${x}% = ${fe2o3} kg.`);
   return ty(`Một loại quặng hematite chứa ${x}% Fe2O3 về khối lượng. Từ ${T} tấn quặng trên điều chế được bao nhiêu kg gang chứa ${y}% Fe về khối lượng (giả sử hiệu suất phản ứng đạt 100%)? Kết quả làm tròn đến hàng phần mười.`,nv(gang,1),`m(Fe2O3) = ${fe2o3} kg. Trong Fe2O3, Fe chiếm 112/160 = 70% ⇒ m(Fe) = ${nf(fe,2)} kg. m(gang) = ${nf(fe,2)} : ${y}% ≈ ${nf(gang,1)} kg.`); },
 ck_dna_N(){ const {A,G}=DNAV(); return ty(`Một phân tử DNA có ${A} nucleotide loại A và ${G} nucleotide loại G. Tính tổng số nucleotide của phân tử DNA.`,[String(2*(A+G))],`A = T = ${A}; G = C = ${G}. N = 2A + 2G = ${2*(A+G)}.`); },
 ck_dna_T(){ const {A,G}=DNAV(); return ty(`Một phân tử DNA có ${A} nucleotide loại A và ${G} nucleotide loại G. Tính số nucleotide loại T.`,[String(A)],`Theo nguyên tắc bổ sung, T = A = ${A}.`); },
 ck_dna_L(){ const {A,G}=DNAV(), N=2*(A+G), L=N/2*3.4; return ty(`Một phân tử DNA có ${A} nucleotide loại A và ${G} nucleotide loại G. Tính chiều dài của phân tử DNA (đơn vị Å, mỗi nucleotide cao 3,4 Å trên một mạch).`,nv(L,0),`N = ${N}; mỗi mạch có ${N/2} nucleotide ⇒ L = ${N/2} . 3,4 = ${nf(L,0)} Å.`); },
 ck_dna_H(){ const {A,G}=DNAV(); return ty(`Một phân tử DNA có ${A} nucleotide loại A và ${G} nucleotide loại G. Tính số liên kết hydrogen giữa hai mạch của phân tử DNA.`,[String(2*A+3*G)],`A–T có 2 liên kết H, G–C có 3 liên kết H: H = 2A + 3G = ${2*A} + ${3*G} = ${2*A+3*G}.`); },
 ck_dna_cycle(){ const c=ri(50,300); return ty(`Một gene có ${c} chu kì xoắn (mỗi chu kì xoắn gồm 10 cặp nucleotide). Tính tổng số nucleotide của gene.`,[String(c*20)],`Số cặp nucleotide = ${c}.10 = ${c*10}; N = 2 . ${c*10} = ${c*20}.`); },
 ck_gene_len(){ const N=pk([1200,1500,1800,2000,2400,3000,3600]); const L=N/2*3.4; return mc(`Một gene có ${N} nucleotide. Chiều dài của gene là`,`${nf(L,0)} Å`,[`${nf(N*3.4,0)} Å`,`${nf(N*3.4/4,0)} Å`,`${nf(L/10,0)} Å`],`L = (N/2) . 3,4 = ${nf(L,0)} Å. Nhớ chia đôi N vì DNA có 2 mạch.`); },
 ck_gene_N(){ const N=pk([1200,1500,2000,2400,3000,3600]); const L=N/2*3.4; return ty(`Một gene dài ${nf(L,0)} Å. Tổng số nucleotide của gene đó là bao nhiêu?`,[String(N)],`N = 2L/3,4 = 2 . ${nf(L,0)} / 3,4 = ${N}.`); },
 ck_dna_pct(){ const a=pk([15,20,22,25,28,30,35]); return ty(`Một gene có nucleotide loại A chiếm ${a}% tổng số nucleotide. Tính phần trăm số nucleotide loại G (%).`,[String(50-a)],`%A + %G = 50% ⇒ %G = 50% − ${a}% = ${50-a}%.`); },
 ck_dna_tf(){ const {A,G}=DNAV(), N=2*(A+G), H=2*A+3*G, L=N/2*3.4; const bad=(v)=>v+pk([100,200,300]);
   const f=[{s:`Tổng số nucleotide là ${N}.`,a:true},{s:`Số nucleotide loại T là ${A}.`,a:true},{s:`Số liên kết hydrogen là ${bad(H)}.`,a:false},{s:`Chiều dài phân tử là ${nf(L+340,0)} Å.`,a:false}];
   return tf(`Một phân tử DNA có ${A} nucleotide loại A và ${G} nucleotide loại G. Nhận định nào đúng, sai?`,sh(f),`N = ${N}; T = A = ${A}; H = 2A + 3G = ${H}; L = ${nf(L,0)} Å.`); },
 ck_dna_mach(){ const n=ri(5,7); const S=Array.from({length:n},()=>pk(['A','T','G','C'])).join(''); const c={A:'T',T:'A',G:'C',C:'G'}; const out=S.split('').map(x=>c[x]).join('');
   return ty(`Một đoạn mạch đơn của phân tử DNA có trình tự − ${S.split('').join(' − ')} −. Viết trình tự mạch bổ sung (gõ liền các chữ cái, ví dụ ATGC).`,[out,out.toLowerCase()],`Áp dụng nguyên tắc bổ sung: A–T, G–C ⇒ ${out.split('').join(' − ')}.`); },
 ck_rna_kind(){ const it=pk([['vận chuyển amino acid đến ribosome','tRNA'],['làm khuôn để tổng hợp chuỗi polypeptide','mRNA'],['là thành phần cấu tạo nên ribosome','rRNA'],['mang thông tin di truyền từ DNA ra tế bào chất','mRNA']]); return mc(`Loại RNA có chức năng ${it[0]} là`,it[1],['tRNA','mRNA','rRNA','DNA'].filter(x=>x!==it[1]),`${it[1]}: ${it[0]}.`); }
});

/* ========= VẬT LÍ BÀI 8 ========= */
const KH=[];
KH.push({free:1,t:'Lí 8 · Thấu kính',s:'hội tụ · phân kì · tia đặc biệt · dựng ảnh · d′ và A′B′',c:'#2F6FDB',gl:'f',lessons:[
FC('Thẻ nhớ thấu kính',[
['Thấu kính là gì?','Khối chất trong suốt (thuỷ tinh, nhựa) giới hạn bởi hai mặt cong, hoặc một mặt cong và một mặt phẳng.'],
['Nhận biết thấu kính hội tụ?','Phần rìa mỏng hơn phần giữa.'],
['Nhận biết thấu kính phân kì?','Phần rìa dày hơn phần giữa.'],
['Chùm tia tới song song trục chính qua thấu kính hội tụ cho gì?','Chùm tia ló hội tụ tại tiêu điểm chính F của thấu kính.'],
['Chùm tia tới song song trục chính qua thấu kính phân kì cho gì?','Chùm tia ló phân kì; đường kéo dài của các tia ló gặp nhau tại tiêu điểm chính F.'],
['Quang tâm O là gì?','Điểm chính giữa của thấu kính; tia sáng qua O truyền thẳng.'],
['Trục chính Δ là gì?','Đường thẳng đi qua quang tâm O và vuông góc với mặt thấu kính.'],
['Tiêu điểm chính F, F′?','Hai điểm trên trục chính, nằm hai bên thấu kính, cách đều quang tâm O.'],
['Tiêu cự f?','f = OF = OF′. Khoảng cách giữa hai tiêu điểm là 2f.'],
['Hai tia sáng đặc biệt qua thấu kính hội tụ?','(1) Tia tới qua quang tâm O: truyền thẳng. (2) Tia tới song song trục chính: tia ló qua tiêu điểm F′.'],
['Hai tia sáng đặc biệt qua thấu kính phân kì?','(1) Tia qua quang tâm O: truyền thẳng. (2) Tia tới song song trục chính: tia ló có đường kéo dài qua tiêu điểm F.'],
['Cách vẽ ảnh của điểm sáng S?','Vẽ hai tia đặc biệt xuất phát từ S; giao điểm của hai tia ló (hoặc đường kéo dài) là ảnh S′.'],
['Cách vẽ ảnh của vật AB vuông góc trục chính, A nằm trên trục?','Vẽ ảnh B′ của B bằng hai tia đặc biệt; từ B′ hạ đường vuông góc xuống trục chính cắt tại A′; A′B′ là ảnh.'],
['Ảnh thật khác ảnh ảo thế nào?','Ảnh thật: hứng được trên màn, ngược chiều vật. Ảnh ảo: không hứng được trên màn, cùng chiều vật.'],
['Thấu kính hội tụ, vật ngoài tiêu cự (d > f)?','Ảnh thật, ngược chiều. d > 2f: nhỏ hơn vật; d = 2f: bằng vật; f < d < 2f: lớn hơn vật.'],
['Thấu kính hội tụ, vật trong tiêu cự (d < f)?','Ảnh ảo, cùng chiều, lớn hơn vật (như kính lúp).'],
['Thấu kính phân kì cho ảnh thế nào?','Luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự.'],
['Công thức tính nhanh (thấu kính hội tụ, ảnh thật)?','A′B′/AB = d′/d và 1/f = 1/d + 1/d′. Với d = OA, d′ = OA′.']
]),
L('Mẹo nhớ nhanh: "Mỏng rìa là Hội, dày rìa là Phân"','Hội tụ: rìa mỏng, giữa dày. Phân kì: rìa dày, giữa mỏng.\nHội tụ: ảnh thật (ngoài tiêu cự) ngược chiều; vào trong tiêu cự thì ảnh ảo, cùng chiều, lớn. Phân kì: lúc nào cũng ảnh ảo, cùng chiều, nhỏ.\nCâu thần chú: "Thật thì ngược, ảo thì xuôi". (Thật = ngược chiều, ảo = cùng chiều.)\nTia đặc biệt: "Qua O thì thẳng; song song thì đi qua tiêu điểm" (phân kì thì kéo dài mới qua tiêu điểm).',[
G('Xếp mỗi mô tả vào đúng loại thấu kính',['Thấu kính hội tụ','Thấu kính phân kì'],[['Rìa mỏng hơn phần giữa',0],['Luôn cho ảnh ảo nhỏ hơn vật',1],['Có thể cho ảnh thật',0],['Chùm tia ló có đường kéo dài qua F',1],['Dùng làm kính lúp',0],['Tia song song cho tia ló hội tụ tại F′',0]],'Hội tụ: rìa mỏng, có ảnh thật. Phân kì: rìa dày, chỉ ảnh ảo.'),
P('Ghép "thật/ảo" với đặc điểm',[['Ảnh thật','Hứng được trên màn, ngược chiều'],['Ảnh ảo','Không hứng được trên màn, cùng chiều'],['Thấu kính phân kì','Luôn ảnh ảo, nhỏ hơn vật'],['Vật trong tiêu cự (hội tụ)','Ảnh ảo, lớn hơn vật']],'"Thật thì ngược, ảo thì xuôi".'),
F('Điền vào chỗ trống','Thấu kính hội tụ có phần rìa ___ hơn phần giữa; thấu kính phân kì có phần rìa ___ hơn phần giữa.',['mỏng','dày','nhẹ','nặng'],['mỏng','dày'],'Hội tụ: rìa mỏng. Phân kì: rìa dày.')
],[['ck_lens_img',1]],{min:6}),
L('Cấu tạo, phân loại, quang tâm, trục chính, tiêu điểm','Thấu kính làm bằng vật liệu trong suốt (thuỷ tinh, nhựa), giới hạn bởi hai mặt cong hoặc một mặt cong và một mặt phẳng. Có hai loại: hội tụ (rìa mỏng) và phân kì (rìa dày). Quang tâm O là điểm giữa thấu kính, tia qua O truyền thẳng. Trục chính Δ qua O, vuông góc với mặt thấu kính. Tiêu điểm chính F và F′ nằm trên trục chính, hai bên thấu kính, cách đều O. Tiêu cự f = OF = OF′.',[
M('Thấu kính hội tụ có đặc điểm nào sau đây?',['Phần rìa mỏng hơn phần giữa','Phần rìa dày hơn phần giữa','Hai mặt đều phẳng','Luôn làm bằng kim loại'],'Hội tụ: rìa mỏng, giữa dày.'),
M('Thấu kính phân kì có đặc điểm nào sau đây?',['Phần rìa dày hơn phần giữa','Phần rìa mỏng hơn phần giữa','Chỉ có một mặt phẳng','Luôn cho ảnh thật'],'Phân kì: rìa dày, giữa mỏng.'),
M('Tia tới đi qua quang tâm của thấu kính hội tụ cho tia ló',['truyền thẳng theo phương của tia tới','đi qua tiêu điểm','song song với trục chính','có đường kéo dài đi qua tiêu điểm'],'Tia qua quang tâm không bị đổi hướng.'),
M('Trục chính của thấu kính là đường thẳng',['đi qua quang tâm và vuông góc với mặt thấu kính','đi qua tiêu điểm và song song mặt thấu kính','đi qua rìa thấu kính','nằm trên mặt thấu kính'],'Trục chính Δ đi qua O, vuông góc với mặt thấu kính.'),
M('Tiêu điểm chính F và F′ của thấu kính',['nằm trên trục chính, hai bên thấu kính, cách đều quang tâm','nằm trên mặt thấu kính','cùng một phía thấu kính','nằm ngoài trục chính'],'F, F′ đối xứng nhau qua O.'),
M('Một thấu kính có tiêu cự 15 cm. Khoảng cách giữa hai tiêu điểm F và F′ là',['30 cm','15 cm','7,5 cm','45 cm'],'FF′ = 2f = 30 cm.'),
TF('Về thấu kính:',[['Thấu kính hội tụ có phần rìa mỏng hơn phần giữa.',true],['Tiêu cự f = OF = OF′.',true],['Quang tâm O là điểm bất kì trên mặt thấu kính.',false],['Tiêu điểm của thấu kính phân kì được xác định bằng đường kéo dài của tia ló.',true]],'O là điểm giữa thấu kính, không phải điểm bất kì.')
],[['ck_lens_f',2]]),
L('Hai tia sáng đặc biệt','Thấu kính hội tụ: (1) tia tới qua O truyền thẳng; (2) tia tới song song với trục chính cho tia ló qua tiêu điểm F′. Thấu kính phân kì: (1) tia qua O truyền thẳng; (2) tia tới song song với trục chính cho tia ló có đường kéo dài đi qua tiêu điểm F (cùng phía với tia tới). Dùng hai tia này để vẽ ảnh.',[
M('Tia tới song song với trục chính của thấu kính hội tụ cho tia ló',['đi qua tiêu điểm','truyền thẳng','song song trục chính','có đường kéo dài qua tiêu điểm'],'Tia ló đi qua tiêu điểm F′.'),
M('Tia tới song song với trục chính của thấu kính phân kì cho tia ló',['có đường kéo dài đi qua tiêu điểm','đi qua tiêu điểm','truyền thẳng','song song với trục chính'],'Tia ló phân kì, đường kéo dài qua F.'),
M('Tia tới qua quang tâm của thấu kính phân kì cho tia ló',['truyền thẳng theo phương của tia tới','đi qua tiêu điểm','song song trục chính','bị phản xạ'],'Tia qua O truyền thẳng với mọi thấu kính.'),
M('Phát biểu nào sau đây là SAI?',['Tia tới song song trục chính của thấu kính phân kì cho tia ló đi qua tiêu điểm','Tia sáng qua quang tâm truyền thẳng','Tia tới song song trục chính của thấu kính hội tụ cho tia ló qua tiêu điểm','Chùm tia song song qua thấu kính phân kì cho chùm phân kì'],'Ở thấu kính phân kì chỉ đường kéo dài của tia ló mới đi qua tiêu điểm.'),
P('Ghép tia tới với tia ló của thấu kính hội tụ',[['Tia qua quang tâm O','Truyền thẳng'],['Tia song song trục chính','Đi qua tiêu điểm F′'],['Tia qua tiêu điểm F','Song song với trục chính']],'Ba tia đặc biệt của thấu kính hội tụ.'),
O('Sắp xếp các bước vẽ ảnh của điểm sáng S qua thấu kính',['Vẽ tia tới từ S qua quang tâm O','Vẽ tia tới từ S song song với trục chính','Vẽ hai tia ló tương ứng','Tìm giao điểm của hai tia ló (hoặc đường kéo dài): đó là ảnh S′'],'Hai tia đặc biệt → hai tia ló → giao điểm là ảnh.')
],[],{min:6}),
L('Dựng ảnh và tính chất ảnh','Điểm sáng S: vẽ hai tia đặc biệt, giao của hai tia ló là S′. Vật AB vuông góc trục chính (A trên trục): vẽ ảnh B′ của B rồi hạ B′A′ vuông góc trục. Thấu kính hội tụ: vật ngoài tiêu cự cho ảnh thật, ngược chiều (d > 2f nhỏ hơn, d = 2f bằng, f < d < 2f lớn hơn); vật trong tiêu cự cho ảnh ảo, cùng chiều, lớn hơn. Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật. Hình vẽ minh hoạ: tia đỏ song song trục chính, tia xanh qua quang tâm.',[
M('Vật đặt ngoài tiêu cự của thấu kính hội tụ cho ảnh',['thật, ngược chiều với vật','ảo, cùng chiều với vật','ảo, ngược chiều với vật','thật, cùng chiều với vật'],'Ảnh thật luôn ngược chiều với vật.'),
M('Vật đặt trong khoảng tiêu cự của thấu kính hội tụ cho ảnh',['ảo, cùng chiều và lớn hơn vật','thật, ngược chiều','ảo, ngược chiều','thật, nhỏ hơn vật'],'Dùng thấu kính hội tụ làm kính lúp.'),
M('Dùng thấu kính phân kì quan sát dòng chữ, ta thấy',['dòng chữ nhỏ hơn so với khi nhìn bình thường','dòng chữ lớn hơn','dòng chữ bị ngược','không thấy chữ'],'Thấu kính phân kì cho ảnh ảo nhỏ hơn vật.'),
M('Ảnh của vật qua thấu kính phân kì luôn',['ảo, cùng chiều, nhỏ hơn vật','thật, ngược chiều','ảo, lớn hơn vật','có thể hứng trên màn'],'Thấu kính phân kì không cho ảnh thật.'),
M('Đặt ngón tay trước một thấu kính rồi đặt mắt sau thấu kính thấy ảnh cùng chiều và nhỏ hơn ngón tay. Ảnh đó là',['ảnh ảo, thấu kính phân kì','ảnh thật, thấu kính hội tụ','ảnh thật, thấu kính phân kì','ảnh ảo, thấu kính hội tụ'],'Cùng chiều ⇒ ảnh ảo; nhỏ hơn vật ⇒ phân kì.'),
M('Ảnh thật của vật qua thấu kính có thể',['hứng được trên màn','chỉ quan sát bằng mắt, không hứng được','luôn cùng chiều','luôn nhỏ hơn vật'],'Ảnh thật hứng được trên màn.'),
O('Sắp xếp các bước vẽ ảnh A′B′ của vật AB vuông góc trục chính (A trên trục)',['Vẽ tia từ B song song trục chính, vẽ tia ló tương ứng','Vẽ tia từ B qua quang tâm O','Xác định giao điểm B′ của hai tia ló (hoặc đường kéo dài)','Từ B′ hạ đường vuông góc xuống trục chính tại A′','Nối A′B′ là ảnh của vật AB'],'Dựng B′ trước, A′ là hình chiếu của B′ lên trục chính.'),
G('Xếp từng vị trí vật (thấu kính hội tụ) vào đúng loại ảnh',['Ảnh thật, nhỏ hơn vật','Ảnh thật, lớn hơn vật','Ảnh ảo, lớn hơn vật'],[['d > 2f',0],['f < d < 2f',1],['d < f',2],['d = 3f',0],['d = 1,5f',1],['d = 0,5f',2]],'d > 2f: thật nhỏ; f < d < 2f: thật lớn; d < f: ảo lớn.'),
TF('Về ảnh qua thấu kính:',[['Thấu kính hội tụ có thể tạo ảnh thật hoặc ảnh ảo tuỳ vị trí của vật so với tiêu cự.',true],['Ảnh của vật qua thấu kính phân kì luôn nhỏ hơn vật và nằm trong khoảng tiêu cự.',true],['Vật đặt trong tiêu cự của thấu kính hội tụ cho ảnh thật, ngược chiều, nhỏ hơn vật.',false],['Vật đặt trong tiêu cự của thấu kính phân kì cho ảnh thật, ngược chiều.',false]],'Trong tiêu cự: hội tụ cho ảnh ảo lớn hơn; phân kì không cho ảnh thật.')
],[['ck_lens_img',3]],{svg:lensSVG('ht',60,120,32,'Thấu kính hội tụ, vật ở d = 2f: ảnh thật, ngược chiều, bằng vật'),min:8}),
L('Tính toán: khoảng cách và độ cao của ảnh','Với vật AB vuông góc trục chính, A trên trục, qua thấu kính hội tụ cho ảnh thật: hai cặp tam giác đồng dạng cho A′B′/AB = d′/d = (d′ − f)/f ⇒ 1/f = 1/d + 1/d′. Từ đó d′ = d.f/(d − f) và A′B′ = AB.d′/d. Ví dụ d = 30, f = 20: d′ = 60 cm, ảnh cao gấp 2 lần vật.',[
Ty('Vật sáng AB cao 6 cm, A nằm trên trục chính, cách thấu kính hội tụ 30 cm, tiêu cự 20 cm. Tính khoảng cách từ ảnh A′B′ đến thấu kính (cm).',['60'],'d′ = d.f/(d − f) = 30.20/10 = 60 cm.'),
Ty('Với dữ kiện trên (AB = 6 cm, d = 30 cm, f = 20 cm), tính chiều cao của ảnh A′B′ (cm).',['12'],'A′B′ = AB . d′/d = 6 . 60/30 = 12 cm.'),
M('Với dữ kiện trên, ảnh A′B′ có tính chất',['ảnh thật, ngược chiều, lớn hơn vật','ảnh ảo, cùng chiều, lớn hơn vật','ảnh thật, ngược chiều, nhỏ hơn vật','ảnh ảo, ngược chiều'],'f < d < 2f nên ảnh thật, ngược chiều, lớn hơn vật.')
],[['ck_lens_d',3],['ck_lens_h',3],['ck_lens_tf',1]],{min:7})
]});

/* ========= HOÁ HỌC BÀI 20 ========= */
KH.push({free:1,t:'Hoá 20 · Tách kim loại và hợp kim',s:'duralumin · gang · thép · inox · lò cao · luyện thép',c:'#B8641B',gl:'Fe–C',lessons:[
FC('Thẻ nhớ hợp kim, gang, thép',[
['Hợp kim là gì?','Vật liệu kim loại có chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác.'],
['Kim loại cơ bản là gì?','Kim loại chiếm thành phần chính (nhiều nhất) trong hợp kim, quyết định tính chất cơ bản.'],
['Ưu điểm chung của hợp kim so với kim loại nguyên chất?','Thường cứng hơn, bền hơn, chống ăn mòn và gỉ sét tốt hơn; tính chất hoá học gần giống kim loại cơ bản.'],
['Duralumin gồm những gì? Dùng làm gì?','Nhôm (Al) là chính, thêm Cu, Mg, Mn…; nhẹ, bền, dùng chế tạo vỏ máy bay, ô tô, tàu vũ trụ.'],
['Gang là gì?','Hợp kim của Fe với C (2–5%) cùng một lượng nhỏ Si, Mn, S, P…; cứng, giòn.'],
['Thép là gì?','Hợp kim của Fe với C (dưới 2%) cùng một lượng nhỏ Si, Mn…; cứng, bền, đàn hồi.'],
['Inox (thép không gỉ) là gì?','Hợp kim của Fe với Cr, Ni (và C…); không gỉ, bền, sáng bóng.'],
['Ứng dụng của gang?','Chế tạo nồi, ống nước, nắp cống, bệ máy, chi tiết máy đúc.'],
['Ứng dụng của thép?','Xây dựng, cầu, đường ray, ô tô, chế tạo máy.'],
['Ứng dụng của inox?','Đồ gia dụng, dụng cụ nhà bếp, thiết bị y tế… (cứng, không gỉ).'],
['Nguyên liệu sản xuất gang?','Quặng sắt (hematite Fe2O3, magnetite Fe3O4), than cốc, chất chảy (CaCO3), không khí giàu oxygen.'],
['Giai đoạn 1 trong lò cao?','Tạo khí CO: C + O2 →{t°} CO2; CO2 + C →{t°} 2CO.'],
['Giai đoạn 2 trong lò cao?','CO khử oxide sắt ở nhiệt độ cao: Fe2O3 + 3CO →{t°} 2Fe + 3CO2.'],
['Giai đoạn 3 trong lò cao?','Tạo xỉ: CaCO3 →{t°} CaO + CO2; CaO + SiO2 →{t°} CaSiO3 (xỉ nổi trên gang lỏng).'],
['Nguyên liệu luyện thép?','Gang, thép phế liệu, khí oxygen (và CaO làm chất tạo xỉ).'],
['Nguyên tắc luyện gang thành thép?','Oxygen hoá một phần tạp chất (C, Si, Mn, S, P) thành oxide để giảm hàm lượng của chúng.'],
['Phân biệt gang và thép?','Gang: 2–5% C, cứng giòn. Thép: dưới 2% C, bền, dẻo hơn.']
]),
L('Mẹo nhớ nhanh: "Gang 2–5, thép dưới 2"','Cả hai là hợp kim Fe – C. Gang nhiều carbon (2–5%) nên cứng nhưng giòn; thép ít carbon (dưới 2%) nên bền, dẻo hơn.\nInox = thép + Cr + Ni: "không gỉ".\nDuralumin: "Nhôm nhẹ, máy bay bay" (Al chính, thêm Cu, Mg, Mn).\nLò cao 3 bước: "Tạo CO – Khử Fe – Làm xỉ". Luyện thép: "Oxi đốt bớt tạp chất".',[
P('Ghép hợp kim với thành phần chính',[['Gang','Fe và C (2–5%)'],['Thép','Fe và C (dưới 2%)'],['Duralumin','Al, Cu, Mg, Mn'],['Inox','Fe, Cr, Ni']],'Nhớ kim loại cơ bản và nguyên tố thêm vào.'),
G('Xếp ứng dụng vào đúng hợp kim',['Gang','Thép','Inox','Duralumin'],[['Vỏ máy bay',3],['Nắp cống, nồi',0],['Cầu, đường ray',1],['Dụng cụ y tế, đồ nhà bếp',2],['Ống nước',0],['Khung xây dựng',1]],'Gang: nồi, ống, nắp cống. Thép: xây dựng, cầu. Inox: y tế, nhà bếp. Duralumin: máy bay.'),
F('Điền vào chỗ trống','Gang chứa từ ___ đến ___ carbon, còn thép chứa ___ 2% carbon.',['2%','5%','dưới','trên','10%'],['2%','5%','dưới'],'Gang 2–5% C; thép dưới 2% C.')
]),
L('Hợp kim: khái niệm, thành phần, tính chất, ứng dụng','Hợp kim là vật liệu kim loại chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác. Hợp kim thường cứng, bền, chống ăn mòn tốt hơn kim loại nguyên chất. Duralumin (Al, Cu, Mg, Mn…) nhẹ và bền: máy bay, ô tô. Gang (Fe, 2–5% C): cứng, giòn. Thép (Fe, dưới 2% C): bền, đàn hồi. Inox (Fe, Cr, Ni): không gỉ, dùng làm đồ gia dụng, thiết bị y tế.',[
M('Duyra (duralumin) là hợp kim của nhôm, nhẹ và bền. Thành phần là',['Al, Cu và một số nguyên tố khác như Mn, Mg…','Al2O3 và Mn, Fe, Si','Al, Ag, Mn, Fe, Si','Al2O3, K2O và Mn, Fe, Si'],'Duralumin: Al là chính, thêm Cu, Mg, Mn…'),
M('Hợp kim nào thường dùng làm đồ gia dụng, thiết bị y tế vì cứng và khó bị gỉ?',['Inox','Gang','Thép thường','Duralumin'],'Inox (thép không gỉ) có thêm Cr, Ni.'),
M('Gang là hợp kim của sắt với',['carbon (2–5%)','đồng','nhôm','chì'],'Gang chứa 2–5% carbon.'),
M('Thép là hợp kim của sắt với carbon, hàm lượng carbon',['dưới 2%','từ 2% đến 5%','trên 5%','luôn bằng 0'],'Thép: dưới 2% C.'),
M('Hợp kim được dùng chế tạo vỏ máy bay, tàu vũ trụ vì nhẹ và bền là',['duralumin','gang','inox','thép xây dựng'],'Duralumin nhẹ (nhôm) và bền.'),
M('Điểm nào sau đây KHÔNG đúng với hợp kim?',['Luôn có tính chất giống hệt kim loại cơ bản','Chứa kim loại cơ bản và các nguyên tố khác','Thường bền hơn kim loại nguyên chất','Có nhiều ứng dụng trong đời sống'],'Hợp kim thường có tính chất ưu việt hơn, không giống hệt kim loại cơ bản.'),
M('Gang khác thép chủ yếu ở',['hàm lượng carbon','kim loại cơ bản','màu sắc','khối lượng riêng'],'Cả hai đều là hợp kim Fe – C; gang 2–5% C, thép dưới 2% C.'),
TF('Về hợp kim:',[['Kim loại cơ bản là kim loại chiếm thành phần chủ yếu trong hợp kim.',true],['Hợp kim thường có nhiều ưu điểm vượt trội về độ cứng, độ bền, khả năng chống ăn mòn.',true],['Hợp kim luôn dẫn điện, dẫn nhiệt tốt hơn kim loại cơ bản.',false],['Tính chất hoá học của hợp kim gần giống tính chất hoá học của kim loại cơ bản.',true]],'Kim loại cơ bản là kim loại chiếm thành phần chính, không phải cứng nhất; hợp kim thường dẫn điện, nhiệt kém hơn kim loại cơ bản.')
]),
L('Sản xuất gang trong lò cao','Nguyên liệu: quặng sắt (hematite Fe2O3), than cốc, chất chảy (CaCO3), không khí giàu oxygen. Giai đoạn 1: C + O2 →{t°} CO2; CO2 + C →{t°} 2CO. Giai đoạn 2: Fe2O3 + 3CO →{t°} 2Fe + 3CO2 (sắt nóng chảy hoà tan carbon thành gang). Giai đoạn 3: CaCO3 →{t°} CaO + CO2; CaO + SiO2 →{t°} CaSiO3 (xỉ nổi lên trên gang lỏng, được tháo ra ngoài).',[
O('Sắp xếp các giai đoạn sản xuất gang',['Đốt than cốc tạo khí CO','CO khử oxide sắt thành sắt','Tạo xỉ từ chất chảy và tạp chất','Tháo gang lỏng và xỉ ra ngoài'],'CO → khử Fe → xỉ → tháo gang.'),
M('Chất khử oxide sắt trong lò cao là',['CO','O2','CaO','SiO2'],'Fe2O3 + 3CO → 2Fe + 3CO2.'),
M('Nguyên liệu nào KHÔNG dùng để sản xuất gang?',['Quặng bauxite','Quặng hematite','Than cốc','Chất chảy CaCO3'],'Bauxite là quặng nhôm. Gang cần quặng sắt, than cốc, chất chảy, không khí.'),
M('Phản ứng nào là phản ứng khử oxide sắt trong lò cao?',['Fe2O3 + 3CO →{t°} 2Fe + 3CO2','C + O2 →{t°} CO2','CaCO3 →{t°} CaO + CO2','CaO + SiO2 →{t°} CaSiO3'],'CO lấy oxygen của Fe2O3.'),
M('Vai trò của chất chảy CaCO3 trong lò cao là',['tạo xỉ để loại tạp chất như SiO2','làm chất khử','làm nhiên liệu','làm chất xúc tác'],'CaCO3 → CaO; CaO + SiO2 → CaSiO3 (xỉ).'),
F('Hoàn thành phương trình khử oxide sắt','Fe2O3 + ___CO →{t°} ___Fe + ___CO2',['3','2','1','4'],['3','2','3'],'Fe2O3 + 3CO → 2Fe + 3CO2.'),
TF('Về lò cao luyện gang:',[['Than cốc vừa là nhiên liệu vừa tạo CO.',true],['Xỉ nổi trên gang lỏng.',true],['Gang được tạo ra từ quặng nhôm.',false],['CO khử oxide sắt ở nhiệt độ cao.',true]],'Gang được luyện từ quặng sắt, không phải quặng nhôm.')
]),
L('Sản xuất thép từ gang','Nguyên liệu: gang, thép phế liệu, khí oxygen (và CaO). Nguyên tắc: oxygen hoá một phần các tạp chất (C, Si, Mn, S, P) thành oxide để giảm hàm lượng của chúng; thêm một số nguyên tố khác để thép có tính chất mong muốn. Ví dụ: C + O2 →{t°} CO2; Si + O2 →{t°} SiO2. Gang có 2–5% C → thép dưới 2% C.',[
M('Nguyên tắc luyện thép từ gang là',['oxygen hoá một phần tạp chất (C, Si, Mn, S, P) thành oxide để giảm hàm lượng của chúng','dùng khí CO để khử oxide sắt thành sắt','tăng hàm lượng carbon trong gang','dùng CaO hoặc CaCO3 để loại tạp chất'],'Luyện thép là loại bớt tạp chất bằng oxygen hoá.'),
M('Để luyện gang thành thép cần giảm hàm lượng',['carbon và các tạp chất','sắt','nhôm','oxygen'],'Giảm C, Si, Mn, S, P.'),
M('Khí cần thổi vào gang lỏng khi luyện thép là',['oxygen','hydrogen','nitrogen','chlorine'],'Oxygen oxi hoá tạp chất.'),
M('Sau khi luyện, hàm lượng carbon trong thép',['nhỏ hơn 2%','từ 2–5%','lớn hơn gang','bằng 10%'],'Thép dưới 2% C.'),
M('Phản ứng nào mô tả việc loại bớt carbon khỏi gang khi luyện thép?',['C + O2 →{t°} CO2','Fe2O3 + 3CO →{t°} 2Fe + 3CO2','CaCO3 →{t°} CaO + CO2','CaO + SiO2 →{t°} CaSiO3'],'Carbon bị oxygen hoá thành CO2.'),
P('Ghép nguyên liệu với quá trình',[['Quặng sắt, than cốc','Sản xuất gang'],['Gang, khí O2','Sản xuất thép'],['CaCO3','Chất chảy tạo xỉ'],['CO','Chất khử oxide sắt']],'Phân biệt nguyên liệu gang và thép.'),
TF('Về luyện thép:',[['Nguyên liệu gồm gang và khí oxygen.',true],['Mục đích là tăng hàm lượng carbon.',false],['Tạp chất bị oxygen hoá thành oxide.',true],['Thép có hàm lượng carbon thấp hơn gang.',true]],'Mục đích luyện thép là giảm carbon và tạp chất.')
]),
L('Tính toán: carbon trong thép, sắt trong quặng','Bài toán hay gặp: (1) Nung thép trong O2 dư, đo CO2 (24,79 L/mol ở đkc) ⇒ n(C) = n(CO2) ⇒ %C = 12.n/m_thép . 100. (2) Quặng chứa x% Fe2O3: m(Fe2O3) = m quặng . x%; Fe chiếm 112/160 = 70% khối lượng Fe2O3; m(gang) = m(Fe) : %Fe trong gang.',[
Ty('Nung một mẫu thép thường có khối lượng 10 gam trong O2 dư, thu được 0,17353 lít khí CO2 (đkc, 24,79 L/mol). Tính thành phần phần trăm theo khối lượng của carbon (làm tròn 2 chữ số thập phân).',['0,84','0.84'],'n(CO2) = 0,17353/24,79 = 0,007 mol = n(C); m(C) = 0,084 g ⇒ %C = 0,84%.'),
Ty('Một loại quặng hematite chứa 80% Fe2O3 về khối lượng. Tính khối lượng (kg) Fe2O3 có trong 1 tấn quặng.',['800'],'1 tấn = 1000 kg; m(Fe2O3) = 1000 . 80% = 800 kg.'),
Ty('Từ 800 kg Fe2O3 (hiệu suất 100%) thu được bao nhiêu kg gang chứa 95% Fe? (làm tròn đến hàng phần mười)',['589,5','589.5'],'m(Fe) = 800 . 112/160 = 560 kg ⇒ m(gang) = 560 : 95% ≈ 589,5 kg.')
],[['ck_alloy_c',3],['ck_gang_kg',3]],{min:7})
]});

/* ========= SINH HỌC BÀI 38 ========= */
KH.push({free:1,t:'Sinh 38 · Nucleic acid và gene',s:'DNA · RNA · nucleotide · nguyên tắc bổ sung · gene',c:'#1E8A5E',gl:'DNA',lessons:[
FC('Thẻ nhớ nucleic acid và gene',[
['Nucleic acid gồm những loại nào?','DNA (deoxyribonucleic acid) và RNA (ribonucleic acid).'],
['Nucleic acid cấu tạo theo nguyên tắc nào? Đơn phân là gì?','Nguyên tắc đa phân; đơn phân là nucleotide.'],
['Nucleotide gồm mấy thành phần?','3 thành phần: đường pentose (deoxyribose ở DNA, ribose ở RNA), nhóm phosphate, base nitrogen.'],
['Các loại base nitrogen trong DNA?','A (adenine), T (thymine), G (guanine), C (cytosine).'],
['Các loại base nitrogen trong RNA?','A, U (uracil), G, C: không có T, thay bằng U.'],
['Cấu trúc không gian của DNA?','Hai mạch polynucleotide song song, ngược chiều, xoắn đều quanh một trục (xoắn kép).'],
['Nguyên tắc bổ sung?','A liên kết với T (2 liên kết hydrogen); G liên kết với C (3 liên kết hydrogen).'],
['Kích thước một chu kì xoắn của DNA?','Gồm 10 cặp nucleotide, dài 34 Å (3,4 nm); đường kính 20 Å; một nucleotide cao 3,4 Å.'],
['Chức năng của DNA?','Lưu trữ, bảo quản và truyền đạt thông tin di truyền.'],
['Gene là gì?','Một đoạn của phân tử DNA mang thông tin quy định một sản phẩm nhất định (chuỗi polypeptide hoặc RNA).'],
['Quan hệ số lượng giữa các nucleotide?','A = T; G = C; N = A + T + G + C = 2A + 2G; %A + %G = 50%.'],
['Chiều dài DNA và số chu kì xoắn?','L = (N/2) . 3,4 Å; số chu kì xoắn = N/20.'],
['Số liên kết hydrogen?','H = 2A + 3G.'],
['Cấu trúc của RNA?','Một mạch đơn polynucleotide; đường ribose; bốn loại nucleotide A, U, G, C.'],
['Ba loại RNA và chức năng?','mRNA: mang thông tin, làm khuôn tổng hợp protein. tRNA: vận chuyển amino acid. rRNA: cấu tạo nên ribosome (nơi tổng hợp protein).'],
['Đổi đơn vị chiều dài?','1 nm = 10 Å; 1 μm = 10 000 Å.']
]),
L('Mẹo nhớ nhanh: "A–T hai tay, G–C ba tay"','A với T nắm tay bằng 2 liên kết hydrogen, G với C nắm tay bằng 3 liên kết. Nhớ nhanh H = 2A + 3G.\nDNA có T, RNA có U: "RNA thay T bằng U".\nBa RNA: m = mang tin (messenger), t = tải amino acid (transfer), r = ribosome.\nChiều dài: lấy N chia đôi rồi nhân 3,4.',[
G('Xếp đặc điểm vào DNA hoặc RNA',['DNA','RNA'],[['Hai mạch xoắn kép',0],['Có base U',1],['Có base T',0],['Đường ribose',1],['Đường deoxyribose',0],['Thường là một mạch đơn',1]],'DNA: 2 mạch, T, deoxyribose. RNA: 1 mạch, U, ribose.'),
P('Ghép loại RNA với chức năng',[['mRNA','Làm khuôn tổng hợp protein'],['tRNA','Vận chuyển amino acid'],['rRNA','Cấu tạo nên ribosome']],'m = messenger, t = transfer, r = ribosome.'),
P('Ghép cặp base với số liên kết hydrogen',[['A – T','2 liên kết'],['G – C','3 liên kết']],'A–T 2 liên kết, G–C 3 liên kết.'),
F('Điền vào chỗ trống','Nguyên tắc bổ sung: A liên kết với ___ bằng 2 liên kết hydrogen, G liên kết với ___ bằng 3 liên kết hydrogen.',['T','C','U','A'],['T','C'],'A–T và G–C.')
],[['ck_rna_kind',1]],{min:6}),
L('Khái niệm nucleic acid và nucleotide','Nucleic acid gồm DNA và RNA, cấu tạo theo nguyên tắc đa phân, đơn phân là nucleotide. Mỗi nucleotide gồm đường pentose, nhóm phosphate và base nitrogen. DNA có A, T, G, C; RNA có A, U, G, C. Các nguyên tố hoá học cấu tạo nên nucleic acid là C, H, O, N, P.',[
M('Nucleic acid gồm',['DNA và RNA','DNA và protein','RNA và lipid','protein và carbohydrate'],'Hai loại nucleic acid: DNA và RNA.'),
M('Đơn phân cấu tạo nên nucleic acid là',['nucleotide','amino acid','glucose','fatty acid'],'Nucleotide.'),
M('Mỗi nucleotide gồm các thành phần',['đường pentose, nhóm phosphate, base nitrogen','amino acid, đường, lipid','glucose, phosphate','base nitrogen, protein'],'3 thành phần.'),
M('Các nguyên tố hoá học tham gia cấu tạo nên phân tử DNA là',['C, H, O, N, P','C, H, O, Na, S','C, H, O, P','C, H, N, P, Mg'],'DNA gồm C, H, O, N, P.'),
M('Base nitrogen có trong DNA nhưng KHÔNG có trong RNA là',['T (thymine)','U (uracil)','A (adenine)','G (guanine)'],'DNA có T; RNA có U.'),
M('Base nitrogen có trong RNA nhưng KHÔNG có trong DNA là',['U (uracil)','T (thymine)','C (cytosine)','A (adenine)'],'RNA thay T bằng U.'),
TF('Khi nói về nucleic acid ở sinh vật nhân thực:',[['Gồm hai loại là DNA và RNA đều cấu tạo theo nguyên tắc đa phân.',true],['DNA là vật chất di truyền ở cấp độ phân tử.',true],['Cấu trúc DNA gồm 1 mạch đơn có một số vùng bắt cặp theo nguyên tắc bổ sung.',false],['Cả DNA và RNA đều mang các gene quy định tính trạng của cơ thể.',false]],'DNA có 2 mạch xoắn kép; gene là đoạn của DNA nên chỉ DNA mang gene.')
]),
L('Cấu trúc và chức năng của DNA; khái niệm gene','DNA gồm hai mạch polynucleotide song song, ngược chiều, xoắn kép quanh trục. Các nucleotide trên hai mạch liên kết theo nguyên tắc bổ sung: A–T (2 liên kết hydrogen), G–C (3 liên kết). Một chu kì xoắn gồm 10 cặp nucleotide, dài 34 Å. Chức năng: lưu trữ, bảo quản, truyền đạt thông tin di truyền. Gene là đoạn DNA mang thông tin quy định một sản phẩm (chuỗi polypeptide hoặc RNA). Vận dụng nguyên tắc bổ sung: biết mạch này suy ra mạch kia.',[
M('Nguyên tắc bổ sung trong cấu trúc DNA là',['A liên kết T, G liên kết C','A liên kết G, T liên kết C','A liên kết C, T liên kết G','A liên kết U, G liên kết C'],'A–T, G–C.'),
M('Liên kết giữa hai mạch của DNA là liên kết',['hydrogen','ion','kim loại','peptide'],'Hai mạch liên kết với nhau bằng liên kết hydrogen giữa các base.'),
M('Nếu trên một đoạn mạch đơn của phân tử DNA có trình tự − A − T − G − C − A − thì trình tự của đoạn mạch bổ sung tại vị trí đó là',['− T − A − C − G − T −','− T − A − C − A − T −','− A − T − G − C − A −','− A − C − G − T − A −'],'A→T, T→A, G→C, C→G, A→T.'),
M('Chức năng của DNA là',['lưu trữ, bảo quản và truyền đạt thông tin di truyền','vận chuyển amino acid','xúc tác phản ứng sinh hoá','cung cấp năng lượng cho tế bào'],'Chức năng của DNA.'),
M('Gene là',['một đoạn của phân tử DNA mang thông tin quy định một sản phẩm nhất định','toàn bộ phân tử RNA','một amino acid','một loại protein'],'Gene là đoạn DNA.'),
M('Một chu kì xoắn của DNA có chiều dài và gồm',['34 Å, 10 cặp nucleotide','20 Å, 10 cặp nucleotide','34 Å, 20 cặp nucleotide','3,4 Å, 10 cặp nucleotide'],'34 Å, 10 cặp nucleotide.'),
O('Sắp xếp đúng thứ tự từ nhỏ đến lớn',['Nucleotide','Gene','DNA','Nhiễm sắc thể'],'Nucleotide → gene (đoạn DNA) → DNA → nhiễm sắc thể (chứa DNA).')
],[['ck_dna_mach',3]]),
L('Cấu trúc và các loại RNA','RNA là một mạch đơn polynucleotide gồm bốn loại nucleotide A, U, G, C (đường ribose). Có 3 loại: mRNA mang thông tin di truyền từ DNA ra tế bào chất làm khuôn tổng hợp protein; tRNA vận chuyển amino acid đến ribosome; rRNA cùng protein cấu tạo nên ribosome, nơi tổng hợp protein.',[
M('Chức năng của rRNA là',['cấu tạo nên ribosome – nơi tổng hợp protein','vận chuyển amino acid đến nơi tổng hợp chuỗi polypeptide','truyền đạt thông tin di truyền từ nhân ra tế bào chất để tổng hợp protein','lưu trữ và truyền đạt ổn định thông tin di truyền qua các thế hệ'],'rRNA: thành phần của ribosome.'),
M('Loại RNA vận chuyển amino acid đến ribosome là',['tRNA','mRNA','rRNA','DNA'],'tRNA.'),
M('Loại RNA làm khuôn để tổng hợp chuỗi polypeptide là',['mRNA','tRNA','rRNA','DNA'],'mRNA.'),
M('RNA khác DNA ở điểm nào?',['Thường có một mạch và có base U','Có hai mạch xoắn kép','Có base T','Đường deoxyribose'],'RNA: một mạch, có U, đường ribose.'),
M('Cấu trúc của RNA có',['một mạch polynucleotide','hai mạch xoắn kép','ba mạch','không có nucleotide'],'RNA thường chỉ có một mạch.'),
TF('Về RNA:',[['mRNA truyền thông tin di truyền từ nhân ra tế bào chất.',true],['tRNA cấu tạo nên ribosome.',false],['RNA cấu tạo theo nguyên tắc đa phân.',true],['RNA có base T.',false]],'rRNA cấu tạo nên ribosome; RNA có U thay cho T.')
],[['ck_rna_kind',2]]),
L('Tính toán trên DNA và gene','Công thức: A = T, G = C. N = A + T + G + C = 2A + 2G. %A + %G = 50%. Chiều dài L = (N/2) . 3,4 Å (hay N = 2L/3,4). Số chu kì xoắn = N/20. Số liên kết hydrogen H = 2A + 3G. Ví dụ A = 800, G = 1 200: N = 4 000; T = 800; L = 6 800 Å; H = 5 200.',[
Ty('Một phân tử DNA có 800 nucleotide loại A và 1200 nucleotide loại G. Tính tổng số nucleotide của phân tử DNA.',['4000'],'N = 2(A + G) = 2(800 + 1200) = 4000.'),
Ty('Với DNA trên (A = 800, G = 1200), số nucleotide loại T là bao nhiêu?',['800'],'T = A = 800.'),
Ty('Với DNA trên, chiều dài của phân tử DNA là bao nhiêu Å?',['6800'],'L = (4000/2) . 3,4 = 6800 Å.'),
Ty('Với DNA trên, số liên kết hydrogen giữa hai mạch là bao nhiêu?',['5200'],'H = 2A + 3G = 1600 + 3600 = 5200.'),
M('Một gene dài 4250 Å. Số lượng nucleotide của gene đó là',['2500','1250','425','120'],'N = 2L/3,4 = 2 . 4250/3,4 = 2500.')
],[['ck_dna_N',2],['ck_dna_T',1],['ck_dna_L',2],['ck_dna_H',2],['ck_dna_cycle',1],['ck_gene_len',1],['ck_gene_N',1],['ck_dna_pct',1],['ck_dna_tf',1]],{min:9})
]});

/* ========= ĐỀ THỬ CUỐI HK I ========= */
const rg=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const shS=(a,seed)=>{ a=a.slice(); const r=rg(seed); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const kp=t=>KH.slice(0,3).flatMap(u=>u.lessons.filter(l=>!l.fc&&l.qs).flatMap(l=>l.qs.filter(q=>q.t===t)));
const kexam=(h,p,seed,nmc,ntf,gen,min)=>L(h,p,[...shS(kp('mc'),seed).slice(0,nmc),...shS(kp('tf'),seed+7).slice(0,ntf)],gen,{k:'Đề thử',min});
KH.push({free:1,t:'Đề thử cuối học kì I',s:'60 phút · 100% trắc nghiệm · 3 dạng',c:'#B6791C',gl:'Đề',lessons:[
L('Đề thử số 1 (câu hỏi mẫu của đề cương)','Cấu trúc như đề thật: nhiều lựa chọn, đúng/sai, trả lời ngắn. Phần số liệu ở các câu tự luận ngắn được máy đổi mới mỗi lần mở.',[
M('Tia tới đi qua quang tâm của thấu kính hội tụ cho tia ló',['truyền thẳng theo phương của tia tới','đi qua tiêu điểm','song song với trục chính','có đường kéo dài đi qua tiêu điểm'],'Tia qua quang tâm truyền thẳng.'),
M('Tia tới song song với trục chính một thấu kính phân kì, cho tia ló có đường kéo dài cắt trục chính tại một điểm cách quang tâm O của thấu kính 15 cm. Độ lớn tiêu cự của thấu kính này là',['15 cm','20 cm','25 cm','30 cm'],'Tiêu cự bằng khoảng cách từ O đến điểm cắt: f = 15 cm.'),
M('Một thấu kính phân kì có tiêu cự 25 cm. Khoảng cách giữa 2 tiêu điểm F và F′ là',['50 cm','12,5 cm','25 cm','37,5 cm'],'FF′ = 2f = 50 cm.'),
M('Đặt ngón tay trước một thấu kính, rồi đặt mắt sau thấu kính ta thấy một ảnh cùng chiều và nhỏ hơn chính ngón tay đó. Ảnh đó là ảnh thật hay ảnh ảo? Thấu kính là hội tụ hay phân kì?',['Ảnh ảo, thấu kính phân kì','Ảnh thật, thấu kính hội tụ','Ảnh thật, thấu kính phân kì','Ảnh ảo, thấu kính hội tụ'],'Cùng chiều ⇒ ảnh ảo; nhỏ hơn vật ⇒ thấu kính phân kì.'),
M('Dùng thấu kính phân kì quan sát dòng chữ, ta thấy',['dòng chữ nhỏ hơn so với khi nhìn bình thường','dòng chữ lớn hơn so với khi nhìn bình thường','dòng chữ như khi nhìn bình thường','không nhìn được dòng chữ'],'Ảnh ảo nhỏ hơn vật.'),
M('Hợp kim nào sau đây thường được dùng làm đồ gia dụng, thiết bị y tế… do cứng và khó bị gỉ?',['Inox','Gang','Thép','Duralumin'],'Inox: Fe, Cr, Ni, không gỉ.'),
M('Nguyên tắc luyện thép từ gang là',['oxygen hoá một phần tạp chất (C, Si, Mn, S, P) thành oxide để giảm hàm lượng của chúng','dùng khí CO để khử oxide của iron thành iron ở nhiệt độ cao','dùng CaO hoặc CaCO3 để loại bỏ tạp chất trong gang','tăng thêm hàm lượng carbon trong gang để thu được thép'],'Luyện thép là giảm tạp chất bằng oxygen hoá.'),
M('Nung một mẫu thép thường có khối lượng 10 gam trong O2 dư thu được 0,17353 lít khí CO2 (đkc). Thành phần phần trăm theo khối lượng của carbon trong mẫu thép đó là',['0,84%','0,82%','0,85%','0,86%'],'n(C) = 0,17353/24,79 = 0,007 mol ⇒ 0,084 g ⇒ 0,84%.'),
M('Nếu trên một đoạn mạch đơn của phân tử DNA có trình tự − A − T − G − C − A − thì trình tự của đoạn mạch bổ sung tại vị trí đó là',['− T − A − C − G − T −','− T − A − C − A − T −','− A − T − G − C − A −','− A − C − G − T − A −'],'A–T, T–A, G–C, C–G, A–T.'),
M('Các nguyên tố hoá học tham gia trong thành phần của phân tử DNA là',['C, H, O, N, P','C, H, O, Na, S','C, H, O, P','C, H, N, P, Mg'],'DNA: C, H, O, N, P.'),
M('Chức năng của rRNA là',['cấu tạo nên ribosome – nơi tổng hợp protein','lưu trữ và truyền đạt ổn định thông tin di truyền qua các thế hệ','truyền đạt thông tin di truyền từ nhân ra tế bào chất để tổng hợp protein','vận chuyển amino acid đến nơi tổng hợp chuỗi polypeptide'],'rRNA tạo nên ribosome.'),
M('Một gene dài 4250 Å, số lượng nucleotide của gene đó là',['2500','1250','425','120'],'N = 2 . 4250/3,4 = 2500.'),
TF('Nhận định về thấu kính là đúng hay sai?',[['Thấu kính hội tụ có thể tạo ra ảnh thật hoặc ảnh ảo tuỳ thuộc vào vị trí của vật so với tiêu cự.',true],['Ảnh của vật qua thấu kính phân kì luôn nhỏ hơn vật và nằm trong khoảng tiêu cự.',true],['Vật đặt trong tiêu cự của thấu kính hội tụ cho ảnh thật, ngược chiều và nhỏ hơn vật.',false],['Vật đặt trong tiêu cự của thấu kính phân kì cho ảnh thật, ngược chiều với vật.',false]],'Trong tiêu cự: hội tụ cho ảnh ảo lớn hơn vật; phân kì luôn ảnh ảo.'),
TF('Hợp kim là vật liệu kim loại có chứa ít nhất một kim loại cơ bản và một số kim loại hoặc phi kim khác.',[['Kim loại cơ bản là kim loại có tính cứng nhất trong các kim loại tạo nên hợp kim.',false],['Hợp kim thường có nhiều ưu điểm vượt trội so với kim loại nguyên chất về độ cứng, độ bền, khả năng chống ăn mòn và gỉ sét.',true],['Hợp kim có tính dẫn điện, dẫn nhiệt tốt hơn kim loại cơ bản trong hợp kim.',false],['Nhìn chung hợp kim có những tính chất hoá học gần giống tính chất của kim loại cơ bản trong hợp kim.',true]],'Kim loại cơ bản là kim loại có thành phần chính; hợp kim thường dẫn điện, nhiệt kém hơn.'),
TF('Khi nói về nucleic acid ở sinh vật nhân thực:',[['Gồm hai loại là DNA và RNA đều cấu tạo theo nguyên tắc đa phân.',true],['DNA là vật chất di truyền ở cấp độ phân tử.',true],['Cấu trúc DNA gồm 1 mạch đơn có một số vùng bắt cặp theo nguyên tắc bổ sung.',false],['Cả DNA và RNA đều mang các gene qui định tính trạng của cơ thể.',false]],'DNA có 2 mạch; gene là đoạn của DNA.')
],[['ck_lens_d',1],['ck_lens_h',1],['ck_alloy_c',1],['ck_gang_kg',1],['ck_dna_N',1],['ck_dna_L',1],['ck_dna_H',1]],{k:'Đề thử',min:22}),
L('Đề thử số 2 (máy tạo đề mới)','Toàn bộ câu được sinh ngẫu nhiên theo đúng dạng đề cương. Làm nhiều lần để quen tay.',[],[['ck_lens_img',2],['ck_lens_f',1],['ck_rna_kind',1],['ck_gene_len',1],['ck_lens_tf',1],['ck_dna_tf',1],['ck_dna_cycle',1],['ck_lens_d',1],['ck_lens_h',1],['ck_alloy_c',1],['ck_gang_kg',1],['ck_dna_L',1],['ck_dna_H',1],['ck_dna_pct',1],['ck_dna_mach',1],['ck_gene_N',1]],{k:'Đề thử',min:17}),
kexam('Đề thử số 3 (trộn câu hỏi ba bài)','Đề cố định gồm 12 câu chọn đáp án, 3 câu đúng/sai lấy từ các bài đã học (Lí 8, Hoá 20, Sinh 38), cộng 4 câu tính toán đổi số mỗi lần mở.',303,12,3,[['ck_lens_d',1],['ck_alloy_c',1],['ck_dna_L',1],['ck_dna_H',1]],19),
kexam('Đề thử số 4 (tập trung bài tính toán)','Toàn bộ là câu trả lời ngắn có số liệu: thấu kính, hợp kim và gang thép, DNA và gene. Số liệu đổi mới mỗi lần mở nên làm nhiều lần để quen tay.',404,0,0,[['ck_lens_d',2],['ck_lens_h',1],['ck_lens_f',1],['ck_alloy_c',2],['ck_gang_kg',2],['ck_dna_N',1],['ck_dna_T',1],['ck_dna_L',1],['ck_dna_H',2],['ck_dna_pct',1],['ck_gene_len',1],['ck_gene_N',1],['ck_dna_cycle',1]],17),
kexam('Đề thử số 5 (lí thuyết ba phân môn)','Đề cố định: 15 câu chọn đáp án, 3 câu đúng/sai về lí thuyết các bài, thêm 1 câu nhìn hình thấu kính và 1 câu đúng/sai về DNA.',505,15,3,[['ck_lens_img',1],['ck_dna_tf',1]],20)
]});

/* ========= BỔ SUNG: BÀI NÂNG CAO + ĐỀ THỬ 6–8 =========
   Luôn thêm vào CUỐI mỗi phần: tiến độ đã lưu theo vị trí bài, và đề số 3, 5 bốc câu từ các bài ở trên. */

/* ---------- Bộ sinh: các dạng toán trước đây còn thiếu ---------- */
Object.assign(GEN,{
 ck_lens_ao(){ const [f,d]=pk([[12,8],[15,10],[20,10],[20,15],[30,20],[18,12],[24,16],[10,5],[12,9],[16,12]]), h=pk([2,3,4,5,6]); const dp=d*f/(f-d), hp=h*dp/d, askH=Math.random()<.5;
   return ty(`Vật sáng AB cao ${h} cm vuông góc với trục chính (A trên trục) của thấu kính hội tụ tiêu cự ${f} cm, cách thấu kính ${d} cm. ${askH?'Tính chiều cao của ảnh A′B′ (cm).':'Ảnh A′B′ cách thấu kính bao nhiêu cm?'}`,nv(askH?hp:dp),`Vật trong tiêu cự ⇒ ảnh ảo. d′/d = (d′ + f)/f ⇒ d′ = d.f/(f − d) = ${nf(dp)} cm; A′B′ = AB . d′/d = ${nf(hp)} cm.`); },
 ck_lens_pk(){ const [f,d]=pk([[20,20],[30,15],[12,24],[20,30],[15,30],[24,12],[10,15],[18,36]]), h=pk([6,12,15,30]); const dp=d*f/(d+f), hp=h*dp/d, askH=Math.random()<.5;
   return ty(`Vật sáng AB cao ${h} cm vuông góc với trục chính (A trên trục) của thấu kính phân kì tiêu cự ${f} cm, cách thấu kính ${d} cm. ${askH?'Tính chiều cao của ảnh A′B′ (cm).':'Ảnh A′B′ cách thấu kính bao nhiêu cm?'}`,nv(askH?hp:dp),`Thấu kính phân kì: ảnh ảo. d′/d = (f − d′)/f ⇒ d′ = d.f/(d + f) = ${nf(dp)} cm; A′B′ = AB . d′/d = ${nf(hp)} cm.`); },
 ck_lens_timf(){ const [d,k,f]=pk([[24,1,12],[30,1,15],[30,2,20],[18,2,12],[16,3,12],[20,3,15],[25,4,20],[15,4,12]]);
   return ty(`Vật sáng AB đặt vuông góc với trục chính, cách thấu kính hội tụ ${d} cm, cho ảnh thật ${k===1?'cao bằng vật':`cao gấp ${k} lần vật`}. Tính tiêu cự của thấu kính (cm).`,[String(f)],`d′/d = ${k} ⇒ d′ = ${k*d} cm. 1/f = 1/d + 1/d′ = 1/${d} + 1/${k*d} ⇒ f = ${f} cm.`); },
 ck_gang_H(){ const x=pk([60,70,80]), T=pk([2,4,5,10]), H=pk([80,90,95]), y=pk([94,95,96]); const fe=T*1000*x/100*112/160*H/100, g=fe/(y/100);
   return ty(`Từ ${T} tấn quặng hematite chứa ${x}% Fe2O3, sản xuất được bao nhiêu kg gang chứa ${y}% Fe, biết hiệu suất quá trình là ${H}%? (làm tròn đến hàng phần mười)`,nv(g,1),`m(Fe2O3) = ${T*1000*x/100} kg; Fe chiếm 70% ⇒ ${nf(T*1000*x/100*.7,1)} kg; nhân hiệu suất ${H}% còn ${nf(fe,2)} kg Fe; m(gang) = ${nf(fe,2)} : ${y}% ≈ ${nf(g,1)} kg.`); },
 ck_gang_quang(){ const x=pk([60,70,80,90]), q=ri(2,10), fe=q*x/100*.7;
   return ty(`Cần bao nhiêu tấn quặng hematite chứa ${x}% Fe2O3 để thu được ${nf(fe,3)} tấn sắt (hiệu suất 100%)?`,[String(q)],`m(Fe2O3) = ${nf(fe,3)} . 160/112 = ${nf(q*x/100,2)} tấn ⇒ m(quặng) = ${nf(q*x/100,2)} : ${x}% = ${q} tấn.`); },
 ck_dna_ck(){ const c=ri(60,250), byL=Math.random()<.5;
   return ty(`Một gene ${byL?`dài ${nf(c*34,0)} Å`:`có ${c*20} nucleotide`}. Gene đó có bao nhiêu chu kì xoắn?`,[String(c)],byL?`Mỗi chu kì dài 34 Å ⇒ ${nf(c*34,0)} : 34 = ${c}.`:`Mỗi chu kì có 20 nucleotide ⇒ ${c*20} : 20 = ${c}.`); },
 ck_dna_tile(){ const N=pk([1200,1500,2400,3000,3600]), a=pk([15,20,30,35]), A=N*a/100, G=N/2-A, hoi=pk(['G','H']);
   return ty(`Một gene dài ${nf(N*1.7,0)} Å, có nucleotide loại A chiếm ${a}% tổng số. ${hoi==='G'?'Tính số nucleotide loại G.':'Tính số liên kết hydrogen của gene.'}`,[String(hoi==='G'?G:2*A+3*G)],`N = 2L/3,4 = ${N}; A = ${a}% . ${N} = ${A}; G = N/2 − A = ${G}${hoi==='H'?`; H = 2A + 3G = ${2*A+3*G}`:''}.`); },
 ck_dna_Hrev(){ const {A,G}=DNAV(), N=2*(A+G), H=2*A+3*G, hoi=pk(['A','G']);
   return ty(`Một phân tử DNA có ${N} nucleotide và ${H} liên kết hydrogen. Tính số nucleotide loại ${hoi}.`,[String(hoi==='A'?A:G)],`2A + 2G = ${N} và 2A + 3G = ${H}. Trừ hai phương trình: G = ${H} − ${N} = ${G}; A = ${N/2} − ${G} = ${A}.`); },
 ck_dna_mach1(){ const N=pk([1800,2400,3000]), A1=pk([150,200,250,300]), T1=pk([300,350,400]), A=A1+T1, G=N/2-A;
   return ty(`Một gene có ${N} nucleotide. Trên mạch 1 có A1 = ${A1}, T1 = ${T1}. Tính số nucleotide loại G của cả gene.`,[String(G)],`A = A1 + A2 = A1 + T1 = ${A}. G = N/2 − A = ${N/2} − ${A} = ${G}.`); }
});

/* ---------- Bài nâng cao ---------- */
KH[0].lessons.push(
L('Nâng cao: ảnh ảo, thấu kính phân kì, tìm tiêu cự','Ba dạng hay làm mất điểm. Vẫn chỉ dùng hai cặp tam giác đồng dạng:\nHội tụ, ảnh ảo (d < f): d′/d = (d′ + f)/f ⇒ d′ = d.f/(f − d).\nPhân kì: d′/d = (f − d′)/f ⇒ d′ = d.f/(d + f).\nTìm f (ảnh thật): từ d′/d = k suy ra d′ = k.d, rồi 1/f = 1/d + 1/d′.\nMẹo kiểm tra: ảnh ảo của hội tụ phải LỚN hơn vật, ảnh của phân kì phải NHỎ hơn vật.',[
Ty('Vật AB cao 2 cm cách thấu kính hội tụ 8 cm, tiêu cự 12 cm. Tính chiều cao ảnh A′B′ (cm).',['6'],'d < f nên ảnh ảo: d′ = 8.12/(12 − 8) = 24 cm; A′B′ = 2 . 24/8 = 6 cm.'),
Ty('Vật AB cao 6 cm cách thấu kính phân kì 15 cm, tiêu cự 30 cm. Tính chiều cao ảnh A′B′ (cm).',['4'],'d′ = 15.30/(15 + 30) = 10 cm; A′B′ = 6 . 10/15 = 4 cm.'),
M('Một học sinh tính được ảnh của vật qua thấu kính phân kì cao gấp 2 lần vật. Kết luận đúng là',['bạn ấy tính sai vì ảnh qua thấu kính phân kì luôn nhỏ hơn vật','đúng, vì vật nằm trong tiêu cự','đúng, vì vật nằm ngoài 2f','đúng, nếu ảnh hứng được trên màn'],'Thấu kính phân kì luôn cho ảnh ảo nhỏ hơn vật.')
],[['ck_lens_ao',2],['ck_lens_pk',2],['ck_lens_timf',2]],{k:'Vận dụng',min:9}));

KH[1].lessons.push(
L('Tách kim loại (bổ sung theo sách giáo khoa)','Phần này nằm trong Bài 20 của sách nhưng đề cương trường không ghi riêng: em hỏi lại thầy cô xem có thi không.\nCách tách chọn theo độ hoạt động hoá học:\nKim loại mạnh (Na, Ca, Mg, Al): điện phân nóng chảy, ví dụ 2Al2O3 →{đpnc} 4Al + 3O2.\nKim loại trung bình (Zn, Fe): nhiệt luyện (khử oxide bằng C, CO...), ví dụ ZnO + C →{t°} Zn + CO. Quặng ZnS phải đốt trước: 2ZnS + 3O2 →{t°} 2ZnO + 2SO2.\nKim loại yếu (Ag, Au): mở rộng, dùng thuỷ luyện.',[
M('Phương pháp dùng để tách aluminium trong công nghiệp là',['điện phân nóng chảy aluminium oxide','khử aluminium oxide bằng CO','nung quặng trong không khí','lọc cơ học'],'Al hoạt động hoá học mạnh nên dùng điện phân nóng chảy.'),
M('Kim loại nào sau đây thường được tách bằng phương pháp nhiệt luyện?',['Fe','Na','Ca','Mg'],'Fe hoạt động trung bình: khử oxide bằng CO.'),
M('Khi đốt quặng ZnS trong oxygen, sản phẩm thu được là',['ZnO và SO2','Zn và SO2','ZnSO4','Zn và S'],'2ZnS + 3O2 → 2ZnO + 2SO2, sau đó khử ZnO bằng C.'),
M('Phản ứng nào là phản ứng nhiệt luyện tách kim loại?',['ZnO + C →{t°} Zn + CO','CaCO3 →{t°} CaO + CO2','C + O2 →{t°} CO2','CaO + SiO2 →{t°} CaSiO3'],'Chỉ phản ứng đầu tạo ra kim loại.'),
P('Ghép kim loại với phương pháp tách phù hợp',[['Na, Mg, Al','Điện phân nóng chảy'],['Zn, Fe','Nhiệt luyện'],['Ag, Au','Thuỷ luyện']],'Kim loại càng mạnh càng khó tách.'),
TF('Về tách kim loại:',[['Phương pháp tách phụ thuộc độ hoạt động hoá học của kim loại.',true],['Có thể dùng CO khử Al2O3 để sản xuất nhôm.',false],['Trong nhiệt luyện kẽm, carbon đóng vai trò chất khử.',true],['Na được tách bằng cách nung quặng với than.',false]],'Al, Na hoạt động mạnh nên phải điện phân nóng chảy.')
],[],{min:6}),
L('Nâng cao: gang, thép có hiệu suất và bài toán ngược','Ba bước cho mọi bài quặng – gang:\n1) Đổi khối lượng quặng ra khối lượng Fe2O3 (nhân %).\n2) Đổi Fe2O3 ra Fe (nhân 112/160).\n3) Nhân hiệu suất, rồi chia cho %Fe trong gang.\nBài ngược (hỏi quặng): làm ngược lại, phép nhân thành phép chia.',[
Ty('Cần bao nhiêu tấn quặng hematite chứa 80% Fe2O3 để thu được 1,12 tấn sắt (hiệu suất 100%)?',['2'],'m(Fe2O3) = 1,12 . 160/112 = 1,6 tấn ⇒ quặng = 1,6 : 80% = 2 tấn.'),
Ty('Khử hoàn toàn 16 gam Fe2O3 bằng CO dư. Tính khối lượng sắt thu được (gam).',['11,2','11.2'],'n(Fe2O3) = 0,1 mol ⇒ n(Fe) = 0,2 mol ⇒ 11,2 g.')
],[['ck_gang_H',3],['ck_gang_quang',2],['ck_alloy_c',2]],{k:'Vận dụng',min:9}));

KH[2].lessons.push(
L('Nâng cao: bài toán ngược trên DNA và gene','Luôn tìm N trước (từ L hoặc số chu kì), rồi tìm A và G.\nBiết %A: A = %A . N, G = N/2 − A.\nBiết N và H: G = H − N, A = N/2 − G.\nBiết một mạch: A = A1 + T1, G = G1 + C1.\nSố chu kì xoắn = N/20 = L/34.',[
Ty('Một phân tử DNA có 2400 nucleotide và 3100 liên kết hydrogen. Tính số nucleotide loại A.',['500'],'G = H − N = 3100 − 2400 = 700; A = 1200 − 700 = 500.'),
Ty('Một phân tử DNA dài 0,51 μm. Tính tổng số nucleotide.',['3000'],'0,51 μm = 5100 Å; N = 2 . 5100/3,4 = 3000.')
],[['ck_dna_ck',2],['ck_dna_tile',2],['ck_dna_Hrev',2],['ck_dna_mach1',2]],{k:'Vận dụng',min:10}));

/* ---------- Đề thử 6–8: đề cố định, câu mới, đúng cấu trúc 3 phần ---------- */
const MT='25 câu · tự canh 60 phút, không dùng gợi ý.\nPhần I: 16 câu chọn đáp án (0,25 điểm/câu = 4 điểm).\nPhần II: 3 câu đúng/sai (1 điểm/câu = 3 điểm; thường tính đúng 1, 2, 3, 4 ý được 0,1 · 0,25 · 0,5 · 1 điểm).\nPhần III: 6 câu trả lời ngắn (0,5 điểm/câu = 3 điểm).\nThang điểm do app đề xuất, không phải của trường. Làm ra giấy, chỉ tính câu đúng ngay lần đầu.';
const de=(h,lead,mcs,tfs,tls)=>({...L(h,lead+'\n'+MT,[...mcs,...tfs,...tls],[],{k:'Đề thử'}),fixed:1});
const S=(q,o,w,svg)=>({...M(q,o,w),svg});

KH[3].lessons.push(
de('Đề thử số 6 · mức chuẩn','Kiểm tra kiến thức nền của cả ba bài.',[
M('Chiếu chùm sáng song song với trục chính vào một thấu kính, chùm tia ló hội tụ tại một điểm. Điểm đó và loại thấu kính là',['tiêu điểm chính; thấu kính hội tụ','quang tâm; thấu kính hội tụ','tiêu điểm chính; thấu kính phân kì','quang tâm; thấu kính phân kì'],'Chùm song song hội tụ tại tiêu điểm chính của thấu kính hội tụ.'),
M('Tiêu cự của thấu kính là khoảng cách',['từ quang tâm đến tiêu điểm chính','giữa hai tiêu điểm chính','từ vật đến thấu kính','từ ảnh đến thấu kính'],'f = OF = OF′.'),
M('Thấu kính hội tụ có hai tiêu điểm cách nhau 36 cm. Vật đặt cách thấu kính 45 cm cho ảnh',['thật, ngược chiều, nhỏ hơn vật','thật, ngược chiều, lớn hơn vật','ảo, cùng chiều, lớn hơn vật','thật, ngược chiều, bằng vật'],'f = 18 cm, 2f = 36 cm; d = 45 cm > 2f.'),
M('Đặt thấu kính sát trang sách thấy chữ cùng chiều và to hơn. Phát biểu đúng là',['thấu kính hội tụ, trang sách nằm trong tiêu cự, ảnh ảo','thấu kính phân kì, ảnh ảo','thấu kính hội tụ, trang sách nằm ngoài tiêu cự, ảnh thật','thấu kính phân kì, ảnh thật'],'Cùng chiều ⇒ ảnh ảo; lớn hơn ⇒ hội tụ (kính lúp).'),
S('Quan sát hình vẽ đường đi tia sáng. Nhận xét đúng là',['thấu kính phân kì, ảnh ảo, cùng chiều, nhỏ hơn vật','thấu kính hội tụ, ảnh ảo, cùng chiều, nhỏ hơn vật','thấu kính phân kì, ảnh thật, ngược chiều, nhỏ hơn vật','thấu kính hội tụ, ảnh thật, cùng chiều, nhỏ hơn vật'],'Thấu kính giữa mỏng rìa dày là phân kì; ảnh A′B′ vẽ nét đứt, cùng chiều, nhỏ hơn.',lensSVG('pk',50,100,32)),
M('Vật AB đặt trước thấu kính hội tụ tiêu cự 12 cm cho ảnh thật cao bằng vật. Vật cách thấu kính',['24 cm','12 cm','6 cm','36 cm'],'Ảnh thật bằng vật khi d = 2f.'),
M('Hợp kim là vật liệu kim loại',['chứa ít nhất một kim loại cơ bản và một số kim loại hoặc phi kim khác','chỉ gồm các phi kim','chỉ gồm một kim loại nguyên chất','là hợp chất của kim loại với oxygen'],'Định nghĩa hợp kim.'),
M('Kim loại cơ bản của duralumin là',['aluminium (Al)','copper (Cu)','magnesium (Mg)','iron (Fe)'],'Duralumin là hợp kim của nhôm.'),
M('Gang được dùng đúc nắp cống, bệ máy chủ yếu vì',['cứng và dễ đúc thành khuôn','dẻo, dễ dát mỏng','không chứa carbon','nhẹ hơn nhôm'],'Gang cứng (nhưng giòn), phù hợp chi tiết đúc.'),
M('Một hợp kim của sắt chứa 0,4% carbon (không có chromium, nickel). Đó là',['thép','gang','duralumin','sắt nguyên chất'],'Hàm lượng carbon dưới 2% là thép.'),
M('Phản ứng tạo xỉ trong lò cao là',['CaO + SiO2 →{t°} CaSiO3','C + O2 →{t°} CO2','CO2 + C →{t°} 2CO','Fe2O3 + 3CO →{t°} 2Fe + 3CO2'],'CaSiO3 là xỉ.'),
M('Đường có trong nucleotide của RNA là',['ribose','deoxyribose','glucose','saccharose'],'RNA: ribose; DNA: deoxyribose.'),
M('Trong DNA, theo nguyên tắc bổ sung, guanine (G) liên kết với',['cytosine (C)','adenine (A)','thymine (T)','uracil (U)'],'G – C, 3 liên kết hydrogen.'),
M('Một đoạn mạch có trình tự − G − G − A − T − C − A −. Đoạn mạch bổ sung trong DNA là',['− C − C − T − A − G − T −','− C − C − U − A − G − U −','− G − G − A − T − C − A −','− C − C − A − T − G − A −'],'G→C, A→T, T→A, C→G. DNA không có U.'),
M('Chỉ với 4 loại nucleotide, DNA vẫn rất đa dạng là do',['số lượng, thành phần và trình tự sắp xếp các nucleotide khác nhau','mỗi phân tử DNA dùng một loại đường riêng','mỗi phân tử DNA có loại base riêng','số mạch của DNA thay đổi'],'Đa dạng nhờ cách sắp xếp.'),
M('Hai đoạn DNA dài bằng nhau, đoạn 1 có nhiều cặp G – C hơn. Nhận xét đúng là',['đoạn 1 có nhiều liên kết hydrogen hơn','đoạn 1 có nhiều nucleotide hơn','đoạn 1 có nhiều chu kì xoắn hơn','hai đoạn có số liên kết hydrogen bằng nhau'],'Cùng chiều dài ⇒ cùng N; G – C có 3 liên kết, A – T có 2.')
],[
TF('Vật AB cao 4 cm vuông góc trục chính, cách thấu kính hội tụ 36 cm, tiêu cự 12 cm.',[['Ảnh A′B′ là ảnh thật.',true],['Ảnh cách thấu kính 18 cm.',true],['Ảnh cao 8 cm.',false],['Dời vật đến cách thấu kính 24 cm thì ảnh cao bằng vật.',true]],'d′ = 36.12/24 = 18 cm; A′B′ = 4 . 18/36 = 2 cm; 24 cm = 2f.'),
TF('Về sản xuất gang và thép:',[['Nguyên liệu sản xuất gang gồm quặng sắt, than cốc, chất chảy và không khí giàu oxygen.',true],['Trong lò cao, chất khử oxide sắt chủ yếu là khí CO2.',false],['Khi luyện thép, carbon trong gang bị oxygen hoá nên hàm lượng giảm.',true],['Thép có hàm lượng carbon cao hơn gang.',false]],'Chất khử là CO; thép dưới 2% C, gang 2–5% C.'),
TF('Một gene có 3000 nucleotide, trong đó A = 600.',[['Số nucleotide loại G là 900.',true],['Chiều dài của gene là 5100 Å.',true],['Gene có 300 chu kì xoắn.',false],['Gene có 3900 liên kết hydrogen.',true]],'G = 1500 − 600 = 900; L = 1500 . 3,4 = 5100 Å; chu kì = 3000/20 = 150; H = 1200 + 2700 = 3900.')
],[
Ty('Vật AB cách thấu kính hội tụ 24 cm, tiêu cự 8 cm. Ảnh cách thấu kính bao nhiêu cm?',['12'],'d′ = 24.8/(24 − 8) = 12 cm.'),
Ty('Vật AB cao 5 cm cách thấu kính hội tụ 30 cm, tiêu cự 10 cm. Tính chiều cao ảnh (cm).',['2,5','2.5'],'d′ = 30.10/20 = 15 cm; A′B′ = 5 . 15/30 = 2,5 cm.'),
Ty('Khử hoàn toàn 32 gam Fe2O3 bằng CO dư. Khối lượng sắt thu được là bao nhiêu gam?',['22,4','22.4'],'n(Fe2O3) = 0,2 mol ⇒ n(Fe) = 0,4 mol ⇒ 22,4 g.'),
Ty('Cần bao nhiêu lít khí CO (đkc) để khử hoàn toàn 16 gam Fe2O3? (làm tròn 2 chữ số thập phân)',['7,44','7.44','7,437'],'n(CO) = 3 . 0,1 = 0,3 mol ⇒ V = 0,3 . 24,79 ≈ 7,44 lít.'),
Ty('Một phân tử DNA có 120 chu kì xoắn. Tổng số nucleotide là bao nhiêu?',['2400'],'N = 120 . 20 = 2400.'),
Ty('Một gene dài 5100 Å có A chiếm 30% tổng số nucleotide. Số nucleotide loại G là bao nhiêu?',['600'],'N = 3000; %G = 20% ⇒ G = 600.')
]),

de('Đề thử số 7 · mức khá','Nhiều câu thông hiểu và vận dụng hơn đề số 6.',[
M('Trường hợp nào thu được ảnh hứng được trên màn?',['Thấu kính rìa mỏng, vật đặt ngoài tiêu cự','Thấu kính rìa dày, vật đặt ngoài tiêu cự','Thấu kính rìa mỏng, vật đặt trong tiêu cự','Thấu kính rìa dày, vật đặt trong tiêu cự'],'Chỉ thấu kính hội tụ với vật ngoài tiêu cự cho ảnh thật.'),
M('Tia sáng nào truyền thẳng qua thấu kính (không đổi hướng)?',['Tia tới đi qua quang tâm','Tia tới song song trục chính','Tia tới đi qua rìa thấu kính','Mọi tia tới'],'Tia qua quang tâm O truyền thẳng.'),
M('Hứng ảnh của một toà nhà ở rất xa qua thấu kính hội tụ, ảnh rõ nét khi màn cách thấu kính 10 cm. Tiêu cự của thấu kính khoảng',['10 cm','5 cm','20 cm','15 cm'],'Vật rất xa cho chùm tới gần song song, ảnh nằm ở tiêu điểm.'),
M('Dịch vật từ rất xa lại gần thấu kính hội tụ (vẫn ngoài tiêu cự), ảnh thật sẽ',['ra xa thấu kính và lớn dần','lại gần thấu kính và nhỏ dần','đứng yên và lớn dần','ra xa thấu kính và nhỏ dần'],'d giảm thì d′ tăng, ảnh lớn dần.'),
M('Vật cách thấu kính hội tụ 30 cm cho ảnh thật cao gấp đôi vật. Tiêu cự của thấu kính là',['20 cm','15 cm','30 cm','60 cm'],'d′ = 60 cm; f = 30.60/90 = 20 cm.'),
M('Vật cách thấu kính phân kì 20 cm, tiêu cự 20 cm. Ảnh cách thấu kính và cao thế nào so với vật?',['10 cm, cao bằng một nửa vật','20 cm, cao bằng vật','40 cm, cao gấp đôi vật','10 cm, cao gấp đôi vật'],'d′ = 20.20/40 = 10 cm; A′B′/AB = 10/20.'),
M('Inox khác thép thường chủ yếu do có thêm',['chromium (Cr) và nickel (Ni)','copper (Cu) và magnesium (Mg)','aluminium (Al)','chì (Pb)'],'Cr, Ni giúp không gỉ.'),
M('Nguyên liệu chính để luyện thép là',['gang hoặc thép phế liệu và khí oxygen','quặng sắt, than cốc và không khí','quặng bauxite và than cốc','sắt và khí hydrogen'],'Luyện thép đi từ gang.'),
M('Vỏ máy bay làm bằng duralumin thay vì nhôm nguyên chất vì duralumin',['vẫn nhẹ nhưng cứng và bền hơn','nặng hơn nên bay ổn định','dẫn điện tốt hơn','không chứa nhôm'],'Hợp kim cứng, bền hơn kim loại nguyên chất.'),
M('Thứ tự các giai đoạn chính trong lò cao là',['tạo khí CO → khử oxide sắt → tạo xỉ','khử oxide sắt → tạo khí CO → tạo xỉ','tạo xỉ → khử oxide sắt → tạo khí CO','tạo khí CO → tạo xỉ → oxygen hoá carbon'],'Có CO mới khử được oxide sắt.'),
M('Khi luyện thép, carbon trong gang được loại ra chủ yếu ở dạng',['oxide thể khí (CO, CO2)','carbon rắn nổi lên','muối carbonate tan trong thép','kim loại mới'],'C bị oxygen hoá thành khí thoát ra.'),
M('Cấu trúc không gian của DNA gồm',['hai mạch polynucleotide song song, ngược chiều, xoắn quanh một trục','một mạch polynucleotide xoắn','hai mạch song song cùng chiều, không xoắn','ba mạch xoắn vào nhau'],'Mô hình xoắn kép.'),
M('Ribosome được cấu tạo từ',['rRNA và protein','mRNA và lipid','tRNA và DNA','DNA và protein'],'rRNA cùng protein tạo ribosome.'),
M('Phân tử DNA có A chiếm 20% tổng số nucleotide. Tỉ lệ C là',['30%','20%','40%','80%'],'%A + %C = 50%.'),
M('Phát biểu đúng về gene là',['một phân tử DNA thường chứa nhiều gene','mỗi phân tử DNA chỉ là một gene','gene nằm bên trong protein','gene cấu tạo từ amino acid'],'Gene là một đoạn của DNA.'),
M('Trong phân tử DNA mạch kép, tỉ số nào luôn bằng 1?',['(A + G)/(T + C)','(A + T)/(G + C)','A/G','C/T'],'A = T, G = C ⇒ A + G = T + C.')
],[
TF('Vật AB đặt trước một thấu kính cho ảnh ảo, cùng chiều, cao bằng 1/3 vật.',[['Đó là thấu kính phân kì.',true],['Có thể hứng ảnh này trên màn.',false],['Ảnh nằm gần thấu kính hơn vật.',true],['Đưa vật ra xa hơn thì ảnh vẫn là ảnh ảo.',true]],'Ảnh ảo nhỏ hơn vật ⇒ phân kì; d′/d = 1/3 nên ảnh gần thấu kính hơn.'),
TF('Về một số hợp kim:',[['Gang và thép đều có kim loại cơ bản là sắt.',true],['Gang cứng nhưng giòn hơn thép.',true],['Kim loại cơ bản của duralumin là đồng.',false],['Trong không khí ẩm, inox dễ bị gỉ hơn sắt.',false]],'Duralumin có kim loại cơ bản là nhôm; inox là thép không gỉ.'),
TF('So sánh DNA và RNA:',[['Đều cấu tạo theo nguyên tắc đa phân.',true],['Đơn phân của cả hai đều chứa đường deoxyribose.',false],['mRNA, tRNA, rRNA có chức năng khác nhau.',true],['Trong mọi phân tử RNA luôn có A = U và G = C.',false]],'RNA chứa ribose, thường một mạch nên không bắt buộc A = U.')
],[
Ty('Vật AB cao 2 cm cách thấu kính hội tụ 8 cm, tiêu cự 12 cm. Tính chiều cao ảnh (cm).',['6'],'Ảnh ảo: d′ = 8.12/4 = 24 cm; A′B′ = 2 . 24/8 = 6 cm.'),
Ty('Vật cách thấu kính hội tụ 15 cm cho ảnh thật cách thấu kính 30 cm. Tiêu cự là bao nhiêu cm?',['10'],'f = 15.30/45 = 10 cm.'),
Ty('Cần bao nhiêu tấn quặng hematite chứa 80% Fe2O3 để thu được 2,24 tấn sắt (hiệu suất 100%)?',['4'],'m(Fe2O3) = 2,24 . 160/112 = 3,2 tấn ⇒ quặng = 3,2 : 80% = 4 tấn.'),
Ty('Đốt 5 gam một mẫu gang trong O2 dư thu được 0,4958 lít CO2 (đkc). Tính %C trong mẫu gang.',['4,8','4.8'],'n(C) = 0,4958/24,79 = 0,02 mol ⇒ 0,24 g ⇒ 4,8%.'),
Ty('Một gene có 90 chu kì xoắn, A chiếm 20%. Số liên kết hydrogen của gene là bao nhiêu?',['2340'],'N = 1800; A = 360; G = 540; H = 720 + 1620 = 2340.'),
Ty('Một phân tử DNA có 3000 nucleotide và 3800 liên kết hydrogen. Số nucleotide loại A là bao nhiêu?',['700'],'G = 3800 − 3000 = 800; A = 1500 − 800 = 700.')
]),

de('Đề thử số 8 · phân loại','Có câu khó để bứt điểm 9–10. Làm sau khi đã chắc đề 6 và 7.',[
M('Dụng cụ nào sau đây dùng thấu kính hội tụ?',['Kính lúp','Gương phẳng','Lăng kính','Tấm kính cửa sổ'],'Kính lúp là thấu kính hội tụ tiêu cự ngắn.'),
M('Ảnh của vật qua một thấu kính cùng chiều và lớn hơn vật. Khi đó',['thấu kính hội tụ, vật trong khoảng tiêu cự','thấu kính hội tụ, vật ngoài 2f','thấu kính phân kì, vật trong tiêu cự','thấu kính phân kì, vật ngoài tiêu cự'],'Chỉ hội tụ mới cho ảnh ảo lớn hơn vật.'),
M('Đang có ảnh thật rõ nét trên màn qua thấu kính hội tụ, dùng bìa đen che nửa dưới thấu kính. Trên màn',['vẫn thấy đủ cả vật nhưng ảnh mờ hơn','mất nửa trên của ảnh','mất nửa dưới của ảnh','không còn ảnh'],'Mỗi điểm của vật vẫn có tia đi qua nửa còn lại, chỉ ít ánh sáng hơn.'),
S('Quan sát hình: khoảng cách d từ vật AB đến thấu kính thoả mãn',['f < d < 2f','d > 2f','d < f','d = 2f'],'OA lớn hơn OF nhưng nhỏ hơn hai lần OF; ảnh thật lớn hơn vật.',lensSVG('ht',50,75,32)),
M('Vật cách thấu kính hội tụ 10 cm cho ảnh ảo cao gấp 3 lần vật. Tiêu cự là',['15 cm','7,5 cm','30 cm','40 cm'],'d′ = 30 cm (ảo): 1/f = 1/10 − 1/30 ⇒ f = 15 cm.'),
M('Vật và màn cách nhau 80 cm, thấu kính hội tụ đặt giữa cho ảnh rõ trên màn, cao bằng vật. Tiêu cự là',['20 cm','40 cm','80 cm','10 cm'],'d = d′ = 40 cm = 2f ⇒ f = 20 cm.'),
M('Trong các hợp kim gang, thép, duralumin, inox, số hợp kim có kim loại cơ bản là sắt là',['3','2','4','1'],'Gang, thép, inox; duralumin là hợp kim nhôm.'),
M('Để loại SiO2 lẫn trong quặng khi luyện gang, người ta thêm',['CaCO3','NaCl','H2O','Al2O3'],'CaCO3 → CaO; CaO + SiO2 → CaSiO3.'),
M('Chất nào có phần trăm khối lượng sắt cao nhất? (Fe = 56, O = 16, C = 12, S = 32)',['Fe3O4','Fe2O3','FeCO3','FeS2'],'Fe3O4 ≈ 72,4%; Fe2O3 = 70%; FeCO3 ≈ 48%; FeS2 ≈ 47%.'),
M('Khí độc có trong khí thải lò cao, cần xử lí trước khi thải ra là',['CO','N2','O2','Ar'],'CO rất độc.'),
M('Hàm lượng carbon trong gang là',['từ 2% đến 5%','dưới 2%','từ 5% đến 10%','trên 10%'],'Gang 2–5% C.'),
M('Gene mang thông tin quy định',['một chuỗi polypeptide hoặc một phân tử RNA','một phân tử đường','một phân tử lipid','một nguyên tố hoá học'],'Khái niệm gene.'),
M('Đoạn DNA có một mạch là − A − A − T − G − C − C −. Số liên kết hydrogen của đoạn DNA này là',['15','12','18','16'],'3 cặp A – T (6) + 3 cặp G – C (9) = 15.'),
M('Một mạch của đoạn DNA có A1 = 100, T1 = 200, G1 = 300, C1 = 400. Số nucleotide loại A của cả đoạn là',['300','100','200','700'],'A = A1 + T1 = 300.'),
M('DNA có 3000 nucleotide và A/G = 2/3. Số nucleotide loại G là',['900','600','1200','1500'],'A + G = 1500; A : G = 2 : 3 ⇒ G = 900.'),
M('Một nucleic acid có các base A, U, G, C. Đó là',['RNA','DNA','gene','protein'],'Base U chỉ có ở RNA.')
],[
TF('Vật AB cao 3 cm vuông góc trục chính, cách thấu kính hội tụ 10 cm, tiêu cự 15 cm.',[['A′B′ là ảnh ảo, cùng chiều với vật.',true],['Ảnh cao 9 cm.',true],['Ảnh cách thấu kính 6 cm.',false],['Thay bằng thấu kính phân kì cùng tiêu cự, ảnh cao 1,8 cm.',true]],'Hội tụ: d′ = 30 cm, cao 9 cm. Phân kì: d′ = 6 cm, cao 1,8 cm.'),
TF('Một lò cao dùng 100 tấn quặng hematite chứa 60% Fe2O3.',[['Thành phần chính của quặng hematite là Fe2O3.',true],['Lượng quặng trên có 60 tấn Fe2O3.',true],['Khối lượng sắt tối đa thu được là 60 tấn.',false],['CaCO3 được thêm vào để tạo xỉ.',true]],'Fe chỉ chiếm 70% khối lượng Fe2O3 ⇒ tối đa 42 tấn.'),
TF('Một gene dài 4080 Å, có 3120 liên kết hydrogen.',[['Gene có 2400 nucleotide.',true],['Số nucleotide loại A là 480.',true],['Nucleotide loại G chiếm 30% tổng số.',true],['Gene có 240 chu kì xoắn.',false]],'N = 2400; G = 3120 − 2400 = 720 (30%); A = 480; chu kì = 120.')
],[
Ty('Vật AB cao 6 cm cách thấu kính phân kì 15 cm, tiêu cự 30 cm. Tính chiều cao ảnh (cm).',['4'],'d′ = 15.30/45 = 10 cm; A′B′ = 6 . 10/15 = 4 cm.'),
Ty('Thấu kính hội tụ tiêu cự 20 cm cho ảnh thật cao gấp 4 lần vật. Vật cách thấu kính bao nhiêu cm?',['25'],'d′ = 4d; 1/20 = 1/d + 1/(4d) = 5/(4d) ⇒ d = 25 cm.'),
Ty('Từ 2 tấn quặng chứa 80% Fe2O3 sản xuất được bao nhiêu tấn gang chứa 95% Fe, biết hiệu suất 95%?',['1,12','1.12'],'m(Fe) = 2 . 80% . 112/160 . 95% = 1,064 tấn ⇒ gang = 1,064 : 95% = 1,12 tấn.'),
Ty('Đốt hoàn toàn 24 gam carbon thành CO2 cần bao nhiêu lít O2 (đkc)?',['49,58','49.58'],'n(C) = 2 mol = n(O2) ⇒ V = 2 . 24,79 = 49,58 lít.'),
Ty('Một phân tử DNA dài 0,68 μm. Tổng số nucleotide là bao nhiêu?',['4000'],'0,68 μm = 6800 Å; N = 2 . 6800/3,4 = 4000.'),
Ty('Một gene có 3000 nucleotide, trên mạch 1 có A1 = 200, T1 = 400. Số nucleotide loại G của gene là bao nhiêu?',['900'],'A = 200 + 400 = 600; G = 1500 − 600 = 900.')
]),

de('Đề thử số 9 · tình huống thực tế','Câu nào cũng gắn với đời sống hoặc sản xuất. Đọc tình huống, gạch chân dữ kiện, rồi tự hỏi: đây là kiến thức nào?',[
M('Bạn Nam đeo kính cận. Tháo kính ra, đặt mắt kính cách trang sách một đoạn ngắn rồi nhìn chữ qua kính, Nam thấy chữ',['cùng chiều, nhỏ hơn, vì mắt kính cận là thấu kính phân kì','cùng chiều, lớn hơn, vì mắt kính cận là thấu kính hội tụ','ngược chiều, nhỏ hơn, vì đó là ảnh thật','to đúng như cũ, vì kính chỉ là tấm thuỷ tinh phẳng'],'Kính cận là thấu kính phân kì: ảnh ảo, cùng chiều, nhỏ hơn vật.'),
M('Ông của An phải đeo kính lão để đọc báo. Sờ mắt kính, An thấy phần giữa dày hơn phần rìa. Đó là',['thấu kính hội tụ','thấu kính phân kì','tấm kính hai mặt phẳng','thấu kính chưa thể phân loại theo hình dạng'],'Rìa mỏng hơn phần giữa là thấu kính hội tụ.'),
M('Khi chụp ảnh phong cảnh, ảnh hiện trên cảm biến của máy ảnh (vật kính là thấu kính hội tụ) là',['ảnh thật, ngược chiều, nhỏ hơn vật','ảnh ảo, cùng chiều, nhỏ hơn vật','ảnh thật, cùng chiều, nhỏ hơn vật','ảnh thật, ngược chiều, lớn hơn vật'],'Cảnh ở rất xa (d > 2f): ảnh thật, ngược chiều, nhỏ hơn.'),
M('Muốn hình trên màn của máy chiếu đứng thẳng, tấm phim trong máy phải đặt',['lộn ngược, ngoài tiêu cự của thấu kính','đứng thẳng, ngoài tiêu cự của thấu kính','lộn ngược, trong tiêu cự của thấu kính','đứng thẳng, trong tiêu cự của thấu kính'],'Màn hứng ảnh thật nên phim ở ngoài tiêu cự; ảnh thật ngược chiều nên phim phải lộn ngược.'),
M('Để đo nhanh tiêu cự một kính lúp, Lan hứng ảnh khung cửa sổ ở phía xa đối diện lên tường. Ảnh rõ nhất khi kính cách tường 12 cm. Tiêu cự của kính khoảng',['12 cm','6 cm','24 cm','48 cm'],'Vật ở xa cho ảnh gần đúng tại tiêu điểm nên f ≈ 12 cm.'),
M('Thợ sửa đồng hồ dùng kính lúp tiêu cự 10 cm. Để thấy chi tiết máy phóng to và cùng chiều, phải đặt chi tiết cách kính',['nhỏ hơn 10 cm','đúng bằng 20 cm','lớn hơn 20 cm','trong khoảng từ 10 cm đến 20 cm'],'Ảnh ảo cùng chiều lớn hơn vật khi d < f.'),
M('Một gia đình ở gần biển muốn mua bồn chứa nước bền, khó bị gỉ. Nên chọn bồn làm bằng',['inox','thép thường không sơn','gang','sắt nguyên chất'],'Inox có Cr, Ni nên khó bị gỉ.'),
M('Chảo gang rơi xuống nền gạch dễ bị nứt vỡ, còn xẻng thép thường chỉ móp méo. Nguyên nhân là',['gang chứa nhiều carbon hơn nên giòn hơn thép','gang chứa ít carbon hơn nên giòn hơn thép','thép không chứa carbon','gang là hợp kim của nhôm'],'Gang 2–5% C: cứng nhưng giòn. Thép dưới 2% C: dẻo, đàn hồi hơn.'),
M('Khung xe đạp đua thường được làm bằng duralumin chủ yếu vì vật liệu này',['nhẹ mà vẫn cứng, bền','nặng nên xe chạy đầm hơn','là kim loại nguyên chất','không chứa nhôm'],'Duralumin nhẹ và bền.'),
M('Dầm cầu cần vật liệu chịu lực lớn, đàn hồi tốt, giá hợp lí để dùng khối lượng lớn. Vật liệu phù hợp nhất là',['thép','gang','duralumin','nhôm nguyên chất'],'Thép cứng, bền, đàn hồi, rẻ hơn inox và duralumin.'),
M('Sắt thép phế liệu được thu gom đưa về nhà máy. Phát biểu đúng là',['đó là một nguyên liệu để luyện thép, giúp tiết kiệm quặng','đó là nguyên liệu để sản xuất nhôm','nó được dùng thay than cốc','nó không thể tái chế'],'Luyện thép dùng gang, thép phế liệu và oxygen.'),
M('Xét nghiệm ADN giúp xác định quan hệ huyết thống hoặc danh tính hài cốt liệt sĩ. Cơ sở chính là',['trình tự nucleotide trên DNA đặc trưng cho mỗi người, người cùng huyết thống có nhiều điểm giống nhau','mỗi người có một bộ base nitrogen riêng khác A, T, G, C','mỗi người có một loại đường riêng trong DNA','DNA của những người cùng huyết thống không có điểm nào giống nhau'],'Mọi người đều dùng 4 loại nucleotide, khác nhau ở trình tự sắp xếp.'),
M('Trong xét nghiệm PCR, người ta đun nóng để tách hai mạch DNA. Với các đoạn dài bằng nhau, đoạn cần nhiệt độ cao hơn là đoạn',['có tỉ lệ cặp G – C cao hơn','có tỉ lệ cặp A – T cao hơn','có chứa nhiều base U hơn','nào cũng được, vì nhiệt độ cần thiết luôn như nhau'],'Cặp G – C có 3 liên kết hydrogen nên khó tách hơn.'),
M('Người ta chuyển gene quy định insulin của người vào vi khuẩn E. coli để sản xuất thuốc trị tiểu đường. Thứ được chuyển vào vi khuẩn là',['một đoạn DNA mang thông tin quy định insulin','một phân tử insulin hoàn chỉnh','một ribosome của người','một amino acid'],'Gene là đoạn DNA quy định một sản phẩm.'),
M('Phân tích vật chất di truyền của một loại virus thấy có các base A, U, G, C. Vật chất di truyền đó là',['RNA','DNA mạch kép','DNA mạch đơn','protein'],'Base U chỉ có ở RNA.'),
M('Một số vaccine đưa vào cơ thể loại phân tử làm khuôn để tế bào tự tổng hợp một protein của mầm bệnh. Phân tử đó là',['mRNA','tRNA','rRNA','DNA'],'mRNA làm khuôn tổng hợp protein.')
],[
TF('Một máy chiếu dùng thấu kính hội tụ tiêu cự 10 cm. Tấm phim cao 3 cm đặt cách thấu kính 10,5 cm thì ảnh hiện rõ trên màn.',[['Ảnh trên màn là ảnh thật, ngược chiều với phim.',true],['Màn đặt cách thấu kính 210 cm.',true],['Ảnh trên màn cao 30 cm.',false],['Đưa phim vào cách thấu kính 8 cm vẫn hứng được ảnh trên màn.',false]],'d′ = 10,5 . 10/0,5 = 210 cm; ảnh cao 3 . 210/10,5 = 60 cm. d = 8 cm < f cho ảnh ảo, không hứng được.'),
TF('Một nhà máy gang thép dùng lò cao luyện gang từ quặng hematite.',[['Than cốc được dùng để sinh nhiệt và tạo khí CO.',true],['Khí thải lò cao có chứa CO nên phải xử lí, không xả thẳng ra môi trường.',true],['Xỉ lò cao nặng hơn gang lỏng nên chìm xuống đáy lò.',false],['Gang lỏng vừa ra khỏi lò đã là thép, dùng ngay làm dầm cầu.',false]],'Xỉ nhẹ nổi trên gang. Muốn có thép phải oxygen hoá bớt carbon và tạp chất.'),
TF('Phân tích một đoạn DNA mạch kép của một giống lúa: dài 2040 Å, A chiếm 30% tổng số nucleotide.',[['Đoạn DNA có 1200 nucleotide.',true],['Số nucleotide loại T là 360.',true],['Đoạn DNA có 1560 liên kết hydrogen.',false],['Đoạn DNA có 60 chu kì xoắn.',true]],'N = 1200; A = T = 360; G = C = 240; H = 720 + 720 = 1440; chu kì = 60.')
],[
Ty('Một bạn cao 164 cm đứng cách vật kính máy ảnh 205 cm. Vật kính là thấu kính hội tụ tiêu cự 5 cm. Ảnh của bạn đó trên phim cao bao nhiêu cm?',['4,1','4.1'],'d′ = 205.5/200 = 5,125 cm; A′B′ = 164 . 5,125/205 = 4,1 cm.'),
Ty('Thợ sửa đồng hồ đặt chi tiết cao 2 mm cách kính lúp (tiêu cự 10 cm) một khoảng 8 cm. Ảnh của chi tiết cao bao nhiêu mm?',['10'],'Ảnh ảo: d′ = 8.10/2 = 40 cm; A′B′ = 2 . 40/8 = 10 mm.'),
Ty('Một chiếc nồi inox nặng 1,5 kg, trong đó chromium chiếm 18% và nickel chiếm 8% khối lượng. Tổng khối lượng chromium và nickel trong nồi là bao nhiêu gam?',['390'],'(18% + 8%) . 1500 = 390 g.'),
Ty('Lò cao khử Fe2O3 bằng CO. Khi sản xuất được 1,12 tấn sắt theo cách này, có bao nhiêu tấn CO2 sinh ra từ phản ứng khử? (Fe = 56, C = 12, O = 16)',['1,32','1.32'],'Fe2O3 + 3CO → 2Fe + 3CO2: cứ 112 g Fe kèm 132 g CO2 ⇒ 1,12 tấn Fe kèm 1,32 tấn CO2.'),
Ty('Một gene ở người quy định một loại protein dài 0,408 μm. Gene đó có bao nhiêu nucleotide?',['2400'],'0,408 μm = 4080 Å; N = 2 . 4080/3,4 = 2400.'),
Ty('Một mẫu DNA mạch kép lấy từ cây chè cổ thụ có 900 nucleotide loại A và 3900 liên kết hydrogen. Số nucleotide loại G là bao nhiêu?',['700'],'2 . 900 + 3G = 3900 ⇒ G = 700.')
]));

window.KHTN_CK=KH;
window.KHTN_DC2=[
{t:'Cách ôn và cấu trúc đề',qa:[
['Đề thi hỏi những gì, nên chia thời gian thế nào?','60 phút, 100% trắc nghiệm, 3 dạng: chọn đáp án, đúng/sai, trả lời ngắn.\nGợi ý chia giờ: khoảng 20 phút chọn đáp án, 15 phút đúng/sai, 20 phút trả lời ngắn, 5 phút soát lại.\nCâu nào quá 2 phút thì đánh dấu, làm sau.'],
['Cần đạt được gì ở từng mức?','Nhận biết: nêu đúng khái niệm, thành phần, kí hiệu.\nThông hiểu: phân biệt, giải thích vì sao, đọc được hình vẽ.\nVận dụng: tính d′, A′B′, f; bài quặng – gang – thép; bài DNA xuôi và ngược.'],
['Lộ trình ôn gợi ý','1. Đọc đề cương này, che phần đáp án và tự trả lời.\n2. Học thẻ nhớ, làm các bài luyện của từng bài.\n3. Làm bài "Nâng cao".\n4. Làm đề 6 → 7 → 8 → 9, mỗi đề canh 60 phút; ghi lại câu sai và ôn đúng bài đó.'],
['Gặp câu tình huống thực tế thì làm thế nào?','Bước 1: gạch chân dữ kiện, bỏ qua lời dẫn. Bước 2: đổi tình huống thành kiến thức:\n• Kính cận → thấu kính phân kì. Kính lão, kính lúp → hội tụ.\n• Máy ảnh, máy chiếu → ảnh thật (d > f). Kính lúp → ảnh ảo (d < f).\n• Không gỉ → inox. Nhẹ mà bền → duralumin. Đúc, giòn → gang. Chịu lực, đàn hồi → thép.\n• Huyết thống, nhận dạng → trình tự nucleotide. Khó tách mạch → nhiều cặp G–C.\nBước 3: tính hoặc chọn, rồi soát đơn vị (mm, cm, g, tấn, μm).']]},
{t:'Vật lí · Bài 8: Thấu kính',qa:[
['Trình bày cấu tạo và phân loại thấu kính','Thấu kính là khối chất trong suốt (thuỷ tinh, nhựa) giới hạn bởi hai mặt cong hoặc một mặt cong và một mặt phẳng. Thấu kính hội tụ có rìa mỏng hơn phần giữa; thấu kính phân kì có rìa dày hơn phần giữa.'],
['Nêu khái niệm quang tâm O, trục chính Δ, tiêu điểm chính F và tiêu cự f','Quang tâm O: điểm giữa thấu kính, tia qua O truyền thẳng. Trục chính Δ: đường thẳng qua O vuông góc với mặt thấu kính. Tiêu điểm chính F, F′: hai điểm trên trục chính, hai bên thấu kính, cách đều O. Tiêu cự f = OF = OF′.'],
['Trình bày và vẽ hình 2 đường truyền tia sáng đặc biệt qua thấu kính','Tia tới qua O: truyền thẳng. Tia tới song song trục chính: thấu kính hội tụ cho tia ló qua tiêu điểm F′; thấu kính phân kì cho tia ló có đường kéo dài qua tiêu điểm F.'],
['Các bước vẽ ảnh của một vật qua thấu kính','a) Vật là một điểm sáng S: vẽ hai tia đặc biệt từ S; giao điểm của hai tia ló (hoặc đường kéo dài) là S′.\nb) Vật phẳng AB vuông góc trục chính tại A: vẽ ảnh B′ của B bằng hai tia đặc biệt, từ B′ hạ đường vuông góc xuống trục chính tại A′; A′B′ là ảnh của AB.\nTia thật vẽ nét liền có mũi tên; đường kéo dài và ảnh ảo vẽ nét đứt.'],
['Tính chất ảnh của vật phẳng tạo bởi thấu kính','Hội tụ, d > 2f: thật, ngược chiều, nhỏ hơn vật.\nHội tụ, d = 2f: thật, ngược chiều, bằng vật (d′ = 2f).\nHội tụ, f < d < 2f: thật, ngược chiều, lớn hơn vật.\nHội tụ, d < f: ảo, cùng chiều, lớn hơn vật.\nPhân kì, mọi vị trí: ảo, cùng chiều, nhỏ hơn vật, nằm trong khoảng tiêu cự.'],
['Cách tính khoảng cách ảnh và độ cao ảnh (3 trường hợp)','Luôn có A′B′/AB = d′/d.\nHội tụ, ảnh thật: d′ = d.f/(d − f).\nHội tụ, ảnh ảo: d′ = d.f/(f − d).\nPhân kì: d′ = d.f/(d + f).\nKhi làm bài tự luận trên lớp: chứng minh bằng hai cặp tam giác đồng dạng rồi mới thay số.'],
['Bẫy hay gặp','• Nhầm tiêu cự f với khoảng cách FF′ (= 2f).\n• Thấy "ảnh nhỏ hơn vật" liền chọn phân kì: hội tụ cũng cho ảnh thật nhỏ hơn khi d > 2f. Phải xét cả chiều của ảnh.\n• Quên đổi đơn vị giữa mm, cm, m.']]},
{t:'Hoá học · Bài 20: Tách kim loại và việc sử dụng hợp kim',qa:[
['Nêu khái niệm hợp kim và kim loại cơ bản','Hợp kim: vật liệu kim loại có chứa ít nhất một kim loại cơ bản và một số kim loại hoặc phi kim khác.\nKim loại cơ bản: kim loại chiếm thành phần chính (không phải kim loại cứng nhất).\nHợp kim thường cứng, bền, chống gỉ tốt hơn kim loại nguyên chất.'],
['Thành phần, tính chất cơ bản, ứng dụng của duralumin, gang, thép, inox','Duralumin: Al + Cu, Mg, Mn; nhẹ, bền; vỏ máy bay, ô tô.\nGang: Fe + 2–5% C; cứng, giòn; nồi, ống nước, nắp cống, bệ máy.\nThép: Fe + dưới 2% C; cứng, bền, đàn hồi; xây dựng, cầu, chế tạo máy.\nInox: Fe, C + Cr, Ni; không gỉ; đồ gia dụng, thiết bị y tế.'],
['Sản xuất gang: nguyên liệu và các giai đoạn','Nguyên liệu: quặng sắt, than cốc, chất chảy CaCO3, không khí giàu oxygen.\n1. Tạo khí CO: C + O2 → CO2; CO2 + C → 2CO.\n2. Khử oxide sắt: Fe2O3 + 3CO → 2Fe + 3CO2.\n3. Tạo xỉ: CaCO3 → CaO + CO2; CaO + SiO2 → CaSiO3.'],
['Sản xuất thép: nguyên liệu và nguyên tắc','Nguyên liệu: gang, thép phế liệu, khí oxygen.\nNguyên tắc: oxygen hoá một phần tạp chất (C, Si, Mn, S, P) thành oxide để giảm hàm lượng của chúng.\nPhân biệt: luyện gang là KHỬ oxide sắt; luyện thép là OXI HOÁ tạp chất.'],
['Bài toán quặng – gang – thép làm thế nào?','Fe2O3 chứa 70% Fe (112/160).\nm(Fe) = m(quặng) . %Fe2O3 . 70% . H%.\nm(gang) = m(Fe) : %Fe trong gang.\nBài đốt thép, gang: n(C) = n(CO2) = V : 24,79 ⇒ %C = 12n/m . 100.'],
['Mở rộng theo sách: tách kim loại (hỏi thầy cô xem có thi không)','Mạnh (Na, Ca, Mg, Al): điện phân nóng chảy.\nTrung bình (Zn, Fe): nhiệt luyện.\nYếu (Ag, Au): thuỷ luyện.']]},
{t:'Sinh học · Bài 38: Nucleic acid và gene',qa:[
['Khái niệm nucleic acid; kể tên các loại nucleic acid','Nucleic acid là phân tử sinh học lớn, cấu tạo theo nguyên tắc đa phân với đơn phân là nucleotide. Gồm hai loại: DNA và RNA.'],
['Cấu trúc DNA (cấu tạo hoá học và cấu trúc không gian)','Cấu tạo hoá học: nucleotide gồm đường deoxyribose, nhóm phosphate, base A, T, G, C.\nCấu trúc không gian: hai mạch song song, ngược chiều, xoắn kép; một chu kì xoắn gồm 10 cặp nucleotide, dài 34 Å, đường kính 20 Å.'],
['Nguyên tắc bổ sung; chức năng DNA; khái niệm gene','Nguyên tắc bổ sung: A–T (2 liên kết hydrogen), G–C (3 liên kết hydrogen).\nDNA lưu trữ, bảo quản, truyền đạt thông tin di truyền.\nGene: đoạn DNA mang thông tin quy định một sản phẩm (chuỗi polypeptide hoặc RNA).'],
['Cấu trúc RNA; phân biệt các loại RNA dựa vào chức năng','RNA thường là một mạch đơn, đường ribose, base A, U, G, C. mRNA làm khuôn tổng hợp protein; tRNA vận chuyển amino acid; rRNA cấu tạo nên ribosome.'],
['So sánh DNA và RNA','Giống: đều là nucleic acid, cấu tạo đa phân, đơn phân là nucleotide, cùng có A, G, C.\nKhác: DNA hai mạch, đường deoxyribose, có T; RNA thường một mạch, đường ribose, có U; DNA thường dài hơn nhiều.'],
['Công thức tính toán trên DNA, gene (xuôi và ngược)','A = T; G = C; N = 2A + 2G; %A + %G = 50%.\nL = (N/2) . 3,4 Å; số chu kì xoắn = N/20 = L/34.\nH = 2A + 3G; biết N và H thì G = H − N.\nBiết một mạch: A = A1 + T1; G = G1 + C1.\nĐổi đơn vị: 1 nm = 10 Å; 1 μm = 10 000 Å.'],
['Bẫy hay gặp','• Quên chia đôi N khi tính chiều dài.\n• Viết mạch bổ sung của DNA mà dùng U.\n• Công thức A = T, G = C chỉ đúng cho DNA mạch kép, không áp dụng cho RNA hay một mạch đơn.']]}
];
})();
