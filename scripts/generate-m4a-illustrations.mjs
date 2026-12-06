// Original M4A vector plates. All shapes, coordinates and compositions are drawn
// here; no external artwork, stock illustration or generated bitmap is used.
import { mkdir, writeFile } from 'node:fs/promises';
const out = new URL('../frontend/public/images/illustrations/m4a/', import.meta.url);
await mkdir(out, { recursive: true });
const ink='#202823', paper='#f0eddf', red='#e44735', green='#b9c7a4', blue='#c6dce4';
const text=(x,y,value,size=20,color=ink,extra='')=>`<text x="${x}" y="${y}" fill="${color}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" ${extra}>${value}</text>`;
const line=(d,color=ink,width=1,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const label=(x,y,value,color=ink)=>`<text x="${x}" y="${y}" fill="${color}" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="700">${value}</text>`;
function svg(title,bg,body){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360" role="img" aria-labelledby="title"><title id="title">${title}</title><defs><filter id="paper-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><pattern id="engraving" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="${ink}" stroke-opacity=".17" stroke-width=".7"/></pattern></defs>${rect(0,0,480,360,bg)}${body}${rect(0,0,480,360,'#000','opacity=".045" filter="url(#paper-grain)" pointer-events="none"')}</svg>\n`;}

const plates=[];
// Algebra: a red column is extracted from a matrix and resolves into a vector.
let body=rect(290,0,190,360,red)+rect(62,115,184,62,green);
body+=line('M57 60H39V275H57M249 60H267V275H249',ink,3);
for(const [row,values] of [[0,[1,2,0]],[1,[0,1,3]],[2,[0,0,1]]]){
  values.forEach((v,col)=>body+=text(81+col*67,105+row*67,v,34,ink,'text-anchor="middle"'));
}
body+=label(39,315,'MA TRẬN · BIẾN ĐỔI DÒNG')+text(345,125,'R',38,paper,'font-style="italic"')+text(371,135,'i',18,paper,'font-style="italic"');
body+=line('M324 174H433M417 161L433 174L417 187',paper,2);
body+=text(321,236,'R',38,paper,'font-style="italic"')+text(347,246,'i',18,paper,'font-style="italic"')+text(362,236,'+ cR',29,paper,'font-style="italic"')+text(428,246,'j',18,paper,'font-style="italic"');
body+=label(324,315,'M4A',paper);
plates.push(['algebra','Đại số tuyến tính',svg('Ma trận và phép cộng bội một dòng vào dòng khác',paper,body)]);

// Calculus: an area built from narrow strips, with a continuous boundary.
body=rect(0,0,151,360,ink)+text(40,248,'∫',220,paper,'font-style="italic"');
const curve=x=>260-125*Math.pow((x-196)/231,1.6);
for(let x=208;x<420;x+=18){const y=curve(x);body+=rect(x,y,16,280-y,x<316?green:red);}
body+=`<path d="${Array.from({length:80},(_,i)=>{const x=196+i*231/79;return `${i?'L':'M'}${x.toFixed(2)} ${curve(x).toFixed(2)}`;}).join(' ')}" fill="none" stroke="${ink}" stroke-width="2.4"/>`;
body+=line('M183 280H446M196 291V73',ink,1.5)+text(435,301,'x',17,ink,'font-style="italic"')+text(179,75,'y',17,ink,'font-style="italic"');
body+=line('M325 200V280',ink,1,'stroke-dasharray="3 4"')+label(183,329,'GIẢI TÍCH · TỪ TỔNG ĐẾN TÍCH PHÂN');
body+=text(238,83,'∑',35)+text(291,83,'→',29)+text(348,88,'∫',48);
plates.push(['calculus','Giải tích',svg('Các dải diện tích hợp thành diện tích dưới một đường cong',paper,body)]);

// Solow: the investment curve crosses break-even investment at k*.
const origin={x:58,y:280}, scale=320;
const savings=x=>.75*Math.sqrt(x), breakeven=x=>.9*x;
const path=f=>Array.from({length:100},(_,i)=>{const x=i/99;return `${i?'L':'M'}${(origin.x+scale*x).toFixed(2)} ${(origin.y-210*f(x)).toFixed(2)}`;}).join(' ');
body=rect(365,0,115,360,green)+rect(365,0,115,360,'url(#engraving)');
body+=line('M42 280H414M58 296V54',paper,1.6)+line(path(savings),red,3.5)+line(path(breakeven),paper,2);
const star=(.75/.9)**2, sx=origin.x+scale*star, sy=origin.y-210*savings(star);
body+=line(`M${sx} ${sy}V280`,paper,1,'stroke-dasharray="3 5"')+dot(sx,sy,5,paper);
body+=text(222,95,'(n + δ)k',19,paper)+text(279,167,'sf(k)',20,red,'font-style="italic"')+text(sx-7,307,'k*',18,paper,'font-style="italic"')+text(407,301,'k',18,ink,'font-style="italic"');
body+=label(38,329,'SOLOW · TRẠNG THÁI DỪNG',paper)+label(393,39,'M4A');
plates.push(['solow','Mô hình Solow',svg('Mô hình Solow: đường đầu tư và đầu tư hòa vốn gặp nhau tại k sao',ink,body)]);

// Flashcards: two flat study sheets, one question and one revealed answer.
body=rect(0,274,480,86,ink)+rect(42,40,224,236,paper)+rect(42,40,224,9,red);
body+=label(62,80,'TỰ HỎI')+text(61,150,'d',37)+line('M60 164H100',ink,1.2)+text(58,201,'dx',31)+text(116,166,'x³ = ?',40);
body+=line('M64 228H228M64 241H189',ink,.7);
body+=rect(197,176,244,146,green)+label(217,203,'NHỚ CÓ ĐIỀU KIỆN')+text(229,270,'3x²',64);
body+=line('M367 259L381 272L412 238',ink,3,'stroke-linecap="square"')+text(219,300,'x ∈ ℝ',20);
body+=label(39,334,'ÔN THẺ · HIỂU RỒI MỚI NHỚ',paper);
plates.push(['flashcards','Ôn tập',svg('Thẻ tự hỏi đạo hàm của x mũ ba và thẻ đáp án ba x bình phương',blue,body)]);

// Exam: a marked answer sheet and its square navigation rhythm.
body=rect(28,29,290,302,paper)+rect(28,29,290,42,ink)+label(49,55,'LUYỆN ĐỀ · M4A',paper);
body+=text(51,111,'Ax = b',32,ink,'font-style="italic"')+text(204,109,'det A ≠ 0',13)+label(51,140,'CHỌN MỘT ĐÁP ÁN');
for(let i=0;i<4;i++){
  const y=163+i*39;body+=rect(49,y,246,33,i===1?ink:'#e4e5dc')+dot(66,y+16,5,i===1?paper:ink);
  body+=text(86,y+23,['x = Ab','x = A⁻¹b','x = bA','x = A + b'][i],21,i===1?paper:ink,'font-style="italic"');
}
for(let row=0;row<5;row++)for(let col=0;col<3;col++){
  const x=341+col*34,y=68+row*42;const on=row<2||row===2&&col===0;
  body+=rect(x,y,25,30,on?paper:'#49624f');
  if(on)body+=line(`M${x+6} ${y+16}l5 5 9-12`,ink,1.6);
}
body+=rect(341,294,93,5,paper)+rect(341,294,61,5,red);
plates.push(['practice','Luyện đề',svg('Phiếu đáp án và các ô đánh dấu tiến độ làm bài', '#274534',body)]);

// Discussion: a question, a written derivation, then a verified conclusion.
body=rect(0,0,480,360,'#d9c592')+rect(30,32,247,121,ink)+text(53,85,'Ax = b',37,paper,'font-style="italic"')+label(54,123,'BẮT ĐẦU TỪ GIẢ THIẾT',paper);
body+=text(318,64,'det A ≠ 0',22)+line('M277 94H421V175',ink,2)+line('M412 163L421 175L430 163',ink,2);
body+=rect(132,174,318,150,paper)+text(155,220,'A⁻¹Ax = A⁻¹b',29)+line('M154 242H427','#9fa794',1);
body+=text(155,290,'x = A⁻¹b',37,ink,'font-style="italic"')+line('M384 281L395 292L421 261',red,3);
body+=line('M70 176V265H111',ink,1.4,'stroke-dasharray="4 5"')+dot(70,177,4,red);
body+=label(31,343,'TRAO ĐỔI · ĐI TỪNG BƯỚC');
plates.push(['discussion','Trao đổi lời giải',svg('Từ phương trình Ax bằng b đến nghiệm khi ma trận A khả nghịch',paper,body)]);

for(const [id,,content] of plates)await writeFile(new URL(`${id}.svg`,out),content);
console.log(`Wrote ${plates.length} original M4A illustrations.`);
