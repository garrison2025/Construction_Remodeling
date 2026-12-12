// Build-time, dependency-free 1200×630 RGB PNG for link previews.
// Original schematic artwork. No network, external fonts or runtime image fetch.
import {deflateSync} from 'node:zlib';
const W=1200,H=630;
const glyphs={A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'1f04040404041f',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f','3':'1e01010e01011e','/':'01010204081010',' ':'00000000000000'};
function crc32(b){let c=0xffffffff;for(const n of b){c^=n;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
function chunk(type,data){const name=Buffer.from(type),out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length);name.copy(out,4);data.copy(out,8);out.writeUInt32BE(crc32(Buffer.concat([name,data])),data.length+8);return out}
export function socialImage(){
 const stride=W*3+1,p=Buffer.alloc(stride*H),paper=[245,243,233],ink=[24,67,57],muted=[161,187,174],accent=[228,181,97],grid=[230,233,222];
 const rect=(x,y,w,h,c)=>{for(let j=Math.max(0,y);j<Math.min(H,y+h);j++)for(let i=Math.max(0,x);i<Math.min(W,x+w);i++){const k=j*stride+1+i*3;p[k]=c[0];p[k+1]=c[1];p[k+2]=c[2]}};
 const text=(s,x,y,k,c)=>{for(const ch of s){const g=glyphs[ch]||glyphs[' '];for(let r=0;r<7;r++){const n=parseInt(g.slice(2*r,2*r+2),16);for(let col=0;col<5;col++)if(n&(1<<(4-col)))rect(x+col*k,y+r*k,k,k,c)}x+=6*k}};
 rect(0,0,W,H,paper);
 for(let x=0;x<W;x+=30)rect(x,0,1,H,grid);
 for(let y=0;y<H;y+=30)rect(0,y,W,1,grid);
 rect(0,0,18,H,ink);rect(62,70,42,42,ink);rect(71,79,24,24,paper);rect(78,86,10,10,ink);
 text('BUILD / STUDIO',122,80,3,ink);
 rect(62,146,590,3,muted);text('CONSTRUCTION',62,191,7,ink);text('CALCULATORS',62,255,7,ink);
 rect(62,353,270,48,ink);text('33 FREE TOOLS',77,365,3,paper);
 text('MEASURE ESTIMATE PLAN',62,440,3,ink);
 // Technical room plan on a dark inset with dimension lines.
 rect(694,72,445,474,ink);for(let x=710;x<1139;x+=22)rect(x,72,1,474,[35,82,69]);for(let y=84;y<546;y+=22)rect(694,y,445,1,[35,82,69]);
 const x=775,y=173,w=278,h=214,t=7;
 rect(x,y,w,t,paper);rect(x,y,t,h,paper);rect(x+w-t,y,t,h,paper);rect(x,y+h-t,w,t,paper);
 rect(x+112,y,4,h,muted);rect(x+112,y+98,w-112,4,muted);rect(x+112,y+35,4,43,ink);rect(x+164,y+98,42,4,ink);
 rect(x-25,y,2,h,accent);rect(x-33,y,18,2,accent);rect(x-33,y+h,18,2,accent);rect(x,y-25,w,2,accent);rect(x,y-33,2,18,accent);rect(x+w,y-33,2,18,accent);
 text('ROOM PLAN',794,436,3,paper);rect(775,492,278,2,muted);rect(62,560,1077,2,muted);
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=2;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(p,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
