var lv=Object.defineProperty;var d0=(s,t)=>{for(var e in t)lv(s,e,{get:t[e],enumerable:!0})};var Nh={};d0(Nh,{PAPER_SERIF:()=>S0,accentsFor:()=>mv,bbox:()=>Xo,deckShadow2D:()=>bv,draw2:()=>Bd,drawDeck2D:()=>Mv,drawSurface2D:()=>Sv,drawnPiece:()=>vv,fillLeaf:()=>Ld,fillLimb:()=>dv,fromDrawing:()=>Ai,isRtlText:()=>b0,limbPoint:()=>pv,mix:()=>ki,motif:()=>xv,neutralTooth:()=>v0,normalMap:()=>Fd,onPrint:()=>Od,paperSheet:()=>Ud,pathLine:()=>yv,printCard:()=>Lh,rgba:()=>mi,rng:()=>ii,roughen:()=>cv,scallopTiles:()=>_v,shade:()=>ni,shape:()=>Vs,spanAt:()=>w0,tierTips:()=>gv,tileNoise:()=>rs,toHex:()=>Wo,toRGB:()=>Gs,tracePath:()=>ua,validateOutline:()=>_0});function ii(s=1){let t=s>>>0||2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Gs(s){let t=s.replace("#",""),e=parseInt(t.length===3?t.split("").map(n=>n+n).join(""):t,16);return[e>>16&255,e>>8&255,e&255]}function Wo(s,t,e){return"#"+(Array.isArray(s)?s:[s,t,e]).map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join("")}function ki(s,t,e){let n=Gs(s),i=Gs(t);return Wo(n.map((r,a)=>r+(i[a]-r)*e))}function ni(s,t){return t<0?ki(s,"#2b1a0e",Math.min(1,-t)):ki(s,"#fff7e8",Math.min(1,t))}function mi(s,t){let[e,n,i]=Gs(s);return`rgba(${e},${n},${i},${t})`}function ss(s,t){if(typeof OffscreenCanvas<"u"&&typeof document>"u")return new OffscreenCanvas(s,t);let e=document.createElement("canvas");return e.width=s,e.height=t,e}function rs(s,t,e){let n=new Float32Array(t*t);for(let a=0;a<n.length;a++)n[a]=e();let i=new Float32Array(s*s),r=t/s;for(let a=0;a<s;a++){let o=a*r,l=Math.floor(o),c=o-l,h=c*c*(3-2*c),u=l%t*t,f=(l+1)%t*t;for(let d=0;d<s;d++){let p=d*r,x=Math.floor(p),g=p-x,m=g*g*(3-2*g),_=x%t,y=(x+1)%t,M=n[u+_]+(n[u+y]-n[u+_])*m,w=n[f+_]+(n[f+y]-n[f+_])*m;i[a*s+d]=M+(w-M)*h}}return i}function Nd(s,t=64){let e=Array.from({length:t},()=>s()*2-1);return n=>{let i=Math.floor(n),r=n-i,a=r*r*(3-2*r),o=e[(i%t+t)%t],l=e[((i+1)%t+t)%t];return o+(l-o)*a}}function Ud({size:s=512,color:t="#f3ead9",seed:e=7,fibres:n=1,mottle:i=.07,grain:r=.045,tooth:a=.07,inclusions:o=1,direction:l=.35}={}){let c=ii(e),h=ss(s,s),u=h.getContext("2d");u.fillStyle=t,u.fillRect(0,0,s,s);let f=rs(s,6,c),d=rs(s,24,c),p=rs(s,Math.max(8,Math.round(s/5)),c),x=u.getImageData(0,0,s,s),g=x.data;for(let w=0,S=0;w<f.length;w++,S+=4){let v=1+i*((f[w]-.5)*1.4+(d[w]-.5)*.6)+a*(p[w]-.5)*2+r*(c()-.5)*2;g[S]*=v,g[S+1]*=v,g[S+2]*=v*.995}u.putImageData(x,0,0);let m=Math.round(s*s/260*n),_=mi(ki(t,"#ffffff",.7),.24),y=mi(ni(t,-.45),.14);u.lineCap="round";for(let w=0;w<m;w++){let S=c()*s,v=c()*s,b=c()<l?.15*(c()-.5):c()*Math.PI,C=3+c()*c()*30,R=(c()-.5)*C*.5,N=Math.cos(b)*C,F=Math.sin(b)*C;u.strokeStyle=c()<.72?_:y,u.lineWidth=.6+c()*1;for(let k of[-s,0,s])for(let L of[-s,0,s])S+k+C<0||S+k-C>s||v+L+C<0||v+L-C>s||(u.beginPath(),u.moveTo(S+k,v+L),u.quadraticCurveTo(S+k+N*.5-F/C*R,v+L+F*.5+N/C*R,S+k+N,v+L+F),u.stroke())}let M=Math.round(s*s/9e3*o);for(let w=0;w<M;w++)u.fillStyle=c()<.6?mi(ni(t,-.6),.25+c()*.3):mi("#ffffff",.35),u.beginPath(),u.ellipse(c()*s,c()*s,.4+c()*.9,.3+c()*.6,c()*3,0,Math.PI*2),u.fill();return h}function Fd(s,t=2){let e=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,e,n).data,r=new Float32Array(e*n);for(let u=0,f=0;u<r.length;u++,f+=4)r[u]=(i[f]*.299+i[f+1]*.587+i[f+2]*.114)/255;let a=ss(e,n),o=a.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=(u,f)=>r[(f+n)%n*e+(u+e)%e];for(let u=0;u<n;u++)for(let f=0;f<e;f++){let d=h(f+1,u-1)+2*h(f+1,u)+h(f+1,u+1)-(h(f-1,u-1)+2*h(f-1,u)+h(f-1,u+1)),p=h(f-1,u+1)+2*h(f,u+1)+h(f+1,u+1)-(h(f-1,u-1)+2*h(f,u-1)+h(f+1,u-1)),x=-d*t,g=p*t,m=1,_=Math.hypot(x,g,m);x/=_,g/=_,m/=_;let y=(u*e+f)*4;c[y]=(x*.5+.5)*255,c[y+1]=(g*.5+.5)*255,c[y+2]=(m*.5+.5)*255,c[y+3]=255}return o.putImageData(l,0,0),a}function Xo(s){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let[r,a]of s)r<t&&(t=r),r>n&&(n=r),a<e&&(e=a),a>i&&(i=a);return{x0:t,y0:e,x1:n,y1:i,w:n-t,h:i-e}}var Vs={fromDrawing:(...s)=>Ai(...s),rect(s,t){return[[-s/2,0],[s/2,0],[s/2,t],[-s/2,t]]},mound(s,{w:t=3,h:e=1.2,lobes:n=7,depth:i=.18,n:r=120}={}){let a=s()*Math.PI,o=Math.max(1,n)/2,l=[];for(let c=0;c<=r;c++){let h=c/r*Math.PI,u=1-i*(1-Math.pow(Math.abs(Math.sin(h*o*2+a)),.6))+(s()-.5)*.01;l.push([Math.cos(h)*(t/2)*u,Math.max(0,Math.sin(h))*e*u])}return l[0][1]=0,l[r][1]=0,l},radial(s,{cx:t=0,cy:e=0,rx:n=1,ry:i=1,lobes:r=7,depth:a=.14,spiky:o=!1,wobble:l=.05,n:c=180,stalk:h=null}={}){let u=s()*Math.PI*2,f=Nd(s,16),d=M=>{let w=Math.abs(Math.sin((r*M+u)/2));return(o?1-a+a*2*Math.pow(1-w,6)-a*.6:1-a+a*Math.pow(w,.55))*(1+l*f(M/(Math.PI*2)*16))};if(!h){let M=[];for(let w=0;w<c;w++){let S=w/c*Math.PI*2;M.push([t+Math.cos(S)*n*d(S),e+Math.sin(S)*i*d(S)])}return M}let p=h.w/2,x=Math.asin(Math.min(.95,p/n)),g=-Math.PI/2+x,m=Math.PI*1.5-x,_=[];for(let M=0;M<=c;M++){let w=g+(m-g)*M/c;_.push([t+Math.cos(w)*n*d(w),e+Math.sin(w)*i*d(w)])}let y=Math.min(_[0][1],_[_.length-1][1]);return _.push([t-p,Math.min(y,e-i*.6)],[t-p*1.25,h.base],[t+p*1.25,h.base],[t+p,Math.min(y,e-i*.6)]),_},hill(s,{w:t=12,h:e=3,bumps:n=3,n:i=140}={}){let r=Array.from({length:3},()=>s()*6.28),a=[n,n*2.3,n*5.1],o=[.55,.22,.06],l=[];for(let c=0;c<=i;c++){let h=c/i,u=-t/2+h*t,f=e*.72;for(let p=0;p<3;p++)f+=e*.28*o[p]*Math.sin(h*Math.PI*a[p]+r[p])/.55;let d=Math.sin(Math.PI/2*Math.min(1,Math.min(h,1-h)*6))**.5;l.push([u,Math.max(e*.12,f*(.55+.45*d))])}return[[-t/2,0],...l,[t/2,0]]},waves(s,{w:t=8,h:e=.6,crests:n=6,n:i=120}={}){let r=[];for(let a=0;a<=i;a++){let o=a/i,l=o*n%1;r.push([-t/2+o*t,e*(.45+.55*Math.pow(Math.sin(l*Math.PI),.7))*(.9+.1*Math.sin(o*9+s()))])}return[[-t/2,0],...r,[t/2,0]]},ngon(s=8,t=1,{phase:e=Math.PI/s}={}){let n=[];for(let i=0;i<s;i++){let r=i/s*Math.PI*2+e;n.push([Math.cos(r)*t,Math.sin(r)*t])}return n},roundedRect(s,t,e=.2,n=6){let i=Math.max(0,Math.min(e,s*.49,t*.49));if(i<1e-6)return[[-s/2,0],[s/2,0],[s/2,t],[-s/2,t]];let r=s/2,a=[],o=[[r-i,i,-Math.PI/2,0],[r-i,t-i,0,Math.PI/2],[-r+i,t-i,Math.PI/2,Math.PI],[-r+i,i,Math.PI,Math.PI*1.5]];for(let[l,c,h,u]of o)for(let f=0;f<=n;f++){let d=h+(u-h)*(f/n);a.push([l+Math.cos(d)*i,c+Math.sin(d)*i])}return a},cloud(s,t={}){let e=typeof s=="function"?s:ii(typeof s=="number"?s:1),{w:n=6,h:i=2.6,puffs:r=5,n:a=120}=s&&typeof s=="object"?s:t,o=n/2,l=[];for(let h=0;h<r;h++){let u=r===1?.5:h/(r-1),f=(u-.5)*n*.72+(e()-.5)*n*.04,d=Math.sin(Math.PI*(.12+.76*u)),p=i*(.36+.34*d)*(.94+.12*e()),x=Math.max(p*.32,i*(.28+.34*d)-p*.32);l.push([f,x,p])}let c=[];for(let h=0;h<=a;h++){let u=-o+n*h/a,f=0;for(let[d,p,x]of l){let g=u-d;Math.abs(g)<x&&(f=Math.max(f,p+Math.sqrt(x*x-g*g)))}(h===0||h===a)&&(f=0),c.push([u,Math.max(0,f)])}return[[-o,0],...c.filter((h,u)=>u>0&&u<c.length-1),[o,0]]}};function _0(s){let t=[];if(!Array.isArray(s)||s.length<3)return{ok:!1,area:0,selfIntersections:0,issues:["outline needs at least 3 points"]};let e=s.length,n=0,i=0;for(let c=0;c<e;c++){let h=s[c],u=s[(c+1)%e];if(!Number.isFinite(h[0])||!Number.isFinite(h[1]))return t.push(`non-finite point at ${c}`),{ok:!1,area:0,selfIntersections:0,issues:t};n+=h[0]*u[1]-u[0]*h[1],Math.hypot(u[0]-h[0],u[1]-h[1])<1e-7&&i++}let r=Math.abs(n)*.5;r<1e-6&&t.push("zero or near-zero area"),i>0&&t.push(`${i} duplicate adjacent point(s)`);let a=(c,h,u)=>(h[0]-c[0])*(u[1]-c[1])-(h[1]-c[1])*(u[0]-c[0]),o=(c,h,u,f)=>{if(Math.max(c[0],h[0])<Math.min(u[0],f[0])||Math.max(u[0],f[0])<Math.min(c[0],h[0])||Math.max(c[1],h[1])<Math.min(u[1],f[1])||Math.max(u[1],f[1])<Math.min(c[1],h[1]))return!1;let d=a(c,h,u),p=a(c,h,f),x=a(u,f,c),g=a(u,f,h);return(d>1e-9&&p<-1e-9||d<-1e-9&&p>1e-9)&&(x>1e-9&&g<-1e-9||x<-1e-9&&g>1e-9)},l=0;for(let c=0;c<e;c++){let h=s[c],u=s[(c+1)%e];for(let f=c+2;f<e;f++)c===0&&f===e-1||o(h,u,s[f],s[(f+1)%e])&&l++}return l>0&&t.push(`${l} self-intersecting edge pair(s)`),{ok:t.length===0,area:r,selfIntersections:l,issues:t}}function cv(s,t,{amp:e=null,step:n=null,period:i=24,tear:r=0,keepBase:a=!0}={}){let o=Xo(s),l=Math.max(1e-6,Math.min(o.w,o.h)),c=d=>a&&Math.abs(d-o.y0)<1e-6*(1+l);e===null&&(e=.008*l),n===null&&(n=Math.max(.015*l,Math.max(o.w,o.h)/1500));let h=[],u=Nd(t,97),f=t()*50;for(let d=0;d<s.length;d++){let[p,x]=s[d],[g,m]=s[(d+1)%s.length],_=Math.hypot(g-p,m-x),y=Math.max(1,Math.ceil(_/n)),M=(m-x)/(_||1),w=-(g-p)/(_||1),S=c(x)&&c(m);for(let v=0;v<y;v++){let b=v/y,C=S?0:e*u(f/n/i*8)+(r?r*(t()-.5):0);h.push([p+(g-p)*b+M*C,x+(m-x)*b+w*C]),f+=_/y}}return h}function ua(s,t){s.beginPath(),s.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)s.lineTo(t[e][0],t[e][1]);s.closePath()}var Pd=null;function v0(s=256,t=17){if(Pd)return Pd;let e=ii(t),n=ss(s,s),i=n.getContext("2d"),r=rs(s,Math.round(s/5),e),a=rs(s,Math.round(s/18),e),o=i.createImageData(s,s),l=o.data;for(let c=0,h=0;c<r.length;c++,h+=4){let u=128+((r[c]-.5)*.7+(a[c]-.5)*.5+(e()-.5)*.25)*150;l[h]=l[h+1]=l[h+2]=u,l[h+3]=255}i.putImageData(o,0,0),i.lineCap="round";for(let c=0;c<s*s/300;c++){let h=e()*s,u=e()*s,f=e()*Math.PI,d=3+e()*12;i.strokeStyle=e()<.6?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.25)",i.lineWidth=.8+e()*.8,i.beginPath(),i.moveTo(h,u),i.lineTo(h+Math.cos(f)*d,u+Math.sin(f)*d),i.stroke()}return Pd=n}var p0=[];function Vo(s,t,e){let n=p0[s];n?(n.width!==t||n.height!==e)&&(n.width=t,n.height=e):n=p0[s]=ss(t,e);let i=n.getContext("2d",{willReadFrequently:!0});return i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.shadowColor="rgba(0,0,0,0)",i.shadowBlur=0,i.shadowOffsetX=0,i.shadowOffsetY=0,i.clearRect(0,0,t,e),n}var Id=null;function y0(){if(Id)return Id;let s=256,t=ii(91),e=rs(s,9,t),n=rs(s,24,t),i=ss(s,s),r=i.getContext("2d"),a=r.createImageData(s,s),o=a.data;for(let l=0,c=0;l<e.length;l++,c+=4){let h=e[l]*.6+n[l]*.4-.5,u=Math.min(1,Math.abs(h)*2.4);o[c]=o[c+1]=o[c+2]=h>0?30:255,o[c+3]=Math.round(u*40)}r.putImageData(a,0,0),r.lineCap="round";for(let l=0;l<520;l++){let c=t()*s,h=t()*s,u=t()*Math.PI,f=3+t()*10;r.strokeStyle=t()<.55?"rgba(255,250,238,0.2)":"rgba(40,22,6,0.14)",r.lineWidth=.7+t()*.8,r.beginPath(),r.moveTo(c,h),r.lineTo(c+Math.cos(u)*f,h+Math.sin(u)*f),r.stroke()}return Id=i}function m0(s,t,e,n,i,r){let a=Math.hypot(i.light[0],i.light[1])||1,o=i.light[0]/a,l=-i.light[1]/a,c=i.depth;if(i.felt>0){let u=t.getContext("2d"),f=u.createPattern(y0(),"repeat");f.setTransform&&f.setTransform(new DOMMatrix().translateSelf(Math.floor(r()*256),Math.floor(r()*256))),u.save(),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-atop",u.globalAlpha=Math.min(1,i.felt),u.fillStyle=f,u.fillRect(0,0,e,n),u.restore()}let h=(u,f,d)=>{let p=Vo(1,e,n),x=p.getContext("2d");return x.drawImage(t,0,0),x.globalCompositeOperation="destination-out",x.drawImage(t,u,f),x.globalCompositeOperation="source-in",x.fillStyle=d,x.fillRect(0,0,e,n),p};if(s.save(),s.setTransform(1,0,0,1,0,0),i.shadow>0&&(s.shadowColor=i.shadowColor,s.shadowBlur=c*1.6*i.shadow,s.shadowOffsetX=-o*c*1.1*i.shadow,s.shadowOffsetY=-l*c*1.1*i.shadow),s.globalAlpha=i.alpha,s.drawImage(t,0,0),s.shadowColor="rgba(0,0,0,0)",s.shadowBlur=0,s.shadowOffsetX=0,s.shadowOffsetY=0,i.shade>0){let u=c*1.8*i.shade;s.globalAlpha=i.alpha*.16,s.drawImage(h(o*u,l*u,i.shadeColor),0,0),s.globalAlpha=i.alpha*.2,s.drawImage(h(o*u*.45,l*u*.45,i.shadeColor),0,0)}if(i.rim>0){let u=c*1.15*i.rim,f=Vo(1,e,n),d=f.getContext("2d");d.drawImage(t,0,0),d.globalCompositeOperation="destination-in";for(let g=0;g<4;g++)d.drawImage(t,Math.cos(g*Math.PI/2+Math.PI/4)*u,Math.sin(g*Math.PI/2+Math.PI/4)*u);let p=Vo(2,e,n),x=p.getContext("2d");x.drawImage(t,0,0),x.globalCompositeOperation="destination-out",x.drawImage(f,0,0),x.globalCompositeOperation="source-in",x.fillStyle=i.rimColor,x.fillRect(0,0,e,n),s.globalAlpha=i.alpha*.85,s.drawImage(p,0,0)}if(i.lip>0){let u=c*.9*i.lip;s.globalAlpha=i.alpha*.5,s.drawImage(h(-o*u,-l*u,i.lipColor),0,0)}s.restore()}function hv(s){let t=new Path2D;return s.forEach(([e,n],i)=>i?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}var Dh=null,g0=new Map;function uv(s){let t=g0.get(s);if(t)return t;t=new Uint8Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++)t[e<<8|n]=Math.round(255*(s*M0(n/255,e/255)+(1-s)*(n/255)));return g0.set(s,t),t}function M0(s,t){if(t<=.5)return s-(1-2*t)*s*(1-s);let e=s<=.25?((16*s-12)*s+4)*s:Math.sqrt(s);return s+(2*t-1)*(e-s)}function fv(s,t,e,n){let i=v0(),r=i.width;if(!Dh){let d=i.getContext("2d").getImageData(0,0,r,r).data;Dh=new Uint8Array(r*r);for(let p=0;p<r*r;p++)Dh[p]=d[p*4]}let a=Dh,o=uv(n),l=Math.round(n*255),c=(r&r-1)===0,h=r-1,u=s.getImageData(0,0,t,e),f=u.data;for(let d=0,p=0;d<e;d++){let x=(c?d&h:d%r)*r;for(let g=0;g<t;g++,p+=4){let m=f[p+3],_=a[x+(c?g&h:g%r)];if(m===255){let S=_<<8;f[p]=o[S|f[p]],f[p+1]=o[S|f[p+1]],f[p+2]=o[S|f[p+2]];continue}if(m===0){f[p]=f[p+1]=f[p+2]=_,f[p+3]=l;continue}let y=m/255,M=n+y*(1-n),w=_/255;for(let S=0;S<3;S++){let v=f[p+S]/255,b=(1-y)*w+y*M0(v,w);f[p+S]=Math.round(255*(n*b+y*v*(1-n))/M)}f[p+3]=Math.round(255*M)}}s.putImageData(u,0,0)}var Dd=null;function Od(s){Dd=s}var S0="Georgia, 'Times New Roman', 'Geeza Pro', 'SF Arabic', 'Amiri', 'Cairo', serif";function b0(s){return/(?=\p{Letter})[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u{1ee00}-\u{1eeff}]/u.test(String(s??""))}function x0(s){let t=String(s).match(/[\p{Letter}\u200e\u200f]/u)?.[0];return t==="\u200F"||b0(t)?"rtl":"ltr"}function Lh(s,{pxPerUnit:t=64,scale:e=1,sheet:n=null,seed:i=1,paint:r=null,maxPx:a=2048,bleed:o=null,tooth:l=.45,effects:c=1,holes:h=null}={}){let u=performance.now(),f=Xo(s),d=Math.min(t*e,a*e/Math.max(f.w,f.h)),p=Math.max(2,Math.ceil(f.w*d)),x=Math.max(2,Math.ceil(f.h*d)),g=ss(p,x),m=g.getContext("2d",{willReadFrequently:!0}),_=ii(i);m.setTransform(d,0,0,-d,-f.x0*d,f.y1*d);let y=e/d,M=Math.min(f.w,f.h),w=(I=1)=>Math.max(1.2*e,Math.min(16*e,.1*d*I)),S={g:m,r:_,box:f,px:y,ppu:d,pts:s,U:M,clip(){m.save(),ua(m,s),m.clip()},unclip(){m.restore()},fill(I){m.fillStyle=I,m.fillRect(f.x0-1,f.y0-1,f.w+2,f.h+2)},gradient(I,U,D=0){let Q=(f.x0+f.x1)/2,W=(f.y0+f.y1)/2,G=Math.max(f.w,f.h)/2,j=m.createLinearGradient(Q-Math.sin(D)*G,W-Math.cos(D)*G,Q+Math.sin(D)*G,W+Math.cos(D)*G);j.addColorStop(0,I),j.addColorStop(1,U),m.fillStyle=j,m.fillRect(f.x0-1,f.y0-1,f.w+2,f.h+2)},innerShade(I,{dx:U=.02,dy:D=-.03,blurPx:Q=10,alpha:W=.5}={}){m.save(),m.shadowColor=mi(I,W),m.shadowBlur=Q*e,m.shadowOffsetX=-U*M*d,m.shadowOffsetY=D*M*d,m.beginPath(),m.rect(f.x0-f.w,f.y0-f.h,f.w*3,f.h*3);for(let G=s.length-1;G>=0;G--)(G===s.length-1?m.moveTo:m.lineTo).call(m,s[G][0],s[G][1]);m.closePath(),m.fillStyle="#000",m.fill("evenodd"),m.restore()},marks(I,{color:U="#000",alpha:D=.5,size:Q=.06,units:W=!1,density:G=1,angle:j=0,region:X=f,width:nt=1.2,light:V="rgba(255,248,232,0.55)",lit:lt=.7,dark:gt=null}={}){let ut=Math.max(W?Q:Q*M,2*y),pt=new Path2D,Lt=new Path2D,Gt=new Path2D,zt=new Path2D,Kt=new Path2D,jt=(ct,At,ft,ie,$t=0,se=Math.PI*2,B=!1)=>{ct.moveTo(At+Math.cos($t)*ie,ft+Math.sin($t)*ie),ct.arc(At,ft,ie,$t,se,B)},{x0:rt,y0:bt,x1:_t,y1:Pt}=X;if(["hatch","tick","wave","scallop","brick","scale","panel","rivet","stripe","window"].includes(I)){let ct=ut*1.6/G,At=0;for(let ft=bt+ct*.5;ft<Pt+ct;ft+=ct,At++){let ie=I==="panel"||I==="window"?0:At%2*ct*.5;if(I==="hatch")Lt.moveTo(rt-1,ft),Lt.lineTo(_t+1,ft+Math.tan(j)*(_t-rt+2));else if(I==="stripe")pt.rect(rt-1,ft,_t-rt+2,ct*.38);else for(let $t=rt-ct+ie;$t<_t+ct;$t+=ct){let se=(_()-.5)*ct*.3,B=(_()-.5)*ct*.25;I==="tick"?(Lt.moveTo($t+se,ft+B),Lt.lineTo($t+se+ut*.15,ft+B+ut)):I==="wave"?jt(Lt,$t+se,ft,ut*.6,Math.PI*.15,Math.PI*.85):I==="scallop"?jt(Lt,$t,ft,ct*.52,Math.PI,0,!0):I==="scale"?(jt(pt,$t,ft,ct*.56,Math.PI,0,!0),jt(zt,$t,ft+ct*.08,ct*.42,Math.PI*.85,Math.PI*.15,!0)):I==="panel"?(Lt.rect($t,ft,ct*.96,ct*.9),zt.moveTo($t+nt*y*1.5,ft+ct*.9-nt*y*1.5),zt.lineTo($t+nt*y*1.5,ft+nt*y*1.5),zt.lineTo($t+ct*.96,ft+nt*y*1.5)):I==="rivet"?(jt(pt,$t,ft,ut*.16),jt(Gt,$t-ut*.05,ft+ut*.05,ut*.065)):I==="window"?(_()<lt?pt:Kt).rect($t+ct*.25,ft+ct*.15,ct*.5,ct*.62):Lt.rect($t,ft,ct*.92,ct*.42)}}}else{let ct=Math.round((_t-rt)*(Pt-bt)/(ut*ut)*.55*G);for(let At=0;At<ct;At++){let ft=rt+_()*(_t-rt),ie=bt+_()*(Pt-bt),$t=j+(_()-.5)*1.6,se=ut*(.6+_()*.7);I==="leaf"?(pt.moveTo(ft+Math.cos($t)*se*.5,ie+Math.sin($t)*se*.5),pt.ellipse(ft,ie,se*.5,se*.2,$t,0,Math.PI*2)):I==="dab"?(pt.moveTo(ft+Math.cos($t)*se*.35,ie+Math.sin($t)*se*.35),pt.ellipse(ft,ie,se*.35,se*.28,$t,0,Math.PI*2)):jt(pt,ft,ie,se*.12)}}m.save(),m.globalAlpha=D,m.lineCap="round",m.lineWidth=nt*y,m.fillStyle=U,m.fill(pt),m.strokeStyle=U,m.stroke(Lt),I==="window"&&(m.fillStyle=gt||ni(U,-.6),m.fill(Kt)),m.fillStyle=V,m.fill(Gt),m.strokeStyle=V,m.lineWidth=nt*(I==="scale"?1.5:1)*y,m.stroke(zt),m.restore()},draw(I){m.save(),I(m,S),m.restore()},text(I,U,D,{size:Q=.18*M,font:W=S0,weight:G=600,italic:j=!1,color:X="#3a291c",align:nt="center",baseline:V="middle",dir:lt="auto",maxWidth:gt=null,layer:ut=!1,...pt}={}){let Lt=String(I??"");if(!Lt||!(Q>0))return;let Gt=zt=>{zt.save(),zt.translate(U,D),zt.scale(1/d,-1/d),zt.font=(j?"italic ":"")+(G?G+" ":"")+Q*d+"px "+W,zt.fillStyle=X,zt.textAlign=nt,zt.textBaseline=V,zt.direction=lt==="auto"?x0(Lt):lt,gt==null?zt.fillText(Lt,0,0):zt.fillText(Lt,0,0,gt*d),zt.restore()};ut?S.layer(Gt,X,{depth:.35,lip:.35,shade:.4,...pt}):Gt(m)},layer(I,U="#000",{shadow:D=1,lip:Q=1,shade:W=1,rim:G=0,felt:j=0,depth:X=1,alpha:nt=1,light:V=[-.55,.83],shadowColor:lt=null,lipColor:gt=null,shadeColor:ut=null,rimColor:pt=null}={}){let Lt=Vo(0,p,x),Gt=Lt.getContext("2d",{willReadFrequently:!0});if(Gt.setTransform(d,0,0,-d,-f.x0*d,f.y1*d),Gt.fillStyle=U,Gt.strokeStyle=U,Gt.lineCap="round",Gt.lineJoin="round",typeof I=="function"?I(Gt,S):Gt.fill(I instanceof Path2D?I:hv(I)),!c){m.save(),m.setTransform(1,0,0,1,0,0),m.globalAlpha=nt,m.drawImage(Lt,0,0),m.restore();return}m0(m,Lt,p,x,{shadow:D,lip:Q,shade:W,rim:G,felt:j,depth:w(X),alpha:nt,light:V,shadowColor:lt||"rgba(58,30,10,0.42)",lipColor:gt||"#fff3d8",shadeColor:ut||"#2e1608",rimColor:pt||"#f5e4c0"},_)},parts(I,U={}){let D=Vo(0,p,x),Q=D.getContext("2d",{willReadFrequently:!0});Q.setTransform(d,0,0,-d,-f.x0*d,f.y1*d),Q.lineCap="round",Q.lineJoin="round";let W="layer",G={shadow:1,lip:1,shade:1,rim:0,felt:0,alpha:1,light:[-.55,.83],shadowColor:"rgba(58,30,10,0.42)",lipColor:"#fff3d8",shadeColor:"#2e1608",rimColor:"#f5e4c0",...U};G.depth=w(U.depth??1);let j=nt=>{nt==="layer"&&c?m0(m,D,p,x,G,_):(m.save(),m.setTransform(1,0,0,1,0,0),m.drawImage(D,0,0),m.restore()),Q.save(),Q.setTransform(1,0,0,1,0,0),Q.clearRect(0,0,p,x),Q.restore()},X=new Proxy(Q,{get(nt,V){if(V==="fill"||V==="fillRect")return(...gt)=>{nt[V](...gt),j(W)};if(V==="fillText"||V==="strokeText")return(gt,ut,pt,...Lt)=>{let Gt=nt.getTransform();nt.save();try{Gt.a*Gt.d-Gt.b*Gt.c<0&&(nt.translate(ut,pt),nt.scale(1,-1),ut=pt=0),nt.direction==="inherit"&&(nt.direction=x0(gt)),nt[V](gt,ut,pt,...Lt)}finally{nt.restore()}j("print")};if(V==="stroke"||V==="strokeRect"||V==="drawImage")return(...gt)=>{nt[V](...gt),j("print")};let lt=nt[V];return typeof lt=="function"?lt.bind(nt):lt},set(nt,V,lt){return nt[V]=lt,!0}});I(X,(nt,V)=>(W=V==="print"?"print":"layer",nt))},felt(I=.6){m.save(),m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="source-atop",m.globalAlpha=Math.min(1,I);let U=m.createPattern(y0(),"repeat");U.setTransform&&U.setTransform(new DOMMatrix().translateSelf(Math.floor(_()*256),Math.floor(_()*256))),m.fillStyle=U,m.fillRect(0,0,p,x),m.restore()},glow(I){if(!S.glowCanvas){S.glowCanvas=ss(p,x);let D=S.glowCanvas.getContext("2d");D.fillStyle="#000",D.fillRect(0,0,p,x)}let U=S.glowCanvas.getContext("2d");U.save(),U.setTransform(d,0,0,-d,-f.x0*d,f.y1*d),U.fillStyle=U.strokeStyle="#fff",I(U,S),U.restore()},rim({width:I=.016*f.h,color:U="auto",dark:D="auto",darkWidth:Q=null,light:W=[-.55,.83],wobble:G=.25,alpha:j=1,skip:X=null}={}){if(U==="auto"||D==="auto"){let Gt=ss(4,4),zt=Gt.getContext("2d",{willReadFrequently:!0});zt.drawImage(g,0,0,4,4);let Kt=zt.getImageData(0,0,4,4).data,jt=0,rt=0,bt=0,_t=0;for(let ct=0;ct<Kt.length;ct+=4){let At=Kt[ct+3]/255;jt+=Kt[ct]*At,rt+=Kt[ct+1]*At,bt+=Kt[ct+2]*At,_t+=At}let Pt=Wo(_t>0?[jt/_t,rt/_t,bt/_t]:[200,190,170]);U==="auto"&&(U=ki(Pt,"#fff3d6",.78)),D==="auto"&&(D=ki(ni(Pt,-.55),"#4a2812",.5))}let nt=Math.hypot(W[0],W[1])||1,V=W[0]/nt,lt=W[1]/nt,gt=Nd(_,61);m.save(),m.globalAlpha=j,m.fillStyle=U;let ut=new Path2D,pt=0,Lt=[[s,1,X],...(h||[]).map(Gt=>[Gt,-1,null])];for(let[Gt,zt,Kt]of Lt){let jt=0;for(let bt=0;bt<Gt.length;bt++){let[_t,Pt]=Gt[bt],[ct,At]=Gt[(bt+1)%Gt.length];jt+=_t*At-ct*Pt}let rt=(jt>=0?1:-1)*zt;for(let bt=0;bt<Gt.length;bt++){let[_t,Pt]=Gt[bt],[ct,At]=Gt[(bt+1)%Gt.length],ft=Math.hypot(ct-_t,At-Pt);if(ft<1e-9)continue;if(Kt&&Kt(_t,Pt,ct,At)){pt+=ft;continue}let ie=rt*(At-Pt)/ft,$t=-rt*(ct-_t)/ft,se=Math.max(0,ie*V+$t*lt),B=Math.max(1,Math.ceil(ft/(I*.45)));for(let Ze=0;Ze<B;Ze++){let pe=Ze/B,Le=I*(.08+1.3*se)*(1+G*gt(pt/I*.35));if(Le>y*.6){let Nt=_t+(ct-_t)*pe,qe=Pt+(At-Pt)*pe;ut.moveTo(Nt+Le,qe),ut.arc(Nt,qe,Le,0,Math.PI*2)}pt+=ft/B}}}m.fill(ut),m.strokeStyle=D,m.globalAlpha=j*.9,m.lineJoin="round",m.lineWidth=2*(Q??Math.max(I*.42,1.3*y));for(let[Gt,,zt]of Lt){if(zt){m.beginPath();let Kt=!1;for(let jt=0;jt<Gt.length;jt++){let[rt,bt]=Gt[jt],[_t,Pt]=Gt[(jt+1)%Gt.length];if(zt(rt,bt,_t,Pt)){Kt=!1;continue}Kt||(m.moveTo(rt,bt),Kt=!0),m.lineTo(_t,Pt)}m.lineCap="round"}else ua(m,Gt);m.stroke()}m.restore()},outline(I,{widthPx:U=1.4,misregPx:D=[.8,-.6],alpha:Q=.35}={}){m.save(),m.translate(D[0]*y,-D[1]*y),ua(m,s),m.strokeStyle=mi(I,Q),m.lineWidth=U*2*y,m.lineJoin="round",m.stroke(),m.restore()},paper(I=n,U=1){if(!I)return;m.save(),m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="multiply",m.globalAlpha=U;let D=m.createPattern(I,"repeat");e!==1&&D.setTransform&&D.setTransform(new DOMMatrix().scale(e)),m.fillStyle=D,m.fillRect(0,0,p,x),m.restore()}};if(S.clip(),r?r(S):S.fill("#efe6d2"),S.unclip(),S.paper(n,1),l>0&&fv(m,p,x,Math.min(1,l)),m.save(),m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="destination-in",m.setTransform(d,0,0,-d,-f.x0*d,f.y1*d),ua(m,s),m.fillStyle="#000",m.fill(),h&&h.length){m.globalCompositeOperation="destination-out";for(let I of h)ua(m,I),m.fill()}m.restore();let v=ss(8,8),b=v.getContext("2d",{willReadFrequently:!0});b.drawImage(g,0,0,8,8);let C=b.getImageData(0,0,8,8).data,R=0,N=0,F=0,k=0;for(let I=0;I<C.length;I+=4){let U=C[I+3]/255;R+=C[I]*U,N+=C[I+1]*U,F+=C[I+2]*U,k+=U}let L=k>0?Wo([R/k,N/k,F/k]):"#cbb89a";return o&&(m.save(),m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="destination-over",m.fillStyle=o,m.fillRect(0,0,p,x),m.restore()),Dd&&Dd(performance.now()-u,p,x),{canvas:g,box:f,pxPerUnit:d,mean:L,glow:S.glowCanvas||null}}function Ld(s,t,e,n,i,r=.3){let a=Math.cos(i),o=Math.sin(i),l=n*r,c=t+a*n,h=e+o*n;s.beginPath(),s.moveTo(t,e),s.bezierCurveTo(t+a*n*.22-o*l,e+o*n*.22+a*l,t+a*n*.68-o*l*.9,e+o*n*.68+a*l*.9,c,h),s.bezierCurveTo(t+a*n*.68+o*l*.9,e+o*n*.68-a*l*.9,t+a*n*.22+o*l,e+o*n*.22-a*l,t,e),s.fill()}function dv(s,t,e,n,i,r,a,o,l,c=16){let h=[],u=[];for(let f=0;f<=c;f++){let d=f/c,p=1-d,x=p*p*t+2*p*d*n+d*d*r,g=p*p*e+2*p*d*i+d*d*a,m=2*p*(n-t)+2*d*(r-n),_=2*p*(i-e)+2*d*(a-i),y=Math.hypot(m,_)||1,M=(o+(l-o)*d)/2;h.push([x-_/y*M,g+m/y*M]),u.push([x+_/y*M,g-m/y*M])}s.beginPath(),h.forEach(([f,d],p)=>p?s.lineTo(f,d):s.moveTo(f,d));for(let f=u.length-1;f>=0;f--)s.lineTo(u[f][0],u[f][1]);s.closePath(),s.fill(),s.beginPath(),s.arc(r,a,Math.max(l/2,1e-4),0,Math.PI*2),s.fill()}function pv(s,t,e,n,i,r,a){let o=1-a;return[o*o*s+2*o*a*e+a*a*i,o*o*t+2*o*a*n+a*a*r]}function w0(s,t){let e=1/0,n=-1/0;for(let i=0;i<s.length;i++){let[r,a]=s[i],[o,l]=s[(i+1)%s.length];if(a!==l&&(a-t)*(l-t)<=0){let c=r+(o-r)*(t-a)/(l-a);e=Math.min(e,c),n=Math.max(n,c)}}return e<=n?[e,n]:null}function mv(s){let[t,e,n]=Gs(s),i=Math.max(t,e,n),r=Math.min(t,e,n),a=0;if(i!==r){let o=i-r;a=i===t?(e-n)/o%6:i===e?(n-t)/o+2:(t-e)/o+4,a=(a*60+360)%360}return i-r<20?["#c8452d","#5f7a4a"]:a<50||a>=330?["#a82c1c","#5e6a32"]:a<75?["#c8452d","#4f6e45"]:a<170?["#d4482c","#5a6a2c"]:a<260?["#f2e3c0","#e0973a"]:["#f2e3c0","#e0b04a"]}function gv(s,t,e=140){let n=[],i=[];for(let o=0;o<=e;o++){let l=t.y0+t.h*(.02+.96*o/e),c=w0(s,l);n.push(l),i.push(c?(c[1]-c[0])/2:0)}let r=[],a=Math.max(2,Math.round(e*.05));for(let o=1;o<e;o++){let l=i[o]>t.w*.12;for(let c=-a;c<=a&&l;c++)c&&o+c>=0&&o+c<=e&&i[o+c]>i[o]+1e-9&&(l=!1);l&&(!r.length||n[o]-r[r.length-1][1]>t.h*.08)&&r.push([i[o],n[o]])}return r}var xv={sprig(s,t,e,n,i,r,a){s.save(),s.translate(t,e),s.rotate(i),s.strokeStyle=s.fillStyle=r,s.lineCap="round",s.lineWidth=n*.07,s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(n*.12,n*.5,0,n),s.stroke();for(let o=1;o<=4;o++)for(let l of[-1,1]){let c=o/5,h=n*.06*Math.sin(c*Math.PI),u=n*c;Ld(s,h,u,n*.26*(1-c*.35),Math.PI/2-l*.95,.3)}Ld(s,0,n*.96,n*.2,Math.PI/2,.3),s.restore()},berries(s,t,e,n,i,r){for(let a=0;a<3+Math.floor(r()*3);a++){let o=r()*Math.PI*2,l=n*1.3*Math.sqrt(r());s.beginPath(),s.arc(t+Math.cos(o)*l,e+Math.sin(o)*l,n,0,Math.PI*2),s.fill()}},flower(s,t,e,n,i,r){i&&(s.fillStyle=i);for(let a=0;a<5;a++){let o=a/5*Math.PI*2+.3;s.beginPath(),s.arc(t+Math.cos(o)*n*.55,e+Math.sin(o)*n*.55,n*.48,0,Math.PI*2),s.fill()}if(r){s.fillStyle=r,s.beginPath(),s.arc(t,e,n*.32,0,Math.PI*2),s.fill(),s.fillStyle=ki(r,"#2a1608",.5);for(let a=0;a<6;a++){let o=a/6*Math.PI*2;s.beginPath(),s.arc(t+Math.cos(o)*n*.2,e+Math.sin(o)*n*.2,n*.06,0,Math.PI*2),s.fill()}}}};function _v(s,t,{color:e,rows:n=5}={}){let{r:i}=s,r=(t.y1-t.y0)/n,a=Math.max(3,Math.round((t.x1-t.x0)/(r*1.3))),o=(t.x1-t.x0)/a,l=[e,ni(e,-.14),ni(e,.1)],c=o/2;for(let h=0;h<n;h++){let u=t.y0+h*r,f=h%2*o*.5;s.layer(d=>{for(let p=-1;p<=a;p++){let x=t.x0+p*o+f;d.fillStyle=l[Math.floor(i()*3)],d.beginPath(),d.moveTo(x,t.y1+r),d.lineTo(x,u+c*.8),d.arc(x+c,u+c*.8,c,Math.PI,Math.PI*2,!1),d.lineTo(x+o,t.y1+r),d.closePath(),d.fill()}},e,{rim:.85,lip:.5,shade:.5,depth:.83})}}function Ai(s,{w:t=2,h:e=2,res:n=80,simplify:i=.8,name:r=""}={}){let o=Math.ceil(t*n)+4,l=Math.ceil(e*n)+4,c=ss(o,l),h=c.getContext("2d",{willReadFrequently:!0});h.setTransform(n,0,0,-n,2+t/2*n,l-2),h.fillStyle="#000",s(h);let u=h.getImageData(0,0,o,l).data,f=(I,U)=>I>=0&&U>=0&&I<o&&U<l&&u[(U*o+I)*4+3]>127,d=new Int32Array(o*l),p=0,x=0,g=0,m=0,_=-1,y=-1;for(let I=0;I<l;I++)for(let U=0;U<o;U++){if(!f(U,I)||d[I*o+U])continue;m++;let D=0,Q=I*o+U,W=[Q];for(d[Q]=m;W.length;){let G=W.pop(),j=G%o,X=(G-j)/o;D++;for(let[nt,V]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let lt=j+nt,gt=X+V,ut=gt*o+lt;f(lt,gt)&&!d[ut]&&(d[ut]=m,W.push(ut),ut<Q&&(Q=ut))}}g+=D,D>x&&(x=D,p=m,_=Q%o,y=(Q-_)/o)}if(_<0)return[];{let I=0;for(let U=0;U<o;U++)I+=(f(U,0)?1:0)+(f(U,l-1)?1:0);for(let U=0;U<l;U++)I+=(f(0,U)?1:0)+(f(o-1,U)?1:0);I>(o+l)*.02&&console.warn(`papercraft fromDrawing${r?' "'+r+'"':""} (${t} x ${e}): the drawing runs off its box and is cut there: give it a bigger w / h`)}g-x>g*.01&&console.warn(`papercraft fromDrawing${r?' "'+r+'"':""} (${t} x ${e}): ${m} separate parts; ${Math.round((1-x/g)*100)} % of the filled area was dropped, the largest part kept (overlap the parts, or cut them as separate cards)`);let M=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],w=[[_,y]],S=_,v=y,b=7,C=o*l*4,R=(I,U)=>f(I,U)&&d[U*o+I]===p;do{let I=!1;for(let U=0;U<8;U++){let D=(b+6+U)%8,Q=S+M[D][0],W=v+M[D][1];if(R(Q,W)){S=Q,v=W,b=D,I=!0;break}}if(!I)break;w.push([S,v])}while((S!==_||v!==y)&&--C>0);let N=(I,U)=>{if(I.length<3)return I;let D=0,Q=0,[W,G]=I[0],[j,X]=I[I.length-1],nt=Math.hypot(j-W,X-G)||1;for(let V=1;V<I.length-1;V++){let lt=Math.abs((j-W)*(G-I[V][1])-(W-I[V][0])*(X-G))/nt;lt>D&&(D=lt,Q=V)}return D>U?[...N(I.slice(0,Q+1),U).slice(0,-1),...N(I.slice(Q),U)]:[I[0],I[I.length-1]]},F=0,k=-1;for(let I=0;I<w.length;I++){let U=(w[I][0]-_)**2+(w[I][1]-y)**2;U>k&&(k=U,F=I)}return[...N(w.slice(0,F+1),i).slice(0,-1),...N(w.slice(F),i)].slice(0,-1).map(([I,U])=>[(I+.5-2)/n-t/2,(l-2-(U+.5))/n]).map(([I,U])=>[I,Math.abs(U)<1.5/n?0:U])}function vv(s,{w:t=2,h:e=2,res:n=80,simplify:i=.8,finish:r=!0,layered:a=!0,layer:o={},name:l=""}={}){return[Ai(u=>s(u,(f,d)=>d==="print"?"rgba(0,0,0,0)":"#000"),{w:t,h:e,res:n,simplify:i,name:l}),u=>{a?u.parts((f,d)=>s(f,d),o):u.draw(f=>s(f,d=>d)),r&&(u.marks("dot",{color:"#2a1608",alpha:.12,size:.025,density:.4}),u.innerShade("#3a2010",{alpha:.3,blurPx:8}))}]}function yv(s,{step:t=.5}={}){let e=[];for(let i=0;i<s.length-1;i++){let r=s[Math.max(0,i-1)],a=s[i],o=s[i+1],l=s[Math.min(s.length-1,i+2)],c=Math.max(2,Math.ceil(Math.hypot(o[0]-a[0],o[1]-a[1])/t));for(let h=0;h<c;h++){let u=h/c,f=u*u,d=f*u;e.push([0,1].map(p=>.5*(2*a[p]+(o[p]-r[p])*u+(2*r[p]-5*a[p]+4*o[p]-l[p])*f+(3*a[p]-r[p]-3*o[p]+l[p])*d)))}}return e.push(s[s.length-1].slice()),{pts:e,dist:(i,r)=>{let a=1/0;for(let o=0;o<e.length-1;o++){let[l,c]=e[o],h=e[o+1][0]-l,u=e[o+1][1]-c,f=h*h+u*u||1e-9,d=Math.max(0,Math.min(1,((i-l)*h+(r-c)*u)/f));a=Math.min(a,Math.hypot(i-l-h*d,r-c-u*d))}return a}}}var Bd={ell(s,t,e,n,i,r=0){s.beginPath(),s.ellipse(t,e,n,i,r,0,Math.PI*2),s.fill()},rect(s,t,e,n,i,r=0){s.beginPath(),s.roundRect&&r>0?s.roundRect(t,e,n,i,r):s.rect(t,e,n,i),s.fill()},poly(s,t){s.beginPath(),t.forEach(([e,n],i)=>i?s.lineTo(e,n):s.moveTo(e,n)),s.closePath(),s.fill()}};function Mv(s,t,{print:e,x0:n,x1:i,z0:r,z1:a,heightAt:o=()=>0,rise:l=1,shift:c=0,strips:h=32,light:u=[-.6,.8],edge:f=.18,edgeColor:d="#5a3418",shadeColor:p="#2a1608",along:x="x"}={}){let g=e.width,m=e.height,_=Math.hypot(u[0],u[1])||1,y=v=>typeof o=="function"?o(v):o,M=v=>y(v)*l,w=v=>y(v)*c;if(s.save(),x==="z"){let v=m/h;for(let b=0;b<h;b++){let C=r+(a-r)*b/h,R=r+(a-r)*(b+1)/h,N=M(C),F=M(R),k=t(n,N,C+w(C)),L=t(i,N,C+w(C)),I=t(n,F,R+w(R));s.setTransform((L[0]-k[0])/g,(L[1]-k[1])/g,(I[0]-k[0])/v,(I[1]-k[1])/v,k[0],k[1]),s.drawImage(e,0,v*b,g,Math.min(v+.75,m-v*b),0,0,g,Math.min(v+.75,m-v*b));let U=(F-N)/Math.max(1e-6,R-C),D=(u[1]+.35*U)/(Math.hypot(U,1)*_),Q=Math.max(0,.3*(1-D));Q>.01&&(s.globalAlpha=Q,s.fillStyle=p,s.fillRect(0,0,g,v+.75),s.globalAlpha=1)}s.restore();return}let S=g/h;for(let v=0;v<h;v++){let b=n+(i-n)*v/h,C=n+(i-n)*(v+1)/h,R=M(b),N=M(C),F=t(b,R,r+w(b)),k=t(C,N,r+w(C)),L=t(b,R,a+w(b));s.setTransform((k[0]-F[0])/S,(k[1]-F[1])/S,(L[0]-F[0])/m,(L[1]-F[1])/m,F[0],F[1]),s.drawImage(e,S*v,0,Math.min(S+.75,g-S*v),m,0,0,Math.min(S+.75,g-S*v),m);let I=(N-R)/(C-b),U=(-I*u[0]+u[1])/(Math.hypot(I,1)*_),D=Math.max(0,.32*(1-U));D>.01&&(s.globalAlpha=D,s.fillStyle=p,s.fillRect(0,0,S+.75,m),s.globalAlpha=1)}if(s.setTransform(1,0,0,1,0,0),f>0){s.fillStyle=d,s.beginPath();for(let v=0;v<=h;v++){let b=n+(i-n)*v/h,[C,R]=t(b,M(b),a+w(b));(v?s.lineTo:s.moveTo).call(s,C,R)}for(let v=h;v>=0;v--){let b=n+(i-n)*v/h,[C,R]=t(b,M(b)-f*l,a+w(b));s.lineTo(C,R)}s.closePath(),s.fill()}s.restore()}function Sv(s,t,{print:e,o:n,u:i,v:r,strips:a=24,light3:o=[-.6,.9,.35],shadeColor:l="#2a1608",shade:c=.34}={}){let h=e.width,u=e.height,f=u/a,d=[i[1]*r[2]-i[2]*r[1],i[2]*r[0]-i[0]*r[2],i[0]*r[1]-i[1]*r[0]],p=Math.hypot(...d)||1,x=Math.hypot(...o)||1,g=(d[1]>=0?1:-1)*(d[0]*o[0]+d[1]*o[1]+d[2]*o[2])/(p*x),m=c*(1-Math.max(0,g)),_=y=>[n[0]+r[0]*y,n[1]+r[1]*y,n[2]+r[2]*y];s.save();for(let y=0;y<a;y++){let M=_(y/a),w=_((y+1)/a),S=t(...M),v=t(M[0]+i[0],M[1]+i[1],M[2]+i[2]),b=t(...w);s.setTransform((v[0]-S[0])/h,(v[1]-S[1])/h,(b[0]-S[0])/f,(b[1]-S[1])/f,S[0],S[1]);let C=Math.min(f+.75,u-f*y);s.drawImage(e,0,f*y,h,C,0,0,h,C),m>.01&&(s.globalAlpha=m,s.fillStyle=l,s.fillRect(0,0,h,C),s.globalAlpha=1)}s.restore()}function bv(s,t,{x0:e,x1:n,z0:i,z1:r,heightAt:a=()=>0,rise:o=1,shift:l=0,light3:c=[-.6,.9,.35],color:h="#3a1a08",alpha:u=.3,blurPx:f=3,strips:d=24}={}){let p=-c[0]/c[1],x=-c[2]/c[1],g=_=>typeof a=="function"?a(_):a,m=_=>g(_)*o;s.save(),s.setTransform(1,0,0,1,0,0),f&&(s.filter=`blur(${f}px)`),s.globalAlpha=u*Math.min(1,o*2),s.fillStyle=h,s.beginPath();for(let _=0;_<=d;_++){let y=e+(n-e)*_/d,M=m(y),[w,S]=t(y+M*p,0,i+M*x+g(y)*l);(_?s.lineTo:s.moveTo).call(s,w,S)}for(let _=d;_>=0;_--){let y=e+(n-e)*_/d,M=m(y),[w,S]=t(y+M*p,0,r+M*x+g(y)*l);s.lineTo(w,S)}s.closePath(),s.fill(),s.restore()}var hd={};d0(hd,{ACESFilmicToneMapping:()=>Gf,AddEquation:()=>cr,AddOperation:()=>im,AdditiveAnimationBlendMode:()=>jf,AdditiveBlending:()=>Nf,AgXToneMapping:()=>Wf,AlphaFormat:()=>Kf,AlwaysCompare:()=>nd,AlwaysDepth:()=>ul,AlwaysStencilFunc:()=>um,AmbientLight:()=>cc,AnimationAction:()=>vc,AnimationClip:()=>sr,AnimationLoader:()=>Xu,AnimationMixer:()=>rf,AnimationObjectGroup:()=>sf,AnimationUtils:()=>Wu,ArcCurve:()=>Nl,ArrayCamera:()=>mc,ArrowHelper:()=>Af,AttachedBindMode:()=>wu,Audio:()=>xc,AudioAnalyser:()=>nf,AudioContext:()=>go,AudioListener:()=>tf,AudioLoader:()=>Qu,AxesHelper:()=>Rf,BackSide:()=>qn,BasicDepthPacking:()=>lm,BasicShadowMap:()=>Lf,BatchedMesh:()=>El,BezierInterpolant:()=>ac,Bone:()=>Xa,BooleanKeyframeTrack:()=>ps,Box2:()=>yc,Box3:()=>fn,Box3Helper:()=>Tf,BoxGeometry:()=>ir,BoxHelper:()=>wf,BufferAttribute:()=>je,BufferGeometry:()=>Re,BufferGeometryLoader:()=>pc,ByteType:()=>Yf,Cache:()=>qi,Camera:()=>Qr,CameraHelper:()=>bf,CanvasTexture:()=>$i,CapsuleGeometry:()=>Pl,CatmullRomCurve3:()=>Ul,CineonToneMapping:()=>Hf,CircleGeometry:()=>Il,ClampToEdgeWrapping:()=>Jn,Clock:()=>uf,Color:()=>kt,ColorKeyframeTrack:()=>ho,ColorManagement:()=>De,Compatibility:()=>Rx,CompressedArrayTexture:()=>ku,CompressedCubeTexture:()=>Hu,CompressedTexture:()=>Gr,CompressedTextureLoader:()=>qu,ConeGeometry:()=>Ka,ConstantAlphaFactor:()=>tm,ConstantColorFactor:()=>Qp,Controls:()=>Pf,CubeCamera:()=>ta,CubeDepthTexture:()=>$a,CubeReflectionMapping:()=>gs,CubeRefractionMapping:()=>hr,CubeTexture:()=>nr,CubeTextureLoader:()=>Yu,CubicBezierCurve:()=>Qa,CubicBezierCurve3:()=>Fl,CubicInterpolant:()=>sc,CullFaceBack:()=>Df,CullFaceFront:()=>Fp,CullFaceFrontBack:()=>Hg,CullFaceNone:()=>Up,Curve:()=>ci,CurvePath:()=>Bl,CustomBlending:()=>Bp,CustomToneMapping:()=>Vf,CylinderGeometry:()=>Ja,Cylindrical:()=>df,Data3DTexture:()=>Or,DataArrayTexture:()=>Fr,DataTexture:()=>Kn,DataTextureLoader:()=>$u,DataUtils:()=>Cu,DecrementStencilOp:()=>rx,DecrementWrapStencilOp:()=>ox,DefaultLoadingManager:()=>bm,DepthFormat:()=>cs,DepthStencilFormat:()=>xs,DepthTexture:()=>Ii,DetachedBindMode:()=>sm,DirectionalLight:()=>ar,DirectionalLightHelper:()=>Sf,DiscreteInterpolant:()=>rc,DodecahedronGeometry:()=>Dl,DoubleSide:()=>Ni,DstAlphaFactor:()=>Yp,DstColorFactor:()=>Zp,DynamicCopyUsage:()=>Sx,DynamicDrawUsage:()=>gx,DynamicReadUsage:()=>vx,EdgesGeometry:()=>Ll,EllipseCurve:()=>Vr,EqualCompare:()=>pm,EqualDepth:()=>dl,EqualStencilFunc:()=>ux,EquirectangularReflectionMapping:()=>vo,EquirectangularRefractionMapping:()=>yo,Euler:()=>Pi,EventDispatcher:()=>li,ExternalTexture:()=>Za,ExtrudeGeometry:()=>Xr,FileLoader:()=>Li,Float16BufferAttribute:()=>Uu,Float32BufferAttribute:()=>Qt,FloatType:()=>Wn,Fog:()=>yl,FogExp2:()=>vl,FramebufferTexture:()=>zu,FrontSide:()=>Ji,Frustum:()=>us,FrustumArray:()=>qa,GLBufferAttribute:()=>hf,GLSL1:()=>wx,GLSL3:()=>id,GreaterCompare:()=>mm,GreaterDepth:()=>ml,GreaterEqualCompare:()=>ed,GreaterEqualDepth:()=>pl,GreaterEqualStencilFunc:()=>mx,GreaterStencilFunc:()=>dx,GridHelper:()=>yf,Group:()=>en,HTMLTexture:()=>Gu,HalfFloatType:()=>hi,HemisphereLight:()=>Jr,HemisphereLightHelper:()=>vf,IcosahedronGeometry:()=>Gl,ImageBitmapLoader:()=>Ku,ImageLoader:()=>rr,ImageUtils:()=>_l,IncrementStencilOp:()=>sx,IncrementWrapStencilOp:()=>ax,InstancedBufferAttribute:()=>Us,InstancedBufferGeometry:()=>dc,InstancedInterleavedBuffer:()=>cf,InstancedMesh:()=>Tl,Int16BufferAttribute:()=>Lu,Int32BufferAttribute:()=>Nu,Int8BufferAttribute:()=>Pu,IntType:()=>Sc,InterleavedBuffer:()=>Hr,InterleavedBufferAttribute:()=>er,Interpolant:()=>Os,InterpolateBezier:()=>Tu,InterpolateDiscrete:()=>Fa,InterpolateLinear:()=>xl,InterpolateSmooth:()=>rl,InterpolationSamplingMode:()=>Ax,InterpolationSamplingType:()=>Ex,InvertStencilOp:()=>lx,KeepStencilOp:()=>al,KeyframeTrack:()=>jn,LOD:()=>Sl,LatheGeometry:()=>Vl,Layers:()=>Br,LessCompare:()=>dm,LessDepth:()=>fl,LessEqualCompare:()=>td,LessEqualDepth:()=>Nr,LessEqualStencilFunc:()=>fx,LessStencilFunc:()=>hx,Light:()=>Zi,LightProbe:()=>uc,LightShadow:()=>Kr,Line:()=>Yi,Line3:()=>mf,LineBasicMaterial:()=>On,LineCurve:()=>ja,LineCurve3:()=>Ol,LineDashedMaterial:()=>ic,LineLoop:()=>Al,LineSegments:()=>vi,LinearFilter:()=>ln,LinearInterpolant:()=>co,LinearMipMapLinearFilter:()=>qg,LinearMipMapNearestFilter:()=>Xg,LinearMipmapLinearFilter:()=>Ui,LinearMipmapNearestFilter:()=>Mo,LinearSRGBColorSpace:()=>Qs,LinearToneMapping:()=>zf,LinearTransfer:()=>Ba,Loader:()=>Bn,LoaderUtils:()=>mo,LoadingManager:()=>fo,LoopOnce:()=>rm,LoopPingPong:()=>om,LoopRepeat:()=>am,MOUSE:()=>zg,Material:()=>An,MaterialBlending:()=>Gg,MaterialLoader:()=>fc,MathUtils:()=>Yn,Matrix2:()=>pf,Matrix3:()=>be,Matrix4:()=>ge,MaxEquation:()=>Gp,Mesh:()=>tn,MeshBasicMaterial:()=>hs,MeshDepthMaterial:()=>Yr,MeshDistanceMaterial:()=>lo,MeshLambertMaterial:()=>qr,MeshMatcapMaterial:()=>nc,MeshNormalMaterial:()=>ec,MeshPhongMaterial:()=>jl,MeshPhysicalMaterial:()=>Ql,MeshStandardMaterial:()=>oo,MeshToonMaterial:()=>tc,MinEquation:()=>Hp,MirroredRepeatWrapping:()=>Ua,MixOperation:()=>nm,MultiplyBlending:()=>Ff,MultiplyOperation:()=>_o,NearestFilter:()=>gn,NearestMipMapLinearFilter:()=>Wg,NearestMipMapNearestFilter:()=>Vg,NearestMipmapLinearFilter:()=>ia,NearestMipmapNearestFilter:()=>qf,NeutralToneMapping:()=>Xf,NeverCompare:()=>fm,NeverDepth:()=>hl,NeverStencilFunc:()=>cx,NoBlending:()=>lr,NoColorSpace:()=>vs,NoNormalPacking:()=>jg,NoToneMapping:()=>yi,NormalAnimationBlendMode:()=>sh,NormalBlending:()=>na,NormalGAPacking:()=>ex,NormalRGPacking:()=>tx,NotEqualCompare:()=>gm,NotEqualDepth:()=>gl,NotEqualStencilFunc:()=>px,NumberKeyframeTrack:()=>$r,Object3D:()=>Ve,ObjectLoader:()=>Ju,ObjectSpaceNormalMap:()=>hm,OctahedronGeometry:()=>so,OneFactor:()=>Wp,OneMinusConstantAlphaFactor:()=>em,OneMinusConstantColorFactor:()=>jp,OneMinusDstAlphaFactor:()=>$p,OneMinusDstColorFactor:()=>Jp,OneMinusSrcAlphaFactor:()=>Bf,OneMinusSrcColorFactor:()=>qp,OrthographicCamera:()=>Bs,PCFShadowMap:()=>xo,PCFSoftShadowMap:()=>Op,PMREMGenerator:()=>lh,Path:()=>fs,PerspectiveCamera:()=>on,Plane:()=>ai,PlaneGeometry:()=>Di,PlaneHelper:()=>Ef,PointLight:()=>jr,PointLightHelper:()=>_f,Points:()=>Rl,PointsMaterial:()=>Ya,PolarGridHelper:()=>Mf,PolyhedronGeometry:()=>Fs,PositionalAudio:()=>ef,PropertyBinding:()=>$e,PropertyMixer:()=>_c,QuadraticBezierCurve:()=>to,QuadraticBezierCurve3:()=>eo,Quaternion:()=>Fn,QuaternionKeyframeTrack:()=>Zr,QuaternionLinearInterpolant:()=>oc,R11_EAC_Format:()=>Uc,RED_GREEN_RGTC2_Format:()=>Ro,RED_RGTC1_Format:()=>eh,REVISION:()=>Np,RG11_EAC_Format:()=>Ao,RGBADepthPacking:()=>cm,RGBAFormat:()=>Qn,RGBAIntegerFormat:()=>Ac,RGBA_ASTC_10x10_Format:()=>Zc,RGBA_ASTC_10x5_Format:()=>qc,RGBA_ASTC_10x6_Format:()=>Yc,RGBA_ASTC_10x8_Format:()=>$c,RGBA_ASTC_12x10_Format:()=>Jc,RGBA_ASTC_12x12_Format:()=>Kc,RGBA_ASTC_4x4_Format:()=>Bc,RGBA_ASTC_5x4_Format:()=>zc,RGBA_ASTC_5x5_Format:()=>kc,RGBA_ASTC_6x5_Format:()=>Hc,RGBA_ASTC_6x6_Format:()=>Gc,RGBA_ASTC_8x5_Format:()=>Vc,RGBA_ASTC_8x6_Format:()=>Wc,RGBA_ASTC_8x8_Format:()=>Xc,RGBA_BPTC_Format:()=>Qc,RGBA_ETC2_EAC_Format:()=>Nc,RGBA_PVRTC_2BPPV1_Format:()=>Ic,RGBA_PVRTC_4BPPV1_Format:()=>Pc,RGBA_S3TC_DXT1_Format:()=>wo,RGBA_S3TC_DXT3_Format:()=>To,RGBA_S3TC_DXT5_Format:()=>Eo,RGBDepthPacking:()=>Kg,RGBFormat:()=>Qf,RGBIntegerFormat:()=>Yg,RGB_BPTC_SIGNED_Format:()=>jc,RGB_BPTC_UNSIGNED_Format:()=>th,RGB_ETC1_Format:()=>Dc,RGB_ETC2_Format:()=>Lc,RGB_PVRTC_2BPPV1_Format:()=>Cc,RGB_PVRTC_4BPPV1_Format:()=>Rc,RGB_S3TC_DXT1_Format:()=>bo,RGDepthPacking:()=>Qg,RGFormat:()=>zs,RGIntegerFormat:()=>Ec,RawShaderMaterial:()=>ao,Ray:()=>Ns,Raycaster:()=>or,RectAreaLight:()=>hc,RedFormat:()=>Tc,RedIntegerFormat:()=>So,ReinhardToneMapping:()=>kf,RenderObjectRefreshType:()=>Cx,RenderTarget:()=>Ha,RenderTarget3D:()=>af,RepeatWrapping:()=>Ls,ReplaceStencilOp:()=>ix,ReverseSubtractEquation:()=>kp,RingGeometry:()=>Wl,SIGNED_R11_EAC_Format:()=>Fc,SIGNED_RED_GREEN_RGTC2_Format:()=>ih,SIGNED_RED_RGTC1_Format:()=>nh,SIGNED_RG11_EAC_Format:()=>Oc,SRGBColorSpace:()=>Mn,SRGBTransfer:()=>Xe,Scene:()=>kr,ShaderChunk:()=>Ee,ShaderLib:()=>Ki,ShaderMaterial:()=>Xn,ShadowMaterial:()=>Kl,Shape:()=>ds,ShapeGeometry:()=>Xl,ShapePath:()=>Cf,ShapeUtils:()=>Ci,ShortType:()=>$f,Skeleton:()=>wl,SkeletonHelper:()=>xf,SkinnedMesh:()=>bl,Source:()=>Eu,Sphere:()=>En,SphereGeometry:()=>ro,Spherical:()=>ff,SphericalHarmonics3:()=>po,SplineCurve:()=>no,SpotLight:()=>lc,SpotLightHelper:()=>gf,Sprite:()=>Ml,SpriteMaterial:()=>Wa,SrcAlphaFactor:()=>Of,SrcAlphaSaturateFactor:()=>Kp,SrcColorFactor:()=>Xp,StaticCopyUsage:()=>Mx,StaticDrawUsage:()=>rh,StaticReadUsage:()=>_x,StereoCamera:()=>ju,StreamCopyUsage:()=>bx,StreamDrawUsage:()=>xx,StreamReadUsage:()=>yx,StringKeyframeTrack:()=>ms,SubtractEquation:()=>zp,SubtractiveBlending:()=>Uf,TOUCH:()=>kg,TangentSpaceNormalMap:()=>_s,TetrahedronGeometry:()=>ql,Texture:()=>xn,TextureLoader:()=>Zu,TextureSource:()=>_i,TextureUtils:()=>If,Timer:()=>gc,TimestampQuery:()=>Tx,TorusGeometry:()=>Yl,TorusKnotGeometry:()=>$l,Triangle:()=>Xi,TriangleFanDrawMode:()=>Jg,TriangleStripDrawMode:()=>Zg,TrianglesDrawMode:()=>$g,TubeGeometry:()=>Zl,UVMapping:()=>Mc,Uint16BufferAttribute:()=>Ga,Uint32BufferAttribute:()=>Va,Uint8BufferAttribute:()=>Iu,Uint8ClampedBufferAttribute:()=>Du,Uniform:()=>of,UniformsGroup:()=>lf,UniformsLib:()=>Yt,UniformsUtils:()=>Sm,UnsignedByteType:()=>ti,UnsignedInt101111Type:()=>Jf,UnsignedInt248Type:()=>ur,UnsignedInt5999Type:()=>Zf,UnsignedIntType:()=>Mi,UnsignedShort4444Type:()=>bc,UnsignedShort5551Type:()=>wc,UnsignedShortType:()=>sa,VSMShadowMap:()=>ea,Vector2:()=>mt,Vector3:()=>A,Vector4:()=>Oe,VectorKeyframeTrack:()=>uo,VideoFrameTexture:()=>Bu,VideoTexture:()=>Cl,WebGL3DRenderTarget:()=>Ru,WebGLArrayRenderTarget:()=>Au,WebGLCoordinateSystem:()=>oi,WebGLCubeRenderTarget:()=>Po,WebGLRenderTarget:()=>Pn,WebGLRenderer:()=>ch,WebGLUtils:()=>b_,WebGPUCoordinateSystem:()=>js,WebXRController:()=>zr,WireframeGeometry:()=>Jl,WrapAroundEnding:()=>Oa,ZeroCurvatureEnding:()=>Js,ZeroFactor:()=>Vp,ZeroSlopeEnding:()=>Ks,ZeroStencilOp:()=>nx,createCanvasElement:()=>xm,error:()=>re,getConsoleFunction:()=>Dx,log:()=>ka,setConsoleFunction:()=>Ix,warn:()=>Ht,warnOnce:()=>ls});var Np="187",zg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},kg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,Df=1,Fp=2,Hg=3,Lf=0,xo=1,Op=2,ea=3,Ji=0,qn=1,Ni=2,lr=0,na=1,Nf=2,Uf=3,Ff=4,Bp=5,Gg=6,cr=100,zp=101,kp=102,Hp=103,Gp=104,Vp=200,Wp=201,Xp=202,qp=203,Of=204,Bf=205,Yp=206,$p=207,Zp=208,Jp=209,Kp=210,Qp=211,jp=212,tm=213,em=214,hl=0,ul=1,fl=2,Nr=3,dl=4,pl=5,ml=6,gl=7,_o=0,nm=1,im=2,yi=0,zf=1,kf=2,Hf=3,Gf=4,Vf=5,Wf=6,Xf=7,wu="attached",sm="detached",Mc=300,gs=301,hr=302,vo=303,yo=304,Ls=1e3,Jn=1001,Ua=1002,gn=1003,qf=1004,Vg=1004,ia=1005,Wg=1005,ln=1006,Mo=1007,Xg=1007,Ui=1008,qg=1008,ti=1009,Yf=1010,$f=1011,sa=1012,Sc=1013,Mi=1014,Wn=1015,hi=1016,bc=1017,wc=1018,ur=1020,Zf=35902,Jf=35899,Kf=1021,Qf=1022,Qn=1023,cs=1026,xs=1027,Tc=1028,So=1029,zs=1030,Ec=1031,Yg=1032,Ac=1033,bo=33776,wo=33777,To=33778,Eo=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Dc=36196,Lc=37492,Nc=37496,Uc=37488,Fc=37489,Ao=37490,Oc=37491,Bc=37808,zc=37809,kc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,$c=37818,Zc=37819,Jc=37820,Kc=37821,Qc=36492,jc=36494,th=36495,eh=36283,nh=36284,Ro=36285,ih=36286,rm=2200,am=2201,om=2202,Fa=2300,xl=2301,rl=2302,Tu=2303,Js=2400,Ks=2401,Oa=2402,sh=2500,jf=2501,$g=0,Zg=1,Jg=2,lm=3200,cm=3201,Kg=3202,Qg=3203,_s=0,hm=1,vs="",Mn="srgb",Qs="srgb-linear",Ba="linear",Xe="srgb",jg="",tx="rg",ex="ga",nx=0,al=7680,ix=7681,sx=7682,rx=7683,ax=34055,ox=34056,lx=5386,cx=512,hx=513,ux=514,fx=515,dx=516,px=517,mx=518,um=519,fm=512,dm=513,pm=514,td=515,mm=516,gm=517,ed=518,nd=519,rh=35044,gx=35048,xx=35040,_x=35045,vx=35049,yx=35041,Mx=35046,Sx=35050,bx=35042,wx="100",id="300 es",oi=2e3,js=2001,Tx={COMPUTE:"compute",RENDER:"render"},Ex={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Ax={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Rx={TEXTURE_COMPARE:"depthTextureCompare"},Cx={NONE:0,SHARED:1,FULL:2};function wv(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Tv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Da(s,t){return new Tv[s](t)}function Px(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function za(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xm(){let s=za("canvas");return s.style.display="block",s}var T0={},tr=null;function Ix(s){tr=s}function Dx(){return tr}function ka(...s){let t="THREE."+s.shift();tr?tr("log",t,...s):console.log(t,...s)}function Lx(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=Lx(s);let t="THREE."+s.shift();if(tr)tr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function re(...s){s=Lx(s);let t="THREE."+s.shift();if(tr)tr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ls(...s){let t=s.join(" ");t in T0||(T0[t]=!0,Ht(...s))}function Nx(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ux={[hl]:hl,[fl]:ml,[dl]:dl,[Nr]:pl,[ul]:ul,[ml]:fl,[gl]:gl,[pl]:Nr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],E0=1234567,Lr=Math.PI/180,Ur=180/Math.PI;function Fi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function _m(s,t){return(s%t+t)%t}function Ev(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Av(s,t,e){return s!==t?(e-s)/(t-s):0}function ol(s,t,e){return(1-e)*s+e*t}function Rv(s,t,e,n){return ol(s,t,1-Math.exp(-e*n))}function Cv(s,t=1){return t-Math.abs(_m(s,t*2)-t)}function Pv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Iv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dv(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Lv(s,t){return s+Math.random()*(t-s)}function Nv(s){return s*(.5-Math.random())}function Uv(s){s!==void 0&&(E0=s);let t=E0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fv(s){return s*Lr}function Ov(s){return s*Ur}function Bv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function zv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kv(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dr(s,t){if(t.constructor===Float32Array)return s;let e=sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Vn(s,t){if(t.constructor===Float32Array)return s;let e=sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Yn={DEG2RAD:Lr,RAD2DEG:Ur,generateUUID:Fi,clamp:_e,euclideanModulo:_m,mapLinear:Ev,inverseLerp:Av,lerp:ol,damp:Rv,pingpong:Cv,smoothstep:Pv,smootherstep:Iv,randInt:Dv,randFloat:Lv,randFloatSpread:Nv,seededRandom:Uv,degToRad:Fv,radToDeg:Ov,isPowerOfTwo:Bv,ceilPowerOfTwo:zv,floorPowerOfTwo:vm,setQuaternionFromProperEuler:kv,normalize:Vn,denormalize:Dr},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(A0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(A0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zd.copy(this).projectOnVector(t),this.sub(zd)}reflect(t){return this.sub(zd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zd=new A,A0=new Fn,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],y=i[4],M=i[7],w=i[2],S=i[5],v=i[8];return r[0]=a*x+o*_+l*w,r[3]=a*g+o*y+l*S,r[6]=a*m+o*M+l*v,r[1]=c*x+h*_+u*w,r[4]=c*g+h*y+u*S,r[7]=c*m+h*M+u*v,r[2]=f*x+d*_+p*w,r[5]=f*g+d*y+p*S,r[8]=f*m+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kd.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kd.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kd=new be,R0=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hv(){let s={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(i.r=Na(i.r),i.g=Na(i.g),i.b=Na(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vs?Ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qs]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),s}var De=Hv();function Ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Na(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fa,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fa===void 0&&(fa=za("canvas")),fa.width=t.width,fa.height=t.height;let i=fa.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ds(e[n]/255)*255):e[n]=Ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gv=0,_i=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Hd(i[a].image)):r.push(Hd(i[a]))}else r=Hd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_l.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Eu=class extends _i{constructor(t=null){ls('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Vv=0,Gd=new A,xn=class s extends li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=ln,a=Ui,o=Qn,l=ti,c=s.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Fi(),this.name="",this.source=new _i(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gd).x}get height(){return this.source.getSize(Gd).y}get depth(){return this.source.getSize(Gd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Mc;xn.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,w=(m+1)/2,S=(h+f)/4,v=(u+x)/4,b=(p+g)/4;return y>M&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=v/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=v/r,i=b/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new _i(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Au=class extends Pn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Fr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Or=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ru=class extends Pn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Or(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ge=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/da.setFromMatrixColumn(t,0).length(),r=1/da.setFromMatrixColumn(t,1).length(),a=1/da.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wv,t,Xv)}lookAt(t,e,n){let i=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Ws.crossVectors(n,gi),Ws.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Ws.crossVectors(n,gi)),Ws.normalize(),Uh.crossVectors(gi,Ws),i[0]=Ws.x,i[4]=Uh.x,i[8]=gi.x,i[1]=Ws.y,i[5]=Uh.y,i[9]=gi.y,i[2]=Ws.z,i[6]=Uh.z,i[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],M=n[11],w=n[15],S=i[0],v=i[4],b=i[8],C=i[12],R=i[1],N=i[5],F=i[9],k=i[13],L=i[2],I=i[6],U=i[10],D=i[14],Q=i[3],W=i[7],G=i[11],j=i[15];return r[0]=a*S+o*R+l*L+c*Q,r[4]=a*v+o*N+l*I+c*W,r[8]=a*b+o*F+l*U+c*G,r[12]=a*C+o*k+l*D+c*j,r[1]=h*S+u*R+f*L+d*Q,r[5]=h*v+u*N+f*I+d*W,r[9]=h*b+u*F+f*U+d*G,r[13]=h*C+u*k+f*D+d*j,r[2]=p*S+x*R+g*L+m*Q,r[6]=p*v+x*N+g*I+m*W,r[10]=p*b+x*F+g*U+m*G,r[14]=p*C+x*k+g*D+m*j,r[3]=_*S+y*R+M*L+w*Q,r[7]=_*v+y*N+M*I+w*W,r[11]=_*b+y*F+M*U+w*G,r[15]=_*C+y*k+M*D+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*d-c*f,y=o*d-c*u,M=o*f-l*u,w=a*d-c*h,S=a*f-l*h,v=a*u-o*h;return e*(x*_-g*y+m*M)-n*(p*_-g*w+m*S)+i*(p*y-x*w+m*v)-r*(p*M-x*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,y=e*l-i*a,M=e*c-r*a,w=n*l-i*o,S=n*c-r*o,v=i*c-r*l,b=h*x-u*p,C=h*g-f*p,R=h*m-d*p,N=u*g-f*x,F=u*m-d*x,k=f*m-d*g,L=_*k-y*F+M*N+w*R-S*C+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return t[0]=(o*k-l*F+c*N)*I,t[1]=(i*F-n*k-r*N)*I,t[2]=(x*v-g*S+m*w)*I,t[3]=(f*S-u*v-d*w)*I,t[4]=(l*R-a*k-c*C)*I,t[5]=(e*k-i*R+r*C)*I,t[6]=(g*M-p*v-m*y)*I,t[7]=(h*v-f*M+d*y)*I,t[8]=(a*F-o*R+c*b)*I,t[9]=(n*R-e*F-r*b)*I,t[10]=(p*S-x*M+m*_)*I,t[11]=(u*M-h*S-d*_)*I,t[12]=(o*C-a*N-l*b)*I,t[13]=(e*N-n*C+i*b)*I,t[14]=(x*y-p*w-g*_)*I,t[15]=(h*w-u*y+f*_)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,_=l*c,y=l*h,M=l*u,w=n.x,S=n.y,v=n.z;return i[0]=(1-(x+m))*w,i[1]=(d+M)*w,i[2]=(p-y)*w,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+m))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+y)*v,i[9]=(g-_)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=da.set(i[0],i[1],i[2]).length(),o=da.set(i[4],i[5],i[6]).length(),l=da.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Hi.copy(this);let c=1/a,h=1/o,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===oi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===js)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},da=new A,Hi=new ge,Wv=new A(0,0,0),Xv=new A(1,1,1),Ws=new A,Uh=new A,gi=new A,P0=new ge,I0=new Fn,Pi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return P0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(P0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return I0.setFromEuler(this),this.setFromQuaternion(I0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qv=0,D0=new A,pa=new Fn,Ts=new ge,Fh=new A,qo=new A,Yv=new A,$v=new Fn,L0=new A(1,0,0),N0=new A(0,1,0),U0=new A(0,0,1),F0={type:"added"},Zv={type:"removed"},ma={type:"childadded",child:null},Vd={type:"childremoved",child:null},Ve=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Pi,n=new Fn,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new be}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.multiply(pa),this}rotateOnWorldAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.premultiply(pa),this}rotateX(t){return this.rotateOnAxis(L0,t)}rotateY(t){return this.rotateOnAxis(N0,t)}rotateZ(t){return this.rotateOnAxis(U0,t)}translateOnAxis(t,e){return D0.copy(t).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(L0,t)}translateY(t){return this.translateOnAxis(N0,t)}translateZ(t){return this.translateOnAxis(U0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fh.copy(t):Fh.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ts.lookAt(qo,Fh,this.up):Ts.lookAt(Fh,qo,this.up),this.quaternion.setFromRotationMatrix(Ts),i&&(Ts.extractRotation(i.matrixWorld),pa.setFromRotationMatrix(Ts),this.quaternion.premultiply(pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(F0),ma.child=t,this.dispatchEvent(ma),ma.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zv),Vd.child=t,this.dispatchEvent(Vd),Vd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(F0),ma.child=t,this.dispatchEvent(ma),ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,Yv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,$v,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new A(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jv={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},Oh={h:0,s:0,l:0};function Wd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=_m(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wd(a,r,t+1/3),this.g=Wd(a,r,t),this.b=Wd(a,r,t-1/3)}return De.colorSpaceToWorking(this,i),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Fx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return De.workingToColorSpace(Hn.copy(this),t),Math.round(_e(Hn.r*255,0,255))*65536+Math.round(_e(Hn.g*255,0,255))*256+Math.round(_e(Hn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Hn.copy(this),e);let n=Hn.r,i=Hn.g,r=Hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Mn){De.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,i=Hn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(Oh);let n=ol(Xs.h,Oh.h,e),i=ol(Xs.s,Oh.s,e),r=ol(Xs.l,Oh.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new kt;kt.NAMES=Fx;var vl=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},yl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new A,Es=new A,Xd=new A,As=new A,ga=new A,xa=new A,O0=new A,qd=new A,Yd=new A,$d=new A,Zd=new Oe,Jd=new Oe,Kd=new Oe,Xi=class s{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gi.subVectors(t,e),i.cross(Gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gi.subVectors(i,e),Es.subVectors(n,e),Xd.subVectors(t,e);let a=Gi.dot(Gi),o=Gi.dot(Es),l=Gi.dot(Xd),c=Es.dot(Es),h=Es.dot(Xd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(a,As.y),l.addScaledVector(o,As.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Zd.setScalar(0),Jd.setScalar(0),Kd.setScalar(0),Zd.fromBufferAttribute(t,e),Jd.fromBufferAttribute(t,n),Kd.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Zd,r.x),a.addScaledVector(Jd,r.y),a.addScaledVector(Kd,r.z),a}static isFrontFacing(t,e,n,i){return Gi.subVectors(n,e),Es.subVectors(t,e),Gi.cross(Es).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Gi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ga.subVectors(i,n),xa.subVectors(r,n),qd.subVectors(t,n);let l=ga.dot(qd),c=xa.dot(qd);if(l<=0&&c<=0)return e.copy(n);Yd.subVectors(t,i);let h=ga.dot(Yd),u=xa.dot(Yd);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ga,a);$d.subVectors(t,r);let d=ga.dot($d),p=xa.dot($d);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(xa,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return O0.subVectors(r,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(O0,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(ga,a).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bh.copy(n.boundingBox)),Bh.applyMatrix4(t.matrixWorld),this.union(Bh)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),zh.subVectors(this.max,Yo),_a.subVectors(t.a,Yo),va.subVectors(t.b,Yo),ya.subVectors(t.c,Yo),qs.subVectors(va,_a),Ys.subVectors(ya,va),Mr.subVectors(_a,ya);let e=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Mr.z,Mr.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Mr.z,0,-Mr.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Mr.y,Mr.x,0];return!Qd(e,_a,va,ya,zh)||(e=[1,0,0,0,1,0,0,0,1],!Qd(e,_a,va,ya,zh))?!1:(kh.crossVectors(qs,Ys),e=[kh.x,kh.y,kh.z],Qd(e,_a,va,ya,zh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new A,new A,new A,new A,new A,new A,new A,new A],Vi=new A,Bh=new fn,_a=new A,va=new A,ya=new A,qs=new A,Ys=new A,Mr=new A,Yo=new A,zh=new A,kh=new A,Sr=new A;function Qd(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Sr.fromArray(s,r);let o=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),l=t.dot(Sr),c=e.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Is=Kv();function Kv(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function ri(s){Math.abs(s)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),s=_e(s,-65504,65504),Is.floatView[0]=s;let t=Is.uint32View[0],e=t>>23&511;return Is.baseTable[e]+((t&8388607)>>Is.shiftTable[e])}function il(s){let t=s>>10;return Is.uint32View[0]=Is.mantissaTable[Is.offsetTable[t]+(s&1023)]+Is.exponentTable[t],Is.floatView[0]}var Cu=class{static toHalfFloat(t){return ri(t)}static fromHalfFloat(t){return il(t)}},Tn=new A,Hh=new mt,Qv=0,je=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?sd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hh.fromBufferAttribute(this,e),Hh.applyMatrix3(t),this.setXY(e,Hh.x,Hh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dr(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vn(t,this.array)}},Pu=class extends je{constructor(t,e,n){super(new Int8Array(t),e,n)}},Iu=class extends je{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Du=class extends je{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Lu=class extends je{constructor(t,e,n){super(new Int16Array(t),e,n)}},Ga=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Nu=class extends je{constructor(t,e,n){super(new Int32Array(t),e,n)}},Va=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Uu=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=il(this.array[t*this.itemSize]);return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=ri(e),this}getY(t){let e=il(this.array[t*this.itemSize+1]);return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=ri(e),this}getZ(t){let e=il(this.array[t*this.itemSize+2]);return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=ri(e),this}getW(t){let e=il(this.array[t*this.itemSize+3]);return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=ri(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),n=Vn(n,this.array)),this.array[t+0]=ri(e),this.array[t+1]=ri(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),n=Vn(n,this.array),i=Vn(i,this.array)),this.array[t+0]=ri(e),this.array[t+1]=ri(n),this.array[t+2]=ri(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),n=Vn(n,this.array),i=Vn(i,this.array),r=Vn(r,this.array)),this.array[t+0]=ri(e),this.array[t+1]=ri(n),this.array[t+2]=ri(i),this.array[t+3]=ri(r),this}},Qt=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},jv=new fn,$o=new A,jd=new A,En=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jv.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($o,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(jd)),this.expandByPoint($o.copy(t.center).sub(jd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ty=0,Ri=new ge,tp=new Ve,Ma=new A,xi=new fn,Zo=new fn,Un=new A,Re=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wv(t)?Va:Ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return tp.lookAt(t),tp.updateMatrix(),this.applyMatrix4(tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zo.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(xi.min,Zo.min),xi.expandByPoint(Un),Un.addVectors(xi.max,Zo.max),xi.expandByPoint(Un)):(xi.expandByPoint(Zo.min),xi.expandByPoint(Zo.max))}xi.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Un.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(Ma.fromBufferAttribute(t,c),Un.add(Ma)),i=Math.max(i,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;let h=new A,u=new A,f=new A,d=new mt,p=new mt,x=new mt,g=new A,m=new A;function _(C,R,N){c[C]=c[R]=c[N]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[N].add(g),l[C].add(m),l[R].add(m),l[N].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,R=y.length;C<R;++C){let N=y[C],F=N.start,k=N.count;for(let L=F,I=F+k;L<I;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new A,w=new A,S=new A,v=new A;function b(C){S.fromBufferAttribute(i,C),v.copy(S);let R=o[C];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),w.crossVectors(v,R);let F=w.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new je(f,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=B0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=B0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function B0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Fi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Zn=new A,er=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?sd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dr(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vn(t,this.data.array)}},ep=new A,ey=new A,ny=new be,ai=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ep.subVectors(n,e).cross(ey.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ep),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ny.getNormalMatrix(t),i=this.coplanarPoint(ep).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},iy=0,An=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=na,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=Bf,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wa=class extends An{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sa,Jo=new A,ba=new A,wa=new A,Ta=new mt,Ko=new mt,Ox=new ge,Gh=new A,Qo=new A,Vh=new A,z0=new mt,np=new mt,k0=new mt,Ml=class extends Ve{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hr(e,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new er(n,3,0,!1)),Sa.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Sa,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),Ox.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-wa.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Wh(Gh.set(-.5,-.5,0),wa,a,ba,i,r),Wh(Qo.set(.5,-.5,0),wa,a,ba,i,r),Wh(Vh.set(.5,.5,0),wa,a,ba,i,r),z0.set(0,0),np.set(1,0),k0.set(1,1);let o=t.ray.intersectTriangle(Gh,Qo,Vh,!1,Jo);if(o===null&&(Wh(Qo.set(-.5,.5,0),wa,a,ba,i,r),np.set(0,1),o=t.ray.intersectTriangle(Gh,Vh,Qo,!1,Jo),o===null))return;let l=t.ray.origin.distanceTo(Jo);l<t.near||l>t.far||e.push({distance:l,point:Jo.clone(),uv:Xi.getInterpolation(Jo,Gh,Qo,Vh,z0,np,k0,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wh(s,t,e,n,i,r){Ta.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ko.x=r*Ta.x-i*Ta.y,Ko.y=i*Ta.x+r*Ta.y):Ko.copy(Ta),s.copy(t),s.x+=Ko.x,s.y+=Ko.y,s.applyMatrix4(Ox)}var Xh=new A,H0=new A,Sl=class extends Ve{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Xh.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Xh);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Xh.setFromMatrixPosition(t.matrixWorld),H0.setFromMatrixPosition(this.matrixWorld);let n=Xh.distanceTo(H0)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Cs=new A,ip=new A,qh=new A,Yh=new A,Ns=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cs.copy(this.origin).addScaledVector(this.direction,e),Cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ip.copy(t).add(e).multiplyScalar(.5),qh.copy(e).sub(t).normalize(),Yh.copy(this.origin).sub(ip);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qh),o=Yh.dot(this.direction),l=-Yh.dot(qh),c=Yh.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ip).addScaledVector(qh,f),d}intersectSphere(t,e){if(t.radius<0)return null;Cs.subVectors(t.center,this.origin);let n=Cs.dot(this.direction),i=Cs.dot(Cs)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cs)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,C,R,N,F,k,L,I,U,D,Q;if(M>=w&&M>=S?(C=l,F=u,I=p,Q=m,l>=0?(v=c,b=h,R=f,N=d,k=x,L=g,U=_,D=y):(v=h,b=c,R=d,N=f,k=g,L=x,U=y,D=_)):w>=S?(C=c,F=f,I=x,Q=_,c>=0?(v=h,b=l,R=d,N=u,k=g,L=p,U=y,D=m):(v=l,b=h,R=u,N=d,k=p,L=g,U=m,D=y)):(C=h,F=d,I=g,Q=y,h>=0?(v=l,b=c,R=u,N=f,k=p,L=x,U=m,D=_):(v=c,b=l,R=f,N=u,k=x,L=p,U=_,D=m)),C===0)return null;let W=v/C,G=b/C,j=1/C,X=R-W*F,nt=N-G*F,V=k-W*I,lt=L-G*I,gt=U-W*Q,ut=D-G*Q,pt=gt*lt-ut*V,Lt=X*ut-nt*gt,Gt=V*nt-lt*X;if(i){if(pt<0||Lt<0||Gt<0)return null}else if((pt<0||Lt<0||Gt<0)&&(pt>0||Lt>0||Gt>0))return null;let zt=pt+Lt+Gt;if(zt===0)return null;let Kt=j*(pt*F+Lt*I+Gt*Q);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hs=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},G0=new ge,br=new Ns,$h=new En,V0=new A,Zh=new A,Jh=new A,Kh=new A,sp=new A,Qh=new A,W0=new A,jh=new A,tn=class extends Ve{constructor(t=new Re,e=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Qh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(sp.fromBufferAttribute(u,t),a?Qh.addScaledVector(sp,h):Qh.addScaledVector(sp.sub(e),h))}e.add(Qh)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$h.copy(n.boundingSphere),$h.applyMatrix4(r),br.copy(t.ray).recast(t.near),!($h.containsPoint(br.origin)===!1&&(br.intersectSphere($h,V0)===null||br.origin.distanceToSquared(V0)>(t.far-t.near)**2))&&(G0.copy(r).invert(),br.copy(t.ray).applyMatrix4(G0),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let S=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);i=tu(this,m,t,n,c,h,u,S,v,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);i=tu(this,a,t,n,c,h,u,_,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let S=M,v=M+1,b=M+2;i=tu(this,m,t,n,c,h,u,S,v,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,M=g+2;i=tu(this,a,t,n,c,h,u,_,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function sy(s,t,e,n,i,r,a,o){let l;if(t.side===qn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ji,o),l===null)return null;jh.copy(o),jh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(jh);return c<e.near||c>e.far?null:{distance:c,point:jh.clone(),object:s}}function tu(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Zh),s.getVertexPosition(l,Jh),s.getVertexPosition(c,Kh);let h=sy(s,t,e,n,Zh,Jh,Kh,W0);if(h){let u=new A;Xi.getBarycoord(W0,Zh,Jh,Kh,u),i&&(h.uv=Xi.getInterpolatedAttribute(i,o,l,c,u,new mt)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,o,l,c,u,new mt)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};Xi.getNormal(Zh,Jh,Kh,f.normal),h.face=f,h.barycoord=u}return h}var jo=new Oe,X0=new Oe,q0=new Oe,ry=new Oe,Y0=new ge,eu=new A,rp=new En,$0=new ge,ap=new Ns,bl=class extends tn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eu),this.boundingBox.expandByPoint(eu)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eu),this.boundingSphere.expandByPoint(eu)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rp.copy(this.boundingSphere),rp.applyMatrix4(i),t.ray.intersectsSphere(rp)!==!1&&($0.copy(i).invert(),ap.copy(t.ray).applyMatrix4($0),!(this.boundingBox!==null&&ap.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ap)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Oe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;X0.fromBufferAttribute(i.attributes.skinIndex,t),q0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(jo.copy(e),e.set(0,0,0,0)):(jo.set(e.x,e.y,e.z,1),e.set(0,0,0)),jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=q0.getComponent(r);if(a!==0){let o=X0.getComponent(r);Y0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ry.copy(jo).applyMatrix4(Y0),a)}}return e.isVector4&&(e.w=jo.w),e.applyMatrix4(this.bindMatrixInverse)}},Xa=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kn=class extends xn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=gn,h=gn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Z0=new ge,ay=new ge,wl=class s{constructor(t=[],e=[]){this.uuid=Fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ge;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ay;Z0.multiplyMatrices(o,e[r]),Z0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Kn(e,t,t,Qn,Wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ht("Skeleton: No bone found with UUID:",r),a=new Xa),this.bones.push(a),this.boneInverses.push(new ge().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},Us=class extends je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ea=new ge,J0=new ge,nu=[],K0=new fn,oy=new ge,tl=new tn,el=new En,Tl=class extends tn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,oy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),K0.copy(t.boundingBox).applyMatrix4(Ea),this.boundingBox.union(K0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),el.copy(t.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(el)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),t.ray.intersectsSphere(el)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ea),J0.multiplyMatrices(n,Ea),tl.matrixWorld=J0,tl.raycast(t,nu);for(let a=0,o=nu.length;a<o;a++){let l=nu[a];l.instanceId=r,l.object=this,e.push(l)}nu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(i*this.count),i,this.count,Tc,Wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wr=new En,ly=new mt(.5,.5),iu=new A,us=class{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,d-h,m-p,w-_).normalize(),i[1].setComponents(c+a,d+h,m+p,w+_).normalize(),i[2].setComponents(c+o,d+u,m+x,w+y).normalize(),i[3].setComponents(c-o,d-u,m-x,w-y).normalize(),n)i[4].setComponents(l,f,g,M).normalize(),i[5].setComponents(c-l,d-f,m-g,w-M).normalize();else if(i[4].setComponents(c-l,d-f,m-g,w-M).normalize(),e===oi)i[5].setComponents(c+l,d+f,m+g,w+M).normalize();else if(e===js)i[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=ly.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(iu.x=i.normal.x>0?t.max.x:t.min.x,iu.y=i.normal.y>0?t.max.y:t.min.y,iu.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(iu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Q0=new ge,qa=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Q0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new us),n[i].setFromProjectionMatrix(Q0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new us),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function op(s,t){return s-t}function cy(s,t){return s.z-t.z}function hy(s,t){return t.z-s.z}var Sp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},si=new ge,uy=new kt(1,1,1),fy=new us,dy=new qa,su=new fn,Tr=new En,lp=new A,j0=new A,tg=new A,py=new A,cp=new Sp,Gn=new tn,ru=[];function my(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function as(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var El=class extends tn{constructor(t,e,n=e*2,i){super(new Re,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Kn(e,t,t,Qn,Wn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Kn(e,t,t,So,Mi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Kn(e,t,t,Qn,Wn);n.colorSpace=De.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new je(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new je(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,si),this.getBoundingBoxAt(r,su).applyMatrix4(si),t.union(su)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,si),this.getBoundingSphereAt(r,Tr).applyMatrix4(si),t.union(Tr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(op),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;si.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(uy.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(op),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);my(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=t-u;for(let g=h;g<h+f;g++)p[g]=p[g]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:g}=p;x.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new fn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(lp.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new En;this.getBoundingBoxAt(t,su),su.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),lp.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(lp))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(op);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);as(this._multiDrawCounts,i),as(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);as(this._mergedDrawCounts,a),as(this._mergedDrawStarts,o),as(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),as(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),as(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),as(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Re,this._initializeGeometry(r));let a=this.geometry;r.index&&as(r.index.array,a.index.array);for(let o in r.attributes)as(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Gn.material=this.material,Gn.geometry.index=a.index,Gn.geometry.attributes=a.attributes,Gn.geometry.boundingBox===null&&(Gn.geometry.boundingBox=new fn),Gn.geometry.boundingSphere===null&&(Gn.geometry.boundingSphere=new En);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Gn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Gn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Gn.geometry.boundingBox),this.getBoundingSphereAt(c,Gn.geometry.boundingSphere),Gn.raycast(t,ru);for(let u=0,f=ru.length;u<f;u++){let d=ru[u];d.object=this,d.batchId=o,e.push(d)}ru.length=0}Gn.material=null,Gn.geometry.index=null,Gn.geometry.attributes={},Gn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,x=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,_=t.isArrayCamera?dy:fy;x&&(t.isArrayCamera?_.setFromArrayCamera(t):(si.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(si,t.coordinateSystem,t.reversedDepth)));let y=0,M=0;if(this.sortObjects){si.copy(this.matrixWorld).invert(),j0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(si),tg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(si);for(let v=0,b=l.length;v<b;v++)if(l[v].visible&&l[v].active){let C=l[v].geometryIndex;this.getMatrixAt(v,si),this.getBoundingSphereAt(C,Tr).applyMatrix4(si);let R=!1;if(x&&(R=!_.intersectsSphere(Tr)),!R){let N=p[C],F=py.subVectors(Tr.center,j0).dot(tg);cp.push(N.start,N.count,F,v)}}let w=cp.list,S=this.customSort;S===null?w.sort(n.transparent?hy:cy):S.call(this,w,t);for(let v=0,b=w.length;v<b;v++){let C=w[v],R=C.start*a*o,N=C.count*o;i==="merged"?M>0&&u[M-1]===R&&f[M-1]===N?d[M-1]++:(u[M]=R,f[M]=N,d[M]=1,M++):(c[y]=R,h[y]=N),m[y]=C.index,y++}cp.reset()}else for(let w=0,S=l.length;w<S;w++)if(l[w].visible&&l[w].active){let v=l[w].geometryIndex,b=!1;if(x&&(this.getMatrixAt(w,si),this.getBoundingSphereAt(v,Tr).applyMatrix4(si),b=!_.intersectsSphere(Tr)),!b){let C=p[v],R=C.start*a*o,N=C.count*o;i==="merged"?M>0&&u[M-1]===R&&f[M-1]===N?d[M-1]++:(u[M]=R,f[M]=N,d[M]=1,M++):(c[y]=R,h[y]=N),m[y]=w,y++}}g.needsUpdate=!0,this._multiDrawCount=y,this._mergedDrawCount=M,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},On=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fu=new A,Ou=new A,eg=new ge,nl=new Ns,au=new En,hp=new A,ng=new A,Yi=class extends Ve{constructor(t=new Re,e=new On){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Fu.fromBufferAttribute(e,i-1),Ou.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fu.distanceTo(Ou);t.setAttribute("lineDistance",new Qt(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(i),au.radius+=r,t.ray.intersectsSphere(au)===!1)return;eg.copy(i).invert(),nl.copy(t.ray).applyMatrix4(eg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),y=ou(this,t,nl,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=ou(this,t,nl,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=ou(this,t,nl,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=ou(this,t,nl,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ou(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Fu.fromBufferAttribute(o,i),Ou.fromBufferAttribute(o,r),e.distanceSqToSegment(Fu,Ou,hp,ng)>n)return;hp.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hp);if(!(c<t.near||c>t.far))return{distance:c,point:ng.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ig=new A,sg=new A,vi=class extends Yi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ig.fromBufferAttribute(e,i),sg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ig.distanceTo(sg);t.setAttribute("lineDistance",new Qt(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Al=class extends Yi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ya=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rg=new ge,bp=new Ns,lu=new En,cu=new A,Rl=class extends Ve{constructor(t=new Re,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(i),lu.radius+=r,t.ray.intersectsSphere(lu)===!1)return;rg.copy(i).invert(),bp.copy(t.ray).applyMatrix4(rg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);cu.fromBufferAttribute(u,g),ag(cu,g,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)cu.fromBufferAttribute(u,p),ag(cu,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ag(s,t,e,n,i,r,a){let o=bp.distanceSqToPoint(s);if(o<e){let l=new A;bp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Cl=class extends xn{constructor(t,e,n,i,r=ln,a=ln,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Bu=class extends Cl{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},zu=class extends xn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=gn,this.minFilter=gn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new _i(Object.assign({},t.image)),this}},Gr=class extends xn{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ku=class extends Gr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Jn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Hu=class extends Gr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,gs),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},nr=class extends xn{constructor(t=[],e=gs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends xn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gu=class extends xn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Ii=class extends xn{constructor(t,e,n=Mi,i,r,a,o=gn,l=gn,c,h=cs,u=1){if(h!==cs&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _i(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends Ii{constructor(t,e=Mi,n=gs,i,r,a=gn,o=gn,l,c=cs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Za=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ir=class s extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function p(x,g,m,_,y,M,w,S,v,b,C){let R=M/v,N=w/b,F=M/2,k=w/2,L=S/2,I=v+1,U=b+1,D=0,Q=0,W=new A;for(let G=0;G<U;G++){let j=G*N-k;for(let X=0;X<I;X++){let nt=X*R-F;W[x]=nt*_,W[g]=j*y,W[m]=L,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(X/v),u.push(1-G/b),D+=1}}for(let G=0;G<b;G++)for(let j=0;j<v;j++){let X=f+j+I*G,nt=f+j+I*(G+1),V=f+(j+1)+I*(G+1),lt=f+(j+1)+I*G;l.push(X,nt,lt),l.push(nt,V,lt),Q+=6}o.addGroup(d,Q,C),d+=Q,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pl=class s extends Re{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=i+1,g=new A,m=new A;for(let _=0;_<=p;_++){let y=0,M=0,w=0,S=0;if(_<=n){let C=_/n,R=C*Math.PI/2;M=-h-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),y=C*u}else if(_<=n+r){let C=(_-n)/r;M=-h+C*e,w=t,S=0,y=u+C*f}else{let C=(_-n-r)/n,R=C*Math.PI/2;M=h+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),y=u+f+C*u}let v=Math.max(0,Math.min(1,y/d)),b=0;_===0?b=.5/i:_===p&&(b=-.5/i);for(let C=0;C<=i;C++){let R=C/i,N=R*Math.PI*2,F=Math.sin(N),k=Math.cos(N);m.x=-w*k,m.y=M,m.z=w*F,o.push(m.x,m.y,m.z),g.set(-w*k,S,w*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+b,v)}if(_>0){let C=(_-1)*x;for(let R=0;R<i;R++){let N=C+R,F=C+R+1,k=_*x+R,L=_*x+R+1;a.push(N,F,k),a.push(F,L,k)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Il=class s extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new A,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ja=class s extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function _(){let M=new A,w=new A,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let C=[],R=b/r,N=R*(e-t)+t;for(let F=0;F<=i;F++){let k=F/i,L=k*l+o,I=Math.sin(L),U=Math.cos(L);w.x=N*I,w.y=-R*n+g,w.z=N*U,u.push(w.x,w.y,w.z),M.set(I,v,U).normalize(),f.push(M.x,M.y,M.z),d.push(k,1-R),C.push(p++)}x.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let R=x[C][b],N=x[C+1][b],F=x[C+1][b+1],k=x[C][b+1];(t>0||C!==0)&&(h.push(R,N,k),S+=3),(e>0||C!==r-1)&&(h.push(N,F,k),S+=3)}c.addGroup(m,S,0),m+=S}function y(M){let w=p,S=new mt,v=new A,b=0,C=M===!0?t:e,R=M===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let F=0;F<=i;F++){let L=F/i*l+o,I=Math.cos(L),U=Math.sin(L);v.x=C*U,v.y=g*R,v.z=C*I,u.push(v.x,v.y,v.z),f.push(0,R,0),S.x=I*.5+.5,S.y=U*.5*R+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){let k=w+F,L=N+F;M===!0?h.push(L,L+1,k):h.push(L+1,L,k),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class s extends Ja{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fs=class s extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new A,M=new A,w=new A;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],M),d(e[S+2],w),l(y,M,w,_)}function l(_,y,M,w){let S=w+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let C=_.clone().lerp(M,b/S),R=y.clone().lerp(M,b/S),N=S-b;for(let F=0;F<=N;F++)F===0&&b===S?v[b][F]=C:v[b][F]=C.clone().lerp(R,F/N)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let R=Math.floor(C/2);C%2===0?(f(v[b][R+1]),f(v[b+1][R]),f(v[b][R])):(f(v[b][R+1]),f(v[b+1][R+1]),f(v[b+1][R]))}}function c(_){let y=new A;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new A;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(M,1-w)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],w=a[_+4],S=Math.max(y,M,w),v=Math.min(y,M,w);S>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let _=new A,y=new A,M=new A,w=new A,S=new mt,v=new mt,b=new mt;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(_).add(y).add(M).divideScalar(3);let N=g(w);x(S,R+0,_,N),x(v,R+2,y,N),x(b,R+4,M,N)}}function x(_,y,M,w){w<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Dl=class s extends Fs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},hu=new A,uu=new A,up=new A,fu=new Xi,Ll=class extends Re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Lr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:g,c:m}=fu;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),fu.getNormal(up),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,M=u[_],w=u[y],S=fu[h[_]],v=fu[h[y]],b=`${M}_${w}`,C=`${w}_${M}`,R=f.get(C);R?(up.dot(R.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(v.x,v.y,v.z)),f.set(C,null)):f.has(b)||f.set(b,{index0:c[_],index1:c[y],normal:up.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:g}=p;hu.fromBufferAttribute(o,x),uu.fromBufferAttribute(o,g),d.push(hu.x,hu.y,hu.z),d.push(uu.x,uu.y,uu.z)}this.setAttribute("position",new Qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new mt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],r=[],a=[],o=new A,l=new ge;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends ci{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Vr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ym(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var og=new A,lg=new A,fp=new ym,dp=new ym,pp=new ym,Ul=class extends ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(lg.subVectors(i[0],i[1]).add(i[0]),c=lg);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(og.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=og),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),fp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),dp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),pp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(fp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),dp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),pp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(fp.calc(l),dp.calc(l),pp.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cg(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function gy(s,t){let e=1-s;return e*e*t}function xy(s,t){return 2*(1-s)*s*t}function _y(s,t){return s*s*t}function ll(s,t,e,n){return gy(s,t)+xy(s,e)+_y(s,n)}function vy(s,t){let e=1-s;return e*e*e*t}function yy(s,t){let e=1-s;return 3*e*e*s*t}function My(s,t){return 3*(1-s)*s*s*t}function Sy(s,t){return s*s*s*t}function cl(s,t,e,n,i){return vy(s,t)+yy(s,e)+My(s,n)+Sy(s,i)}var Qa=class extends ci{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cl(t,i.x,r.x,a.x,o.x),cl(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends ci{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cl(t,i.x,r.x,a.x,o.x),cl(t,i.y,r.y,a.y,o.y),cl(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends ci{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends ci{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends ci{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ll(t,i.x,r.x,a.x),ll(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends ci{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ll(t,i.x,r.x,a.x),ll(t,i.y,r.y,a.y),ll(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(cg(o,l.x,c.x,h.x,u.x),cg(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Ul,CubicBezierCurve:Qa,CubicBezierCurve3:Fl,EllipseCurve:Vr,LineCurve:ja,LineCurve3:Ol,QuadraticBezierCurve:to,QuadraticBezierCurve3:eo,SplineCurve:no}),Bl=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Vu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},fs=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ja(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new to(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Qa(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Vr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ds=class extends fs{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new fs().fromJSON(i))}return this}};function by(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Bx(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ry(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zl(r,a,e,o,l,c,0),a}function Bx(s,t,e,n,i){let r;if(i===zy(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=hg(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hg(a/n|0,s[a],s[a+1],r);return r&&io(r,r.next)&&(Hl(r),r=r.next),r}function Wr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(io(e,e.next)||un(e.prev,e,e.next)===0)){if(Hl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Ly(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ty(s,n,i,r):wy(s)){t.push(l.i,s.i,c.i),Hl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Ey(Wr(s),t),zl(s,t,e,n,i,r,2)):a===2&&Ay(s,t,e,n,i,r):zl(Wr(s),t,e,n,i,r,1);break}}}function wy(s){let t=s.prev,e=s,n=s.next;if(un(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&sl(i,o,r,l,a,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ty(s,t,e,n){let i=s.prev,r=s,a=s.next;if(un(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),m=wp(d,p,t,e,n),_=wp(x,g,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&sl(o,h,l,u,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&sl(o,h,l,u,c,f,M.x,M.y)&&un(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&sl(o,h,l,u,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&sl(o,h,l,u,c,f,M.x,M.y)&&un(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ey(s,t){let e=s;do{let n=e.prev,i=e.next.next;!io(n,i)&&kx(n,e,e.next,i)&&kl(n,i)&&kl(i,n)&&(t.push(n.i,e.i,i.i),Hl(e),Hl(e.next),e=s=i),e=e.next}while(e!==s);return Wr(e)}function Ay(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fy(a,o)){let l=Hx(a,o);a=Wr(a,a.next),l=Wr(l,l.next),zl(a,t,e,n,i,r,0),zl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ry(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Bx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Uy(c))}i.sort(Cy);for(let r=0;r<i.length;r++)e=Py(i[r],e);return e}function Cy(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Py(s,t){let e=Iy(s,t);if(!e)return t;let n=Hx(e,s);return Wr(n,n.next),Wr(e,e.next)}function Iy(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(io(s,e))return e;do{if(io(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);kl(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Dy(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Dy(s,t){return un(s.prev,s,t.prev)<0&&un(t.next,s,s.next)<0}function Ly(s,t,e,n){let i=s;do i.z===0&&(i.z=wp(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ny(i)}function Ny(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function wp(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Uy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function zx(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function sl(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&zx(s,t,e,n,i,r,a,o)}function Fy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Oy(s,t)&&(kl(s,t)&&kl(t,s)&&By(s,t)&&(un(s.prev,s,t.prev)||un(s,t.prev,t))||io(s,t)&&un(s.prev,s,s.next)>0&&un(t.prev,t,t.next)>0)}function un(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function io(s,t){return s.x===t.x&&s.y===t.y}function kx(s,t,e,n){let i=pu(un(s,t,e)),r=pu(un(s,t,n)),a=pu(un(e,n,s)),o=pu(un(e,n,t));return!!(i!==r&&a!==o||i===0&&du(s,e,t)||r===0&&du(s,n,t)||a===0&&du(e,s,n)||o===0&&du(e,t,n))}function du(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function pu(s){return s>0?1:s<0?-1:0}function Oy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&kx(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function kl(s,t){return un(s.prev,s,s.next)<0?un(s,t,s.next)>=0&&un(s,s.prev,t)>=0:un(s,t,s.prev)<0||un(s,s.next,t)<0}function By(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Hx(s,t){let e=Tp(s.i,s.x,s.y),n=Tp(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hg(s,t,e,n){let i=Tp(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Tp(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zy(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ep=class{static triangulate(t,e,n=2){return by(t,e,n)}},Ci=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ug(t),fg(n,t);let a=t.length;e.forEach(ug);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,fg(n,e[l]);let o=Ep.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ug(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fg(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Xr=class s extends Re{constructor(t=new ds([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ky,y,M=!1,w,S,v,b;if(m){y=m.getSpacedPoints(h),M=!0,f=!1;let rt=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,rt),S=new A,v=new A,b=new A}f||(g=0,d=0,p=0,x=0);let C=o.extractPoints(c),R=C.shape,N=C.holes;if(!Ci.isClockWise(R)){R=R.reverse();for(let rt=0,bt=N.length;rt<bt;rt++){let _t=N[rt];Ci.isClockWise(_t)&&(N[rt]=_t.reverse())}}function k(rt){let _t=10000000000000001e-36,Pt=rt[0];for(let ct=1;ct<=rt.length;ct++){let At=ct%rt.length,ft=rt[At],ie=ft.x-Pt.x,$t=ft.y-Pt.y,se=ie*ie+$t*$t,B=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),Ze=_t*B*B;if(se<=Ze){rt.splice(At,1),ct--;continue}Pt=ft}}k(R),N.forEach(k);let L=N.length,I=R;for(let rt=0;rt<L;rt++){let bt=N[rt];R=R.concat(bt)}function U(rt,bt,_t){return bt||re("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(bt,_t)}let D=R.length;function Q(rt,bt,_t){let Pt,ct,At,ft=rt.x-bt.x,ie=rt.y-bt.y,$t=_t.x-rt.x,se=_t.y-rt.y,B=ft*ft+ie*ie,Ze=ft*se-ie*$t;if(Math.abs(Ze)>Number.EPSILON){let pe=Math.sqrt(B),Le=Math.sqrt($t*$t+se*se),Nt=bt.x-ie/pe,qe=bt.y+ft/pe,le=_t.x-se/Le,me=_t.y+$t/Le,P=((le-Nt)*se-(me-qe)*$t)/(ft*se-ie*$t);Pt=Nt+ft*P-rt.x,ct=qe+ie*P-rt.y;let T=Pt*Pt+ct*ct;if(T<=2)return new mt(Pt,ct);At=Math.sqrt(T/2)}else{let pe=!1;ft>Number.EPSILON?$t>Number.EPSILON&&(pe=!0):ft<-Number.EPSILON?$t<-Number.EPSILON&&(pe=!0):Math.sign(ie)===Math.sign(se)&&(pe=!0),pe?(Pt=-ie,ct=ft,At=Math.sqrt(B)):(Pt=ft,ct=ie,At=Math.sqrt(B/2))}return new mt(Pt/At,ct/At)}let W=[];for(let rt=0,bt=I.length,_t=bt-1,Pt=rt+1;rt<bt;rt++,_t++,Pt++)_t===bt&&(_t=0),Pt===bt&&(Pt=0),W[rt]=Q(I[rt],I[_t],I[Pt]);let G=[],j,X=W.concat();for(let rt=0,bt=L;rt<bt;rt++){let _t=N[rt];j=[];for(let Pt=0,ct=_t.length,At=ct-1,ft=Pt+1;Pt<ct;Pt++,At++,ft++)At===ct&&(At=0),ft===ct&&(ft=0),j[Pt]=Q(_t[Pt],_t[At],_t[ft]);G.push(j),X=X.concat(j)}let nt;if(g===0)nt=Ci.triangulateShape(I,N);else{let rt=[],bt=[];for(let _t=0;_t<g;_t++){let Pt=_t/g,ct=d*Math.cos(Pt*Math.PI/2),At=p*Math.sin(Pt*Math.PI/2)+x;for(let ft=0,ie=I.length;ft<ie;ft++){let $t=U(I[ft],W[ft],At);Lt($t.x,$t.y,-ct),Pt===0&&rt.push($t)}for(let ft=0,ie=L;ft<ie;ft++){let $t=N[ft];j=G[ft];let se=[];for(let B=0,Ze=$t.length;B<Ze;B++){let pe=U($t[B],j[B],At);Lt(pe.x,pe.y,-ct),Pt===0&&se.push(pe)}Pt===0&&bt.push(se)}}nt=Ci.triangulateShape(rt,bt)}let V=nt.length,lt=p+x;for(let rt=0;rt<D;rt++){let bt=f?U(R[rt],X[rt],lt):R[rt];M?(v.copy(w.normals[0]).multiplyScalar(bt.x),S.copy(w.binormals[0]).multiplyScalar(bt.y),b.copy(y[0]).add(v).add(S),Lt(b.x,b.y,b.z)):Lt(bt.x,bt.y,0)}for(let rt=1;rt<=h;rt++)for(let bt=0;bt<D;bt++){let _t=f?U(R[bt],X[bt],lt):R[bt];M?(v.copy(w.normals[rt]).multiplyScalar(_t.x),S.copy(w.binormals[rt]).multiplyScalar(_t.y),b.copy(y[rt]).add(v).add(S),Lt(b.x,b.y,b.z)):Lt(_t.x,_t.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){let bt=rt/g,_t=d*Math.cos(bt*Math.PI/2),Pt=p*Math.sin(bt*Math.PI/2)+x;for(let ct=0,At=I.length;ct<At;ct++){let ft=U(I[ct],W[ct],Pt);Lt(ft.x,ft.y,u+_t)}for(let ct=0,At=N.length;ct<At;ct++){let ft=N[ct];j=G[ct];for(let ie=0,$t=ft.length;ie<$t;ie++){let se=U(ft[ie],j[ie],Pt);M?Lt(se.x,se.y+y[h-1].y,y[h-1].x+_t):Lt(se.x,se.y,u+_t)}}}gt(),ut();function gt(){let rt=i.length/3;if(f){let bt=0,_t=D*bt;for(let Pt=0;Pt<V;Pt++){let ct=nt[Pt];Gt(ct[2]+_t,ct[1]+_t,ct[0]+_t)}bt=h+g*2,_t=D*bt;for(let Pt=0;Pt<V;Pt++){let ct=nt[Pt];Gt(ct[0]+_t,ct[1]+_t,ct[2]+_t)}}else{for(let bt=0;bt<V;bt++){let _t=nt[bt];Gt(_t[2],_t[1],_t[0])}for(let bt=0;bt<V;bt++){let _t=nt[bt];Gt(_t[0]+D*h,_t[1]+D*h,_t[2]+D*h)}}n.addGroup(rt,i.length/3-rt,0)}function ut(){let rt=i.length/3,bt=0;pt(I,bt),bt+=I.length;for(let _t=0,Pt=N.length;_t<Pt;_t++){let ct=N[_t];pt(ct,bt),bt+=ct.length}n.addGroup(rt,i.length/3-rt,1)}function pt(rt,bt){let _t=rt.length;for(;--_t>=0;){let Pt=_t,ct=_t-1;ct<0&&(ct=rt.length-1);for(let At=0,ft=h+g*2;At<ft;At++){let ie=D*At,$t=D*(At+1),se=bt+Pt+ie,B=bt+ct+ie,Ze=bt+ct+$t,pe=bt+Pt+$t;zt(se,B,Ze,pe)}}}function Lt(rt,bt,_t){l.push(rt),l.push(bt),l.push(_t)}function Gt(rt,bt,_t){Kt(rt),Kt(bt),Kt(_t);let Pt=i.length/3,ct=_.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);jt(ct[0]),jt(ct[1]),jt(ct[2])}function zt(rt,bt,_t,Pt){Kt(rt),Kt(bt),Kt(Pt),Kt(bt),Kt(_t),Kt(Pt);let ct=i.length/3,At=_.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);jt(At[0]),jt(At[1]),jt(At[3]),jt(At[1]),jt(At[2]),jt(At[3])}function Kt(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function jt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Vu[i.type]().fromJSON(i)),new s(n,t.options)}},ky={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(f,1-p),new mt(x,1-m)]:[new mt(o,1-l),new mt(h,1-u),new mt(d,1-p),new mt(g,1-m)]}};function Hy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gl=class s extends Fs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Vl=class s extends Re{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=_e(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new A,f=new mt,d=new A,p=new A,x=new A,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*i,M=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),o.push(f.x,f.y);let v=l[3*S+0]*M,b=l[3*S+1],C=l[3*S+0]*w;c.push(v,b,C)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,w=M,S=M+t.length,v=M+t.length+1,b=M+1;r.push(w,S,b),r.push(v,b,S)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},so=class s extends Fs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Di=class s extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let y=0;y<c;y++){let M=y*u-r;p.push(M,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,M=_+c*(m+1),w=_+1+c*(m+1),S=_+1+c*m;d.push(y,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Wl=class s extends Re{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new A,p=new mt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,M=_+n+1,w=_+n+2,S=_+1;o.push(y,M,S),o.push(M,w,S)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xl=class s extends Re{constructor(t=new ds([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Ci.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Ci.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],y=_[0]+u,M=_[1]+u,w=_[2]+u;n.push(y,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gy(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Gy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ro=class s extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=a+y*o,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let C=b/e,R=i+C*r;u.x=-S*Math.cos(R),u.y=w,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],w=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&d.push(y,M,S),(m!==n-1||l<Math.PI)&&d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ql=class s extends Fs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Yl=class s extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new A,d=new A,p=new A;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let _=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,_=(i+1)*(x-1)+g-1,y=(i+1)*(x-1)+g,M=(i+1)*x+g;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},$l=class s extends Re{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new A,f=new A,d=new A,p=new A,x=new A,g=new A,m=new A;for(let y=0;y<=n;++y){let M=y/n*r*Math.PI*2;_(M,r,a,t,d),_(M+.01,r,a,t,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let w=0;w<=i;++w){let S=w/i*Math.PI*2,v=-e*Math.cos(S),b=e*Math.sin(S);u.x=d.x+(v*m.x+b*x.x),u.y=d.y+(v*m.y+b*x.y),u.z=d.z+(v*m.z+b*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(w/i)}}for(let y=1;y<=n;y++)for(let M=1;M<=i;M++){let w=(i+1)*(y-1)+(M-1),S=(i+1)*y+(M-1),v=(i+1)*y+M,b=(i+1)*(y-1)+M;o.push(w,S,b),o.push(S,v,b)}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2));function _(y,M,w,S,v){let b=Math.cos(y),C=Math.sin(y),R=w/M*y,N=Math.cos(R);v.x=S*(2+N)*.5*b,v.y=S*(2+N)*C*.5,v.z=S*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Zl=class s extends Re{constructor(t=new eo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new mt,h=new A,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){h=t.getPointAt(y/e,h);let M=a.normals[y],w=a.binormals[y];for(let S=0;S<=i;S++){let v=S/i*Math.PI*2,b=Math.sin(v),C=-Math.cos(v);l.x=C*M.x+b*w.x,l.y=C*M.y+b*w.y,l.z=C*M.z+b*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let w=(i+1)*(y-1)+(M-1),S=(i+1)*y+(M-1),v=(i+1)*y+M,b=(i+1)*(y-1)+M;p.push(w,S,b),p.push(S,v,b)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Vu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Jl=class extends Re{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new A,r=new A;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=f+d;p<x;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),dg(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),dg(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function dg(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var pg=Object.freeze({__proto__:null,BoxGeometry:ir,CapsuleGeometry:Pl,CircleGeometry:Il,ConeGeometry:Ka,CylinderGeometry:Ja,DodecahedronGeometry:Dl,EdgesGeometry:Ll,ExtrudeGeometry:Xr,IcosahedronGeometry:Gl,LatheGeometry:Vl,OctahedronGeometry:so,PlaneGeometry:Di,PolyhedronGeometry:Fs,RingGeometry:Wl,ShapeGeometry:Xl,SphereGeometry:ro,TetrahedronGeometry:ql,TorusGeometry:Yl,TorusKnotGeometry:$l,TubeGeometry:Zl,WireframeGeometry:Jl}),Kl=class extends An{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ra(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(mg(i))i.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(mg(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function $n(s){let t={};for(let e=0;e<s.length;e++){let n=ra(s[e]);for(let i in n)t[i]=n[i]}return t}function mg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Vy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mm(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Sm={clone:ra,merge:$n},Wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wy,this.fragmentShader=Xy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ra(t.uniforms),this.uniformsGroups=Vy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new be().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ao=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oo=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_s,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ql=class extends oo{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},jl=class extends An{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_s,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tc=class extends An{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new kt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_s,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ec=class extends An{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_s,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},qr=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_s,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yr=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},nc=class extends An{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new kt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_s,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},ic=class extends On{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Wi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function La(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Gx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ap(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function Vx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function qy(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Wi(u,c.times.constructor),c.values=Wi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Yy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let m=h,_=u-h;x=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*u+h,_=m+u-h;x=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),x=m.resultBuffer.slice()}l==="quaternion"&&new Fn().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let m=0;m<g;++m){let _=m*d+f;if(l==="quaternion")Fn.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_);else{let y=d-f*2;for(let M=0;M<y;++M)c.values[_+M]-=x[M]}}}return s.blendMode=jf,s}var Wu=class{static convertArray(t,e){return Wi(t,e)}static isTypedArray(t){return Px(t)}static hasTangents(t){return La(t)}static getKeyframeOrder(t){return Gx(t)}static sortedArray(t,e,n){return Ap(t,e,n)}static flattenJSON(t,e,n,i){Vx(t,e,n,i)}static subclip(t,e,n,i,r=30){return qy(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return Yy(t,e,n,i)}},Os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Js,endingEnd:Js}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ks:r=t,o=2*e-n;break;case Oa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ks:a=t,l=2*n-e;break;case Oa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+_*a[c+w]+y*a[l+w]+M*a[u+w];return r}},co=class extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},rc=class extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Os{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*f+p*2,_=u[m],y=u[m+1],M=t*f+p*2,w=h[M],S=h[M+1],v=Zy(n,e,_,w,i);r[p]=Wx(v,x,y,S,g)}return r}};function Wx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function $y(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Zy(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Wx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=$y(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wi(e,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wi(t.times,Array),values:Wi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),La(t.settings)&&(n.settings={inTangents:Wi(t.settings.inTangents,Array),outTangents:Wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case Tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;La(this.settings)&&(gg(this.settings.inTangents,t),gg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;La(this.settings)&&(xg(this.settings.inTangents,t),xg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Px(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,La(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function gg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function xg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=xl;var ps=class extends jn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Fa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}};ho.prototype.ValueTypeName="color";var $r=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}};$r.prototype.ValueTypeName="number";var oc=class extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends jn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Fa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends jn{constructor(t,e,n,i){super(t,e,n,i)}};uo.prototype.ValueTypeName="vector";var sr=class{constructor(t="",e=-1,n=[],i=sh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Ky(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Gx(l);l=Ap(l,1,h),c=Ap(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new $r(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Jy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $r;case"vector":case"vector2":case"vector3":case"vector4":return uo;case"color":return ho;case"quaternion":return Zr;case"bool":case"boolean":return ps;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ky(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Jy(s.type);if(s.times===void 0){let n=[],i=[];Vx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),La(s.settings)&&(e.settings={inTangents:Wi(s.settings.inTangents,Float32Array),outTangents:Wi(s.settings.outTangents,Float32Array)}),e}var qi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(_g(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!_g(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function _g(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bm=new fo,Bn=class{constructor(t){this.manager=t!==void 0?t:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps={},Rp=class extends Error{constructor(t,e){super(t),this.response=e}},Li=class extends Bn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=qi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ps[t]!==void 0){Ps[t].push({onLoad:e,onProgress:n,onError:i});return}Ps[t]=[],Ps[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ht("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ps[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:M})=>{if(y)m.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,v=h.length;S<v;S++){let b=h[S];b.onProgress&&b.onProgress(w)}m.enqueue(M),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Rp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{qi.add(`file:${t}`,c);let h=Ps[t];delete Ps[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ps[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ps[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xu=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Li(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):re(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=sr.parse(t[n]);e.push(i)}return e}},qu=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Gr,l=new Li(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=ln),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=ln),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},Aa=new WeakMap,rr=class extends Bn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=qi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Aa.get(a);u===void 0&&(u=[],Aa.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=za("img");function l(){h(),e&&e(this);let u=Aa.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Aa.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),qi.remove(`image:${t}`);let f=Aa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Aa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Yu=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new nr;r.colorSpace=Mn;let a=new rr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},$u=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Kn,o=new Li(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):re(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Kn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Jn,t.wrapT=e.wrapT!==void 0?e.wrapT:Jn,t.magFilter=e.magFilter!==void 0?e.magFilter:ln,t.minFilter=e.minFilter!==void 0?e.minFilter:ln,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Ui),e.mipmapCount===1&&(t.minFilter=ln),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Zu=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new xn,a=new rr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Zi=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends Zi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mp=new ge,vg=new A,yg=new A,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vg.setFromMatrixPosition(t.matrixWorld),e.position.copy(vg),yg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){mp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(mp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mu=new A,gu=new Fn,os=new A,Qr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mu,gu,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mu,gu,os.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(mu,gu,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mu,gu,os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$s=new A,Mg=new mt,Sg=new mt,on=class extends Qr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,Mg,Sg),e.subVectors(Sg,Mg)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cp=class extends Kr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ur*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},lc=class extends Zi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Pp=class extends Kr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},jr=class extends Zi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Bs=class extends Qr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ip=class extends Kr{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Ip}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},cc=class extends Zi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},hc=class extends Zi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},po=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new A)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},uc=class extends Zi{constructor(t=new po,e=1){super(void 0,e),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},bg={},fc=class s extends Bn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new Li(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):re(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Kl,SpriteMaterial:Wa,RawShaderMaterial:ao,ShaderMaterial:Xn,PointsMaterial:Ya,MeshPhysicalMaterial:Ql,MeshStandardMaterial:oo,MeshPhongMaterial:jl,MeshToonMaterial:tc,MeshNormalMaterial:ec,MeshLambertMaterial:qr,MeshDepthMaterial:Yr,MeshDistanceMaterial:lo,MeshBasicMaterial:hs,MeshMatcapMaterial:nc,LineDashedMaterial:ic,LineBasicMaterial:On,Material:An,...bg}[t],i;return n===void 0?(ls(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new An):i=new n,i}static registerMaterial(t,e){bg[t]=e}},mo=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},dc=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},pc=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Li(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):re(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let g=d.interleavedBuffers[p],m=r(d,g.buffer),_=Da(g.type,m),y=new Hr(_,g.stride);return y.uuid=g.uuid,g.usage!==void 0&&y.setUsage(g.usage),e[p]=y,y}function r(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=t.isInstancedBufferGeometry?new dc:new Re,o=t.data.index;if(o!==void 0){let d=Da(o.type,o.array);a.setIndex(new je(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);x=new er(g,p.itemSize,p.offset,p.normalized)}else{let g=Da(p.type,p.array),m=p.isInstancedBufferAttribute?Us:je;x=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],y;if(_.isInterleavedBufferAttribute){let M=i(t.data,_.data);y=new er(M,_.itemSize,_.offset,_.normalized)}else{let M=Da(_.type,_.array);y=new je(M,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),_.usage!==void 0&&y.setUsage(_.usage),_.gpuType!==void 0&&(y.gpuType=_.gpuType),x.push(y)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d];a.addGroup(x.start,x.count,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new En().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},gp={},Ju=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?mo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Li(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),re("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),re("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?mo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Li(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){gp[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new ds().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new wl().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new pc;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in pg?o=pg[l.type].fromJSON(l,e):l.type in gp?o=gp[l.type].fromJSON(l,e):Ht(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new fc;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=sr.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Da(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new fo(e);r=new rr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Kn(m.data,m.width,m.height)))}i[u.uuid]=new _i(d)}else{let d=o(u.url);i[u.uuid]=new _i(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Da(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new rr(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Kn(p.data,p.width,p.height)))}n[l.uuid]=new _i(h)}else{let h=await r(l.url);n[l.uuid]=new _i(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Ht("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Ht('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Ht("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new nr,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Kn:h=new xn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Qy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],wg),h.wrapT=n(o.wrap[1],wg)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Tg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Tg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&Ht("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p];n[g]===void 0&&Ht("ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&Ht("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&Ht("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new kr,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new kt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new yl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new vl(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new on(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new Bs(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new cc(t.color,t.intensity);break;case"DirectionalLight":a=new ar(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new jr(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new hc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new lc(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Jr(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new po().fromArray(t.sh);a=new uc(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new bl(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new tn(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new Tl(h,u,d),a.instanceMatrix=new Us(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new Us(new Float32Array(x.array),x.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new El(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new fn().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new En().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds,a._availableGeometryIds=t.availableGeometryIds,a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new En().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new fn().fromJSON(t.boundingBox));break;case"LOD":a=new Sl;break;case"Line":a=new Yi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Al(o(t.geometry),l(t.material));break;case"LineSegments":a=new vi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Rl(o(t.geometry),l(t.material));break;case"Sprite":a=new Ml(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new en;break;case"Bone":a=new Xa;break;default:a=new Ve}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new A().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Ht("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Ve}})}},Qy={UVMapping:Mc,CubeReflectionMapping:gs,CubeRefractionMapping:hr,EquirectangularReflectionMapping:vo,EquirectangularRefractionMapping:yo},wg={RepeatWrapping:Ls,ClampToEdgeWrapping:Jn,MirroredRepeatWrapping:Ua},Tg={NearestFilter:gn,NearestMipmapNearestFilter:qf,NearestMipmapLinearFilter:ia,LinearFilter:ln,LinearMipmapNearestFilter:Mo,LinearMipmapLinearFilter:Ui},xp=new WeakMap,Ku=class extends Bn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ht("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ht("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=qi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{xp.has(a)===!0?(i&&i(xp.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),xp.set(l,c),qi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});qi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xu,go=class{static getContext(){return xu===void 0&&(xu=new(window.AudioContext||window.webkitAudioContext)),xu}static setContext(t){xu=t}},Qu=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Li(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=go.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):re(l),r.manager.itemError(t)}}},Eg=new ge,Ag=new ge,Er=new ge,ju=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new on,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new on,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Er.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(Lr*e.fov*.5)/e.zoom,o,l;Ag.elements[12]=-i,Eg.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,Er.elements[0]=2*e.near/(l-o),Er.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Er),o=-a*e.aspect-r,l=a*e.aspect-r,Er.elements[0]=2*e.near/(l-o),Er.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Er)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Ag),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Eg),this.cameraR.matrixWorldNeedsUpdate=!0}},Ra=-90,Ca=1,ta=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Ra,Ca,t,e);i.layers=this.layers,this.add(i);let r=new on(Ra,Ca,t,e);r.layers=this.layers,this.add(r);let a=new on(Ra,Ca,t,e);a.layers=this.layers,this.add(a);let o=new on(Ra,Ca,t,e);o.layers=this.layers,this.add(o);let l=new on(Ra,Ca,t,e);l.layers=this.layers,this.add(l);let c=new on(Ra,Ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},gc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=jy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function jy(){this._document.hidden===!1&&this.reset()}var Ar=new A,_p=new Fn,tM=new A,Rr=new A,Cr=new A,tf=class extends Ve{constructor(){super(),this.type="AudioListener",this.context=go.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new gc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ar,_p,tM),Rr.set(0,0,-1).applyQuaternion(_p),Cr.set(0,1,0).applyQuaternion(_p),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Ar.x,n),e.positionY.linearRampToValueAtTime(Ar.y,n),e.positionZ.linearRampToValueAtTime(Ar.z,n),e.forwardX.linearRampToValueAtTime(Rr.x,n),e.forwardY.linearRampToValueAtTime(Rr.y,n),e.forwardZ.linearRampToValueAtTime(Rr.z,n),e.upX.linearRampToValueAtTime(Cr.x,n),e.upY.linearRampToValueAtTime(Cr.y,n),e.upZ.linearRampToValueAtTime(Cr.z,n)}else e.setPosition(Ar.x,Ar.y,Ar.z),e.setOrientation(Rr.x,Rr.y,Rr.z,Cr.x,Cr.y,Cr.z)}},xc=class extends Ve{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Ht("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ht("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ht("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Ht("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Ht("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ht("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Ht("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Ht("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Pr=new A,Rg=new Fn,eM=new A,Ir=new A,ef=class extends xc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Pr,Rg,eM),Ir.set(0,0,1).applyQuaternion(Rg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Pr.x,n),e.positionY.linearRampToValueAtTime(Pr.y,n),e.positionZ.linearRampToValueAtTime(Pr.z,n),e.orientationX.linearRampToValueAtTime(Ir.x,n),e.orientationY.linearRampToValueAtTime(Ir.y,n),e.orientationZ.linearRampToValueAtTime(Ir.z,n)}else e.setPosition(Pr.x,Pr.y,Pr.z),e.setOrientation(Ir.x,Ir.y,Ir.z)}},nf=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},_c=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Fn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;Fn.multiplyQuaternionsFlat(t,a,t,e,t,n),Fn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},wm="\\[\\]\\.:\\/",nM=new RegExp("["+wm+"]","g"),Tm="[^"+wm+"]",iM="[^"+wm.replace("\\.","")+"]",sM=/((?:WC+[\/:])*)/.source.replace("WC",Tm),rM=/(WCOD+)?/.source.replace("WCOD",iM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tm),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tm),lM=new RegExp("^"+sM+rM+aM+oM+"$"),cM=["material","materials","bones","map"],Dp=class{constructor(t,e,n){let i=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nM,"")}static parseTrackName(t){let e=lM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Dp;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Fi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let x=0,g=a;x!==g;++x)r[x].push(new $e(f,n[x],i[x]))}else if(p<c){o=t[p];let x=--c,g=t[x];e[g.uuid]=p,t[p]=g,e[d]=x,t[x]=f;for(let m=0,_=a;m!==_;++m){let y=r[m],M=y[x],w=y[p];y[p]=M,w===void 0&&(w=new $e(f,n[m],i[m])),y[x]=w}}else t[p]!==o&&re("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],g=x[u],m=x[h];x[h]=g,x[u]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],p=--a,x=t[p];u!==f&&(e[d.uuid]=u),t[u]=d,f!==p&&(e[x.uuid]=f),t[f]=x,t.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],y=_[f],M=_[p];_[u]=y,_[f]=M,_.pop()}}else{let f=--a,d=t[f];u!==f&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new $e(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},vc=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Js,endingEnd:Js};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=am,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case jf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case sh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===om;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===rm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Ks,i.endingEnd=Ks):(t?i.endingStart=this.zeroSlopeAtStart?Ks:Js:i.endingStart=Oa,e?i.endingEnd=this.zeroSlopeAtEnd?Ks:Js:i.endingEnd=Oa)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},hM=new Float32Array(1),rf=class extends li{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new _c($e.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new co(new Float32Array(2),new Float32Array(2),1,hM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?sr.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=sh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new vc(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?sr.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},af=class extends Ha{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Or(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},of=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},uM=0,lf=class extends li{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:uM++}),this.name="",this.usage=rh,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},cf=class extends Hr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},hf=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Cg=new ge,or=class{constructor(t,e,n=0,i=1/0){this.ray=new Ns(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cg),this}intersectObject(t,e=!0,n=[]){return Lp(t,this,n,e),n.sort(Pg),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Lp(t[i],this,n,e);return n.sort(Pg),n}};function Pg(s,t){return s.distance-t.distance}function Lp(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Lp(r[a],t,e,!0)}}var uf=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ht("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},ff=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},df=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},pf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},Ig=new mt,yc=class{constructor(t=new mt(1/0,1/0),e=new mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ig.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ig).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dg=new A,_u=new A,Pa=new A,Ia=new A,vp=new A,fM=new A,dM=new A,mf=class{constructor(t=new A,e=new A){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Dg.subVectors(t,this.start),_u.subVectors(this.end,this.start);let n=_u.dot(_u);if(n===0)return 0;let r=_u.dot(Dg)/n;return e&&(r=_e(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=fM,n=dM){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Pa.subVectors(c,o),Ia.subVectors(h,l),vp.subVectors(o,l);let u=Pa.dot(Pa),f=Ia.dot(Ia),d=Ia.dot(vp);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=d/f,a=_e(a,0,1);else{let p=Pa.dot(vp);if(f<=i)a=0,r=_e(-p/u,0,1);else{let x=Pa.dot(Ia),g=u*f-x*x;g!==0?r=_e((x*d-p*f)/g,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=_e(-p/u,0,1)):a>1&&(a=1,r=_e((x-p)/u,0,1))}}return e.copy(o).addScaledVector(Pa,r),n.copy(l).addScaledVector(Ia,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Lg=new A,gf=class extends Ve{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Re,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Qt(i,3));let r=new On({fog:!1,toneMapped:!1});this.cone=new vi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Lg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Lg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Zs=new A,vu=new ge,yp=new ge,xf=class extends vi{constructor(t){let e=Xx(t),n=new Re,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Qt(i,3)),n.setAttribute("color",new Qt(r,3));let a=new On({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new kt(255),l=new kt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");yp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(vu.multiplyMatrices(yp,o.matrixWorld),Zs.setFromMatrixPosition(vu),i.setXYZ(a,Zs.x,Zs.y,Zs.z),vu.multiplyMatrices(yp,o.parent.matrixWorld),Zs.setFromMatrixPosition(vu),i.setXYZ(a+1,Zs.x,Zs.y,Zs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Xx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...Xx(s.children[e]));return t}var _f=class extends tn{constructor(t,e,n){let i=new ro(e,4,2),r=new hs({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},pM=new A,Ng=new kt,Ug=new kt,vf=class extends Ve{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new so(e);i.rotateY(Math.PI*.5),this.material=new hs({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new je(a,3)),this.add(new tn(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Ng.copy(this.light.color),Ug.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Ng:Ug;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(pM.setFromMatrixPosition(this.light.matrixWorld).negate())}},yf=class extends vi{constructor(t=10,e=10,n=4473924,i=8947848){n=new kt(n),i=new kt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=e;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Re;h.setAttribute("position",new Qt(l,3)),h.setAttribute("color",new Qt(c,3));let u=new On({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Mf=class extends vi{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new kt(r),a=new kt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,p);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d;o.push(g,0,m),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d,o.push(g,0,m),l.push(f.r,f.g,f.b)}}let c=new Re;c.setAttribute("position",new Qt(o,3)),c.setAttribute("color",new Qt(l,3));let h=new On({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Fg=new A,yu=new A,Og=new A,Sf=class extends Ve{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Re;i.setAttribute("position",new Qt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new On({fog:!1,toneMapped:!1});this.lightPlane=new Yi(i,r),this.add(this.lightPlane),i=new Re,i.setAttribute("position",new Qt([0,0,0,0,0,1],3)),this.targetLine=new Yi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Fg.setFromMatrixPosition(this.light.matrixWorld),yu.setFromMatrixPosition(this.light.target.matrixWorld),Og.subVectors(yu,Fg),this.lightPlane.lookAt(yu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(yu),this.targetLine.scale.z=Og.length()}},Mu=new A,mn=new Qr,bf=class extends vi{constructor(t){let e=new Re,n=new On({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new Qt(i,3)),e.setAttribute("color",new Qt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new kt(16755200),h=new kt(16711680),u=new kt(43775),f=new kt(16777215),d=new kt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(mn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===oi)r=-1,a=1;else if(this.camera.coordinateSystem===js)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);yn("c",e,t,mn,0,0,r),yn("t",e,t,mn,0,0,a),yn("n1",e,t,mn,-n,-i,r),yn("n2",e,t,mn,n,-i,r),yn("n3",e,t,mn,-n,i,r),yn("n4",e,t,mn,n,i,r),yn("f1",e,t,mn,-n,-i,a),yn("f2",e,t,mn,n,-i,a),yn("f3",e,t,mn,-n,i,a),yn("f4",e,t,mn,n,i,a),yn("u1",e,t,mn,n*.7,i*1.1,r),yn("u2",e,t,mn,-n*.7,i*1.1,r),yn("u3",e,t,mn,0,i*2,r),yn("cf1",e,t,mn,-n,0,a),yn("cf2",e,t,mn,n,0,a),yn("cf3",e,t,mn,0,-i,a),yn("cf4",e,t,mn,0,i,a),yn("cn1",e,t,mn,-n,0,r),yn("cn2",e,t,mn,n,0,r),yn("cn3",e,t,mn,0,-i,r),yn("cn4",e,t,mn,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function yn(s,t,e,n,i,r,a){Mu.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Mu.x,Mu.y,Mu.z)}}var Su=new fn,wf=class extends vi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Re;r.setIndex(new je(n,1)),r.setAttribute("position",new je(i,3)),super(r,new On({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Su.setFromObject(this.object),Su.isEmpty())return;let t=Su.min,e=Su.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Tf=class extends vi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Re;r.setIndex(new je(n,1)),r.setAttribute("position",new Qt(i,3)),super(r,new On({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ef=class extends Yi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Re;a.setAttribute("position",new Qt(r,3)),a.computeBoundingSphere(),super(a,new On({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Re;l.setAttribute("position",new Qt(o,3)),l.computeBoundingSphere(),this.add(new tn(l,new hs({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Bg=new A,bu,Mp,Af=class extends Ve{constructor(t=new A(0,0,1),e=new A(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",bu===void 0&&(bu=new Re,bu.setAttribute("position",new Qt([0,0,0,0,1,0],3)),Mp=new Ka(.5,1,5,1),Mp.translate(0,-.5,0)),this.position.copy(e),this.line=new Yi(bu,new On({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new tn(Mp,new hs({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Bg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Bg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Rf=class extends vi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Re;i.setAttribute("position",new Qt(e,3)),i.setAttribute("color",new Qt(n,3));let r=new On({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new kt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Cf=class{constructor(){this.type="ShapePath",this.color=new kt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new fs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new mt);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],g=l[(p+1)%d];if(x.y>u!=g.y>u){let m=x.x+(u-x.y)*(g.x-x.x)/(g.y-x.y);f.push(m)}}return f.length>1&&(f.sort((p,x)=>p-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ht('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ci.area(c);if(h===0)continue;let u=new yc;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ds;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new fs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Pf=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function mM(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function gM(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function xM(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function rd(s,t,e,n){let i=_M(n);switch(e){case Kf:return s*t;case Tc:return s*t/i.components*i.byteLength;case So:return s*t/i.components*i.byteLength;case zs:return s*t*2/i.components*i.byteLength;case Ec:return s*t*2/i.components*i.byteLength;case Qf:return s*t*3/i.components*i.byteLength;case Qn:return s*t*4/i.components*i.byteLength;case Ac:return s*t*4/i.components*i.byteLength;case bo:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(s,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(s,8)*Math.max(t,8)/2;case Dc:case Lc:case Uc:case Fc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nc:case Ao:case Oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Qc:case jc:case th:return Math.ceil(s/4)*Math.ceil(t/4)*16;case eh:case nh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ro:case ih:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _M(s){switch(s){case ti:case Yf:return{byteLength:1,components:1};case sa:case $f:case hi:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case Mi:case Sc:case Wn:return{byteLength:4,components:1};case Zf:case Jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var If=class{static contain(t,e){return mM(t,e)}static cover(t,e){return gM(t,e)}static fill(t){return xM(t)}static getByteLength(t,e,n,i){return rd(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function d_(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vM(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var yM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,SM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,AM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,CM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,LM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,NM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,VM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,WM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$M=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZM="gl_FragColor = linearToOutputTexel( gl_FragColor );",JM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,QM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,oS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,uS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_S=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,SS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ES=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,CS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,FS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,BS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,GS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,VS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$S=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ZS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,s1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,E1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,A1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,R1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,N1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,k1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,W1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ee={alphahash_fragment:yM,alphahash_pars_fragment:MM,alphamap_fragment:SM,alphamap_pars_fragment:bM,alphatest_fragment:wM,alphatest_pars_fragment:TM,aomap_fragment:EM,aomap_pars_fragment:AM,batching_pars_vertex:RM,batching_vertex:CM,begin_vertex:PM,beginnormal_vertex:IM,bsdfs:DM,iridescence_fragment:LM,bumpmap_pars_fragment:NM,clipping_planes_fragment:UM,clipping_planes_pars_fragment:FM,clipping_planes_pars_vertex:OM,clipping_planes_vertex:BM,color_fragment:zM,color_pars_fragment:kM,color_pars_vertex:HM,color_vertex:GM,common:VM,defaultnormal_vertex:WM,displacementmap_pars_vertex:XM,displacementmap_vertex:qM,emissivemap_fragment:YM,emissivemap_pars_fragment:$M,colorspace_fragment:ZM,colorspace_pars_fragment:JM,envmap_fragment:KM,envmap_common_pars_fragment:QM,envmap_pars_fragment:jM,envmap_pars_vertex:tS,envmap_physical_pars_fragment:uS,envmap_vertex:eS,fog_vertex:nS,fog_pars_vertex:iS,fog_fragment:sS,fog_pars_fragment:rS,gradientmap_pars_fragment:aS,lightmap_pars_fragment:oS,lights_lambert_fragment:lS,lights_lambert_pars_fragment:cS,lights_pars_begin:hS,lights_toon_fragment:fS,lights_toon_pars_fragment:dS,lights_phong_fragment:pS,lights_phong_pars_fragment:mS,lights_physical_fragment:gS,lights_physical_pars_fragment:xS,lights_fragment_begin:_S,lights_fragment_maps:vS,lights_fragment_end:yS,lightprobes_pars_fragment:MS,logdepthbuf_fragment:SS,logdepthbuf_pars_fragment:bS,logdepthbuf_pars_vertex:wS,logdepthbuf_vertex:TS,map_fragment:ES,map_pars_fragment:AS,map_particle_fragment:RS,map_particle_pars_fragment:CS,metalnessmap_fragment:PS,metalnessmap_pars_fragment:IS,morphinstance_vertex:DS,morphcolor_vertex:LS,morphnormal_vertex:NS,morphtarget_pars_vertex:US,morphtarget_vertex:FS,normal_fragment_begin:OS,normal_fragment_maps:BS,normal_pars_fragment:zS,normal_pars_vertex:kS,normal_vertex:HS,normalmap_pars_fragment:GS,clearcoat_normal_fragment_begin:VS,clearcoat_normal_fragment_maps:WS,clearcoat_pars_fragment:XS,iridescence_pars_fragment:qS,opaque_fragment:YS,packing:$S,premultiplied_alpha_fragment:ZS,project_vertex:JS,dithering_fragment:KS,dithering_pars_fragment:QS,roughnessmap_fragment:jS,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:l1,specularmap_fragment:c1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:_1,background_vert:v1,background_frag:y1,backgroundCube_vert:M1,backgroundCube_frag:S1,cube_vert:b1,cube_frag:w1,depth_vert:T1,depth_frag:E1,distance_vert:A1,distance_frag:R1,equirect_vert:C1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:D1,meshbasic_vert:L1,meshbasic_frag:N1,meshlambert_vert:U1,meshlambert_frag:F1,meshmatcap_vert:O1,meshmatcap_frag:B1,meshnormal_vert:z1,meshnormal_frag:k1,meshphong_vert:H1,meshphong_frag:G1,meshphysical_vert:V1,meshphysical_frag:W1,meshtoon_vert:X1,meshtoon_frag:q1,points_vert:Y1,points_frag:$1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:K1,sprite_frag:Q1},Yt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ki={basic:{uniforms:$n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:$n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:$n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:$n([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:$n([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:$n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:$n([Yt.points,Yt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:$n([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:$n([Yt.common,Yt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:$n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:$n([Yt.sprite,Yt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:$n([Yt.common,Yt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:$n([Yt.lights,Yt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ki.physical={uniforms:$n([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var ad={r:0,b:0,g:0},j1=new ge,p_=new be;p_.set(-1,0,0,0,1,0,0,0,1);function tb(s,t,e,n,i,r){let a=new kt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(_){let y=!1,M=d(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new tn(new ir(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ra(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(p_),c.material.toneMapped=De.getTransfer(M.colorSpace)!==Xe,(h!==M||u!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new tn(new Di(2,2),new Xn({name:"BackgroundMaterial",uniforms:ra(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=De.getTransfer(M.colorSpace)!==Xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(ad,Mm(s)),e.buffers.color.setClear(ad.r,ad.g,ad.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:x,dispose:m}}function eb(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(N,F,k,L,I){let U=!1,D=u(N,L,k,F);r!==D&&(r=D,c(r.object)),U=d(N,L,k,I),U&&p(N,L,k,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(N,F,k,L),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,k,L){let I=L.wireframe===!0,U=n[F.id];U===void 0&&(U={},n[F.id]=U);let D=N.isInstancedMesh===!0?N.id:0,Q=U[D];Q===void 0&&(Q={},U[D]=Q);let W=Q[k.id];W===void 0&&(W={},Q[k.id]=W);let G=W[I];return G===void 0&&(G=f(l()),W[I]=G),G}function f(N){let F=[],k=[],L=[];for(let I=0;I<e;I++)F[I]=0,k[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:L,object:N,attributes:{},index:null}}function d(N,F,k,L){let I=r.attributes,U=F.attributes,D=0,Q=k.getAttributes();for(let W in Q)if(Q[W].location>=0){let j=I[W],X=U[W];if(X===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),j===void 0||j.attribute!==X||X&&j.data!==X.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function p(N,F,k,L){let I={},U=F.attributes,D=0,Q=k.getAttributes();for(let W in Q)if(Q[W].location>=0){let j=U[W];j===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let X={};X.attribute=j,j&&j.data&&(X.data=j.data),I[W]=X,D++}r.attributes=I,r.attributesNum=D,r.index=L}function x(){let N=r.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){let k=r.newAttributes,L=r.enabledAttributes,I=r.attributeDivisors;k[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),I[N]!==F&&(s.vertexAttribDivisor(N,F),I[N]=F)}function _(){let N=r.newAttributes,F=r.enabledAttributes;for(let k=0,L=F.length;k<L;k++)F[k]!==N[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function y(N,F,k,L,I,U,D){D===!0?s.vertexAttribIPointer(N,F,k,I,U):s.vertexAttribPointer(N,F,k,L,I,U)}function M(N,F,k,L){x();let I=L.attributes,U=k.getAttributes(),D=F.defaultAttributeValues;for(let Q in U){let W=U[Q];if(W.location>=0){let G=I[Q];if(G===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let j=G.normalized,X=G.itemSize,nt=t.get(G);if(nt===void 0)continue;let V=nt.buffer,lt=nt.type,gt=nt.bytesPerElement,ut=lt===s.INT||lt===s.UNSIGNED_INT||G.gpuType===Sc;if(G.isInterleavedBufferAttribute){let pt=G.data,Lt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Gt=G.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let zt=0;zt<W.locationSize;zt++)g(W.location+zt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let zt=0;zt<W.locationSize;zt++)y(W.location+zt,X/W.locationSize,lt,j,Lt*gt,(Gt+X/W.locationSize*zt)*gt,ut)}else{if(G.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt,G.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let pt=0;pt<W.locationSize;pt++)y(W.location+pt,X/W.locationSize,lt,j,X*gt,X/W.locationSize*pt*gt,ut)}}else if(D!==void 0){let j=D[Q];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(W.location,j);break;case 3:s.vertexAttrib3fv(W.location,j);break;case 4:s.vertexAttrib4fv(W.location,j);break;default:s.vertexAttrib1fv(W.location,j)}}}}_()}function w(){C();for(let N in n){let F=n[N];for(let k in F){let L=F[k];for(let I in L){let U=L[I];for(let D in U)h(U[D].object),delete U[D];delete L[I]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let k in F){let L=F[k];for(let I in L){let U=L[I];for(let D in U)h(U[D].object),delete U[D];delete L[I]}}delete n[N.id]}function v(N){for(let F in n){let k=n[F];for(let L in k){let I=k[L];if(I[N.id]===void 0)continue;let U=I[N.id];for(let D in U)h(U[D].object),delete U[D];delete I[N.id]}}}function b(N){for(let F in n){let k=n[F],L=N.isInstancedMesh===!0?N.id:0,I=k[L];if(I!==void 0){for(let U in I){let D=I[U];for(let Q in D)h(D[Q].object),delete D[Q];delete I[U]}delete k[L],Object.keys(k).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function nb(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ib(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Qn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ti&&v!==Wn&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:S}}function sb(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ai,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(p,f,y,d);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Po=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ir(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:lr});r.uniforms.tEquirect.value=e;let a=new tn(i,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=ln),new ta(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},qx=256,rb=3,ab=20,m_=256,g_=16,ob=3,lb=new A,cb=new kt,lh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new tn(new ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=lb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(cb));let g=new ta(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$x(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qx,vm(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===hr?this._setSize(t.image.length===0?qx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yx(t,!1,!1),n=Math.log2(t)-rb;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yx(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gs||t.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zx()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$x()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hb(),this._integrationMaterial=ub());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/g_);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ob)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(m_*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Yx(s,t,e){return new Po(s,{minFilter:Ui,generateMipmaps:t,type:hi,colorSpace:Qs,depthBuffer:e})}function hh(s,t,e){return new Xn({name:s,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:qn,blending:lr,depthTest:!1,depthWrite:!1})}function hb(){return hh("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ub(){return hh("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fb(){return hh("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ab}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $x(){return hh("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zx(){return hh("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function db(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===vo||d===yo)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Po(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===vo||d===yo,x=d===gs||d===hr;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new lh(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new lh(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===vo?f.mapping=gs:d===yo&&(f.mapping=hr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function pb(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ls("WebGLRenderer: "+n+" extension not supported."),i}}}function mb(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?Va:Ga,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let v=x.array;m=x.version;for(let b=0,C=0;b<_;b+=3){let R=v[b+0],N=v[b+1],F=v[b+2];w[C++]=R,w[C++]=N,w[C++]=N,w[C++]=F,w[C++]=F,w[C++]=R}}else{m=g.version;for(let v=0,b=0;v<_;v+=3){let C=v+0,R=v+1,N=v+2;w[b++]=C,w[b++]=R,w[b++]=R,w[b++]=N,w[b++]=N,w[b++]=C}}M.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function gb(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _b(s,t,e){let n=new WeakMap,i=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*u),v=new Fr(S,M,w,u);v.type=Wn,v.needsUpdate=!0;let b=y*4;for(let R=0;R<u;R++){let N=g[R],F=m[R],k=_[R],L=M*w*4*R;for(let I=0;I<N.count;I++){let U=I*b;d===!0&&(i.fromBufferAttribute(N,I),S[L+U+0]=i.x,S[L+U+1]=i.y,S[L+U+2]=i.z,S[L+U+3]=0),p===!0&&(i.fromBufferAttribute(F,I),S[L+U+4]=i.x,S[L+U+5]=i.y,S[L+U+6]=i.z,S[L+U+7]=0),x===!0&&(i.fromBufferAttribute(k,I),S[L+U+8]=i.x,S[L+U+9]=i.y,S[L+U+10]=i.z,S[L+U+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new mt(M,w)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function vb(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yb={[zf]:"LINEAR_TONE_MAPPING",[kf]:"REINHARD_TONE_MAPPING",[Hf]:"CINEON_TONE_MAPPING",[Gf]:"ACES_FILMIC_TONE_MAPPING",[Wf]:"AGX_TONE_MAPPING",[Xf]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function Mb(s,t,e,n,i,r){let a=new Pn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new tn(h,u),d=new Bs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,y=[],M=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let v=0;v<y.length;v++){let b=y[v];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;let S=a.width,v=a.height;y.length>0&&o===null&&(o=new Pn(S,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(S,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&y.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ii(S,v),r===!0&&(c.format=xs,c.type=ur)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<y.length;C++){let R=y[C];R.setSize&&R.setSize(S,v),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,S){if(g||w.toneMapping===yi&&y.length===0)return!1;if(_=S,S!==null){let v=S.width,b=S.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(w,S){w.toneMapping=m,g=!0;let v=a,b=o;for(let C=0;C<y.length;C++){let R=y[C];R.enabled!==!1&&(R.render(w,b,v,S),R.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},De.getTransfer(p)===Xe&&(u.defines.SRGB_TRANSFER="");let C=yb[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(_),w.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var x_=new xn,__=new Ii(1,1),v_=new $a(1),y_=new Fr,M_=new Or,S_=new nr,Jx=[],Kx=[],Qx=new Float32Array(16),jx=new Float32Array(9),t_=new Float32Array(4);function Io(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Jx[i];if(r===void 0&&(r=new Float32Array(i),Jx[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function In(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Dn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ld(s,t){let e=Kx[t];e===void 0&&(e=new Int32Array(t),Kx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Sb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function bb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2fv(this.addr,t),Dn(e,t)}}function wb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;s.uniform3fv(this.addr,t),Dn(e,t)}}function Tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4fv(this.addr,t),Dn(e,t)}}function Eb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(In(e,n))return;t_.set(n),s.uniformMatrix2fv(this.addr,!1,t_),Dn(e,n)}}function Ab(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(In(e,n))return;jx.set(n),s.uniformMatrix3fv(this.addr,!1,jx),Dn(e,n)}}function Rb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(In(e,n))return;Qx.set(n),s.uniformMatrix4fv(this.addr,!1,Qx),Dn(e,n)}}function Cb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Pb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2iv(this.addr,t),Dn(e,t)}}function Ib(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;s.uniform3iv(this.addr,t),Dn(e,t)}}function Db(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4iv(this.addr,t),Dn(e,t)}}function Lb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Nb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2uiv(this.addr,t),Dn(e,t)}}function Ub(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;s.uniform3uiv(this.addr,t),Dn(e,t)}}function Fb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4uiv(this.addr,t),Dn(e,t)}}function cd(s){return s.version===0&&(s.compareFunction=nd,s.needsUpdate=!0),s}function Ob(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=cd(__):r=x_,e.setTexture2D(t||r,i)}function Bb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||M_,i)}function zb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=cd(v_):r=S_,e.setTextureCube(t||r,i)}function kb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||y_,i)}function Hb(s){switch(s){case 5126:return Sb;case 35664:return bb;case 35665:return wb;case 35666:return Tb;case 35674:return Eb;case 35675:return Ab;case 35676:return Rb;case 5124:case 35670:return Cb;case 35667:case 35671:return Pb;case 35668:case 35672:return Ib;case 35669:case 35673:return Db;case 5125:return Lb;case 36294:return Nb;case 36295:return Ub;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return kb}}function Gb(s,t){s.uniform1fv(this.addr,t)}function Vb(s,t){let e=Io(t,this.size,2);s.uniform2fv(this.addr,e)}function Wb(s,t){let e=Io(t,this.size,3);s.uniform3fv(this.addr,e)}function Xb(s,t){let e=Io(t,this.size,4);s.uniform4fv(this.addr,e)}function qb(s,t){let e=Io(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Yb(s,t){let e=Io(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $b(s,t){let e=Io(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Zb(s,t){s.uniform1iv(this.addr,t)}function Jb(s,t){s.uniform2iv(this.addr,t)}function Kb(s,t){s.uniform3iv(this.addr,t)}function Qb(s,t){s.uniform4iv(this.addr,t)}function jb(s,t){s.uniform1uiv(this.addr,t)}function tw(s,t){s.uniform2uiv(this.addr,t)}function ew(s,t){s.uniform3uiv(this.addr,t)}function nw(s,t){s.uniform4uiv(this.addr,t)}function iw(s,t,e){let n=this.cache,i=t.length,r=ld(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=cd(__):a=x_;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function sw(s,t,e){let n=this.cache,i=t.length,r=ld(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||M_,r[a])}function rw(s,t,e){let n=this.cache,i=t.length,r=ld(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=cd(v_):a=S_;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function aw(s,t,e){let n=this.cache,i=t.length,r=ld(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||y_,r[a])}function ow(s){switch(s){case 5126:return Gb;case 35664:return Vb;case 35665:return Wb;case 35666:return Xb;case 35674:return qb;case 35675:return Yb;case 35676:return $b;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return Kb;case 35669:case 35673:return Qb;case 5125:return jb;case 36294:return tw;case 36295:return ew;case 36296:return nw;case 35678:case 36198:case 36298:case 36306:case 35682:return iw;case 35679:case 36299:case 36307:return sw;case 35680:case 36300:case 36308:case 36293:return rw;case 36289:case 36303:case 36311:case 36292:return aw}}var Rm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hb(e.type)}},Cm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ow(e.type)}},Pm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Em=/(\w+)(\])?(\[|\.)?/g;function e_(s,t){s.seq.push(t),s.map[t.id]=t}function lw(s,t,e){let n=s.name,i=n.length;for(Em.lastIndex=0;;){let r=Em.exec(n),a=Em.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){e_(e,c===void 0?new Rm(o,s,t):new Cm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Pm(o),e_(e,u)),e=u}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lw(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function n_(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var cw=37297,hw=0;function uw(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var i_=new be;function fw(s){De._getMatrix(i_,De.workingColorSpace,s);let t=`mat3( ${i_.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(s)){case Ba:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function s_(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uw(s.getShaderSource(t),o)}else return r}function dw(s,t){let e=fw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pw={[zf]:"Linear",[kf]:"Reinhard",[Hf]:"Cineon",[Gf]:"ACESFilmic",[Wf]:"AgX",[Xf]:"Neutral",[Vf]:"Custom"};function mw(s,t){let e=pw[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var od=new A;function gw(){De.getLuminanceCoefficients(od);let s=od.x.toFixed(4),t=od.y.toFixed(4),e=od.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oh).join(`
`)}function _w(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vw(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function oh(s){return s!==""}function r_(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Im(s){return s.replace(yw,Mw)}function Mw(s,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Im(e)}var Sw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o_(s){return s.replace(Sw,bw)}function bw(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function l_(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ww={[xo]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function Tw(s){return ww[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ew={[hr]:"ENVMAP_MODE_REFRACTION"};function Aw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ew[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rw={[_o]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function Cw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Rw[s.combine]||"ENVMAP_BLENDING_NONE"}function Pw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Aw(e),u=Cw(e),f=xw(e),d=_w(r),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oh).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oh).join(`
`),g.length>0&&(g+=`
`)):(x=[l_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oh).join(`
`),g=[l_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==yi?mw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,dw("linearToOutputTexel",e.outputColorSpace),gw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oh).join(`
`)),a=Im(a),a=r_(a,e),a=a_(a,e),o=Im(o),o=r_(o,e),o=a_(o,e),a=o_(a),o=o_(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,y=m+g+o,M=n_(i,i.VERTEX_SHADER,_),w=n_(i,i.FRAGMENT_SHADER,y);i.attachShader(p,M),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(M)||"",k=i.getShaderInfoLog(w)||"",L=N.trim(),I=F.trim(),U=k.trim(),D=!0,Q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,w);else{let W=s_(i,M,"vertex"),G=s_(i,w,"fragment");re("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+G)}else L!==""?Ht("WebGLProgram: Program Info Log:",L):(I===""||U==="")&&(Q=!1);Q&&(R.diagnostics={runnable:D,programLog:L,vertexShader:{log:I,prefix:x},fragmentShader:{log:U,prefix:g}})}i.deleteShader(M),i.deleteShader(w),v=new Co(i,p),b=vw(i,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,cw)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var Iw=0,Dm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lm(t),e.set(t,n)),n}},Lm=class{constructor(t){this.id=Iw++,this.code=t,this.usedTimes=0}};function Dw(s){return s===zs||s===Ao||s===Ro}function Lw(s,t,e,n,i,r){let a=new Br,o=new Dm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,C,R,N,F){let k=R.fog,L=N.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||I,U),Q=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,j=G!==void 0?G.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let nt,V,lt,gt;if(Q){let Wt=Ki[Q];nt=Wt.vertexShader,V=Wt.fragmentShader}else{nt=v.vertexShader,V=v.fragmentShader;let Wt=o.getVertexShaderStage(v),We=o.getFragmentShaderStage(v);o.update(v,Wt,We),lt=Wt.id,gt=We.id}let ut=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,Gt=N.isBatchedMesh===!0,zt=!!v.map,Kt=!!v.matcap,jt=!!D,rt=jt&&D.isPMREMTexture===!0,bt=!!v.aoMap,_t=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,ct=!!v.normalMap,At=!!v.displacementMap,ft=!!v.emissiveMap,ie=!!v.metalnessMap,$t=!!v.roughnessMap,se=v.anisotropy>0,B=v.clearcoat>0,Ze=v.diffuseRoughness>0,pe=v.dispersion>0,Le=v.retroreflectivity>0,Nt=v.iridescence>0,qe=v.sheen>0,le=v.transmission>0,me=se&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,T=B&&!!v.clearcoatNormalMap,Y=B&&!!v.clearcoatRoughnessMap,wt=Ze&&!!v.diffuseRoughnessMap,st=Nt&&!!v.iridescenceMap,Dt=Nt&&!!v.iridescenceThicknessMap,Bt=qe&&!!v.sheenColorMap,q=qe&&!!v.sheenRoughnessMap,J=!!v.specularMap,vt=!!v.specularColorMap,O=!!v.specularIntensityMap,ht=le&&!!v.transmissionMap,it=le&&!!v.thicknessMap,Ot=!!v.gradientMap,It=!!v.alphaMap,Ut=v.alphaTest>0,ne=!!v.alphaHash,ve=!!v.extensions,Rt=yi;v.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let ae=rt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ae={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:V,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Gt,batchingColor:Gt&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:Kt,envMap:jt,envMapMode:jt&&D.mapping,envMapPMREM:rt,envMapMaxLod:rt?ae.length-1:null,envMapSize:rt?ae[0].width:null,aoMap:bt,lightMap:_t,bumpMap:Pt,normalMap:ct,displacementMap:At,emissiveMap:ft,normalMapObjectSpace:ct&&v.normalMapType===hm,normalMapTangentSpace:ct&&v.normalMapType===_s,packedNormalMap:ct&&v.normalMapType===_s&&Dw(v.normalMap.format),metalnessMap:ie,roughnessMap:$t,anisotropy:se,anisotropyMap:me,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:Ze,diffuseRoughnessMap:wt,dispersion:pe,retroreflection:Le,iridescence:Nt,iridescenceMap:st,iridescenceThicknessMap:Dt,sheen:qe,sheenColorMap:Bt,sheenRoughnessMap:q,specularMap:J,specularColorMap:vt,specularIntensityMap:O,transmission:le,transmissionMap:ht,thicknessMap:it,gradientMap:Ot,opaque:v.transparent===!1&&v.blending===na&&v.alphaToCoverage===!1,alphaMap:It,alphaTest:Ut,alphaHash:ne,combine:v.combine,mapUv:zt&&d(v.map.channel),aoMapUv:bt&&d(v.aoMap.channel),lightMapUv:_t&&d(v.lightMap.channel),bumpMapUv:Pt&&d(v.bumpMap.channel),normalMapUv:ct&&d(v.normalMap.channel),displacementMapUv:At&&d(v.displacementMap.channel),emissiveMapUv:ft&&d(v.emissiveMap.channel),metalnessMapUv:ie&&d(v.metalnessMap.channel),roughnessMapUv:$t&&d(v.roughnessMap.channel),anisotropyMapUv:me&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(v.sheenRoughnessMap.channel),specularMapUv:J&&d(v.specularMap.channel),specularColorMapUv:vt&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:ht&&d(v.transmissionMap.channel),thicknessMapUv:it&&d(v.thicknessMap.channel),alphaMapUv:It&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ct||se),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(zt||It),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&ct===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:X,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&De.getTransfer(v.map.colorSpace)===Xe,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&De.getTransfer(v.emissiveMap.colorSpace)===Xe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ni,flipSided:v.side===qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ve&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&v.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=f[v.type],C;if(b){let R=Ki[b];C=Sm.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Pw(s,b,v,i),c.push(C),h.set(b,C)),C}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function Nw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Uw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function c_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function h_(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let y=o(f,d,p,x,g,m);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function c(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Uw),n.length>1&&n.sort(d||c_),i.length>1&&i.sort(d||c_)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Fw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new h_,s.set(n,[a])):i>=r.length?(a=new h_,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ow(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new kt};break;case"SpotLight":e={position:new A,direction:new A,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Bw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var zw=0;function kw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Hw(s){let t=new Ow,e=Bw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new ge,a=new ge;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,y=0,M=0,w=0,S=0,v=0,b=0,C=0,R=0;c.sort(kw);for(let F=0,k=c.length;F<k;F++){let L=c[F],I=L.color,U=L.intensity,D=L.distance,Q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zs?Q=L.shadow.map.texture:Q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],U);R++}else if(L.isSunLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=Q;let X=G.getViewportCount();for(let nt=0;nt<X;nt++)n.sunShadowMatrix[x+nt]=G.getMatrix(nt),n.sunShadowCascade[x+nt]=G._cascadeData[nt];x+=X,p++}n.sun[d]=W,d++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=W,g++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=D,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[_]=W;let G=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,G.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=G.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=Q,v++}_++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=W,y++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let G=L.shadow,j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=W,m++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[M]=W,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==w||N.numPointShadows!==S||N.numSpotShadows!==v||N.numSpotMaps!==b||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,N.sunLength=d,N.directionalLength=g,N.pointLength=m,N.spotLength=_,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=w,N.numPointShadows=S,N.numSpotShadows=v,N.numSpotMaps=b,N.numLightProbes=R,n.version=zw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function u_(s){let t=new Hw(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new u_(s),t.set(i,[o])):r>=a.length?(o=new u_(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ww=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xw=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],qw=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],f_=new ge,ah=new A,Am=new A;function Yw(s,t,e){let n=new us,i=new mt,r=new mt,a=new Oe,o=new Yr,l=new lo,c={},h=e.maxTextureSize,u={[Ji]:qn,[qn]:Ji,[Ni]:Ni},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Vw,fragmentShader:Ww}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let m=this.type;this.render=function(S,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Op&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(lr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(I=>I.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,I=S.length;L<I;L++){let U=S[L],D=U.shadow;if(D===void 0){Ht("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let Q=D.getFrameExtents();i.multiply(Q),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,D.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=W,D.map===null||k===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ea){if(U.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Pn(i.x,i.y,{format:zs,type:hi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Ii(i.x,i.y,Wn),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=cs,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=gn,D.map.depthTexture.magFilter=gn}else U.isPointLight?(D.map=new Po(i.x),D.map.depthTexture=new $a(i.x,Mi)):(D.map=new Pn(i.x,i.y),D.map.depthTexture=new Ii(i.x,i.y,Mi)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=cs,this.type===xo?(D.map.depthTexture.compareFunction=W?ed:td,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=gn,D.map.depthTexture.magFilter=gn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let G=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,b);let j=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let X=0;X<G;X++){let nt=D.getCamera(X);if(U.isPointLight){let V=D.camera,lt=D.matrix,gt=U.distance||V.far;gt!==V.far&&(V.far=gt,V.updateProjectionMatrix()),ah.setFromMatrixPosition(U.matrixWorld),V.position.copy(ah),Am.copy(V.position),Am.add(Xw[X]),V.up.copy(qw[X]),V.lookAt(Am),V.updateMatrixWorld(),lt.makeTranslation(-ah.x,-ah.y,-ah.z),f_.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D._frustum.setFromProjectionMatrix(f_,V.coordinateSystem,V.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,X),s.clear();else{X===0&&(s.setRenderTarget(D.map),s.clear());let V=D.getViewport(X);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(a)}n=D.getFrustum(X),M(v,b,nt,U,j,this.type)}D.isPointLightShadow!==!0&&this.type===ea&&_(D,b),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,R,N)};function _(S,v){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pn(i.x,i.y,{format:zs,type:hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,b,d,x,null)}function y(S,v,b,C){let R=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,k=v.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let I=L[k];I===void 0&&(I=R.clone(),L[k]=I,v.addEventListener("dispose",w)),R=I}if(R.visible=v.visible,R.wireframe=v.wireframe,C===ea?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=b}return R}function M(S,v,b,C,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ea)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=t.update(S),I=S.material;if(Array.isArray(I)){let U=L.groups;for(let D=0,Q=U.length;D<Q;D++){let W=U[D],G=I[W.materialIndex];if(G&&G.visible){let j=y(S,G,C,N);S.onBeforeShadow(s,S,v,b,L,j,W),s.renderBufferDirect(b,null,L,j,S,W),S.onAfterShadow(s,S,v,b,L,j,W)}}}else if(I.visible){let U=y(S,I,C,N);S.onBeforeShadow(s,S,v,b,L,U,null),s.renderBufferDirect(b,null,L,U,S,null),S.onAfterShadow(s,S,v,b,L,U,null)}}let k=S.children;for(let L=0,I=k.length;L<I;L++)M(k[L],v,b,C,R,N)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let C=c[b],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function $w(s,t){function e(){let O=!1,ht=new Oe,it=null,Ot=new Oe(0,0,0,0);return{setMask:function(It){it!==It&&!O&&(s.colorMask(It,It,It,It),it=It)},setLocked:function(It){O=It},setClear:function(It,Ut,ne,ve,Rt){Rt===!0&&(It*=ve,Ut*=ve,ne*=ve),ht.set(It,Ut,ne,ve),Ot.equals(ht)===!1&&(s.clearColor(It,Ut,ne,ve),Ot.copy(ht))},reset:function(){O=!1,it=null,Ot.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,it=null,Ot=null,It=null;return{setReversed:function(Ut){if(ht!==Ut){let ne=t.get("EXT_clip_control");Ut?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ht=Ut;let ve=It;It=null,this.setClear(ve)}},getReversed:function(){return ht},setTest:function(Ut){Ut?pt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(Ut){it!==Ut&&!O&&(s.depthMask(Ut),it=Ut)},setFunc:function(Ut){if(ht&&(Ut=Ux[Ut]),Ot!==Ut){switch(Ut){case hl:s.depthFunc(s.NEVER);break;case ul:s.depthFunc(s.ALWAYS);break;case fl:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case dl:s.depthFunc(s.EQUAL);break;case pl:s.depthFunc(s.GEQUAL);break;case ml:s.depthFunc(s.GREATER);break;case gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ot=Ut}},setLocked:function(Ut){O=Ut},setClear:function(Ut){It!==Ut&&(It=Ut,ht&&(Ut=1-Ut),s.clearDepth(Ut))},reset:function(){O=!1,it=null,Ot=null,It=null,ht=!1}}}function i(){let O=!1,ht=null,it=null,Ot=null,It=null,Ut=null,ne=null,ve=null,Rt=null;return{setTest:function(ae){O||(ae?pt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(ae){ht!==ae&&!O&&(s.stencilMask(ae),ht=ae)},setFunc:function(ae,Ae,Wt){(it!==ae||Ot!==Ae||It!==Wt)&&(s.stencilFunc(ae,Ae,Wt),it=ae,Ot=Ae,It=Wt)},setOp:function(ae,Ae,Wt){(Ut!==ae||ne!==Ae||ve!==Wt)&&(s.stencilOp(ae,Ae,Wt),Ut=ae,ne=Ae,ve=Wt)},setLocked:function(ae){O=ae},setClear:function(ae){Rt!==ae&&(s.clearStencil(ae),Rt=ae)},reset:function(){O=!1,ht=null,it=null,Ot=null,It=null,Ut=null,ne=null,ve=null,Rt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,M=null,w=null,S=null,v=null,b=new kt(0,0,0),C=0,R=!1,N=null,F=null,k=null,L=null,I=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=Q>=2);let G=null,j={},X=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),V=new Oe().fromArray(X),lt=new Oe().fromArray(nt);function gt(O,ht,it,Ot){let It=new Uint8Array(4),Ut=s.createTexture();s.bindTexture(O,Ut),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<it;ne++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,Ot,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(ht+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return Ut}let ut={};ut[s.TEXTURE_2D]=gt(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(s.DEPTH_TEST),a.setFunc(Nr),Pt(!1),ct(Df),pt(s.CULL_FACE),bt(lr);function pt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Lt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Gt(O,ht){return f[O]!==ht?(s.bindFramebuffer(O,ht),f[O]=ht,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ht),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function zt(O,ht){let it=p,Ot=!1;if(O){it=d.get(ht),it===void 0&&(it=[],d.set(ht,it));let It=O.textures;if(it.length!==It.length||it[0]!==s.COLOR_ATTACHMENT0){for(let Ut=0,ne=It.length;Ut<ne;Ut++)it[Ut]=s.COLOR_ATTACHMENT0+Ut;it.length=It.length,Ot=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,Ot=!0);Ot&&s.drawBuffers(it)}function Kt(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let jt={[cr]:s.FUNC_ADD,[zp]:s.FUNC_SUBTRACT,[kp]:s.FUNC_REVERSE_SUBTRACT};jt[Hp]=s.MIN,jt[Gp]=s.MAX;let rt={[Vp]:s.ZERO,[Wp]:s.ONE,[Xp]:s.SRC_COLOR,[Of]:s.SRC_ALPHA,[Kp]:s.SRC_ALPHA_SATURATE,[Zp]:s.DST_COLOR,[Yp]:s.DST_ALPHA,[qp]:s.ONE_MINUS_SRC_COLOR,[Bf]:s.ONE_MINUS_SRC_ALPHA,[Jp]:s.ONE_MINUS_DST_COLOR,[$p]:s.ONE_MINUS_DST_ALPHA,[Qp]:s.CONSTANT_COLOR,[jp]:s.ONE_MINUS_CONSTANT_COLOR,[tm]:s.CONSTANT_ALPHA,[em]:s.ONE_MINUS_CONSTANT_ALPHA};function bt(O,ht,it,Ot,It,Ut,ne,ve,Rt,ae){if(O===lr){g===!0&&(Lt(s.BLEND),g=!1);return}if(g===!1&&(pt(s.BLEND),g=!0),O!==Bp){if(O!==m||ae!==R){if((_!==cr||w!==cr)&&(s.blendEquation(s.FUNC_ADD),_=cr,w=cr),ae)switch(O){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nf:s.blendFunc(s.ONE,s.ONE);break;case Uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ff:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:re("WebGLState: Invalid blending: ",O);break}else switch(O){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uf:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ff:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",O);break}y=null,M=null,S=null,v=null,b.set(0,0,0),C=0,m=O,R=ae}return}It=It||ht,Ut=Ut||it,ne=ne||Ot,(ht!==_||It!==w)&&(s.blendEquationSeparate(jt[ht],jt[It]),_=ht,w=It),(it!==y||Ot!==M||Ut!==S||ne!==v)&&(s.blendFuncSeparate(rt[it],rt[Ot],rt[Ut],rt[ne]),y=it,M=Ot,S=Ut,v=ne),(ve.equals(b)===!1||Rt!==C)&&(s.blendColor(ve.r,ve.g,ve.b,Rt),b.copy(ve),C=Rt),m=O,R=!1}function _t(O,ht){O.side===Ni?Lt(s.CULL_FACE):pt(s.CULL_FACE);let it=O.side===qn;ht&&(it=!it),Pt(it),O.blending===na&&O.transparent===!1?bt(lr):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ot=O.stencilWrite;o.setTest(Ot),Ot&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ft(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(O){N!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),N=O)}function ct(O){O!==Up?(pt(s.CULL_FACE),O!==F&&(O===Df?s.cullFace(s.BACK):O===Fp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),F=O}function At(O){O!==k&&(D&&s.lineWidth(O),k=O)}function ft(O,ht,it){O?(pt(s.POLYGON_OFFSET_FILL),(L!==ht||I!==it)&&(L=ht,I=it,a.getReversed()&&(ht=-ht,it=-it),s.polygonOffset(ht,it))):Lt(s.POLYGON_OFFSET_FILL)}function ie(O){O?pt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function $t(O){O===void 0&&(O=s.TEXTURE0+U-1),G!==O&&(s.activeTexture(O),G=O)}function se(O,ht,it){it===void 0&&(G===null?it=s.TEXTURE0+U-1:it=G);let Ot=j[it];Ot===void 0&&(Ot={type:void 0,texture:void 0},j[it]=Ot),(Ot.type!==O||Ot.texture!==ht)&&(G!==it&&(s.activeTexture(it),G=it),s.bindTexture(O,ht||ut[O]),Ot.type=O,Ot.texture=ht)}function B(){let O=j[G];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(O){re("WebGLState:",O)}}function pe(){try{s.compressedTexImage3D(...arguments)}catch(O){re("WebGLState:",O)}}function Le(){try{s.texSubImage2D(...arguments)}catch(O){re("WebGLState:",O)}}function Nt(){try{s.texSubImage3D(...arguments)}catch(O){re("WebGLState:",O)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(O){re("WebGLState:",O)}}function le(){try{s.compressedTexSubImage3D(...arguments)}catch(O){re("WebGLState:",O)}}function me(){try{s.texStorage2D(...arguments)}catch(O){re("WebGLState:",O)}}function P(){try{s.texStorage3D(...arguments)}catch(O){re("WebGLState:",O)}}function T(){try{s.texImage2D(...arguments)}catch(O){re("WebGLState:",O)}}function Y(){try{s.texImage3D(...arguments)}catch(O){re("WebGLState:",O)}}function wt(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function st(O,ht){u[O]!==ht&&(s.pixelStorei(O,ht),u[O]=ht)}function Dt(O){V.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),V.copy(O))}function Bt(O){lt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),lt.copy(O))}function q(O,ht){let it=c.get(ht);it===void 0&&(it=new WeakMap,c.set(ht,it));let Ot=it.get(O);Ot===void 0&&(Ot=s.getUniformBlockIndex(ht,O.name),s.uniformBlockBinding(ht,Ot,Ot),it.set(O,Ot))}function J(O,ht,it){let It=c.get(ht).get(O);l[It]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,it),l[It]=it)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,j={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,M=null,w=null,S=null,v=null,b=new kt(0,0,0),C=0,R=!1,N=null,F=null,k=null,L=null,I=null,V.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Lt,bindFramebuffer:Gt,drawBuffers:zt,useProgram:Kt,setBlending:bt,setMaterial:_t,setFlipSided:Pt,setCullFace:ct,setLineWidth:At,setPolygonOffset:ft,setScissorTest:ie,activeTexture:$t,bindTexture:se,unbindTexture:B,compressedTexImage2D:Ze,compressedTexImage3D:pe,texImage2D:T,texImage3D:Y,pixelStorei:st,getParameter:wt,updateUBOMapping:q,uniformBlockBinding:J,texStorage2D:me,texStorage3D:P,texSubImage2D:Le,texSubImage3D:Nt,compressedTexSubImage2D:qe,compressedTexSubImage3D:le,scissor:Dt,viewport:Bt,reset:vt}}function Zw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):za("canvas")}function _(P,T,Y){let wt=1,st=me(P);if((st.width>Y||st.height>Y)&&(wt=Y/Math.max(st.width,st.height)),wt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Dt=Math.floor(wt*st.width),Bt=Math.floor(wt*st.height);f===void 0&&(f=m(Dt,Bt));let q=T?m(Dt,Bt):f;return q.width=Dt,q.height=Bt,q.getContext("2d").drawImage(P,0,0,Dt,Bt),Ht("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Dt+"x"+Bt+")."),q}else return"data"in P&&Ht("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function y(P){return P.generateMipmaps}function M(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,T,Y,wt,st,Dt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Bt;wt&&(Bt=t.get("EXT_texture_norm16"),Bt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===s.RED&&(Y===s.FLOAT&&(q=s.R32F),Y===s.HALF_FLOAT&&(q=s.R16F),Y===s.UNSIGNED_BYTE&&(q=s.R8),Y===s.UNSIGNED_SHORT&&Bt&&(q=Bt.R16_EXT),Y===s.SHORT&&Bt&&(q=Bt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(q=s.R8UI),Y===s.UNSIGNED_SHORT&&(q=s.R16UI),Y===s.UNSIGNED_INT&&(q=s.R32UI),Y===s.BYTE&&(q=s.R8I),Y===s.SHORT&&(q=s.R16I),Y===s.INT&&(q=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(q=s.RG32F),Y===s.HALF_FLOAT&&(q=s.RG16F),Y===s.UNSIGNED_BYTE&&(q=s.RG8),Y===s.UNSIGNED_SHORT&&Bt&&(q=Bt.RG16_EXT),Y===s.SHORT&&Bt&&(q=Bt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(q=s.RG8UI),Y===s.UNSIGNED_SHORT&&(q=s.RG16UI),Y===s.UNSIGNED_INT&&(q=s.RG32UI),Y===s.BYTE&&(q=s.RG8I),Y===s.SHORT&&(q=s.RG16I),Y===s.INT&&(q=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(q=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(q=s.RGB16UI),Y===s.UNSIGNED_INT&&(q=s.RGB32UI),Y===s.BYTE&&(q=s.RGB8I),Y===s.SHORT&&(q=s.RGB16I),Y===s.INT&&(q=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),Y===s.UNSIGNED_INT&&(q=s.RGBA32UI),Y===s.BYTE&&(q=s.RGBA8I),Y===s.SHORT&&(q=s.RGBA16I),Y===s.INT&&(q=s.RGBA32I)),T===s.RGB&&(Y===s.UNSIGNED_SHORT&&Bt&&(q=Bt.RGB16_EXT),Y===s.SHORT&&Bt&&(q=Bt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),T===s.RGBA){let J=Dt?Ba:De.getTransfer(st);Y===s.FLOAT&&(q=s.RGBA32F),Y===s.HALF_FLOAT&&(q=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(q=J===Xe?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Bt&&(q=Bt.RGBA16_EXT),Y===s.SHORT&&Bt&&(q=Bt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(P,T){let Y;return P?T===null||T===Mi||T===ur?Y=s.DEPTH24_STENCIL8:T===Wn?Y=s.DEPTH32F_STENCIL8:T===sa&&(Y=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===ur?Y=s.DEPTH_COMPONENT24:T===Wn?Y=s.DEPTH_COMPONENT32F:T===sa&&(Y=s.DEPTH_COMPONENT16),Y}function b(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==ln?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function R(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(P){k(P.target)}function F(P){L(P.target)}function k(P){P.removeEventListener("dispose",N),R(P),U(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",F),R(P),Q(P)}function I(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):k(T))}p.clear(),u.clear()}function U(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Y=P.source,wt=d.get(Y);if(wt){let st=wt[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&D(P),Object.keys(wt).length===0&&d.delete(Y)}n.remove(P)}function D(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let Y=P.source,wt=d.get(Y);delete wt[T.__cacheKey],a.memory.textures--}function Q(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&k(Y),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let Dt=0;Dt<T.__webglFramebuffer[st].length;Dt++)s.deleteFramebuffer(T.__webglFramebuffer[st][Dt]);else s.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)s.deleteFramebuffer(T.__webglFramebuffer[st]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let wt=P.textures;for(let st=0,Dt=wt.length;st<Dt;st++){let Bt=n.get(wt[st]);Bt.__webglTexture&&(s.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(wt[st])}n.remove(P)}let W=0;function G(){W=0}function j(){return W}function X(P){W=P}function nt(){let P=W;return P>=i.maxTextures&&Ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,P}function V(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function lt(P,T){let Y=n.get(P);if(P.isVideoTexture&&qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let wt=P.image;if(wt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function gt(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_t(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function ut(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_t(Y,P,T);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function pt(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Pt(Y,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}let Lt={[Ls]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[Ua]:s.MIRRORED_REPEAT},Gt={[gn]:s.NEAREST,[qf]:s.NEAREST_MIPMAP_NEAREST,[ia]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Mo]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},zt={[fm]:s.NEVER,[nd]:s.ALWAYS,[dm]:s.LESS,[td]:s.LEQUAL,[pm]:s.EQUAL,[ed]:s.GEQUAL,[mm]:s.GREATER,[gm]:s.NOTEQUAL};function Kt(P,T){if(T.type===Wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ln||T.magFilter===Mo||T.magFilter===ia||T.magFilter===Ui||T.minFilter===ln||T.minFilter===Mo||T.minFilter===ia||T.minFilter===Ui)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Lt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Lt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Lt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Gt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Gt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==ia&&T.minFilter!==Ui||T.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function jt(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),C(T));let wt=T.source,st=d.get(wt);st===void 0&&(st={},d.set(wt,st));let Dt=V(T);if(Dt!==P.__cacheKey){st[Dt]===void 0&&(st[Dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),st[Dt].usedTimes++;let Bt=st[P.__cacheKey];Bt!==void 0&&(st[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&D(T)),P.__cacheKey=Dt,P.__webglTexture=st[Dt].texture}return Y}function rt(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function bt(P,T,Y,wt){let Dt=P.updateRanges;if(Dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Y,wt,T.data);else{Dt.sort((O,ht)=>O.start-ht.start);let Bt=0;for(let O=1;O<Dt.length;O++){let ht=Dt[Bt],it=Dt[O],Ot=ht.start+ht.count,It=rt(it.start,T.width,4),Ut=rt(ht.start,T.width,4);it.start<=Ot+1&&It===Ut&&rt(it.start+it.count-1,T.width,4)===It?ht.count=Math.max(ht.count,it.start+it.count-ht.start):(++Bt,Dt[Bt]=it)}Dt.length=Bt+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,ht=Dt.length;O<ht;O++){let it=Dt[O],Ot=Math.floor(it.start/4),It=Math.ceil(it.count/4),Ut=Ot%T.width,ne=Math.floor(Ot/T.width),ve=It,Rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,ne),e.texSubImage2D(s.TEXTURE_2D,0,Ut,ne,ve,Rt,Y,wt,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function _t(P,T,Y){let wt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(wt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(wt=s.TEXTURE_3D);let st=jt(P,T),Dt=T.source;e.bindTexture(wt,P.__webglTexture,s.TEXTURE0+Y);let Bt=n.get(Dt);if(Dt.version!==Bt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Rt=De.getPrimaries(De.workingColorSpace),ae=T.colorSpace===vs?null:De.getPrimaries(T.colorSpace),Ae=T.colorSpace===vs||Rt===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=_(T.image,!1,i.maxTextureSize);J=le(T,J);let vt=r.convert(T.format,T.colorSpace),O=r.convert(T.type),ht=S(T.internalFormat,vt,O,T.normalized,T.colorSpace,T.isVideoTexture);Kt(wt,T);let it,Ot=T.mipmaps,It=T.isVideoTexture!==!0,Ut=Bt.__version===void 0||st===!0,ne=Dt.dataReady,ve=b(T,J);if(T.isDepthTexture)ht=v(T.format===xs,T.type),Ut&&(It?e.texStorage2D(s.TEXTURE_2D,1,ht,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,ht,J.width,J.height,0,vt,O,null));else if(T.isDataTexture)if(Ot.length>0){It&&Ut&&e.texStorage2D(s.TEXTURE_2D,ve,ht,Ot[0].width,Ot[0].height);for(let Rt=0,ae=Ot.length;Rt<ae;Rt++)it=Ot[Rt],It?ne&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,it.width,it.height,vt,O,it.data):e.texImage2D(s.TEXTURE_2D,Rt,ht,it.width,it.height,0,vt,O,it.data);T.generateMipmaps=!1}else It?(Ut&&e.texStorage2D(s.TEXTURE_2D,ve,ht,J.width,J.height),ne&&bt(T,J,vt,O)):e.texImage2D(s.TEXTURE_2D,0,ht,J.width,J.height,0,vt,O,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){It&&Ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ve,ht,Ot[0].width,Ot[0].height,J.depth);for(let Rt=0,ae=Ot.length;Rt<ae;Rt++)if(it=Ot[Rt],T.format!==Qn)if(vt!==null)if(It){if(ne)if(T.layerUpdates.size>0){let Ae=rd(it.width,it.height,T.format,T.type);for(let Wt of T.layerUpdates){let We=it.data.subarray(Wt*Ae/it.data.BYTES_PER_ELEMENT,(Wt+1)*Ae/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,Wt,it.width,it.height,1,vt,We)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,0,it.width,it.height,J.depth,vt,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Rt,ht,it.width,it.height,J.depth,0,it.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?ne&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,0,it.width,it.height,J.depth,vt,O,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Rt,ht,it.width,it.height,J.depth,0,vt,O,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{It&&Ut&&e.texStorage2D(s.TEXTURE_2D,ve,ht,Ot[0].width,Ot[0].height);for(let Rt=0,ae=Ot.length;Rt<ae;Rt++)it=Ot[Rt],T.format!==Qn?vt!==null?It?ne&&e.compressedTexSubImage2D(s.TEXTURE_2D,Rt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(s.TEXTURE_2D,Rt,ht,it.width,it.height,0,it.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?ne&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,it.width,it.height,vt,O,it.data):e.texImage2D(s.TEXTURE_2D,Rt,ht,it.width,it.height,0,vt,O,it.data)}else if(T.isDataArrayTexture)if(It){if(Ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ve,ht,J.width,J.height,J.depth),ne)if(T.layerUpdates.size>0){let Rt=rd(J.width,J.height,T.format,T.type);for(let ae of T.layerUpdates){let Ae=J.data.subarray(ae*Rt/J.data.BYTES_PER_ELEMENT,(ae+1)*Rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,J.width,J.height,1,vt,O,Ae)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,vt,O,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,J.width,J.height,J.depth,0,vt,O,J.data);else if(T.isData3DTexture)It?(Ut&&e.texStorage3D(s.TEXTURE_3D,ve,ht,J.width,J.height,J.depth),ne&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,vt,O,J.data)):e.texImage3D(s.TEXTURE_3D,0,ht,J.width,J.height,J.depth,0,vt,O,J.data);else if(T.isFramebufferTexture){if(Ut)if(It)e.texStorage2D(s.TEXTURE_2D,ve,ht,J.width,J.height);else{let Rt=J.width,ae=J.height;for(let Ae=0;Ae<ve;Ae++)e.texImage2D(s.TEXTURE_2D,Ae,ht,Rt,ae,0,vt,O,null),Rt>>=1,ae>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Rt=s.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),J.parentNode!==Rt){Rt.appendChild(J),u.add(T),Rt.onpaint=ae=>{let Ae=ae.changedElements;for(let Wt of u)Ae.includes(Wt.image)&&(Wt.needsUpdate=!0)},Rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Ae=s.RGBA,Wt=s.RGBA,We=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ae,Wt,We,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(It&&Ut){let Rt=me(Ot[0]);e.texStorage2D(s.TEXTURE_2D,ve,ht,Rt.width,Rt.height)}for(let Rt=0,ae=Ot.length;Rt<ae;Rt++)it=Ot[Rt],It?ne&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,vt,O,it):e.texImage2D(s.TEXTURE_2D,Rt,ht,vt,O,it);T.generateMipmaps=!1}else if(It){if(Ut){let Rt=me(J);e.texStorage2D(s.TEXTURE_2D,ve,ht,Rt.width,Rt.height)}ne&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,O,J)}else e.texImage2D(s.TEXTURE_2D,0,ht,vt,O,J);y(T)&&T.mipmapsAutoUpdate===!0&&M(wt),Bt.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Pt(P,T,Y){if(T.image.length!==6)return;let wt=jt(P,T),st=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Y);let Dt=n.get(st);if(st.version!==Dt.__version||wt===!0){e.activeTexture(s.TEXTURE0+Y);let Bt=De.getPrimaries(De.workingColorSpace),q=T.colorSpace===vs?null:De.getPrimaries(T.colorSpace),J=T.colorSpace===vs||Bt===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ht=[];for(let Wt=0;Wt<6;Wt++)!vt&&!O?ht[Wt]=_(T.image[Wt],!0,i.maxCubemapSize):ht[Wt]=O?T.image[Wt].image:T.image[Wt],ht[Wt]=le(T,ht[Wt]);let it=ht[0],Ot=r.convert(T.format,T.colorSpace),It=r.convert(T.type),Ut=S(T.internalFormat,Ot,It,T.normalized,T.colorSpace),ne=T.isVideoTexture!==!0,ve=Dt.__version===void 0||wt===!0,Rt=st.dataReady,ae=b(T,it);Kt(s.TEXTURE_CUBE_MAP,T);let Ae;if(T.isDepthTexture){if(Ut=v(T.format===xs,T.type),ve)if(ne)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ut,it.width,it.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,it.width,it.height,0,Ot,It,null)}else if(vt){ne&&ve&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,Ut,it.width,it.height);for(let Wt=0;Wt<6;Wt++){Ae=ht[Wt].mipmaps;for(let We=0;We<Ae.length;We++){let Rn=Ae[We];T.format!==Qn?Ot!==null?ne?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We,0,0,Rn.width,Rn.height,Ot,Rn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We,Ut,Rn.width,Rn.height,0,Rn.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We,0,0,Rn.width,Rn.height,Ot,It,Rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We,Ut,Rn.width,Rn.height,0,Ot,It,Rn.data)}}}else{if(Ae=T.mipmaps,ne&&ve){Ae.length>0&&ae++;let Wt=me(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,Ut,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(O){ne?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,ht[Wt].width,ht[Wt].height,Ot,It,ht[Wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,ht[Wt].width,ht[Wt].height,0,Ot,It,ht[Wt].data);for(let We=0;We<Ae.length;We++){let Ms=Ae[We].image[Wt].image;ne?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We+1,0,0,Ms.width,Ms.height,Ot,It,Ms.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We+1,Ut,Ms.width,Ms.height,0,Ot,It,Ms.data)}}else{ne?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Ot,It,ht[Wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,Ot,It,ht[Wt]);for(let We=0;We<Ae.length;We++){let Rn=Ae[We];ne?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We+1,0,0,Ot,It,Rn.image[Wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,We+1,Ut,Ot,It,Rn.image[Wt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Dt.__version=st.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ct(P,T,Y,wt,st,Dt){let Bt=r.convert(Y.format,Y.colorSpace),q=r.convert(Y.type),J=S(Y.internalFormat,Bt,q,Y.normalized,Y.colorSpace),vt=n.get(T),O=n.get(Y);if(O.__renderTarget=T,!vt.__hasExternalTextures){let ht=Math.max(1,T.width>>Dt),it=Math.max(1,T.height>>Dt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,Dt,J,ht,it,T.depth,0,Bt,q,null):e.texImage2D(st,Dt,J,ht,it,0,Bt,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Nt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,st,O.__webglTexture,0,Le(T)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,wt,st,O.__webglTexture,Dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(P,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let wt=T.depthTexture,st=wt&&wt.isDepthTexture?wt.type:null,Dt=v(T.stencilBuffer,st),Bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Nt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(T),Dt,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(T),Dt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Bt,s.RENDERBUFFER,P)}else{let wt=T.textures;for(let st=0;st<wt.length;st++){let Dt=wt[st],Bt=r.convert(Dt.format,Dt.colorSpace),q=r.convert(Dt.type),J=S(Dt.internalFormat,Bt,q,Dt.normalized,Dt.colorSpace);Nt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(T),J,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(P,T,Y){let wt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let Dt=wt?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||Dt.width!==T.width||Dt.height!==T.height)&&(Dt.width=T.width,Dt.height=T.height,T.depthTexture.needsUpdate=!0),wt?pt(T.depthTexture,0):lt(T.depthTexture,0);let Bt=st.__webglTexture,q=Le(T),J=wt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,vt=T.depthTexture.format===xs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)Nt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,J,Bt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,vt,J,Bt,0);else if(T.depthTexture.format===xs)Nt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,J,Bt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,vt,J,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(P){let T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let wt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),wt){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,wt.removeEventListener("dispose",st)};wt.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=wt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let wt=0;wt<6;wt++)ft(T.__webglFramebuffer[wt],P,wt);else P.texture.mipmaps.length>0?ft(T.__webglFramebuffer[0],P,0):ft(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[wt]),T.__webglDepthbuffer[wt]===void 0)T.__webglDepthbuffer[wt]=s.createRenderbuffer(),At(T.__webglDepthbuffer[wt],P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[wt];s.bindRenderbuffer(s.RENDERBUFFER,Dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,Dt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),At(T.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,Dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(P,T,Y){let wt=n.get(P);T!==void 0&&ct(wt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ie(P)}function se(P){let T=P.texture,Y=n.get(P),wt=n.get(T);P.addEventListener("dispose",F),C(P);let st=P.textures,Dt=P.isWebGLCubeRenderTarget===!0,Bt=st.length>1;if(Bt||(wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture()),wt.__version=T.version,a.memory.textures++),Dt){Y.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){Y.__webglFramebuffer[q]=[];for(let J=0;J<T.mipmaps.length;J++)Y.__webglFramebuffer[q][J]=s.createFramebuffer()}else Y.__webglFramebuffer[q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)Y.__webglFramebuffer[q]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Bt)for(let q=0,J=st.length;q<J;q++){let vt=n.get(st[q]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Nt(P)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let q=0;q<st.length;q++){let J=st[q];Y.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[q]);let vt=r.convert(J.format,J.colorSpace),O=r.convert(J.type),ht=S(J.internalFormat,vt,O,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),it=Le(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,ht,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,Y.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),At(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(s.TEXTURE_CUBE_MAP,wt.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ct(Y.__webglFramebuffer[q][J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else ct(Y.__webglFramebuffer[q],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);y(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let q=0,J=st.length;q<J;q++){let vt=st[q],O=n.get(vt),ht=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,O.__webglTexture),Kt(ht,vt),ct(Y.__webglFramebuffer,P,vt,s.COLOR_ATTACHMENT0+q,ht,0),y(vt)&&M(ht)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,wt.__webglTexture),Kt(q,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ct(Y.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,q,J);else ct(Y.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,q,0);y(T)?M(q):T.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ie(P)}function B(P){let T=P.textures;for(let Y=0,wt=T.length;Y<wt;Y++){let st=T[Y];if(y(st)&&st.mipmapsAutoUpdate===!0){let Dt=w(P),Bt=n.get(st).__webglTexture;e.bindTexture(Dt,Bt),M(Dt),e.unbindTexture()}}}let Ze=[];function pe(P){if(P.samples>0){if(Nt(P)===!1){let T=P.textures,Y=P.width,wt=P.height,st=s.COLOR_BUFFER_BIT,Dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=n.get(P),q=T.length>1;if(q)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[vt]);let O=n.get(T[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,Y,wt,0,0,Y,wt,st,s.NEAREST),l===!0&&(Ze.length=0,Ze.push(s.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ze.push(Dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[vt]);let O=n.get(T[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Le(P){return Math.min(i.maxSamples,P.samples)}function Nt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function le(P,T){let Y=P.colorSpace,wt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Qs&&Y!==vs&&(De.getTransfer(Y)===Xe?(wt!==Qn||st!==ti)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Y)),T}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=G,this.getTextureUnits=j,this.setTextureUnits=X,this.setTexture2D=lt,this.setTexture2DArray=gt,this.setTexture3D=ut,this.setTextureCube=pt,this.rebindTextures=$t,this.setupRenderTarget=se,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Nt,this.dispose=I}function b_(s,t){function e(n,i=vs){let r,a=De.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return s.BYTE;if(n===$f)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===hi)return s.HALF_FLOAT;if(n===Kf)return s.ALPHA;if(n===Qf)return s.RGB;if(n===Qn)return s.RGBA;if(n===cs)return s.DEPTH_COMPONENT;if(n===xs)return s.DEPTH_STENCIL;if(n===Tc)return s.RED;if(n===So)return s.RED_INTEGER;if(n===zs)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Ac)return s.RGBA_INTEGER;if(n===bo||n===wo||n===To||n===Eo)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Lc||n===Nc||n===Uc||n===Fc||n===Ao||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Lc)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===jc||n===th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===nh||n===Ro||n===ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Jw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:Jw,fragmentShader:Kw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Um=class extends li{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Nm,m={},_=e.getContextAttributes(),y=null,M=null,w=[],S=[],v=new mt,b=null,C=null,R=new on;R.viewport=new Oe;let N=new on;N.viewport=new Oe;let F=[R,N],k=new mc,L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let lt=w[V];return lt===void 0&&(lt=new zr,w[V]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(V){let lt=w[V];return lt===void 0&&(lt=new zr,w[V]=lt),lt.getGripSpace()},this.getHand=function(V){let lt=w[V];return lt===void 0&&(lt=new zr,w[V]=lt),lt.getHandSpace()};function U(V){let lt=S.indexOf(V.inputSource);if(lt===-1)return;let gt=w[lt];gt!==void 0&&(gt.update(V.inputSource,V.frame,c||a),gt.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",Q);for(let V=0;V<w.length;V++){let lt=S[V];lt!==null&&(S[V]=null,w[V].disconnect(lt))}L=null,I=null,g.reset();for(let V in m)delete m[V];if(t.setRenderTarget(y),d=null,f=null,u=null,i=null,M=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ut=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?xs:cs,ut=_.stencil?ur:Mi);let Lt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Lt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Pn(f.textureWidth,f.textureHeight,{format:Qn,type:ti,depthTexture:new Ii(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(V){for(let lt=0;lt<V.removed.length;lt++){let gt=V.removed[lt],ut=S.indexOf(gt);ut>=0&&(S[ut]=null,w[ut].disconnect(gt))}for(let lt=0;lt<V.added.length;lt++){let gt=V.added[lt],ut=S.indexOf(gt);if(ut===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=S.length){S.push(gt),ut=Lt;break}else if(S[Lt]===null){S[Lt]=gt,ut=Lt;break}if(ut===-1)break}let pt=w[ut];pt&&pt.connect(gt)}}function W(V,lt){lt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(lt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let lt=V.near,gt=V.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),k.near=N.near=R.near=lt,k.far=N.far=R.far=gt,(L!==k.near||I!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,I=k.far),k.layers.mask=V.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let ut=V.parent,pt=k.cameras;W(k,ut);for(let Lt=0;Lt<pt.length;Lt++)W(pt[Lt],ut);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),G(V,k,ut)};function G(V,lt,gt){gt===null?V.matrix.copy(lt.matrixWorld):(V.matrix.copy(gt.matrixWorld),V.matrix.invert(),V.matrix.multiply(lt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(lt.projectionMatrix),V.projectionMatrixInverse.copy(lt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ur*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(V){return m[V]};let j=null;function X(V,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ut=!1;gt.length!==k.cameras.length&&(k.cameras.length=0,ut=!0);for(let zt=0;zt<gt.length;zt++){let Kt=gt[zt],jt=null;if(d!==null)jt=d.getViewport(Kt);else{let bt=u.getViewSubImage(f,Kt);jt=bt.viewport,zt===0&&(t.setRenderTargetTextures(M,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(M))}let rt=F[zt];rt===void 0&&(rt=new on,rt.layers.enable(zt),rt.viewport=new Oe,F[zt]=rt),rt.matrix.fromArray(Kt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Kt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(jt.x,jt.y,jt.width,jt.height),zt===0&&(k.matrix.copy(rt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ut===!0&&k.cameras.push(rt)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let zt=u.getDepthInformation(gt[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,i.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<gt.length;zt++){let Kt=gt[zt].camera;if(Kt){let jt=m[Kt];jt||(jt=new Za,m[Kt]=jt);let rt=u.getCameraImage(Kt);jt.sourceTexture=rt}}}}for(let gt=0;gt<w.length;gt++){let ut=S[gt],pt=w[gt];ut!==null&&pt!==void 0&&pt.update(ut,lt,c||a)}j&&j(V,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let nt=new d_;nt.setAnimationLoop(X),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}},Qw=new ge,w_=new be;w_.set(-1,0,0,0,1,0,0,0,1);function jw(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Mm(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(w_),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tT(s,t,e,n){let i={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,y){let M=i[_.id];M===void 0&&(p(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(_,w);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=s.createBuffer(),M=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(_){let y=i[_.id],M=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],S,C,w);else h(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,y,M,w){if(f(_,y,M,w)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let C=0;C<v.length;C++){let R=v[C],N=x(R,!0);u(R,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,w){let S=_.value,v=y+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],C=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(C=!0);return C}return d(S,w,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,w=16;for(let v=0,b=y.length;v<b;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,N=C.length;R<N;R++){let F=C[R],k=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(y[v])||Array.isArray(F.value),I=M;for(let D=0,Q=k.length;D<Q;D++){let W=k[D],G=x(W,L),j=M%w,X=j%G.boundary,nt=j+X;M+=X,nt!==0&&w-nt<G.storage&&(M+=w-nt),D===0&&(I=M),M+=G.storage}let U=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new U((M-I)/Float32Array.BYTES_PER_ELEMENT),F.__offset=I}}let S=M%w;return S>0&&(M+=w-S),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var eT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function nT(){return ys===null&&(ys=new Kn(eT,16,16,zs,hi),ys.name="DFG_LUT",ys.minFilter=ln,ys.magFilter=ln,ys.wrapS=Jn,ys.wrapT=Jn,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var ch=class{constructor(t={}){let{canvas:e=xm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ti}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Ac,Ec,So]),m=new Set([ti,Mi,sa,ur,bc,wc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,S=null,v=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,k=null,L=null,I=null;this._outputColorSpace=Mn;let U=0,D=0,Q=null,W=-1,G=null,j=new Oe,X=new Oe,nt=null,V=new kt(0),lt=0,gt=e.width,ut=e.height,pt=1,Lt=null,Gt=null,zt=new Oe(0,0,gt,ut),Kt=new Oe(0,0,gt,ut),jt=!1,rt=new us,bt=new qa,_t=!1,Pt=!1,ct=new ge,At=new A,ft=new Oe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function se(){return Q===null?pt:1}let B=n;function Ze(E,z){return e.getContext(E,z)}let pe,Le,Nt,qe,le,me,P,T,Y,wt,st,Dt,Bt,q,J,vt,O,ht,it,Ot,It,Ut,ne;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),B===null){let z="webgl2";if(B=Ze(z,E),B===null)throw Ze(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),re("WebGLRenderer: "+E.message),E}function ve(){pe=new pb(B),pe.init(),It=new b_(B,pe),Le=new ib(B,pe,t,It),Nt=new $w(B,pe),Le.reversedDepthBuffer&&f&&Nt.buffers.depth.setReversed(!0),k=B.createFramebuffer(),L=B.createFramebuffer(),I=B.createFramebuffer(),qe=new xb(B),le=new Nw,me=new Zw(B,pe,Nt,le,Le,It,qe),P=new db(R),T=new vM(B),Ut=new eb(B,T),Y=new mb(B,T,qe,Ut),wt=new vb(B,Y,T,Ut,qe),ht=new _b(B,Le,me),J=new sb(le),st=new Lw(R,P,pe,Le,Ut,J),Dt=new jw(R,le),Bt=new Fw,q=new Gw(pe),O=new tb(R,P,Nt,wt,p,l),vt=new Yw(R,wt,Le),ne=new tT(B,qe,Le,Nt),it=new nb(B,pe,qe),Ot=new gb(B,pe,qe),qe.programs=st.programs,R.capabilities=Le,R.extensions=pe,R.properties=le,R.renderLists=Bt,R.shadowMap=vt,R.state=Nt,R.info=qe}x!==ti&&(C=new Mb(x,e.width,e.height,o,i,r));let Rt=new Um(R,B);this.xr=Rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(E){E!==void 0&&(pt=E,this.setSize(gt,ut,!1))},this.getSize=function(E){return E.set(gt,ut)},this.setSize=function(E,z,tt=!0){if(Rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=E,ut=z,e.width=Math.floor(E*pt),e.height=Math.floor(z*pt),tt===!0&&(e.style.width=E+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(gt*pt,ut*pt).floor()},this.setDrawingBufferSize=function(E,z,tt){gt=E,ut=z,pt=tt,e.width=Math.floor(E*tt),e.height=Math.floor(z*tt),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===ti){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,z,tt,Z){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,z,tt,Z),Nt.viewport(j.copy(zt).multiplyScalar(se()).round())},this.getScissor=function(E){return E.copy(Kt)},this.setScissor=function(E,z,tt,Z){E.isVector4?Kt.set(E.x,E.y,E.z,E.w):Kt.set(E,z,tt,Z),Nt.scissor(X.copy(Kt).multiplyScalar(se()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){Nt.setScissorTest(jt=E)},this.setOpaqueSort=function(E){Lt=E},this.setTransparentSort=function(E){Gt=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,tt=!0){let Z=0;if(E){let K=!1;if(Q!==null){let Ft=Q.texture.format;K=g.has(Ft)}if(K){let Ft=Q.texture.type,qt=m.has(Ft),Ct=O.getClearColor(),Et=O.getClearAlpha(),Zt=Ct.r,de=Ct.g,Me=Ct.b;qt?(_[0]=Zt,_[1]=de,_[2]=Me,_[3]=Et,B.clearBufferuiv(B.COLOR,0,_)):(y[0]=Zt,y[1]=de,y[2]=Me,y[3]=Et,B.clearBufferiv(B.COLOR,0,y))}else Z|=B.COLOR_BUFFER_BIT}z&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),O.dispose(),Bt.dispose(),q.dispose(),me.dispose(),le.dispose(),P.dispose(),wt.dispose(),Y.dispose(),Ut.dispose(),ne.dispose(),st.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",vh),Rt.removeEventListener("sessionend",et),at.stop()};function ae(E){E.preventDefault(),ka("WebGLRenderer: Context Lost."),N=!0}function Ae(){ka("WebGLRenderer: Context Restored."),N=!1;let E=qe.autoReset,z=vt.enabled,tt=vt.autoUpdate,Z=vt.needsUpdate,K=vt.type;ve(),qe.autoReset=E,vt.enabled=z,vt.autoUpdate=tt,vt.needsUpdate=Z,vt.type=K}function Wt(E){re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function We(E){let z=E.target;z.removeEventListener("dispose",We),Rn(z)}function Rn(E){Ms(E),le.remove(E)}function Ms(E){let z=le.get(E).programs;z!==void 0&&(z.forEach(function(tt){st.releaseProgram(tt)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,tt,Z,K,Ft){z===null&&(z=ie);let qt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ct=Vt(E,z,tt,Z,K);Nt.setMaterial(Z,qt);let Et=tt.index,Zt=1;if(Z.wireframe===!0){if(Et=Y.getWireframeAttribute(tt),Et===void 0)return;Zt=2}let de=tt.drawRange,Me=tt.attributes.position,yt=de.start*Zt,Jt=(de.start+de.count)*Zt;Ft!==null&&(yt=Math.max(yt,Ft.start*Zt),Jt=Math.min(Jt,(Ft.start+Ft.count)*Zt)),Et!==null?(yt=Math.max(yt,0),Jt=Math.min(Jt,Et.count)):Me!=null&&(yt=Math.max(yt,0),Jt=Math.min(Jt,Me.count));let we=Jt-yt;if(we<0||we===1/0)return;Ut.setup(K,Z,Ct,tt,Et);let oe,Tt=it;if(Et!==null&&(oe=T.get(Et),Tt=Ot,Tt.setIndex(oe)),K.isMesh)Z.wireframe===!0?(Nt.setLineWidth(Z.wireframeLinewidth*se()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(K.isLine){let Se=Z.linewidth;Se===void 0&&(Se=1),Nt.setLineWidth(Se*se()),K.isLineSegments?Tt.setMode(B.LINES):K.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else K.isPoints?Tt.setMode(B.POINTS):K.isSprite&&Tt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Se=K._multiDrawStarts,Mt=K._multiDrawCounts,Pe=K._multiDrawCount,ce=Et?T.get(Et).bytesPerElement:1,Ge=le.get(Z).currentProgram.getUniforms();for(let ze=0;ze<Pe;ze++)Ge.setValue(B,"_gl_DrawID",ze),Tt.render(Se[ze]/ce,Mt[ze])}else if(K.isInstancedMesh)Tt.renderInstances(yt,we,K.count);else if(tt.isInstancedBufferGeometry){let Se=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Mt=Math.min(tt.instanceCount,Se);Tt.renderInstances(yt,we,Mt)}else Tt.render(yt,we)};function gd(E,z,tt,Z){F!==null&&E.isNodeMaterial&&F.setObject(Z,E),_t===!0&&J.setState(E,tt,!1),E.transparent===!0&&E.side===Ni&&E.forceSinglePass===!1?(E.side=qn,E.needsUpdate=!0,ue(E,z,Z),E.side=Ji,E.needsUpdate=!0,ue(E,z,Z),E.side=Ni):ue(E,z,Z)}this.compile=function(E,z,tt=null){tt===null&&(tt=E),F!==null&&F.renderStart(E,z,tt),S=q.get(tt),S.init(z),b.push(S),tt.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),E!==tt&&E.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,_t=J.init(this.clippingPlanes,Pt),_t===!0&&J.setGlobalState(this.clippingPlanes,z),F!==null&&vt.render(S.state.shadowsArray,tt,z);let Z=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ft=K.material;if(Ft)if(Array.isArray(Ft))for(let qt=0;qt<Ft.length;qt++){let Ct=Ft[qt];gd(Ct,tt,z,K),Z.add(Ct)}else gd(Ft,tt,z,K),Z.add(Ft)}),S=b.pop(),F!==null&&F.renderEnd(),Z},this.compileAsync=function(E,z,tt=null){let Z=this.compile(E,z,tt);return new Promise(K=>{function Ft(){if(Z.forEach(function(qt){let Et=le.get(qt).currentProgram;(Et===void 0||Et.isReady())&&Z.delete(qt)}),Z.size===0){K(E);return}setTimeout(Ft,10)}pe.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let _h=null;function ye(E){_h&&_h(E)}function vh(){at.stop()}function et(){at.start()}let at=new d_;at.setAnimationLoop(ye),typeof self<"u"&&at.setContext(self),this.setAnimationLoop=function(E){_h=E,Rt.setAnimationLoop(E),E===null?at.stop():at.start()},Rt.addEventListener("sessionstart",vh),Rt.addEventListener("sessionend",et),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,z);let tt=Rt.enabled===!0&&Rt.isPresenting===!0,Z=C!==null&&(Q===null||tt)&&C.begin(R,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(z),z=Rt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,Q),S=q.get(E,b.length),S.init(z),S.state.textureUnits=me.getTextureUnits(),b.push(S),ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?bt.setFromArrayCamera(z):rt.setFromProjectionMatrix(ct,oi,z.reversedDepth),Pt=this.localClippingEnabled,_t=J.init(this.clippingPlanes,Pt),w=Bt.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let qt=R.xr.getDepthSensingMesh();qt!==null&&xt(qt,z,-1/0,R.sortObjects)}xt(E,z,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Lt,Gt),$t=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,$t&&O.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),_t===!0&&J.beginShadows();let K=S.state.shadowsArray;if(vt.render(K,E,z),_t===!0&&J.endShadows(),(Z&&C.hasRenderPass())===!1){let qt=w.opaque,Ct=w.transmissive;if(S.setupLights(),z.isArrayCamera){let Et=z.cameras;if(Ct.length>0)for(let Zt=0,de=Et.length;Zt<de;Zt++){let Me=Et[Zt];te(qt,Ct,E,Me)}$t&&O.render(E);for(let Zt=0,de=Et.length;Zt<de;Zt++){let Me=Et[Zt];dt(w,E,Me,Me.viewport)}}else Ct.length>0&&te(qt,Ct,E,z),$t&&O.render(E),dt(w,E,z)}Q!==null&&D===0&&(me.updateMultisampleRenderTarget(Q),me.updateRenderTargetMipmap(Q)),Z&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),Ut.resetDefaultState(),W=-1,G=null,b.pop(),b.length>0?(S=b[b.length-1],me.setTextureUnits(S.state.textureUnits),_t===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function xt(E,z,tt,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let qt=z.isArrayCamera?bt:rt;if(!E.frustumCulled||E.intersectsFrustum(qt)){Z&&ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ct);let Ct=wt.update(E),Et=E.material;Et.visible&&w.push(E,Ct,Et,tt,ft.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let qt=z.isArrayCamera?bt:rt;if(!E.frustumCulled||E.intersectsFrustum(qt)){let Ct=wt.update(E),Et=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ft.copy(E.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ft.copy(Ct.boundingSphere.center)),ft.applyMatrix4(E.matrixWorld).applyMatrix4(ct)),Array.isArray(Et)){let Zt=Ct.groups;for(let de=0,Me=Zt.length;de<Me;de++){let yt=Zt[de],Jt=Et[yt.materialIndex];Jt&&Jt.visible&&w.push(E,Ct,Jt,tt,ft.z,yt,z)}}else Et.visible&&w.push(E,Ct,Et,tt,ft.z,null,z)}}}let Ft=E.children;for(let qt=0,Ct=Ft.length;qt<Ct;qt++)xt(Ft[qt],z,tt,Z)}function dt(E,z,tt,Z){let{opaque:K,transmissive:Ft,transparent:qt}=E;S.setupLightsView(tt),_t===!0&&J.setGlobalState(R.clippingPlanes,tt),Z&&Nt.viewport(j.copy(Z)),K.length>0&&ee(K,z,tt),Ft.length>0&&ee(Ft,z,tt),qt.length>0&&ee(qt,z,tt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function te(E,z,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let yt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Pn(1,1,{generateMipmaps:!0,type:yt?hi:ti,minFilter:Ui,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Ft=S.state.transmissionRenderTarget[Z.id],qt=Z.viewport||j;Ft.setSize(qt.z*R.transmissionResolutionScale,qt.w*R.transmissionResolutionScale);let Ct=R.getRenderTarget(),Et=R.getActiveCubeFace(),Zt=R.getActiveMipmapLevel();R.setRenderTarget(Ft),R.getClearColor(V),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),$t&&O.render(tt);let de=R.toneMapping;R.toneMapping=yi;let Me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),_t===!0&&J.setGlobalState(R.clippingPlanes,Z),ee(E,tt,Z),me.updateMultisampleRenderTarget(Ft),me.updateRenderTargetMipmap(Ft),pe.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let Jt=0,we=z.length;Jt<we;Jt++){let oe=z[Jt],{object:Tt,geometry:Se,material:Mt,group:Pe}=oe;if(Mt.side===Ni&&Tt.layers.test(Z.layers)){let ce=Mt.side;Mt.side=qn,Mt.needsUpdate=!0,Ne(Tt,tt,Z,Se,Mt,Pe),Mt.side=ce,Mt.needsUpdate=!0,yt=!0}}yt===!0&&(me.updateMultisampleRenderTarget(Ft),me.updateRenderTargetMipmap(Ft))}R.setRenderTarget(Ct,Et,Zt),R.setClearColor(V,lt),Me!==void 0&&(Z.viewport=Me),R.toneMapping=de}function ee(E,z,tt){let Z=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Ft=E.length;K<Ft;K++){let qt=E[K],{object:Ct,geometry:Et,group:Zt}=qt,de=qt.material;de.allowOverride===!0&&Z!==null&&(de=Z),Ct.layers.test(tt.layers)&&Ne(Ct,z,tt,Et,de,Zt)}}function Ne(E,z,tt,Z,K,Ft){F!==null&&K.isNodeMaterial&&F.setObject(E,K),E.onBeforeRender(R,z,tt,Z,K,Ft),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,z,tt,Z,E,Ft),K.transparent===!0&&K.side===Ni&&K.forceSinglePass===!1?(K.side=qn,K.needsUpdate=!0,R.renderBufferDirect(tt,z,Z,K,E,Ft),K.side=Ji,K.needsUpdate=!0,R.renderBufferDirect(tt,z,Z,K,E,Ft),K.side=Ni):R.renderBufferDirect(tt,z,Z,K,E,Ft),E.onAfterRender(R,z,tt,Z,K,Ft)}function Ue(E){let z=0;for(let tt of E)tt.texture!==null&&z++;return z}function ue(E,z,tt){z.isScene!==!0&&(z=ie);let Z=le.get(E),K=S.state.lights,Ft=S.state.shadowsArray,qt=K.state.version,Ct=st.getParameters(E,K.state,Ft,z,tt,S.state.lightProbeGridArray),Et=st.getProgramCacheKey(Ct),Zt=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let de=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=P.get(E.envMap||Z.environment,de),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",We),Zt=new Map,Z.programs=Zt,Z.programVariants=new Map);let Me=Zt.get(Et);if(Me!==void 0){if(Z.currentProgram===Me&&Z.lightsStateVersion===qt)return Ln(E,Ct),Me}else Ct.uniforms=st.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,tt,Ct),E.onBeforeCompile(Ct,R),Me=st.acquireProgram(Ct,Et),Zt.set(Et,Me),Z.uniforms=Ct.uniforms;let yt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(yt.clippingPlanes=J.uniform),Ln(E,Ct),Z.needsLights=Ye(E),Z.lightsStateVersion=qt,Z.needsLights&&(yt.ambientLightColor.value=K.state.ambient,yt.lightProbe.value=K.state.probe,yt.sunLights.value=K.state.sun,yt.sunLightShadows.value=K.state.sunShadow,yt.directionalLights.value=K.state.directional,yt.directionalLightShadows.value=K.state.directionalShadow,yt.spotLights.value=K.state.spot,yt.spotLightShadows.value=K.state.spotShadow,yt.rectAreaLights.value=K.state.rectArea,yt.ltc_1.value=K.state.rectAreaLTC1,yt.ltc_2.value=K.state.rectAreaLTC2,yt.pointLights.value=K.state.point,yt.pointLightShadows.value=K.state.pointShadow,yt.hemisphereLights.value=K.state.hemi,yt.sunShadowMatrix.value=K.state.sunShadowMatrix,yt.sunShadowCascade.value=K.state.sunShadowCascade,yt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,yt.spotLightMatrix.value=K.state.spotLightMatrix,yt.spotLightMap.value=K.state.spotLightMap,yt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Ue(S.state.lightProbeGridArray),Z.currentProgram=Me,Z.uniformsList=null,Me}function nn(E,z,tt,Z,K){let Ft=le.get(E),qt=Ft.currentProgram.id+","+Z+","+K,Ct=Ft.programVariants.get(qt);return Ct===void 0?(Ct=ue(E,z,tt),Ft.programVariants.set(qt,Ct)):(Ft.currentProgram=Ct,Ft.uniformsList=null,Ft.outputColorSpace=Z,Ft.toneMapping=K),Ct}function sn(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Co.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ln(E,z){let tt=le.get(E);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function Vt(E,z,tt,Z,K){z.isScene!==!0&&(z=ie),me.resetTextureUnits();let Ft=z.fog,qt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Ct=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:De.workingColorSpace,Et=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Zt=P.get(Z.envMap||qt,Et),de=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Me=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),yt=!!tt.morphAttributes.position,Jt=!!tt.morphAttributes.normal,we=!!tt.morphAttributes.color,oe=yi;Z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(oe=R.toneMapping);let Tt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Se=Tt!==void 0?Tt.length:0,Mt=le.get(Z),Pe=S.state.lights;if(_t===!0&&(Pt===!0||E!==G)){let Ie=E===G&&Z.id===W;J.setState(Z,E,Ie)}let ce=!1,Ge=!1;Z.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Pe.state.version||K.isBatchedMesh&&Mt.batching===!1||!K.isBatchedMesh&&Mt.batching===!0||K.isBatchedMesh&&Mt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Mt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Mt.instancing===!1||!K.isInstancedMesh&&Mt.instancing===!0||K.isSkinnedMesh&&Mt.skinning===!1||!K.isSkinnedMesh&&Mt.skinning===!0||K.isInstancedMesh&&Mt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Mt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Mt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Mt.instancingMorph===!1&&K.morphTexture!==null||Mt.envMap!==Zt||Z.fog===!0&&Mt.fog!==Ft||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==J.numPlanes||Mt.numIntersection!==J.numIntersection)||Mt.vertexAlphas!==de||Mt.vertexTangents!==Me||Mt.morphTargets!==yt||Mt.morphNormals!==Jt||Mt.morphColors!==we||Mt.morphTargetsCount!==Se||Mt.numLightProbeGrids!==Ue(S.state.lightProbeGridArray)?ce=!0:(Mt.outputColorSpace!==Ct||Mt.toneMapping!==oe)&&(Ge=!0):(ce=!0,Mt.__version=Z.version);let ze=Mt.currentProgram;(ce===!0||Ge===!0)&&(ze=Ge===!0?nn(Z,z,K,Ct,oe):ue(Z,z,K),F&&Z.isNodeMaterial&&F.onUpdateProgram(Z,ze,Mt));let _n=!1,Qe=!1,cn=!1,Te=ze.getUniforms(),an=Mt.uniforms;if(Nt.useProgram(ze.program)&&(_n=!0,Qe=!0,cn=!0),Z.id!==W&&(W=Z.id,Qe=!0),_n||G!==E){Nt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",E.projectionMatrix),Te.setValue(B,"viewMatrix",E.matrixWorldInverse);let Je=Te.map.cameraPosition;Je!==void 0&&Je.setValue(B,At.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Te.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,Qe=!0,cn=!0)}if(Mt.needsLights&&(Pe.state.sunShadowMap.length>0&&Te.setValue(B,"sunShadowMap",Pe.state.sunShadowMap,me),Pe.state.directionalShadowMap.length>0&&Te.setValue(B,"directionalShadowMap",Pe.state.directionalShadowMap,me),Pe.state.spotShadowMap.length>0&&Te.setValue(B,"spotShadowMap",Pe.state.spotShadowMap,me),Pe.state.pointShadowMap.length>0&&Te.setValue(B,"pointShadowMap",Pe.state.pointShadowMap,me)),K.isSkinnedMesh){Te.setOptional(B,K,"bindMatrix"),Te.setOptional(B,K,"bindMatrixInverse");let Ie=K.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Te.setValue(B,"boneTexture",Ie.boneTexture,me))}K.isBatchedMesh&&(Te.setOptional(B,K,"batchingTexture"),Te.setValue(B,"batchingTexture",K._matricesTexture,me),Te.setOptional(B,K,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",K._indirectTexture,me),Te.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",K._colorsTexture,me));let dn=tt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ht.update(K,tt,ze),(Qe||Mt.receiveShadow!==K.receiveShadow)&&(Mt.receiveShadow=K.receiveShadow,Te.setValue(B,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(an.envMapIntensity.value=z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=nT()),Qe){if(Te.setValue(B,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&He(an,cn),Ft&&Z.fog===!0&&Dt.refreshFogUniforms(an,Ft),Dt.refreshMaterialUniforms(an,Z,pt,ut,S.state.transmissionRenderTarget[E.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let Ie=M,Je=0;for(let vn of S.state.lightProbeGridArray)vn.texture!==null&&(Ie.textures[Je]=vn.texture,Ie.min[Je]=vn.boundingBox.min,Ie.max[Je]=vn.boundingBox.max,Ie.resolution[Je]=vn.resolution,Je++);for(let vn in Ie)Ie[vn].length=Je;an.probesSH.value=Ie.textures,an.probesMin.value=Ie.min,an.probesMax.value=Ie.max,an.probesResolution.value=Ie.resolution}Co.upload(B,sn(Mt),an,me)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Co.upload(B,sn(Mt),an,me),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Te.setValue(B,"center",K.center),Te.setValue(B,"modelViewMatrix",K.modelViewMatrix),Te.setValue(B,"normalMatrix",K.normalMatrix),Te.setValue(B,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Ie=Z.uniformsGroups;for(let Je=0,vn=Ie.length;Je<vn;Je++){let Bi=Ie[Je];ne.update(Bi,ze),ne.bind(Bi,ze)}}return ze}function He(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Ye(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,z,tt){let Z=le.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=z,le.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let tt=le.get(E);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,tt=0){Q=E,U=z,D=tt;let Z=null,K=!1,Ft=!1;if(E){let Ct=le.get(E);if(Ct.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(B.FRAMEBUFFER,Ct.__webglFramebuffer),j.copy(E.viewport),X.copy(E.scissor),nt=E.scissorTest,Nt.viewport(j),Nt.scissor(X),Nt.setScissorTest(nt),W=-1;return}else if(Ct.__webglFramebuffer===void 0)me.setupRenderTarget(E);else if(Ct.__hasExternalTextures)me.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let de=E.depthTexture;if(Ct.__boundDepthTexture!==de){if(de!==null&&le.has(de)&&(E.width!==de.image.width||E.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Ft=!0);let Zt=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?Z=Zt[z][tt]:Z=Zt[z],K=!0):E.samples>0&&me.useMultisampledRTT(E)===!1?Z=le.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[tt]:Z=Zt,j.copy(E.viewport),X.copy(E.scissor),nt=E.scissorTest}else j.copy(zt).multiplyScalar(pt).floor(),X.copy(Kt).multiplyScalar(pt).floor(),nt=jt;if(tt!==0&&(Z=k),Nt.bindFramebuffer(B.FRAMEBUFFER,Z)&&Nt.drawBuffers(E,Z),Nt.viewport(j),Nt.scissor(X),Nt.setScissorTest(nt),K){let Ct=le.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,tt)}else if(Ft){let Ct=z;for(let Et=0;Et<E.textures.length;Et++){let Zt=le.get(E.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Zt.__webglTexture,tt,Ct)}}else if(E!==null&&tt!==0){let Ct=le.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ct.__webglTexture,tt)}W=-1};function di(E){let z=le.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Le.textureFormatReadable(E.format),z.__typeReadable=Le.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,tt,Z,K,Ft,qt,Ct=0){if(!(E&&E.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Et=Et[qt],Array.isArray(Et)&&(Et=Et[0])),Et){Nt.bindFramebuffer(B.FRAMEBUFFER,Et);try{let Zt=E.textures[Ct],de=Zt.format,Me=Zt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ct);let yt=di(Zt);if(yt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&tt>=0&&tt<=E.height-K&&B.readPixels(z,tt,Z,K,It.convert(de),It.convert(Me),Ft)}finally{let Zt=Q!==null?le.get(Q).__webglFramebuffer:null;Nt.bindFramebuffer(B.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,z,tt,Z,K,Ft,qt,Ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Et=Et[qt],Array.isArray(Et)&&(Et=Et[0])),Et)if(z>=0&&z<=E.width-Z&&tt>=0&&tt<=E.height-K){Nt.bindFramebuffer(B.FRAMEBUFFER,Et);let Zt=E.textures[Ct],de=Zt.format,Me=Zt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ct);let yt=di(Zt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.bufferData(B.PIXEL_PACK_BUFFER,Ft.byteLength,B.STREAM_READ),B.readPixels(z,tt,Z,K,It.convert(de),It.convert(Me),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let we=Q!==null?le.get(Q).__webglFramebuffer:null;Nt.bindFramebuffer(B.FRAMEBUFFER,we);let oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Nx(B,oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ft),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Jt),B.deleteSync(oe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,tt=0){let Z=Math.pow(2,-tt),K=Math.floor(E.image.width*Z),Ft=Math.floor(E.image.height*Z),qt=z!==null?z.x:0,Ct=z!==null?z.y:0;me.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,qt,Ct,K,Ft),Nt.unbindTexture()},this.copyTextureToTexture=function(E,z,tt=null,Z=null,K=0,Ft=0){let qt,Ct,Et,Zt,de,Me,yt,Jt,we,oe=E.isCompressedTexture?E.mipmaps[Ft]:E.image;if(tt!==null)qt=tt.max.x-tt.min.x,Ct=tt.max.y-tt.min.y,Et=tt.isBox3?tt.max.z-tt.min.z:1,Zt=tt.min.x,de=tt.min.y,Me=tt.isBox3?tt.min.z:0;else{let Te=Math.pow(2,-K);qt=Math.floor(oe.width*Te),Ct=Math.floor(oe.height*Te),E.isDataArrayTexture?Et=oe.depth:E.isData3DTexture?Et=Math.floor(oe.depth*Te):Et=1,Zt=0,de=0,Me=0}Z!==null?(yt=Z.x,Jt=Z.y,we=Z.z):(yt=0,Jt=0,we=0);let Tt=It.convert(z.format),Se=It.convert(z.type),Mt;z.isData3DTexture?(me.setTexture3D(z,0),Mt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(me.setTexture2DArray(z,0),Mt=B.TEXTURE_2D_ARRAY):(me.setTexture2D(z,0),Mt=B.TEXTURE_2D),Nt.activeTexture(B.TEXTURE0),Nt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),Nt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Nt.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Pe=Nt.getParameter(B.UNPACK_ROW_LENGTH),ce=Nt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ge=Nt.getParameter(B.UNPACK_SKIP_PIXELS),ze=Nt.getParameter(B.UNPACK_SKIP_ROWS),_n=Nt.getParameter(B.UNPACK_SKIP_IMAGES);Nt.pixelStorei(B.UNPACK_ROW_LENGTH,oe.width),Nt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe.height),Nt.pixelStorei(B.UNPACK_SKIP_PIXELS,Zt),Nt.pixelStorei(B.UNPACK_SKIP_ROWS,de),Nt.pixelStorei(B.UNPACK_SKIP_IMAGES,Me);let Qe=E.isDataArrayTexture||E.isData3DTexture,cn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Te=le.get(E),an=le.get(z),dn=le.get(Te.__renderTarget),Ie=le.get(an.__renderTarget);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,dn.__webglFramebuffer),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Je=0;Je<Et;Je++)Qe&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.get(E).__webglTexture,K,Me+Je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.get(z).__webglTexture,Ft,we+Je)),B.blitFramebuffer(Zt,de,Zt+qt,de+Ct,yt,Jt,yt+qt,Jt+Ct,B.DEPTH_BUFFER_BIT,B.NEAREST);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||le.has(E)){let Te=le.get(E),an=le.get(z);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,L),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let dn=0;dn<Et;dn++)Qe?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,K,Me+dn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,K),cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,Ft,we+dn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,Ft),K!==0?B.blitFramebuffer(Zt,de,Zt+qt,de+Ct,yt,Jt,yt+qt,Jt+Ct,B.COLOR_BUFFER_BIT,B.NEAREST):cn?B.copyTexSubImage3D(Mt,Ft,yt,Jt,we+dn,Zt,de,qt,Ct):B.copyTexSubImage2D(Mt,Ft,yt,Jt,Zt,de,qt,Ct);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else cn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Mt,Ft,yt,Jt,we,qt,Ct,Et,Tt,Se,oe.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Mt,Ft,yt,Jt,we,qt,Ct,Et,Tt,oe.data):B.texSubImage3D(Mt,Ft,yt,Jt,we,qt,Ct,Et,Tt,Se,oe):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ft,yt,Jt,qt,Ct,Tt,Se,oe.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ft,yt,Jt,oe.width,oe.height,Tt,oe.data):B.texSubImage2D(B.TEXTURE_2D,Ft,yt,Jt,qt,Ct,Tt,Se,oe);Nt.pixelStorei(B.UNPACK_ROW_LENGTH,Pe),Nt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),Nt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),Nt.pixelStorei(B.UNPACK_SKIP_ROWS,ze),Nt.pixelStorei(B.UNPACK_SKIP_IMAGES,_n),Ft===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Mt),Nt.unbindTexture()},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&me.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?me.setTextureCube(E,0):E.isData3DTexture?me.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?me.setTexture2DArray(E,0):me.setTexture2D(E,0),Nt.unbindTexture()},this.resetState=function(){U=0,D=0,Q=null,Nt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var ud=class{constructor({p:t=0,size:e=.4,jitter:n=0,quiverJitter:i=n}={}){let r=Math.min(1,Math.max(0,(e-.12)/.58)),a=(1.14+(.88-1.14)*r)*(1+n*.03),o=1+r;Object.assign(this,{fs:a,p:t,v:0,target:t,locked:t>=1,atRest:!0,kUp:62*a*a,cUp:5*a*(1-.5*r),wL:2*Math.PI*4.5*(1+i*.03),zL:.04/Math.sqrt(o),dragL:3.5/Math.sqrt(o),fricL:2.2*a*(1+.8*r),kDn:10*a*a,cDn:4.5*a,gDn:5*a*a,antic:1.2*a,rest:.25,minBounce:.5*a})}reset(t=0){return Object.assign(this,{p:t,v:0,target:t,locked:t>=1,atRest:!0}),this}set(t){t!==this.target&&(t===0&&this.atRest&&this.p>=1&&(this.v=this.antic),this.target=t,this.atRest=!1,t===0&&(this.locked=!1))}step(t){let e=Math.max(1,Math.ceil(t*240)),n=t/e;for(let i=0;i<e&&!this.atRest;i++){let r;this.target===1?(!this.locked&&this.p>=1&&(this.locked=!0),r=this.locked?-this.wL*this.wL*(this.p-1)-(2*this.zL*this.wL+this.dragL*Math.abs(this.v)+this.fricL/(Math.abs(this.v)+.05))*this.v:this.kUp*(1-this.p)-this.cUp*this.v):(r=-this.kDn*this.p-this.cDn*this.v-this.gDn,this.v>0&&(r-=this.cUp*this.v*Math.min(1,this.p)),this.p>1&&(r-=this.wL*this.wL*(this.p-1)+2*this.zL*this.wL*this.v)),this.v+=r*n,this.p+=this.v*n,this.p<=0&&this.target===0&&(this.p=0,this.v=this.v<-this.minBounce?-this.v*this.rest:0,this.v===0&&(this.atRest=!0)),this.target===1&&Math.abs(this.p-1)<.002&&Math.abs(this.v)<.024&&(this.p=1,this.v=0,this.atRest=!0)}return this.p}};function Fm(s,t,e,{amp:n=1.5,hz:i=.6,phase:r=0,dir:a=.52,heroHeight:o=.6}={}){let l=.6/o;t*=l,e*=l;let c=Math.cos(a),h=Math.sin(a),u=(t*c+e*h)*(2*Math.PI/14)-s*(2*Math.PI/9)+1.7*Math.sin((e*c-t*h)*(2*Math.PI/14)*.6),f=(t*.31-e*.95)*(2*Math.PI/8)-s*(2*Math.PI/5.3),d=.5+.32*Math.sin(u)+.18*Math.sin(f),p=i*2*Math.PI*s+r-(t*c+e*h)*(2*Math.PI/5),x=.35+.65*d;return n*Math.PI/180*(.5*(d-.3)+x*(.55*Math.sin(p)+.1*Math.sin(2.31*p+1.7)))}var uh=class{constructor({step:t=.75,radius:e=0}={}){this.items=[],this.blocks=[],this.solids=[],this.step=t,this.radius=e,this._side=0,this._free=0}add(t){return this.items.push(t),t}block(t){this.blocks.push(t)}solid(t,e,n,{base:i=-1/0,top:r=1/0}={}){this.solids.push({x:t,z:e,r:n,base:i,top:r})}wall(t,e,n,i,{r=.3,base:a=-1/0,top:o=1/0,name:l="wall"}={}){this.solids.push({seg:[t,e,n,i],r,base:a,top:o,name:l})}_dist(t,e,n){if(!t.seg)return Math.hypot(e-t.x,n-t.z);let[i,r,a,o]=t.seg,l=a-i,c=o-r,h=Math.max(0,Math.min(1,((e-i)*l+(n-r)*c)/(l*l+c*c||1)));return Math.hypot(e-i-l*h,n-r-c*h)}why(t,e,n=0,i=!0){let r=this._top(t,e);if(!r)return"a block (water, a cliff)";for(let a of this.solids)if(this._dist(a,t,e)<a.r&&r.y>=a.base-this.step&&r.y<=a.top)return a.seg?`${a.name} [${a.seg.map(o=>+o.toFixed(1))}]`:`a solid at [${a.x.toFixed(1)}, ${a.z.toFixed(1)}] r ${a.r.toFixed(2)}`;if(Math.abs(r.y-n)>this.step)return`a step of ${(r.y-n).toFixed(2)} (limit ${this.step})${r.y>=10?": a wall":""}`;if(i&&this.radius>0)for(let a=0;a<8;a++){let o=this.why(t+Math.cos(a*Math.PI/4)*this.radius,e+Math.sin(a*Math.PI/4)*this.radius,r.y,!1);if(o)return`a foot on ${o}`}return null}_height(t,e,n){if(!t.isObject3D)return t.heightAt(e,n);let i=t.userData.walk,r=i.frame||t,a=t.position.constructor;r.updateWorldMatrix(!0,!1);let o=r.worldToLocal(new a(e,0,n)),l=i.heightAt(o.x,o.z);return l==null?null:r.localToWorld(new a(o.x,l,o.z)).y}_top(t,e){let n=null;for(let i of this.items){let r=this._height(i,t,e);r!=null&&(!n||r>n.y)&&(n={y:r,on:i})}return n||(this.blocks.some(i=>i(t,e))?null:{y:0,on:null})}surface(t,e){let n=this._top(t,e);if(!n)return null;for(let i of this.solids)if(this._dist(i,t,e)<i.r&&n.y>=i.base-this.step&&n.y<=i.top)return null;return n}_feet(t,e,n){let i=this.radius;if(!(i>0))return!0;for(let r=0;r<8;r++){let a=this.surface(t+Math.cos(r*Math.PI/4)*i,e+Math.sin(r*Math.PI/4)*i);if(!a||Math.abs(a.y-n)>this.step)return!1}return!0}move(t,e,n){let i=(c,h)=>{if(!c&&!h)return!1;let u=t.x+c,f=t.z+h,d=this.surface(u,f);return d&&Math.abs(d.y-t.y)<=this.step&&this._feet(u,f,d.y)?(t.x=u,t.y=d.y,t.z=f,!0):!1};if(i(e,n))return++this._free>8&&(this._side=0),!0;this._free=0;let r=Math.hypot(e,n),a=e/(r||1),o=n/(r||1),l=this._side?[this._side,-this._side]:[1,-1];for(let c of[.35,.7,1.05,1.4,1.75])for(let h of l){let u=Math.cos(c),f=Math.sin(c)*h,d=r*Math.max(.35,u);if(i((a*u-o*f)*d,(o*u+a*f)*d))return this._side=h,!0}return i(e,0)||i(0,n)}route(t,e,{speed:n=7,dt:i=1/60,maxTime:r=60,near:a=.25}={}){let o=[[t.x,t.y,t.z]],l=f=>({reached:h,of:e.length,trace:o,y:t.y,on:this.surface(t.x,t.z)?.on??null,...f}),c=(f,d)=>{let p=f-t.x,x=d-t.z,g=Math.hypot(p,x)||1,m=Math.min(g,Math.max(.3,n*i*4))/g;return l({stuck:[t.x,t.y,t.z],waypoint:h,blockedBy:this.why(t.x+p*m,t.z+x*m,t.y)||"sliding along a blocker without getting closer"})},h=0,u=0;for(let[f,d]of e){let p=1/0,x=0;for(;u<r;){let g=f-t.x,m=d-t.z,_=Math.hypot(g,m);if(_<a){h++;break}if(_<p-.02)p=_,x=0;else if((x+=i)>1)return c(f,d);let y=Math.min(_,n*i)/_;if(u+=i,!this.move(t,g*y,m*y))return c(f,d);o.length<4e3&&o.push([t.x,t.y,t.z])}if(u>=r)return l({stuck:[t.x,t.y,t.z],waypoint:h})}return l({})}};function A_(s,{color:t="#f6efe2",seed:e=7,size:n=512,unitsPerTile:i=6,normalStrength:r=2.5,fibres:a=1,mottle:o=.05}={}){let l=Ud({size:n,color:t,seed:e,fibres:a,mottle:o}),c=s.capabilities.getMaxAnisotropy(),h=new $i(l);h.colorSpace=Mn,h.wrapS=h.wrapT=Ls,h.anisotropy=c,h.repeat.set(1/i,1/i);let u=new $i(Fd(l,r));return u.wrapS=u.wrapT=Ls,u.anisotropy=c,u.repeat.set(1/i,1/i),{sheet:l,map:h,normalMap:u,unitsPerTile:i}}var Qi={wrap:{value:.3},leak:{value:new kt("#a0602c")},trans:{value:.3},transTint:{value:new kt("#ffb070")}},iT=`
varying vec3 vViewPosition;
uniform float uPaperWrap; uniform vec3 uPaperLeak; uniform float uPaperTrans; uniform vec3 uPaperTransTint;
float gPaperShadow = 1.0; float gPaperShadowT = 1.0;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float nl = dot( geometryNormal, directLight.direction );
  float front = saturate( ( nl + uPaperWrap ) / ( 1.0 + uPaperWrap ) );
  vec3 irradiance = front * directLight.color * mix( uPaperLeak, vec3( 1.0 ), gPaperShadow );
  float back = saturate( ( - nl + 0.1 ) / 1.1 );
  irradiance += back * uPaperTrans * uPaperTransTint * directLight.color * gPaperShadowT;
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  gPaperShadow = 1.0; gPaperShadowT = 1.0;
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,fh=null;function sT(){if(fh!==null)return fh;let s=Ee.lights_fragment_begin,e=s.indexOf("directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]");if(e<0)return console.warn("papercraft: lights chunk changed; paper shadows fall back to plain multiply"),fh=s,s;let n=s.indexOf(";",e)+1,i=s.slice(e+21,n);return fh=s.slice(0,e)+"gPaperShadow = "+i+`
#ifdef PAPERCRAFT_PCSS
gPaperShadowT = orLitT;
#else
gPaperShadowT = gPaperShadow;
#endif
`+s.slice(n),fh}function dh({color:s="#ffffff",map:t=null,normalMap:e=null,normalScale:n=.4,side:i=Ji,emissive:r=null,emissiveIntensity:a=1,vertexColors:o=!1,alphaTest:l=0}={}){let c=new qr({color:s,map:t,normalMap:e,side:i,vertexColors:o,...l>0?{alphaTest:l}:{}});return e&&c.normalScale.set(n,n),r&&(c.emissive.set(r),c.emissiveIntensity=a),c.onBeforeCompile=h=>{h.uniforms.uPaperWrap=Qi.wrap,h.uniforms.uPaperLeak=Qi.leak,h.uniforms.uPaperTrans=Qi.trans,h.uniforms.uPaperTransTint=Qi.transTint,h.fragmentShader=h.fragmentShader.replace("#include <lights_lambert_pars_fragment>",iT).replace("#include <lights_fragment_begin>",sT())},c.customProgramCacheKey=()=>l>0?"papercraft-paper-cutout":"papercraft-paper",c}function rT(s){let t=s.clone();return t.onBeforeCompile=s.onBeforeCompile,t.customProgramCacheKey=s.customProgramCacheKey,t}function aT(s,t="#f4e6c8"){let[e,n,i]=Gs(s);return(.2126*e+.7152*n+.0722*i)/255<.42?ki(ni(s,-.5),t,.06):ki(ni(s,-.45),t,.1)}var Hm=1;function R_(s=1){Hm=Math.max(.25,Number(s)||1)}function ji(s,{paint:t=null,paper:e,thickness:n=.08,edgeWidth:i=.06,edgeColor:r="auto",ink:a="#3a291c",keyline:o=!1,contact:l={amount:.12,height:.4},pxPerUnit:c=64,backRes:h=.5,seed:u=1,back:f="kraft",tone:d=.04,geomPts:p=null,materials:x=null,folds:g=["bottom"],rimLight:m=[-.55,.83],glowColor:_="#ffc45a",glow:y=2.2,effects:M=1,holes:w=null}={}){let S=new ds((p||s).map(([G,j])=>new mt(G,j)));w&&w.length&&(S.holes=w.map(G=>new fs(G.map(([j,X])=>new mt(j,X)))));let v=new Xr(S,{depth:n,bevelEnabled:!1,curveSegments:1});v.translate(0,0,-n/2);let b=()=>{let G=v.groups.find(X=>X.materialIndex===0),j=v.groups.find(X=>X.materialIndex===1);v.clearGroups(),v.addGroup(G.start,G.count/2,2),v.addGroup(G.start+G.count/2,G.count/2,0),v.addGroup(j.start,j.count,1)};if(x){x.length>2&&b();let G=new tn(v,x);return G.castShadow=G.receiveShadow=!0,G.userData.card={thickness:n,outline:p||s},G}if(!e||!e.sheet||!e.map)throw new Error("papercraft makeCard: pass { paper } from paperTextures(renderer, ...) (or prebuilt { materials })");let C=ii(u*7919+13),R=G=>{l&&l.amount>0&&G.draw(j=>{let X=j.createLinearGradient(0,G.box.y0,0,G.box.y0+l.height),[nt,V,lt]=l.color?Gs(l.color):[60,34,14];X.addColorStop(0,`rgba(${nt},${V},${lt},${l.amount})`),X.addColorStop(1,`rgba(${nt},${V},${lt},0)`),j.fillStyle=X,j.fillRect(G.box.x0-1,G.box.y0-1,G.box.w+2,l.height+1)}),o&&G.outline(a),i>0&&G.rim({width:i,color:r,skip:oT(g,G.box),light:m})},N=r==="auto"?"#d9c8a8":r,F=Lh(s,{pxPerUnit:c,scale:Hm,sheet:e.sheet,seed:u,bleed:N,effects:M,holes:w,paint:G=>{t?t(G):G.fill("#efe6d2"),R(G)}}),k=F.mean,L=1+(C()*2-1)*d,I=new kt().setRGB(L*(1+(L-1)*.35),L,L*(1-(L-1)*.5)),U=(G,j)=>{let X=new $i(G.canvas);X.colorSpace=Mn,X.anisotropy=e.map.anisotropy;let{x0:nt,y0:V,w:lt,h:gt}=F.box;X.repeat.set((j?-1:1)/lt,1/gt),X.offset.set(j?F.box.x1/lt:-nt/lt,-V/gt);let ut=dh({map:X,normalMap:e.normalMap,normalScale:.7});if(ut.color.copy(I),G.glow&&!j){let pt=new $i(G.glow);pt.colorSpace=Mn,pt.repeat.copy(X.repeat),pt.offset.copy(X.offset),ut.emissiveMap=pt,ut.emissive.set(_),ut.emissiveIntensity=y}return ut},D=dh({color:aT(k),map:e.map,normalMap:e.normalMap,normalScale:.25}),Q=[U(F,!1),D];if(f==="mirror")Q.push(U({...F,glow:null},!0)),b();else if(f){let G=typeof f=="function"?f:X=>{X.fill(ki(k,"#e8d3ac",.45)),X.innerShade("#5a3a20",{alpha:.25,blurPx:10}),R(X)},j=Lh(s.map(([X,nt])=>[-X,nt]),{pxPerUnit:c*h,scale:Hm,sheet:e.sheet,seed:u+1,paint:G,bleed:N,effects:0,holes:w&&w.map(X=>X.map(([nt,V])=>[-nt,V]))});Q.push(U(j,!0)),b()}let W=new tn(v,Q);return W.castShadow=!0,W.receiveShadow=!0,W.userData.card={thickness:n,box:F.box,color:k,outline:p||s},W.userData.setGlow=G=>{Q[0].emissiveMap&&(Q[0].emissiveIntensity=G)},W}function oT(s,t){if(!s||Array.isArray(s)&&!s.length)return null;if(typeof s=="function")return s;let e=1e-4*Math.max(t.w,t.h),n=(i,r)=>Math.abs(i-r)<e;return(i,r,a,o)=>s.some(l=>l==="bottom"&&n(r,t.y0)&&n(o,t.y0)||l==="top"&&n(r,t.y1)&&n(o,t.y1)||l==="left"&&n(i,t.x0)&&n(a,t.x0)||l==="right"&&n(i,t.x1)&&n(a,t.x1))}function C_(s,{tol:t=.004,grid:e=12}={}){s.updateMatrixWorld(!0);let n=[];s.traverse(c=>{c.isMesh&&c.visible&&c.userData.card&&c.userData.card.outline&&n.push(c)});let i=(c,h,u)=>{let f=!1;for(let d=0,p=c.length-1;d<c.length;p=d++){let[x,g]=c[d],[m,_]=c[p];g>u!=_>u&&h<(m-x)*(u-g)/(_-g)+x&&(f=!f)}return f},r=n.map((c,h)=>{let{outline:u,thickness:f}=c.userData.card,d=1/0,p=-1/0,x=1/0,g=-1/0;for(let[S,v]of u)d=Math.min(d,S),p=Math.max(p,S),x=Math.min(x,v),g=Math.max(g,v);let m=Math.max(p-d,g-x)/e,_=[];for(let S=0;S<e;S++)for(let v=0;v<e;v++){let b=d+(p-d)*(S+.5)/e,C=x+(g-x)*(v+.5)/e;i(u,b,C)&&_.push([b,C])}for(let S=0;S<u.length;S++){let[v,b]=u[S],[C,R]=u[(S+1)%u.length],N=Math.max(1,Math.ceil(Math.hypot(C-v,R-b)/m));for(let F=0;F<N;F++)_.push([v+(C-v)*F/N,b+(R-b)*F/N])}let y=_.map(([S,v])=>new A(S,v,0).applyMatrix4(c.matrixWorld)),M=c.matrixWorld.elements,w=Math.hypot(M[8],M[9],M[10]);return{outline:u,half:f*w/2,sz:w,n:new A(M[8],M[9],M[10]).divideScalar(w),pts:y,inv:c.matrixWorld.clone().invert(),box:new fn().setFromPoints(y),slot:c.userData.card.slot,name:c.name||c.parent?.name||`card ${h}`}}),a=new A,o=[],l=(c,h)=>{let u=h.half+c.half*Math.abs(c.n.dot(h.n))-t,f=!1,d=!1,p=1/0;for(let x of c.pts){if(a.copy(x).applyMatrix4(h.inv),!i(h.outline,a.x,a.y))continue;let g=a.z*h.sz;p=Math.min(p,Math.abs(g)),g>u?f=!0:g<-u&&(d=!0)}return f&&d?{kind:"through",depth:+p.toFixed(3)}:p<u?{kind:"overlap",depth:+(u+t-p).toFixed(3)}:null};for(let c=0;c<r.length;c++)for(let h=c+1;h<r.length;h++){let u=r[c],f=r[h];if(u.slot!=null&&u.slot===f.slot||!u.box.clone().expandByScalar(u.half+f.half).intersectsBox(f.box))continue;let d=l(u,f)||l(f,u);d&&o.push({a:u.name,b:f.name,...d})}return o}function P_(s,{at:t=new A,yaw:e=0,open:n=1,size:i=.4,flat:r=-Math.PI/2+.01,rest:a=0,delay:o=0,spring:l=null}={}){let c=new en,h=new en;h.position.copy(t),h.rotation.y=e,h.add(c),c.add(s);let u=l||new ud({p:n,size:i}),f={group:h,pivot:c,spring:u,delay:o,wait:0,pending:!1,open:n,onStart:null,sway:0,set(d,p=f.delay){f.open=d,f.wait=p,f.pending=!0},reset(d=0){u.reset?u.reset(d):Object.assign(u,{x:d,v:0,target:d}),f.pending=!1,f.wait=0,f.open=d,f.update(0)},update(d){f.pending&&(f.wait-=d,f.wait<=0&&(f.pending=!1,u.set?u.set(f.open):u.target=f.open,f.onStart&&f.onStart(f)));let p=u.step(d);return c.rotation.x=r+(a-r)*p-f.sway*Math.min(1,Math.max(0,p)),s.userData.follow&&s.userData.follow(p),p},get p(){return u.p??u.x}};return c.rotation.x=r+(a-r)*n,f}function Om(s,t=1){let e=[],n=i=>i[0]*t>=0;for(let i=0;i<s.length;i++){let r=s[i],a=s[(i+1)%s.length],o=n(r),l=n(a);if(o&&e.push(r),o!==l){let c=r[0]/(r[0]-a[0]);e.push([0,r[1]+(a[1]-r[1])*c])}}return e}function lT(s,t){let e=[],n=i=>i[1]<=t;for(let i=0;i<s.length;i++){let r=s[i],a=s[(i+1)%s.length],o=n(r),l=n(a);if(o&&e.push(r),o!==l){let c=(t-r[1])/(a[1]-r[1]);e.push([r[0]+(a[0]-r[0])*c,t])}}return e}var cT=0;function I_(s,t={}){t={back:"mirror",halves:"both",main:"full",angle:90,...t};let e=new en,n=t.main==="right"?Om(s,1):t.main==="left"?Om(s,-1):null,i=ji(s,n?{...t,geomPts:n}:t),r=t.second||{},a=!!(r.pts||r.paint),o={...t,materials:null,seed:(t.seed??1)+101,...r},l=o.scale??1,c=a?(o.pts||s).map(([m,_])=>[m*l,_*l]):s,h=t.thickness??.08,u=t.halves==="front"?[1]:t.halves==="back"?[-1]:[1,-1],f=a?null:i.material.map(m=>{let _=rT(m);return _.color.multiplyScalar(.92),_}),d=m=>{f&&f[0].emissiveMap&&(f[0].emissiveIntensity=m)},p=u.map(m=>{let _=Om(c,m);o.ymax!=null&&(_=lT(_,a?o.ymax:o.ymax/l));let y=ji(c,{...o,geomPts:_,materials:f});if(!f){f=y.material;for(let w of f)w.color.multiplyScalar(.92)}a||y.scale.set(l,l,1),y.userData.setGlow=d;let M=new en;return M.position.z=m*h*1.02,M.add(y),M});e.add(i,...p);let x=++cT;i.userData.card.slot=x;for(let m of p)m.children[0].userData.card.slot=x;let g=t.angle*Math.PI/180;return e.userData.follow=m=>{let _=Math.min(1,Math.max(0,(m-.12)/.7)),y=_*_*(3-2*_);for(let M of p)M.rotation.y=-g*y},e.userData.follow(1),e}function D_(s,t,e,n){if(!t||typeof t!="object")return;let i=n.filter(r=>r in t&&t[r]!=null);i.length&&console.warn(`papercraft ${s}: pass paints: { ${e} } instead of top-level ${i.join(", ")}`)}function Gm(s={}){D_("boxFold",s,"front, gable, roof",["paint","paintFront","paintGable","paintSide","paintRoof"]);let{w:t=4,d:e=3,wallH:n=3,roofH:i=1.8,overhang:r=.2,paper:a,seed:o=1,thickness:l=.08,edgeWidth:c=.06,paints:h={},rimLight:u,holes:f={},print:d={}}=s,p=new en,x={paper:a,thickness:l,edgeWidth:c,back:"kraft",...u?{rimLight:u}:{},pxPerUnit:d.pxPerUnit??64,effects:d.effects??1},g=ji(Vs.rect(t,n),{...x,seed:o,paint:h.front,folds:["bottom","left","right"],holes:f.front||null}),m=F=>{let k=[[-e/2,0],[e/2,0],[e/2,n],[0,n+i],[-e/2,n]].map(([D,Q])=>[(D+e/2)*F,Q]),L=F>0?k:k.slice().reverse(),I=ji(L,{...x,seed:o+(F>0?3:5),paint:h.gable,holes:(F>0?f.right:f.left)||null,folds:(D,Q,W,G)=>Math.abs(D)<1e-6&&Math.abs(W)<1e-6||Math.abs(Q)<1e-6&&Math.abs(G)<1e-6}),U=new en;return U.position.set(F*t/2,0,-l),U.add(I),U},_=m(1),y=m(-1),M=Math.atan2(i,e/2),w=Math.hypot(e/2,i),S=w+r,v=(F,k,L)=>ji(k,{...x,seed:o+F,paint:h.roof,folds:[L]}),b=new en;b.position.set(0,n,l*1.1),b.add(v(7,Vs.rect(t+2*r,S).map(([F,k])=>[F,k-r]),"top"));let C=new en;C.position.set(0,w,0),C.add(v(9,Vs.rect(t+2*r,S),"bottom")),b.add(C);let R=new en;R.position.set(0,w,l*1.5),b.add(R),p.add(g,_,y,b),p.userData.parts={front:g,right:_,left:y,roofFront:b,roofBack:C,ridge:R},p.userData.ridge=R;let N=(F,k,L)=>{let I=Math.min(1,Math.max(0,(L-F)/(k-F)));return I*I*(3-2*I)};return p.userData.follow=F=>{let k=N(.1,.6,F),L=N(.45,.95,F);_.rotation.y=Math.PI-Math.PI/2*k,y.rotation.y=-Math.PI+Math.PI/2*k,b.rotation.x=-(Math.PI/2-M)*L,C.rotation.x=-2*M*L,R.rotation.x=-b.rotation.x},p.userData.follow(1),p}function dd(s,t={}){D_("prismFold",t,"wall, roof",["paint","paintWall","paintRoof","paintSide"]);let{h:e=3,roof:n="flat",roofH:i=1.6,paper:r,seed:a=1,thickness:o=.08,edgeWidth:l=.06,paints:c={},holes:h={},rimLight:u,print:f={},center:d=!1}=t,[p,x]=s,g=Math.atan2(x[1]-p[1],x[0]-p[0]),m=Math.cos(-g),_=Math.sin(-g),y=s.map(([X,nt])=>[(X-p[0])*m-(nt-p[1])*_,(X-p[0])*_+(nt-p[1])*m]),M=y[1][0];y=y.map(([X,nt])=>[X-M/2,nt]),y.reduce((X,[,nt])=>X+nt,0)>0&&(y=y.map(([X,nt])=>[X,-nt]));let w=y.length,S={paper:r,thickness:o,edgeWidth:l,back:"kraft",...u?{rimLight:u}:{},pxPerUnit:f.pxPerUnit??64,effects:f.effects??1},v=(X,nt)=>Array.isArray(X)?X[nt%X.length]:X,b=X=>Math.hypot(y[(X+1)%w][0]-y[X][0],y[(X+1)%w][1]-y[X][1]),C=X=>Math.atan2(-(y[(X+1)%w][1]-y[X][1]),y[(X+1)%w][0]-y[X][0]),R=X=>Math.atan2(Math.sin(X),Math.cos(X)),N=new en,F=new en,k=[],L=[];N.add(F);let I=0;for(let X=0;X<w;X++)I+=b(X);let U=w-2;for(let X=0,nt=0;X<w-1;X++)if(nt+=b(X),nt>=I/2-1e-6){U=X;break}let D=0,Q=0;for(let[X,nt]of y)D+=X/w,Q+=nt/w;d&&F.position.set(-D,0,-Q);let W=F;for(let X=0;X<w;X++){let nt=b(X),V=ji(Vs.rect(nt,e).map(([gt,ut])=>[gt+nt/2,ut]),{...S,seed:a+X*7,paint:v(c.wall,X),holes:h[X]||null,folds:(gt,ut,pt,Lt)=>Math.abs(ut)<1e-6&&Math.abs(Lt)<1e-6||Math.abs(gt-pt)<1e-6&&(Math.abs(gt)<1e-6||Math.abs(gt-nt)<1e-6)}),lt=new en;if(X===0&&(lt.position.x=-nt/2),lt.add(V),W.add(lt),n==="pyramid"){let gt=C(X),ut=D-y[X][0],pt=Q-y[X][1],Lt=ut*Math.cos(gt)-pt*Math.sin(gt),Gt=ut*Math.sin(gt)+pt*Math.cos(gt),zt=Math.hypot(i,Gt),Kt=ji([[0,0],[nt,0],[Lt,zt]],{...S,seed:a+101+X*7,paint:v(c.roof,X),folds:["bottom"]}),jt=new en;jt.position.set(0,e,0),jt.add(Kt),lt.add(jt),L.push([jt,Math.atan2(-Gt,i)])}if(X<w-1){let gt=new en;gt.position.x=nt,lt.add(gt),k.push([gt,R(C(X+1)-C(X)),X===U?Math.PI:0]),W=gt}}let G=null;if(n==="flat"){G=new en,G.position.set(0,e,o*.6);let X=y.map(([V,lt])=>[V,-lt]);G.add(ji(X,{...S,seed:a+97,paint:v(c.roof,0),folds:["bottom"]}));let nt=new en;nt.rotation.x=Math.PI/2,nt.position.set(D,-Q,o*.6),G.add(nt),N.userData.top=nt,F.add(G)}let j=(X,nt,V)=>{let lt=Math.min(1,Math.max(0,(V-X)/(nt-X)));return lt*lt*(3-2*lt)};return N.userData.follow=X=>{let nt=j(.15,.75,X),V=j(.55,.95,X);for(let[lt,gt,ut]of k)lt.rotation.y=ut+(gt-ut)*nt,ut&&(lt.position.z=-o*1.3*(1-nt));for(let[lt,gt]of L)lt.rotation.x=-gt*V;G&&(G.rotation.x=-(Math.PI/2)*V)},N.userData.follow(1),N.userData.footprint=d?y.map(([X,nt])=>[X-D,nt-Q]):y,N.userData.centroid=d?[0,0]:[D,Q],N}function L_(s,{softness:t=.26,maxPenumbra:e=1.2,minPenumbra:n=.02,sheet:i=.3,blockerSamples:r=16,filterSamples:a=24}={}){let o=Ee.shadowmap_pars_fragment;if(o.includes("papercraftPCSS"))return!0;let l=s.shadow.camera,c=l.right-l.left,h=l.far-l.near,u=m=>m.toFixed(6),f=`
#define PAPERCRAFT_PCSS
#define OR_SEARCH_UV ${u(e/c)}
#define OR_PENUMBRA ${u(h*t/c)}
#define OR_MIN_UV ${u(n/c)}
#define OR_THICK ${u(i/h)}
float orLitT = 1.0;
float orIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec2 orVogel( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ); float t = float( i ) * 2.39996323 + phi; return vec2( cos( t ), sin( t ) ) * r; }
float papercraftPCSS( sampler2D sm, vec2 uv, float zr ) {
  float phi = orIGN( gl_FragCoord.xy ) * 6.2831853;
  float blk = 0.0; float n = 0.0;
  for ( int i = 0; i < ${r}; i ++ ) {
    float d = textureLod( sm, uv + orVogel( i, ${r}, phi ) * OR_SEARCH_UV, 0.0 ).r;
    if ( d < zr ) { blk += d; n += 1.0; }
  }
  if ( n < 0.5 ) { orLitT = 1.0; return 1.0; }
  blk /= n;
  float rad = clamp( ( zr - blk ) * OR_PENUMBRA, OR_MIN_UV, OR_SEARCH_UV );
  float s = 0.0; float st = 0.0;
  for ( int i = 0; i < ${a}; i ++ ) {
    float d = textureLod( sm, uv + orVogel( i, ${a}, phi + 1.7 ) * rad, 0.0 ).r;
    s += step( zr, d ); st += step( zr - OR_THICK, d );
  }
  orLitT = st / float( ${a} );
  return s / float( ${a} );
}
`,d=o.lastIndexOf("float getShadow( sampler2D shadowMap"),x=d<0?-1:o.indexOf("float depth = texture2D( shadowMap, shadowCoord.xy ).r;",d);if(x<0)return console.warn("papercraft: shadow chunk changed in this three version; soft shadows disabled"),!1;let g=o.slice(0,x)+`return mix( 1.0, papercraftPCSS( shadowMap, shadowCoord.xy, shadowCoord.z ), shadowIntensity );
`+o.slice(x);return Ee.shadowmap_pars_fragment=g.replace("#ifdef USE_SHADOWMAP",`#ifdef USE_SHADOWMAP
`+f),!0}function N_(s,{key:t="#ffdcb2",keyIntensity:e=3,keyDir:n=[-.8,.95,.55],fill:i="#f2dcc2",fillIntensity:r=.95,fillDir:a=[.45,.5,1],sky:o="#fff0da",ground:l="#b39a78",skyIntensity:c=.42,target:h=new A,shadowExtent:u=30,mapSize:f=2048,distance:d=60}={}){let p=new ar(t,e);p.position.copy(h).addScaledVector(new A(...n).normalize(),d),p.target.position.copy(h),p.castShadow=!0;let x=p.shadow;x.mapSize.set(f,f),x.camera.left=-u,x.camera.right=u,x.camera.top=u,x.camera.bottom=-u,x.camera.near=d*.4,x.camera.far=d*1.6,x.bias=-4e-4,x.normalBias=.02;let g=new ar(i,r);g.position.copy(h).addScaledVector(new A(...a).normalize(),d),g.target.position.copy(h);let m=new Jr(o,l,c);return s.add(p,p.target,g,g.target,m),{key:p,fill:g,sky:m}}var Bm=new A,T_=new A;function ph(s,t){let e=s.key,n=e.shadow.camera,i=(n.right-n.left)/e.shadow.mapSize.x;Bm.set(Math.round(t.x/i)*i,t.y,Math.round(t.z/i)*i);for(let r of[s.key,s.fill])r&&(T_.copy(r.position).sub(r.target.position),r.target.position.copy(Bm),r.position.copy(Bm).add(T_),r.target.updateMatrixWorld())}var hT={focusBand:.26,ramp:.34,maxBlur:14,nearGain:1.6,farGain:1,depthWeight:.8,taps:40,highlightBoost:.35,falloff:.12,falloffTint:.07,edgeLine:.3,edgeLineColor:"#c2aa94",edgeLinePx:1.1,ao:1.2,aoRadius:1.6,aoBias:.08,aoTint:"#5a3214",exposure:.8,tint:[1.02,.99,.97],saturation:.95,contrast:1.1,greenDesat:.25,shadowTint:"#3a200c",shadowLift:.03,haze:"#d8bf8e",hazeStart:34,hazeEnd:95,hazeAmount:.3,vignette:.05,vignetteColor:"#2a170b",grain:.012,grainSize:1.3,chroma:.55,sharpen:.3},zm="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Vm=`
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform vec4 uDof;  // focusY (0..1 from bottom), focus view depth, band, ramp
uniform vec4 uDof2; // max blur px, near gain, far gain, depth weight
uniform float uKD;  // relative depth error -> frame-height fraction: 1 / (fovY * cot(pitch))
varying vec2 vUv;
float rawDepth( vec2 uv ) { return textureLod( tDepth, uv, 0.0 ).r; }
float viewDepth( vec2 uv ) { return -perspectiveDepthToViewZ( rawDepth( uv ), uNear, uFar ); }
float coc( vec2 uv ) {
  float z = viewDepth( uv );
  float c = mix( uv.y - uDof.x, ( z - uDof.y ) / uDof.y * uKD, uDof2.w );
  float a = clamp( ( abs( c ) - uDof.z * 0.5 ) / uDof.w, 0.0, 1.0 );
  a = a * a * ( 3.0 - 2.0 * a ) * 0.35 + a * 0.65;
  return min( a * ( c < 0.0 ? uDof2.y : uDof2.z ), 1.0 ) * uDof2.x;
}
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
// white-noise hash (no diagonal structure: interleaved gradient noise needs TAA to vanish, without it the blur shows
// a fine diagonal hatch that the references do not have)
float hash12( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
`,uT=Vm+`
uniform float uBoost;
void main() {
  vec2 texel = 1.0 / uRes;
  vec3 base = textureLod( tColor, vUv, 0.0 ).rgb;
  float c = coc( vUv );
  if ( c < 0.6 ) { gl_FragColor = vec4( base, 1.0 ); return; }
  float phi = hash12( gl_FragCoord.xy ) * 6.2831853;
  vec3 acc = base; float wsum = 1.0;
  for ( int i = 0; i < TAPS; i ++ ) {
    float tr = pow( ( float( i ) + 0.5 ) / float( TAPS ), 0.75 );   // centre-dense radii ...
    float t = float( i ) * 2.39996323 + phi;
    vec2 o = vec2( cos( t ), sin( t ) ) * tr * c;
    vec2 uv = vUv + o * texel;
    float d = length( o );
    float w = smoothstep( d - 1.0, d + 1.0, coc( uv ) ) * pow( tr, 0.6667 ); // ... re-weighted to the area; tap must reach us
    vec3 s = min( textureLod( tColor, uv, 0.0 ).rgb, vec3( 24.0 ) );
    w *= 1.0 + uBoost * min( dot( s, vec3( 0.2126, 0.7152, 0.0722 ) ), 6.0 );
    acc += s * w; wsum += w;
  }
  gl_FragColor = vec4( acc / wsum, 1.0 );
}
`,fT=Vm+`
uniform sampler2D tSharp;
uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uFocusW; uniform vec3 uRight; uniform float uFallR;
uniform vec4 uGrade;   // exposure, contrast, saturation, shadow lift
uniform vec3 uTint; uniform vec3 uShadowTint; uniform float uGreen;
uniform vec4 uFall;    // falloff, tint, edge line strength, edge line px
uniform vec3 uEdgeCol;
uniform vec4 uAo;      // strength, world radius, bias, -
uniform vec3 uAoTint; uniform vec2 uProjXY;
uniform vec3 uHaze; uniform vec3 uHazeP;
uniform vec4 uLens;    // vignette, grain, grain px, chroma px
uniform vec3 uVignetteColor; uniform float uTime; uniform float uSharpen;
vec3 aces( vec3 x ) { return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }
vec3 toSRGB( vec3 c ) { c = max( c, 0.0 ); return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec3 viewAt( vec2 uv ) { vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, rawDepth( uv ) * 2.0 - 1.0, 1.0 ); return v.xyz / v.w; }
float contactAO( vec2 uv, vec2 texel ) {
  vec3 P = viewAt( uv );
  if ( -P.z > uFar * 0.9 ) return 1.0;
  vec3 pr = viewAt( uv + vec2( texel.x, 0.0 ) ), pl = viewAt( uv - vec2( texel.x, 0.0 ) );
  vec3 pu = viewAt( uv + vec2( 0.0, texel.y ) ), pd = viewAt( uv - vec2( 0.0, texel.y ) );
  vec3 dx = abs( pr.z - P.z ) < abs( P.z - pl.z ) ? pr - P : P - pl;   // smaller-difference neighbours: no smear
  vec3 dy = abs( pu.z - P.z ) < abs( P.z - pd.z ) ? pu - P : P - pd;   // across silhouettes
  vec3 N = normalize( cross( dx, dy ) );
  float R = uAo.y;
  vec2 rUv = R * uProjXY / ( 2.0 * max( -P.z, 1e-3 ) );
  float phi = ign( gl_FragCoord.xy * 1.37 ) * 6.2831853, occ = 0.0;
  for ( int i = 0; i < 10; i ++ ) {
    float r = sqrt( ( float( i ) + 0.5 ) / 10.0 ), t = float( i ) * 2.39996323 + phi;
    vec3 v = viewAt( uv + vec2( cos( t ), sin( t ) ) * r * rUv ) - P;
    float dv = dot( v, v );
    float fall = clamp( 1.0 - dv / ( R * R ), 0.0, 1.0 );
    occ += min( max( dot( v, N ) - uAo.z, 0.0 ) / ( dv + 1e-4 ) * R, 1.6 ) * fall;
  }
  return clamp( 1.0 - uAo.x * occ / 10.0, 0.0, 1.0 );
}
vec3 worldAt( vec2 uv, float depth ) {
  vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0 );
  return ( uCamWorld * vec4( v.xyz / v.w, 1.0 ) ).xyz;
}
void main() {
  vec2 texel = 1.0 / uRes;
  vec2 d = vUv - 0.5;
  float c = coc( vUv );
  // the DOF pass output, with a tiny lateral chromatic aberration toward the frame edges
  vec2 ca = d * dot( d, d ) * 4.0 * uLens.w * texel;
  vec3 col = vec3( texture2D( tColor, vUv + ca ).r, texture2D( tColor, vUv ).g, texture2D( tColor, vUv - ca ).b );
  // inside the blur: average away the gather's residual sampling noise (the references' blur is creamy)
  if ( c > 2.0 ) {
    float rr = min( c * 0.18, 3.0 ); vec3 sm = col;
    for ( int k = 0; k < 6; k ++ ) { float a = float( k ) * 1.0471976 + 0.5; sm += texture2D( tColor, vUv + vec2( cos( a ), sin( a ) ) * rr * texel ).rgb; }
    col = mix( col, sm / 7.0, smoothstep( 2.0, 5.0, c ) );
  }
  // in focus: a light unsharp mask (the bite of a macro lens)
  if ( c < 0.6 && uSharpen > 0.0 ) {
    vec3 n = texture2D( tSharp, vUv + vec2( texel.x, 0.0 ) ).rgb + texture2D( tSharp, vUv - vec2( texel.x, 0.0 ) ).rgb
           + texture2D( tSharp, vUv + vec2( 0.0, texel.y ) ).rgb + texture2D( tSharp, vUv - vec2( 0.0, texel.y ) ).rgb;
    col += clamp( ( col - n * 0.25 ) * uSharpen, -0.25, 0.25 ) * ( 1.0 - c / 0.6 );
  }
  float depth = rawDepth( vUv );
  vec3 wp = worldAt( vUv, depth );
  // contact occlusion in the world's shadow tint (faded out inside the blur, where a sharp AO edge would give it away)
  if ( uAo.x > 0.0 ) col *= mix( uAoTint, vec3( 1.0 ), mix( contactAO( vUv, texel ), 1.0, smoothstep( 2.0, 8.0, c ) ) );
  // light falloff across the frame (world space, so every material gets it): brighter / warmer toward the key side
  float t = clamp( dot( wp - uFocusW, uRight ) / uFallR, -1.0, 1.0 );
  col *= ( 1.0 - uFall.x * t ) * vec3( 1.0 - uFall.y * 0.5 * t, 1.0, 1.0 + uFall.y * t );
  // silhouette depth line: this pixel is in front of something much further away nearby -> slightly darker
  if ( uFall.z > 0.0 ) {
    float z = viewDepth( vUv ), r = uFall.w;
    float zf = max( max( viewDepth( vUv + vec2( r, 0.0 ) * texel ), viewDepth( vUv - vec2( r, 0.0 ) * texel ) ),
                    max( viewDepth( vUv + vec2( 0.0, r ) * texel ), viewDepth( vUv - vec2( 0.0, r ) * texel ) ) );
    float zs = 0.0035 * z;
    float line = smoothstep( zs, zs * 2.6, zf - z ) * uFall.z * ( 1.0 - smoothstep( 1.5, 4.0, c ) );
    col = mix( col, col * uEdgeCol, clamp( line, 0.0, 1.0 ) );
  }
  // grade: exposure x white balance -> ACES -> saturation -> sRGB -> contrast about 0.42
  col = aces( col * uGrade.x * uTint );
  float l = luma( col );
  col = max( mix( vec3( l ), col, uGrade.z ), 0.0 );
  col = toSRGB( col );
  col = ( col - 0.42 ) * uGrade.y + 0.42;
  // tame saturated yellow-green toward a muted paper green (hue-masked); under a warm key grey teals fall in the mask
  // too: greenDesat <= 0.1 for teal-led worlds, lower it when the brief's greens are fresh (look.md sections 7, 9)
  float gm = smoothstep( 0.1, 0.3, col.g - col.b ) * smoothstep( -0.2, -0.05, col.g - col.r ) * uGreen;
  col = mix( col, mix( vec3( luma( col ) ), col, 0.45 ) * vec3( 0.97, 1.0, 1.03 ), clamp( gm, 0.0, 1.0 ) );
  // lift the deepest tones toward shadowTint (the world's shadow hue: umber on a warm ground, navy at night), never black
  col += uShadowTint * uGrade.w * ( 1.0 - smoothstep( 0.0, 0.45, l ) );
  // haze toward an exact display colour with ground distance from the focus point, counted only away from the camera
  // and sideways (the near foreground of a wide shot must never pale)
  vec2 rel = wp.xz - uFocusW.xz; vec2 rg = normalize( uRight.xz ); vec2 fg = vec2( -rg.y, rg.x );
  float hd = length( vec2( dot( rel, rg ) * 0.75, max( 0.0, -dot( rel, fg ) ) ) );
  float h = depth >= 0.99999 ? 1.0 : smoothstep( uHazeP.x, uHazeP.y, hd );
  col = mix( col, uHaze, h * uHazeP.z );
  // mild warm vignette
  float vg = smoothstep( 0.2, 0.85, length( d * vec2( 1.0, 0.85 ) ) * 1.15 );
  col = mix( col, uVignetteColor, vg * uLens.x );
  // print grain: small, luma-shaped, deterministic per frame (fibre on the surfaces carries the paper, not this)
  vec2 gp = floor( gl_FragCoord.xy / uLens.z );
  float nz = hash12( gp + floor( uTime * 60.0 ) * 17.0 ) - 0.5;
  col += nz * uLens.y * ( 0.35 + 1.3 * sqrt( max( l, 0.0 ) ) * ( 1.0 - 0.6 * l ) ) * ( 1.0 - smoothstep( 1.0, 4.0, c ) ); // none inside the blur: the shipped frames' blur is silky (grain there reads as a screen filter)
  gl_FragColor = vec4( clamp( col, 0.0, 1.0 ), 1.0 );
}
`;function km(s){let t=new kt(s);return t.convertLinearToSRGB(),new A(t.r,t.g,t.b)}function E_(s){let t=new kt(s);return new A(t.r,t.g,t.b)}var fd=class{constructor(t,e,n,i={}){this.renderer=t,this.scene=e,this.camera=n,this.o={...hT,...i},this.focus=new A,t.toneMapping=yi;let r={type:hi,colorSpace:Qs};this.rtScene=new Pn(2,2,{...r,samples:4}),this.rtScene.depthTexture=new Ii(2,2),this.rtDof=new Pn(2,2,r);let a={tDepth:{value:this.rtScene.depthTexture},uRes:{value:new mt(2,2)},uNear:{value:n.near},uFar:{value:n.far},uDof:{value:new Oe},uDof2:{value:new Oe},uKD:{value:1}};this.dof=new Xn({defines:{TAPS:this.o.taps},vertexShader:zm,fragmentShader:uT,depthTest:!1,depthWrite:!1,uniforms:{...a,tColor:{value:this.rtScene.texture},uBoost:{value:this.o.highlightBoost}}}),this.grade=new Xn({vertexShader:zm,fragmentShader:fT,depthTest:!1,depthWrite:!1,uniforms:{...a,tColor:{value:this.rtDof.texture},tSharp:{value:this.rtScene.texture},uInvProj:{value:new ge},uCamWorld:{value:new ge},uFocusW:{value:this.focus},uRight:{value:new A(1,0,0)},uFallR:{value:30},uGrade:{value:new Oe},uTint:{value:new A},uShadowTint:{value:new A},uGreen:{value:0},uFall:{value:new Oe},uEdgeCol:{value:new A},uAo:{value:new Oe},uAoTint:{value:new A},uProjXY:{value:new mt(1,1)},uHaze:{value:new A},uHazeP:{value:new A},uLens:{value:new Oe},uVignetteColor:{value:new A},uTime:{value:0},uSharpen:{value:0}}}),this.debug=new Xn({vertexShader:zm,depthTest:!1,depthWrite:!1,uniforms:{...a,tColor:{value:this.rtScene.texture}},fragmentShader:Vm+"void main(){ float c = coc( vUv ) / max( uDof2.x, 1.0 ); float s = mix( vUv.y - uDof.x, ( viewDepth( vUv ) - uDof.y ) / uDof.y * uKD, uDof2.w ); gl_FragColor = vec4( s > 0.0 ? c : 0.0, s < 0.0 ? c : 0.0, 0.0, 1.0 ) + vec4( texture2D( tColor, vUv ).rgb * 0.25, 0.0 ); }"}),this.view=0,this.quadCam=new Bs(-1,1,1,-1,0,1),this.quad=new tn(new Di(2,2),this.dof),this.quad.frustumCulled=!1,this._p=new A,this._v=new A,this._fwd=new A,this._sz=new mt,this.apply(),t.getSize(this._sz),this._sz.x>0&&this._sz.y>0&&this.setSize(this._sz.x,this._sz.y)}dispose(){this.rtScene.depthTexture?.dispose(),this.rtScene.dispose(),this.rtDof.dispose(),this.dof.dispose(),this.grade.dispose(),this.debug.dispose(),this.quad.geometry.dispose()}apply(){let t=this.o,e=this.grade.uniforms;e.uGrade.value.set(t.exposure,t.contrast,t.saturation,t.shadowLift),e.uTint.value.set(...t.tint),e.uShadowTint.value.copy(km(t.shadowTint)),e.uGreen.value=t.greenDesat,e.uEdgeCol.value.copy(E_(t.edgeLineColor)),e.uAo.value.set(t.ao,t.aoRadius,t.aoBias,0),e.uAoTint.value.copy(E_(t.aoTint)),e.uHaze.value.copy(km(t.haze)),e.uHazeP.value.set(t.hazeStart,t.hazeEnd,t.hazeAmount),e.uVignetteColor.value.copy(km(t.vignetteColor)),e.uSharpen.value=t.sharpen,this.dof.uniforms.uBoost.value=t.highlightBoost}setSize(t,e){let n=this.renderer.getPixelRatio(),i=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));this.rtScene.setSize(i,r),this.rtDof.setSize(i,r),this.dof.uniforms.uRes.value.set(i,r),this.H=r,this.S=Math.min(i,r);let a=Math.round(this.o.taps*Math.min(2.5,Math.max(1,this.S/1080)));this.dof.defines.TAPS!==a&&(this.dof.defines.TAPS=a,this.dof.needsUpdate=!0)}render(t=0){let{renderer:e,scene:n,camera:i,o:r}=this,a=this.dof.uniforms,o=this.grade.uniforms,l=(this.S||1080)/1080*(this.magnify??1),c=this.bandScale??1;i.updateMatrixWorld();let h=this._p.copy(this.focus).project(i),u=Math.max(.01,-this._v.copy(this.focus).applyMatrix4(i.matrixWorldInverse).z),f=Yn.degToRad(i.fov);i.getWorldDirection(this._fwd);let d=Math.max(.05,Math.asin(Math.min(.999,-this._fwd.y)));if(a.uKD.value=Math.min(9,1/(f*(Math.cos(d)/Math.sin(d)))),a.uNear.value=i.near,a.uFar.value=i.far,a.uDof.value.set(Yn.clamp(h.y*.5+.5,.1,.9),u,r.focusBand*c,Math.max(.02,r.ramp*c)),a.uDof2.value.set(r.maxBlur*l,r.nearGain,r.farGain,r.depthWeight),o.uInvProj.value.copy(i.projectionMatrixInverse),o.uProjXY.value.set(i.projectionMatrix.elements[0],i.projectionMatrix.elements[5]),o.uCamWorld.value.copy(i.matrixWorld),o.uRight.value.set(1,0,0).applyQuaternion(i.quaternion).setY(0).normalize(),o.uFallR.value=u*Math.tan(f/2)*i.aspect*1.25,o.uFall.value.set(r.falloff,r.falloffTint,r.edgeLine,r.edgeLinePx*l),o.uLens.value.set(r.vignette,r.grain,r.grainSize*Math.max(1,l),r.chroma*l),o.uTime.value=t,e.setRenderTarget(this.rtScene),e.render(n,i),this.view===1){this.quad.material=this.debug,e.setRenderTarget(null),e.render(this.quad,this.quadCam);return}this.quad.material=this.dof,e.setRenderTarget(this.rtDof),e.render(this.quad,this.quadCam),this.quad.material=this.grade,e.setRenderTarget(null),e.render(this.quad,this.quadCam)}};var Oi=(s,t,e)=>Math.max(t,Math.min(e,s)),mh=(s,t,e)=>s+(t-s)*e,dT=s=>(s=Oi(s,0,1),s*s*(3-2*s));function Do(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fr(...s){let t=2166136261;for(let e of s){let n=String(e);for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619)}return t>>>0}var ui=class{constructor(t,e,n,i){let r=2*Math.PI*Oi(e,20,i*.45)/i,a=Math.cos(r),o=Math.sin(r)/(2*n),l=1+o,c,h,u;t==="lp"?(c=(1-a)/2,h=1-a,u=c):t==="hp"?(c=(1+a)/2,h=-(1+a),u=c):(c=o,h=0,u=-o),this.b0=c/l,this.b1=h/l,this.b2=u/l,this.a1=-2*a/l,this.a2=(1-o)/l,this.x1=this.x2=this.y1=this.y2=0}run(t){let e=this.b0*t+this.b1*this.x1+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2;return this.x2=this.x1,this.x1=t,this.y2=this.y1,this.y1=e,e}};function F_(s){let t=s|0||625341585;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t|0)/2147483648)}function ts(s,t,e,n,i,r){let a=Math.floor(n*t),o=s.length;if(a<0||a+4>=o)return;let l=Math.exp(-1/Math.max(1,r*t)),c=Math.min(o,a+Math.ceil(r*t*5.5)+4),h=i;for(let u=a,f=0;u<c;u++,f++)s[u]+=e()*h*(f===0?.15:f===1?.5:f===2?.85:1),h*=l}function O_(s,t,{attack:e,tailFrom:n,peakWithin:i=.0055}){let r=s.length,a=Math.max(1,Math.round(e*t));for(let m=0;m<a&&m<r;m++){let _=m/a;s[m]*=_*_*(3-2*_)}let o=Math.floor(n*r),l=Math.max(1,r-o);for(let m=o;m<r;m++){let _=1-(m-o)/l;s[m]*=_*_*(3-2*_)}let c=Math.min(r,Math.round(i*t)),h=1e-9;for(let m=0;m<c;m++)h=Math.max(h,Math.abs(s[m]));let u=h*.42,f=h*Math.min(.17,.97-.42),d=0,p=0;for(let m=0;m<r;m++){let _=s[m],y=Math.abs(_);m>=c&&y>u&&(_=Math.sign(_)*(u+f*Math.tanh((y-u)/f)),s[m]=_),d=Math.max(d,Math.abs(_)),p+=_*_}let x=d/Math.sqrt(p/r+1e-12),g=1/h*Oi(Math.pow(x/8,.85),.8,1.25);for(let m=0;m<r;m++)s[m]*=g;return s}var Wm={gain:.13,downGainDb:-9,downBright:.9,sizeGainMin:.85,durMin:.096,durMax:.23,durCurve:1.4,durPitch:.3,durJitter:.035,pitchMin:.5,pitchMax:.82,pitchRandSt:4.3,pitchSizeSt:.4,pitchMinStepSt:.7,brightSmall:.95,brightLarge:.72,brightFrom:.25,brightTo:.75,bedHz:2500,bedQ:.4,bedGain:.45,bedGainDown:.4,resHz:[1350,2750,4900],resQ:[1.5,1.8,2],resGain:[.3,.15,.05],grainDirect:.7,tiltSmall:4200,tiltLarge:1700,tiltSmallDown:3400,tiltLargeDown:1700,airTilt:.45,airLp:.35,lpHz:2600,hpHz:520,downHp:.78,decayNepers:2.2,decayFast:8,decayFastMix:.42,lumpMin:.2,lumpEvery:.022,gateEvery:35e-5,bedSmooth:.35,grainsMin:16,grainsMax:38,microMin:50,microMax:130,grainAmp:.1,microAmp:.025,grainThin:3.2,stopShare:.3,tick:.04,onsetGrains:5,stopTick:.15,downTick:1.15,downGrains:.5,patGain:2.4,thump:.5,thumpHz:430,thumpQ:1.6,thumpDown:.4,airHz:1100,airQ:.75,airLpHz:2400,airGain:.55,airGainDown:.3,airSmall:.7,airRise:.016,airRiseDown:.03,lowHz:190,lowQ:1.1,lowGain:2.2,lowFrom:.4,lowTau:.014,lowDown:.1,downSwell:.022,downSwellFrom:.3,downStop:.5,attackUp:.0022,attackDown:.0048},pT={warm:{...Wm,pitchMin:.45,pitchMax:.74,bedHz:1750,hpHz:390,lpHz:1620,airLpHz:1500,tiltSmall:2150,tiltLarge:1280,tiltSmallDown:1850,tiltLargeDown:1200,grainAmp:.074,microAmp:.018,tick:.024,attackUp:.0032,attackDown:.0056},crisp:{...Wm},soft:{...Wm,gain:.1,pitchMin:.42,pitchMax:.68,bedHz:1480,hpHz:360,lpHz:1380,airLpHz:1320,tiltSmall:1800,tiltLarge:1100,tiltSmallDown:1600,tiltLargeDown:1020,grainAmp:.052,microAmp:.014,tick:.018,attackUp:.0042,attackDown:.0065}},aa=pT.warm;function B_({size:s=.5,up:t=!0,seed:e=1,lastSt:n=null},i=aa){let r=Do(e^20973),a=12*Math.log2(i.pitchMin),o=12*Math.log2(i.pitchMax),l=(a+o)/2,c=(o-a)/2,h=Oi(l+i.pitchSizeSt*(1-2*s)+(r()*2-1)*Math.min(i.pitchRandSt,c),a,o);if(n!==null&&Math.abs(h-n)<i.pitchMinStepSt){let p=h>=n?1:-1,x=n+p*i.pitchMinStepSt*1.5;(x>o||x<a)&&(x=n-p*i.pitchMinStepSt*1.5),h=Oi(x,a,o)}let u=Math.pow(2,h/12),f=mh(i.durMin,i.durMax,Math.pow(s,i.durCurve))*Math.pow(u,-i.durPitch)*(1+(r()*2-1)*i.durJitter),d=i.gain*mh(i.sizeGainMin,1,s)*(t?1:Math.pow(10,i.downGainDb/20));return{st:h,pitch:u,dur:f,level:d,synthSeed:r()*4294967296>>>0}}function z_({size:s=.5,up:t=!0,pitch:e=.7,dur:n=.15,seed:i=1,air:r=0,sr:a=48e3},o=aa){let l=Oi(s,0,1),c=n,h=Math.ceil((c+.012)*a),u=Do(i),f=[0,1,2].map(()=>1+(u()*2-1)*.06),d=[0,1,2].map(()=>1+(u()*2-1)*.18),p=dT((l-o.brightFrom)/(o.brightTo-o.brightFrom)),x=o.brightSmall*Math.pow(o.brightLarge/o.brightSmall,p)*(t?1:o.downBright),g=(t?o.tiltSmall*Math.pow(o.tiltLarge/o.tiltSmall,p):o.tiltSmallDown*Math.pow(o.tiltLargeDown/o.tiltSmallDown,p))*Math.pow(e,.5)*(1-o.airTilt*r),m=e*x,_=1/Math.sqrt(m),y=F_(u()*4294967296|0),M=new Float32Array(h),w=new Float32Array(h),S=new Float32Array(h),v=new Float32Array(h),b=c/o.decayNepers*(t?1:1.1),C=c/o.decayFast,R=o.decayFastMix,N=q=>(1-R)*Math.exp(-q/b)+R*Math.exp(-q/C),F=Math.max(4,Math.round(c/o.lumpEvery*(.8+u()*.4))),k=Math.ceil(h/F),L=Math.max(2,Math.round(o.gateEvery*a/m)),I=1-Math.exp(-2.2/L),U=t?0:Math.exp(-1/(o.downSwell*a)),D=t?.7+u()*.3:.5+u()*.3,Q=o.lumpMin+u()*(1-o.lumpMin),W=1,G=1,j=0,X=t?0:1-o.downSwellFrom;for(let q=0;q<h;q++){if(q>0&&q%k===0&&(D=Q,Q=o.lumpMin+u()*(1-o.lumpMin)),--j<=0){j=L;let vt=y(),O=vt*vt;G=o.bedSmooth+(1-o.bedSmooth)*5*O*O}W+=I*(G-W);let J=q%k/k;M[q]=y()*N(q/a)*(D+(Q-D)*J*J*(3-2*J))*W*(1-X),X*=U}let nt=t?o.onsetGrains:o.onsetGrains-1;for(let q=0;q<nt;q++){let J=(t?8e-4:.0014)+u()*(t?.0034:.0036);ts(w,a,y,J,o.tick*(q===0?1:.5+u()*.45)*(t?1:o.downTick),(t?5e-4+u()*8e-4:.001+u()*.001)*_)}let V=t?1:o.downGrains,lt=1-Math.exp(-o.grainThin),gt=()=>-Math.log(1-u()*lt)/o.grainThin*c*.84,ut=c*(t?.38+u()*.24:o.downStop+u()*.16),pt=Math.round(mh(o.grainsMin,o.grainsMax,l)*V);for(;pt>0;){let q=u()<o.stopShare?Math.max(.003,ut+(u()+u()-1)*c*.11):.003+gt(),J=Math.min(pt,1+Math.floor(u()*u()*7)),vt=.0012+u()*.006,O=u(),ht=o.grainAmp*(.14+O*O*O)*N(q),it=q;for(let Ot=0;Ot<J;Ot++)ts(w,a,y,it,ht*(.45+.55*u()),(15e-5+u()*8e-4)*_),it+=-Math.log(1-u()*.95)*vt/2.2;pt-=J}let Lt=Math.round(mh(o.microMin,o.microMax,l)*V);for(let q=0;q<Lt;q++){let J=.001+gt()*1.1;ts(w,a,y,J,o.microAmp*(.2+u())*N(J),(1e-4+u()*3e-4)*_)}if(t){let q=3+Math.floor(u()*3);for(let J=0;J<q;J++)ts(w,a,y,ut+u()*.003,o.tick*o.stopTick*(.6+u()*.4),(3e-4+u()*6e-4)*_)}else{let q=2+Math.floor(u()*2);for(let J=0;J<q;J++)ts(M,a,y,ut+u()*.004,o.grainAmp*o.patGain*(.5+u()*.5)*N(ut),.0012+u()*.0014)}let Gt=2+Math.floor(u()*4);for(let q=0;q<Gt;q++){let J=ut+.007+u()*Math.max(0,.88*c-ut-.007);ts(w,a,y,J,o.grainAmp*(.25+u()*.5)*N(J),(2e-4+u()*5e-4)*_)}if(l>.3){let q=(l-.3)/.7,J=1+Math.floor(u()*2);for(let vt=0;vt<J;vt++)ts(S,a,y,.001+u()*.004,o.thump*Math.pow(q,1.4)*(t?1:o.thumpDown),.0035)}let zt=new ui("bp",o.bedHz*m,o.bedQ,a),Kt=t?o.bedGain:o.bedGainDown,jt=o.resHz.map((q,J)=>new ui("bp",q*m*f[J],o.resQ[J],a)),rt=o.resGain.map((q,J)=>q*d[J]),bt=1-Math.exp(-2*Math.PI*Math.min(g,a*.45)/a),_t=new ui("lp",o.lpHz*(1-o.airLp*r),.6,a),Pt=new ui("lp",o.lpHz*(1-o.airLp*r),.6,a),ct=new ui("hp",o.hpHz*Math.sqrt(m)*(t?1:o.downHp),.7,a),At=new ui("bp",o.thumpHz*e/(.8+.4*l),o.thumpQ,a),ft=0;for(let q=0;q<h;q++){let J=Kt*zt.run(M[q])+o.grainDirect*w[q];for(let vt=0;vt<3;vt++)J+=rt[vt]*jt[vt].run(w[q]);ft+=bt*(J-ft),v[q]=ct.run(Pt.run(_t.run(ft)))+At.run(S[q])}let ie=2*Math.sin(Math.PI*o.airHz*Math.sqrt(e)*(t?1:o.downBright)/a),$t=1/o.airQ,se=(t?o.airRise:o.airRiseDown)*(.8+.4*u())*(.7+.6*l),B=Math.exp(-1/(se*a)),Ze=(t?o.airGain:o.airGainDown)*mh(o.airSmall,1,p)*Math.E*(1-B),pe=1-Math.exp(-2*Math.PI*o.airLpHz*Math.sqrt(e)/a),Le=o.lowGain*Math.pow(Oi((l-o.lowFrom)/(1-o.lowFrom),0,1),.8)*(t?1:o.lowDown),Nt=2*Math.sin(Math.PI*(o.lowHz*Math.sqrt(e)/(.8+.4*l))/a),qe=1/o.lowQ,le=Math.exp(-1/(o.lowTau*a)),me=1,P=0,T=0,Y=0,wt=0,st=0,Dt=0,Bt=Le;for(let q=0;q<h;q++){let J=y();P=P*B+me,me*=B,T+=ie*Y,Y+=ie*(J-T-$t*Y),wt+=pe*(Y-wt);let vt=wt*P*Ze;Le>0&&(st+=Nt*Dt,Dt+=Nt*(J*Bt-st-qe*Dt),Bt*=le,vt+=Dt),v[q]+=vt}return O_(v,a,{attack:t?o.attackUp:o.attackDown,tailFrom:.82})}var U_={grass:{bedHz:1100,bedQ:.6,bedGain:.8,resHz:[700,1300],resQ:[1,1.1],grain:.15,scuffs:3,lpHz:1700,knock:0,gain:.9},path:{bedHz:1400,bedQ:.6,bedGain:.6,resHz:[900,1700],resQ:[1.1,1.2],grain:.22,scuffs:2,lpHz:2100,knock:0,gain:1},wood:{bedHz:800,bedQ:.7,bedGain:.55,resHz:[420,950],resQ:[1.8,1.5],grain:.2,scuffs:2,lpHz:1600,knock:.5,gain:1},water:{bedHz:900,bedQ:.6,bedGain:1,resHz:[650,1300],resQ:[1,1.1],grain:.1,scuffs:3,lpHz:1700,knock:0,gain:.6}};function k_({surface:s="grass",foot:t=0,seed:e=1,sr:n=48e3}={}){let i=U_[s]||U_.grass,r=Do(e),a=(r()*2-1)*1.6+(t?.5:-.5),o=Math.pow(2,a/12),l=.07*(.92+r()*.16)*Math.pow(o,-.3),c=Math.ceil((l+.01)*n),h=F_(r()*4294967296|0),u=new Float32Array(c),f=new Float32Array(c),d=new Float32Array(c),p=new Float32Array(c),x=Math.exp(-1/(l/4.6*n));for(let S=0,v=1;S<c;S++)u[S]=h()*v,v*=x;ts(f,n,h,6e-4+r()*8e-4,1,(5e-4+r()*6e-4)/o),ts(f,n,h,.0018+r()*.0016,.5+r()*.3,(4e-4+r()*6e-4)/o);for(let S=0;S<i.scuffs;S++){let v=.003+r()*l*.6;ts(f,n,h,v,(.12+.3*r())*Math.exp(-v/l*3),(2e-4+r()*6e-4)/o)}i.knock>0&&ts(d,n,h,8e-4,i.knock,.003);let g=new ui("bp",i.bedHz*o,i.bedQ,n),m=i.resHz.map((S,v)=>new ui("bp",S*o*(.92+r()*.16),i.resQ[v],n)),_=new ui("lp",i.lpHz*o,.62,n),y=new ui("lp",i.lpHz*o,.62,n),M=new ui("hp",300,.7,n),w=new ui("bp",560*o,2.6,n);for(let S=0;S<c;S++){let v=i.bedGain*g.run(u[S])+i.grain*(m[0].run(f[S])+m[1].run(f[S]))+.25*i.grain*f[S];p[S]=M.run(y.run(_.run(v)))+5*w.run(d[S])}return O_(p,n,{attack:.0016,tailFrom:.7}),{buf:p,level:.02*i.gain*(.85+r()*.3)}}function mT(s,t=7){let e=s.sampleRate,n=Math.ceil(.05*e),i=s.createBuffer(2,n,e),r=Do(t),a=[[.0013,.26,0],[.0049,.13,-.6],[.0071,.12,.6],[.0117,.08,-.8],[.0143,.075,.8],[.0196,.05,-.4],[.0233,.045,.5]];for(let o=0;o<2;o++){let l=i.getChannelData(o);l[0]=1;let c=0,h=1-Math.exp(-2*Math.PI*3200/e);for(let u=Math.round(.003*e);u<n;u++){c+=h*(r()*2-1-c);let f=u/e-.003;l[u]+=c*.03*Math.exp(-f/.009)*Math.min(1,f/.002)}for(let[u,f,d]of a){let p=Math.round(u*e),x=f*Math.min(1,o?1+d:1-d);l[p-1]+=x*.25,l[p]+=x*.5,l[p+1]+=x*.25}for(let u=n-Math.round(.004*e);u<n;u++)l[u]*=(n-u)/(.004*e)}return i}function H_(s,t){let e=s.createGain(),n=s.createConvolver();n.normalize=!1,n.buffer=mT(s);let i=s.createGain();i.gain.value=.5;let r=s.createWaveShaper(),a=new Float32Array(4097),o=.6;for(let c=0;c<a.length;c++){let h=(c/2048-1)*2,u=Math.abs(h);a[c]=Math.sign(h)*(u<=o?u:o+(1-o)*Math.tanh((u-o)/(1-o)))*.5}r.curve=a;let l=s.createGain();return l.gain.value=.855*2,e.connect(n),n.connect(i),i.connect(r),r.connect(l),l.connect(t),{bus:e,master:l}}var pd=class{constructor({spacing:t=.55,spacingJitter:e=.2,maxVoices:n=8,falloff:i=9,volume:r=1,groupWindow:a=.5,flap:o=aa}={}){Object.assign(this,{spacing:t,spacingJitter:e,maxVoices:n,falloff:i,volume:r,groupWindow:a,flapVoicing:o}),this.ctx=null,this.next=0,this.lastSt=null,this.voices=[],this.count=0,this.muted=!1,this.keys=new Map}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:48e3,latencyHint:"interactive"})}catch{this.ctx=new t}this.chain=H_(this.ctx,this.ctx.destination),this.chain.master.gain.value=.855*2*this.volume}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMuted(t){this.muted=t,this.ctx&&this.chain.master.gain.setTargetAtTime(t?0:.855*2*this.volume,this.ctx.currentTime,.015)}_play(t,e,n,i){let r=this.ctx,a=r.currentTime;if(this.voices=this.voices.filter(u=>u.end>a),this.voices.length>=this.maxVoices)return!1;let o=r.createBuffer(1,t.length,r.sampleRate);o.getChannelData(0).set(t);let l=r.createBufferSource();l.buffer=o;let c=r.createGain();c.gain.value=e;let h=r.createStereoPanner();return h.pan.value=Oi(n,-1,1)*.5,l.connect(c),c.connect(h),h.connect(this.chain.bus),l.start(i),this.voices.push({end:i+o.duration}),!0}flap({size:t=.5,up:e=!0,pan:n=0,distance:i=0,seed:r=null,key:a=null}={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return!1;let o=this.ctx.currentTime+.004;if(a!==null){let p=`${a}|${e}`,x=this.keys.get(p);if(x!==void 0&&o-x<this.groupWindow)return!1;this.keys.set(p,o),this.keys.size>512&&this.keys.clear()}if(o<this.next-.08)return!1;let l=1/(1+(i/this.falloff)**4);if(l<.03||(this.voices=this.voices.filter(p=>p.end>this.ctx.currentTime),this.voices.length>=this.maxVoices))return!1;let c=r??fr("flap",this.count++),h=B_({size:t,up:e,seed:c,lastSt:this.lastSt},this.flapVoicing);this.lastSt=h.st;let u=z_({size:t,up:e,pitch:h.pitch,dur:h.dur,seed:h.synthSeed,air:Oi(i/(this.falloff*2),0,1),sr:this.ctx.sampleRate},this.flapVoicing),f=Math.max(o,this.next),d=Do(h.synthSeed^2748)();return this.next=f+this.spacing+(d*2-1)*this.spacingJitter,this._play(u,h.level*l,n,f)}step({surface:t="grass",foot:e=0,pan:n=0,seed:i=null}={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return!1;let{buf:r,level:a}=k_({surface:t,foot:e,seed:i??fr("step",this.count++),sr:this.ctx.sampleRate});return this._play(r,a,n+(e?.07:-.07),this.ctx.currentTime+.004)}};async function G_(s,t,{sampleRate:e=48e3,spacing:n=.55,spacingJitter:i=.2,falloff:r=9,groupWindow:a=.5,volume:o=1,flap:l=aa}={}){let c=new OfflineAudioContext(2,Math.max(1,Math.ceil(t*e)),e),{bus:h,master:u}=H_(c,c.destination);u.gain.value=.855*2*o;let f=new Map,d=0,p=null,x=0;for(let g of[...s].sort((m,_)=>m.t-_.t)){if(g.t<0||g.t>=t)continue;let m,_,y=g.t,M=g.pan??0;if(g.kind==="step")({buf:m,level:_}=k_({...g,seed:g.seed??fr("step",x++),sr:e})),M+=g.foot?.07:-.07;else{let C=g.up!==!1;if(g.key!==void 0&&g.key!==null){let k=`${g.key}|${C}`,L=f.get(k);if(L!==void 0&&y-L<a)continue;f.set(k,y)}if(y<d-.08)continue;let R=1/(1+((g.distance??0)/r)**4);if(R<.03)continue;let N=B_({size:g.size??.5,up:C,seed:g.seed??fr("flap",x++),lastSt:p},l);p=N.st,m=z_({size:g.size??.5,up:C,pitch:N.pitch,dur:N.dur,seed:N.synthSeed,air:Oi((g.distance??0)/(r*2),0,1),sr:e},l);let F=Do(N.synthSeed^2748)();_=N.level*R,y=Math.max(y,d),d=y+n+(F*2-1)*i}if(y>=t)continue;let w=c.createBuffer(1,m.length,e);w.getChannelData(0).set(m);let S=c.createBufferSource();S.buffer=w;let v=c.createGain();v.gain.value=_;let b=c.createStereoPanner();b.pan.value=Oi(M,-1,1)*.5,S.connect(v),v.connect(b),b.connect(h),S.start(y)}return c.startRendering()}function Xm(s){let t=s.numberOfChannels,e=s.length,n=s.sampleRate,i=s.channels||Array.from({length:t},(h,u)=>s.getChannelData(u)),r=e*t*2,a=new ArrayBuffer(44+r),o=new DataView(a),l=(h,u)=>{for(let f=0;f<u.length;f++)o.setUint8(h+f,u.charCodeAt(f))};l(0,"RIFF"),o.setUint32(4,36+r,!0),l(8,"WAVE"),l(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,t,!0),o.setUint32(24,n,!0),o.setUint32(28,n*t*2,!0),o.setUint16(32,t*2,!0),o.setUint16(34,16,!0),l(36,"data"),o.setUint32(40,r,!0);let c=44;for(let h=0;h<e;h++)for(let u=0;u<t;u++){let f=Oi(i[u][h],-1,1);o.setInt16(c,f<0?Math.round(f*32768):Math.round(f*32767),!0),c+=2}return new Uint8Array(a)}var gT={golden:{key:"#ffc890",ki:3.4,dir:[-.85,.52,.5],fill:"#b9bcd8",fi:.8,sky:"#ffe6c8",skyG:"#8a7a70",si:.4,leak:"#8f5034",post:{exposure:.86,tint:[1.02,.99,.98],saturation:1,haze:"#e6c08a"}},dusk:{key:"#ffb38a",ki:3.2,dir:[-.866,.45,.5],fill:"#6f63a8",fi:1.3,sky:"#a898d0",skyG:"#5a4a78",si:1,leak:"#6a4a8a",glow:1.1,lamp:6,post:{exposure:1,tint:[1.02,.97,1],saturation:.95,haze:"#c98fa0",hazeStart:24,hazeEnd:80,hazeAmount:.4,vignette:.12,vignetteColor:"#1a1430",shadowTint:"#1e2050"}},night:{key:"#c8d6ff",ki:1.6,fill:"#7890d0",fi:.7,sky:"#3a56b0",skyG:"#22243a",si:.85,leak:"#26368a",wrap:.4,glow:1.4,lamp:4.5,post:{exposure:.95,tint:[.98,.98,1.03],saturation:1.12,haze:"#0e1a44",hazeStart:14,hazeEnd:55,hazeAmount:.9,vignette:.12,vignetteColor:"#0a0c24",shadowTint:"#141c48",shadowLift:.04}}};function V_({bounds:s={x0:-64,x1:64,z0:-62,z1:38},ground:t="#d9d2c2",view:e={},testView:n={dist:38,target:[3,1.5,-6]},heroHeight:i=3.6,light:r={},lens:a={},walk:o={step:.75,radius:.6},moods:l=gT,play:c=!1,focus:h=null,mood:u=null,stock:f="#f7f0e2",walkArea:d=null,camBox:p=null,size:x=null,aspect:g=null,subject:m=null,rotate:_=!1,autoOpen:y=!0,flapVoicing:M=null,roam:w=!1,crossTurn:S=24}={}){let v=performance.now(),b=new Map,C=0,R=0,N=0,F=()=>{let et=Error.stackTraceLimit;Error.stackTraceLimit=30;let at=new Error().stack||"";Error.stackTraceLimit=et;let xt=[];for(let te of at.split(`
`).slice(1)){if(/\/lib\/|\/examples\/|harness\.js|<anonymous>/.test(te))continue;let ee=te.match(/at (?:(.*?) \()?([^()\s]*?):(\d+):\d+\)?\s*$/);if(ee&&xt.push({fn:ee[1]?ee[1].replace(/^Object\./,""):"",at:ee[2].split("/").pop().split("?")[0]+":"+ee[3]}),xt.length===2)break}let dt=xt.length>1&&/^(popup|place|put|add)$/.test(xt[0].fn)?xt[1]:xt[0];return dt?(dt.fn?dt.fn+" ":"")+dt.at:"other"};Od((et,at,xt)=>{let dt=F(),te=b.get(dt)||{at:dt,prints:0,ms:0,px:0};te.prints++,te.ms+=et,te.px+=at*xt,b.set(dt,te),C++,R+=et,N+=at*xt});let k=new URLSearchParams(location.search),L={TEST:k.has("test"),MOOD:k.get("mood")||u||"day",WALK:k.has("walk")||c&&!k.has("still")&&!k.has("test"),DIAG:k.get("diag")};L.ROAM=L.WALK||w||k.has("roam"),k.has("capture")&&document.getElementById("hint")?.remove();let I=new ch({antialias:!1,powerPreference:"high-performance"});I.shadowMap.enabled=!0,I.shadowMap.type=Lf,document.body.appendChild(I.domElement);let U=new kr;U.background=new kt(t);let D={yaw:0,pitch:47,dist:66,fov:26,...e};D.tyaw=D.yaw,D.tpitch=D.pitch,L.TEST&&(D.dist=n.dist),k.get("closer")&&(D.closer=Number(k.get("closer")));let Q=Math.max(1,Number(k.get("ss"))||1),W=(et,at)=>{let xt=at.exec(String(et??""));return xt?[Number(xt[1]),Number(xt[2])]:null},G=W(k.get("size"),/^(\d+)x(\d+)$/i)||x,j=(()=>{let et=W(k.get("aspect")??g,/^([\d.]+)\s*[:x/]\s*([\d.]+)$/i);return et?et[0]/et[1]:typeof g=="number"?g:null})();function X(){if(G){let at=Math.min(1,innerWidth/G[0],innerHeight/G[1]);return{w:G[0],h:G[1],cw:G[0]*at,ch:G[1]*at,pr:Q}}let et=Math.min(3,Math.min(devicePixelRatio,2)*Q);if(j){let at=Math.min(innerWidth,innerHeight*j),xt=at/j;return{w:Math.round(at),h:Math.round(xt),cw:at,ch:xt,pr:et}}return{w:innerWidth,h:innerHeight,cw:innerWidth,ch:innerHeight,pr:et}}let nt=16/9,V=Yn.degToRad,lt=(et,at=D.closer??1.33)=>{let xt=et<1?Math.min(1/et,Math.max(1,at)**(Math.log(1/et)/Math.log(nt))):1,dt=Math.tan(V(D.fov/2)),te=et>=1?dt:dt/et/xt,ee=te*et/(dt*nt);return{aspect:et,fovY:Yn.radToDeg(2*Math.atan(te)),wide:ee,tall:te/dt,lat:Math.min(1,et/nt)*Math.min(1,ee),mag:xt}},gt=X(),ut=lt(gt.w/gt.h),pt=D.follow||[-9.3,-9],Lt=(et,at,xt,dt)=>{let te=V(xt),ee=V(dt);et.position.set(at.x+Math.sin(te)*Math.cos(ee)*D.dist,at.y+Math.sin(ee)*D.dist,at.z+Math.cos(te)*Math.cos(ee)*D.dist),et.lookAt(at),et.updateMatrixWorld()},Gt=m||(h?[h[0],h[2]]:null),zt=()=>{let et=V(D.yaw);return[Math.cos(et),-Math.sin(et)]},Kt=new on,jt=new A;function rt(et,at,xt,dt){Kt.fov=et.fovY,Kt.aspect=et.aspect,Kt.updateProjectionMatrix();let te=V(D.yaw),ee=-Math.sin(te),Ne=-Math.cos(te),Ue=new A,ue=He=>(Lt(Kt,Ue.set(xt.x+ee*He,xt.y,xt.z+Ne*He),D.yaw,D.pitch),jt.copy(at).project(Kt).y-dt),nn=0,sn=2,Ln=ue(nn),Vt=ue(sn);for(let He=0;He<6&&Math.abs(Vt)>1e-4&&Math.abs(Vt-Ln)>1e-9;He++){let Ye=sn-Vt*(sn-nn)/(Vt-Ln);nn=sn,Ln=Vt,sn=Ye,Vt=ue(sn)}return sn}let bt=(et,at)=>{let xt=Math.min(1,(1-et.aspect)/.4375);return D.subjectY??at+(.15-at)*xt},_t=(et,at,xt)=>{Kt.fov=et.fovY,Kt.aspect=et.aspect,Kt.updateProjectionMatrix(),Lt(Kt,xt,D.yaw,D.pitch);let dt=rt(et,at,xt,bt(et,jt.copy(at).project(Kt).y)),te=V(D.yaw);return xt.set(xt.x-Math.sin(te)*dt,xt.y,xt.z-Math.cos(te)*dt)};function Pt(et){let at=new A(...L.TEST?n.target:e.target||[2,1.5,-6]);if(!Gt||L.TEST)return at;let[xt,dt]=zt(),te=(Gt[0]-at.x)*xt+(Gt[Gt.length-1]-at.z)*dt,ee=te*(1-et.lat);return at.set(at.x+xt*ee,at.y,at.z+dt*ee),et.aspect<1?_t(et,new A(Gt[0],Gt.length>2?Gt[1]:1.8,Gt[Gt.length-1]),at):at}function ct(et){let at=D.dist/66,xt=[pt[0]*et.lat,pt[1]];if(et.aspect>=1)return xt;let dt=_t(et,new A(0,1.8,0),new A(xt[0]*at,1.5,xt[1]*at));return[dt.x/at,dt.z/at]}let At=Pt(ut),ft=new on(ut.fovY,ut.aspect,5,600),ie=Number(k.get("res"))||Math.min(2.5,Math.max(1,(G?ut.mag*Math.min(...G):1080)/(2*D.dist*Math.tan(V(D.fov/2)))/35.4));R_(ie);let $t={w:gt.w,h:gt.h,aspect:ut.aspect,fovY:ut.fovY,wide:ut.wide,tall:ut.tall,lat:ut.lat,mag:ut.mag,printScale:ie,size:G},se=A_(I,{color:f,seed:4,unitsPerTile:5,fibres:1.5,mottle:.08,normalStrength:3});function B(et,at){Lt(ft,At,et,at)}B(D.yaw,D.pitch);let Ze=_&&!G&&!j?(()=>{let et=lt(1/ut.aspect),at=new on(et.fovY,et.aspect,5,600);return Lt(at,Pt(et),D.yaw,D.pitch),at})():null,pe=new A,Le=new or,Nt=new ai(new A(0,1,0),0),qe=(et,at,xt)=>{Le.setFromCamera({x:at,y:xt},et);let dt=new A;return Le.ray.intersectPlane(Nt,dt)?dt:null},le=(et,at)=>(ft.updateMatrixWorld(),qe(ft,et,at)),me=(et,at,xt,dt,te)=>(pe.set(at,te,xt).project(et),Math.abs(pe.x)<1+2*dt&&pe.y>-1-dt&&pe.y<1+dt),P=(et,at,xt=.12,dt=1)=>me(ft,et,at,xt,dt)||Ze!==null&&me(Ze,et,at,xt,dt),T=(et,at,xt=1)=>{pe.set(et,xt,at).project(ft);let dt=pe.y*ut.tall;return dt>-.95&&dt<.7},Y=ct(ut),wt=(et,at)=>{if(!p&&!d)return null;let xt=D.dist/66,[dt,te]=ct(et).map(Ne=>Ne*xt),ee=p||{x0:d.x0+dt,x1:d.x1+dt,z0:d.z0+te,z1:d.z1+te};if(p&&et.wide<1){let Ne=D.dist*Math.tan(V(D.fov/2))*nt*(1-et.wide),[Ue,ue]=zt();ee={x0:ee.x0-Math.abs(Ue)*Ne,x1:ee.x1+Math.abs(Ue)*Ne,z0:ee.z0-Math.abs(ue)*Ne,z1:ee.z1+Math.abs(ue)*Ne}}return{x0:Math.min(ee.x0,at.x),x1:Math.max(ee.x1,at.x),z0:Math.min(ee.z0,at.z),z1:Math.max(ee.z1,at.z)}},st=wt(ut,At),Dt=(et,at,xt=.12,dt=1)=>{if(!st)return P(et,at,xt,dt);let te=Math.max(1,Math.ceil((st.x1-st.x0)/6)),ee=Math.max(1,Math.ceil((st.z1-st.z0)/6));for(let Ne=0;Ne<=te;Ne++)for(let Ue=0;Ue<=ee;Ue++)if(P(et-(st.x0+(st.x1-st.x0)*Ne/te-At.x),at-(st.z0+(st.z1-st.z0)*Ue/ee-At.z),xt,dt))return!0;return!1},Bt=(s.x1-s.x0)*(s.z1-s.z0);for(let et of[9/16,16/9,2.39]){let at=lt(et,1),xt=Pt(at),dt=new on(at.fovY,et,5,600);Lt(dt,xt,D.yaw,D.pitch);let te=wt(at,xt),ee=te?[[te.x0-xt.x,te.z0-xt.z],[te.x1-xt.x,te.z1-xt.z]]:[[0,0]];for(let[Ne,Ue]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,1]]){let ue=qe(dt,Ne*1.1,Ue*1.1);if(!(!ue||ue.distanceTo(dt.position)>400))for(let[nn,sn]of ee)s={x0:Math.min(s.x0,ue.x+nn-6),x1:Math.max(s.x1,ue.x+nn+6),z0:Math.min(s.z0,ue.z+sn-6),z1:Math.max(s.z1,ue.z+sn+6)}}}function q(et,{ppu:at=22,seed:xt=20}={}){let dt=s,te=dt.x1-dt.x0,ee=dt.z1-dt.z0,Ne=Math.round(te*at),Ue=Math.round(ee*at),ue=ii(xt),nn=Math.min(ie,16e3/Math.max(Ne,Ue),Math.sqrt(12e7/(Ne*Ue))),sn=te*ee/Bt,Ln=document.createElement("canvas");Ln.width=Math.round(Ne*nn),Ln.height=Math.round(Ue*nn);let Vt=Ln.getContext("2d");Vt.setTransform(nn,0,0,nn,0,0);let He=yt=>(yt-dt.x0)*at,Ye=yt=>(yt-dt.z0)*at;Vt.fillStyle=t,Vt.fillRect(0,0,Ne,Ue);let di=(yt,{scales:Jt=[[60,180,460,.3],[200,50,150,.2],[700,10,34,.12]]}={})=>{for(let[we,oe,Tt,Se]of Jt)for(let Mt=0,Pe=Math.round(we*sn);Mt<Pe;Mt++){let ce=ue()*Ne,Ge=ue()*Ue,ze=oe+ue()*(Tt-oe),_n=yt[Math.floor(ue()*yt.length)],Qe=Vt.createRadialGradient(ce,Ge,0,ce,Ge,ze);Qe.addColorStop(0,mi(_n,Se*.6)),Qe.addColorStop(.78,mi(_n,Se)),Qe.addColorStop(.9,mi(ni(_n,-.15),Se*1.2)),Qe.addColorStop(1,mi(_n,0)),Vt.fillStyle=Qe,Vt.fillRect(ce-ze,Ge-ze,2*ze,2*ze)}},E=(yt,Jt,we="rgba(255,248,230,0.7)")=>{let oe=[];for(let Tt=0;Tt<yt.length;Tt++){let[Se,Mt]=yt[Tt],[Pe,ce]=yt[(Tt+1)%yt.length],Ge=Math.hypot(Pe-Se,ce-Mt),ze=Math.max(1,Math.ceil(Ge/.18));for(let _n=0;_n<ze;_n++){let Qe=_n/ze,cn=(ue()-.5)*.12+Math.sin((Se+Mt+Qe*Ge)*1.7)*.05;oe.push([Se+(Pe-Se)*Qe+cn,Mt+(ce-Mt)*Qe+cn])}}Vt.beginPath(),oe.forEach(([Tt,Se],Mt)=>Mt?Vt.lineTo(He(Tt),Ye(Se)):Vt.moveTo(He(Tt),Ye(Se))),Vt.closePath(),Vt.fillStyle=Jt,Vt.fill(),Vt.strokeStyle=we,Vt.lineWidth=.15*at,Vt.stroke()};et({g:Vt,W:Ne,H:Ue,ppu:at,X:He,Z:Ye,rnd:ue,washes:di,torn:E,band:(yt,Jt,we=dt.z0,oe=dt.z1)=>{let Tt=[],Se=[];for(let Mt=we;Mt<=oe;Mt+=.4){let Pe=Jt(Mt),ce=yt(Mt+.2)-yt(Mt-.2),Ge=Math.hypot(ce,.4);Tt.push([yt(Mt)-Pe*.4/Ge,Mt+Pe*ce/Ge]),Se.push([yt(Mt)+Pe*.4/Ge,Mt-Pe*ce/Ge])}return[...Tt,...Se.reverse()]},ribbon:(yt,Jt,we,oe=dt.z0,Tt=dt.z1,Se=0)=>{Vt.strokeStyle=we,Vt.lineWidth=Jt*at,Vt.lineCap="round",Vt.lineJoin="round",Vt.beginPath();for(let Mt=oe;Mt<=Tt;Mt+=.5)(Mt===oe?Vt.moveTo:Vt.lineTo).call(Vt,He(yt(Mt)+Se*(Math.sin(Mt*1.1+Jt)*.6+Math.sin(Mt*2.7)*.4)),Ye(Mt));Vt.stroke()},bandOf:(yt,Jt)=>{let we=[],oe=[];return yt.forEach(([Tt,Se],Mt)=>{let[Pe,ce]=yt[Math.max(0,Mt-1)],[Ge,ze]=yt[Math.min(yt.length-1,Mt+1)],_n=Ge-Pe,Qe=ze-ce,cn=Math.hypot(_n,Qe)||1,Te=typeof Jt=="function"?Jt(Mt/Math.max(1,yt.length-1)):Jt;we.push([Tt-Qe/cn*Te,Se+_n/cn*Te]),oe.push([Tt+Qe/cn*Te,Se-_n/cn*Te])}),[...we,...oe.reverse()]},line:(yt,Jt,we)=>{Vt.strokeStyle=we,Vt.lineWidth=Jt*at,Vt.lineCap="round",Vt.lineJoin="round",Vt.beginPath(),yt.forEach(([oe,Tt],Se)=>Se?Vt.lineTo(He(oe),Ye(Tt)):Vt.moveTo(He(oe),Ye(Tt))),Vt.stroke()},drifts:(yt,{n:Jt=9e3,inside:we=.5,outside:oe=.005,threshold:Tt=.68}={})=>{let Se=rs(256,9,ue),Mt=(Pe,ce)=>Se[(Math.floor(ce/Ue*256)&255)*256+(Math.floor(Pe/Ne*256)&255)];for(let Pe=0,ce=Math.round(Jt*sn);Pe<ce;Pe++){let Ge=ue()*Ne,ze=ue()*Ue;ue()>(Mt(Ge,ze)>Tt?we:oe)||yt(Ge,ze)}},water:(yt,{colors:Jt=["#8fa7ad","#6d8a92"],rim:we="#e8e2d4",rimPts:oe=null,deepPts:Tt=null,edge:Se="torn",inset:Mt=.62,marks:Pe="ripples",markColor:ce="rgba(250,244,228,0.8)",flow:Ge=0,foam:ze=null,density:_n=1}={})=>{let Qe=0,cn=0;for(let[rn,Ke]of yt)Qe+=rn/yt.length,cn+=Ke/yt.length;let Te=rn=>yt.map(([Ke,pn])=>[Qe+(Ke-Qe)*rn,cn+(pn-cn)*rn]),an=(rn,Ke,pn=yt)=>{let Fe=!1;for(let bn=0,es=pn.length-1;bn<pn.length;es=bn++){let[Mh,hn]=pn[bn],[bi,bs]=pn[es];hn>Ke!=bs>Ke&&rn<(bi-Mh)*(Ke-hn)/(bs-hn)+Mh&&(Fe=!Fe)}return Fe},dn=(rn,Ke)=>{if(Se==="torn"){E(rn,Ke);return}Vt.fillStyle=Ke,Vt.beginPath(),rn.forEach(([pn,Fe],bn)=>bn?Vt.lineTo(He(pn),Ye(Fe)):Vt.moveTo(He(pn),Ye(Fe))),Vt.closePath(),Vt.fill(),Vt.strokeStyle="rgba(40,28,18,0.35)",Vt.lineWidth=.06*at,Vt.stroke()};we&&dn(oe||Te(1.07),we),dn(yt,Jt[0]),Jt[1]&&dn(Tt||Te(Mt),mi(Jt[1],.55));let Ie=1/0,Je=-1/0,vn=1/0,Bi=-1/0;for(let[rn,Ke]of yt)Ie=Math.min(Ie,rn),Je=Math.max(Je,rn),vn=Math.min(vn,Ke),Bi=Math.max(Bi,Ke);let Ss=(Je-Ie)*(Bi-vn),yh=Math.round(Ss*.35*_n);Vt.lineCap="round";for(let rn=0;rn<yh&&Pe!=="none";rn++){let Ke=Ie+ue()*(Je-Ie),pn=vn+ue()*(Bi-vn);if(!(!an(Ke,pn)||we&&!an(Ke,pn,Te(.9))&&!oe)){if(Vt.strokeStyle=ce,Vt.lineWidth=(Pe==="cracks"?.05:.11)*at,Vt.beginPath(),Pe==="cracks"){let Fe=Ke,bn=pn;Vt.moveTo(He(Fe),Ye(bn));for(let es=0;es<4;es++)Fe+=(ue()-.5)*1.6,bn+=(ue()-.5)*1.6,Vt.lineTo(He(Fe),Ye(bn))}else{let Fe=Ge+(ue()-.5)*.5,bn=.5+ue()*1.1;Vt.moveTo(He(Ke-Math.cos(Fe)*bn/2),Ye(pn-Math.sin(Fe)*bn/2)),Vt.lineTo(He(Ke+Math.cos(Fe)*bn/2),Ye(pn+Math.sin(Fe)*bn/2))}Vt.stroke()}}return ze&&(Vt.strokeStyle=ze,Vt.lineWidth=.14*at,Vt.setLineDash([.9*at,.6*at]),Vt.beginPath(),Te(.96).forEach(([rn,Ke],pn)=>pn?Vt.lineTo(He(rn),Ye(Ke)):Vt.moveTo(He(rn),Ye(Ke))),Vt.closePath(),Vt.stroke(),Vt.setLineDash([])),(rn,Ke)=>an(rn,Ke)}}),Vt.globalCompositeOperation="multiply",Vt.fillStyle=Vt.createPattern(se.sheet,"repeat"),Vt.fillRect(0,0,Ne,Ue);let Ct=new $i(Ln);Ct.colorSpace=Mn,Ct.anisotropy=I.capabilities.getMaxAnisotropy();let Et=dh({map:Ct,normalMap:se.normalMap.clone(),normalScale:.9});Et.normalMap.repeat.set((dt.x1-dt.x0)/5,(dt.z1-dt.z0)/5),Et.normalMap.needsUpdate=!0;let Zt=new tn(new Di(dt.x1-dt.x0,dt.z1-dt.z0),Et);Zt.rotation.x=-Math.PI/2,Zt.position.set((dt.x0+dt.x1)/2,0,(dt.z0+dt.z1)/2),Zt.receiveShadow=!0;let de=se.map.clone();de.repeat.set(160,160),de.needsUpdate=!0;let Me=new tn(new Di(800,800),dh({color:t,map:de}));return Me.rotation.x=-Math.PI/2,Me.position.y=-.02,Me.receiveShadow=!0,U.add(Zt,Me),Zt}let J=[],vt=new uh(o),O={},ht=[],it=[];d&&vt.block((et,at)=>et<d.x0||et>d.x1||at<d.z0||at>d.z1);let Ot=s.z1-13,It=ii(7),Ut=ii(11),ne=1,ve=Math.PI/180,Rt=(et,at,xt,dt=90)=>{let te=Math.atan2(ft.position.x-et,ft.position.z-at);if(!xt)return te+(Ut()-.5)*2*14*ve;if(xt==="quarter")return te-(90-dt/2)*ve+(Ut()-.5)*2*10*ve;let ee=xt==="full"?S:24;return te+(Ut()<.5?-1:1)*(ee+(Ut()-.5)*(ee>30?12:16))*ve},ae={full:{},half:{halves:"back",second:{scale:.8}},"half-front":{halves:"front"},quarter:{main:"right",halves:"front"}};function Ae(et,at,{x:xt=0,z:dt=0,yaw:te=null,cross:ee=!1,second:Ne=null,angle:Ue=90,sway:ue=0,scale:nn=1,node:sn=null,height:Ln=0,edge:Vt=.08,self:He=!1,parent:Ye=null,order:di=null,solid:E=0,level:z=!1,wx:tt=xt,wz:Z=dt,base:K=0,effects:Ft=null,holes:qt=null,res:Ct=1,materials:Et=null,sight:Zt=null}={}){let de=et?Xo(et):{h:Ln},Me=Ft??(Ye||L.TEST||L.ROAM||T(xt,dt)?1:0),yt={paint:at,paper:se,seed:ne++,thickness:.08,edgeWidth:Vt/nn,pxPerUnit:(Me?40:28)*Ct/nn,effects:Me,materials:Et},Jt=ee===!0?"full":ee||null;if(Jt&&!ae[Jt])throw new Error(`popup: cross must be true, 'full', 'half', 'half-front' or 'quarter' (got ${ee})`);te===null&&(te=sn||Ye?0:Rt(xt,dt,Jt,Ue));let we=sn||(Jt?I_(et,{...yt,...ae[Jt],angle:Ue,second:{...ae[Jt].second||{},...Ne||{}}}):ji(et,{...yt,holes:qt}));we.scale.setScalar(nn);let oe=Math.min(1,de.h*nn/12),Tt=P_(we,{at:new A(xt,Ye?.01:.02+(dt-s.z0)*6e-4,dt),yaw:te,open:0,size:oe,...He?{flat:0,rest:0}:{rest:z?0:(It()-.5)*.07}});return Tt.order=di??(Ot-dt)/5+It()*.4,Tt.swayAmp=ue,Tt.size=oe,Tt.x=xt,Tt.z=dt,Tt.jit=It()*.035,Tt.id=J.length,Tt.sight=Zt??!!sn,J.push(Tt),(Ye||U).add(Tt.group),E&&vt.solid(tt,Z,E*nn,{base:K}),Tt}function Wt(et,at,xt,{yaw:dt=null,...te}={}){let ee=dt??Rt(et,at,null),Ne=Math.sin(ee),Ue=Math.cos(ee);return xt.map(ue=>Ae(ue.pts,ue.paint,{...te,x:et+Ne*(ue.d||0)+Ue*(ue.dx||0),z:at+Ue*(ue.d||0)-Ne*(ue.dx||0),yaw:ee+(ue.yaw||0),scale:(te.scale??1)*(ue.scale??1)}))}function We(et,at,{r:xt=3,h:dt=xt,n:te=5,paint:ee=null,...Ne}={}){let Ue=[];for(let ue=0;ue<te;ue++){let nn=-xt+(2*ue+1)*xt/te,sn=Math.sqrt(Math.max(0,1-(nn/xt)**2)),Ln=xt*sn,Vt=dt*sn,He=[];for(let Ye=0;Ye<=16;Ye++){let di=Math.PI*Ye/16;He.push([-Math.cos(di)*Ln,Math.sin(di)*Vt])}Ue.push({pts:He,paint:Array.isArray(ee)?ee[ue%ee.length]:ee,d:nn})}return Wt(et,at,Ue,Ne)}let ye={THREE:hd,P2:Nh,flags:L,renderer:I,scene:U,camera:ft,paper:se,view:D,target:At,walk:vt,hinges:J,spots:O,bounds:s,frame:$t,heroHeight:i,groundAt:le,stack:Wt,dome:We,printGround:q,popup:Ae,printed:(et,at,{res:xt=1,cross:dt=!1,holes:te=null}={})=>ji(et,{paint:at,paper:se,seed:ne++,thickness:.08,edgeWidth:.08,pxPerUnit:40*xt,effects:1,back:dt?"mirror":"kraft",holes:te}).material,cardOpts:(et,at,xt=1,dt=null,te=1)=>{let ee=dt||L.TEST||L.ROAM||T(et,at)?1:0;return{paper:se,thickness:.08,edgeWidth:.08/xt,pxPerUnit:(ee?40:28)*te/xt,effects:ee,seed:ne++*31}},inFrame:P,inReach:Dt,walkArea:d,sharpAt:T,lamp:(et,at,xt,dt=1,te=10)=>ht.push([et,at,xt,dt,te]),glowing:et=>{it.push(et),et.traverse(at=>at.userData.setGlow?.(.35))},hero:null,heroStride:null,stepHooks:[],onStep:et=>ye.stepHooks.push(et),restartHooks:[],onRestart:et=>ye.restartHooks.push(et),heroTurn:"yaw",setHero:(et,{stride:at=null,turn:xt="yaw",step:dt=null,surface:te=null,steps:ee=!0}={})=>{ye.hero=et,ye.heroStride=at,ye.heroTurn=xt,ye.heroStep=dt||i/3,ye.heroSurface=te,ye.heroSteps=ee},cameraController:null,setCameraController:et=>{ye.cameraController=et},musicRenderer:null,setMusicRenderer:et=>{ye.musicRenderer=et},cues:[],cue:(et,at)=>{ye.cues.push({t:et,fn:at,done:!1})},fold:()=>{throw new Error("papercraft harness: H.fold() works after H.start(): call it from H.cue(t, fn) or a step hook")},mixMood:()=>{throw new Error("papercraft harness: H.mixMood() works after H.start(): call it from H.cue(t, fn), a step hook or the camera controller")},setOpen:()=>{throw new Error("papercraft harness: H.setOpen() works after H.start(): call it from H.cue(t, fn) or a step hook")},recordFlap:()=>{},recordStep:()=>{},start:vh};function vh(){let et=ye.hero,at={target:new A(-1,0,-12),keyDir:[-.8,.95,.55],key:"#ffdcb2",keyIntensity:3,fill:"#f2dcc2",fillIntensity:.8,fillDir:[.45,.5,1],sky:"#fff0da",ground:"#b39a78",skyIntensity:.42,shadowExtent:50,distance:100,mapSize:4096,leak:"#a0602c",softness:.26,maxPenumbra:1.4,...r},xt=N_(U,at);Qi.leak.value.set(at.leak),L_(xt.key,{softness:at.softness,maxPenumbra:at.maxPenumbra});let dt=new fd(I,U,ft,{haze:"#d8bf8e",hazeStart:34,hazeEnd:95,hazeAmount:.3,focusBand:.3,ramp:.3,maxBlur:18,tint:[1.03,.985,.98],saturation:.96,greenDesat:.3,exposure:.82,contrast:1.18,vignette:.03,...a}),te={key:at.key,ki:at.keyIntensity,dir:at.keyDir,fill:at.fill,fi:at.fillIntensity,sky:at.sky,skyG:at.ground,si:at.skyIntensity,leak:at.leak,wrap:Qi.wrap.value,glow:.35,lamp:0,post:{}},ee={...dt.o,tint:[...dt.o.tint]},Ne=new Set,Ue=[],ue=new kt,nn=new kt,sn=new kt,Ln=new A,Vt=new A,He=(H,ot,$,St)=>(ue.set(ot),nn.set($),H.copy(ue).lerp(nn,St)),Ye=H=>{if(typeof H=="string"&&H!=="day"&&!l[H])throw new Error(`papercraft harness: no mood "${H}" (have: day, ${Object.keys(l).join(", ")})`);let ot=typeof H=="string"?l[H]:H,$={...te};for(let St in ot||{})ot[St]!=null&&($[St]=ot[St]);return $},di=null,E=-1,z=null,tt=!1;function Z(H,ot=H,$=0){tt=!0;let St=Ye(H),Xt=Ye(ot),fe=Yn.lerp;$=Yn.clamp(+$||0,0,1),He(xt.key.color,St.key,Xt.key,$),xt.key.intensity=fe(St.ki,Xt.ki,$),He(xt.fill.color,St.fill,Xt.fill,$),xt.fill.intensity=fe(St.fi,Xt.fi,$),He(xt.sky.color,St.sky,Xt.sky,$),He(xt.sky.groundColor,St.skyG,Xt.skyG,$),xt.sky.intensity=fe(St.si,Xt.si,$),Ln.set(...St.dir).normalize().lerp(Vt.set(...Xt.dir).normalize(),$).normalize(),xt.key.position.copy(xt.key.target.position).addScaledVector(Ln,at.distance),He(Qi.leak.value,St.leak,Xt.leak,$),Qi.wrap.value=fe(St.wrap,Xt.wrap,$);let xe=L.DIAG==="key",ke=fe(St.glow,Xt.glow,$),Ce=xe?0:fe(St.lamp,Xt.lamp,$);if(!xe&&(ke!==z||E!==it.length)){if(E!==it.length){di=[];for(let he of it)he.traverse(Be=>{Be.userData.setGlow&&di.push(Be.userData.setGlow)});E=it.length}for(let he of di)he(ke);z=ke}if(!xe&&(St.lamp>0||Xt.lamp>0))for(let he=Ue.length;he<ht.length;he++){let[Be,Nn,pi,wn,ks]=ht[he],Ei=new jr("#ffb070",0,ks,1);Ei.position.set(Be,Nn,pi),Ei.userData.k=wn,U.add(Ei),Ue.push(Ei)}for(let he of Ue)he.intensity=Ce*he.userData.k;for(let he of new Set([...Object.keys(St.post||{}),...Object.keys(Xt.post||{}),...Ne])){let Be=St.post?.[he]??ee[he],Nn=Xt.post?.[he]??ee[he];dt.o[he]=typeof Be=="number"?fe(Be,Nn,$):Array.isArray(Be)?Be.map((pi,wn)=>fe(pi,Nn[wn],$)):$<=0||Be===Nn?Be:$>=1?Nn:"#"+He(sn,Be,Nn,$).getHexString(),Ne.add(he)}dt.apply(),xe&&(xt.fill.intensity=0,xt.sky.intensity=0,Qi.leak.value.set("#000000"))}ye.mixMood=Z,ye.lampLights=Ue;let K=l[L.MOOD]?L.MOOD:"day";K!=="day"?Z(K):L.DIAG==="key"&&(xt.fill.intensity=0,xt.sky.intensity=0,Qi.leak.value.set("#000000")),tt=!1;let Ft=new pd({flap:M||aa}),qt=[],Ct=new A,Et=0,Zt=H=>{if(!H)return{pan:0,distance:0};H.getWorldPosition(Ct);let ot=Math.hypot(Ct.x-At.x,Ct.z-At.z)*.45;return Ct.project(ft),{pan:Yn.clamp(Ct.x,-1,1),distance:ot}};ye.recordFlap=(H={})=>{let ot={t:Et,kind:"flap",size:H.size??.5,up:H.up!==!1,pan:H.pan??0,distance:H.distance??0,seed:H.seed??fr("flap",qt.length),key:H.key??null};qt.push(ot),Ft.flap(ot)},ye.recordStep=(H={})=>{let ot={t:Et,kind:"step",surface:H.surface??"grass",foot:H.foot??0,pan:H.pan??0,seed:H.seed??fr("step",qt.length)};qt.push(ot),Ft.step(ot)};let de=!1,Me=(H,ot=!0,$=0)=>{H.onStart=St=>{let Xt=Zt(St.group);ye.recordFlap({size:St.size,up:ot,key:St.id,pan:Xt.pan,distance:Xt.distance,seed:fr("hinge",St.id,ot?1:0)})},H.set(ot?1:0,$)};function yt(H){de=H;let ot=J.length?Math.max(...J.map($=>$.order)):0;for(let $ of J){let St=H?$.order:ot-$.order;Me($,H,.1+St*(H?.09:.045)+$.jit)}}ye.fold=Me,ye.setOpen=yt;let Jt=null;I.domElement.addEventListener("pointerdown",H=>{Jt={x:H.clientX,y:H.clientY,moved:0},Ft.unlock()}),addEventListener("keydown",()=>Ft.unlock()),addEventListener("pointermove",H=>{!Jt||ye.cameraController||(Jt.moved+=Math.abs(H.movementX)+Math.abs(H.movementY),D.tyaw=Yn.clamp(D.tyaw-H.movementX*.15,-12,12),D.tpitch=Yn.clamp(D.tpitch+H.movementY*.12,40,55))}),addEventListener("pointerup",()=>{Jt&&Jt.moved<6&&y&&!ye.cameraController&&yt(!de),Jt=null});let we={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},oe=new Set,Tt=new A,Se=new A,Mt=new A().copy(At),Pe=new A,ce=new A().copy(At),Ge=1.9*i,ze=28*i,_n=13,Qe=3.5*Math.PI/180,cn=2*Math.PI*3.4,Te=.75,an=4*Math.PI/180,dn=1,Ie=!1,Je=0,vn=0,Bi=0,Ss=0,yh=0,rn=0,Ke=0,pn=0,Fe=new A,bn=!1,es=null,Mh=D.dist;L.WALK&&et&&(addEventListener("keydown",H=>{!we[H.code]||H.metaKey||H.ctrlKey||H.altKey||(oe.add(H.code),H.preventDefault())}),addEventListener("keyup",H=>oe.delete(H.code)),addEventListener("blur",()=>oe.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&oe.clear()}));let hn={stillR:1,stillUp:.4,stillDown:.6,hardR:2.2,hardUp:1.1,hardDown:1.4,leadAfter:[.35,1.1],leadTau:.7,leadRate:1.2,smoothTime:.28,lookAhead:1,lookAheadSouth:2.4},bi=new A,bs=new A,ns=new mt,gr=new A,oa=new A,No=new A,la=0,Uo=!1,xd=(H,ot,$)=>{let St=Math.min(1,Math.max(0,($-H)/(ot-H)));return St*St*(3-2*St)},$_=(H,ot)=>{let $=D.dist/66;return gr.set(H+Y[0]*$,1.5+Tt.y*.5,ot+Y[1]*$),st&&(gr.x=Yn.clamp(gr.x,st.x0,st.x1),gr.z=Yn.clamp(gr.z,st.z0,st.z1)),gr};function Km(H,ot=!1){let $=Tt,St=D.dist/10.8;if(!Uo){if(ot)bi.copy($);else{let is=D.dist/66;bi.set(At.x-Y[0]*is,0,At.z-Y[1]*is)}bs.copy($),ns.set(0,0),la=0,Uo=!0}let Xt=Yn.degToRad(D.yaw),fe=-Math.sin(Xt),xe=-Math.cos(Xt),ke=Math.cos(Xt),Ce=-Math.sin(Xt),he=($.x-bi.x)*ke+($.z-bi.z)*Ce,Be=($.x-bi.x)*fe+($.z-bi.z)*xe,Nn=($.x-bs.x)*ke+($.z-bs.z)*Ce,pi=($.x-bs.x)*fe+($.z-bs.z)*xe;bs.copy($);let wn=St*Math.min(1,ut.wide),ks=hn.stillR*wn,Ei=hn.hardR*wn,Rh=(Be>=0?hn.stillUp:hn.stillDown)*St,Ch=(Be>=0?hn.hardUp:hn.hardDown)*St,Cn=Math.hypot(Fe.x,Fe.z);if(Cn>.2*Ge&&H>0){let is=Fe.x/Cn,yr=Fe.z/Cn,Ph=1-Math.exp(-H/.35);ns.lengthSq()<.01?ns.set(is,yr):(ns.x+=(is-ns.x)*Ph,ns.y+=(yr-ns.y)*Ph),la=(is*ns.x+yr*ns.y)/(ns.length()||1)>.7?la+H:Math.max(0,la-3*H)}else la=0;let Hs=xd(hn.leadAfter[0],hn.leadAfter[1],la-H*.5),sv=Nn*he>0?xd(ks,Ei,Math.abs(he-Nn*.5)):0,rv=pi*Be>0?xd(Rh,Ch,Math.abs(Be-pi*.5)):0,Ho=Nn*Math.max(sv,Hs),Go=pi*Math.max(rv,Hs);if(he-=Ho,Be-=Go,Hs>0&&H>0){let is=Fe.x/Cn,yr=Fe.z/Cn,Ph=Math.max(0,-(is*fe+yr*xe)),f0=(hn.lookAhead+(hn.lookAheadSouth-hn.lookAhead)*Ph)*St+Cn*hn.smoothTime,av=Math.max(-(Ei-.1*St),Math.min(Ei-.1*St,-(is*ke+yr*Ce)*f0)),ov=Math.max(-(hn.hardDown-.1)*St,Math.min((hn.hardUp-.1)*St,-(is*fe+yr*xe)*f0)),Rd=he-av,Cd=Be-ov,ha=Math.hypot(Rd,Cd);if(ha>1e-5){let Ih=Math.min(ha*(1-Math.exp(-H/hn.leadTau)),hn.leadRate*Cn*H)*Hs;Ho+=Rd/ha*Ih,Go+=Cd/ha*Ih,he-=Rd/ha*Ih,Be-=Cd/ha*Ih}}let u0=(Be>=0?hn.hardUp:hn.hardDown)*St;return Math.abs(he)>Ei&&(Ho+=he-Math.sign(he)*Ei),Math.abs(Be)>u0&&(Go+=Be-Math.sign(Be)*u0),bi.x+=Ho*ke+Go*fe,bi.z+=Ho*Ce+Go*xe,$_(bi.x,bi.z)}let _d=(H,ot,$,St,Xt)=>{let fe=At[H]-ot,xe=(No[H]+$*fe)*Xt;No[H]=(No[H]-$*xe)*St,At[H]=ot+(fe+xe)*St};function Z_(H){let ot=!Uo,$=Km(H);ot&&oa.copy($);let St=2/hn.smoothTime,Xt=Math.exp(-St*H);_d("x",($.x+oa.x)*.5,St,Xt,H),_d("y",($.y+oa.y)*.5,St,Xt,H),_d("z",($.z+oa.z)*.5,St,Xt,H),oa.copy($)}let Qm=H=>(Uo=!1,Km(0,!0),Se.copy(gr),H&&(At.copy(Se),oa.copy(Se),No.set(0,0,0)),Se),ws={delay:.4,release:.6,pitchMax:10,yawMax:14,ease:.8,interval:.1,rethink:1.2,far:1.3},J_=[.35,.65,.95],xr=0,_r=0,Fo=0,Oo=0,wi=0,Ti=0,Sh=0,bh=0,wh=0,Bo=0,ca=null,jm=-9,t0=new fn,K_=()=>J.filter(H=>H.sight&&H!==et&&t0.setFromObject(H.group).max.y-t0.min.y>=.9*i).flatMap(H=>{let ot=[];return H.group.traverse($=>{$.isMesh&&!$.isInstancedMesh&&ot.push($)}),ot}),vd=new or,yd=new A,Th=new A,e0=new A;function vr(H,ot){(!ca||Math.abs(Et-jm)>2)&&(ca=K_(),jm=Et);let $=(D.yaw+H)*ve,St=Math.min(80,D.pitch+ot)*ve;e0.set(At.x+Math.sin($)*Math.cos(St)*D.dist,At.y+Math.sin(St)*D.dist,At.z+Math.cos($)*Math.cos(St)*D.dist);let Xt=0;for(let fe of J_){yd.set(Tt.x,Tt.y+i*fe,Tt.z),Th.subVectors(e0,yd);let xe=Th.length()||1;Th.divideScalar(xe),vd.set(yd,Th),vd.far=xe-ft.near,vd.intersectObjects(ca,!1).length&&Xt++}return Xt}function n0(H){let ot=ws.pitchMax,$=ws.yawMax,St=ws.far,Xt=[[0,ot*.5],[$*.5,0],[-$*.5,0],[0,ot],[$,0],[-$,0],[$*.5,ot*.5],[-$*.5,ot*.5],[$,ot],[-$,ot]],fe=-1,xe=H;for(let Ce=0;Ce<Xt.length;Ce++){if(D.pitch+Xt[Ce][1]>62)continue;let he=vr(Xt[Ce][0],Xt[Ce][1]);if(he<xe&&(xe=he,fe=Ce,!he))break}if(xe>=1)for(let Ce of[[0,ot*St],[$*St,ot],[-$*St,ot],[$*St,ot*St],[-$*St,ot*St]]){if(D.pitch+Ce[1]>62)continue;let he=vr(Ce[0],Ce[1]);if(he<xe&&(xe=he,fe=Xt.length,Xt.push(Ce),!he))break}let ke=Math.min(7,D.pitch-40);if(xe>=2&&ke>0)for(let Ce of[[0,-ke],[$,-ke],[-$,-ke],[$*St,-ke],[-$*St,-ke]]){let he=vr(Ce[0],Ce[1]);if(he<xe&&(xe=he,fe=Xt.length,Xt.push(Ce),!he))break}fe>=0&&(wi=Xt[fe][0],Ti=Xt[fe][1],Bo=0)}function Md(H,ot=!1){if(wh-=H,Bo+=H,wh<=0||ot){let xe=ot?0:ws.interval;wh=ws.interval;let ke=vr(0,0),Ce=ke>=2;if(Ce?(Sh+=xe,bh=0):(bh+=xe,Sh=0),wi===0&&Ti===0)Ce&&(ot||Sh>=ws.delay)&&n0(ke);else if(!Ce)bh>=ws.release&&(wi=0,Ti=0);else if(Bo>ws.rethink&&vr(wi,Ti)>=2){let he=wi,Be=Ti;wi=0,Ti=0,n0(ke),wi===0&&Ti===0&&(wi=he,Ti=Be,Bo=0)}}if(ot){xr=wi,_r=Ti,Fo=0,Oo=0;return}if(H<=0)return;let $=2/ws.ease,St=Math.exp(-$*H),Xt=xr-wi,fe=(Fo+$*Xt)*H;Fo=(Fo-$*fe)*St,xr=wi+(Xt+fe)*St,Xt=_r-Ti,fe=(Oo+$*Xt)*H,Oo=(Oo-$*fe)*St,_r=Ti+(Xt+fe)*St}let Eh=()=>{xr=_r=Fo=Oo=wi=Ti=0,Sh=bh=wh=Bo=0,ca=null},zo=()=>{et&&et.group.position.set(Tt.x,Tt.y+.02,Tt.z)},i0=H=>Math.atan2(Math.sin(H),Math.cos(H)),Sd=H=>{if(!et)return;let ot=et.pivot.children[0];if(ye.heroTurn==="flip"){et.pivot.scale.x+=(dn-et.pivot.scale.x)*(1-Math.exp(-H*14));return}et.group.rotation.y=Ss,ot&&(ot.rotation.x=Ke,ot.rotation.z=-Math.max(-an,Math.min(an,.035*rn)))};function Q_(H){let ot=0,$=0;for(let Cn of oe)ot+=we[Cn][0],$+=we[Cn][1];es&&([ot,$]=es);let St=Math.hypot(ot,$),Xt=St?ot/St:0,fe=St?$/St:0;St&&!Ie&&(Ie=!0,h&&!ko&&(r0.copy(dt.focus),zi=0));let xe=Xt*Ge-Fe.x,ke=fe*Ge-Fe.z,Ce=Math.hypot(xe,ke),he=ze*H;Ce<=he?Fe.set(Xt*Ge,0,fe*Ge):(Fe.x+=xe/Ce*he,Fe.z+=ke/Ce*he);let Be=Math.hypot(Fe.x,Fe.z),Nn=0;if(St||Be>.05){let Cn=St?Math.atan2(Xt,fe):Math.atan2(Fe.x,Fe.z);Nn=i0(Cn-Ss)*(1-Math.exp(-_n*H)),Ss=i0(Ss+Nn)}rn+=(Nn/Math.max(H,1e-4)-rn)*(1-Math.exp(-20*H));let pi=Tt.x,wn=Tt.z;Be>1e-4&&(vt.move(Tt,Fe.x*H,Fe.z*H),Fe.x&&(dn=Math.sign(Fe.x)));let ks=Math.hypot(Tt.x-pi,Tt.z-wn);if(Je+=ks,Be>1e-4&&H>0&&ks<Be*H*.98&&Fe.set((Tt.x-pi)/H,0,(Tt.z-wn)/H),vn+=((ks>1e-4?1:0)-vn)*(1-Math.exp(-H*10)),ye.heroSteps&&ks>1e-4){let Cn=Math.floor(Je/ye.heroStep);if(Cn!==Bi){Bi=Cn;let Hs=vt.surface(Tt.x,Tt.z);ye.recordStep({surface:ye.heroSurface?ye.heroSurface(Tt.x,Tt.z,Hs):Hs&&Hs.y>.15?"wood":"grass",foot:Cn&1,pan:Zt(et.group).pan*.6})}}let Ei=Qe*Math.min(1,Be/Ge),Rh=Math.max(1,Math.ceil(H*240)),Ch=H/Rh;for(let Cn=0;Cn<Rh;Cn++)pn+=(cn*cn*(Ei-Ke)-2*Te*cn*pn)*Ch,Ke+=pn*Ch;ye.heroStride?.(Je,vn),zo(),Sd(H),!(!Ie||bn)&&(Z_(H),Md(H),At.distanceTo(Mt)>2&&(Mt.copy(At),ph(xt,Mt)))}let bd={camera:ft,target:At,post:dt,lights:xt,fitShadow:ph,view:D,frame:$t,shadowAt:Mt,setFocus:(H,ot,$)=>dt.focus.set(H,ot,$)};function s0(H){Et+=H;for(let ot of J)ot.update(H),ot.sway=ot.swayAmp?Fm(Et,ot.x,ot.z,{amp:1.6*ot.swayAmp,heroHeight:i}):0;if(et){if(et.pivot.rotation.y=Math.sin(Et*.7)*.05,!Ie){let ot=vt.surface(Tt.x,Tt.z);ot&&(Tt.y=ot.y),zo()}L.WALK&&Q_(H)}zi<1&&(zi=Math.min(1,zi+H/.6));for(let ot of ye.cues)!ot.done&&Et>=ot.t&&(ot.done=!0,ot.fn(Et));for(let ot of ye.stepHooks)ot(Et,H);ye.cameraController&&!bn?(dt.focus.copy(At),ye.cameraController(Et,H,bd),ft.updateMatrixWorld()):(D.yaw+=(D.tyaw-D.yaw)*(1-Math.exp(-H*6)),D.pitch+=(D.tpitch-D.pitch)*(1-Math.exp(-H*6)),B(D.yaw+xr+Math.sin(Et*.21)*.5,D.pitch+_r+Math.sin(Et*.17)*.3))}let ko=null,zi=1,r0=new A,wd=new A;function a0(){let H=D.dist/66;if(ko)dt.focus.copy(ko);else if(!ye.cameraController)if(h&&!Ie)dt.focus.set(...h);else if(et)if(wd.set(et.group.position.x-3*H,1.8+et.group.position.y,et.group.position.z-4*H),zi<1){let ot=zi*zi*(3-2*zi);dt.focus.lerpVectors(r0,wd,ot)}else dt.focus.copy(wd);else dt.focus.copy(At);dt.render(Et)}let o0={meta:[.14,.06,.35,.06],tiktok:[.125,.111,.344,.111],shorts:[.15,.178,.35,.044],all:[.15,.178,.35,.111]};function j_(H){let ot=k.get("safe");if(!ot)return;let $=document.getElementById("papercraft-safe");$||($=document.createElement("div"),$.id="papercraft-safe",$.style.cssText="position:absolute;pointer-events:none;z-index:5",document.body.appendChild($)),Object.assign($.style,{left:(innerWidth-H.cw)/2+"px",top:(innerHeight-H.ch)/2+"px",width:H.cw+"px",height:H.ch+"px"});let St=([Xt,fe,xe,ke],Ce)=>`<div style="position:absolute;top:${Xt*100}%;right:${fe*100}%;bottom:${xe*100}%;left:${ke*100}%;${Ce}"></div>`;$.innerHTML=St(o0[ot]||o0.all,"border:2px solid rgba(255,70,60,0.9)")+[.148,.125,.219].map(Xt=>St([Xt,0,Xt,0],"border-top:1px dashed rgba(255,255,255,0.85);border-bottom:1px dashed rgba(255,255,255,0.85)")).join("")}function l0(){let H=X(),ot=I.domElement;I.setPixelRatio(H.pr),I.setSize(H.w,H.h,!1),Object.assign(ot.style,{position:"absolute",width:H.cw+"px",height:H.ch+"px",left:(innerWidth-H.cw)/2+"px",top:(innerHeight-H.ch)/2+"px"});let $=lt(H.w/H.h),St=Math.abs($.aspect-ut.aspect)>.001;ut=$,ft.aspect=$.aspect,ft.fov=$.fovY,ft.updateProjectionMatrix(),[Y[0],Y[1]]=ct($),St&&(ce.copy(Pt($)),!Ie&&!bn&&(At.copy(ce),B(D.yaw,D.pitch))),dt.setSize(H.w,H.h),dt.bandScale=1/$.tall,dt.magnify=$.mag,Object.assign($t,{w:H.w,h:H.h,aspect:$.aspect,fovY:$.fovY,wide:$.wide,tall:$.tall,lat:$.lat,mag:$.mag}),j_(H)}addEventListener("resize",l0),l0(),y&&yt(!0),et&&(Tt.set(et.group.position.x,0,et.group.position.z),Pe.copy(Tt),Ss=yh=et.group.rotation.y,!Gt&&!L.TEST&&ut.lat<.99&&(pe.copy(et.group.position).setY(1.8).project(ft),(Math.abs(pe.x)>.8||Math.abs(pe.y)>.9)&&console.warn(`papercraft: the hero is at the edge of this ${$t.w}x${$t.h} frame: give createHarness a subject: [x, z] (his start) so a narrow frame swings toward him (references/formats.md)`)),d&&(Tt.x<d.x0||Tt.x>d.x1||Tt.z<d.z0||Tt.z>d.z1)&&console.warn("papercraft: the hero starts outside walkArea: he cannot move")),ye.cameraController&&(dt.focus.copy(At),ye.cameraController(0,0,bd),ft.updateMatrixWorld());let Td=performance.now(),Ed=!0;I.setAnimationLoop(H=>{Ed&&(s0(Math.min(.05,Math.max(0,(H-Td)/1e3))),Td=H,a0())});function tv(){Et=0,qt.length=0;for(let H of J)H.reset(0);for(let H of ye.cues)H.done=!1;tt&&(Z(K),tt=!1),et&&(Tt.copy(Pe),zo(),dn=1,et.pivot.scale.x=1,Ss=yh,rn=0,Ke=0,pn=0,Fe.set(0,0,0),Je=0,vn=0,Bi=0,es=null,ye.heroStride?.(0,0),Sd(0)),Ie=!1,bn=!1,D.dist=Mh,Eh();for(let H of ye.restartHooks)H();At.copy(ce),Uo=!1,No.set(0,0,0),oe.clear(),ko=null,zi=1,Mt.distanceTo(ce)>.01&&(Mt.copy(ce),ph(xt,Mt)),y&&yt(!0),ye.cameraController&&(dt.focus.copy(At),ye.cameraController(0,0,bd),ft.updateMatrixWorld())}function ev(H,ot){if(!et)return{reached:0,of:H.length,stuck:"no-hero",blockedBy:null,y:0,on:"none",heights:[]};Ie=!0,zi=1;let $=vt.route(Tt,H,ot);zo(),Qm(!0),Eh(),Md(0,!0);let St=$.trace,Xt=St[Math.max(0,St.length-8)],fe=St[St.length-1];return H.length&&(dn=Math.sign(H[H.length-1][0]-St[0][0])||dn),Xt&&fe&&Math.hypot(fe[0]-Xt[0],fe[2]-Xt[2])>.001&&(Ss=Math.atan2(fe[0]-Xt[0],fe[2]-Xt[2])),ye.heroTurn==="flip"?et.pivot.scale.x=dn:Sd(0),{reached:$.reached,of:H.length,stuck:$.stuck||null,blockedBy:$.blockedBy||null,y:+Tt.y.toFixed(2),on:$.on?$.on.name||$.on.userData?.name||"structure":"page",heights:$.trace.filter((xe,ke)=>ke%15===0).map(xe=>+xe[1].toFixed(2))}}function nv(H,ot,$=30,St=null){let Xt=vt.surface(H,ot);St??=(Xt&&Xt.y<10?Xt.y:0)+1.5,D.dist=$,At.set(H,St,ot),ko=new A(H,St,ot),bn=!0,Eh(),B(D.yaw,D.pitch),ft.updateMatrixWorld(),Mt.copy(At),ph(xt,Mt)}function iv(H,ot,$,St,Xt=1){let fe=[];for(let xe=ot;xe<=St+1e-6;xe+=Xt){let ke="";for(let Ce=H;Ce<=$+1e-6;Ce+=Xt){if(et&&Math.abs(Ce-Tt.x)<=Xt/2&&Math.abs(xe-Tt.z)<=Xt/2){ke+="H";continue}let he=vt.surface(Ce,xe);ke+=he?he.y>=10?"^":he.y<.15?".":String(Math.min(9,Math.max(1,Math.round(he.y)))):"#"}fe.push(ke)}return fe.join(`
`)}function c0(H=24){if(!et)return[];let ot=new Map,$=ye.heroStride,St=[Je,vn],Xt=fe=>{for(let xe of C_(et.group)){let ke=`${xe.a} / ${xe.b}`;ot.has(ke)||ot.set(ke,{...xe,at:fe})}};if($&&$(0,0),Xt("standing"),$)for(let fe=0;fe<H;fe++){let xe=fe/H*4.8;$(xe,1),Xt(`walking ${xe.toFixed(1)}`)}return $&&$(St[0],St[1]),[...ot.values()]}let Ad=c0();Ad.length&&console.warn(`papercraft: the hero's cards cut into each other (${Ad.length}): ${Ad.slice(0,6).map(H=>`${H.a} / ${H.b} ${H.kind} (${H.at})`).join("; ")}. Layer them apart: references/mechanisms.md section 12`);let Ah=Math.round(performance.now()-v);if(Ah>6e3*ie*ie){let H=[...b.values()].sort((ot,$)=>$.ms-ot.ms).slice(0,4).map(ot=>`${ot.at} ${ot.prints}x ${Math.round(ot.ms)} ms`).join("; ");console.warn(`papercraft: the build took ${(Ah/1e3).toFixed(1)} s, ${C} prints ${(R/1e3).toFixed(1)} s (${(N/1e6).toFixed(1)} Mpx). Slowest: ${H}. __papercraft.printStats(); trims: references/three-js.md section 9`)}let h0=H=>{let ot="";for(let $=0;$<H.length;$+=32768)ot+=String.fromCharCode(...H.subarray($,Math.min($+32768,H.length)));return btoa(ot)};window.__papercraft={step(H,ot=60){Ed=!1;let $=Math.max(1,Math.round(H*ot));for(let St=0;St<$;St++)s0(H/$);return a0(),Et},restart:tv,resume(){Td=performance.now(),Ed=!0},toggle:()=>yt(!de),setOpen:yt,post:dt,scene:U,camera:ft,pieces:J.length,walk:vt,view:D,target:At,heroPos:Tt,get time(){return Et},get flapEvents(){return qt},async renderAudio(H,{sampleRate:ot=48e3,spacing:$=.55,spacingJitter:St=.2,falloff:Xt=9,groupWindow:fe=.5,flap:xe=null,from:ke=0}={}){let Ce=Math.max(.25,H||Et||4),he=Math.max(0,ke||0),Be=he>0?qt.filter(wn=>wn.t>=he&&wn.t<he+Ce).map(wn=>({...wn,t:wn.t-he})):qt,Nn=null,pi=null;if(Be.length){let wn=await G_(Be,Ce,{sampleRate:ot,spacing:$,spacingJitter:St,falloff:Xt,groupWindow:fe,flap:xe||M||aa});Nn=h0(Xm(wn))}if(ye.musicRenderer){let wn=await ye.musicRenderer(Ce,ot,he);wn&&(pi=h0(Xm(wn)))}return{sampleRate:ot,duration:Ce,from:he,flapCount:Be.length,paperWavB64:Nn,musicWavB64:pi}},steer:(H,ot)=>{es=H==null||!H&&!ot?null:[H/Math.hypot(H,ot),ot/Math.hypot(H,ot)]},place:(H,ot)=>{if(!et)return null;let $=vt.surface(H,ot);return $?(Tt.set(H,$.y,ot),zo(),Ie=!0,Qm(!0),zi=1,Eh(),Md(0,!0),$.y):null},walkPath:ev,walkMap:iv,look:nv,spots:O,buildMs:Ah,frame:$t,clips:c0,hasHero:!!et,ready:!0,sight:()=>et?{plain:vr(0,0),now:vr(xr,_r),yaw:+xr.toFixed(1),pitch:+_r.toFixed(1),blockers:ca?ca.length:0}:{plain:0,now:0,yaw:0,pitch:0,blockers:0},printStats(H=10){let ot=[...b.values()].sort(($,St)=>St.ms-$.ms).slice(0,H).map($=>({at:$.at,prints:$.prints,ms:Math.round($.ms),each:+($.ms/$.prints).toFixed(1),mpx:+($.px/1e6).toFixed(2)}));return{buildMs:Ah,prints:C,printMs:Math.round(R),mpx:+(N/1e6).toFixed(1),top:ot}},cards(){U.updateMatrixWorld(!0);let H=0,ot=new A;return U.traverse($=>{if(!(!$.isMesh||$.isInstancedMesh||!$.visible)){for(let St=$;St;St=St.parent)if(St.name==="life")return;$.geometry&&$.geometry.type==="PlaneGeometry"&&$.parent===U||(ot.setFromMatrixPosition($.matrixWorld).project(ft),Math.abs(ot.x)<1&&Math.abs(ot.y)<1&&ot.z<1&&H++)}}),H}}}return ye}var md=new URLSearchParams(location.search),pr=["birthday","winter","seaside"].includes(md.get("theme"))?md.get("theme"):"birthday",W_=(s,t)=>Array.from(String(s||"")).slice(0,t).join(""),$m=W_(md.get("msg")??"\u751F\u65E5\u5FEB\u6A02",14)||" ",Zm=W_(md.get("to")??"",12),X_="'Noto Serif TC','Noto Serif CJK TC','Songti TC','PMingLiU','WenQuanYi Zen Hei',Georgia,serif",mr={birthday:{ground:"#ead8b8",washes:["#f0c9a8","#e9d2a2","#f2dcc0"],stock:void 0,sign:"#c8513b",signInk:"#fff3dc",toInk:"#7a3524"},winter:{ground:"#e4e8ea",washes:["#d9e2e8","#eef1f2","#cfd9e0"],stock:"#eef1f6",sign:"#2f5d74",signInk:"#f4efe4",toInk:"#2f4a5c"},seaside:{ground:"#e8d3a2",washes:["#efdcb0","#e2c98f","#f3e4c2"],stock:void 0,sign:"#2f7f7a",signInk:"#fff6e2",toInk:"#245f5b"}}[pr],ei=V_({ground:mr.ground,...mr.stock?{stock:mr.stock}:{},bounds:{x0:-46,x1:46,z0:-46,z1:26},view:{pitch:48,dist:66,target:[0,1.5,-5]},focus:[0,2,-1],subject:[0,0],camBox:{x0:-1,x1:1,z0:-3,z1:-1},play:!1,crossTurn:24}),q_=.72,Si=(s,t,e={})=>ei.popup(s,t,e.parent?e:{...e,x:e.x*q_}),Jm=ii(pr.length*7+3),Sn=Bd,Lo=ni,fi=(s,t)=>e=>{e.gradient(Lo(s,.12),Lo(s,-.14),.5),e.felt(.5),t&&t(e),e.innerShade(Lo(s,-.5),{alpha:.25,blurPx:8})},dr=(s,t,e,n={})=>fi(s,i=>i.marks(t,{color:e,alpha:.55,size:.08,...n})),qm=(s,t,e=1)=>Array.from({length:s},(n,i)=>[t*e*Math.cos(2*Math.PI*i/s),t*Math.sin(2*Math.PI*i/s)]),gh=(s,t,e,n,i={})=>Si(null,null,{node:s,x:t,z:e,height:n,...i}),xT=(s=1)=>Ai(t=>{Sn.rect(t,-.28*s,0,.56*s,2.6*s),Sn.ell(t,0,3.8*s,2*s,1.9*s)},{w:4.6*s,h:6*s}),_T=(s=1)=>Ai(t=>{Sn.rect(t,-.25*s,0,.5*s,1.4*s);for(let e=0;e<3;e++){let n=(1+e*1.5)*s,i=(2.2-e*.55)*s;Sn.poly(t,[[-i,n],[i,n],[0,n+2.4*s]])}},{w:4.8*s,h:6.9*s}),vT=(s=1)=>Ai(t=>{t.save(),t.translate(0,0),Sn.poly(t,[[-.3*s,0],[.3*s,0],[.55*s,5*s],[.15*s,5*s]]);for(let e of[-2.6,-1.9,-1.1,-.5,.2])Sn.ell(t,.35*s+Math.cos(e+1.6)*1.5*s,5.2*s+Math.sin(e+1.6)*.5*s,1.7*s,.42*s,e+1.6);t.restore()},{w:7.4*s,h:7.6*s}),Ym=(s,t,e=5)=>Vs.mound(Jm,{w:s,h:t,lobes:e,depth:.14}),yT=(s=1)=>Ai(t=>{Sn.ell(t,0,5.2*s,1.25*s,1.5*s),Sn.poly(t,[[-.25*s,3.6*s],[.25*s,3.6*s],[0,3.9*s]]),Sn.rect(t,-.05,0,.1,3.8*s)},{w:2.8*s,h:6.9*s}),MT=()=>Ai(s=>{Sn.ell(s,0,1.4,1.5,1.35),Sn.ell(s,0,3.2,1.05,.95),Sn.ell(s,0,4.6,.7,.66),Sn.rect(s,-.6,5,1.2,.25),Sn.rect(s,-.4,5.1,.8,.9)},{w:3.4,h:6.4}),ST=()=>Ai(s=>{Sn.poly(s,[[-2.2,0],[2.2,0],[1.6,.9],[-1.6,.9]]),Sn.rect(s,-.15,.5,.3,5.3),Sn.poly(s,[[.1,.8],[.1,5.6],[2.1,.8]]),Sn.poly(s,[[-.1,1.2],[-.1,4.8],[-1.6,1.2]])},{w:4.8,h:6}),bT=()=>Ai(s=>{Sn.rect(s,-.08,0,.16,3.2),s.beginPath(),s.ellipse(0,3.1,2.4,1.3,0,0,Math.PI),s.fill()},{w:5,h:4.6}),xh=(s,t)=>fi(s,e=>e.marks("stripe",{color:t,alpha:.75,size:.16,angle:Math.PI/2})),wT=(s,t)=>{let e=[[-s/2,0],[s/2,0],[s/2,t-.7]];for(let n=0;n<=10;n++){let i=n/10*Math.PI;e.push([Math.cos(i)*s/2,t-.7+Math.sin(i)*.7])}return e.push([-s/2,t-.7]),e};ei.printGround(({g:s,ppu:t,X:e,Z:n,washes:i,torn:r,water:a})=>{if(i(mr.washes),pr==="seaside"){let o=[];for(let l=-46;l<=46;l+=2)o.push([l,-14+Math.sin(l*.21)*1.6+Math.sin(l*.5)*.6]);o.push([46,-46],[-46,-46]),a?a(o,{colors:["#5ea7a0","#2f7f7a"]}):r(o,"#4f9d97")}if(pr==="birthday")for(let o=0;o<260;o++){s.fillStyle=["#c8513b","#e0a13a","#2f7f7a","#8a5aa0","#f2f0e6"][o%5];let l=-30+Jm()*60,c=-28+Jm()*44;s.beginPath(),s.arc(e(l),n(c),.18*t,0,7),s.fill()}pr==="winter"&&r([[-40,-8],[40,-10],[40,-2],[-40,0]],"rgba(255,255,255,0.55)"),Zm&&(s.save(),s.fillStyle=mr.toInk,s.textAlign="center",s.font=`italic 600 ${1.7*t}px ${X_}`,s.fillText("\u7D66 "+Zm,e(0),n(9.4)),s.restore())});var Y_=[],zn=s=>(Y_.push(s),s);if(pr==="birthday"){let s=dd(qm(16,4.6),{paper:ei.paper,h:2.6,paints:{wall:dr("#f3e3c8","scallop","#c8513b"),roof:fi("#fbefe0")},print:ei.cardOpts(0,-8)}),t=zn(gh(s,0,-8,2.6,{solid:4})),e=dd(qm(16,3),{paper:ei.paper,h:4.8,paints:{wall:dr("#e9a3a0","dot","#fff4e6"),roof:fi("#fbefe0")},print:ei.cardOpts(0,-8)}),n=zn(gh(e,0,-8,4.8)),i=Ai(a=>{Sn.rect(a,-.18,0,.36,2),Sn.ell(a,0,2.25,.26,.42)},{w:.9,h:2.8});for(let[a,o,l]of[[-1.4,.4,"#2f7f7a"],[0,-.8,"#e0a13a"],[1.4,.4,"#8a5aa0"]])zn(Si(i,fi(l,c=>c.draw(h=>{h.fillStyle="#ffc45a",h.beginPath(),h.ellipse(0,2.25,.26,.42,0,0,7),h.fill()})),{parent:e.userData.top,x:a,z:o,cross:!0,yaw:.4,order:n.order+.5}));let r=["#c8513b","#e0a13a","#2f7f7a","#8a5aa0","#d9704f","#5b8fb0"];[[-15,-13],[-9,-16],[-3,-18],[4,-17],[10,-15],[16,-12]].forEach(([a,o],l)=>zn(Si(yT(1+l%2*.15),fi(r[l]),{x:a,z:o,sway:.8})));for(let[a,o,l,c]of[[-11,-5,"#2f7f7a","#f3d9a0"],[11,-4,"#8a5aa0","#f6e2b2"],[-17,1,"#e0a13a","#c8513b"],[16,2,"#c8513b","#f3e3c8"]])zn(gh(Gm({paper:ei.paper,w:3.4,d:3,wallH:2.6,roofH:.01,paints:{front:xh(l,c),gable:xh(Lo(l,-.06),c),roof:fi(c)},print:ei.cardOpts(a,o)}),a,o,2.7,{solid:1.8}));for(let[a,o,l]of[[-24,-10,1.1],[24,-9,1],[-22,6,.9],[23,7,.95],[-27,-22,1.2],[27,-22,1.1]])zn(Si(xT(l),dr("#7d9c5a","leaf","#c9542b"),{x:a,z:o,cross:!0,sway:.4}));for(let[a,o]of[[-6,3],[7,3],[-19,-12],[19,-12],[0,-14]])zn(Si(Ym(3.6,1.5),dr("#86a07f","dab","#e8c46a"),{x:a,z:o}))}else if(pr==="winter"){for(let[s,t,e,n]of[[-9,-9,"#a8453a","#efe3cc"],[3,-13,"#3f5f7a","#f2e8d6"],[12,-6,"#8a5a3a","#eadcc4"]]){let i=zn(gh(Gm({paper:ei.paper,w:5.2,d:4,wallH:3.2,roofH:2.2,paints:{front:fi(n,r=>r.marks("window",{color:"#ffc45a",alpha:.9,size:.14,lit:.8})),gable:fi(Lo(n,-.06)),roof:dr(e,"scale","#f4f6f8",{alpha:.4})},print:ei.cardOpts(s,t)}),s,t,5.4,{solid:2.6}));ei.glowing(i.group),ei.lamp(s*q_,2,t+3,.7,9)}for(let[s,t,e]of[[-18,-14,1.2],[-14,-22,1.4],[-3,-24,1.3],[9,-24,1.4],[20,-16,1.2],[-22,-2,1],[22,-1,1.1],[-17,7,.9],[18,8,.95],[-28,-20,1.5],[28,-22,1.4],[0,-4,.8]])zn(Si(_T(e),dr("#4f7a5a","tick","#f4f6f8",{alpha:.7}),{x:s,z:t,cross:!0,sway:.3}));zn(Si(MT(),fi("#f6f6f2",s=>s.draw(t=>{t.fillStyle="#2a2a2a";for(let[e,n]of[[-.25,4.7],[.25,4.7]])t.beginPath(),t.arc(e,n,.09,0,7),t.fill();t.fillStyle="#e07a2c",t.beginPath(),t.moveTo(0,4.5),t.lineTo(.7,4.4),t.lineTo(0,4.35),t.fill(),t.fillStyle="#c8513b",t.fillRect(-.75,3.85,1.5,.3)})),{x:-9,z:-3}));for(let[s,t]of[[-11,3],[8,2],[14,-12],[-14,-8],[5,-2]])zn(Si(Ym(4,1.3),fi("#f4f6f8"),{x:s,z:t}))}else{let s=dd(qm(12,1.9),{paper:ei.paper,h:8,roof:"pyramid",roofH:2.2,paints:{wall:[xh("#f4efe4","#c8513b"),xh("#ece5d6","#b84a36")],roof:fi("#c8513b")},print:ei.cardOpts(-12,-10)});zn(gh(s,-12,-10,10,{solid:2}));for(let[t,e,n]of[[-20,-6,1.1],[16,-9,1.2],[21,-3,1],[-21,5,.9],[22,7,1],[10,-12,.95]])zn(Si(vT(n),dr("#4f8a5a","leaf","#9cc06a"),{x:t,z:e,cross:!0,sway:.7}));for(let[t,e,n]of[[2,-22,"#f4efe4"],[12,-26,"#e0a13a"],[-4,-30,"#c8513b"]])zn(Si(ST(),fi(n),{x:t,z:e,sway:.5}));for(let[t,e,n,i]of[[-4,-4,"#c8513b","#f4efe4"],[6,-2,"#2f7f7a","#f4efe4"],[14,3,"#e0a13a","#c8513b"]])zn(Si(bT(),xh(n,i),{x:t,z:e}));for(let[t,e]of[[-8,4],[3,5],[-16,-12]])zn(Si(Ym(3,1.1),dr("#b7a386","dot","#8a7a5a"),{x:t,z:e}))}{let s=Array.from($m).length,t=Math.min(15,Math.max(8,2+s*1.15)),e=3.6,n=mr.signInk;zn(Si(wT(t,e),fi(mr.sign,i=>{i.layer(r=>{r.beginPath(),r.roundRect(-t/2+.45,.4,t-.9,e-.9,.35),r.fill()},Lo(mr.sign,.12),{depth:.6}),i.text($m,0,e/2-.15,{size:Math.min(2.1,(t-1.6)/Math.max(1,s)*1.15),font:X_,color:n,weight:700,maxWidth:t-1.4,layer:!0})}),{x:0,z:3,yaw:0,scale:1.35,solid:0}))}window.__card={theme:pr,msg:$m,to:Zm,pieces:Y_.length};ei.start();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
