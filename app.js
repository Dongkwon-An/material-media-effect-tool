var rp=Object.defineProperty;var ap=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var op=(n,e)=>{for(var t in e)rp(n,t,{get:e[t],enumerable:!0})};var Vd={};op(Vd,{ArrayBufferTarget:()=>Pd,FileSystemWritableFileStreamTarget:()=>Ld,Muxer:()=>Cx,StreamTarget:()=>Fc});var Uc,P,He,It,Av,Ze,je,Zn,Lt,st,Cv,wd,me,Rv,ds,Nc,Yn,Ec,Un,fo,Oc,$n,Td,Ad,Cd,Dr,er,Tt,ht,Pv,wc,Lv,ao,Iv,Dv,Uv,Nv,Ov,Fv,Bv,zv,kv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,jv,Qv,ex,tx,nx,ix,sx,rx,ax,ox,Ed,lx,Rd,cx,hx,ux,dx,fx,px,mx,gx,yx,_x,vx,xo,Pd,Fc,Ld,os,Ks,Bc,oo,us,Fr,Ir,lo,Tc,xx,co,ls,Id,Sx,Mx,po,Nn,dn,mo,Ac,zc,Dd,kc,Ud,Ur,go,Nd,bx,Cc,Ex,wx,Tx,Ax,Ee,Pe,yo,un,zt,Pt,js,Qs,Hc,cs,hs,Nr,Rc,Od,Pc,Fd,Vc,Bd,Lc,zd,Gc,kd,ho,Ic,qn,di,Wc,Hd,Or,_o,vo,Xc,tr,Br,uo,Dc,Cx,Gd=ap(()=>{Uc=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},P=(n,e,t)=>(Uc(n,e,"read from private field"),t?t.call(n):e.get(n)),He=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},It=(n,e,t,i)=>(Uc(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),Av=(n,e,t,i)=>({set _(s){It(n,e,s,t)},get _(){return P(n,e,i)}}),Ze=(n,e,t)=>(Uc(n,e,"access private method"),t),je=new Uint8Array(8),Zn=new DataView(je.buffer),Lt=n=>[(n%256+256)%256],st=n=>(Zn.setUint16(0,n,!1),[je[0],je[1]]),Cv=n=>(Zn.setInt16(0,n,!1),[je[0],je[1]]),wd=n=>(Zn.setUint32(0,n,!1),[je[1],je[2],je[3]]),me=n=>(Zn.setUint32(0,n,!1),[je[0],je[1],je[2],je[3]]),Rv=n=>(Zn.setInt32(0,n,!1),[je[0],je[1],je[2],je[3]]),ds=n=>(Zn.setUint32(0,Math.floor(n/2**32),!1),Zn.setUint32(4,n,!1),[je[0],je[1],je[2],je[3],je[4],je[5],je[6],je[7]]),Nc=n=>(Zn.setInt16(0,2**8*n,!1),[je[0],je[1]]),Yn=n=>(Zn.setInt32(0,2**16*n,!1),[je[0],je[1],je[2],je[3]]),Ec=n=>(Zn.setInt32(0,2**30*n,!1),[je[0],je[1],je[2],je[3]]),Un=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},fo=n=>n&&n[n.length-1],Oc=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},$n=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Td=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},Ad=Td(0),Cd=n=>[Yn(n[0]),Yn(n[1]),Ec(n[2]),Yn(n[3]),Yn(n[4]),Ec(n[5]),Yn(n[6]),Yn(n[7]),Ec(n[8])],Dr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Dr):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Dr(t)])),er=n=>n>=0&&n<2**32,Tt=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),ht=(n,e,t,i,s)=>Tt(n,[Lt(e),wd(t),i??[]],s),Pv=n=>{let e=512;return n.fragmented?Tt("ftyp",[Un("iso5"),me(e),Un("iso5"),Un("iso6"),Un("mp41")]):Tt("ftyp",[Un("isom"),me(e),Un("isom"),n.holdsAvc?Un("avc1"):[],Un("mp41")])},wc=n=>({type:"mdat",largeSize:n}),Lv=n=>({type:"free",size:n}),ao=(n,e,t=!1)=>Tt("moov",null,[Iv(e,n),...n.map(i=>Dv(i,e)),t?ax(n):null]),Iv=(n,e)=>{let t=$n(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=Oc(o.samples);return a.presentationTimestamp+a.duration})),Cc),i=Math.max(...e.map(o=>o.id))+1,s=!er(n)||!er(t),r=s?ds:me;return ht("mvhd",+s,0,[r(n),r(n),me(Cc),r(t),Yn(1),Nc(1),Array(10).fill(0),Cd(Ad),Array(24).fill(0),me(i)])},Dv=(n,e)=>Tt("trak",null,[Uv(n,e),Nv(n,e)]),Uv=(n,e)=>{let t=Oc(n.samples),i=$n(t?t.presentationTimestamp+t.duration:0,Cc),s=!er(e)||!er(i),r=s?ds:me,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?Td(n.info.rotation):n.info.rotation:o=Ad,ht("tkhd",+s,3,[r(e),r(e),me(n.id),me(0),r(i),Array(8).fill(0),st(0),st(0),Nc(n.info.type==="audio"?1:0),st(0),Cd(o),Yn(n.info.type==="video"?n.info.width:0),Yn(n.info.type==="video"?n.info.height:0)])},Nv=(n,e)=>Tt("mdia",null,[Ov(n,e),Fv(n.info.type==="video"?"vide":"soun"),Bv(n)]),Ov=(n,e)=>{let t=Oc(n.samples),i=$n(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!er(e)||!er(i),r=s?ds:me;return ht("mdhd",+s,0,[r(e),r(e),me(n.timescale),r(i),st(21956),st(0)])},Fv=n=>ht("hdlr",0,0,[Un("mhlr"),Un(n),me(0),me(0),me(0),Un("mp4-muxer-hdlr",!0)]),Bv=n=>Tt("minf",null,[n.info.type==="video"?zv():kv(),Hv(),Wv(n)]),zv=()=>ht("vmhd",0,1,[st(0),st(0),st(0),st(0)]),kv=()=>ht("smhd",0,0,[st(0),st(0)]),Hv=()=>Tt("dinf",null,[Vv()]),Vv=()=>ht("dref",0,0,[me(1)],[Gv()]),Gv=()=>ht("url ",0,1),Wv=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Tt("stbl",null,[Xv(n),ex(n),tx(n),nx(n),ix(n),sx(n),e?rx(n):null])},Xv=n=>ht("stsd",0,0,[me(1)],[n.info.type==="video"?qv(gx[n.info.codec],n):Kv(_x[n.info.codec],n)]),qv=(n,e)=>Tt(n,[Array(6).fill(0),st(1),st(0),st(0),Array(12).fill(0),st(e.info.width),st(e.info.height),me(4718592),me(4718592),me(0),st(1),Array(32).fill(0),st(24),Cv(65535)],[yx[e.info.codec](e)]),Yv=n=>n.info.decoderConfig&&Tt("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),$v=n=>n.info.decoderConfig&&Tt("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),Zv=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),a=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return ht("vpcC",1,0,[Lt(i),Lt(s),Lt(a),Lt(2),Lt(2),Lt(2),st(0)])},Jv=()=>{let t=(1<<7)+1;return Tt("av1C",[t,0,0,0])},Kv=(n,e)=>Tt(n,[Array(6).fill(0),st(1),st(0),st(0),me(0),st(e.info.numberOfChannels),st(16),st(0),st(0),Yn(e.info.sampleRate)],[vx[e.info.codec](e)]),jv=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return ht("esds",0,0,[me(58753152),Lt(32+e.byteLength),st(1),Lt(0),me(75530368),Lt(18+e.byteLength),Lt(64),Lt(21),wd(0),me(130071),me(130071),me(92307584),Lt(e.byteLength),...e,me(109084800),Lt(1),Lt(2)])},Qv=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return Tt("dOps",[Lt(0),Lt(n.info.numberOfChannels),st(e),me(n.info.sampleRate),Nc(t),Lt(0)])},ex=n=>ht("stts",0,0,[me(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[me(e.sampleCount),me(e.sampleDelta)])]),tx=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return ht("stss",0,0,[me(e.length),e.map(([t])=>me(t+1))])},nx=n=>ht("stsc",0,0,[me(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[me(e.firstChunk),me(e.samplesPerChunk),me(1)])]),ix=n=>ht("stsz",0,0,[me(0),me(n.samples.length),n.samples.map(e=>me(e.size))]),sx=n=>n.finalizedChunks.length>0&&fo(n.finalizedChunks).offset>=2**32?ht("co64",0,0,[me(n.finalizedChunks.length),n.finalizedChunks.map(e=>ds(e.offset))]):ht("stco",0,0,[me(n.finalizedChunks.length),n.finalizedChunks.map(e=>me(e.offset))]),rx=n=>ht("ctts",0,0,[me(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[me(e.sampleCount),me(e.sampleCompositionTimeOffset)])]),ax=n=>Tt("mvex",null,n.map(ox)),ox=n=>ht("trex",0,0,[me(n.id),me(1),me(0),me(0),me(0)]),Ed=(n,e)=>Tt("moof",null,[lx(n),...e.map(cx)]),lx=n=>ht("mfhd",0,0,[me(n)]),Rd=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},cx=n=>Tt("traf",null,[hx(n),ux(n),dx(n)]),hx=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Rd(t)};return ht("tfhd",0,e,[me(n.id),me(i.duration),me(i.size),me(i.flags)])},ux=n=>ht("tfdt",1,0,[ds($n(n.currentChunk.startTimestamp,n.timescale))]),dx=n=>{let e=n.currentChunk.samples.map(y=>y.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(y=>y.size),i=n.currentChunk.samples.map(Rd),s=n.currentChunk.samples.map(y=>$n(y.presentationTimestamp-y.decodeTimestamp,n.timescale)),r=new Set(e),o=new Set(t),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],h=r.size>1,u=o.size>1,d=!c&&a.size>1,g=l.size>1||[...l].some(y=>y!==0),m=0;return m|=1,m|=4*+c,m|=256*+h,m|=512*+u,m|=1024*+d,m|=2048*+g,ht("trun",1,m,[me(n.currentChunk.samples.length),me(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?me(i[0]):[],n.currentChunk.samples.map((y,p)=>[h?me(e[p]):[],u?me(t[p]):[],d?me(i[p]):[],g?Rv(s[p]):[]])])},fx=n=>Tt("mfra",null,[...n.map(px),mx()]),px=(n,e)=>ht("tfra",1,0,[me(n.id),me(63),me(n.finalizedChunks.length),n.finalizedChunks.map(i=>[ds($n(i.startTimestamp,n.timescale)),ds(i.moofOffset),me(e+1),me(1),me(1)])]),mx=()=>ht("mfro",0,0,[me(0)]),gx={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},yx={avc:Yv,hevc:$v,vp9:Zv,av1:Jv},_x={aac:"mp4a",opus:"Opus"},vx={aac:jv,opus:Qv},xo=class{},Pd=class extends xo{constructor(){super(...arguments),this.buffer=null}},Fc=class extends xo{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},Ld=class extends xo{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Bc=class{constructor(){this.pos=0,He(this,os,new Uint8Array(8)),He(this,Ks,new DataView(P(this,os).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){P(this,Ks).setUint32(0,n,!1),this.write(P(this,os).subarray(0,4))}writeU64(n){P(this,Ks).setUint32(0,Math.floor(n/2**32),!1),P(this,Ks).setUint32(4,n,!1),this.write(P(this,os).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)P(this,Ks).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(P(this,os));n.length%8!==0&&this.write(P(this,os).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};os=new WeakMap;Ks=new WeakMap;xx=class extends Bc{constructor(n){super(),He(this,lo),He(this,oo,void 0),He(this,us,new ArrayBuffer(2**16)),He(this,Fr,new Uint8Array(P(this,us))),He(this,Ir,0),It(this,oo,n)}write(n){Ze(this,lo,Tc).call(this,this.pos+n.byteLength),P(this,Fr).set(n,this.pos),this.pos+=n.byteLength,It(this,Ir,Math.max(P(this,Ir),this.pos))}finalize(){Ze(this,lo,Tc).call(this,this.pos),P(this,oo).buffer=P(this,us).slice(0,Math.max(P(this,Ir),this.pos))}};oo=new WeakMap;us=new WeakMap;Fr=new WeakMap;Ir=new WeakMap;lo=new WeakSet;Tc=function(n){let e=P(this,us).byteLength;for(;e<n;)e*=2;if(e===P(this,us).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(P(this,Fr),0),It(this,us,t),It(this,Fr,i)};Id=class extends Bc{constructor(n){super(),He(this,co,void 0),He(this,ls,[]),It(this,co,n)}write(n){P(this,ls).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(P(this,ls).length===0)return;let n=[],e=[...P(this,ls)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of P(this,ls))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);P(this,co).options.onData?.(t.data,t.start)}P(this,ls).length=0}finalize(){}};co=new WeakMap;ls=new WeakMap;Sx=2**24,Mx=2,Nd=class extends Bc{constructor(n){if(super(),He(this,mo),He(this,zc),He(this,kc),He(this,Ur),He(this,po,void 0),He(this,Nn,void 0),He(this,dn,[]),It(this,po,n),It(this,Nn,n.options?.chunkSize??Sx),!Number.isInteger(P(this,Nn))||P(this,Nn)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(n){Ze(this,mo,Ac).call(this,n,this.pos),Ze(this,Ur,go).call(this),this.pos+=n.byteLength}finalize(){Ze(this,Ur,go).call(this,!0)}};po=new WeakMap;Nn=new WeakMap;dn=new WeakMap;mo=new WeakSet;Ac=function(n,e){let t=P(this,dn).findIndex(a=>a.start<=e&&e<a.start+P(this,Nn));t===-1&&(t=Ze(this,kc,Ud).call(this,e));let i=P(this,dn)[t],s=e-i.start,r=n.subarray(0,Math.min(P(this,Nn)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(Ze(this,zc,Dd).call(this,i,o),i.written[0].start===0&&i.written[0].end===P(this,Nn)&&(i.shouldFlush=!0),P(this,dn).length>Mx){for(let a=0;a<P(this,dn).length-1;a++)P(this,dn)[a].shouldFlush=!0;Ze(this,Ur,go).call(this)}r.byteLength<n.byteLength&&Ze(this,mo,Ac).call(this,n.subarray(r.byteLength),e+r.byteLength)};zc=new WeakSet;Dd=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};kc=new WeakSet;Ud=function(n){let t={start:Math.floor(n/P(this,Nn))*P(this,Nn),data:new Uint8Array(P(this,Nn)),written:[],shouldFlush:!1};return P(this,dn).push(t),P(this,dn).sort((i,s)=>i.start-s.start),P(this,dn).indexOf(t)};Ur=new WeakSet;go=function(n=!1){for(let e=0;e<P(this,dn).length;e++){let t=P(this,dn)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)P(this,po).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);P(this,dn).splice(e--,1)}}};bx=class extends Nd{constructor(n){super(new Fc({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunkSize:n.options?.chunkSize}))}},Cc=1e3,Ex=["avc","hevc","vp9","av1"],wx=["aac","opus"],Tx=2082844800,Ax=["strict","offset","cross-track-offset"],Cx=class{constructor(n){if(He(this,Rc),He(this,Pc),He(this,Vc),He(this,Lc),He(this,Gc),He(this,ho),He(this,qn),He(this,Wc),He(this,Or),He(this,vo),He(this,tr),He(this,uo),He(this,Ee,void 0),He(this,Pe,void 0),He(this,yo,void 0),He(this,un,void 0),He(this,zt,null),He(this,Pt,null),He(this,js,Math.floor(Date.now()/1e3)+Tx),He(this,Qs,[]),He(this,Hc,1),He(this,cs,[]),He(this,hs,[]),He(this,Nr,!1),Ze(this,Rc,Od).call(this,n),n.video=Dr(n.video),n.audio=Dr(n.audio),n.fastStart=Dr(n.fastStart),this.target=n.target,It(this,Ee,{firstTimestampBehavior:"strict",...n}),n.target instanceof Pd)It(this,Pe,new xx(n.target));else if(n.target instanceof Fc)It(this,Pe,n.target.options?.chunked?new Nd(n.target):new Id(n.target));else if(n.target instanceof Ld)It(this,Pe,new bx(n.target));else throw new Error(`Invalid target: ${n.target}`);Ze(this,Lc,zd).call(this),Ze(this,Pc,Fd).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Ze(this,uo,Dc).call(this),!P(this,Ee).video)throw new Error("No video track declared.");if(typeof P(this,Ee).fastStart=="object"&&P(this,zt).samples.length===P(this,Ee).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${P(this,Ee).fastStart.expectedVideoChunks}).`);let o=Ze(this,ho,Ic).call(this,P(this,zt),n,e,t,i,s,r);if(P(this,Ee).fastStart==="fragmented"&&P(this,Pt)){for(;P(this,hs).length>0&&P(this,hs)[0].decodeTimestamp<=o.decodeTimestamp;){let a=P(this,hs).shift();Ze(this,qn,di).call(this,P(this,Pt),a)}o.decodeTimestamp<=P(this,Pt).lastDecodeTimestamp?Ze(this,qn,di).call(this,P(this,zt),o):P(this,cs).push(o)}else Ze(this,qn,di).call(this,P(this,zt),o)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Ze(this,uo,Dc).call(this),!P(this,Ee).audio)throw new Error("No audio track declared.");if(typeof P(this,Ee).fastStart=="object"&&P(this,Pt).samples.length===P(this,Ee).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${P(this,Ee).fastStart.expectedAudioChunks}).`);let r=Ze(this,ho,Ic).call(this,P(this,Pt),n,e,t,i,s);if(P(this,Ee).fastStart==="fragmented"&&P(this,zt)){for(;P(this,cs).length>0&&P(this,cs)[0].decodeTimestamp<=r.decodeTimestamp;){let o=P(this,cs).shift();Ze(this,qn,di).call(this,P(this,zt),o)}r.decodeTimestamp<=P(this,zt).lastDecodeTimestamp?Ze(this,qn,di).call(this,P(this,Pt),r):P(this,hs).push(r)}else Ze(this,qn,di).call(this,P(this,Pt),r)}finalize(){if(P(this,Nr))throw new Error("Cannot finalize a muxer more than once.");if(P(this,Ee).fastStart==="fragmented"){for(let e of P(this,cs))Ze(this,qn,di).call(this,P(this,zt),e);for(let e of P(this,hs))Ze(this,qn,di).call(this,P(this,Pt),e);Ze(this,vo,Xc).call(this,!1)}else P(this,zt)&&Ze(this,Or,_o).call(this,P(this,zt)),P(this,Pt)&&Ze(this,Or,_o).call(this,P(this,Pt));let n=[P(this,zt),P(this,Pt)].filter(Boolean);if(P(this,Ee).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=ao(n,P(this,js)),r=P(this,Pe).measureBox(s);e=P(this,Pe).measureBox(P(this,un));let o=P(this,Pe).pos+r+e;for(let a of P(this,Qs)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(P(this,un).largeSize=!0)}let t=ao(n,P(this,js));P(this,Pe).writeBox(t),P(this,un).size=e,P(this,Pe).writeBox(P(this,un));for(let i of P(this,Qs))for(let s of i.samples)P(this,Pe).write(s.data),s.data=null}else if(P(this,Ee).fastStart==="fragmented"){let e=P(this,Pe).pos,t=fx(n);P(this,Pe).writeBox(t);let i=P(this,Pe).pos-e;P(this,Pe).seek(P(this,Pe).pos-4),P(this,Pe).writeU32(i)}else{let e=P(this,Pe).offsets.get(P(this,un)),t=P(this,Pe).pos-e;P(this,un).size=t,P(this,un).largeSize=t>=2**32,P(this,Pe).patchBox(P(this,un));let i=ao(n,P(this,js));if(typeof P(this,Ee).fastStart=="object"){P(this,Pe).seek(P(this,yo)),P(this,Pe).writeBox(i);let s=e-P(this,Pe).pos;P(this,Pe).writeBox(Lv(s))}else P(this,Pe).writeBox(i)}Ze(this,tr,Br).call(this),P(this,Pe).finalize(),It(this,Nr,!0)}};Ee=new WeakMap;Pe=new WeakMap;yo=new WeakMap;un=new WeakMap;zt=new WeakMap;Pt=new WeakMap;js=new WeakMap;Qs=new WeakMap;Hc=new WeakMap;cs=new WeakMap;hs=new WeakMap;Nr=new WeakMap;Rc=new WeakSet;Od=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof xo))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Ex.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!wx.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!Ax.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};Pc=new WeakSet;Fd=function(){if(P(this,Pe).writeBox(Pv({holdsAvc:P(this,Ee).video?.codec==="avc",fragmented:P(this,Ee).fastStart==="fragmented"})),It(this,yo,P(this,Pe).pos),P(this,Ee).fastStart==="in-memory")It(this,un,wc(!1));else if(P(this,Ee).fastStart!=="fragmented"){if(typeof P(this,Ee).fastStart=="object"){let n=Ze(this,Vc,Bd).call(this);P(this,Pe).seek(P(this,Pe).pos+n)}It(this,un,wc(!0)),P(this,Pe).writeBox(P(this,un))}Ze(this,tr,Br).call(this)};Vc=new WeakSet;Bd=function(){if(typeof P(this,Ee).fastStart!="object")return;let n=0,e=[P(this,Ee).fastStart.expectedVideoChunks,P(this,Ee).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Lc=new WeakSet;zd=function(){if(P(this,Ee).video&&It(this,zt,{id:1,info:{type:"video",codec:P(this,Ee).video.codec,width:P(this,Ee).video.width,height:P(this,Ee).video.height,rotation:P(this,Ee).video.rotation??0,decoderConfig:null},timescale:P(this,Ee).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),P(this,Ee).audio&&(It(this,Pt,{id:P(this,Ee).video?2:1,info:{type:"audio",codec:P(this,Ee).audio.codec,numberOfChannels:P(this,Ee).audio.numberOfChannels,sampleRate:P(this,Ee).audio.sampleRate,decoderConfig:null},timescale:P(this,Ee).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),P(this,Ee).audio.codec==="aac")){let n=Ze(this,Gc,kd).call(this,2,P(this,Ee).audio.sampleRate,P(this,Ee).audio.numberOfChannels);P(this,Pt).info.decoderConfig={codec:P(this,Ee).audio.codec,description:n,numberOfChannels:P(this,Ee).audio.numberOfChannels,sampleRate:P(this,Ee).audio.sampleRate}}};Gc=new WeakSet;kd=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};ho=new WeakSet;Ic=function(n,e,t,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,h=Ze(this,Wc,Hd).call(this,a,l,n);return a=h.presentationTimestamp,l=h.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:$n(c,n.timescale)}};qn=new WeakSet;di=function(n,e){P(this,Ee).fastStart!=="fragmented"&&n.samples.push(e);let t=$n(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=$n(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,P(this,Ee).fastStart!=="fragmented"){let o=fo(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=fo(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===t?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,P(this,Ee).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:$n(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(P(this,Ee).fastStart==="fragmented"){let r=P(this,zt)??P(this,Pt);n===r&&e.type==="key"&&s>=1&&(i=!0,Ze(this,vo,Xc).call(this))}else i=s>=.5}i&&(n.currentChunk&&Ze(this,Or,_o).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};Wc=new WeakSet;Hd=function(n,e,t){let i=P(this,Ee).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(P(this,Ee).firstTimestampBehavior==="offset"||P(this,Ee).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let o;P(this,Ee).firstTimestampBehavior==="offset"?o=t.firstDecodeTimestamp:o=Math.min(P(this,zt)?.firstDecodeTimestamp??1/0,P(this,Pt)?.firstDecodeTimestamp??1/0),e-=o,n-=o}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Or=new WeakSet;_o=function(n){if(P(this,Ee).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),P(this,Qs).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||fo(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),P(this,Ee).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=P(this,Pe).pos;for(let e of n.currentChunk.samples)P(this,Pe).write(e.data),e.data=null;Ze(this,tr,Br).call(this)}};vo=new WeakSet;Xc=function(n=!0){if(P(this,Ee).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[P(this,zt),P(this,Pt)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let t=Av(this,Hc)._++;if(t===1){let a=ao(e,P(this,js),!0);P(this,Pe).writeBox(a)}let i=P(this,Pe).pos,s=Ed(t,e);P(this,Pe).writeBox(s);{let a=wc(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=P(this,Pe).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=P(this,Pe).measureBox(a)+l),a.size=c,P(this,Pe).writeBox(a)}for(let a of e){a.currentChunk.offset=P(this,Pe).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)P(this,Pe).write(l.data),l.data=null}let r=P(this,Pe).pos;P(this,Pe).seek(P(this,Pe).offsets.get(s));let o=Ed(t,e);P(this,Pe).writeBox(o),P(this,Pe).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),P(this,Qs).push(a.currentChunk),a.currentChunk=null;n&&Ze(this,tr,Br).call(this)};tr=new WeakSet;Br=function(){P(this,Pe)instanceof Id&&P(this,Pe).flush()};uo=new WeakSet;Dc=function(){if(P(this,Nr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")}});var lp=0,Sh=1,cp=2;var Xu=1,hp=2,ri=3,Ci=0,Qt=1,oi=2;var wi=0,Os=1,Mh=2,bh=3,Eh=4,up=5,Zi=100,dp=101,fp=102,wh=103,Th=104,pp=200,mp=201,gp=202,yp=203,Ll=204,Il=205,_p=206,vp=207,xp=208,Sp=209,Mp=210,bp=211,Ep=212,wp=213,Tp=214,Ap=0,Cp=1,Rp=2,wa=3,Pp=4,Lp=5,Ip=6,Dp=7,qu=0,Up=1,Np=2,Ti=0,Op=1,Fp=2,Bp=3,zp=4,kp=5,Hp=6;var Yu=300,ks=301,Hs=302,Dl=303,Ul=304,Za=306,Nl=1e3,An=1001,Ol=1002,$t=1003,Ah=1004;var tl=1005;var yn=1006,Vp=1007;var br=1008;var Ai=1009,Gp=1010,Wp=1011,mc=1012,$u=1013,Mi=1014,bi=1015,Er=1016,Zu=1017,Ju=1018,ji=1020,Xp=1021,Cn=1023,qp=1024,Yp=1025,Qi=1026,Vs=1027,$p=1028,Ku=1029,Zp=1030,ju=1031,Qu=1033,nl=33776,il=33777,sl=33778,rl=33779,Ch=35840,Rh=35841,Ph=35842,Lh=35843,ed=36196,Ih=37492,Dh=37496,Uh=37808,Nh=37809,Oh=37810,Fh=37811,Bh=37812,zh=37813,kh=37814,Hh=37815,Vh=37816,Gh=37817,Wh=37818,Xh=37819,qh=37820,Yh=37821,al=36492,$h=36494,Zh=36495,Jp=36283,Jh=36284,Kh=36285,jh=36286;var Ta=2300,Aa=2301,ol=2302,Qh=2400,eu=2401,tu=2402;var td=3e3,es=3001,Kp=3200,jp=3201,Qp=0,em=1,_n="",Ut="srgb",hi="srgb-linear",gc="display-p3",Ja="display-p3-linear",Ca="linear",ct="srgb",Ra="rec709",Pa="p3";var ai=7680,nd=7681;var id=517;var nu=519,tm=512,nm=513,im=514,sd=515,sm=516,rm=517,am=518,om=519,Fl=35044;var iu="300 es",Bl=1035,li=2e3,La=2001,Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],su=1234567,Fs=Math.PI/180,wr=180/Math.PI;function ci(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function yc(n,e){return(n%e+e)%e}function lm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cm(n,e,t){return n!==e?(t-n)/(e-n):0}function xr(n,e,t){return(1-t)*n+t*e}function hm(n,e,t,i){return xr(n,e,1-Math.exp(-t*i))}function um(n,e=1){return e-Math.abs(yc(n,e*2)-e)}function dm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mm(n,e){return n+Math.random()*(e-n)}function gm(n){return n*(.5-Math.random())}function ym(n){n!==void 0&&(su=n);let e=su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _m(n){return n*Fs}function vm(n){return n*wr}function zl(n){return(n&n-1)===0&&n!==0}function xm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ia(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),g=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*g,a*c);break;case"YXY":n.set(l*g,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*g,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Je={DEG2RAD:Fs,RAD2DEG:wr,generateUUID:ci,clamp:Gt,euclideanModulo:yc,mapLinear:lm,inverseLerp:cm,lerp:xr,damp:hm,pingpong:um,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:ym,degToRad:_m,radToDeg:vm,isPowerOfTwo:zl,ceilPowerOfTwo:xm,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:Sm,normalize:nt,denormalize:Hn},Ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],g=i[5],m=i[8],y=s[0],p=s[3],f=s[6],x=s[1],_=s[4],T=s[7],C=s[2],R=s[5],A=s[8];return r[0]=o*y+a*x+l*C,r[3]=o*p+a*_+l*R,r[6]=o*f+a*T+l*A,r[1]=c*y+h*x+u*C,r[4]=c*p+h*_+u*R,r[7]=c*f+h*T+u*A,r[2]=d*y+g*x+m*C,r[5]=d*p+g*_+m*R,r[8]=d*f+g*T+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,g=c*r-o*l,m=t*u+i*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=g*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Ye;function rd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mm(){let n=Da("canvas");return n.style.display="block",n}var ru={};function Sr(n){n in ru||(ru[n]=!0,console.warn(n))}var au=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ou=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[hi]:{transfer:Ca,primaries:Ra,toReference:n=>n,fromReference:n=>n},[Ut]:{transfer:ct,primaries:Ra,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ja]:{transfer:Ca,primaries:Pa,toReference:n=>n.applyMatrix3(ou),fromReference:n=>n.applyMatrix3(au)},[gc]:{transfer:ct,primaries:Pa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ou),fromReference:n=>n.applyMatrix3(au).convertLinearToSRGB()}},bm=new Set([hi,Ja]),it={enabled:!0,_workingColorSpace:hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!bm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=jr[e].toReference,s=jr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return jr[n].primaries},getTransfer:function(n){return n===_n?Ca:jr[n].transfer}};function Bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vs,Ua=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vs===void 0&&(vs=Da("canvas")),vs.width=e.width,vs.height=e.height;let i=vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bs(t[i]/255)*255):t[i]=Bs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Em=0,Na=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ci(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ua.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wm=0,Rn=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=An,s=An,r=yn,o=br,a=Cn,l=Ai,c=n.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ci(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===es?Ut:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nl:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nl:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ut?es:td}set encoding(e){Sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===es?Ut:_n}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Yu;Rn.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],g=l[5],m=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,T=(g+1)/2,C=(f+1)/2,R=(h+d)/4,A=(u+y)/4,O=(m+p)/4;return _>T&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=R/i,r=A/i):T>C?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=R/s,r=O/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=O/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+g+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ri{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===es?Ut:_n),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Na(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oa=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hl=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var et=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],g=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=g,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==d||c!==g||h!==m){let p=1-a,f=l*d+c*g+h*m+u*y,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let C=Math.sqrt(_),R=Math.atan2(C,f*x);p=Math.sin(p*R)/C,a=Math.sin(a*R)/C}let T=a*x;if(l=l*p+d*T,c=c*p+g*T,h=h*p+m*T,u=u*p+y*T,p===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],g=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*g-c*d,e[t+1]=l*m+h*d+c*u-a*g,e[t+2]=c*m+h*g+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),g=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*g*m,this._y=c*g*u-d*h*m,this._z=c*h*m+d*g*u,this._w=c*h*u-d*g*m;break;case"YXZ":this._x=d*h*u+c*g*m,this._y=c*g*u-d*h*m,this._z=c*h*m-d*g*u,this._w=c*h*u+d*g*m;break;case"ZXY":this._x=d*h*u-c*g*m,this._y=c*g*u+d*h*m,this._z=c*h*m+d*g*u,this._w=c*h*u-d*g*m;break;case"ZYX":this._x=d*h*u-c*g*m,this._y=c*g*u+d*h*m,this._z=c*h*m-d*g*u,this._w=c*h*u+d*g*m;break;case"YZX":this._x=d*h*u+c*g*m,this._y=c*g*u+d*h*m,this._z=c*h*m-d*g*u,this._w=c*h*u-d*g*m;break;case"XZY":this._x=d*h*u-c*g*m,this._y=c*g*u-d*h*m,this._z=c*h*m+d*g*u,this._w=c*h*u+d*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>u){let g=2*Math.sqrt(1+i-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-i-u);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-t;return this._w=g*o+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new w,lu=new et,Jt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),ea.subVectors(this.max,gr),xs.subVectors(e.a,gr),Ss.subVectors(e.b,gr),Ms.subVectors(e.c,gr),yi.subVectors(Ss,xs),_i.subVectors(Ms,Ss),Wi.subVectors(xs,Ms);let t=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Wi.z,Wi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Wi.z,0,-Wi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Wi.y,Wi.x,0];return!dl(t,xs,Ss,Ms,ea)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,xs,Ss,Ms,ea))?!1:(ta.crossVectors(yi,_i),t=[ta.x,ta.y,ta.z],dl(t,xs,Ss,Ms,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new w,new w,new w,new w,new w,new w,new w,new w],bn=new w,Qr=new Jt,xs=new w,Ss=new w,Ms=new w,yi=new w,_i=new w,Wi=new w,gr=new w,ea=new w,ta=new w,Xi=new w;function dl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xi.fromArray(n,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=i.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tm=new Jt,yr=new w,fl=new w,hn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(fl)),this.expandByPoint(yr.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new w,pl=new w,na=new w,vi=new w,ml=new w,ia=new w,gl=new w,Fa=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pl.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(pl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(na),a=vi.dot(this.direction),l=-vi.dot(na),c=vi.lengthSq(),h=Math.abs(1-o*o),u,d,g,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,g=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pl).addScaledVector(na,d),g}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){ml.subVectors(t,e),ia.subVectors(i,e),gl.crossVectors(ml,ia);let o=this.direction.dot(gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let l=a*this.direction.dot(ia.crossVectors(vi,ia));if(l<0)return null;let c=a*this.direction.dot(ml.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(gl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,g,m,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,g,m,y,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,g,m,y,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=g,f[7]=m,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,g=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=g+m*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=m+g*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,g=l*u,m=c*h,y=c*u;t[0]=d+y*a,t[4]=m*a-g,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=g*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,g=l*u,m=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+g*a,t[1]=g+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,g=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-g,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=g*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,g=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+g,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=g*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,g=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=g*u-m,t[2]=m*u-g,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Cm)}lookAt(e,t,i){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),xi.crossVectors(i,ln),xi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),xi.crossVectors(i,ln)),xi.normalize(),sa.crossVectors(ln,xi),s[0]=xi.x,s[4]=sa.x,s[8]=ln.x,s[1]=xi.y,s[5]=sa.y,s[9]=ln.y,s[2]=xi.z,s[6]=sa.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],g=i[13],m=i[2],y=i[6],p=i[10],f=i[14],x=i[3],_=i[7],T=i[11],C=i[15],R=s[0],A=s[4],O=s[8],v=s[12],M=s[1],N=s[5],G=s[9],q=s[13],I=s[2],U=s[6],Y=s[10],J=s[14],Z=s[3],$=s[7],K=s[11],j=s[15];return r[0]=o*R+a*M+l*I+c*Z,r[4]=o*A+a*N+l*U+c*$,r[8]=o*O+a*G+l*Y+c*K,r[12]=o*v+a*q+l*J+c*j,r[1]=h*R+u*M+d*I+g*Z,r[5]=h*A+u*N+d*U+g*$,r[9]=h*O+u*G+d*Y+g*K,r[13]=h*v+u*q+d*J+g*j,r[2]=m*R+y*M+p*I+f*Z,r[6]=m*A+y*N+p*U+f*$,r[10]=m*O+y*G+p*Y+f*K,r[14]=m*v+y*q+p*J+f*j,r[3]=x*R+_*M+T*I+C*Z,r[7]=x*A+_*N+T*U+C*$,r[11]=x*O+_*G+T*Y+C*K,r[15]=x*v+_*q+T*J+C*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],g=e[14],m=e[3],y=e[7],p=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*g-i*l*g)+y*(+t*l*g-t*c*d+r*o*d-s*o*g+s*c*h-r*l*h)+p*(+t*c*u-t*a*g-r*o*u+i*o*g+r*a*h-i*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],g=e[11],m=e[12],y=e[13],p=e[14],f=e[15],x=u*p*c-y*d*c+y*l*g-a*p*g-u*l*f+a*d*f,_=m*d*c-h*p*c-m*l*g+o*p*g+h*l*f-o*d*f,T=h*y*c-m*u*c+m*a*g-o*y*g-h*a*f+o*u*f,C=m*u*l-h*y*l-m*a*d+o*y*d+h*a*p-o*u*p,R=t*x+i*_+s*T+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=x*A,e[1]=(y*d*r-u*p*r-y*s*g+i*p*g+u*s*f-i*d*f)*A,e[2]=(a*p*r-y*l*r+y*s*c-i*p*c-a*s*f+i*l*f)*A,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*g-i*l*g)*A,e[4]=_*A,e[5]=(h*p*r-m*d*r+m*s*g-t*p*g-h*s*f+t*d*f)*A,e[6]=(m*l*r-o*p*r-m*s*c+t*p*c+o*s*f-t*l*f)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*g+t*l*g)*A,e[8]=T*A,e[9]=(m*u*r-h*y*r-m*i*g+t*y*g+h*i*f-t*u*f)*A,e[10]=(o*y*r-m*a*r+m*i*c-t*y*c-o*i*f+t*a*f)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*g-t*a*g)*A,e[12]=C*A,e[13]=(h*y*s-m*u*s+m*i*d-t*y*d-h*i*p+t*u*p)*A,e[14]=(m*a*s-o*y*s-m*i*l+t*y*l+o*i*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,g=r*h,m=r*u,y=o*h,p=o*u,f=a*u,x=l*c,_=l*h,T=l*u,C=i.x,R=i.y,A=i.z;return s[0]=(1-(y+f))*C,s[1]=(g+T)*C,s[2]=(m-_)*C,s[3]=0,s[4]=(g-T)*R,s[5]=(1-(d+f))*R,s[6]=(p+x)*R,s[7]=0,s[8]=(m+_)*A,s[9]=(p-x)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);let c=1/r,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=li){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),g,m;if(a===li)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===La)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=li){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,g=(i+s)*h,m,y;if(a===li)m=(o+r)*u,y=-2*u;else if(a===La)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bs=new w,En=new St,Am=new w(0,0,0),Cm=new w(1,1,1),xi=new w,sa=new w,ln=new w,cu=new St,hu=new et,Pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hu.setFromEuler(this),this.setFromQuaternion(hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,uu=new w,Es=new et,ni=new St,ra=new w,_r=new w,Pm=new w,Lm=new et,du=new w(1,0,0),fu=new w(0,1,0),pu=new w(0,0,1),Im={type:"added"},Dm={type:"removed"},Pn=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new w,t=new Pi,i=new et,s=new w(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(fu,e)}rotateZ(e){return this.rotateOnAxis(pu,e)}translateOnAxis(e,t){return uu.copy(e).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(fu,e)}translateZ(e){return this.translateOnAxis(pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ra.copy(e):ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(_r,ra,this.up):ni.lookAt(ra,_r,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ni),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Im)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),g=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new w(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new w,ii=new w,yl=new w,si=new w,ws=new w,Ts=new w,mu=new w,_l=new w,vl=new w,xl=new w,aa=!1,Ki=class n{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wn.subVectors(s,t),ii.subVectors(i,t),yl.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(ii),l=wn.dot(yl),c=ii.dot(ii),h=ii.dot(yl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-g-m,m,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getUV(e,t,i,s,r,o,a,l){return aa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),aa=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static isFrontFacing(e,t,i,s){return wn.subVectors(i,t),ii.subVectors(e,t),wn.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),wn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return aa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),aa=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Ts.subVectors(r,i),_l.subVectors(e,i);let l=ws.dot(_l),c=Ts.dot(_l);if(l<=0&&c<=0)return t.copy(i);vl.subVectors(e,s);let h=ws.dot(vl),u=Ts.dot(vl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ws,o);xl.subVectors(e,r);let g=ws.dot(xl),m=Ts.dot(xl);if(m>=0&&g<=m)return t.copy(r);let y=g*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ts,a);let p=h*m-g*u;if(p<=0&&u-h>=0&&g-m>=0)return mu.subVectors(r,s),a=(u-h)/(u-h+(g-m)),t.copy(s).addScaledVector(mu,a);let f=1/(p+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=yc(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=ad[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=cl(e.r),this.g=cl(e.g),this.b=cl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return it.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Gt(Vt.r*255,0,255))*65536+Math.round(Gt(Vt.g*255,0,255))*256+Math.round(Gt(Vt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Vt.copy(this),t);let i=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ut){it.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,s=Vt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(oa);let i=xr(Si.h,oa.h,t),s=xr(Si.s,oa.s,t),r=xr(Si.l,oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Re;Re.NAMES=ad;var Um=0,Gs=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Os,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Il,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ba=class extends Gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new w,la=new Ke,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),s=nt(s,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}};var za=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ka=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Nm=0,gn=new St,Ml=new Pn,As=new w,cn=new Jt,vr=new Jt,Rt=new w,Ln=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?ka:za)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Nt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(cn.min,vr.min),cn.expandByPoint(Rt),Rt.addVectors(cn.max,vr.max),cn.expandByPoint(Rt)):(cn.expandByPoint(vr.min),cn.expandByPoint(vr.max))}cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rt.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),Rt.add(As)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<a;M++)c[M]=new w,h[M]=new w;let u=new w,d=new w,g=new w,m=new Ke,y=new Ke,p=new Ke,f=new w,x=new w;function _(M,N,G){u.fromArray(s,M*3),d.fromArray(s,N*3),g.fromArray(s,G*3),m.fromArray(o,M*2),y.fromArray(o,N*2),p.fromArray(o,G*2),d.sub(u),g.sub(u),y.sub(m),p.sub(m);let q=1/(y.x*p.y-p.x*y.y);isFinite(q)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(g,-y.y).multiplyScalar(q),x.copy(g).multiplyScalar(y.x).addScaledVector(d,-p.x).multiplyScalar(q),c[M].add(f),c[N].add(f),c[G].add(f),h[M].add(x),h[N].add(x),h[G].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let M=0,N=T.length;M<N;++M){let G=T[M],q=G.start,I=G.count;for(let U=q,Y=q+I;U<Y;U+=3)_(i[U+0],i[U+1],i[U+2])}let C=new w,R=new w,A=new w,O=new w;function v(M){A.fromArray(r,M*3),O.copy(A);let N=c[M];C.copy(N),C.sub(A.multiplyScalar(A.dot(N))).normalize(),R.crossVectors(O,N);let q=R.dot(h[M])<0?-1:1;l[M*4]=C.x,l[M*4+1]=C.y,l[M*4+2]=C.z,l[M*4+3]=q}for(let M=0,N=T.length;M<N;++M){let G=T[M],q=G.start,I=G.count;for(let U=q,Y=q+I;U<Y;U+=3)v(i[U+0]),v(i[U+1]),v(i[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,g=e.count;d<g;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),g=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*h;for(let f=0;f<h;f++)d[m++]=c[g++]}return new en(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=e(d,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new St,qi=new Fa,ca=new hn,yu=new w,Cs=new w,Rs=new w,Ps=new w,bl=new w,ha=new w,ua=new Ke,da=new Ke,fa=new Ke,_u=new w,vu=new w,xu=new w,pa=new w,ma=new w,vn=class extends Pn{constructor(e=new Ln,t=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bl.fromBufferAttribute(u,e),o?ha.addScaledVector(bl,h):ha.addScaledVector(bl.sub(t),h))}t.add(ha)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(ca.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ca,yu)===null||qi.origin.distanceToSquared(yu)>(e.far-e.near)**2))&&(gu.copy(r).invert(),qi.copy(e.ray).applyMatrix4(gu),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],f=o[p.materialIndex],x=Math.max(p.start,g.start),_=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let T=x,C=_;T<C;T+=3){let R=a.getX(T),A=a.getX(T+1),O=a.getX(T+2);s=ga(this,f,e,i,c,h,u,R,A,O),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let p=m,f=y;p<f;p+=3){let x=a.getX(p),_=a.getX(p+1),T=a.getX(p+2);s=ga(this,o,e,i,c,h,u,x,_,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],f=o[p.materialIndex],x=Math.max(p.start,g.start),_=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let T=x,C=_;T<C;T+=3){let R=T,A=T+1,O=T+2;s=ga(this,f,e,i,c,h,u,R,A,O),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let p=m,f=y;p<f;p+=3){let x=p,_=p+1,T=p+2;s=ga(this,o,e,i,c,h,u,x,_,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Om(n,e,t,i,s,r,o,a){let l;if(e.side===Qt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ci,a),l===null)return null;ma.copy(a),ma.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:n}}function ga(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Cs),n.getVertexPosition(l,Rs),n.getVertexPosition(c,Ps);let h=Om(n,e,t,i,Cs,Rs,Ps,pa);if(h){s&&(ua.fromBufferAttribute(s,a),da.fromBufferAttribute(s,l),fa.fromBufferAttribute(s,c),h.uv=Ki.getInterpolation(pa,Cs,Rs,Ps,ua,da,fa,new Ke)),r&&(ua.fromBufferAttribute(r,a),da.fromBufferAttribute(r,l),fa.fromBufferAttribute(r,c),h.uv1=Ki.getInterpolation(pa,Cs,Rs,Ps,ua,da,fa,new Ke),h.uv2=h.uv1),o&&(_u.fromBufferAttribute(o,a),vu.fromBufferAttribute(o,l),xu.fromBufferAttribute(o,c),h.normal=Ki.getInterpolation(pa,Cs,Rs,Ps,_u,vu,xu,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new w,materialIndex:0};Ki.getNormal(Cs,Rs,Ps,u.normal),h.face=u}return h}var ts=class n extends Ln{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,g=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function m(y,p,f,x,_,T,C,R,A,O,v){let M=T/A,N=C/O,G=T/2,q=C/2,I=R/2,U=A+1,Y=O+1,J=0,Z=0,$=new w;for(let K=0;K<Y;K++){let j=K*N-q;for(let ce=0;ce<U;ce++){let z=ce*M-G;$[y]=z*x,$[p]=j*_,$[f]=I,c.push($.x,$.y,$.z),$[y]=0,$[p]=0,$[f]=R>0?1:-1,h.push($.x,$.y,$.z),u.push(ce/A),u.push(1-K/O),J+=1}}for(let K=0;K<O;K++)for(let j=0;j<A;j++){let ce=d+j+U*K,z=d+j+U*(K+1),k=d+(j+1)+U*(K+1),te=d+(j+1)+U*K;l.push(ce,z,te),l.push(z,k,te),Z+=6}a.addGroup(g,Z,v),g+=Z,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Yt(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Fm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function od(n){return n.getRenderTarget()===null?n.outputColorSpace:it.workingColorSpace}var ss={clone:Ws,merge:Yt},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=Fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ha=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zt=class extends Ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,Is=1,Vl=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ls,Is,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ls,Is,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Ls,Is,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Ls,Is,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Ls,Is,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ls,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Va=class extends Rn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gl=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===es?Ut:_n),this.texture=new Va(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:wi});r.uniforms.tEquirect.value=t;let o=new vn(s,r),a=t.minFilter;return t.minFilter===br&&(t.minFilter=yn),new Vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},El=new w,km=new w,Hm=new Ye,Tn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=El.subVectors(i,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(El),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hm.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new hn,ya=new w,Xs=class{constructor(e=new Tn,t=new Tn,i=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],g=s[8],m=s[9],y=s[10],p=s[11],f=s[12],x=s[13],_=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,p-g,T-f).normalize(),i[1].setComponents(l+r,d+c,p+g,T+f).normalize(),i[2].setComponents(l+o,d+h,p+m,T+x).normalize(),i[3].setComponents(l-o,d-h,p-m,T-x).normalize(),i[4].setComponents(l-a,d-u,p-y,T-_).normalize(),t===li)i[5].setComponents(l+a,d+u,p+y,T+_).normalize();else if(t===La)i[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ld(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vm(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,g=u.byteLength,m=n.createBuffer();n.bindBuffer(h,m),n.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=n.SHORT;else if(u instanceof Uint32Array)y=n.UNSIGNED_INT;else if(u instanceof Int32Array)y=n.INT;else if(u instanceof Int8Array)y=n.BYTE;else if(u instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,h,u){let d=h.array,g=h._updateRange,m=h.updateRanges;if(n.bindBuffer(u,c),g.count===-1&&m.length===0&&n.bufferSubData(u,0,d),m.length!==0){for(let y=0,p=m.length;y<p;y++){let f=m[y];t?n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}g.count!==-1&&(t?n.bufferSubData(u,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):n.bufferSubData(u,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Wl=class n extends Ln{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,g=[],m=[],y=[],p=[];for(let f=0;f<h;f++){let x=f*d-o;for(let _=0;_<c;_++){let T=_*u-r;m.push(T,-x,0),y.push(0,0,1),p.push(_/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let _=x+c*f,T=x+c*(f+1),C=x+1+c*(f+1),R=x+1+c*f;g.push(_,T,R),g.push(T,C,R)}this.setIndex(g),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(y,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,dg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,fg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Og=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,s0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,A0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,J0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ty=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ay=`#define MATCAP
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
}`,oy=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ly=`#define NORMAL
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
}`,cy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hy=`#define PHONG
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
}`,uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,py=`#define TOON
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
}`,my=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gy=`uniform float size;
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
}`,yy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Sy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ke={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:$m,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:Km,batching_vertex:jm,begin_vertex:Qm,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:ag,clipping_planes_vertex:og,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:hg,color_vertex:ug,common:dg,cube_uv_reflection_fragment:fg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:yg,emissivemap_pars_fragment:_g,colorspace_fragment:vg,colorspace_pars_fragment:xg,envmap_fragment:Sg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:bg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Og,envmap_vertex:wg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:Cg,fog_pars_fragment:Rg,gradientmap_pars_fragment:Pg,lightmap_fragment:Lg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Ng,lights_toon_fragment:Fg,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Gg,lights_fragment_maps:Wg,lights_fragment_end:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Zg,map_fragment:Jg,map_pars_fragment:Kg,map_particle_fragment:jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:e0,metalnessmap_pars_fragment:t0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:y0,premultiplied_alpha_fragment:_0,project_vertex:v0,dithering_fragment:x0,dithering_pars_fragment:S0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:w0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:C0,skinning_pars_vertex:R0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:I0,specularmap_pars_fragment:D0,tonemapping_fragment:U0,tonemapping_pars_fragment:N0,transmission_fragment:O0,transmission_pars_fragment:F0,uv_pars_fragment:B0,uv_pars_vertex:z0,uv_vertex:k0,worldpos_vertex:H0,background_vert:V0,background_frag:G0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:q0,cube_frag:Y0,depth_vert:$0,depth_frag:Z0,distanceRGBA_vert:J0,distanceRGBA_frag:K0,equirect_vert:j0,equirect_frag:Q0,linedashed_vert:ey,linedashed_frag:ty,meshbasic_vert:ny,meshbasic_frag:iy,meshlambert_vert:sy,meshlambert_frag:ry,meshmatcap_vert:ay,meshmatcap_frag:oy,meshnormal_vert:ly,meshnormal_frag:cy,meshphong_vert:hy,meshphong_frag:uy,meshphysical_vert:dy,meshphysical_frag:fy,meshtoon_vert:py,meshtoon_frag:my,points_vert:gy,points_frag:yy,shadow_vert:_y,shadow_frag:vy,sprite_vert:xy,sprite_frag:Sy},ae={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},xt={basic:{uniforms:Yt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Yt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Re(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Yt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Yt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Yt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Re(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Yt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Yt([ae.points,ae.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Yt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Yt([ae.common,ae.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Yt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Yt([ae.sprite,ae.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Yt([ae.common,ae.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Yt([ae.lights,ae.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};xt.physical={uniforms:Yt([xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var _a={r:0,b:0,g:0};function My(n,e,t,i,s,r,o){let a=new Re(0),l=r===!0?0:1,c,h,u=null,d=0,g=null;function m(p,f){let x=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?t:e).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Za)?(h===void 0&&(h=new vn(new ts(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ws(xt.backgroundCube.uniforms),vertexShader:xt.backgroundCube.vertexShader,fragmentShader:xt.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=it.getTransfer(_.colorSpace)!==ct,(u!==_||d!==_.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,g=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new vn(new Wl(2,2),new tn({name:"BackgroundMaterial",uniforms:Ws(xt.background.uniforms),vertexShader:xt.background.vertexShader,fragmentShader:xt.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=it.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,g=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,f){p.getRGB(_a,od(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),l=f,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(a,l)},render:m}}function by(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(I,U,Y,J,Z){let $=!1;if(o){let K=y(J,Y,U);c!==K&&(c=K,g(c.object)),$=f(I,J,Y,Z),$&&x(I,J,Y,Z)}else{let K=U.wireframe===!0;(c.geometry!==J.id||c.program!==Y.id||c.wireframe!==K)&&(c.geometry=J.id,c.program=Y.id,c.wireframe=K,$=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,O(I,U,Y,J),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function m(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function y(I,U,Y){let J=Y.wireframe===!0,Z=a[I.id];Z===void 0&&(Z={},a[I.id]=Z);let $=Z[U.id];$===void 0&&($={},Z[U.id]=$);let K=$[J];return K===void 0&&(K=p(d()),$[J]=K),K}function p(I){let U=[],Y=[],J=[];for(let Z=0;Z<s;Z++)U[Z]=0,Y[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:J,object:I,attributes:{},index:null}}function f(I,U,Y,J){let Z=c.attributes,$=U.attributes,K=0,j=Y.getAttributes();for(let ce in j)if(j[ce].location>=0){let k=Z[ce],te=$[ce];if(te===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),k===void 0||k.attribute!==te||te&&k.data!==te.data)return!0;K++}return c.attributesNum!==K||c.index!==J}function x(I,U,Y,J){let Z={},$=U.attributes,K=0,j=Y.getAttributes();for(let ce in j)if(j[ce].location>=0){let k=$[ce];k===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(k=I.instanceColor));let te={};te.attribute=k,k&&k.data&&(te.data=k.data),Z[ce]=te,K++}c.attributes=Z,c.attributesNum=K,c.index=J}function _(){let I=c.newAttributes;for(let U=0,Y=I.length;U<Y;U++)I[U]=0}function T(I){C(I,0)}function C(I,U){let Y=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;Y[I]=1,J[I]===0&&(n.enableVertexAttribArray(I),J[I]=1),Z[I]!==U&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,U),Z[I]=U)}function R(){let I=c.newAttributes,U=c.enabledAttributes;for(let Y=0,J=U.length;Y<J;Y++)U[Y]!==I[Y]&&(n.disableVertexAttribArray(Y),U[Y]=0)}function A(I,U,Y,J,Z,$,K){K===!0?n.vertexAttribIPointer(I,U,Y,Z,$):n.vertexAttribPointer(I,U,Y,J,Z,$)}function O(I,U,Y,J){if(i.isWebGL2===!1&&(I.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let Z=J.attributes,$=Y.getAttributes(),K=U.defaultAttributeValues;for(let j in $){let ce=$[j];if(ce.location>=0){let z=Z[j];if(z===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){let k=z.normalized,te=z.itemSize,ie=t.get(z);if(ie===void 0)continue;let oe=ie.buffer,ge=ie.type,ye=ie.bytesPerElement,xe=i.isWebGL2===!0&&(ge===n.INT||ge===n.UNSIGNED_INT||z.gpuType===$u);if(z.isInterleavedBufferAttribute){let Ne=z.data,F=Ne.stride,Dt=z.offset;if(Ne.isInstancedInterleavedBuffer){for(let Te=0;Te<ce.locationSize;Te++)C(ce.location+Te,Ne.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let Te=0;Te<ce.locationSize;Te++)T(ce.location+Te);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Te=0;Te<ce.locationSize;Te++)A(ce.location+Te,te/ce.locationSize,ge,k,F*ye,(Dt+te/ce.locationSize*Te)*ye,xe)}else{if(z.isInstancedBufferAttribute){for(let Ne=0;Ne<ce.locationSize;Ne++)C(ce.location+Ne,z.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Ne=0;Ne<ce.locationSize;Ne++)T(ce.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Ne=0;Ne<ce.locationSize;Ne++)A(ce.location+Ne,te/ce.locationSize,ge,k,te*ye,te/ce.locationSize*Ne*ye,xe)}}else if(K!==void 0){let k=K[j];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(ce.location,k);break;case 3:n.vertexAttrib3fv(ce.location,k);break;case 4:n.vertexAttrib4fv(ce.location,k);break;default:n.vertexAttrib1fv(ce.location,k)}}}}R()}function v(){G();for(let I in a){let U=a[I];for(let Y in U){let J=U[Y];for(let Z in J)m(J[Z].object),delete J[Z];delete U[Y]}delete a[I]}}function M(I){if(a[I.id]===void 0)return;let U=a[I.id];for(let Y in U){let J=U[Y];for(let Z in J)m(J[Z].object),delete J[Z];delete U[Y]}delete a[I.id]}function N(I){for(let U in a){let Y=a[U];if(Y[I.id]===void 0)continue;let J=Y[I.id];for(let Z in J)m(J[Z].object),delete J[Z];delete Y[I.id]}}function G(){q(),h=!0,c!==l&&(c=l,g(c.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:G,resetDefaultState:q,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:T,disableUnusedAttributes:R}}function Ey(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let g,m;if(s)g=n,m="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d;m++)this.render(h[m],u[m]);else{g.multiDrawArraysWEBGL(r,h,0,u,0,d);let m=0;for(let y=0;y<d;y++)m+=u[y];t.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function wy(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,T=o||e.has("OES_texture_float"),C=_&&T,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:C,maxSamples:R}}function Ty(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Tn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,g){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,_=x*4,T=f.clippingState||null;l.value=T,T=h(m,d,_,g);for(let C=0;C!==_;++C)T[C]=t[C];f.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,g,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let f=g+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,T=g;_!==y;++_,T+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Ay(n){let e=new WeakMap;function t(o,a){return a===Dl?o.mapping=ks:a===Ul&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dl||a===Ul)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gl(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xl=class extends Ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=4,Su=[.125,.215,.35,.446,.526,.582],Ji=20,wl=new Xl,Mu=new Re,Tl=null,Al=0,Cl=0,$i=(1+Math.sqrt(5))/2,Ds=1/$i,bu=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,$i,Ds),new w(0,$i,-Ds),new w(Ds,0,$i),new w(-Ds,0,$i),new w($i,Ds,0),new w(-$i,Ds,0)],Ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,Al,Cl),e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Er,format:Cn,colorSpace:hi,depthBuffer:!1},s=Eu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cy(r)),this._blurMaterial=Ry(r,e,t)}return s}_compileMaterial(e){let t=new vn(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,i,s){let a=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mu),h.toneMapping=Ti,h.autoClear=!1;let g=new Ba({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new vn(new ts,g),y=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,y=!0):(g.color.copy(Mu),y=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):x===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let _=this._cubeSize;va(s,x*_,f>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ks||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new vn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;va(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,wl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bu[(s-1)%bu.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new vn(this._lodPlanes[s],c),d=c.uniforms,g=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ji-1),y=r/m,p=isFinite(r)?1+Math.floor(h*y):Ji;p>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ji}`);let f=[],x=0;for(let A=0;A<Ji;++A){let O=A/y,v=Math.exp(-O*O/2);f.push(v),A===0?x+=v:A<p&&(x+=2*v)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let T=this._sizeLods[s],C=3*T*(s>_-Us?s-_+Us:0),R=4*(this._cubeSize-T);va(t,C,R,3*T,2*T),l.setRenderTarget(t),l.render(u,wl)}};function Cy(n){let e=[],t=[],i=[],s=n,r=n-Us+1+Su.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Us?l=Su[o-n+Us-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,m=6,y=3,p=2,f=1,x=new Float32Array(y*m*g),_=new Float32Array(p*m*g),T=new Float32Array(f*m*g);for(let R=0;R<g;R++){let A=R%3*2/3-1,O=R>2?0:-1,v=[A,O,0,A+2/3,O,0,A+2/3,O+1,0,A,O,0,A+2/3,O+1,0,A,O+1,0];x.set(v,y*m*R),_.set(d,p*m*R);let M=[R,R,R,R,R,R];T.set(M,f*m*R)}let C=new Ln;C.setAttribute("position",new en(x,y)),C.setAttribute("uv",new en(_,p)),C.setAttribute("faceIndex",new en(T,f)),e.push(C),s>Us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Eu(n,e,t){let i=new ui(n,e,t);return i.texture.mapping=Za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ry(n,e,t){let i=new Float32Array(Ji),s=new w(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function wu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Tu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function _c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Py(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Dl||l===Ul,h=l===ks||l===Hs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Ga(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Ga(n));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ly(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Iy(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let y=d.morphAttributes[m];for(let p=0,f=y.length;p<f;p++)e.remove(y[p])}d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(e.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let g=u.morphAttributes;for(let m in g){let y=g[m];for(let p=0,f=y.length;p<f;p++)e.update(y[p],n.ARRAY_BUFFER)}}function c(u){let d=[],g=u.index,m=u.attributes.position,y=0;if(g!==null){let x=g.array;y=g.version;for(let _=0,T=x.length;_<T;_+=3){let C=x[_+0],R=x[_+1],A=x[_+2];d.push(C,R,R,A,A,C)}}else if(m!==void 0){let x=m.array;y=m.version;for(let _=0,T=x.length/3-1;_<T;_+=3){let C=_+0,R=_+1,A=_+2;d.push(C,R,R,A,A,C)}}else return;let p=new(rd(d)?ka:za)(d,1);p.version=y;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let g=u.index;g!==null&&d.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Dy(n,e,t,i){let s=i.isWebGL2,r;function o(g){r=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function h(g,m){n.drawElements(r,m,a,g*l),t.update(m,r,1)}function u(g,m,y){if(y===0)return;let p,f;if(s)p=n,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,m,a,g*l,y),t.update(m,r,y)}function d(g,m,y){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<y;f++)this.render(g[f]/l,m[f]);else{p.multiDrawElementsWEBGL(r,m,0,a,g,0,y);let f=0;for(let x=0;x<y;x++)f+=m[x];t.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Uy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ny(n,e){return n[0]-e[0]}function Oy(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Fy(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new gt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=g!==void 0?g.length:0,y=r.get(h);if(y===void 0||y.count!==m){let I=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",I)};y!==void 0&&y.texture.dispose();let x=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],O=0;x===!0&&(O=1),_===!0&&(O=2),T===!0&&(O=3);let v=h.attributes.position.count*O,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let N=new Float32Array(v*M*4*m),G=new Oa(N,v,M,m);G.type=bi,G.needsUpdate=!0;let q=O*4;for(let U=0;U<m;U++){let Y=C[U],J=R[U],Z=A[U],$=v*M*4*U;for(let K=0;K<Y.count;K++){let j=K*q;x===!0&&(o.fromBufferAttribute(Y,K),N[$+j+0]=o.x,N[$+j+1]=o.y,N[$+j+2]=o.z,N[$+j+3]=0),_===!0&&(o.fromBufferAttribute(J,K),N[$+j+4]=o.x,N[$+j+5]=o.y,N[$+j+6]=o.z,N[$+j+7]=0),T===!0&&(o.fromBufferAttribute(Z,K),N[$+j+8]=o.x,N[$+j+9]=o.y,N[$+j+10]=o.z,N[$+j+11]=Z.itemSize===4?o.w:1)}}y={count:m,texture:G,size:new Ke(v,M)},r.set(h,y),h.addEventListener("dispose",I)}let p=0;for(let x=0;x<d.length;x++)p+=d[x];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let g=d===void 0?0:d.length,m=i[h.id];if(m===void 0||m.length!==g){m=[];for(let _=0;_<g;_++)m[_]=[_,0];i[h.id]=m}for(let _=0;_<g;_++){let T=m[_];T[0]=_,T[1]=d[_]}m.sort(Oy);for(let _=0;_<8;_++)_<g&&m[_][1]?(a[_][0]=m[_][0],a[_][1]=m[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Ny);let y=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let T=a[_],C=T[0],R=T[1];C!==Number.MAX_SAFE_INTEGER&&R?(y&&h.getAttribute("morphTarget"+_)!==y[C]&&h.setAttribute("morphTarget"+_,y[C]),p&&h.getAttribute("morphNormal"+_)!==p[C]&&h.setAttribute("morphNormal"+_,p[C]),s[_]=R,f+=R):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let x=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",x),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function By(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Wa=class extends Rn{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Qi,h!==Qi&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Qi&&(i=Mi),i===void 0&&h===Vs&&(i=ji),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cd=new Rn,hd=new Wa(1,1);hd.compareFunction=sd;var ud=new Oa,dd=new Hl,fd=new Va,Au=[],Cu=[],Ru=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ka(n,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function Gy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Lu.set(i),n.uniformMatrix2fv(this.addr,!1,Lu),wt(t,i)}}function Wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Pu.set(i),n.uniformMatrix3fv(this.addr,!1,Pu),wt(t,i)}}function Xy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),wt(t,i)}}function qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function e_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?hd:cd;t.setTexture2D(e||r,s)}function t_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||dd,s)}function n_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fd,s)}function i_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ud,s)}function s_(n){switch(n){case 5126:return zy;case 35664:return ky;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return $y;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return Ky;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(n,e){n.uniform1fv(this.addr,e)}function a_(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function o_(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function l_(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function c_(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function h_(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u_(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function d_(n,e){n.uniform1iv(this.addr,e)}function f_(n,e){n.uniform2iv(this.addr,e)}function p_(n,e){n.uniform3iv(this.addr,e)}function m_(n,e){n.uniform4iv(this.addr,e)}function g_(n,e){n.uniform1uiv(this.addr,e)}function y_(n,e){n.uniform2uiv(this.addr,e)}function __(n,e){n.uniform3uiv(this.addr,e)}function v_(n,e){n.uniform4uiv(this.addr,e)}function x_(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cd,r[o])}function S_(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function M_(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fd,r[o])}function b_(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ud,r[o])}function E_(n){switch(n){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return y_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},Yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E_(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Iu(n,e){n.seq.push(e),n.map[e.id]=e}function w_(n,e,t){let i=n.name,s=i.length;for(Rl.lastIndex=0;;){let r=Rl.exec(i),o=Rl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Iu(t,c===void 0?new ql(a,n,e):new Yl(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new $l(a),Iu(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);w_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Du(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var T_=37297,A_=0;function C_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function R_(n){let e=it.getPrimaries(it.workingColorSpace),t=it.getPrimaries(n),i;switch(e===t?i="":e===Pa&&t===Ra?i="LinearDisplayP3ToLinearSRGB":e===Ra&&t===Pa&&(i="LinearSRGBToLinearDisplayP3"),n){case hi:case Ja:return[i,"LinearTransferOETF"];case Ut:case gc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Uu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+C_(n.getShaderSource(e),o)}else return s}function P_(n,e){let t=R_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function L_(n,e){let t;switch(e){case Op:t="Linear";break;case Fp:t="Reinhard";break;case Bp:t="OptimizedCineon";break;case zp:t="ACESFilmic";break;case Hp:t="AgX";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function I_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ns).join(`
`)}function D_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ns).join(`
`)}function U_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function N_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ns(n){return n!==""}function Nu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(O_,B_)}var F_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function B_(n,e){let t=ke[e];if(t===void 0){let i=F_.get(e);if(i!==void 0)t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(n){return n.replace(z_,k_)}function k_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function H_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===hp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function V_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ks:case Hs:e="ENVMAP_TYPE_CUBE";break;case Za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function W_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Up:e="ENVMAP_BLENDING_MIX";break;case Np:e="ENVMAP_BLENDING_ADD";break}return e}function X_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function q_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=H_(t),c=V_(t),h=G_(t),u=W_(t),d=X_(t),g=t.isWebGL2?"":I_(t),m=D_(t),y=U_(r),p=s.createProgram(),f,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ns).join(`
`),f.length>0&&(f+=`
`),x=[g,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ns).join(`
`),x.length>0&&(x+=`
`)):(f=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),x=[g,Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?ke.tonemapping_pars_fragment:"",t.toneMapping!==Ti?L_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,P_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),o=Zl(o),o=Nu(o,t),o=Ou(o,t),a=Zl(a),a=Nu(a,t),a=Ou(a,t),o=Fu(o),a=Fu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=_+f+o,C=_+x+a,R=Du(s,s.VERTEX_SHADER,T),A=Du(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function O(G){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(R).trim(),U=s.getShaderInfoLog(A).trim(),Y=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,A);else{let Z=Uu(s,R,"vertex"),$=Uu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+Z+`
`+$)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(I===""||U==="")&&(J=!1);J&&(G.diagnostics={runnable:Y,programLog:q,vertexShader:{log:I,prefix:f},fragmentShader:{log:U,prefix:x}})}s.deleteShader(R),s.deleteShader(A),v=new zs(s,p),M=N_(s,p)}let v;this.getUniforms=function(){return v===void 0&&O(this),v};let M;this.getAttributes=function(){return M===void 0&&O(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,T_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}var Y_=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kl(e),t.set(e,i)),i}},Kl=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};function $_(n,e,t,i,s,r,o){let a=new Tr,l=new Jl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return v===0?"uv":`uv${v}`}function p(v,M,N,G,q){let I=G.fog,U=q.geometry,Y=v.isMeshStandardMaterial?G.environment:null,J=(v.isMeshStandardMaterial?t:e).get(v.envMap||Y),Z=J&&J.mapping===Za?J.image.height:null,$=m[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=K!==void 0?K.length:0,ce=0;U.morphAttributes.position!==void 0&&(ce=1),U.morphAttributes.normal!==void 0&&(ce=2),U.morphAttributes.color!==void 0&&(ce=3);let z,k,te,ie;if($){let Wt=xt[$];z=Wt.vertexShader,k=Wt.fragmentShader}else z=v.vertexShader,k=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),ie=l.getFragmentShaderID(v);let oe=n.getRenderTarget(),ge=q.isInstancedMesh===!0,ye=q.isBatchedMesh===!0,xe=!!v.map,Ne=!!v.matcap,F=!!J,Dt=!!v.aoMap,Te=!!v.lightMap,Oe=!!v.bumpMap,Se=!!v.normalMap,dt=!!v.displacementMap,Ve=!!v.emissiveMap,E=!!v.metalnessMap,S=!!v.roughnessMap,H=v.anisotropy>0,se=v.clearcoat>0,ee=v.iridescence>0,re=v.sheen>0,Me=v.transmission>0,fe=H&&!!v.anisotropyMap,_e=se&&!!v.clearcoatMap,Le=se&&!!v.clearcoatNormalMap,Ge=se&&!!v.clearcoatRoughnessMap,Q=ee&&!!v.iridescenceMap,tt=ee&&!!v.iridescenceThicknessMap,$e=re&&!!v.sheenColorMap,Ue=re&&!!v.sheenRoughnessMap,we=!!v.specularMap,ve=!!v.specularColorMap,ze=!!v.specularIntensityMap,Qe=Me&&!!v.transmissionMap,pt=Me&&!!v.thicknessMap,Xe=!!v.gradientMap,le=!!v.alphaMap,L=v.alphaTest>0,he=!!v.alphaHash,ue=!!v.extensions,Ie=!!U.attributes.uv1,Ae=!!U.attributes.uv2,at=!!U.attributes.uv3,ot=Ti;return v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ot=n.toneMapping),{isWebGL2:h,shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:z,fragmentShader:k,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:ye,instancing:ge,instancingColor:ge&&q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:hi,map:xe,matcap:Ne,envMap:F,envMapMode:F&&J.mapping,envMapCubeUVHeight:Z,aoMap:Dt,lightMap:Te,bumpMap:Oe,normalMap:Se,displacementMap:d&&dt,emissiveMap:Ve,normalMapObjectSpace:Se&&v.normalMapType===em,normalMapTangentSpace:Se&&v.normalMapType===Qp,metalnessMap:E,roughnessMap:S,anisotropy:H,anisotropyMap:fe,clearcoat:se,clearcoatMap:_e,clearcoatNormalMap:Le,clearcoatRoughnessMap:Ge,iridescence:ee,iridescenceMap:Q,iridescenceThicknessMap:tt,sheen:re,sheenColorMap:$e,sheenRoughnessMap:Ue,specularMap:we,specularColorMap:ve,specularIntensityMap:ze,transmission:Me,transmissionMap:Qe,thicknessMap:pt,gradientMap:Xe,opaque:v.transparent===!1&&v.blending===Os,alphaMap:le,alphaTest:L,alphaHash:he,combine:v.combine,mapUv:xe&&y(v.map.channel),aoMapUv:Dt&&y(v.aoMap.channel),lightMapUv:Te&&y(v.lightMap.channel),bumpMapUv:Oe&&y(v.bumpMap.channel),normalMapUv:Se&&y(v.normalMap.channel),displacementMapUv:dt&&y(v.displacementMap.channel),emissiveMapUv:Ve&&y(v.emissiveMap.channel),metalnessMapUv:E&&y(v.metalnessMap.channel),roughnessMapUv:S&&y(v.roughnessMap.channel),anisotropyMapUv:fe&&y(v.anisotropyMap.channel),clearcoatMapUv:_e&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Le&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&y(v.sheenRoughnessMap.channel),specularMapUv:we&&y(v.specularMap.channel),specularColorMapUv:ve&&y(v.specularColorMap.channel),specularIntensityMapUv:ze&&y(v.specularIntensityMap.channel),transmissionMapUv:Qe&&y(v.transmissionMap.channel),thicknessMapUv:pt&&y(v.thicknessMap.channel),alphaMapUv:le&&y(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Se||H),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ie,vertexUv2s:Ae,vertexUv3s:at,pointsUvs:q.isPoints===!0&&!!U.attributes.uv&&(xe||le),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:q.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,useLegacyLights:n._useLegacyLights,decodeVideoTexture:xe&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===oi,flipSided:v.side===Qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ue&&v.extensions.derivatives===!0,extensionFragDepth:ue&&v.extensions.fragDepth===!0,extensionDrawBuffers:ue&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ue&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ue&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function f(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)M.push(N),M.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(x(M,v),_(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function x(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function T(v){let M=m[v.type],N;if(M){let G=xt[M];N=ss.clone(G.uniforms)}else N=v.uniforms;return N}function C(v,M){let N;for(let G=0,q=c.length;G<q;G++){let I=c[G];if(I.cacheKey===M){N=I,++N.usedTimes;break}}return N===void 0&&(N=new q_(n,M,v,r),c.push(N)),N}function R(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),v.destroy()}}function A(v){l.remove(v)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:T,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:O}}function Z_(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function J_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ku(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,g,m,y,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:g,groupOrder:m,renderOrder:u.renderOrder,z:y,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=g,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=y,f.group=p),e++,f}function a(u,d,g,m,y,p){let f=o(u,d,g,m,y,p);g.transmission>0?i.push(f):g.transparent===!0?s.push(f):t.push(f)}function l(u,d,g,m,y,p){let f=o(u,d,g,m,y,p);g.transmission>0?i.unshift(f):g.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||J_),i.length>1&&i.sort(d||zu),s.length>1&&s.sort(d||zu)}function h(){for(let u=e,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function K_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ku,n.set(i,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Re};break;case"SpotLight":t={position:new w,direction:new w,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new w,halfWidth:new w,halfHeight:new w};break}return n[e.id]=t,t}}}function Q_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ev=0;function tv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function nv(n,e){let t=new j_,i=Q_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new w);let r=new w,o=new St,a=new St;function l(h,u){let d=0,g=0,m=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let y=0,p=0,f=0,x=0,_=0,T=0,C=0,R=0,A=0,O=0,v=0;h.sort(tv);let M=u===!0?Math.PI:1;for(let G=0,q=h.length;G<q;G++){let I=h[G],U=I.color,Y=I.intensity,J=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=U.r*Y*M,g+=U.g*Y*M,m+=U.b*Y*M;else if(I.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(I.sh.coefficients[$],Y);v++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity*M),I.castShadow){let K=I.shadow,j=i.get(I);j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,s.directionalShadow[y]=j,s.directionalShadowMap[y]=Z,s.directionalShadowMatrix[y]=I.shadow.matrix,T++}s.directional[y]=$,y++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(U).multiplyScalar(Y*M),$.distance=J,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,s.spot[f]=$;let K=I.shadow;if(I.map&&(s.spotLightMap[A]=I.map,A++,K.updateMatrices(I),I.castShadow&&O++),s.spotLightMatrix[f]=K.matrix,I.castShadow){let j=i.get(I);j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,s.spotShadow[f]=j,s.spotShadowMap[f]=Z,R++}f++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(U).multiplyScalar(Y),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),s.rectArea[x]=$,x++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity*M),$.distance=I.distance,$.decay=I.decay,I.castShadow){let K=I.shadow,j=i.get(I);j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,s.pointShadow[p]=j,s.pointShadowMap[p]=Z,s.pointShadowMatrix[p]=I.shadow.matrix,C++}s.point[p]=$,p++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(Y*M),$.groundColor.copy(I.groundColor).multiplyScalar(Y*M),s.hemi[_]=$,_++}}x>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_FLOAT_1,s.rectAreaLTC2=ae.LTC_FLOAT_2):(s.rectAreaLTC1=ae.LTC_HALF_1,s.rectAreaLTC2=ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_FLOAT_1,s.rectAreaLTC2=ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_HALF_1,s.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=g,s.ambient[2]=m;let N=s.hash;(N.directionalLength!==y||N.pointLength!==p||N.spotLength!==f||N.rectAreaLength!==x||N.hemiLength!==_||N.numDirectionalShadows!==T||N.numPointShadows!==C||N.numSpotShadows!==R||N.numSpotMaps!==A||N.numLightProbes!==v)&&(s.directional.length=y,s.spot.length=f,s.rectArea.length=x,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=R+A-O,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=v,N.directionalLength=y,N.pointLength=p,N.spotLength=f,N.rectAreaLength=x,N.hemiLength=_,N.numDirectionalShadows=T,N.numPointShadows=C,N.numSpotShadows=R,N.numSpotMaps=A,N.numLightProbes=v,s.version=ev++)}function c(h,u){let d=0,g=0,m=0,y=0,p=0,f=u.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let T=h[x];if(T.isDirectionalLight){let C=s.directional[d];C.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),d++}else if(T.isSpotLight){let C=s.spot[m];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),m++}else if(T.isRectAreaLight){let C=s.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(f),a.identity(),o.copy(T.matrixWorld),o.premultiply(f),a.extractRotation(o),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let C=s.point[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:s}}function Hu(n,e){let t=new nv(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iv(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Hu(n,e),t.set(r,[l])):o>=a.length?(l=new Hu(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var jl=class extends Gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function av(n,e,t){let i=new Xs,s=new Ke,r=new Ke,o=new gt,a=new jl({depthPacking:jp}),l=new Ql,c={},h=t.maxTextureSize,u={[Ci]:Qt,[Qt]:Ci,[oi]:oi},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new Ln;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vn(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let f=this.type;this.render=function(R,A,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let v=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(wi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=f!==ri&&this.type===ri,I=f===ri&&this.type!==ri;for(let U=0,Y=R.length;U<Y;U++){let J=R[U],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let $=Z.getFrameExtents();if(s.multiply($),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,Z.mapSize.y=r.y)),Z.map===null||q===!0||I===!0){let j=this.type!==ri?{minFilter:$t,magFilter:$t}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ui(s.x,s.y,j),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let K=Z.getViewportCount();for(let j=0;j<K;j++){let ce=Z.getViewport(j);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),G.viewport(o),Z.updateMatrices(J,j),i=Z.getFrustum(),T(A,O,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===ri&&x(Z,O),Z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(v,M,N)};function x(R,A){let O=e.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ui(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,O,d,y,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,O,g,y,null)}function _(R,A,O,v){let M=null,N=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)M=N;else if(M=O.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=M.uuid,q=A.uuid,I=c[G];I===void 0&&(I={},c[G]=I);let U=I[q];U===void 0&&(U=M.clone(),I[q]=U,A.addEventListener("dispose",C)),M=U}if(M.visible=A.visible,M.wireframe=A.wireframe,v===ri?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=n.properties.get(M);G.light=O}return M}function T(R,A,O,v,M){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===ri)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let q=e.update(R),I=R.material;if(Array.isArray(I)){let U=q.groups;for(let Y=0,J=U.length;Y<J;Y++){let Z=U[Y],$=I[Z.materialIndex];if($&&$.visible){let K=_(R,$,v,M);R.onBeforeShadow(n,R,A,O,q,K,Z),n.renderBufferDirect(O,null,q,K,R,Z),R.onAfterShadow(n,R,A,O,q,K,Z)}}}else if(I.visible){let U=_(R,I,v,M);R.onBeforeShadow(n,R,A,O,q,U,null),n.renderBufferDirect(O,null,q,U,R,null),R.onAfterShadow(n,R,A,O,q,U,null)}}let G=R.children;for(let q=0,I=G.length;q<I;q++)T(G[q],A,O,v,M)}function C(R){R.target.removeEventListener("dispose",C);for(let O in c){let v=c[O],M=R.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}function ov(n,e,t){let i=t.isWebGL2;function s(){let L=!1,he=new gt,ue=null,Ie=new gt(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!L&&(n.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){L=Ae},setClear:function(Ae,at,ot,At,Wt){Wt===!0&&(Ae*=At,at*=At,ot*=At),he.set(Ae,at,ot,At),Ie.equals(he)===!1&&(n.clearColor(Ae,at,ot,At),Ie.copy(he))},reset:function(){L=!1,ue=null,Ie.set(-1,0,0,0)}}}function r(){let L=!1,he=null,ue=null,Ie=null;return{setTest:function(Ae){Ae?ye(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Ae){he!==Ae&&!L&&(n.depthMask(Ae),he=Ae)},setFunc:function(Ae){if(ue!==Ae){switch(Ae){case Ap:n.depthFunc(n.NEVER);break;case Cp:n.depthFunc(n.ALWAYS);break;case Rp:n.depthFunc(n.LESS);break;case wa:n.depthFunc(n.LEQUAL);break;case Pp:n.depthFunc(n.EQUAL);break;case Lp:n.depthFunc(n.GEQUAL);break;case Ip:n.depthFunc(n.GREATER);break;case Dp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){Ie!==Ae&&(n.clearDepth(Ae),Ie=Ae)},reset:function(){L=!1,he=null,ue=null,Ie=null}}}function o(){let L=!1,he=null,ue=null,Ie=null,Ae=null,at=null,ot=null,At=null,Wt=null;return{setTest:function(lt){L||(lt?ye(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(lt){he!==lt&&!L&&(n.stencilMask(lt),he=lt)},setFunc:function(lt,Xt,kn){(ue!==lt||Ie!==Xt||Ae!==kn)&&(n.stencilFunc(lt,Xt,kn),ue=lt,Ie=Xt,Ae=kn)},setOp:function(lt,Xt,kn){(at!==lt||ot!==Xt||At!==kn)&&(n.stencilOp(lt,Xt,kn),at=lt,ot=Xt,At=kn)},setLocked:function(lt){L=lt},setClear:function(lt){Wt!==lt&&(n.clearStencil(lt),Wt=lt)},reset:function(){L=!1,he=null,ue=null,Ie=null,Ae=null,at=null,ot=null,At=null,Wt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},g={},m=new WeakMap,y=[],p=null,f=!1,x=null,_=null,T=null,C=null,R=null,A=null,O=null,v=new Re(0,0,0),M=0,N=!1,G=null,q=null,I=null,U=null,Y=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,$=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=$>=2);let j=null,ce={},z=n.getParameter(n.SCISSOR_BOX),k=n.getParameter(n.VIEWPORT),te=new gt().fromArray(z),ie=new gt().fromArray(k);function oe(L,he,ue,Ie){let Ae=new Uint8Array(4),at=n.createTexture();n.bindTexture(L,at),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<ue;ot++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(he,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(he+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return at}let ge={};ge[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ge[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ye(n.DEPTH_TEST),l.setFunc(wa),Ve(!1),E(Sh),ye(n.CULL_FACE),Se(wi);function ye(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function xe(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function Ne(L,he){return g[L]!==he?(n.bindFramebuffer(L,he),g[L]=he,i&&(L===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=he),L===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=he)),!0):!1}function F(L,he){let ue=y,Ie=!1;if(L)if(ue=m.get(he),ue===void 0&&(ue=[],m.set(he,ue)),L.isWebGLMultipleRenderTargets){let Ae=L.texture;if(ue.length!==Ae.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let at=0,ot=Ae.length;at<ot;at++)ue[at]=n.COLOR_ATTACHMENT0+at;ue.length=Ae.length,Ie=!0}}else ue[0]!==n.COLOR_ATTACHMENT0&&(ue[0]=n.COLOR_ATTACHMENT0,Ie=!0);else ue[0]!==n.BACK&&(ue[0]=n.BACK,Ie=!0);Ie&&(t.isWebGL2?n.drawBuffers(ue):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ue))}function Dt(L){return p!==L?(n.useProgram(L),p=L,!0):!1}let Te={[Zi]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[fp]:n.FUNC_REVERSE_SUBTRACT};if(i)Te[wh]=n.MIN,Te[Th]=n.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(Te[wh]=L.MIN_EXT,Te[Th]=L.MAX_EXT)}let Oe={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[xp]:n.DST_COLOR,[_p]:n.DST_ALPHA,[yp]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[bp]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(L,he,ue,Ie,Ae,at,ot,At,Wt,lt){if(L===wi){f===!0&&(xe(n.BLEND),f=!1);return}if(f===!1&&(ye(n.BLEND),f=!0),L!==up){if(L!==x||lt!==N){if((_!==Zi||R!==Zi)&&(n.blendEquation(n.FUNC_ADD),_=Zi,R=Zi),lt)switch(L){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFunc(n.ONE,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,C=null,A=null,O=null,v.set(0,0,0),M=0,x=L,N=lt}return}Ae=Ae||he,at=at||ue,ot=ot||Ie,(he!==_||Ae!==R)&&(n.blendEquationSeparate(Te[he],Te[Ae]),_=he,R=Ae),(ue!==T||Ie!==C||at!==A||ot!==O)&&(n.blendFuncSeparate(Oe[ue],Oe[Ie],Oe[at],Oe[ot]),T=ue,C=Ie,A=at,O=ot),(At.equals(v)===!1||Wt!==M)&&(n.blendColor(At.r,At.g,At.b,Wt),v.copy(At),M=Wt),x=L,N=!1}function dt(L,he){L.side===oi?xe(n.CULL_FACE):ye(n.CULL_FACE);let ue=L.side===Qt;he&&(ue=!ue),Ve(ue),L.blending===Os&&L.transparent===!1?Se(wi):Se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);let Ie=L.stencilWrite;c.setTest(Ie),Ie&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),H(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(L){G!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),G=L)}function E(L){L!==lp?(ye(n.CULL_FACE),L!==q&&(L===Sh?n.cullFace(n.BACK):L===cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),q=L}function S(L){L!==I&&(Z&&n.lineWidth(L),I=L)}function H(L,he,ue){L?(ye(n.POLYGON_OFFSET_FILL),(U!==he||Y!==ue)&&(n.polygonOffset(he,ue),U=he,Y=ue)):xe(n.POLYGON_OFFSET_FILL)}function se(L){L?ye(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function ee(L){L===void 0&&(L=n.TEXTURE0+J-1),j!==L&&(n.activeTexture(L),j=L)}function re(L,he,ue){ue===void 0&&(j===null?ue=n.TEXTURE0+J-1:ue=j);let Ie=ce[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},ce[ue]=Ie),(Ie.type!==L||Ie.texture!==he)&&(j!==ue&&(n.activeTexture(ue),j=ue),n.bindTexture(L,he||ge[L]),Ie.type=L,Ie.texture=he)}function Me(){let L=ce[j];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function fe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ge(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(L){te.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function Qe(L){ie.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ie.copy(L))}function pt(L,he){let ue=u.get(he);ue===void 0&&(ue=new WeakMap,u.set(he,ue));let Ie=ue.get(L);Ie===void 0&&(Ie=n.getUniformBlockIndex(he,L.name),ue.set(L,Ie))}function Xe(L,he){let Ie=u.get(he).get(L);h.get(he)!==Ie&&(n.uniformBlockBinding(he,Ie,L.__bindingPointIndex),h.set(he,Ie))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},j=null,ce={},g={},m=new WeakMap,y=[],p=null,f=!1,x=null,_=null,T=null,C=null,R=null,A=null,O=null,v=new Re(0,0,0),M=0,N=!1,G=null,q=null,I=null,U=null,Y=null,te.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ye,disable:xe,bindFramebuffer:Ne,drawBuffers:F,useProgram:Dt,setBlending:Se,setMaterial:dt,setFlipSided:Ve,setCullFace:E,setLineWidth:S,setPolygonOffset:H,setScissorTest:se,activeTexture:ee,bindTexture:re,unbindTexture:Me,compressedTexImage2D:fe,compressedTexImage3D:_e,texImage2D:we,texImage3D:ve,updateUBOMapping:pt,uniformBlockBinding:Xe,texStorage2D:$e,texStorage3D:Ue,texSubImage2D:Le,texSubImage3D:Ge,compressedTexSubImage2D:Q,compressedTexSubImage3D:tt,scissor:ze,viewport:Qe,reset:le}}function lv(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return g?new OffscreenCanvas(E,S):Da("canvas")}function y(E,S,H,se){let ee=1;if((E.width>se||E.height>se)&&(ee=se/Math.max(E.width,E.height)),ee<1||S===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let re=S?Ia:Math.floor,Me=re(ee*E.width),fe=re(ee*E.height);u===void 0&&(u=m(Me,fe));let _e=H?m(Me,fe):u;return _e.width=Me,_e.height=fe,_e.getContext("2d").drawImage(E,0,0,Me,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Me+"x"+fe+")."),_e}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function p(E){return zl(E.width)&&zl(E.height)}function f(E){return a?!1:E.wrapS!==An||E.wrapT!==An||E.minFilter!==$t&&E.minFilter!==yn}function x(E,S){return E.generateMipmaps&&S&&E.minFilter!==$t&&E.minFilter!==yn}function _(E){n.generateMipmap(E)}function T(E,S,H,se,ee=!1){if(a===!1)return S;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let re=S;if(S===n.RED&&(H===n.FLOAT&&(re=n.R32F),H===n.HALF_FLOAT&&(re=n.R16F),H===n.UNSIGNED_BYTE&&(re=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(re=n.R8UI),H===n.UNSIGNED_SHORT&&(re=n.R16UI),H===n.UNSIGNED_INT&&(re=n.R32UI),H===n.BYTE&&(re=n.R8I),H===n.SHORT&&(re=n.R16I),H===n.INT&&(re=n.R32I)),S===n.RG&&(H===n.FLOAT&&(re=n.RG32F),H===n.HALF_FLOAT&&(re=n.RG16F),H===n.UNSIGNED_BYTE&&(re=n.RG8)),S===n.RGBA){let Me=ee?Ca:it.getTransfer(se);H===n.FLOAT&&(re=n.RGBA32F),H===n.HALF_FLOAT&&(re=n.RGBA16F),H===n.UNSIGNED_BYTE&&(re=Me===ct?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function C(E,S,H){return x(E,H)===!0||E.isFramebufferTexture&&E.minFilter!==$t&&E.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function R(E){return E===$t||E===Ah||E===tl?n.NEAREST:n.LINEAR}function A(E){let S=E.target;S.removeEventListener("dispose",A),v(S),S.isVideoTexture&&h.delete(S)}function O(E){let S=E.target;S.removeEventListener("dispose",O),N(S)}function v(E){let S=i.get(E);if(S.__webglInit===void 0)return;let H=E.source,se=d.get(H);if(se){let ee=se[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(E),Object.keys(se).length===0&&d.delete(H)}i.remove(E)}function M(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let H=E.source,se=d.get(H);delete se[S.__cacheKey],o.memory.textures--}function N(E){let S=E.texture,H=i.get(E),se=i.get(S);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(H.__webglFramebuffer[ee]))for(let re=0;re<H.__webglFramebuffer[ee].length;re++)n.deleteFramebuffer(H.__webglFramebuffer[ee][re]);else n.deleteFramebuffer(H.__webglFramebuffer[ee]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[ee])}else{if(Array.isArray(H.__webglFramebuffer))for(let ee=0;ee<H.__webglFramebuffer.length;ee++)n.deleteFramebuffer(H.__webglFramebuffer[ee]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ee=0;ee<H.__webglColorRenderbuffer.length;ee++)H.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[ee]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let ee=0,re=S.length;ee<re;ee++){let Me=i.get(S[ee]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(S[ee])}i.remove(S),i.remove(E)}let G=0;function q(){G=0}function I(){let E=G;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),G+=1,E}function U(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function Y(E,S){let H=i.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){let se=E.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(H,E,S);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function J(E,S){let H=i.get(E);if(E.version>0&&H.__version!==E.version){te(H,E,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Z(E,S){let H=i.get(E);if(E.version>0&&H.__version!==E.version){te(H,E,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function $(E,S){let H=i.get(E);if(E.version>0&&H.__version!==E.version){ie(H,E,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let K={[Nl]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},j={[$t]:n.NEAREST,[Ah]:n.NEAREST_MIPMAP_NEAREST,[tl]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Vp]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},ce={[tm]:n.NEVER,[om]:n.ALWAYS,[nm]:n.LESS,[sd]:n.LEQUAL,[im]:n.EQUAL,[am]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function z(E,S,H){if(H?(n.texParameteri(E,n.TEXTURE_WRAP_S,K[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,K[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,K[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,j[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,j[S.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==An||S.wrapT!==An)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,R(S.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,R(S.minFilter)),S.minFilter!==$t&&S.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===$t||S.minFilter!==tl&&S.minFilter!==br||S.type===bi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Er&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function k(E,S){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",A));let se=S.source,ee=d.get(se);ee===void 0&&(ee={},d.set(se,ee));let re=U(S);if(re!==E.__cacheKey){ee[re]===void 0&&(ee[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[re].usedTimes++;let Me=ee[E.__cacheKey];Me!==void 0&&(ee[E.__cacheKey].usedTimes--,Me.usedTimes===0&&M(S)),E.__cacheKey=re,E.__webglTexture=ee[re].texture}return H}function te(E,S,H){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);let ee=k(E,S),re=S.source;t.bindTexture(se,E.__webglTexture,n.TEXTURE0+H);let Me=i.get(re);if(re.version!==Me.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let fe=it.getPrimaries(it.workingColorSpace),_e=S.colorSpace===_n?null:it.getPrimaries(S.colorSpace),Le=S.colorSpace===_n||fe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ge=f(S)&&p(S.image)===!1,Q=y(S.image,Ge,!1,s.maxTextureSize);Q=Ve(S,Q);let tt=p(Q)||a,$e=r.convert(S.format,S.colorSpace),Ue=r.convert(S.type),we=T(S.internalFormat,$e,Ue,S.colorSpace,S.isVideoTexture);z(se,S,tt);let ve,ze=S.mipmaps,Qe=a&&S.isVideoTexture!==!0&&we!==ed,pt=Me.__version===void 0||ee===!0,Xe=C(S,Q,tt);if(S.isDepthTexture)we=n.DEPTH_COMPONENT,a?S.type===bi?we=n.DEPTH_COMPONENT32F:S.type===Mi?we=n.DEPTH_COMPONENT24:S.type===ji?we=n.DEPTH24_STENCIL8:we=n.DEPTH_COMPONENT16:S.type===bi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Qi&&we===n.DEPTH_COMPONENT&&S.type!==mc&&S.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Mi,Ue=r.convert(S.type)),S.format===Vs&&we===n.DEPTH_COMPONENT&&(we=n.DEPTH_STENCIL,S.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ji,Ue=r.convert(S.type))),pt&&(Qe?t.texStorage2D(n.TEXTURE_2D,1,we,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,we,Q.width,Q.height,0,$e,Ue,null));else if(S.isDataTexture)if(ze.length>0&&tt){Qe&&pt&&t.texStorage2D(n.TEXTURE_2D,Xe,we,ze[0].width,ze[0].height);for(let le=0,L=ze.length;le<L;le++)ve=ze[le],Qe?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,$e,Ue,ve.data):t.texImage2D(n.TEXTURE_2D,le,we,ve.width,ve.height,0,$e,Ue,ve.data);S.generateMipmaps=!1}else Qe?(pt&&t.texStorage2D(n.TEXTURE_2D,Xe,we,Q.width,Q.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,$e,Ue,Q.data)):t.texImage2D(n.TEXTURE_2D,0,we,Q.width,Q.height,0,$e,Ue,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qe&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,we,ze[0].width,ze[0].height,Q.depth);for(let le=0,L=ze.length;le<L;le++)ve=ze[le],S.format!==Cn?$e!==null?Qe?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,Q.depth,$e,ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,we,ve.width,ve.height,Q.depth,0,ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,Q.depth,$e,Ue,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,we,ve.width,ve.height,Q.depth,0,$e,Ue,ve.data)}else{Qe&&pt&&t.texStorage2D(n.TEXTURE_2D,Xe,we,ze[0].width,ze[0].height);for(let le=0,L=ze.length;le<L;le++)ve=ze[le],S.format!==Cn?$e!==null?Qe?t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,$e,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,le,we,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,$e,Ue,ve.data):t.texImage2D(n.TEXTURE_2D,le,we,ve.width,ve.height,0,$e,Ue,ve.data)}else if(S.isDataArrayTexture)Qe?(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,we,Q.width,Q.height,Q.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,$e,Ue,Q.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,Q.width,Q.height,Q.depth,0,$e,Ue,Q.data);else if(S.isData3DTexture)Qe?(pt&&t.texStorage3D(n.TEXTURE_3D,Xe,we,Q.width,Q.height,Q.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,$e,Ue,Q.data)):t.texImage3D(n.TEXTURE_3D,0,we,Q.width,Q.height,Q.depth,0,$e,Ue,Q.data);else if(S.isFramebufferTexture){if(pt)if(Qe)t.texStorage2D(n.TEXTURE_2D,Xe,we,Q.width,Q.height);else{let le=Q.width,L=Q.height;for(let he=0;he<Xe;he++)t.texImage2D(n.TEXTURE_2D,he,we,le,L,0,$e,Ue,null),le>>=1,L>>=1}}else if(ze.length>0&&tt){Qe&&pt&&t.texStorage2D(n.TEXTURE_2D,Xe,we,ze[0].width,ze[0].height);for(let le=0,L=ze.length;le<L;le++)ve=ze[le],Qe?t.texSubImage2D(n.TEXTURE_2D,le,0,0,$e,Ue,ve):t.texImage2D(n.TEXTURE_2D,le,we,$e,Ue,ve);S.generateMipmaps=!1}else Qe?(pt&&t.texStorage2D(n.TEXTURE_2D,Xe,we,Q.width,Q.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,$e,Ue,Q)):t.texImage2D(n.TEXTURE_2D,0,we,$e,Ue,Q);x(S,tt)&&_(se),Me.__version=re.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ie(E,S,H){if(S.image.length!==6)return;let se=k(E,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);let re=i.get(ee);if(ee.version!==re.__version||se===!0){t.activeTexture(n.TEXTURE0+H);let Me=it.getPrimaries(it.workingColorSpace),fe=S.colorSpace===_n?null:it.getPrimaries(S.colorSpace),_e=S.colorSpace===_n||Me===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Le=S.isCompressedTexture||S.image[0].isCompressedTexture,Ge=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let le=0;le<6;le++)!Le&&!Ge?Q[le]=y(S.image[le],!1,!0,s.maxCubemapSize):Q[le]=Ge?S.image[le].image:S.image[le],Q[le]=Ve(S,Q[le]);let tt=Q[0],$e=p(tt)||a,Ue=r.convert(S.format,S.colorSpace),we=r.convert(S.type),ve=T(S.internalFormat,Ue,we,S.colorSpace),ze=a&&S.isVideoTexture!==!0,Qe=re.__version===void 0||se===!0,pt=C(S,tt,$e);z(n.TEXTURE_CUBE_MAP,S,$e);let Xe;if(Le){ze&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pt,ve,tt.width,tt.height);for(let le=0;le<6;le++){Xe=Q[le].mipmaps;for(let L=0;L<Xe.length;L++){let he=Xe[L];S.format!==Cn?Ue!==null?ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,0,0,he.width,he.height,Ue,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,ve,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,0,0,he.width,he.height,Ue,we,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,ve,he.width,he.height,0,Ue,we,he.data)}}}else{Xe=S.mipmaps,ze&&Qe&&(Xe.length>0&&pt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,pt,ve,Q[0].width,Q[0].height));for(let le=0;le<6;le++)if(Ge){ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Q[le].width,Q[le].height,Ue,we,Q[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ve,Q[le].width,Q[le].height,0,Ue,we,Q[le].data);for(let L=0;L<Xe.length;L++){let ue=Xe[L].image[le].image;ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,0,0,ue.width,ue.height,Ue,we,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,ve,ue.width,ue.height,0,Ue,we,ue.data)}}else{ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ue,we,Q[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ve,Ue,we,Q[le]);for(let L=0;L<Xe.length;L++){let he=Xe[L];ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,0,0,Ue,we,he.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,ve,Ue,we,he.image[le])}}}x(S,$e)&&_(n.TEXTURE_CUBE_MAP),re.__version=ee.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function oe(E,S,H,se,ee,re){let Me=r.convert(H.format,H.colorSpace),fe=r.convert(H.type),_e=T(H.internalFormat,Me,fe,H.colorSpace);if(!i.get(S).__hasExternalTextures){let Ge=Math.max(1,S.width>>re),Q=Math.max(1,S.height>>re);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,re,_e,Ge,Q,S.depth,0,Me,fe,null):t.texImage2D(ee,re,_e,Ge,Q,0,Me,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Se(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,i.get(H).__webglTexture,0,Oe(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,i.get(H).__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(E,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer&&!S.stencilBuffer){let se=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||Se(S)){let ee=S.depthTexture;ee&&ee.isDepthTexture&&(ee.type===bi?se=n.DEPTH_COMPONENT32F:ee.type===Mi&&(se=n.DEPTH_COMPONENT24));let re=Oe(S);Se(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,se,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,re,se,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(S.depthBuffer&&S.stencilBuffer){let se=Oe(S);H&&Se(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,S.width,S.height):Se(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let se=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ee=0;ee<se.length;ee++){let re=se[ee],Me=r.convert(re.format,re.colorSpace),fe=r.convert(re.type),_e=T(re.internalFormat,Me,fe,re.colorSpace),Le=Oe(S);H&&Se(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,_e,S.width,S.height):Se(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);let se=i.get(S.depthTexture).__webglTexture,ee=Oe(S);if(S.depthTexture.format===Qi)Se(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(S.depthTexture.format===Vs)Se(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function xe(E){let S=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,E)}else if(H){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]=n.createRenderbuffer(),ge(S.__webglDepthbuffer[se],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),ge(S.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(E,S,H){let se=i.get(E);S!==void 0&&oe(se.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&xe(E)}function F(E){let S=E.texture,H=i.get(E),se=i.get(S);E.addEventListener("dispose",O),E.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,o.memory.textures++);let ee=E.isWebGLCubeRenderTarget===!0,re=E.isWebGLMultipleRenderTargets===!0,Me=p(E)||a;if(ee){H.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(a&&S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[fe]=[];for(let _e=0;_e<S.mipmaps.length;_e++)H.__webglFramebuffer[fe][_e]=n.createFramebuffer()}else H.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)H.__webglFramebuffer[fe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(re)if(s.drawBuffers){let fe=E.texture;for(let _e=0,Le=fe.length;_e<Le;_e++){let Ge=i.get(fe[_e]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&Se(E)===!1){let fe=re?S:[S];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _e=0;_e<fe.length;_e++){let Le=fe[_e];H.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[_e]);let Ge=r.convert(Le.format,Le.colorSpace),Q=r.convert(Le.type),tt=T(Le.internalFormat,Ge,Q,Le.colorSpace,E.isXRRenderTarget===!0),$e=Oe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,tt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,H.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),z(n.TEXTURE_CUBE_MAP,S,Me);for(let fe=0;fe<6;fe++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)oe(H.__webglFramebuffer[fe][_e],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,_e);else oe(H.__webglFramebuffer[fe],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);x(S,Me)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let fe=E.texture;for(let _e=0,Le=fe.length;_e<Le;_e++){let Ge=fe[_e],Q=i.get(Ge);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),z(n.TEXTURE_2D,Ge,Me),oe(H.__webglFramebuffer,E,Ge,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),x(Ge,Me)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?fe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(fe,se.__webglTexture),z(fe,S,Me),a&&S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)oe(H.__webglFramebuffer[_e],E,S,n.COLOR_ATTACHMENT0,fe,_e);else oe(H.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,fe,0);x(S,Me)&&_(fe),t.unbindTexture()}E.depthBuffer&&xe(E)}function Dt(E){let S=p(E)||a,H=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let se=0,ee=H.length;se<ee;se++){let re=H[se];if(x(re,S)){let Me=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,fe=i.get(re).__webglTexture;t.bindTexture(Me,fe),_(Me),t.unbindTexture()}}}function Te(E){if(a&&E.samples>0&&Se(E)===!1){let S=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],H=E.width,se=E.height,ee=n.COLOR_BUFFER_BIT,re=[],Me=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(E),_e=E.isWebGLMultipleRenderTargets===!0;if(_e)for(let Le=0;Le<S.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Le=0;Le<S.length;Le++){re.push(n.COLOR_ATTACHMENT0+Le),E.depthBuffer&&re.push(Me);let Ge=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(Ge===!1&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),_e&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Le]),Ge===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Me]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Me])),_e){let Q=i.get(S[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,H,se,0,0,H,se,ee,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<S.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Le]);let Ge=i.get(S[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function Oe(E){return Math.min(s.maxSamples,E.samples)}function Se(E){let S=i.get(E);return a&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(E){let S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Ve(E,S){let H=E.colorSpace,se=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Bl||H!==hi&&H!==_n&&(it.getTransfer(H)===ct?a===!1?e.has("EXT_sRGB")===!0&&se===Cn?(E.format=Bl,E.minFilter=yn,E.generateMipmaps=!1):S=Ua.sRGBToLinear(S):(se!==Cn||ee!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}this.allocateTextureUnit=I,this.resetTextureUnits=q,this.setTexture2D=Y,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=$,this.rebindTextures=Ne,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Se}function cv(n,e,t){let i=t.isWebGL2;function s(r,o=_n){let a,l=it.getTransfer(o);if(r===Ai)return n.UNSIGNED_BYTE;if(r===Zu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Ju)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Gp)return n.BYTE;if(r===Wp)return n.SHORT;if(r===mc)return n.UNSIGNED_SHORT;if(r===$u)return n.INT;if(r===Mi)return n.UNSIGNED_INT;if(r===bi)return n.FLOAT;if(r===Er)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Xp)return n.ALPHA;if(r===Cn)return n.RGBA;if(r===qp)return n.LUMINANCE;if(r===Yp)return n.LUMINANCE_ALPHA;if(r===Qi)return n.DEPTH_COMPONENT;if(r===Vs)return n.DEPTH_STENCIL;if(r===Bl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===$p)return n.RED;if(r===Ku)return n.RED_INTEGER;if(r===Zp)return n.RG;if(r===ju)return n.RG_INTEGER;if(r===Qu)return n.RGBA_INTEGER;if(r===nl||r===il||r===sl||r===rl)if(l===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===nl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===nl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===il)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===sl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ch||r===Rh||r===Ph||r===Lh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ch)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ph)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Lh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ed)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ih||r===Dh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ih)return l===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Dh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uh||r===Nh||r===Oh||r===Fh||r===Bh||r===zh||r===kh||r===Hh||r===Vh||r===Gh||r===Wh||r===Xh||r===qh||r===Yh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Uh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Oh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Wh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yh)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===al||r===$h||r===Zh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===al)return l===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$h)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jp||r===Jh||r===Kh||r===jh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===al)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Jh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ec=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ei=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hv={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,m=.005;c.inputState.pinching&&d>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tc=class extends Ri{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,g=null,m=null,y=t.getContextAttributes(),p=null,f=null,x=[],_=[],T=new Ke,C=null,R=new Zt;R.layers.enable(1),R.viewport=new gt;let A=new Zt;A.layers.enable(2),A.viewport=new gt;let O=[R,A],v=new ec;v.layers.enable(1),v.layers.enable(2);let M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let k=x[z];return k===void 0&&(k=new Mr,x[z]=k),k.getTargetRaySpace()},this.getControllerGrip=function(z){let k=x[z];return k===void 0&&(k=new Mr,x[z]=k),k.getGripSpace()},this.getHand=function(z){let k=x[z];return k===void 0&&(k=new Mr,x[z]=k),k.getHandSpace()};function G(z){let k=_.indexOf(z.inputSource);if(k===-1)return;let te=x[k];te!==void 0&&(te.update(z.inputSource,z.frame,c||o),te.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",I);for(let z=0;z<x.length;z++){let k=_[z];k!==null&&(_[z]=null,x[z].disconnect(k))}M=null,N=null,e.setRenderTarget(p),g=null,d=null,u=null,s=null,f=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let k={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),f=new ui(g.framebufferWidth,g.framebufferHeight,{format:Cn,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let k=null,te=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=y.stencil?Vs:Qi,te=y.stencil?ji:Mi);let oe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new ui(d.textureWidth,d.textureHeight,{format:Cn,type:Ai,depthTexture:new Wa(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let ge=e.properties.get(f);ge.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(z){for(let k=0;k<z.removed.length;k++){let te=z.removed[k],ie=_.indexOf(te);ie>=0&&(_[ie]=null,x[ie].disconnect(te))}for(let k=0;k<z.added.length;k++){let te=z.added[k],ie=_.indexOf(te);if(ie===-1){for(let ge=0;ge<x.length;ge++)if(ge>=_.length){_.push(te),ie=ge;break}else if(_[ge]===null){_[ge]=te,ie=ge;break}if(ie===-1)break}let oe=x[ie];oe&&oe.connect(te)}}let U=new w,Y=new w;function J(z,k,te){U.setFromMatrixPosition(k.matrixWorld),Y.setFromMatrixPosition(te.matrixWorld);let ie=U.distanceTo(Y),oe=k.projectionMatrix.elements,ge=te.projectionMatrix.elements,ye=oe[14]/(oe[10]-1),xe=oe[14]/(oe[10]+1),Ne=(oe[9]+1)/oe[5],F=(oe[9]-1)/oe[5],Dt=(oe[8]-1)/oe[0],Te=(ge[8]+1)/ge[0],Oe=ye*Dt,Se=ye*Te,dt=ie/(-Dt+Te),Ve=dt*-Dt;k.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ve),z.translateZ(dt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let E=ye+dt,S=xe+dt,H=Oe-Ve,se=Se+(ie-Ve),ee=Ne*xe/S*E,re=F*xe/S*E;z.projectionMatrix.makePerspective(H,se,ee,re,E,S),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function Z(z,k){k===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(k.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;v.near=A.near=R.near=z.near,v.far=A.far=R.far=z.far,(M!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,N=v.far);let k=z.parent,te=v.cameras;Z(v,k);for(let ie=0;ie<te.length;ie++)Z(te[ie],k);te.length===2?J(v,R,A):v.projectionMatrix.copy(R.projectionMatrix),$(z,v,k)};function $(z,k,te){te===null?z.matrix.copy(k.matrixWorld):(z.matrix.copy(te.matrixWorld),z.matrix.invert(),z.matrix.multiply(k.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(k.projectionMatrix),z.projectionMatrixInverse.copy(k.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=wr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)};let K=null;function j(z,k){if(h=k.getViewerPose(c||o),m=k,h!==null){let te=h.views;g!==null&&(e.setRenderTargetFramebuffer(f,g.framebuffer),e.setRenderTarget(f));let ie=!1;te.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let oe=0;oe<te.length;oe++){let ge=te[oe],ye=null;if(g!==null)ye=g.getViewport(ge);else{let Ne=u.getViewSubImage(d,ge);ye=Ne.viewport,oe===0&&(e.setRenderTargetTextures(f,Ne.colorTexture,d.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(f))}let xe=O[oe];xe===void 0&&(xe=new Zt,xe.layers.enable(oe),xe.viewport=new gt,O[oe]=xe),xe.matrix.fromArray(ge.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ge.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ye.x,ye.y,ye.width,ye.height),oe===0&&(v.matrix.copy(xe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(xe)}}for(let te=0;te<x.length;te++){let ie=_[te],oe=x[te];ie!==null&&oe!==void 0&&oe.update(ie,k,c||o)}K&&K(z,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),m=null}let ce=new ld;ce.setAnimationLoop(j),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}};function uv(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,od(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,_,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&g(p,f,T)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,x,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Qt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Qt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=e.get(f).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,x,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=_*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let x=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dv(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){let T=_.program;i.uniformBlockBinding(x,T)}function c(x,_){let T=s[x.id];T===void 0&&(m(x),T=h(x),s[x.id]=T,x.addEventListener("dispose",p));let C=_.program;i.updateUBOMapping(x,C);let R=e.render.frame;r[x.id]!==R&&(d(x),r[x.id]=R)}function h(x){let _=u();x.__bindingPointIndex=_;let T=n.createBuffer(),C=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,T),T}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],T=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let R=0,A=T.length;R<A;R++){let O=Array.isArray(T[R])?T[R]:[T[R]];for(let v=0,M=O.length;v<M;v++){let N=O[v];if(g(N,R,v,C)===!0){let G=N.__offset,q=Array.isArray(N.value)?N.value:[N.value],I=0;for(let U=0;U<q.length;U++){let Y=q[U],J=y(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,G+I,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(x,_,T,C){let R=x.value,A=_+"_"+T;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{let O=C[A];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return C[A]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function m(x){let _=x.uniforms,T=0,C=16;for(let A=0,O=_.length;A<O;A++){let v=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,N=v.length;M<N;M++){let G=v[M],q=Array.isArray(G.value)?G.value:[G.value];for(let I=0,U=q.length;I<U;I++){let Y=q[I],J=y(Y),Z=T%C;Z!==0&&C-Z<J.boundary&&(T+=C-Z),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=T,T+=J.storage}}}let R=T%C;return R>0&&(T+=C-R),x.__size=T,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let T=o.indexOf(_.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ar=class{constructor(e={}){let{canvas:t=Mm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let g=new Uint32Array(4),m=new Int32Array(4),y=null,p=null,f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this._useLegacyLights=!1,this.toneMapping=Ti,this.toneMappingExposure=1;let _=this,T=!1,C=0,R=0,A=null,O=-1,v=null,M=new gt,N=new gt,G=null,q=new Re(0),I=0,U=t.width,Y=t.height,J=1,Z=null,$=null,K=new gt(0,0,U,Y),j=new gt(0,0,U,Y),ce=!1,z=new Xs,k=!1,te=!1,ie=null,oe=new St,ge=new Ke,ye=new w,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ne(){return A===null?J:1}let F=i;function Dt(b,D){for(let V=0;V<b.length;V++){let W=b[V],B=t.getContext(W,D);if(B!==null)return B}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",he,!1),F===null){let D=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&D.shift(),F=Dt(D,b),F===null)throw Dt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Te,Oe,Se,dt,Ve,E,S,H,se,ee,re,Me,fe,_e,Le,Ge,Q,tt,$e,Ue,we,ve,ze,Qe;function pt(){Te=new Ly(F),Oe=new wy(F,Te,e),Te.init(Oe),ve=new cv(F,Te,Oe),Se=new ov(F,Te,Oe),dt=new Uy(F),Ve=new Z_,E=new lv(F,Te,Se,Ve,Oe,ve,dt),S=new Ay(_),H=new Py(_),se=new Vm(F,Oe),ze=new by(F,Te,se,Oe),ee=new Iy(F,se,dt,ze),re=new By(F,ee,se,dt),$e=new Fy(F,Oe,E),Ge=new Ty(Ve),Me=new $_(_,S,H,Te,Oe,ze,Ge),fe=new uv(_,Ve),_e=new K_,Le=new iv(Te,Oe),tt=new My(_,S,H,Se,re,d,l),Q=new av(_,re,Oe),Qe=new dv(F,dt,Oe,Se),Ue=new Ey(F,Te,dt,Oe),we=new Dy(F,Te,dt,Oe),dt.programs=Me.programs,_.capabilities=Oe,_.extensions=Te,_.properties=Ve,_.renderLists=_e,_.shadowMap=Q,_.state=Se,_.info=dt}pt();let Xe=new tc(_,F);this.xr=Xe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=Te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(U,Y,!1))},this.getSize=function(b){return b.set(U,Y)},this.setSize=function(b,D,V=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=b,Y=D,t.width=Math.floor(b*J),t.height=Math.floor(D*J),V===!0&&(t.style.width=b+"px",t.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(U*J,Y*J).floor()},this.setDrawingBufferSize=function(b,D,V){U=b,Y=D,J=V,t.width=Math.floor(b*V),t.height=Math.floor(D*V),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(M)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,D,V,W){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,D,V,W),Se.viewport(M.copy(K).multiplyScalar(J).floor())},this.getScissor=function(b){return b.copy(j)},this.setScissor=function(b,D,V,W){b.isVector4?j.set(b.x,b.y,b.z,b.w):j.set(b,D,V,W),Se.scissor(N.copy(j).multiplyScalar(J).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){Se.setScissorTest(ce=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){$=b},this.getClearColor=function(b){return b.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(b=!0,D=!0,V=!0){let W=0;if(b){let B=!1;if(A!==null){let pe=A.texture.format;B=pe===Qu||pe===ju||pe===Ku}if(B){let pe=A.texture.type,be=pe===Ai||pe===Mi||pe===mc||pe===ji||pe===Zu||pe===Ju,Ce=tt.getClearColor(),De=tt.getClearAlpha(),We=Ce.r,Fe=Ce.g,Be=Ce.b;be?(g[0]=We,g[1]=Fe,g[2]=Be,g[3]=De,F.clearBufferuiv(F.COLOR,0,g)):(m[0]=We,m[1]=Fe,m[2]=Be,m[3]=De,F.clearBufferiv(F.COLOR,0,m))}else W|=F.COLOR_BUFFER_BIT}D&&(W|=F.DEPTH_BUFFER_BIT),V&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",he,!1),_e.dispose(),Le.dispose(),Ve.dispose(),S.dispose(),H.dispose(),re.dispose(),ze.dispose(),Qe.dispose(),Me.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Wt),Xe.removeEventListener("sessionend",lt),ie&&(ie.dispose(),ie=null),Xt.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=dt.autoReset,D=Q.enabled,V=Q.autoUpdate,W=Q.needsUpdate,B=Q.type;pt(),dt.autoReset=b,Q.enabled=D,Q.autoUpdate=V,Q.needsUpdate=W,Q.type=B}function he(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ue(b){let D=b.target;D.removeEventListener("dispose",ue),Ie(D)}function Ie(b){Ae(b),Ve.remove(b)}function Ae(b){let D=Ve.get(b).programs;D!==void 0&&(D.forEach(function(V){Me.releaseProgram(V)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,V,W,B,pe){D===null&&(D=xe);let be=B.isMesh&&B.matrixWorld.determinant()<0,Ce=tp(b,D,V,W,B);Se.setMaterial(W,be);let De=V.index,We=1;if(W.wireframe===!0){if(De=ee.getWireframeAttribute(V),De===void 0)return;We=2}let Fe=V.drawRange,Be=V.attributes.position,_t=Fe.start*We,on=(Fe.start+Fe.count)*We;pe!==null&&(_t=Math.max(_t,pe.start*We),on=Math.min(on,(pe.start+pe.count)*We)),De!==null?(_t=Math.max(_t,0),on=Math.min(on,De.count)):Be!=null&&(_t=Math.max(_t,0),on=Math.min(on,Be.count));let Ct=on-_t;if(Ct<0||Ct===1/0)return;ze.setup(B,W,Ce,V,De);let Qn,ft=Ue;if(De!==null&&(Qn=se.get(De),ft=we,ft.setIndex(Qn)),B.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*Ne()),ft.setMode(F.LINES)):ft.setMode(F.TRIANGLES);else if(B.isLine){let qe=W.linewidth;qe===void 0&&(qe=1),Se.setLineWidth(qe*Ne()),B.isLineSegments?ft.setMode(F.LINES):B.isLineLoop?ft.setMode(F.LINE_LOOP):ft.setMode(F.LINE_STRIP)}else B.isPoints?ft.setMode(F.POINTS):B.isSprite&&ft.setMode(F.TRIANGLES);if(B.isBatchedMesh)ft.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)ft.renderInstances(_t,Ct,B.count);else if(V.isInstancedBufferGeometry){let qe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ko=Math.min(V.instanceCount,qe);ft.renderInstances(_t,Ct,Ko)}else ft.render(_t,Ct)};function at(b,D,V){b.transparent===!0&&b.side===oi&&b.forceSinglePass===!1?(b.side=Qt,b.needsUpdate=!0,Kr(b,D,V),b.side=Ci,b.needsUpdate=!0,Kr(b,D,V),b.side=oi):Kr(b,D,V)}this.compile=function(b,D,V=null){V===null&&(V=b),p=Le.get(V),p.init(),x.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==V&&b.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights(_._useLegacyLights);let W=new Set;return b.traverse(function(B){let pe=B.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let Ce=pe[be];at(Ce,V,B),W.add(Ce)}else at(pe,V,B),W.add(pe)}),x.pop(),p=null,W},this.compileAsync=function(b,D,V=null){let W=this.compile(b,D,V);return new Promise(B=>{function pe(){if(W.forEach(function(be){Ve.get(be).currentProgram.isReady()&&W.delete(be)}),W.size===0){B(b);return}setTimeout(pe,10)}Te.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ot=null;function At(b){ot&&ot(b)}function Wt(){Xt.stop()}function lt(){Xt.start()}let Xt=new ld;Xt.setAnimationLoop(At),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(b){ot=b,Xe.setAnimationLoop(b),b===null?Xt.stop():Xt.start()},Xe.addEventListener("sessionstart",Wt),Xe.addEventListener("sessionend",lt),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(D),D=Xe.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,D,A),p=Le.get(b,x.length),p.init(),x.push(p),oe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),z.setFromProjectionMatrix(oe),te=this.localClippingEnabled,k=Ge.init(this.clippingPlanes,te),y=_e.get(b,f.length),y.init(),f.push(y),kn(b,D,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(Z,$),this.info.render.frame++,k===!0&&Ge.beginShadows();let V=p.state.shadowsArray;if(Q.render(V,b,D),k===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(y,b),p.setupLights(_._useLegacyLights),D.isArrayCamera){let W=D.cameras;for(let B=0,pe=W.length;B<pe;B++){let be=W[B];mh(y,b,be,be.viewport)}}else mh(y,b,D);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(_,b,D),ze.resetDefaultState(),O=-1,v=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,f.pop(),f.length>0?y=f[f.length-1]:y=null};function kn(b,D,V,W){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||z.intersectsSprite(b)){W&&ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);let be=re.update(b),Ce=b.material;Ce.visible&&y.push(b,be,Ce,V,ye.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||z.intersectsObject(b))){let be=re.update(b),Ce=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ye.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ye.copy(be.boundingSphere.center)),ye.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),Array.isArray(Ce)){let De=be.groups;for(let We=0,Fe=De.length;We<Fe;We++){let Be=De[We],_t=Ce[Be.materialIndex];_t&&_t.visible&&y.push(b,be,_t,V,ye.z,Be)}}else Ce.visible&&y.push(b,be,Ce,V,ye.z,null)}}let pe=b.children;for(let be=0,Ce=pe.length;be<Ce;be++)kn(pe[be],D,V,W)}function mh(b,D,V,W){let B=b.opaque,pe=b.transmissive,be=b.transparent;p.setupLightsView(V),k===!0&&Ge.setGlobalState(_.clippingPlanes,V),pe.length>0&&ep(B,pe,D,V),W&&Se.viewport(M.copy(W)),B.length>0&&Jr(B,D,V),pe.length>0&&Jr(pe,D,V),be.length>0&&Jr(be,D,V),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ep(b,D,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let pe=Oe.isWebGL2;ie===null&&(ie=new ui(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")?Er:Ai,minFilter:br,samples:pe?4:0})),_.getDrawingBufferSize(ge),pe?ie.setSize(ge.x,ge.y):ie.setSize(Ia(ge.x),Ia(ge.y));let be=_.getRenderTarget();_.setRenderTarget(ie),_.getClearColor(q),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let Ce=_.toneMapping;_.toneMapping=Ti,Jr(b,V,W),E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie);let De=!1;for(let We=0,Fe=D.length;We<Fe;We++){let Be=D[We],_t=Be.object,on=Be.geometry,Ct=Be.material,Qn=Be.group;if(Ct.side===oi&&_t.layers.test(W.layers)){let ft=Ct.side;Ct.side=Qt,Ct.needsUpdate=!0,gh(_t,V,W,on,Ct,Qn),Ct.side=ft,Ct.needsUpdate=!0,De=!0}}De===!0&&(E.updateMultisampleRenderTarget(ie),E.updateRenderTargetMipmap(ie)),_.setRenderTarget(be),_.setClearColor(q,I),_.toneMapping=Ce}function Jr(b,D,V){let W=D.isScene===!0?D.overrideMaterial:null;for(let B=0,pe=b.length;B<pe;B++){let be=b[B],Ce=be.object,De=be.geometry,We=W===null?be.material:W,Fe=be.group;Ce.layers.test(V.layers)&&gh(Ce,D,V,De,We,Fe)}}function gh(b,D,V,W,B,pe){b.onBeforeRender(_,D,V,W,B,pe),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(_,D,V,W,b,pe),B.transparent===!0&&B.side===oi&&B.forceSinglePass===!1?(B.side=Qt,B.needsUpdate=!0,_.renderBufferDirect(V,D,W,B,b,pe),B.side=Ci,B.needsUpdate=!0,_.renderBufferDirect(V,D,W,B,b,pe),B.side=oi):_.renderBufferDirect(V,D,W,B,b,pe),b.onAfterRender(_,D,V,W,B,pe)}function Kr(b,D,V){D.isScene!==!0&&(D=xe);let W=Ve.get(b),B=p.state.lights,pe=p.state.shadowsArray,be=B.state.version,Ce=Me.getParameters(b,B.state,pe,D,V),De=Me.getProgramCacheKey(Ce),We=W.programs;W.environment=b.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(b.isMeshStandardMaterial?H:S).get(b.envMap||W.environment),We===void 0&&(b.addEventListener("dispose",ue),We=new Map,W.programs=We);let Fe=We.get(De);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===be)return _h(b,Ce),Fe}else Ce.uniforms=Me.getUniforms(b),b.onBuild(V,Ce,_),b.onBeforeCompile(Ce,_),Fe=Me.acquireProgram(Ce,De),We.set(De,Fe),W.uniforms=Ce.uniforms;let Be=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=Ge.uniform),_h(b,Ce),W.needsLights=ip(b),W.lightsStateVersion=be,W.needsLights&&(Be.ambientLightColor.value=B.state.ambient,Be.lightProbe.value=B.state.probe,Be.directionalLights.value=B.state.directional,Be.directionalLightShadows.value=B.state.directionalShadow,Be.spotLights.value=B.state.spot,Be.spotLightShadows.value=B.state.spotShadow,Be.rectAreaLights.value=B.state.rectArea,Be.ltc_1.value=B.state.rectAreaLTC1,Be.ltc_2.value=B.state.rectAreaLTC2,Be.pointLights.value=B.state.point,Be.pointLightShadows.value=B.state.pointShadow,Be.hemisphereLights.value=B.state.hemi,Be.directionalShadowMap.value=B.state.directionalShadowMap,Be.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Be.spotShadowMap.value=B.state.spotShadowMap,Be.spotLightMatrix.value=B.state.spotLightMatrix,Be.spotLightMap.value=B.state.spotLightMap,Be.pointShadowMap.value=B.state.pointShadowMap,Be.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function yh(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=zs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function _h(b,D){let V=Ve.get(b);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function tp(b,D,V,W,B){D.isScene!==!0&&(D=xe),E.resetTextureUnits();let pe=D.fog,be=W.isMeshStandardMaterial?D.environment:null,Ce=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hi,De=(W.isMeshStandardMaterial?H:S).get(W.envMap||be),We=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Fe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!V.morphAttributes.position,_t=!!V.morphAttributes.normal,on=!!V.morphAttributes.color,Ct=Ti;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let Qn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=Qn!==void 0?Qn.length:0,qe=Ve.get(W),Ko=p.state.lights;if(k===!0&&(te===!0||b!==v)){let mn=b===v&&W.id===O;Ge.setState(W,b,mn)}let mt=!1;W.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ko.state.version||qe.outputColorSpace!==Ce||B.isBatchedMesh&&qe.batching===!1||!B.isBatchedMesh&&qe.batching===!0||B.isInstancedMesh&&qe.instancing===!1||!B.isInstancedMesh&&qe.instancing===!0||B.isSkinnedMesh&&qe.skinning===!1||!B.isSkinnedMesh&&qe.skinning===!0||B.isInstancedMesh&&qe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qe.instancingColor===!1&&B.instanceColor!==null||qe.envMap!==De||W.fog===!0&&qe.fog!==pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ge.numPlanes||qe.numIntersection!==Ge.numIntersection)||qe.vertexAlphas!==We||qe.vertexTangents!==Fe||qe.morphTargets!==Be||qe.morphNormals!==_t||qe.morphColors!==on||qe.toneMapping!==Ct||Oe.isWebGL2===!0&&qe.morphTargetsCount!==ft)&&(mt=!0):(mt=!0,qe.__version=W.version);let Vi=qe.currentProgram;mt===!0&&(Vi=Kr(W,D,B));let vh=!1,mr=!1,jo=!1,kt=Vi.getUniforms(),Gi=qe.uniforms;if(Se.useProgram(Vi.program)&&(vh=!0,mr=!0,jo=!0),W.id!==O&&(O=W.id,mr=!0),vh||v!==b){kt.setValue(F,"projectionMatrix",b.projectionMatrix),kt.setValue(F,"viewMatrix",b.matrixWorldInverse);let mn=kt.map.cameraPosition;mn!==void 0&&mn.setValue(F,ye.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&kt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&kt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,mr=!0,jo=!0)}if(B.isSkinnedMesh){kt.setOptional(F,B,"bindMatrix"),kt.setOptional(F,B,"bindMatrixInverse");let mn=B.skeleton;mn&&(Oe.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),kt.setValue(F,"boneTexture",mn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(kt.setOptional(F,B,"batchingTexture"),kt.setValue(F,"batchingTexture",B._matricesTexture,E));let Qo=V.morphAttributes;if((Qo.position!==void 0||Qo.normal!==void 0||Qo.color!==void 0&&Oe.isWebGL2===!0)&&$e.update(B,V,Vi),(mr||qe.receiveShadow!==B.receiveShadow)&&(qe.receiveShadow=B.receiveShadow,kt.setValue(F,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Gi.envMap.value=De,Gi.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),mr&&(kt.setValue(F,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&np(Gi,jo),pe&&W.fog===!0&&fe.refreshFogUniforms(Gi,pe),fe.refreshMaterialUniforms(Gi,W,J,Y,ie),zs.upload(F,yh(qe),Gi,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zs.upload(F,yh(qe),Gi,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&kt.setValue(F,"center",B.center),kt.setValue(F,"modelViewMatrix",B.modelViewMatrix),kt.setValue(F,"normalMatrix",B.normalMatrix),kt.setValue(F,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let mn=W.uniformsGroups;for(let el=0,sp=mn.length;el<sp;el++)if(Oe.isWebGL2){let xh=mn[el];Qe.update(xh,Vi),Qe.bind(xh,Vi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Vi}function np(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function ip(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,D,V){Ve.get(b.texture).__webglTexture=D,Ve.get(b.depthTexture).__webglTexture=V;let W=Ve.get(b);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,D){let V=Ve.get(b);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,V=0){A=b,C=D,R=V;let W=!0,B=null,pe=!1,be=!1;if(b){let De=Ve.get(b);De.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(F.FRAMEBUFFER,null),W=!1):De.__webglFramebuffer===void 0?E.setupRenderTarget(b):De.__hasExternalTextures&&E.rebindTextures(b,Ve.get(b.texture).__webglTexture,Ve.get(b.depthTexture).__webglTexture);let We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(be=!0);let Fe=Ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[D])?B=Fe[D][V]:B=Fe[D],pe=!0):Oe.isWebGL2&&b.samples>0&&E.useMultisampledRTT(b)===!1?B=Ve.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[V]:B=Fe,M.copy(b.viewport),N.copy(b.scissor),G=b.scissorTest}else M.copy(K).multiplyScalar(J).floor(),N.copy(j).multiplyScalar(J).floor(),G=ce;if(Se.bindFramebuffer(F.FRAMEBUFFER,B)&&Oe.drawBuffers&&W&&Se.drawBuffers(b,B),Se.viewport(M),Se.scissor(N),Se.setScissorTest(G),pe){let De=Ve.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,De.__webglTexture,V)}else if(be){let De=Ve.get(b.texture),We=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.__webglTexture,V||0,We)}O=-1},this.readRenderTargetPixels=function(b,D,V,W,B,pe,be){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){Se.bindFramebuffer(F.FRAMEBUFFER,Ce);try{let De=b.texture,We=De.format,Fe=De.type;if(We!==Cn&&ve.convert(We)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=Fe===Er&&(Te.has("EXT_color_buffer_half_float")||Oe.isWebGL2&&Te.has("EXT_color_buffer_float"));if(Fe!==Ai&&ve.convert(Fe)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===bi&&(Oe.isWebGL2||Te.has("OES_texture_float")||Te.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-W&&V>=0&&V<=b.height-B&&F.readPixels(D,V,W,B,ve.convert(We),ve.convert(Fe),pe)}finally{let De=A!==null?Ve.get(A).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.copyFramebufferToTexture=function(b,D,V=0){let W=Math.pow(2,-V),B=Math.floor(D.image.width*W),pe=Math.floor(D.image.height*W);E.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,b.x,b.y,B,pe),Se.unbindTexture()},this.copyTextureToTexture=function(b,D,V,W=0){let B=D.image.width,pe=D.image.height,be=ve.convert(V.format),Ce=ve.convert(V.type);E.setTexture2D(V,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment),D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,b.x,b.y,B,pe,be,Ce,D.image.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,b.x,b.y,D.mipmaps[0].width,D.mipmaps[0].height,be,D.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,W,b.x,b.y,be,Ce,D.image),W===0&&V.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),Se.unbindTexture()},this.copyTextureToTexture3D=function(b,D,V,W,B=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pe=b.max.x-b.min.x+1,be=b.max.y-b.min.y+1,Ce=b.max.z-b.min.z+1,De=ve.convert(W.format),We=ve.convert(W.type),Fe;if(W.isData3DTexture)E.setTexture3D(W,0),Fe=F.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)E.setTexture2DArray(W,0),Fe=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let Be=F.getParameter(F.UNPACK_ROW_LENGTH),_t=F.getParameter(F.UNPACK_IMAGE_HEIGHT),on=F.getParameter(F.UNPACK_SKIP_PIXELS),Ct=F.getParameter(F.UNPACK_SKIP_ROWS),Qn=F.getParameter(F.UNPACK_SKIP_IMAGES),ft=V.isCompressedTexture?V.mipmaps[B]:V.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,b.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,b.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,b.min.z),V.isDataTexture||V.isData3DTexture?F.texSubImage3D(Fe,B,D.x,D.y,D.z,pe,be,Ce,De,We,ft.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Fe,B,D.x,D.y,D.z,pe,be,Ce,De,ft.data)):F.texSubImage3D(Fe,B,D.x,D.y,D.z,pe,be,Ce,De,We,ft),F.pixelStorei(F.UNPACK_ROW_LENGTH,Be),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t),F.pixelStorei(F.UNPACK_SKIP_PIXELS,on),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ct),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qn),B===0&&W.generateMipmaps&&F.generateMipmap(Fe),Se.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){C=0,R=0,A=null,Se.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===gc?"display-p3":"srgb",t.unpackColorSpace=it.workingColorSpace===Ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ut?es:td}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===es?Ut:hi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},nc=class extends Ar{};nc.prototype.isWebGL1Renderer=!0;var Xa=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ic=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new w,Kt=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),s=nt(s,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xa=new w,Sa=new w,Pl=new w,Ma=new Ki,qa=class extends Ln{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Fs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},g=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:p,c:f}=Ma;if(y.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Ma.getNormal(Pl),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let _=(x+1)%3,T=u[x],C=u[_],R=Ma[h[x]],A=Ma[h[_]],O=`${T}_${C}`,v=`${C}_${T}`;v in d&&d[v]?(Pl.dot(d[v].normal)<=r&&(g.push(R.x,R.y,R.z),g.push(A.x,A.y,A.z)),d[v]=null):O in d||(d[O]={index0:c[x],index1:c[_],normal:Pl.clone()})}}for(let m in d)if(d[m]){let{index0:y,index1:p}=d[m];xa.fromBufferAttribute(a,y),Sa.fromBufferAttribute(a,p),g.push(xa.x,xa.y,xa.z),g.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new Nt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var qs=class extends Ln{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new w,r=new w;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,g=u.count;for(let m=d,y=d+g;m<y;m+=3)for(let p=0;p<3;p++){let f=a.getX(m+p),x=a.getX(m+(p+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,x),Vu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Vu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Nt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Vu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function ba(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eu:r=e,a=2*t-i;break;case tu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:o=e,l=2*i-t;break;case tu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(i-t)/(s-t),y=m*m,p=y*m,f=-d*p+2*d*y-d*m,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,_=(-1-g)*p+(1.5+g)*y+.5*m,T=g*p-g*y;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+x*o[c+C]+_*o[l+C]+T*o[u+C];return r}},rc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ac=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,g=u+i;for(let m=0;m!==i;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[g+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let g=0;g!==i;++g)t[d+g]=t[u+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Aa;var ns=class extends In{};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ta;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends In{};oc.prototype.ValueTypeName="color";var lc=class extends In{};lc.prototype.ValueTypeName="number";var cc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)et.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cr=class extends In{InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.DefaultInterpolation=Aa;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends In{};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ta;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends In{};hc.prototype.ValueTypeName="vector";var uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],m=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return m}return null}}},pv=new uc,dc=class{constructor(e){this.manager=e!==void 0?e:pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends Ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vc="\\[\\]\\.:\\/",mv=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",gv="[^"+vc.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",xc),_v=/(WCOD+)?/.source.replace("WCOD",gv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),Sv=new RegExp("^"+yv+_v+vv+xv+"$"),Mv=["material","materials","bones","map"],fc=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){let t=Sv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=fc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YS=new Float32Array(1);var Vn=class extends ic{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ya=class{constructor(e,t,i=0,s=1/0){this.ray=new Fa(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return pc(e,this,i,t),i.sort(Gu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)pc(e[s],this,i,t);return i.sort(Gu),i}};function Gu(n,e){return n.distance-e.distance}function pc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)pc(s[r],e,t,!0)}}var Wu=new w,Ea=new w,$a=class{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Wu.subVectors(e,this.start),Ea.subVectors(this.end,this.start);let i=Ea.dot(Ea),r=Ea.dot(Wu)/i;return t&&(r=Gt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var pd=new Jt,ja=new w,Qa=class extends $s{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Nt(e,3)),this.setAttribute("uv",new Nt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Vn(t,6,1);return this.setAttribute("instanceStart",new Kt(i,3,0)),this.setAttribute("instanceEnd",new Kt(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Vn(t,6,1);return this.setAttribute("instanceColorStart",new Kt(i,3,0)),this.setAttribute("instanceColorEnd",new Kt(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new qs(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),pd.setFromBufferAttribute(t),this.boundingBox.union(pd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ja.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ja)),ja.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ja));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ke(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};xt.line={uniforms:ss.merge([ae.common,ae.fog,ae.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var eo=class extends tn{constructor(e){super({type:"LineMaterial",uniforms:ss.clone(xt.line.uniforms),vertexShader:xt.line.vertexShader,fragmentShader:xt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var md=new w,gd=new w,Ot=new gt,Ft=new gt,Gn=new gt,Sc=new w,Mc=new St,Bt=new $a,yd=new w,to=new Jt,no=new hn,Wn=new gt,Xn,rs;function _d(n,e,t){return Wn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Wn.multiplyScalar(1/Wn.w),Wn.x=rs/t.width,Wn.y=rs/t.height,Wn.applyMatrix4(n.projectionMatrixInverse),Wn.multiplyScalar(1/Wn.w),Math.abs(Math.max(Wn.x,Wn.y))}function Ev(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Bt.start.fromBufferAttribute(s,a),Bt.end.fromBufferAttribute(r,a),Bt.applyMatrix4(t);let c=new w,h=new w;Xn.distanceSqToSegment(Bt.start,Bt.end,h,c),h.distanceTo(c)<rs*.5&&e.push({point:h,pointOnLine:c,distance:Xn.origin.distanceTo(h),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function wv(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-e.near;Xn.at(1,Gn),Gn.w=1,Gn.applyMatrix4(e.matrixWorldInverse),Gn.applyMatrix4(i),Gn.multiplyScalar(1/Gn.w),Gn.x*=r.x/2,Gn.y*=r.y/2,Gn.z=0,Sc.copy(Gn),Mc.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,g=h;d<g;d++){if(Ot.fromBufferAttribute(l,d),Ft.fromBufferAttribute(c,d),Ot.w=1,Ft.w=1,Ot.applyMatrix4(Mc),Ft.applyMatrix4(Mc),Ot.z>u&&Ft.z>u)continue;if(Ot.z>u){let _=Ot.z-Ft.z,T=(Ot.z-u)/_;Ot.lerp(Ft,T)}else if(Ft.z>u){let _=Ft.z-Ot.z,T=(Ft.z-u)/_;Ft.lerp(Ot,T)}Ot.applyMatrix4(i),Ft.applyMatrix4(i),Ot.multiplyScalar(1/Ot.w),Ft.multiplyScalar(1/Ft.w),Ot.x*=r.x/2,Ot.y*=r.y/2,Ft.x*=r.x/2,Ft.y*=r.y/2,Bt.start.copy(Ot),Bt.start.z=0,Bt.end.copy(Ft),Bt.end.z=0;let y=Bt.closestPointToPointParameter(Sc,!0);Bt.at(y,yd);let p=Je.lerp(Ot.z,Ft.z,y),f=p>=-1&&p<=1,x=Sc.distanceTo(yd)<rs*.5;if(f&&x){Bt.start.fromBufferAttribute(l,d),Bt.end.fromBufferAttribute(c,d),Bt.start.applyMatrix4(o),Bt.end.applyMatrix4(o);let _=new w,T=new w;Xn.distanceSqToSegment(Bt.start,Bt.end,T,_),t.push({point:T,pointOnLine:_,distance:Xn.origin.distanceTo(T),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var Rr=class extends vn{constructor(e=new Qa,t=new eo({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)md.fromBufferAttribute(t,o),gd.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+md.distanceTo(gd);let r=new Vn(s,2,1);return e.setAttribute("instanceDistanceStart",new Kt(r,1,0)),e.setAttribute("instanceDistanceEnd",new Kt(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Xn=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;rs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),no.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=rs*.5;else{let u=Math.max(s.near,no.distanceToPoint(Xn.origin));c=_d(s,u,l.resolution)}if(no.radius+=c,Xn.intersectsSphere(no)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),to.copy(a.boundingBox).applyMatrix4(o);let h;if(i)h=rs*.5;else{let u=Math.max(s.near,to.distanceToPoint(Xn.origin));h=_d(s,u,l.resolution)}to.expandByScalar(h),Xn.intersectsBox(to)!==!1&&(i?Ev(this,t):wv(this,s,t))}};var vd=new Jt,io=new w,Pr=class extends $s{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Nt(e,3)),this.setAttribute("uv",new Nt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Vn(t,6,1);return this.setAttribute("instanceStart",new Kt(i,3,0)),this.setAttribute("instanceEnd",new Kt(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Vn(t,6,1);return this.setAttribute("instanceColorStart",new Kt(i,3,0)),this.setAttribute("instanceColorEnd",new Kt(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new qs(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),vd.setFromBufferAttribute(t),this.boundingBox.union(vd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)io.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(io)),io.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(io));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ke(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};xt.line={uniforms:ss.merge([ae.common,ae.fog,ae.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var so=class extends tn{constructor(e){super({type:"LineMaterial",uniforms:ss.clone(xt.line.uniforms),vertexShader:xt.line.vertexShader,fragmentShader:xt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var xd="#FFFFFF",Sd=[{name:"White",hex:"#FFFFFF"},{name:"Light Grey",hex:"#EBEBEB"},{name:"Black",hex:"#000000"},{name:"Material Blue",hex:"#006DFF"},{name:"Material Electric Violet",hex:"#7E00FF"},{name:"Material Hot Magenta",hex:"#F902A5"},{name:"Material Signal Red",hex:"#EB3328"},{name:"Material Tangerine",hex:"#F08F35"},{name:"Material Saffron",hex:"#F8CE47"},{name:"Material Acid Yellow",hex:"#E6E938"},{name:"Material Aqua Mint",hex:"#02FBCA"}],Md=[{id:"blue",name:"Material Blue",hex:"#006DFF"},{id:"electric-violet",name:"Material Electric Violet",hex:"#7E00FF"},{id:"hot-magenta",name:"Material Hot Magenta",hex:"#F902A5"},{id:"signal-red",name:"Material Signal Red",hex:"#EB3328"},{id:"tangerine",name:"Material Tangerine",hex:"#F08F35"},{id:"saffron",name:"Material Saffron",hex:"#F8CE47"},{id:"acid-yellow",name:"Material Acid Yellow",hex:"#E6E938"},{id:"aqua-mint",name:"Material Aqua Mint",hex:"#02FBCA"}],bc=[{id:"blue-mint",name:"Material Blue Mint",a:"#006DFF",b:"#02FBCA"},{id:"violet-mint",name:"Material Violet Mint",a:"#7E00FF",b:"#02FBCA"},{id:"magenta-saffron",name:"Material Magenta Saffron",a:"#F902A5",b:"#F8CE47"},{id:"vermilion-yellow",name:"Material Vermilion Yellow",a:"#EB3328",b:"#E6E938"},{id:"violet-magenta",name:"Material Violet Magenta",a:"#7E00FF",b:"#F902A5"},{id:"mint-yellow",name:"Material Mint Yellow",a:"#02FBCA",b:"#E6E938"}],bd={aspect:16/9},jt={px:6,linkPx:3,basis:1080},Dn={echoBase:.24,falloff:1,nearMin:.45,headOpacity:.85,spacing:.04},Js={posX:.5,posY:.5,count:1,spacing:1,behaviour:"independent",reverse:!1,lineColor:"category",echoLength:160,echoDensity:2.5,echoOpacity:1,colorShift:.7,distanceFade:2.6,air:.6},Lr=[{id:"moving",motion:"layers",gradient:"violet-mint",flip:!0,camera:"low",fit:1,colors:["#02FBCA","#02FBCA","#7E00FF"],stops:[0,.75,1],name:{ko:"\uC601\uC0C1\xB7\uC0AC\uC6B4\uB4DC",en:"Moving Image & Sound"},types:{ko:"\uD544\uB984 \xB7 \uC2AC\uB77C\uC774\uB4DC \xB7 \uB2E8\uCC44\uB110 \uBE44\uB514\uC624 \xB7 \uB2E4\uCC44\uB110 \uBE44\uB514\uC624 \uC124\uCE58 \xB7 \uC0AC\uC6B4\uB4DC \uC544\uD2B8",en:"Film \xB7 Slide \xB7 Single-channel video \xB7 Multi-channel installation \xB7 Sound art"},basis:{ko:"\uC601\uC0C1 \uD30C\uC77C\xB7\uD544\uB984 + \uC7AC\uC0DD \uC7A5\uCE58",en:"Video file or film + playback device"},shape:{ko:"\uACF5\uAC04\uC5D0\uC11C \uD3BC\uCCD0\uC9C0\uB294 \uB2E4\uC591\uD55C \uC2A4\uD06C\uB9B0",en:"Many screens unfolding in space"},rule:{ko:"\uC5EC\uB7EC \uD06C\uAE30\uC758 \uC2A4\uD06C\uB9B0\uC774 \uACF5\uAC04\uC744 \uC62E\uACA8 \uB2E4\uB2C8\uBA70 \uC124\uCE58\uB418\uACE0, \uAE30\uB85D\uBB3C\uC740 \uB808\uC774\uC5B4\uB85C \uC313\uC778\uB2E4",en:"Screens of many sizes move through the space and are installed; records stack up as layers"},ref:{ko:"\uC7AC\uC0DD\uB418\uB294 \uC2A4\uD06C\uB9B0\uACFC \uD750\uB974\uB294 \uC2DC\uAC04",en:"A playing screen and running time"},defaults:{...Js,layers:6,stackGap:1,size:1,colorShift:.8,echoLength:14,echoDensity:2.5,duration:1.1,interval:1,swing:55,path:"curve",quant:0,screenW:1,screenH:1,screenD:.04,startW:.55,startH:.55,startD:.55}},{id:"software",motion:"subpix",gradient:"blue-mint",camera:"orbit",fit:.75,colors:["#006DFF","#006DFF","#02FBCA"],stops:[0,.6,1],name:{ko:"\uC18C\uD504\uD2B8\uC6E8\uC5B4 \uAE30\uBC18",en:"Software-based Art"},types:{ko:"\uC18C\uD504\uD2B8\uC6E8\uC5B4\xB7\uC0DD\uC131\uD615 \xB7 AI \uAE30\uBC18 \xB7 \uC778\uD130\uB799\uD2F0\uBE0C\xB7\uC13C\uC11C \xB7 \uAC8C\uC784 \uC544\uD2B8 \xB7 \uBAB0\uC785\uD615 XR",en:"Software / generative \xB7 AI-based \xB7 Interactive / sensor \xB7 Game art \xB7 Immersive XR"},basis:{ko:"\uCF54\uB4DC + \uC2E4\uD589 \uD658\uACBD",en:"Code + runtime environment"},shape:{ko:"\uD654\uBA74\uC744 \uC774\uB8E8\uB294 \uAC00\uC7A5 \uC791\uC740 \uBE5B\uC758 \uC810(\uC11C\uBE0C\uD53D\uC140) \uBC30\uC5F4",en:"The arrays of tiny dots of light (sub-pixels) a screen is made of"},rule:{ko:"TV\xB7PC\xB7LCD \uD654\uBA74\uC758 \uD53D\uC140\uC774 \uD328\uD134\uC744 \uC774\uB8E8\uACE0, \uD654\uBA74\uC774 \uC804\uD658\uB418\uAC70\uB098 \uAEBC\uC9C0\uACE0 \uCF1C\uC9C8 \uB54C \uBB3C\uACB0, \uAC00\uC6B4\uB370\uC5D0\uC11C \uAC00\uC7A5\uC790\uB9AC, \uC704\uC5D0\uC11C \uC544\uB798\uC758 \uBC29\uC2DD\uC73C\uB85C \uBC14\uB010\uB2E4",en:"The pixels of TV, PC and LCD screens form a pattern; when the screen changes or turns off and on, they change as a wave, from the centre to the edges, or from top to bottom"},ref:{ko:"\uB514\uC2A4\uD50C\uB808\uC774 \uC11C\uBE0C\uD53D\uC140 \uAD6C\uC870: \uC2AC\uB86F \uB9C8\uC2A4\uD06C(TV CRT), \uC100\uB3C4 \uB9C8\uC2A4\uD06C(PC CRT), XO-1 LCD, \uC2A4\uD2B8\uB77C\uC774\uD504 LCD",en:"Display sub-pixel layouts: slot mask (TV CRT), shadow mask (PC CRT), XO-1 LCD, stripe LCD"},defaults:{...Js,transition:"wave",cols:10,size:1,hold:1.6,duration:.9,colorShift:1,air:.4}},{id:"network",motion:"net",gradient:"mint-yellow",camera:"orbit",fit:1,colors:["#F8CE47","#E6E938","#02FBCA"],stops:[0,.45,1],name:{ko:"\uB124\uD2B8\uC6CC\uD06C \uAE30\uBC18",en:"Network-based Art"},types:{ko:"\uB137 \uC544\uD2B8\xB7\uC6F9 \xB7 \uBE14\uB85D\uCCB4\uC778\xB7NFT \xB7 \uB85C\uCEE4\uD2F0\uBE0C\xB7\uBAA8\uBC14\uC77C",en:"Net art / web \xB7 Blockchain / NFT \xB7 Locative / mobile"},basis:{ko:"\uC11C\uBC84 + \uBE0C\uB77C\uC6B0\uC800 + \uB124\uD2B8\uC6CC\uD06C",en:"Server + browser + network"},shape:{ko:"\uD654\uBA74\uC744 \uAC00\uB4DD \uCC44\uC6B4 \uC785\uCCB4 \uC2ED\uC790(\uB178\uB4DC) \uACA9\uC790",en:"A block of 3D crosses (nodes) filling the frame"},rule:{ko:"\uC120\uC774 XYZ\uCD95\uC744 \uAE30\uC900\uC73C\uB85C \uD68C\uC804\uD558\uBA70 \uC5F0\uACB0\uB418\uACE0 \uB5A8\uC5B4\uC838 \uB098\uAC00\uB2E4\uAC00, \uBAA8\uB450 \uB9CC\uB098 \uD558\uB098\uC758 \uC815\uC721\uBA74\uCCB4 \uACA9\uC790 \uACF5\uAC04\uC744 \uC774\uB8EC \uB4A4 \uB2E4\uC2DC \uD769\uC5B4\uC9C4\uB2E4",en:"Lines turn about the X, Y and Z axes, joining and breaking apart, until they all meet in one cubic grid, then scatter again"},ref:{ko:"\uB178\uB4DC\uC640 \uB9C1\uD06C\uAC00 \uC5F0\uACB0\uB418\uACE0 \uB04A\uC5B4\uC9C0\uB294 \uB124\uD2B8\uC6CC\uD06C \uC0C1\uD0DC",en:"A network whose nodes and links connect and drop"},defaults:{...Js,crossCols:4,spread:1,gap:.45,packets:2,duration:2.6,turnRate:.2,echoLength:5,echoDensity:2,colorShift:1,air:.25}},{id:"light",motion:"neon",gradient:"vermilion-yellow",camera:"orbit",fit:.85,name:{ko:"\uB77C\uC774\uD2B8\xB7\uD0A4\uB124\uD2F1",en:"Light & Kinetic Art"},types:{ko:"\uB77C\uC774\uD2B8 \uC544\uD2B8 \xB7 \uD0A4\uB124\uD2F1\xB7\uB85C\uBCF4\uD2F1 \xB7 \uD640\uB85C\uADF8\uB7A8\xB7\uAD11\uD559",en:"Light art \xB7 Kinetic / robotic \xB7 Hologram / optical"},basis:{ko:"\uAD11\uC6D0 + \uC804\uAE30\xB7\uAE30\uACC4 \uC7A5\uCE58",en:"Light source + electrical or mechanical device"},shape:{ko:"\uC740\uC740\uD558\uAC8C \uBC88\uC9C0\uB294 \uBE5B\uC758 \uC120(\uAD11\uC6D0 \uD29C\uBE0C)",en:"Tubes of light with a soft glow"},rule:{ko:"\uBE5B\uB098\uB294 \uB9C9\uB300\uAC00 \uACF5\uC911\uC758 \uBAA8\uBE4C\uCC98\uB7FC \uC5EC\uB7EC \uAE30\uC6B8\uAE30\uB85C \uD68C\uC804\uD55C\uB2E4",en:"Glowing bars turn at many tilts, like a mobile in the air"},ref:{ko:"\uD615\uAD11\uB4F1\xB7\uB124\uC628 \uD29C\uBE0C \uC124\uCE58, \uACF5\uC911\uC5D0 \uB9E4\uB2EC\uB824 \uC6C0\uC9C1\uC774\uB294 \uD0A4\uB124\uD2F1 \uC870\uAC01",en:"Fluorescent and neon tube installations, kinetic sculptures hanging in the air"},defaults:{...Js,count:3,spacing:1,length:.85,spin:1,tilt:22,duration:3,glow:1,echoLength:90,echoDensity:1.4,echoOpacity:1,colorShift:.9}},{id:"performance",motion:"dance",gradient:"magenta-saffron",camera:"orbit",fit:.8,name:{ko:"\uD37C\uD3EC\uBA3C\uC2A4",en:"Performance"},types:{ko:"\uBBF8\uB514\uC5B4 \uD37C\uD3EC\uBA3C\uC2A4",en:"Media performance"},basis:{ko:"\uC9C0\uC2DC\uBB38 + \uC218\uD589\uC790 + \uBBF8\uB514\uC5B4 \uC694\uC18C",en:"Score + performer + media"},shape:{ko:"\uD37C\uD3EC\uBA38\uC758 \uC6C0\uC9C1\uC784\uC744 \uD45C\uD604\uD558\uB294 \uC120\uD615",en:"Line forms that trace the performers\u2019 movement"},rule:{ko:"\uC120\uC774 \uBAB8\uC9D3\uCC98\uB7FC \uBD80\uB4DC\uB7FD\uAC8C \uBB34\uB300\uB97C \uC6C0\uC9C1\uC774\uBA70, \uCE90\uB17C\xB7\uC720\uB2C8\uC98C\xB7\uBBF8\uB7EC\uC758 \uC138 \uBC29\uC2DD\uC73C\uB85C \uD568\uAED8 \uC6C0\uC9C1\uC778\uB2E4",en:"Lines move softly across the stage like gestures, together in three ways: canon, unison and mirror"},ref:{ko:"\uBAA8\uC158 \uCEA1\uCC98\uC758 \uC6C0\uC9C1\uC784 \uADA4\uC801(Ghostcatching), \uB85C\uC774 \uD480\uB7EC\uC758 \uC11C\uD39C\uD0C0\uC778 \uB304\uC2A4, \uB77C\uBC18\uC758 \uD2B8\uB808\uC774\uC2A4 \uD3FC, \uCEE4\uB2DD\uD584\uC758 \uBB34\uB300 \uACF5\uAC04",en:"Motion-capture trails (Ghostcatching), Lo\xEFe Fuller\u2019s Serpentine Dance, Laban\u2019s trace forms, Cunningham\u2019s stage space"},defaults:{...Js,count:4,behaviour:"canon",bpm:84,accent:0,amplitude:1.2,twist:.4,spread:1,ribbon:11,ribbonWidth:1,strands:4,echoOpacity:1,colorShift:.8,air:.5}},{id:"digital",motion:"turn",gradient:"violet-magenta",camera:"orbit",fit:1,colors:["#7E00FF","#7E00FF","#F902A5"],stops:[0,.45,1],name:{ko:"\uB514\uC9C0\uD138 \uC774\uBBF8\uC9C0",en:"Digital Image"},types:{ko:"\uB514\uC9C0\uD138 \uC774\uBBF8\uC9C0 \xB7 \uB514\uC9C0\uD138 \uADF8\uB798\uD53D",en:"Digital image \xB7 Digital graphic"},basis:{ko:"\uCD9C\uB825\uBB3C\xB7\uC2E4\uBB3C + \uC6D0\uBCF8 \uB514\uC9C0\uD138 \uD30C\uC77C",en:"Print or object + source digital file"},shape:{ko:"\uD06C\uAE30\uAC00 \uBC14\uB00C\uB294 \uD3C9\uBA74 \uC0AC\uAC01\uD615",en:"A flat rectangle that changes size"},rule:{ko:"\uD3C9\uBA74 \uC774\uBBF8\uC9C0\uAC00 \uC313\uC5EC \uC785\uCCB4\uAC00 \uB418\uACE0, \uB2E4\uC2DC \uD3C9\uBA74\uC73C\uB85C \uB3CC\uC544\uAC04\uB2E4",en:"A flat image stacks up into a solid, then returns to flat"},ref:{ko:"\uC774\uBBF8\uC9C0\uB97C \uC774\uB8E8\uB294 \uB808\uC774\uC5B4, \uD3C9\uBA74\uACFC \uC785\uCCB4\uB97C \uC624\uAC00\uB294 \uB514\uC9C0\uD138 \uC774\uBBF8\uC9C0",en:"The layers an image is made of; digital images moving between flat and solid"},defaults:{...Js,count:1,aspect:"mix",steps:4,duration:.9,interval:.9,layers:21,boldEvery:5,thinAlpha:.25,stackGap:1,size:1,echoLength:48,echoDensity:8,colorShift:.8}}],as={web:[1920,1080],uhd:[3840,2160],square:[1080,1080],portrait:[1080,1920]};var ro={en:{play:"Play",pause:"Pause",replay:"Replay",locked:"Locked",categories:"Media Categories",categoryInfo:"Category",categorySettings:"Category Settings",placement:"Placement",color:"Color",motion:"Motion",screenShape:"Screen Shape",startShape:"Start Shape",echoes:"Echoes",global:"Global",camera:"Camera",export:"Export",descCategories:"Click a category to show its graphic.",descCategoryInfo:"Shows the graphic motif.",descPlacement:"Click the canvas to start the selected category from that spot.",descColor:"Colour is fixed to the category gradient. You can reverse it or switch to white lines.",descMotion:"Settings for this category\u2019s motion rule.",descScreenShape:"Width, height and depth of the screen.",descStartShape:"Size of the box the screen starts from. Equal values make a cube.",descEchoes:"Length and strength of the trail behind each screen.",descGlobal:"How fast the graphics move, and the background colour.",descCamera:"Sets the camera movement and distance.",descExport:"Save as PNG, MP4 or SVG. High quality renders every frame, so nothing drops.",editing:"Editing",infoTypes:"Types",infoBasis:"Exists as",infoColor:"Colour",infoShape:"Shape",infoRule:"Rule",infoRef:"Taken from",degree:"Links per Node",packets:"Signals",hopTime:"Time per Hop",rule:"Rule",ruleLife:"Game of Life (generative)",ruleBlocks:"Block game",cols:"Grid Columns",tick:"Step Time",history:"Block Trail",layerDepth:"Block Gap",voxel:"3D Cells",gridSize:"Screen Size",performers:"Performers",performerSpacing:"Box Spacing",speed:"Speed",bones:"Body Lines",plates:"Plates",formats:"Format Changes",plateSize:"Plate Size",layoutSpread:"Layout Range",moveTime:"Change Time",cropMarks:"Crop Marks",descGrid:"The program: its rule, grid and how fast it ticks.",descHistory:"How many earlier blocks stay behind, and how far apart.",resetView:"Reset View",segments:"Joints",armThickness:"Box Thickness",descNet:"The cube of crosses and the signals that pass through it.",descTrail:"Length and strength of the trails.",descBody:"The box walks end over end: the end that moved becomes the pivot.",stackTwist:"Turn per Layer",boxDepth:"Box Depth",descTurn:"How many layers stack up and how deep the box gets (1\xD7 = a square becomes a cube). The sheet always turns at the same speed, so still frames match.",boldEvery:"Bold Line Every",thinAlpha:"Thin Line Strength",layerCount:"Layers",stackGap:"Stack Gap",descLayers:"How many layers and how far apart they sit on the diagonal. The screens always move at the same speed, so still frames match.",descFormat:"The sheets\u2019 aspect ratio, how small they get compared with the largest (1:8 = one eighth the length), and how fast they change.",crossCols:"Rows of Crosses",fieldSize:"Field Size",gap:"Arm Length",signals:"Signals",waveTime:"Wave Speed",turnRate:"Turning Crosses",formationTime:"Time per Formation",stageSize:"Stage Size",performerSize:"Square Size",sway:"Sway",smallest:"Smallest Size",aspect:"Aspect Ratio",aspectMix:"Mixed",cutTime:"Change Time",ruleFill:"Fill and drop out",boxLength:"Box Length",swingRange:"Swing Angle",stepTime:"Time per Swing",descMotionOf:"Adjusts how {name} moves.",flipped:"reversed",air:"Atmosphere",mode:"Mode",canon:"Canon",unison:"Unison",mirror:"Mirror",bpm:"Tempo (BPM)",accent:"Beat Accent",figureSize:"Figure Size",ribbon:"Line Length (beats)",ribbonWidth:"Line Width",strands:"Lines per Side",descDance:"One line form per performer. No set track: a free path made of slow, overlapping swings of different lengths, moving this way and that. It hardly ever repeats, and every bend stays wide and soft.",descRibbon:"The line form each performer leaves behind.",danceSize:"Size",ribbonLen:"Length",ribbonW:"Width",glow:"Glow",swingTilt:"Swing",turnSpeed:"Turn Speed",cycleTime:"Cycle Time",descNeon:"Tubes of light hanging in the air: each turns slowly, swings and floats.",descGlow:"How far the light spreads, and the trail of light it leaves.",pixels:"Pixels Across",hold:"Hold",pixelSize:"Dot Size",descSubpix:"The screen\u2019s dots change layout in order: TV CRT \u2192 PC CRT \u2192 XO-1 LCD \u2192 LCD, then loop.",descTone:"The three colours of the dots, from the category gradient.",transition:"Change Style",trWave:"Wave",trRadial:"Centre \u2194 Edge",trVertical:"Top \u2194 Bottom",movers:"Access Points",range:"Range",moverSpeed:"Wander Time",moverSize:"Point Size",crossSize:"Node Size",descNodes:"Circles move through a field of + nodes. Nodes in range link up and become circles; out of range they turn back into +.",jointSize:"Joint Dot Size",emptyTitle:"Choose a media category",emptyBody:"Choose one of the six categories on the left to draw its graphic.",positionX:"Position X",positionY:"Position Y",toCenter:"Back to Center",count:"Screen Count",spacing:"Screen Spacing",behaviour:"Behaviour",reverse:"Reverse Gradient",lineColor:"Line Color",lcCategory:"Category gradient",lcWhite:"White",lcBlack:"Black",duration:"Duration",interval:"Pause",swing:"Swing Angle",path:"Path",quant:"Quantize Angles",steps:"Steps per Move",nodes:"Node Count",spread:"Node Spread",nodeSize:"Node Size",links:"Show Links",length:"Line Length",spin:"Turns per Cycle",tilt:"Tilt Angle",lightCount:"Line Count",lightSpacing:"Line Spacing",amplitude:"Movement Size",breath:"Breathing",layers:"Layer Count",layerGap:"Layer Gap",twist:"Twist (body turns)",layerW:"Layer Width",layerD:"Layer Depth",buildTime:"Build Time",screenW:"Screen Width",screenH:"Screen Height",screenD:"Screen Depth",startW:"Start Width",startH:"Start Height",startD:"Start Depth",echoLength:"Echo Length",echoDensity:"Echo Density",echoOpacity:"Echo Opacity",colorShift:"Color Shift",distanceFade:"Distance Fade",lineThickness:"Line Thickness",backgroundColor:"Background Color",motionTemplate:"Motion Template",cameraDistance:"Camera Distance",returnToFront:"Return to Front",panX:"Pan X",panY:"Pan Y",exportLoop:"Loop Video",motionSpeed:"Motion Speed",panel:"Panel",resetAll:"Start over",zoomFit:"Fit",fullscreen:"Full screen",exportSize:"Export Size",exportDuration:"Export Duration",exportQuality:"Quality",qStandard:"Standard",qHigh:"High",qMax:"Maximum",exportPng:"Export PNG",exportMp4:"Export MP4",exportSvg:"Export SVG",independent:"Independent",sync:"Synchronized",sequential:"Sequential",straight:"Straight",curve:"Curve",off:"Off",low:"Low Angle",side:"Side View",orbit:"Orbit",fly:"Fly Through",front:"Front",web:"Web 1080p",uhd:"4K",square:"Square 1080",portrait:"Portrait 1080\xD71920",exporting:"Exporting\u2026",exported:"Exported",mp4Fallback:"MP4 isn't supported in this browser. Saved as WebM.",vp9Note:"Saved as MP4 (VP9) because this browser can't encode H.264. Open it in Chrome or VLC.",exportFailed:"Export stopped. Try a smaller size or Standard quality.",nothingToExport:"Choose a category first.",keys:"Space Play \xB7 R Replay \xB7 C Camera \xB7 Drag to look around \xB7 Scroll, pinch or + \u2212 to zoom \xB7 0 Fit \xB7 Click to place"},ko:{play:"\uC7AC\uC0DD",pause:"\uC77C\uC2DC\uC815\uC9C0",replay:"\uB2E4\uC2DC \uC7AC\uC0DD",locked:"\uACE0\uC815",categories:"\uB300\uBC94\uC8FC",categoryInfo:"\uBC94\uC8FC \uC815\uC758",categorySettings:"\uBC94\uC8FC \uC124\uC815",placement:"\uC0DD\uC131 \uC704\uCE58",color:"\uC0C9",motion:"\uC6C0\uC9C1\uC784",screenShape:"\uC2A4\uD06C\uB9B0 \uBAA8\uC591",startShape:"\uC2DC\uC791 \uB3C4\uD615",echoes:"\uC794\uC0C1",global:"\uC804\uC5ED",camera:"\uCE74\uBA54\uB77C",export:"\uB0B4\uBCF4\uB0B4\uAE30",descCategories:"\uD074\uB9AD \uC2DC \uAC01 \uBC94\uC8FC\uC758 \uADF8\uB798\uD53D\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.",descCategoryInfo:"\uADF8\uB798\uD53D \uBAA8\uD2F0\uD504\uB97C \uBCF4\uC5EC\uC90D\uB2C8\uB2E4.",descPlacement:"\uCE94\uBC84\uC2A4\uB97C \uD074\uB9AD\uD558\uBA74 \uD3B8\uC9D1 \uC911\uC778 \uBC94\uC8FC\uAC00 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uC2DC\uC791\uD569\uB2C8\uB2E4.",descColor:"\uC0C9\uC740 \uBC94\uC8FC\uC758 \uADF8\uB77C\uB370\uC774\uC158\uC73C\uB85C \uC815\uD574\uC9D1\uB2C8\uB2E4. \uBC29\uD5A5\uC744 \uB4A4\uC9D1\uAC70\uB098 \uD770 \uC120\uC73C\uB85C \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",descMotion:"\uC774 \uBC94\uC8FC\uC758 \uC6C0\uC9C1\uC784 \uADDC\uCE59\uC744 \uC870\uC808\uD569\uB2C8\uB2E4.",descScreenShape:"\uC2A4\uD06C\uB9B0\uC758 \uAC00\uB85C\xB7\uC138\uB85C\xB7\uB450\uAED8\uB97C \uC815\uD569\uB2C8\uB2E4.",descStartShape:"\uC2A4\uD06C\uB9B0\uC774 \uC2DC\uC791\uD558\uB294 \uC0C1\uC790\uC758 \uD06C\uAE30\uC785\uB2C8\uB2E4. \uC138 \uAC12\uC774 \uAC19\uC73C\uBA74 \uC815\uC721\uBA74\uCCB4\uC785\uB2C8\uB2E4.",descEchoes:"\uC2A4\uD06C\uB9B0 \uB4A4\uC5D0 \uB0A8\uB294 \uC794\uC0C1\uC758 \uAE38\uC774\uC640 \uC9C4\uD558\uAE30\uB97C \uC815\uD569\uB2C8\uB2E4.",descGlobal:"\uADF8\uB798\uD53D\uC774 \uC6C0\uC9C1\uC774\uB294 \uC18D\uB3C4\uC640 \uBC30\uACBD\uC0C9\uC744 \uC815\uD569\uB2C8\uB2E4.",descCamera:"\uCE74\uBA54\uB77C \uC6C0\uC9C1\uC784\uACFC \uAC70\uB9AC\uB97C \uC815\uD569\uB2C8\uB2E4.",descExport:"PNG, MP4, SVG\uB85C \uC800\uC7A5\uD569\uB2C8\uB2E4. \uACE0\uD654\uC9C8\uC740 \uD504\uB808\uC784\uC744 \uD558\uB098\uC529 \uADF8\uB824 \uB04A\uAE40 \uC5C6\uC774 \uC800\uC7A5\uD569\uB2C8\uB2E4.",editing:"\uD3B8\uC9D1 \uC911",infoTypes:"\uC720\uD615",infoBasis:"\uC874\uC7AC \uC870\uAC74",infoColor:"\uC0C9",infoShape:"\uBAA8\uC591",infoRule:"\uADDC\uCE59",infoRef:"\uAC00\uC838\uC628 \uC9C0\uC810",degree:"\uB178\uB4DC\uB2F9 \uC5F0\uACB0 \uC218",packets:"\uC2E0\uD638 \uAC1C\uC218",hopTime:"\uD55C \uCE78 \uC774\uB3D9 \uC2DC\uAC04",rule:"\uADDC\uCE59",ruleLife:"\uC0DD\uBA85 \uAC8C\uC784 (\uC0DD\uC131 \uADDC\uCE59)",ruleBlocks:"\uBE14\uB85D \uAC8C\uC784",cols:"\uACA9\uC790 \uCE78 \uC218",tick:"\uD55C \uBC88 \uBC14\uB00C\uB294 \uC2DC\uAC04",history:"\uBE14\uB7ED \uD45C\uC2DC",layerDepth:"\uBE14\uB7ED \uAC04\uACA9",voxel:"\uC785\uCCB4 \uC140",gridSize:"\uD654\uBA74 \uD06C\uAE30",performers:"\uD37C\uD3EC\uBA38 \uC218",performerSpacing:"\uC0C1\uC790 \uAC04\uACA9",speed:"\uC18D\uB3C4",bones:"\uBAB8 \uC5F0\uACB0\uC120",plates:"\uD310 \uAC1C\uC218",formats:"\uD310\uD615 \uBCC0\uD654 \uC218",plateSize:"\uD310 \uD06C\uAE30",layoutSpread:"\uBC30\uCE58 \uBC94\uC704",moveTime:"\uBC14\uB00C\uB294 \uC2DC\uAC04",cropMarks:"\uC7AC\uB2E8\uC120 \uD45C\uC2DC",descGrid:"\uD504\uB85C\uADF8\uB7A8\uC758 \uADDC\uCE59, \uACA9\uC790, \uD2F1 \uC18D\uB3C4\uB97C \uC815\uD569\uB2C8\uB2E4.",descHistory:"\uC9C0\uB098\uAC04 \uBE14\uB7ED\uC744 \uBA87 \uACB9\uAE4C\uC9C0, \uC5BC\uB9C8\uB098 \uB5A8\uC5B4\uB728\uB824 \uB0A8\uAE38\uC9C0 \uC815\uD569\uB2C8\uB2E4.",resetView:"\uC2DC\uC810 \uCD08\uAE30\uD654",segments:"\uB9C8\uB514 \uC218",armThickness:"\uC0C1\uC790 \uB450\uAED8",descNet:"\uC2ED\uC790\uB85C \uB41C \uC785\uBC29\uCCB4\uC640 \uADF8 \uC548\uC744 \uC9C0\uB098\uAC00\uB294 \uC2E0\uD638\uB97C \uC815\uD569\uB2C8\uB2E4.",descTrail:"\uADA4\uC801\uC758 \uAE38\uC774\uC640 \uC9C4\uD558\uAE30\uB97C \uC815\uD569\uB2C8\uB2E4.",descBody:"\uC0C1\uC790\uAC00 \uB05D\uACFC \uB05D\uC744 \uBC88\uAC08\uC544 \uCD95\uC73C\uB85C \uC0BC\uC544 \uB118\uC5B4\uAC00\uBA70 \uC6C0\uC9C1\uC785\uB2C8\uB2E4.",stackTwist:"\uCE35\uB9C8\uB2E4 \uD68C\uC804",boxDepth:"\uC785\uCCB4 \uAE4A\uC774",descTurn:"\uC313\uC774\uB294 \uB808\uC774\uC5B4 \uC218\uC640 \uC785\uCCB4\uC758 \uAE4A\uC774(1\xD7 = \uC815\uC0AC\uAC01\uD615\uC774 \uC815\uC721\uBA74\uCCB4\uAC00 \uB428)\uB97C \uC815\uD569\uB2C8\uB2E4. \uD68C\uC804 \uC18D\uB3C4\uB294 \uACE0\uC815\uB418\uC5B4 \uC788\uC5B4 \uC5B4\uB290 \uC7A5\uBA74\uC744 \uC800\uC7A5\uD574\uB3C4 \uC794\uC0C1 \uAC04\uACA9\uC774 \uAC19\uC2B5\uB2C8\uB2E4.",boldEvery:"\uC9C4\uD55C \uC120 \uAC04\uACA9",thinAlpha:"\uC605\uC740 \uC120 \uC9C4\uD558\uAE30",layerCount:"\uB808\uC774\uC5B4 \uC218",stackGap:"\uC313\uC784 \uAC04\uACA9",descLayers:"\uB808\uC774\uC5B4 \uC218\uC640 \uB300\uAC01\uC120\uC73C\uB85C \uC313\uC778 \uAC04\uACA9\uC744 \uC815\uD569\uB2C8\uB2E4. \uD654\uBA74\uC774 \uC6C0\uC9C1\uC774\uB294 \uC18D\uB3C4\uB294 \uACE0\uC815\uB418\uC5B4 \uC788\uC5B4 \uC5B4\uB290 \uC7A5\uBA74\uC744 \uC800\uC7A5\uD574\uB3C4 \uC794\uC0C1 \uAC04\uACA9\uC774 \uAC19\uC2B5\uB2C8\uB2E4.",descFormat:"\uD310\uC758 \uBE44\uC728\uACFC, \uAC00\uC7A5 \uD070 \uD310\uC5D0 \uBE44\uD574 \uC5BC\uB9C8\uB098 \uC791\uC544\uC9C0\uB294\uC9C0(1:8 = \uAE38\uC774\uAC00 8\uBD84\uC758 1), \uD06C\uAE30\uAC00 \uBC14\uB00C\uB294 \uC18D\uB3C4\uB97C \uC815\uD569\uB2C8\uB2E4.",crossCols:"\uC2ED\uC790 \uC904 \uC218",fieldSize:"\uC804\uCCB4 \uD06C\uAE30",gap:"\uD314 \uAE38\uC774",signals:"\uC2E0\uD638 \uAC1C\uC218",waveTime:"\uD30C\uB3D9 \uC18D\uB3C4",turnRate:"\uB3C4\uB294 \uC2ED\uC790 \uBE44\uC728",formationTime:"\uB300\uD615 \uD558\uB098\uC758 \uC2DC\uAC04",stageSize:"\uBB34\uB300 \uD06C\uAE30",performerSize:"\uB124\uBAA8 \uD06C\uAE30",sway:"\uD754\uB4E4\uB9BC",smallest:"\uAC00\uC7A5 \uC791\uC740 \uD06C\uAE30",aspect:"\uBE44\uC728",aspectMix:"\uC5EC\uB7EC \uBE44\uC728 \uC11E\uAE30",cutTime:"\uBC14\uB00C\uB294 \uC2DC\uAC04",ruleFill:"\uCC44\uC6B0\uACE0 \uC0AC\uB77C\uC9C0\uAE30",boxLength:"\uC0C1\uC790 \uAE38\uC774",swingRange:"\uB118\uC5B4\uAC00\uB294 \uAC01\uB3C4",stepTime:"\uD55C \uBC88 \uB118\uC5B4\uAC00\uB294 \uC2DC\uAC04",descMotionOf:"{name}\uC758 \uC6C0\uC9C1\uC784\uC744 \uC870\uC808\uD569\uB2C8\uB2E4.",flipped:"\uC5ED\uBC29\uD5A5",air:"\uACF5\uAE30\uAC10",mode:"\uBC29\uC2DD",canon:"\uCE90\uB17C",unison:"\uC720\uB2C8\uC98C",mirror:"\uBBF8\uB7EC",bpm:"\uD15C\uD3EC (BPM)",accent:"\uBC15\uC790 \uAC15\uC138",figureSize:"\uB3D9\uC791 \uD06C\uAE30",ribbon:"\uC120 \uAE38\uC774 (\uBC15)",ribbonWidth:"\uC120 \uD3ED",strands:"\uD55C\uCABD \uC120 \uAC1C\uC218",descDance:"\uD37C\uD3EC\uBA38\uB9C8\uB2E4 \uC120 \uD558\uB098. \uC815\uD574\uC9C4 \uD2B8\uB799 \uC5C6\uC774, \uAE38\uC774\uAC00 \uC11C\uB85C \uB2E4\uB978 \uB290\uB9B0 \uD754\uB4E4\uB9BC\uC774 \uACB9\uCCD0 \uB9CC\uB4E0 \uC790\uC720\uB85C\uC6B4 \uACBD\uB85C\uB85C \uC5EC\uB7EC \uBC29\uD5A5\uC744 \uC624\uAC00\uBA70 \uC6C0\uC9C1\uC785\uB2C8\uB2E4. \uAC19\uC740 \uBAA8\uC591\uC740 \uAC70\uC758 \uBC18\uBCF5\uB418\uC9C0 \uC54A\uACE0, \uD718\uB294 \uACF3\uC740 \uC5B8\uC81C\uB098 \uD06C\uACE0 \uBD80\uB4DC\uB7FD\uC2B5\uB2C8\uB2E4.",descRibbon:"\uD37C\uD3EC\uBA38\uAC00 \uC9C0\uB098\uAC00\uBA70 \uB0A8\uAE30\uB294 \uC120\uD615\uC744 \uC815\uD569\uB2C8\uB2E4.",danceSize:"\uD06C\uAE30",ribbonLen:"\uAE38\uC774",ribbonW:"\uD3ED",glow:"\uBE5B \uBC88\uC9D0",swingTilt:"\uD754\uB4E4\uB9BC",turnSpeed:"\uD68C\uC804 \uC18D\uB3C4",cycleTime:"\uD55C \uC8FC\uAE30 \uC2DC\uAC04",descNeon:"\uACF5\uC911\uC5D0 \uB9E4\uB2EC\uB9B0 \uBE5B\uC758 \uC120\uC774 \uCC9C\uCC9C\uD788 \uB3CC\uACE0, \uD754\uB4E4\uB9AC\uACE0, \uB5A0\uC624\uB985\uB2C8\uB2E4.",descGlow:"\uBE5B\uC774 \uC5BC\uB9C8\uB098 \uBC88\uC9C8\uC9C0, \uC9C0\uB098\uAC04 \uC790\uB9AC\uC5D0 \uB0A8\uB294 \uBE5B\uC758 \uADA4\uC801\uC744 \uC815\uD569\uB2C8\uB2E4.",pixels:"\uAC00\uB85C \uD53D\uC140 \uC218",hold:"\uBA38\uBB34\uB294 \uC2DC\uAC04",pixelSize:"\uC810 \uD06C\uAE30",descSubpix:"\uD654\uBA74\uC758 \uC810 \uBC30\uC5F4\uC774 \uBE0C\uB77C\uC6B4\uAD00 TV \u2192 PC \uBAA8\uB2C8\uD130 \u2192 XO-1 LCD \u2192 LCD \uC21C\uC11C\uB85C \uBC14\uB00C\uBA70 \uBC18\uBCF5\uB429\uB2C8\uB2E4.",descTone:"\uC138 \uAC00\uC9C0 \uC810\uC758 \uC0C9\uC740 \uBC94\uC8FC \uADF8\uB77C\uB370\uC774\uC158\uC5D0\uC11C \uAC00\uC838\uC635\uB2C8\uB2E4.",transition:"\uBC14\uB00C\uB294 \uBC29\uC2DD",trWave:"\uBB3C\uACB0",trRadial:"\uAC00\uC6B4\uB370 \u2194 \uAC00\uC7A5\uC790\uB9AC",trVertical:"\uC704 \u2194 \uC544\uB798",movers:"\uC6C0\uC9C1\uC774\uB294 \uC6D0 \uAC1C\uC218",range:"\uC5F0\uACB0 \uBC94\uC704",moverSpeed:"\uC6C0\uC9C1\uC784 \uC2DC\uAC04",moverSize:"\uC6D0 \uD06C\uAE30",crossSize:"\uB178\uB4DC \uD06C\uAE30",descNodes:"\uC6D0\uC774 + \uB178\uB4DC \uC0AC\uC774\uB97C \uC6C0\uC9C1\uC785\uB2C8\uB2E4. \uBC94\uC704 \uC548\uC758 \uB178\uB4DC\uB294 \uC120\uC73C\uB85C \uC774\uC5B4\uC9C0\uBA70 \uC6D0\uC774 \uB418\uACE0, \uBA40\uC5B4\uC9C0\uBA74 \uD68C\uC804\uD558\uBA70 +\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4.",jointSize:"\uC5F0\uACB0\uC810 \uD06C\uAE30",emptyTitle:"\uB300\uBC94\uC8FC\uB97C \uC120\uD0DD\uD558\uC138\uC694",emptyBody:"\uC67C\uCABD\uC758 6\uAC1C \uB300\uBC94\uC8FC \uC911 \uD558\uB098\uB97C \uACE0\uB974\uBA74 \uADF8 \uBC94\uC8FC\uC758 \uADF8\uB798\uD53D\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.",positionX:"\uC704\uCE58 X",positionY:"\uC704\uCE58 Y",toCenter:"\uAC00\uC6B4\uB370\uB85C",count:"\uC2A4\uD06C\uB9B0 \uAC1C\uC218",spacing:"\uC2A4\uD06C\uB9B0 \uAC04\uACA9",behaviour:"\uB3D9\uC791 \uBC29\uC2DD",reverse:"\uADF8\uB77C\uB370\uC774\uC158 \uBC18\uC804",lineColor:"\uC120 \uC0C9",lcCategory:"\uBC94\uC8FC \uADF8\uB77C\uB370\uC774\uC158",lcWhite:"\uD654\uC774\uD2B8",lcBlack:"\uBE14\uB799",duration:"\uC6C0\uC9C1\uC784 \uC2DC\uAC04",interval:"\uBA48\uCDA4 \uC2DC\uAC04",swing:"\uC2A4\uC719 \uAC01\uB3C4",path:"\uACBD\uB85C",quant:"\uAC01\uB3C4 \uB2E8\uACC4\uD654",steps:"\uD55C \uBC88\uC5D0 \uB04A\uB294 \uB2E8\uACC4",nodes:"\uB178\uB4DC \uAC1C\uC218",spread:"\uB178\uB4DC \uAC04\uACA9",nodeSize:"\uB178\uB4DC \uD06C\uAE30",links:"\uC5F0\uACB0\uC120 \uBCF4\uC774\uAE30",length:"\uC120 \uAE38\uC774",spin:"\uD55C \uC8FC\uAE30 \uD68C\uC804 \uC218",tilt:"\uAE30\uC6B8\uAE30",lightCount:"\uC120 \uAC1C\uC218",lightSpacing:"\uC120 \uAC04\uACA9",amplitude:"\uC6C0\uC9C1\uC784 \uD06C\uAE30",breath:"\uC228\uC26C\uAE30",layers:"\uCE35 \uAC1C\uC218",layerGap:"\uCE35 \uAC04\uACA9",twist:"\uAF2C\uC784 (\uBAB8\uC758 \uD68C\uC804)",layerW:"\uCE35 \uB108\uBE44",layerD:"\uCE35 \uAE4A\uC774",buildTime:"\uC313\uB294 \uC2DC\uAC04",screenW:"\uC2A4\uD06C\uB9B0 \uB108\uBE44",screenH:"\uC2A4\uD06C\uB9B0 \uB192\uC774",screenD:"\uC2A4\uD06C\uB9B0 \uB450\uAED8",startW:"\uC2DC\uC791 \uB108\uBE44",startH:"\uC2DC\uC791 \uB192\uC774",startD:"\uC2DC\uC791 \uAE4A\uC774",echoLength:"\uC794\uC0C1 \uAE38\uC774",echoDensity:"\uC794\uC0C1 \uBC00\uB3C4",echoOpacity:"\uC794\uC0C1 \uBD88\uD22C\uBA85\uB3C4",colorShift:"\uC0C9 \uC774\uB3D9",distanceFade:"\uAC70\uB9AC \uD398\uC774\uB4DC",lineThickness:"\uC120 \uAD75\uAE30",backgroundColor:"\uBC30\uACBD\uC0C9",motionTemplate:"\uCE74\uBA54\uB77C \uC6C0\uC9C1\uC784",cameraDistance:"\uCE74\uBA54\uB77C \uAC70\uB9AC",returnToFront:"\uC815\uBA74\uC73C\uB85C \uBCF5\uADC0",panX:"\uC774\uB3D9 X",panY:"\uC774\uB3D9 Y",exportLoop:"\uB8E8\uD504 \uC601\uC0C1",motionSpeed:"\uC6C0\uC9C1\uC784 \uC18D\uB3C4",panel:"\uD328\uB110",resetAll:"\uCC98\uC74C\uC73C\uB85C",zoomFit:"\uB9DE\uCDA4",fullscreen:"\uC804\uCCB4 \uD654\uBA74",exportSize:"\uB0B4\uBCF4\uB0B4\uAE30 \uD06C\uAE30",exportDuration:"\uB0B4\uBCF4\uB0B4\uAE30 \uAE38\uC774",exportQuality:"\uD654\uC9C8",qStandard:"\uD45C\uC900",qHigh:"\uACE0\uD654\uC9C8",qMax:"\uCD5C\uACE0\uD654\uC9C8",exportPng:"PNG \uB0B4\uBCF4\uB0B4\uAE30",exportMp4:"MP4 \uB0B4\uBCF4\uB0B4\uAE30",exportSvg:"SVG \uB0B4\uBCF4\uB0B4\uAE30",independent:"\uAC1C\uBCC4",sync:"\uB3D9\uC2DC",sequential:"\uC21C\uCC28",straight:"\uC9C1\uC120",curve:"\uACE1\uC120",off:"\uB054",low:"\uB85C\uC6B0 \uC575\uAE00",side:"\uCE21\uBA74",orbit:"\uADA4\uB3C4",fly:"\uB530\uB77C \uBE44\uD589",front:"\uC815\uBA74",web:"\uC6F9 1080p",uhd:"4K",square:"\uC815\uC0AC\uAC01 1080",portrait:"\uC138\uB85C 1080\xD71920",exporting:"\uB0B4\uBCF4\uB0B4\uB294 \uC911\u2026",exported:"\uB0B4\uBCF4\uB0B4\uAE30 \uC644\uB8CC",mp4Fallback:"\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 MP4\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 WebM\uC73C\uB85C \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4.",vp9Note:"\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 H.264 \uC778\uCF54\uB529\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 MP4(VP9)\uB85C \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. Chrome\uC774\uB098 VLC\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.",exportFailed:"\uB0B4\uBCF4\uB0B4\uAE30\uAC00 \uC911\uB2E8\uB410\uC2B5\uB2C8\uB2E4. \uD06C\uAE30\uB97C \uC904\uC774\uAC70\uB098 \uD45C\uC900 \uD654\uC9C8\uB85C \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",nothingToExport:"\uBA3C\uC800 \uB300\uBC94\uC8FC\uB97C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",keys:"Space \uC7AC\uC0DD \xB7 R \uB2E4\uC2DC \xB7 C \uCE74\uBA54\uB77C \xB7 \uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30 \xB7 \uC2A4\uD06C\uB864\xB7\uD540\uCE58\xB7+ \u2212\uB85C \uD655\uB300/\uCD95\uC18C \xB7 0 \uB9DE\uCDA4 \xB7 \uD074\uB9AD\uC73C\uB85C \uC704\uCE58 \uC9C0\uC815"}};var Wr=Object.fromEntries(Lr.map(n=>[n.id,n])),ne={on:new Set,edit:null,cats:Object.fromEntries(Lr.map(n=>[n.id,{...n.defaults}])),bg:xd,camera:"low",camDist:1,returnFront:!1,panX:0,panY:0,exportSize:"web",exportDuration:10,exportQuality:"high",exportLoop:!1,speed:1,lang:"ko"};{let n=null;try{n=localStorage.getItem("mm-lang")}catch{}ne.lang=n||((navigator.language||"").toLowerCase().startsWith("ko")?"ko":"en")}var rt=n=>ro[ne.lang]&&ro[ne.lang][n]||ro.en[n]||n,Ni=n=>n[ne.lang]||n.en,Tf=n=>bc.find(e=>e.id===n)||bc[0],sh=()=>ne.edit?ne.cats[ne.edit]:null,X={posX:{k:"posX",c:!0,type:"range",label:"positionX",min:.05,max:.95,step:.01},posY:{k:"posY",c:!0,type:"range",label:"positionY",min:.05,max:.95,step:.01},center:{type:"button",id:"centerBtn",label:"toCenter"},count:{k:"count",c:!0,type:"select",label:"count",opts:[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],num:!0,literalOpts:!0},spacing:{k:"spacing",c:!0,type:"range",label:"spacing",min:0,max:2.5,step:.05,unit:"\xD7"},behaviour:{k:"behaviour",c:!0,type:"select",label:"behaviour",opts:[["independent","independent"],["sync","sync"],["sequential","sequential"]]},reverse:{k:"reverse",c:!0,type:"check",label:"reverse"},lineColor:{k:"lineColor",c:!0,type:"select",label:"lineColor",opts:[["category","lcCategory"],["white","lcWhite"],["black","lcBlack"]]},duration:{k:"duration",c:!0,type:"range",label:"duration",min:.8,max:8,step:.1,unit:"s"},interval:{k:"interval",c:!0,type:"range",label:"interval",min:0,max:5,step:.1,unit:"s"},swing:{k:"swing",c:!0,type:"range",label:"swing",min:10,max:90,step:1,unit:"\xB0"},path:{k:"path",c:!0,type:"select",label:"path",opts:[["straight","straight"],["curve","curve"]]},quant:{k:"quant",c:!0,type:"select",label:"quant",opts:[[0,"off"],[15,"15\xB0"],[30,"30\xB0"],[45,"45\xB0"]],num:!0},crossCols:{k:"crossCols",c:!0,type:"range",label:"crossCols",min:3,max:10,step:1},spread:{k:"spread",c:!0,type:"range",label:"fieldSize",min:.5,max:1.6,step:.05,unit:"\xD7"},gap:{k:"gap",c:!0,type:"range",label:"gap",min:.2,max:.9,step:.01},packets:{k:"packets",c:!0,type:"range",label:"signals",min:1,max:6,step:1},waveTime:{k:"duration",c:!0,type:"range",label:"waveTime",min:1,max:6,step:.1,unit:"s"},turnRate:{k:"turnRate",c:!0,type:"range",label:"turnRate",min:0,max:1,step:.05},jointSize:{k:"jointSize",c:!0,type:"range",label:"jointSize",min:0,max:3,step:.05,unit:"\xD7"},length:{k:"length",c:!0,type:"range",label:"length",min:.4,max:2.5,step:.05,unit:"\xD7"},spin:{k:"spin",c:!0,type:"select",label:"spin",opts:[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],num:!0,literalOpts:!0},tilt:{k:"tilt",c:!0,type:"range",label:"tilt",min:0,max:80,step:1,unit:"\xB0"},lightCount:{k:"count",c:!0,type:"select",label:"lightCount",opts:[1,2,3,4,5,6].map(n=>[n,String(n)]),num:!0,literalOpts:!0},lightSpacing:{k:"spacing",c:!0,type:"range",label:"lightSpacing",min:0,max:2,step:.05,unit:"\xD7"},lightDuration:{k:"duration",c:!0,type:"range",label:"duration",min:.8,max:6,step:.1,unit:"s"},glow:{k:"glow",c:!0,type:"range",label:"glow",min:0,max:2.5,step:.05,unit:"\xD7"},swingTilt:{k:"tilt",c:!0,type:"range",label:"swingTilt",min:0,max:60,step:1,unit:"\xB0"},turnSpeed:{k:"spin",c:!0,type:"range",label:"turnSpeed",min:0,max:4,step:.05,unit:"\xD7"},cycleTime:{k:"duration",c:!0,type:"range",label:"cycleTime",min:1,max:8,step:.1,unit:"s"},rule:{k:"rule",c:!0,type:"select",label:"rule",opts:[["fill","ruleFill"],["life","ruleLife"],["blocks","ruleBlocks"]]},cols:{k:"cols",c:!0,type:"select",label:"cols",opts:[12,16,24,32,40].map(n=>[n,String(n)]),num:!0,literalOpts:!0},tick:{k:"tick",c:!0,type:"range",label:"tick",min:.05,max:1,step:.01,unit:"s"},history:{k:"history",c:!0,type:"range",label:"history",min:0,max:12,step:1},layerDepth:{k:"layerDepth",c:!0,type:"range",label:"layerDepth",min:0,max:2,step:.05,unit:"\xD7"},voxel:{k:"voxel",c:!0,type:"check",label:"voxel"},gridSize:{k:"size",c:!0,type:"range",label:"gridSize",min:.5,max:1.6,step:.05,unit:"\xD7"},pixels:{k:"cols",c:!0,type:"range",label:"pixels",min:6,max:40,step:1},transition:{k:"transition",c:!0,type:"select",label:"transition",opts:[["wave","trWave"],["radial","trRadial"],["vertical","trVertical"]]},hold:{k:"hold",c:!0,type:"range",label:"hold",min:.3,max:5,step:.1,unit:"s"},pixelSize:{k:"size",c:!0,type:"range",label:"pixelSize",min:.5,max:2,step:.05,unit:"\xD7"},armThickness:{k:"thickness",c:!0,type:"range",label:"armThickness",min:.3,max:3,step:.05,unit:"\xD7"},boxLength:{k:"length",c:!0,type:"range",label:"boxLength",min:.4,max:2,step:.05,unit:"\xD7"},performers:{k:"count",c:!0,type:"select",label:"performers",opts:[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],num:!0,literalOpts:!0},performerSpacing:{k:"spacing",c:!0,type:"range",label:"performerSpacing",min:.3,max:2,step:.05,unit:"\xD7"},amplitude:{k:"amplitude",c:!0,type:"range",label:"swingRange",min:0,max:1.8,step:.05,unit:"\xD7"},stepTime:{k:"duration",c:!0,type:"range",label:"stepTime",min:.4,max:4,step:.05,unit:"s"},together:{k:"behaviour",c:!0,type:"select",label:"mode",opts:[["canon","canon"],["unison","unison"],["mirror","mirror"]]},bpm:{k:"bpm",c:!0,type:"range",label:"bpm",min:60,max:160,step:1},accent:{k:"accent",c:!0,type:"range",label:"accent",min:0,max:.9,step:.01},figureSize:{k:"amplitude",c:!0,type:"range",label:"figureSize",min:.3,max:2,step:.05,unit:"\xD7"},twist:{k:"twist",c:!0,type:"range",label:"twist",min:0,max:3,step:.05,unit:"\xD7"},danceStage:{k:"spread",c:!0,type:"range",label:"danceSize",min:.4,max:1.6,step:.05,unit:"\xD7"},ribbon:{k:"ribbon",c:!0,type:"range",label:"ribbonLen",min:1,max:24,step:.5},ribbonWidth:{k:"ribbonWidth",c:!0,type:"range",label:"ribbonW",min:.3,max:3,step:.05,unit:"\xD7"},strands:{k:"strands",c:!0,type:"range",label:"strands",min:1,max:8,step:1},smallest:{k:"steps",c:!0,type:"select",label:"smallest",opts:[[2,"1:2"],[4,"1:4"],[6,"1:8"],[8,"1:16"]],num:!0,literalOpts:!0},aspect:{k:"aspect",c:!0,type:"select",label:"aspect",opts:[["mix","aspectMix"],["16:9","16:9"],["3:2","3:2"],["4:3","4:3"],["1:1","1:1"],["4:5","4:5"],["9:16","9:16"]],literalOpts:!1},plateSize:{k:"size",c:!0,type:"range",label:"plateSize",min:.4,max:1.6,step:.05,unit:"\xD7"},cutTime:{k:"duration",c:!0,type:"range",label:"cutTime",min:.3,max:4,step:.05,unit:"s"},layerCount:{k:"layers",c:!0,type:"range",label:"layerCount",min:2,max:10,step:1},stackTwist:{k:"stackTwist",c:!0,type:"range",label:"stackTwist",min:0,max:20,step:.5,unit:"\xB0"},turnLayers:{k:"layers",c:!0,type:"range",label:"layerCount",min:2,max:30,step:1},boldEvery:{k:"boldEvery",c:!0,type:"range",label:"boldEvery",min:1,max:10,step:1},thinAlpha:{k:"thinAlpha",c:!0,type:"range",label:"thinAlpha",min:.05,max:1,step:.05},boxDepth:{k:"stackGap",c:!0,type:"range",label:"boxDepth",min:.3,max:2,step:.05,unit:"\xD7"},stackGap:{k:"stackGap",c:!0,type:"range",label:"stackGap",min:.3,max:2.5,step:.05,unit:"\xD7"},screenW:{k:"screenW",c:!0,type:"range",label:"screenW",min:.4,max:2,step:.05,unit:"\xD7"},screenH:{k:"screenH",c:!0,type:"range",label:"screenH",min:.4,max:2,step:.05,unit:"\xD7"},screenD:{k:"screenD",c:!0,type:"range",label:"screenD",min:.01,max:.4,step:.01},startW:{k:"startW",c:!0,type:"range",label:"startW",min:.1,max:1.5,step:.05,unit:"\xD7"},startH:{k:"startH",c:!0,type:"range",label:"startH",min:.1,max:1.5,step:.05,unit:"\xD7"},startD:{k:"startD",c:!0,type:"range",label:"startD",min:.05,max:1.5,step:.05,unit:"\xD7"},echoLength:{k:"echoLength",c:!0,type:"range",label:"echoLength",min:10,max:240,step:1},echoDensity:{k:"echoDensity",c:!0,type:"range",label:"echoDensity",min:.5,max:5,step:.1},echoOpacity:{k:"echoOpacity",c:!0,type:"range",label:"echoOpacity",min:.3,max:2,step:.05},colorShift:{k:"colorShift",c:!0,type:"range",label:"colorShift",min:0,max:1,step:.01},distanceFade:{k:"distanceFade",c:!0,type:"range",label:"distanceFade",min:.5,max:5,step:.1},air:{k:"air",c:!0,type:"range",label:"air",min:0,max:1,step:.01},thickness:{type:"locked",label:"lineThickness",value:`${jt.px} px`}},Rx=[X.screenW,X.screenH,X.screenD],Px=[X.startW,X.startH,X.startD],qc=[X.echoLength,X.echoDensity,X.echoOpacity,X.colorShift,X.air,X.distanceFade,X.thickness],MM=[X.echoLength,X.echoDensity,X.echoOpacity,X.colorShift,X.air,X.thickness],Lx={swing:[{key:"motion",desc:"descMotion",rows:[X.count,X.spacing,X.behaviour,X.path,X.duration,X.interval,X.swing,X.quant]},{key:"screenShape",desc:"descScreenShape",rows:Rx},{key:"startShape",desc:"descStartShape",rows:Px},{key:"echoes",desc:"descEchoes",rows:qc}],subpix:[{key:"motion",desc:"descSubpix",rows:[X.transition,X.pixels,X.pixelSize,X.hold,X.cutTime]},{key:"echoes",desc:"descTone",rows:[X.colorShift,X.air,X.thickness]}],grid:[{key:"motion",desc:"descGrid",rows:[X.rule,X.cols,X.tick,X.gridSize,X.voxel]},{key:"echoes",desc:"descHistory",rows:[X.history,X.layerDepth,X.echoOpacity,X.colorShift,X.air,X.thickness]}],net:[{key:"motion",desc:"descNet",rows:[X.crossCols,X.spread,X.gap,X.packets,X.waveTime,X.turnRate]},{key:"echoes",desc:"descEchoes",rows:[X.echoLength,X.echoDensity,X.echoOpacity,X.colorShift,X.air,X.thickness]}],neon:[{key:"motion",desc:"descNeon",rows:[X.lightCount,X.lightSpacing,X.length,X.turnSpeed,X.swingTilt,X.cycleTime]},{key:"echoes",desc:"descGlow",rows:[X.glow,X.echoLength,X.echoDensity,X.echoOpacity,X.colorShift,X.air,X.thickness]}],spin:[{key:"motion",desc:"descMotion",rows:[X.length,X.spin,X.tilt,X.lightDuration,X.lightCount,X.lightSpacing]},{key:"echoes",desc:"descEchoes",rows:qc}],dance:[{key:"motion",desc:"descDance",rows:[X.performers,X.together,X.bpm,X.accent,X.figureSize,X.twist,X.danceStage]},{key:"echoes",desc:"descRibbon",rows:[X.ribbon,X.ribbonWidth,X.strands,X.echoOpacity,X.colorShift,X.air,X.thickness]}],arm:[{key:"motion",desc:"descBody",rows:[X.performers,X.performerSpacing,X.boxLength,X.armThickness,X.amplitude,X.stepTime,X.interval]},{key:"echoes",desc:"descEchoes",rows:qc}],layers:[{key:"motion",desc:"descLayers",rows:[X.layerCount,X.stackGap,X.plateSize]},{key:"echoes",desc:"descEchoes",rows:[X.echoLength,X.echoDensity,X.echoOpacity,X.colorShift,X.air]}],turn:[{key:"motion",desc:"descTurn",rows:[X.turnLayers,X.boldEvery,X.thinAlpha,X.boxDepth,X.plateSize]},{key:"echoes",desc:"descEchoes",rows:[X.echoLength,X.echoDensity,X.echoOpacity,X.colorShift,X.air]}],format:[{key:"motion",desc:"descFormat",rows:[X.count,X.behaviour,X.aspect,X.smallest,X.cutTime,X.interval,X.plateSize,X.thickness]}]},Ix=[{key:"global",desc:"descGlobal",rows:[{k:"speed",type:"range",label:"motionSpeed",min:.25,max:3,step:.05,unit:"\xD7"},{type:"palette",label:"backgroundColor"}]},{key:"camera",desc:"descCamera",rows:[{k:"camera",type:"select",label:"motionTemplate",opts:[["low","low"],["side","side"],["orbit","orbit"],["fly","fly"],["front","front"]]},{k:"camDist",type:"range",label:"cameraDistance",min:.15,max:2.5,step:.05},{k:"returnFront",type:"check",label:"returnToFront"},{type:"button",id:"resetViewBtn",label:"resetView"},{k:"panX",type:"range",label:"panX",min:-1,max:1,step:.05},{k:"panY",type:"range",label:"panY",min:-1,max:1,step:.05}]},{key:"export",desc:null,rows:[{k:"exportSize",type:"select",label:"exportSize",opts:Object.keys(as).map(n=>[n,n])},{k:"exportDuration",type:"select",label:"exportDuration",opts:[[5,"5s"],[10,"10s"],[15,"15s"],[30,"30s"]],num:!0,literalOpts:!0},{k:"exportLoop",type:"check",label:"exportLoop"},{k:"exportQuality",type:"select",label:"exportQuality",opts:[["standard","qStandard"],["high","qHigh"],["max","qMax"]]},{type:"button",id:"exportPng",label:"exportPng"},{type:"button",id:"exportMp4",label:"exportMp4"},{type:"button",id:"exportSvg",label:"exportSvg"}]}],Dx=new Set(["camera","camDist","returnFront","panX","panY"]),Ux=new Set(["echoDensity","echoOpacity","colorShift","distanceFade","echoLength","reverse","lineColor","history","layerDepth","air","glow","hold","transition","bpm","accent","twist","ribbon","ribbonWidth","cropMarks","tick","gap","turnRate","layers","stackGap","stackTwist","boldEvery","thinAlpha"]),rr=document.getElementById("sidebar"),Do=[];function Nx(n,e){let t=n.step>=1?0:n.step<.01?3:2;return(+e).toFixed(t)+(n.unit||"")}function rh(n){if(n.colors)return n.colors;let e=Tf(n.gradient);return n.flip?[e.b,e.a]:[e.a,e.b]}var Ox=n=>{let e=Md.find(t=>t.hex.toLowerCase()===n.toLowerCase());return e?e.name.replace("Material ",""):n};function Af(n){let e=rh(n),t=n.stops||e.map((i,s)=>s/(e.length-1));return`linear-gradient(90deg, ${e.map((i,s)=>`${i} ${Math.round(t[s]*100)}%`).join(", ")})`}function So(n){let e=n.k?`p-${n.c?"c-":""}${n.k}-${n.label}`:n.id||"";n.k&&Do.push({...n,_id:e});let t=`<label for="${e}">${rt(n.label)}</label>`;if(n.type==="select"){let i=n.opts.map(s=>`<option value="${s[0]}">${n.literalOpts||/^\d|°/.test(s[1])?s[1]:rt(s[1])}</option>`).join("");return`<div class="row">${t}<select id="${e}">${i}</select></div>`}if(n.type==="range")return`<div class="row">${t}<input type="range" id="${e}" min="${n.min}" max="${n.max}" step="${n.step}"><span class="value" id="v-${e}"></span></div>`;if(n.type==="check")return`<div class="row">${t}<input type="checkbox" class="check" id="${e}"></div>`;if(n.type==="locked")return`<div class="row"><label>${rt(n.label)}</label><div class="locked"><span>${n.value}</span><span>${rt("locked")}</span></div></div>`;if(n.type==="palette"){let i=Sd.map(s=>`<button type="button" class="swatch-btn" data-bg="${s.hex}" title="${s.name}" aria-label="${s.name}" style="background:${s.hex}"></button>`).join("");return`<div class="row"><label>${rt(n.label)}</label><span class="value wide" id="v-bg"></span></div><div class="palette">${i}</div>`}return n.type==="button"?`<div class="row"><button type="button" class="btn" id="${n.id}">${rt(n.label)}</button></div>`:""}var Cf={};function fs(n,e,t,i="group",s){let r=Cf[n]===!1?"":"open";return`<details class="${i}" data-key="${n}" ${r}><summary>${s||rt(n)}</summary><div class="rows">${e?`<div class="desc">${rt(e)}</div>`:""}${t}</div></details>`}function Fx(){return Lr.map(n=>{let e=ne.on.has(n.id);return`<div class="cat-row${ne.edit===n.id?" editing":""}${e?" on":""}">
      <input type="checkbox" class="check" id="cat-${n.id}" data-cat="${n.id}" ${e?"checked":""} aria-label="${Ni(n.name)}">
      <span class="cat-chip" style="background:${Af(n)}"></span>
      <button type="button" class="cat-name" data-edit="${n.id}" ${e?"":"disabled"}><b>${Ni(n.name)}</b><em>${ne.lang==="ko"?n.name.en:n.name.ko}</em></button>
    </div>`}).join("")}function Bx(n){let e=Tf(n.gradient);return`<dl class="info">
    <dt>${rt("infoTypes")}</dt><dd>${Ni(n.types)}</dd>
    <dt>${rt("infoColor")}</dt><dd><span class="info-grad" style="background:${Af(n)}"></span>${rh(n).map(Ox).filter((t,i,s)=>t!==s[i-1]).join(" \u2192 ")}</dd>
    <dt>${rt("infoShape")}</dt><dd>${Ni(n.shape)}</dd>
    <dt>${rt("infoRule")}</dt><dd>${Ni(n.rule)}</dd>
  </dl>`}function ah(){rr.querySelectorAll("details[data-key]").forEach(i=>{Cf[i.dataset.key]=i.open}),Do=[];let n=fs("categories","descCategories",`<div class="cat-list">${Fx()}</div>`),e=ne.edit&&Wr[ne.edit];if(e){n+=fs("categoryInfo","descCategoryInfo",Bx(e),"group cat-card",`${rt("categoryInfo")} \xB7 ${Ni(e.name)}`);let i=[fs("placement","descPlacement",[X.posX,X.posY,X.center].map(So).join(""),"sub"),fs("color","descColor",[X.reverse,X.lineColor].map(So).join(""),"sub"),...Lx[e.motion].map(s=>fs(s.key,s.key==="motion"?null:s.desc,(s.key==="motion"?`<div class="desc">${rt("descMotionOf").replace("{name}",Ni(e.name))}</div>`:"")+s.rows.map(So).join(""),"sub"))].join("");n+=fs("categorySettings",null,i,"group",`${rt("categorySettings")} \xB7 ${Ni(e.name)}`)}n+=Ix.map(i=>fs(i.key,i.desc,i.rows.map(So).join(""))).join(""),rr.innerHTML=n,Do.forEach(i=>{let s=document.getElementById(i._id);s&&s.addEventListener("input",()=>{let r=s.type==="checkbox"?s.checked:s.value;(s.type==="range"||i.num)&&(r=+r),i.c?Ro(i.k,r):Pf(i.k,r)})}),rr.querySelectorAll("[data-cat]").forEach(i=>i.addEventListener("change",()=>Rf(i.dataset.cat,i.checked))),rr.querySelectorAll("[data-edit]").forEach(i=>i.addEventListener("click",()=>{ne.edit=i.dataset.edit,ah()})),rr.querySelectorAll("[data-bg]").forEach(i=>i.addEventListener("click",()=>zx(i.dataset.bg)));let t=document.getElementById("centerBtn");t&&t.addEventListener("click",()=>{Ro("posX",.5,!0),Ro("posY",.5)}),document.getElementById("resetViewBtn").addEventListener("click",Yo),document.getElementById("exportPng").addEventListener("click",VS),document.getElementById("exportMp4").addEventListener("click",GS),document.getElementById("exportSvg").addEventListener("click",Qf),Hi(),$r(mi)}function Hi(){let n=sh();Do.forEach(t=>{let i=document.getElementById(t._id);if(!i)return;let s=t.c?n?n[t.k]:void 0:ne[t.k];if(s!==void 0&&(t.type==="check"?i.checked=!!s:i.value=String(s),t.type==="range")){let r=document.getElementById(`v-${t._id}`);r&&(r.textContent=Nx(t,s))}});let e=document.getElementById("v-bg");e&&(e.textContent=ne.bg),rr.querySelectorAll("[data-bg]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.bg===ne.bg)))}function Rf(n,e){e?(ne.on.clear(),ne.on.add(n),ne.edit=n,ne.camera=Wr[n].camera,ne.camDist=Wr[n].fit??1,ne.panX=0,ne.panY=0,Yo()):(ne.on.delete(n),ne.edit===n&&(ne.edit=[...ne.on].pop()||null)),ah(),Xo()}function Ro(n,e,t){let i=sh();i&&(i[n]=e,Hi(),!t&&(Ux.has(n)||Bf(ne.edit)))}function Pf(n,e){ne[n]=e,Hi(),n==="camera"&&Yo(),!(Dx.has(n)||n==="exportDuration"||n==="exportQuality"||n==="exportLoop"||n==="speed")&&n==="exportSize"&&(ys(),Xo())}function zx(n){ne.bg=n,bt.style.background=n,Hi()}function Lf(){document.documentElement.lang=ne.lang,document.querySelectorAll("[data-lang]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.lang===ne.lang))),document.querySelectorAll("[data-i18n]").forEach(n=>{n.textContent=rt(n.dataset.i18n)}),ah(),_s()}document.querySelectorAll("[data-lang]").forEach(n=>n.addEventListener("click",()=>{ne.lang=n.dataset.lang;try{localStorage.setItem("mm-lang",ne.lang)}catch{}Lf()}));var bt=document.getElementById("canvas"),nh=document.getElementById("stage"),kx=document.getElementById("empty"),pi=new Ar({canvas:bt,antialias:!0,preserveDrawingBuffer:!0,stencil:!0}),oh=navigator.maxTouchPoints>1&&matchMedia("(pointer: coarse)").matches;bt.addEventListener("webglcontextlost",n=>{n.preventDefault()},!1);bt.addEventListener("webglcontextrestored",()=>{ys(),Xo()},!1);var zo=new Xa,ko=35,Mt=new Zt(ko,16/9,.05,400),yt={},Ho=1,lh=1,Vo=1,fr=1,Bn=0,pn=!matchMedia("(prefers-reduced-motion: reduce)").matches,mi=!1,gs=!1,Uo=!1;function If(){let[n,e]=as[ne.exportSize];return n/e}function an(){let n=If(),e=9;return{Ws:9*n,Hs:e,D:e/2/Math.tan(Je.degToRad(ko/2)),aspect:n}}function Hx(){let n=[];return Object.values(yt).forEach(e=>{e.units.forEach(t=>t.meshes.forEach(i=>n.push(i.material))),e.dyn.forEach(t=>t.layers.forEach(i=>n.push(i.mesh.material)))}),n}function Df(){Hx().forEach(n=>{n.resolution.set(lh*fr,Vo*fr),n.linewidth=n.userData.px*Ho})}function Go(n,e,t,i){pi.setPixelRatio(t),pi.setSize(n,e,i),lh=n,Vo=e,fr=t,Ho=Math.min(n*t,e*t)/jt.basis,Mt.aspect=n/e,Mt.updateProjectionMatrix(),Df()}function ys(){if(mi)return;let n=If(),e=nh.clientWidth,t=nh.clientHeight,i=e,s=e/n;s>t&&(s=t,i=t*n),Go(Math.max(50,Math.floor(i)),Math.max(50,Math.floor(s)),Math.min(window.devicePixelRatio||1,oh?1.5:2),!0)}new ResizeObserver(ys).observe(nh);function zn(n){let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)}var Uf=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Xr=240,Ii=(()=>{let n=new qa(new ts(1,1,1)),e=Array.from(n.attributes.position.array);return n.dispose(),e})(),Vx=new Pr().setPositions(Ii),Ui=(n,e,t)=>new et().setFromEuler(new Pi(...[n,e,t].map(Je.degToRad),"YXZ")),Wo=Lr.map(n=>n.id),Yc=0;function Nf(n){let e=new so({color:16777215,linewidth:n*Ho,transparent:!0,opacity:0,depthWrite:!1});return Yc=Yc%255+1,e.stencilWrite=!0,e.stencilRef=Yc,e.stencilFuncMask=255,e.stencilWriteMask=255,e.stencilFunc=id,e.stencilZPass=nd,e.stencilFail=ai,e.stencilZFail=ai,e.userData.px=n,e.resolution.set(lh*fr,Vo*fr),e}function Po(n,e){let t=[];for(let i=0;i<Xr;i++){let s=new Rr(Vx,Nf(jt.px));s.renderOrder=e.order*1e3+(Xr-i),s.visible=!1,s.frustumCulled=!1,n.group.add(s),t.push(s)}return{meshes:t,g:n,...e}}var Wd={1:[[0,0,0]],2:[[-.3,.08,-.15],[.3,-.08,.15]],3:[[-.32,.12,-.2],[.32,.12,0],[0,-.18,.2]],4:[[-.3,.15,-.25],[.3,.15,-.05],[-.3,-.15,.05],[.3,-.15,.25]]};function cr(n,e,t,i=1,s=0){let r={px:e,maxSeg:t,layers:[],alpha:new Array(i).fill(1)};for(let o=0;o<i;o++){let a=Math.min(t,1024),l=new Pr;l.setPositions(new Float32Array(a*6)),l.setColors(new Float32Array(a*6));let c=Nf(e);c.vertexColors=!0;let h=new Rr(l,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=n.order*1e3+s*40+(i-o),n.group.add(h),r.layers.push({mesh:h,pos:l.attributes.instanceStart.data.array,col:l.attributes.instanceColorStart.data.array,n:0,cap:a})}return n.dyn.push(r),r}function Gx(n,e){let t=n.mesh.geometry,i=new Float32Array(e*6),s=new Float32Array(e*6);i.set(n.pos),s.set(n.col),t.dispose(),t.setPositions(i),t.setColors(s),n.pos=t.attributes.instanceStart.data.array,n.col=t.attributes.instanceColorStart.data.array,n.cap=e}function Kn(n){n.layers.forEach(e=>{e.n=0})}function Oi(n,e,t,i,s,r=s){let o=n.layers[e];if(!o||o.n>=n.maxSeg)return;o.n>=o.cap&&Gx(o,Math.min(n.maxSeg,o.cap*2));let a=o.n*6,l=o.pos,c=o.col;l[a]=t.x,l[a+1]=t.y,l[a+2]=t.z,l[a+3]=i.x,l[a+4]=i.y,l[a+5]=i.z,c[a]=s.r,c[a+1]=s.g,c[a+2]=s.b,c[a+3]=r.r,c[a+4]=r.g,c[a+5]=r.b,o.n++}var Hr=new w,Vr=new w;function fi(n,e,t,i,s,r,o,a,l){Hr.set(t,i,s),Vr.set(r,o,a),Oi(n,e,Hr,Vr,l)}function Wx(n,e,t,i,s,r,o,a){let l=t-r/2,c=t+r/2,h=i-o/2,u=i+o/2;fi(n,e,l,h,s,c,h,s,a),fi(n,e,c,h,s,c,u,s,a),fi(n,e,c,u,s,l,u,s,a),fi(n,e,l,u,s,l,h,s,a)}var bM=new w,EM=new w,wM=[new w,new w,new w,new w];function Xx(n,e,t,i,s,r,o,a,l){for(let c of[s,a])fi(n,e,t,i,c,r,i,c,l),fi(n,e,r,i,c,r,o,c,l),fi(n,e,r,o,c,t,o,c,l),fi(n,e,t,o,c,t,i,c,l);for(let[c,h]of[[t,i],[r,i],[r,o],[t,o]])fi(n,e,c,h,s,c,h,a,l)}function jn(n){n.layers.forEach((e,t)=>{let i=e.mesh.geometry,s=i.attributes.instanceStart.data,r=i.attributes.instanceColorStart.data;i.instanceCount=e.n,[s,r].forEach(o=>{o.clearUpdateRanges&&(o.clearUpdateRanges(),o.addUpdateRange(0,Math.max(6,e.n*6))),o.needsUpdate=!0}),e.mesh.visible=e.n>0&&n.alpha[t]*(n.mul??1)>.003,e.mesh.material.opacity=Math.min(1,n.alpha[t]*(n.mul??1))})}function Zr(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var sn=n=>Math.min(1,Math.max(0,n)),qx=new Re,TM=new Re,Gr=new Re("#FFFFFF");function gi(n,e){return e>0?n.lerp(Gr,Math.min(.92,e)):n}function fn(n,e,t=qx){let i=Gf(n),s=sn(e),r=i.list,o=i.stops;for(let a=1;a<r.length;a++)if(s<=o[a]||a===r.length-1)return t.copy(r[a-1]).lerp(r[a],sn((s-o[a-1])/Math.max(1e-6,o[a]-o[a-1])));return t.copy(i.A)}function Of(n){let e=Wr[n],t=ne.cats[n],{Ws:i,Hs:s}=an(),r=Wo.indexOf(n),o={group:new Ei,units:[],dyn:[],links:null,cat:e,p:t,order:r,t0:0,tscale:1,dim:1,follow:new w,update:null},a=new w((t.posX-.5)*i,(.5-t.posY)*s,0),l=.46*i,c=r*1e3,h={cat:e,p:t,order:r};if(e.motion==="swing"){let u=t.count,d=u===1?1:u===2?.85:.75;Wd[u].forEach((g,m)=>{let y=l*d,p=y*t.screenW,f=y/bd.aspect*t.screenH,x=p*t.screenD,_=a.clone().add(new w(g[0]*t.spacing*l,g[1]*t.spacing*l,g[2]*t.spacing*l)),T=q=>zn(c+m*17+q),C=q=>T(q)<.5?-1:1,R={pos:_.clone(),q:new et,dims:new w(p,f,x)},A=new w(f*t.startW,f*t.startH,f*t.startD),O=t.swing,v={pos:_.clone().add(new w(-.55*p*C(12),-.12*p,-.9*p)),q:Ui(35*C(1),45*C(2),15*C(3)),dims:A},M={pos:_.clone().add(new w(.14*p*C(4),.05*p,.1*p)),q:Ui(0,O*C(5),0),dims:R.dims},N={pos:_.clone().add(new w(-.06*p,.12*p*C(6),.08*p)),q:Ui(O*.8*C(7),0,0),dims:R.dims},G={pos:_.clone().add(new w(.08*p*C(8),-.06*p,.12*p)),q:Ui(O*.5*C(9),-O*.6*C(9),O*.35*C(10)),dims:R.dims};o.units.push(Po(o,{...h,index:m,w:p,E:_,front:R,startDims:A,curveSign:m%2?-1:1,keys:[v,R,M,N,R,G,R,v]}))})}else if(e.motion==="spin"){let u=t.count;for(let d=0;d<u;d++){let g=(d-(u-1)/2)*t.spacing*l*.35,m=t.length*l,y=l*.006;o.units.push(Po(o,{...h,index:d,w:m,E:a.clone().add(new w(g,0,(d%2?1:-1)*.05*l)),dims:new w(m,y,y),phase:d/u}))}}else if(e.motion==="format")Yx(o,a,l,h);else if(e.motion==="layers")Zx(o,a,l);else if(e.motion==="turn")eS(o,a,l);else if(e.motion==="net")sS(o,a,l);else if(e.motion==="grid")mS(o,a,l);else if(e.motion==="dance")MS(o,a,l);else if(e.motion==="neon")AS(o,a,l);else if(e.motion==="subpix")LS(o,a,l);else if(e.motion==="arm"){let u=t.count,d=u===1?1:u===2?.8:.68;Wd[u].forEach((g,m)=>{let y=l*.55*t.length*d,p=a.clone().add(new w(g[0]*t.spacing*l,g[1]*t.spacing*l*.6,g[2]*t.spacing*l)),f=new w(1,.35*(m%2?-1:1),.2).normalize(),x=p.clone().addScaledVector(f,-y/2),_=new et().setFromUnitVectors(new w(1,0,0),f),T={len:y,thick:l*.065*t.thickness*d,home:p,seed:1700+m*311,minA:60,maxA:60+120*Math.min(1,t.amplitude/1.8),steps:[{pivot:x,dir:f,q:_}]};o.units.push(Po(o,{...h,index:m,w:y,E:p,walk:T,phase:m*.37}))})}return zo.add(o.group),NS(o),Df(),o}function Ff(n){let e=yt[n];e&&(e.units.forEach(t=>t.meshes.forEach(i=>i.material.dispose())),e.dyn.forEach(t=>t.layers.forEach(i=>{i.mesh.material.dispose(),i.mesh.geometry.dispose()})),e.extraDispose&&e.extraDispose(),zo.remove(e.group),delete yt[n])}function Bf(n){n&&(Ff(n),ne.on.has(n)&&(yt[n]=Of(n),yt[n].t0=Bn))}function Xo(){Object.keys(yt).forEach(Ff),ne.on.forEach(n=>{yt[n]=Of(n)}),kx.hidden=ne.on.size>0,Bn=0}var hr=12;function pr(n,e,t,i){let s=cr(n,e,t,hr,i);for(let r=0;r<hr;r++)s.alpha[r]=(r+1)/hr;return s}var Fi=n=>n<.5/hr?-1:Math.min(hr-1,Math.max(0,Math.round(n*hr)-1));function ch(){let{D:n}=an();return{near:n*.55*ne.camDist+n*.25,far:n*1.7*ne.camDist+n*.6}}var hh=(n,e)=>1-Je.smoothstep(n,e.near,e.far),Fn=(n,e)=>(n%e+e)%e,Mo=new w,Li=new w,zr=new w;function zf(n,e){let t=1/0,i=-1/0,s=1/0,r=-1/0;Li.copy(Mt.position);for(let[o,a]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){Mo.set(o,a,.5).unproject(Mt).sub(Li).normalize();let l=Math.abs(Mo.z)>1e-6?(n-Li.z)/Mo.z:-1;(!(l>0)||l>e)&&(l=e),zr.copy(Li).addScaledVector(Mo,l),t=Math.min(t,zr.x),i=Math.max(i,zr.x),s=Math.min(s,zr.y),r=Math.max(r,zr.y)}return t=Math.max(t,Li.x-e),i=Math.min(i,Li.x+e),s=Math.max(s,Li.y-e),r=Math.min(r,Li.y+e),{x0:t,x1:i,y0:s,y1:r}}function Yx(n,e,t,i){let s=n.p,r=s.count||1,o=[1,1,.8,.7,.62][r];for(let a=0;a<r;a++)$x(n,e,t,i,a,o)}function $x(n,e,t,i,s,r){let o=n.p,{Ws:a,Hs:l}=an(),c=Zr(808+o.steps*13+s*4099),h=t*.78*o.size*r,u=[16/9,3/2,4/3,1,4/5,9/16,2/3],d=()=>o.aspect&&o.aspect!=="mix"?(([A,O])=>A/O)(o.aspect.split(":").map(Number)):u[Math.floor(c()*u.length)],g=A=>{let O=d();if(A==="full"){let G=Math.min(a*.72,l*.72*O);return new w(G,G/O,G*.012)}let v=h/Math.pow(Math.SQRT2,A),M=O>=1?v:v*O,N=O>=1?v/O:v;return new w(M,N,Math.max(t*.012,v*.025))},m=s===0?["full"]:[];for(let A=0;A<=o.steps;A++)m.push(A);let y=[],p=null;for(let A=0;A<10;A++){let O,v=0;do O=m[Math.floor(c()*m.length)],v++;while(v<20&&(O===p||p!==null&&typeof O=="number"&&typeof p=="number"&&Math.abs(O-p)<2));y.push(O),p=O}s===0&&!y.includes("full")&&(y[4]="full");let f=[[0,0],[-1,1],[1,1],[1,-1],[-1,-1],[0,-1],[0,1],[-1,0],[1,0]],x=a*.3,_=l*.3,T=-1,C=new w(e.x*.4,e.y*.4,0),R=y.map(A=>{let O=g(A),v=0;if(A!=="full")do v=Math.floor(c()*f.length);while(v===T);T=v;let[M,N]=f[v],G=new w(M*Math.max(0,x-O.x/2),N*Math.max(0,_-O.y/2),0).add(C),q=new et;return A!=="full"&&(G.z=-c()*h*.45,q=Ui((c()*2-1)*14,(c()*2-1)*18,0)),{pos:G,q,dims:O}});R.push(R[0]),n.units.push(Po(n,{...i,index:s,w:h*.5,E:new w,keys:R,curveSign:1}))}var ar=16/9,No=40,Xd=Math.cos(Je.degToRad(No)),qd=Math.sin(Je.degToRad(No)),kf={full:[[0,0,0,ar,1,0,0]],wide:[[0,-.05,0,ar*1.15,.42,0,0]],tri:[[0,0,0,.84,.84,0,0],[-(.42+.06)-.42*Xd,0,.42*qd,.84,.84,No,0],[.42+.06+.42*Xd,0,.42*qd,.84,.84,-No,0]],corner:[[-.62*Math.SQRT1_2,0,-.62*Math.SQRT1_2,1.24,.9,45,0],[.62*Math.SQRT1_2,0,-.62*Math.SQRT1_2,1.24,.9,-45,0]],quad:[[-.45,.255,0,.88,.49,0,0],[.45,.255,0,.88,.49,0,0],[-.45,-.255,0,.88,.49,0,0],[.45,-.255,0,.88,.49,0,0]],tall:[[0,0,0,.3,1,0,0]],totems:[[-.9,0,.35,.3,1,18,0],[-.3,0,-.15,.3,1,8,0],[.3,0,-.65,.3,1,-8,0],[.9,0,-1.15,.3,1,-18,0]],hang:[[-.75,.2,0,.7,.42,22,8],[.05,.3,-.5,.7,.42,-6,-6],[.8,.1,.1,.7,.42,-24,10]],small:[[0,-.32,.2,.42,.34,0,0]],pip:[[0,0,-.3,ar,1,0,0],[.55,-.22,.25,.46,.34,-12,0]],floorwall:[[0,.05,-.6,ar*.8,.9,0,0],[0,-.5,.25,ar*.8,.9,0,-90]],room:[[0,0,-1.05,1.6,.9,0,0],[-.8,0,-.45,1.2,.9,90,0],[.8,0,-.45,1.2,.9,-90,0]]},Yd=[["full","wide","tri","corner"],["quad","tall","totems","hang"],["small","pip","floorwall","room"]],Hf={};Object.entries(kf).forEach(([n,e])=>{Hf[n]=e.map(t=>Ui(t[6],t[5],0))});function Zx(n,e,t){n.ly={o:e.clone(),qStack:Ui(-14,38,0)},n.dLayers=pr(n,jt.px,16e3,1),n.update=Qx}var xn={pos:new w,q:new et,w:0,h:0},ps={pos:new w,q:new et,w:0,h:0},$c=[new w,new w,new w,new w],Oo=new Re,AM=new Re,Fo=4,Jx=1.6,Kx=2.4;function jx(n){let e=n.p,t=Math.round(e.layers||6),i=Jx,s=Kx,r=i*.14,o=r*(t-1),a=[["stack",s],["toRig",i+o]];for(let l=0;l<Fo;l++)a.push(["hold",s,l]),l<Fo-1&&a.push(["morph",i,l]);return a.push(["toStack",i+o]),{N:t,m:i,h:s,st:r,seg:a,len:a.reduce((l,c)=>l+c[1],0)}}var Di=(n,e,t)=>sn((n-e)/(t-e));function $d(n,e,t,i,s){let r=n.ly,o=e.N,{Hs:a}=an(),l=n.p,c=a*.76*l.size,h=c*ar,u=h*.62,d=c*.62,g=Math.max(0,t),m=Math.floor(g/e.len),y=g-m*e.len,p=0;for(;p<e.seg.length-1&&y>=e.seg[p][1];)y-=e.seg[p][1],p++;let f=Yd[m%Yd.length],x=v=>f[Math.min(Fo-1,v)],_=l.stackGap??1,T=v=>{let M=i-(o-1)/2;return v.pos.set(r.o.x+h*.06*_*M,r.o.y+c*.07*_*M,r.o.z-h*.13*_*i),v.q.copy(r.qStack),v.w=u,v.h=d,v},C=(v,M)=>{let N=kf[v],G=i%N.length,q=N[G];return M.pos.set(r.o.x+q[0]*c,r.o.y+q[1]*c,r.o.z+q[2]*c),M.q.copy(Hf[v][G]),M.w=q[3]*c,M.h=q[4]*c,M},[R,,A]=e.seg[p],O=0;return R==="stack"?T(s):R==="toRig"?(T(s),C(x(0),ps),O=Di(y,i*e.st,i*e.st+e.m)):R==="toStack"?(C(x(Fo-1),s),T(ps),O=Di(y,(o-1-i)*e.st,(o-1-i)*e.st+e.m)):R==="hold"?C(x(A),s):(C(x(A),s),C(x(A+1),ps),O=Di(y,0,e.m)),O>0&&(s.pos.lerp(ps.pos,O),s.q.slerp(ps.q,O),s.w+=(ps.w-s.w)*O,s.h+=(ps.h-s.h)*O),s}var Jn={pos:new w,q:new et,w:0,h:0};function Bo(n,e,t,i){let s=t.w/2,r=t.h/2;[[-s,-r],[s,-r],[s,r],[-s,r]].forEach(([o,a],l)=>$c[l].set(o,a,0).applyQuaternion(t.q).add(t.pos));for(let o=0;o<4;o++)Oi(n,e,$c[o],$c[(o+1)%4],i)}function Qx(n,e){let t=n.p,i=jx(n),s=i.N,r=n.dLayers,o=Math.min(40,Math.round(t.echoLength)),a=.25/t.echoDensity,l=Dn;Kn(r);for(let c=0;c<s;c++){let h=(s>1?c/(s-1):0)*t.colorShift;Jn.w=-1;for(let u=o;u>=1;u--){$d(n,i,e-u*a,c,xn);let d=Jn.w<0?1:xn.pos.distanceTo(Jn.pos)+Math.abs(xn.w-Jn.w)+Math.abs(xn.h-Jn.h)+(1-Math.abs(xn.q.dot(Jn.q)))*40;if(Jn.pos.copy(xn.pos),Jn.q.copy(xn.q),Jn.w=xn.w,Jn.h=xn.h,d<.004||u===o)continue;let g=u/o,m=Fi(Math.min(1,.55*Math.pow(1-g,l.falloff)*t.echoOpacity));if(m<0)continue;let y=gi(Oo.copy(fn(n,h+(1-h)*g*t.colorShift)),(t.air??0)*.85*Math.pow(g,.7));Bo(r,m,xn,y)}$d(n,i,e,c,xn),Bo(r,Fi(.95),xn,gi(Oo.copy(fn(n,h)),0))}jn(r)}var bo=[[1.3,1.3],[.5,.5],[2,.7],[.6,1.5],[.9,.9],[1.8,1.1],[.45,.8],[1.6,1.6],[.8,.35]],Zd=[[[0,1,0],[1,0,0]],[[.3,1,.2],[0,0,1]],[[1,.4,0],[0,1,0]],[[0,1,.5],[1,0,.3]]].map(n=>n.map(e=>new w(...e).normalize())),rn={spin:3.6,rest:.5,move:.9,gap:.12,hold:1.6,end:.6};function eS(n,e){n.tu={o:e.clone(),q0:Ui(-28,38,0)},n.dTurn=pr(n,jt.px,2e4,1),n.dTurnThin=pr(n,jt.linkPx,4e4,1),n.update=nS}function tS(n){let e=Math.round(n.p.layers||5),t=rn.move+rn.gap*(e-1),i={spinEnd:rn.spin,buildStart:rn.spin+rn.rest};return i.buildEnd=i.buildStart+t,i.flatStart=i.buildEnd+rn.hold,i.flatEnd=i.flatStart+t,{N:e,len:i.flatEnd+rn.end,...i}}var Zc=new et,Jd=new et,CM=new w(0,0,1),Kd=new w;function jd(n,e,t,i,s){let r=n.p,{Hs:o}=an(),a=o*.42*r.size,l=Math.max(0,t),c=Math.floor(l/e.len),h=l-c*e.len,[u,d]=bo[c%bo.length],[g,m]=c>0?bo[(c-1)%bo.length]:[u,d],y=Je.smootherstep(h,0,e.spinEnd*.8),p=g+(u-g)*y,f=m+(d-m)*y,[x,_]=Zd[c%Zd.length],T=Math.PI*2*Di(h,0,e.spinEnd),C=0;if(h>=e.buildStart&&h<e.flatStart?C=Di(h,e.buildStart+i*rn.gap,e.buildStart+i*rn.gap+rn.move):h>=e.flatStart&&(C=1-Di(h,e.flatStart+(e.N-1-i)*rn.gap,e.flatStart+(e.N-1-i)*rn.gap+rn.move)),i>0&&C<=0)return!1;Zc.copy(n.tu.q0).multiply(Jd.setFromAxisAngle(x,T)).multiply(Jd.setFromAxisAngle(_,T)),s.q.copy(Zc);let R=Math.min(p,f)*a*(r.stackGap??1),A=e.N>1?R/(e.N-1):0,O=h>=e.buildStart?Di(h,e.buildStart,e.buildEnd)*(h<e.flatStart?1:1-Di(h,e.flatStart,e.flatEnd)):0;return Kd.set(0,0,A*i*C-R/2*O).applyQuaternion(Zc),s.pos.copy(n.tu.o).add(Kd),s.w=p*a,s.h=f*a,s.e=i>0?C:1,!0}var nn={pos:new w,q:new et,w:0,h:0},Sn={pos:new w,q:new et,w:-1,h:0};function nS(n,e){let t=n.p,i=tS(n),s=i.N,r=n.dTurn,o=n.dTurnThin,a=Math.round(t.boldEvery||0),l=Math.min(60,Math.round(t.echoLength)),c=.25/t.echoDensity,h=Dn;Kn(r),Kn(o);for(let u=0;u<s;u++){let d=(s>1?u/(s-1):0)*t.colorShift,g=!a||u===0||u===s-1||u%a===0,m=g?r:o,y=a?Math.min(u%a,a-u%a)/(a/2):0,p=g?1:(t.thinAlpha??.35)*(1-.75*y*y);Sn.w=-1;for(let f=l;f>=1;f--){let x=e-f*c;if(Math.max(0,x)%i.len<i.spinEnd+rn.rest*.5){Sn.w=-1;continue}if(!jd(n,i,x,u,nn)){Sn.w=-1;continue}let T=Sn.w<0?0:nn.pos.distanceTo(Sn.pos)+Math.abs(nn.w-Sn.w)+Math.abs(nn.h-Sn.h)+(1-Math.abs(nn.q.dot(Sn.q)))*40;if(Sn.pos.copy(nn.pos),Sn.q.copy(nn.q),Sn.w=nn.w,Sn.h=nn.h,T<.004)continue;let C=f/l;if(Fi(Math.min(1,.55*p*Math.pow(1-C,h.falloff)*t.echoOpacity))<0)continue;let A=Je.smootherstep(nn.e,0,1),O=Fi(Math.min(1,.55*p*A*Math.pow(1-C,h.falloff)*t.echoOpacity));O<0||Bo(m,O,nn,gi(Oo.copy(fn(n,d+(1-d)*C*t.colorShift)),(t.air??0)*.85*Math.pow(C,.7)))}if(jd(n,i,e,u,nn)){let f=Fi(.95*p*Je.smootherstep(nn.e,0,1));f>=0&&Bo(m,f,nn,Oo.copy(fn(n,d)))}}jn(r),jn(o)}var iS=n=>n<.5?8*n*n*n*n:1-Math.pow(-2*n+2,4)/2;function sS(n,e,t){let i=n.p,{Hs:s}=an(),r=i.crossCols,o=s*1.1*i.spread/Math.max(1,r-1),a=Math.max(2,Math.round(r*1.6)),l=r;n.cross={cell:o,nx:a,ny:r,nz:l,ctr:new w(0,0,0).lerp(e,.25),frustum:new Xs,m4:new St,sph:new hn},n.dArms=pr(n,jt.px,26e3,1),n.update=hS}function Qd(n,e,t,i,s){if(n.n>=n.max)return;let r=n.n++,o=n.geo.attributes.position.array;o[r*3]=e.x,o[r*3+1]=e.y,o[r*3+2]=e.z,n.geo.attributes.aSize.array[r]=t,n.geo.attributes.aAlpha.array[r]=i,n.geo.attributes.aPick.array[r]=s}var ef=(n,e,t,i)=>{let s=Math.sin(n*127.1+e*311.7+t*74.7+i*19.3)*43758.5453;return s-Math.floor(s)<.5?0:1},ur=(n,e,t)=>{let i=Math.abs(n-e)%t;return Math.min(i,t-i)};function rS(n,e,t,i,s,r){let o=n.p,a=n.cross,l=o.duration*2.2,c=Math.max(a.nx,a.ny,a.nz),h=0;for(let u=0;u<o.packets*3;u++){if(u%3!==r)continue;let d=zn(u*13+7)*l,g=(s+d)/l,m=Math.floor(g),y=g-m,p=zn(m*31+u*7+1)*a.nx,f=zn(m*17+u*11+3)*a.ny,x=zn(m*23+u*5+9)*a.nz,_=Math.hypot(ur(e,p,a.nx),ur(t,f,a.ny),ur(i,x,a.nz)),T=y*c*.75,C=1,R=Math.sin(Math.PI*y);h+=Math.exp(-((_-T)*(_-T))/(C*C))*R,h-=.55*Math.exp(-((_-T+1.6)*(_-T+1.6))/(C*C))*R}return Math.max(-1,Math.min(1,h))}var aS=new Re,Eo=[new w,new w,new w],kr=new w,nr=new w,tf=new et,nf=[new w(1,0,0),new w(0,1,0),new w(0,0,1)];function oS(n){let e=n.cross,t=ch(),i=Mt.position,s=[];e.m4.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),e.frustum.setFromProjectionMatrix(e.m4);let r=Math.ceil(t.far/e.cell),o=Math.round((i.x-e.ctr.x)/e.cell),a=Math.round((e.ctr.y-i.y)/e.cell),l=Math.round((e.ctr.z-i.z)/e.cell);e.sph.radius=e.cell*.6;for(let c=l-r;c<=l+r;c++)for(let h=a-r;h<=a+r;h++)for(let u=o-r;u<=o+r;u++){e.sph.center.set(e.ctr.x+u*e.cell,e.ctr.y-h*e.cell,e.ctr.z-c*e.cell);let d=e.sph.center.distanceTo(i);if(d>t.far||!e.frustum.intersectsSphere(e.sph))continue;let g=Fn(u,e.nx),m=Fn(h,e.ny),y=Fn(c,e.nz),p=(y*e.ny+m)*e.nx+g,f=Je.smoothstep(d,e.cell*1.2,e.cell*3.2);if(!(f<=0)&&(s.push({x:e.sph.center.x,y:e.sph.center.y,z:e.sph.center.z,gx:g,gy:m,gz:y,fog:hh(d,t)*f,turns:zn(4e3+p)<n.p.turnRate,toff:zn(5e3+p),axis:Math.floor(zn(6e3+p)*3)}),s.length>4e3))return s}return s}var uh={every:14,first:5,ramp:1.8,spread:1.6,hold:2};function Vf(){let n=uh;return n.spread+n.ramp}function lS(n){let e=uh,t=n-e.first;if(t<0)return 0;let i=t%e.every,s=Je.smootherstep,r=Vf();return s(i,0,r)*(1-s(i,r+e.hold,r*2+e.hold))}function cS(n,e,t){let i=uh,s=e-i.first;if(s<0)return 0;let r=n.cross,o=s%i.every,a=Je.smootherstep,l=Vf(),c=Math.hypot(ur(t.gx,r.nx/2,r.nx),ur(t.gy,r.ny/2,r.ny),ur(t.gz,r.nz/2,r.nz))/Math.max(1,Math.hypot(r.nx,r.ny,r.nz)/2),h=Math.min(1,c)*i.spread;return a(o,h,h+i.ramp)*(1-a(o,l+i.hold+h,l+i.hold+h+i.ramp))}function sf(n,e,t,i,s){let r=n.p,o=n.cross,a=o.cell/2,l=r.gap*a,c=h=>h>=0?l+(a-l)*h:l+(l-a*.12)*h;e.forEach(h=>{let u=Fi(s*h.fog);if(u<0)return;let d=cS(n,t,h),g=[0,1,2].map(v=>{let M=c(rS(n,h.gx,h.gy,h.gz,t,v));return M+(a-M)*d}),m=0;if(h.turns){let v=t/(r.duration*3)+h.toff,M=Math.floor(v);m=Math.PI/4*(M+Je.smootherstep(v-M,.75,1))}if(d>0){let v=Math.round(m/(Math.PI/2))*(Math.PI/2);m+=(v-m)*d}tf.setFromAxisAngle(nf[h.axis],m);for(let v=0;v<3;v++)Eo[v].copy(nf[v]).applyQuaternion(tf);let y=Math.max(g[0],g[1],g[2]),p=1-Math.abs(2*((h.gx+.5*h.gz)/o.nx%1)-1),f=gi(fn(n,(p*.9+(y-l)/Math.max(1e-6,a-l)*.1)*r.colorShift,aS),(r.air??0)*.7*(1-h.fog));kr.set(h.x,h.y,h.z);let x=m/(Math.PI/4),_=h.turns?Math.abs(Math.sin(m*2)):0,T=Math.SQRT2*o.cell,C=g;for(let v=0;v<3;v++)for(let M of[1,-1])nr.copy(kr).addScaledVector(Eo[v],M*C[v]),Oi(i,u,kr,nr,f);if(!n.joints||s<=.5)return;let R=o.cell*.1*(r.jointSize??1),A=Math.abs(x-Math.round(x))<.03,O=Math.round(x)%2!==0;if(A)if(O)for(let v=0;v<3;v++){if(v===h.axis)continue;let M=sn((C[v]-T*.92)/(T*.08));if(!(M<=0))for(let N of[1,-1])nr.copy(kr).addScaledVector(Eo[v],N*T),Qd(n.joints,nr,R*M,h.fog,ef(h.gx,h.gy,h.gz,v+(N>0?3:6)))}else for(let v=0;v<3;v++){let M=sn((g[v]-a*.9)/(a*.1));M<=0||(nr.copy(kr).addScaledVector(Eo[v],a),Qd(n.joints,nr,R*M,h.fog,ef(h.gx,h.gy,h.gz,v)))}})}function hS(n,e){let t=n.p,i=Math.min(6,Math.round(t.echoLength)),s=Dn.spacing*2/t.echoDensity,r=oS(n).sort((a,l)=>a.fog-l.fog);Kn(n.dArms);let o=1-lS(e);if(o>.01)for(let a=i;a>=1;a--)sf(n,r,e-a*s,n.dArms,.16*(1-(a-1)/i)*t.echoOpacity*o);sf(n,r,e,n.dArms,.95),jn(n.dArms)}function uS(n,e,t,i){let s=Zr(t),r=n*e,o=()=>{let u=new Uint8Array(r);for(let d=0;d<r;d++)u[d]=s()<.3?1:0;return u},a=o(),l=0,c=[a],h=new Map;for(let u=1;u<i;u++){let d=new Uint8Array(r),g=0;for(let y=0;y<e;y++)for(let p=0;p<n;p++){let f=0;for(let _=-1;_<=1;_++)for(let T=-1;T<=1;T++)!T&&!_||(f+=a[(y+_+e)%e*n+(p+T+n)%n]);let x=f===3||f===2&&a[y*n+p]?1:0;d[y*n+p]=x,g+=x}let m=d.join("");l++,g<r*.04||h.has(m)&&u-h.get(m)<40||l>180?(a=o(),h.clear(),l=0):a=d,h.set(a.join(""),u),c.push(a)}return c}var rf=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]]];function dS(n){let e=[],t=new Set,i=n;for(let s=0;s<4;s++){let r=Math.min(...i.map(c=>c[0])),o=Math.min(...i.map(c=>c[1])),a=i.map(([c,h])=>[c-r,h-o]).sort((c,h)=>c[1]-h[1]||c[0]-h[0]),l=JSON.stringify(a);t.has(l)||(t.add(l),e.push(a)),i=i.map(([c,h])=>[-h,c])}return e}function fS(n,e,t,i){let s=Zr(t),r=new Uint8Array(n*e),o=[],a=(h,u,d,g=r)=>h.every(([m,y])=>{let p=u+m,f=d+y;return p>=0&&p<n&&f<e&&(f<0||!g[f*n+p])}),l=(h,u,d)=>{let g=r.slice();h&&h.forEach(([m,y])=>{d+y>=0&&(g[(d+y)*n+u+m]=1)}),o.push(g)},c=h=>{let u=0,d=0,g=0,m=0,y=-1;for(let p=0;p<e;p++){let f=!0;for(let x=0;x<n;x++)h[p*n+x]||(f=!1);f&&m++}for(let p=0;p<n;p++){let f=0,x=!1;for(let _=0;_<e;_++)h[_*n+p]?x||(f=e-_,x=!0):x&&d++;u+=f,y>=0&&(g+=Math.abs(f-y)),y=f}return-.51*u+.76*m*n/10-.36*d*2-.18*g};for(;o.length<i;){let h=dS(rf[Math.floor(s()*rf.length)]),u=null;if(h.forEach((f,x)=>{let _=Math.max(...f.map(T=>T[0]))+1;for(let T=0;T<=n-_;T++){if(!a(f,T,0))continue;let C=0;for(;a(f,T,C+1);)C++;let R=r.slice();f.forEach(([O,v])=>{R[(C+v)*n+T+O]=1});let A=c(R)+s()*.05;(!u||A>u.s)&&(u={s:A,ri:x,ox:T})}}),!u){r=new Uint8Array(n*e),l(),l();continue}let d=h[u.ri],g=Math.max(...d.map(f=>f[0]))+1,m=Math.floor((n-g)/2),y=0;for(a(d,m,y)||(m=u.ox),l(d,m,y);m!==u.ox&&a(d,m+Math.sign(u.ox-m),y);)m+=Math.sign(u.ox-m),l(d,m,y);for(;a(d,m,y+1);)y++,l(d,m,y);d.forEach(([f,x])=>{y+x>=0&&(r[(y+x)*n+m+f]=1)});let p=[];for(let f=0;f<e;f++){let x=!0;for(let _=0;_<n;_++)r[f*n+_]||(x=!1);x&&p.push(f)}if(p.length){l(),p.forEach(x=>r.fill(0,x*n,x*n+n)),l();let f=[];for(let x=0;x<e;x++)p.includes(x)||f.push(r.slice(x*n,x*n+n));r=new Uint8Array(n*e),f.forEach((x,_)=>r.set(x,(e-f.length+_)*n))}}return o.slice(0,i)}function pS(n,e,t,i){let s=Zr(t),r=n*e,o=[],a=new Uint8Array(r).fill(1),l="hold",c=0,h=(u,d)=>u>=0&&d>=0&&u<n&&d<e&&a[d*n+u];for(;o.length<i;){o.push(a);let u=a.slice();if(c++,l==="hold")c>4&&(l="erode",c=0);else if(l==="erode"){let d=s();if(d<.45){let m=1+Math.floor(s()*n*.3),y=1+Math.floor(s()*e*.4),p=Math.floor(s()*n),f=Math.floor(s()*e);for(let x=f;x<Math.min(e,f+y);x++)for(let _=p;_<Math.min(n,p+m);_++)u[x*n+_]=0}else if(d<.7)if(s()<.5){let m=Math.floor(s()*e);u.fill(0,m*n,m*n+n)}else{let m=Math.floor(s()*n);for(let y=0;y<e;y++)u[y*n+m]=0}for(let m=0;m<e;m++)for(let y=0;y<n;y++){if(!a[m*n+y])continue;h(y-1,m)+h(y+1,m)+h(y,m-1)+h(y,m+1)<=1&&s()<.7&&(u[m*n+y]=0)}let g=0;for(let m=0;m<r;m++)g+=u[m];(g<r*.12||c>40)&&(l="grow",c=0)}else{let d=0;for(let g=0;g<e;g++)for(let m=0;m<n;m++){if(a[g*n+m]){d++;continue}(h(m-1,g)+h(m+1,g)+h(m,g-1)+h(m,g+1)&&s()<.55||s()<.01)&&(u[g*n+m]=1,d++)}d>=r&&(l="hold",c=0)}a=u}return o}function mS(n,e,t){let i=n.p,{Ws:s,Hs:r}=an(),o=i.cols,a=s*1.08*i.size,l=a/o,c=Math.max(4,Math.ceil(r*1.08*i.size/l)),h=l*c,u=new w(0,0,0).lerp(e,.25);n.grid={cols:o,rows:c,cell:l,W:a,H:h,center:u,origin:u.clone().add(new w(-a/2,h/2,0)),frames:i.rule==="blocks"?fS(o,c,77+o,1200):i.rule==="life"?uS(o,c,4242+o,480):pS(o,c,1313+o,600)},n.dCells=pr(n,jt.px,i.voxel?36e3:16e3,1),n.update=gS}function gS(n,e){let t=n.p,i=n.grid,s=i.frames.length,r=Math.floor(Math.max(0,e)/t.tick),o=Math.min(12,t.history),a=i.cell*.14,l=i.cell-2*a,c=i.cell*t.layerDepth*1.2,h=ch(),u=zf(i.origin.z-o*c*.5,h.far),d=Math.floor((u.x0-i.origin.x)/i.cell)-1,g=Math.ceil((u.x1-i.origin.x)/i.cell)+1,m=Math.floor((i.origin.y-u.y1)/i.cell)-1,y=Math.ceil((i.origin.y-u.y0)/i.cell)+1,p=150;if(g-d>p){let x=d+g>>1;d=x-p/2,g=x+p/2}if(y-m>p){let x=m+y>>1;m=x-p/2,y=x+p/2}Kn(n.dCells);let f=Mt.position;for(let x=o;x>=0;x--){let _=r-x;if(_<0)continue;let T=i.frames[_%s],C=i.origin.z-x*c,R=x===0?.95:.5*(1-x/(o+1))*t.echoOpacity;for(let A=m;A<=y;A++){let O=Fn(A,i.rows)*i.cols,v=i.origin.y-A*i.cell-a;for(let M=d;M<=g;M++){if(!T[O+Fn(M,i.cols)])continue;let N=i.origin.x+M*i.cell+a,G=hh(Math.hypot(N+l/2-f.x,v-l/2-f.y,C-f.z),h),q=Fi(R*G);if(q<0)continue;let I=gi(fn(n,Fn(M,i.cols)/i.cols*.6*t.colorShift+x/(o+1)*.4*t.colorShift),(t.air??0)*(.7*(1-G)+.5*x/(o+1)));t.voxel?Xx(n.dCells,q,N,v-l,C,N+l,v,C-l*.8,I):Wx(n.dCells,q,N+l/2,v-l/2,C,l,l,I)}}}jn(n.dCells)}function yS(n,e){let t=n.walk;for(;t.steps.length<=e;){let i=t.steps[t.steps.length-1],s=t.steps.length,r=Zr(t.seed+s*7919),o=null;for(let l=0;l<10;l++){let c=new w(r()*2-1,r()*2-1,r()*2-1).projectOnPlane(i.dir).normalize();if(c.lengthSq()<1e-6)continue;let h=Je.degToRad(t.minA+r()*(t.maxA-t.minA)),u=i.dir.clone().applyAxisAngle(c,h),d=i.pivot.clone().addScaledVector(u,t.len),m=i.pivot.clone().addScaledVector(u,t.len/2).distanceTo(t.home)+r()*t.len*.25;(!o||m<o.score)&&(o={score:m,ax:c,ang:h,nd:u,end:d})}let a=new et().setFromAxisAngle(o.ax,o.ang).multiply(i.q);i.ax=o.ax,i.ang=o.ang,i.nd=o.nd,t.steps.push({pivot:o.end,dir:o.nd.clone().negate(),q:a})}return t.steps[e]}var af=new et,of=new w;function _S(n,e,t){let i=n.p,s=n.walk,r=i.duration+i.interval,o=Math.max(0,e+n.phase*r)/r,a=Math.floor(o),l=(o-a)*r,c=l>=i.duration?1:Uf(l/i.duration);yS(n,a+1);let h=s.steps[a];return of.copy(h.dir).applyAxisAngle(h.ax,h.ang*c),af.setFromAxisAngle(h.ax,h.ang*c).multiply(h.q),t.pos.copy(h.pivot).addScaledVector(of,s.len/2),t.q.copy(af),t.dims.set(s.len,s.thick,s.thick),t}var vS=[[[17,1],[29,.5],[47,.3]],[[23,.45],[37,.3],[59,.2]],[[19,.85],[31,.45],[53,.3]]];function xS(n,e,t,i){let s=Math.PI*2,r=[0,0,0];for(let o=0;o<3;o++)for(let a=0;a<3;a++){let[l,c]=vS[o][a],h=zn(e*17+o*5+a)*s;r[o]+=c*Math.sin(s*n/l+h)}return i.set(t*r[0],t*r[1],t*r[2])}var RM=new w,PM=new w,LM=new w,IM=new w;function SS(n,e,t,i){let s=n.p,r=n.stage,o=60/s.bpm,a=t/o+e.delay,l=Math.floor(a),c=a-l,h=Math.min(.9,s.accent),u=l+c+h/(2*Math.PI)*Math.sin(2*Math.PI*c);return xS(u,e.seed,r.R,i),i.x*=e.mirror,i.add(e.offset).add(r.o),Math.PI*s.twist*(u*.08+.5*Math.sin(u/13+e.seed))}function MS(n,e,t){let i=n.p,s=i.count,r=i.spread;n.stage={o:e.clone(),R:t*.28*i.amplitude*r},n.dancers=[];for(let a=0;a<s;a++){let l=i.behaviour,c=l==="canon"?-a*2:0,h=l==="unison"?new w((a-(s-1)/2)*t*.14,0,0):l==="mirror"?new w(0,(Math.floor(a/2)-(Math.ceil(s/2)-1)/2)*t*.12,0):new w(0,(a-(s-1)/2)*t*.07,-(a-(s-1)/2)*t*.1);n.dancers.push({delay:c,offset:h,seed:1,mirror:l==="mirror"&&a%2===1?-1:1,hue:s>1?a/(s-1):0})}let o=2+Math.round(i.strands);n.dEdge=cr(n,jt.px,s*2*400+8,1,2),n.dInner=cr(n,jt.linkPx,s*o*400+8,1,1),n.update=TS}var Lo=[],Io=[];for(let n=0;n<402;n++)Lo.push(new w),Io.push(new w);var DM=new w,UM=new w,bS=new w,NM=new w,OM=new w(1,0,0),ES=new w(0,1,0),lf=new w,cf=new w,wS=new Float64Array(402);function TS(n,e){let t=n.p,i=60/t.bpm,s=Math.min(400,Math.max(8,Math.round(t.ribbon*i/.012))),r=t.ribbon*i/s,o=n.stage.R*.32*t.ribbonWidth,a=Math.max(1,Math.round(t.strands));[n.dEdge,n.dInner].forEach(Kn),n.dancers.forEach(l=>{let c=wS;for(let h=0;h<=s;h++)c[h]=SS(n,l,e-h*r,Lo[h]);for(let h=0;h<=s;h++){let u=Je.smootherstep,d=h/s,g=.6+.4*u(1-d,0,.6),m=c[h];Io[h].copy(ES).multiplyScalar(Math.cos(m)).addScaledVector(bS.set(.8,0,.6),Math.sin(m)).multiplyScalar(o*g)}for(let h=s-1;h>=0;h--){let u=h/s,d=0,g=Math.min(.97,Math.pow(u,1.1)/Math.max(.3,t.echoOpacity)*(.6+.4*(t.air??.5))),m=gi(fn(n,u*t.colorShift*.8+l.hue*.25),g);for(let y=-a;y<=a;y++){let p=y/a;lf.copy(Lo[h]).addScaledVector(Io[h],p),cf.copy(Lo[h+1]).addScaledVector(Io[h+1],p),Oi(Math.abs(y)===a?n.dEdge:n.dInner,d,lf,cf,m)}}}),n.dEdge.alpha[0]=.95,n.dInner.alpha[0]=.55,[n.dEdge,n.dInner].forEach(jn)}var ih=[{px:6,a:1,white:.55}].concat(Array.from({length:12},(n,e)=>({px:Math.round(9*Math.pow(1.32,e)),a:.075,white:e<2?.2:0})));function AS(n,e,t){let i=n.p,s=i.count;n.tubes=[];for(let r=0;r<s;r++){let o=s===1?0:r/(s-1)-.5,a=l=>zn(9100+r*31+l);n.tubes.push({c:e.clone().add(new w(o*t*.9*i.spacing,(a(1)-.5)*t*.35*i.spacing,(a(2)-.5)*t*.5*i.spacing)),axis:new w((a(3)-.5)*.8,1,(a(4)-.5)*.8).normalize(),start:a(5)*Math.PI*2,dir:a(6)<.5?1:-1,phase:a(7)*Math.PI*2,swingAxis:new w(1,0,a(8)-.5).normalize(),hue:s===1?.5:r/(s-1)})}n.dTrail=cr(n,jt.px,s*242+4,8,0),n.glow=ih.map((r,o)=>cr(n,r.px,s+4,1,o===0?3.2:2-o*.15)),n.rim=cr(n,12,s+4,1,3),n.update=CS}var hf=new et,uf=new et,Jc=new w,wo=new w,or=new w,lr=new w,df=new w,ff=new w,ms=new Re,To=new Re,pf=new Re("#FFFFFF");function mf(n,e,t,i,s){let r=n.p,o=Math.PI*2*t/(r.duration*4);hf.setFromAxisAngle(e.axis,e.start+e.dir*o*r.spin*.5),uf.setFromAxisAngle(e.swingAxis,Je.degToRad(r.tilt)*Math.sin(o+e.phase)),Jc.set(1,0,0).applyQuaternion(hf).applyQuaternion(uf),wo.copy(e.c),wo.y+=s*.06*Math.sin(o*.5+e.phase),or.copy(wo).addScaledVector(Jc,-.5*i),lr.copy(wo).addScaledVector(Jc,.5*i)}function CS(n,e){let t=n.p,i=.46*an().Ws,s=t.length*i,r=t.glow??1,o=Gr.r*.3+Gr.g*.59+Gr.b*.11>.6,a=o?1.5:1,l=o?.8:.55,c=o?.45:1;n.glow.forEach(Kn),Kn(n.dTrail),Kn(n.rim);let h=Math.min(240,t.echoLength),u=Dn.spacing/t.echoDensity;n.tubes.forEach(d=>{let g=!1;for(let m=h;m>=1;m--){if(mf(n,d,e-m*u,s,i),g&&(or.distanceTo(df)+lr.distanceTo(ff))/s<.03)continue;df.copy(or),ff.copy(lr),g=!0;let y=m/h,p=Math.min(7,Math.floor(y*8));ms.copy(fn(n,(d.hue*.5+y*.5)*t.colorShift)),gi(ms,(t.air??0)*y),Oi(n.dTrail,p,or,lr,ms)}mf(n,d,e,s,i),ih.forEach((m,y)=>{let p=t.lineColor==="black"?0:y===0?l:m.white;ms.copy(fn(n,d.hue*.5*t.colorShift)).lerp(pf,p),To.copy(fn(n,(d.hue*.5+.5)*t.colorShift)).lerp(pf,p),Oi(n.glow[y],0,or,lr,ms,To)}),ms.copy(fn(n,d.hue*.5*t.colorShift)),To.copy(fn(n,(d.hue*.5+.5)*t.colorShift)),Oi(n.rim,0,or,lr,ms,To)}),ih.forEach((d,g)=>{if(n.glow[g].alpha[0]=g===0?d.a:Math.min(1,d.a*r*a),g>0){let m=n.glow[g].layers[0].mesh.material,y=Math.max(8,d.px*c);m.userData.px!==y&&(m.userData.px=y,m.linewidth=y*Ho)}}),n.rim.alpha[0]=o?Math.min(1,.9*Math.max(.3,r)):.5;for(let d=0;d<8;d++)n.dTrail.alpha[d]=Math.min(1,.6*Math.pow(1-d/8,1.1)*t.echoOpacity);n.glow.forEach(jn),jn(n.rim),jn(n.dTrail)}var RS=["tv","pc","xo","lcd"];function PS(n,e){return n==="tv"?{dx:e,dy:2.1*e,shift:(t,i,s)=>{s[0]=0,s[1]=Math.floor(t/3)%2?1.05*e:0},col:t=>Fn(t,3),shape:"rect",w:.5*e,h:1.55*e}:n==="pc"?{dx:e,dy:.87*e,shift:(t,i,s)=>{s[0]=Fn(i,2)*e*.5,s[1]=0},col:(t,i)=>Fn(t+2*i,3),shape:"dot",r:.34*e}:n==="xo"?{dx:e,dy:e,shift:(t,i,s)=>{s[0]=0,s[1]=0},col:(t,i)=>Fn(t+i,3),shape:"diamond",r:.38*e}:{dx:e,dy:3*e,shift:(t,i,s)=>{s[0]=0,s[1]=0},col:t=>Fn(t,3),shape:"rect",w:.56*e,h:2.6*e}}function LS(n,e,t){let i=n.p,{Ws:s}=an(),r=s/(i.cols*3)*i.size;n.sp={P:r,o:new w(0,0,0).lerp(e,.25),layouts:RS.map(o=>PS(o,r))},n.dCells=pr(n,jt.px,7e4,1),n.update=US}var Kc=[0,0],IS=new Re,DS=new Re;function US(n,e){let t=n.p,i=n.sp,s=t.hold,r=t.duration,o=s+2*r,a=Math.floor(Math.max(0,e)/o),l=Math.max(0,e)-a*o,c=i.layouts[a%4],h=r*.45,u=r-h,d=M=>M*M*(3-2*M),g=ch(),m={near:g.near*1.5,far:g.far*1.8},y=zf(i.o.z,m.far),p=Mt.position,f=Math.floor((y.x0-i.o.x)/c.dx)-2,x=Math.ceil((y.x1-i.o.x)/c.dx)+2,_=Math.floor((y.y0-i.o.y)/c.dy)-2,T=Math.ceil((y.y1-i.o.y)/c.dy)+2,C=160;if(x-f>C){let M=f+x>>1;f=M-C/2,x=M+C/2}if(T-_>C){let M=_+T>>1;_=M-C/2,T=M+C/2}let R=[0,.5,1].map(M=>M*t.colorShift),A=t.transition==="radial",O=t.transition==="vertical",v=an().Hs*.85;Kn(n.dCells);for(let M=_;M<=T;M++)for(let N=f;N<=x;N++){c.shift(N,M,Kc);let G=i.o.x+N*c.dx+Kc[0],q=i.o.y+M*c.dy+Kc[1],I=i.o.z,U;if(O){let k=sn((q-i.o.y)/(an().Hs*.8)+.5),te=r*.5*(1-k),ie=r*.5*k,oe=r*.5,ge=d(sn((l-te)/oe)),ye=d(sn((l-(o-r)-ie)/oe));U=ge*(1-ye)}else if(A){let k=sn(Math.hypot(G-i.o.x,q-i.o.y)/v),te=r*.5*k,ie=r*.5*(1-k),oe=r*.5,ge=d(sn((l-ie)/oe)),ye=d(sn((l-(o-r)-te)/oe));U=ge*(1-ye)}else{let k=h*(.5+.5*Math.sin(G*.35+q*.22)),te=d(sn((l-k)/u)),ie=d(sn((l-(o-r)-k)/u));U=te*(1-ie)}if(U<.03)continue;let Y=hh(Math.hypot(G-p.x,q-p.y,I-p.z),m),J=Fi(.95*Y);if(J<0)continue;let Z=(t.air??0)*.7*(1-Y),$=Math.max(1e-6,c.shape==="rect"?c.w*U/2:c.r*U),K=Math.max(1e-6,c.shape==="rect"?c.h*U/2:c.r*U),j=q+K,ce=(k,te)=>gi(te.copy(fn(n,sn(.5+((k.x-G)/$-(k.y-q)/K)/4)*t.colorShift)),Z),z=(k,te,ie,oe,ge)=>{for(let ye=0;ye<ge;ye++){let xe=ye/ge,Ne=(ye+1)/ge;Hr.set(k+(ie-k)*xe,te+(oe-te)*xe,I),Vr.set(k+(ie-k)*Ne,te+(oe-te)*Ne,I),Oi(n.dCells,J,Hr,Vr,ce(Hr,IS),ce(Vr,DS))}};if(c.shape==="rect"){let k=c.w*U/2,te=q-K;z(G-k,j,G+k,j,3),z(G+k,j,G+k,te,3),z(G+k,te,G-k,te,3),z(G-k,te,G-k,j,3)}else if(c.shape==="diamond"){let k=c.r*U;z(G,q+k,G+k,q,3),z(G+k,q,G,q-k,3),z(G,q-k,G-k,q,3),z(G-k,q,G,q+k,3)}else{let k=c.r*U,te=Math.max(.001,Math.hypot(G-p.x,q-p.y,I-p.z)),ie=k*(Vo*fr*.5)/(te*Math.tan(Je.degToRad(ko/2))),oe=Math.max(16,Math.min(160,Math.ceil(ie*1.2/4)*4));for(let ge=0;ge<oe;ge++){let ye=ge/oe*Math.PI*2,xe=(ge+1)/oe*Math.PI*2;z(G+k*Math.cos(ye),q+k*Math.sin(ye),G+k*Math.cos(xe),q+k*Math.sin(xe),1)}}}jn(n.dCells)}function qo(n){let e=n.p,t=e.duration+e.interval;switch(n.cat.motion){case"swing":return 7*t;case"spin":return e.duration*4;case"format":return(n.keys.length-1)*t;default:return t}}function NS(n){n.units.forEach((e,t)=>{let i=e.p,s=qo(e);e.cat.motion==="spin"||e.cat.motion==="arm"?e.off=0:i.behaviour==="sequential"?e.off=t*i.duration*.3:i.behaviour==="sync"?e.off=0:e.off=zn(e.order*31+t+1)*s})}var ir=new Pi;function gf(n,e,t,i,s){let r=n.p,o=r.duration+r.interval,a=qo(n),l=n.keys.length-2,c=(e%a+a)%a,h=Math.min(l,Math.floor(c/o)),u=c-h*o,d=n.keys[h],g=n.keys[h+1],m=u>=r.duration?1:i(u/r.duration);if(s){let y=g.pos.x-d.pos.x,p=g.pos.y-d.pos.y,f=Math.hypot(y,p)||1,x=.3*f*n.curveSign*(h%2?-1:1),_=(d.pos.x+g.pos.x)/2+p/f*x,T=(d.pos.y+g.pos.y)/2-y/f*x,C=(d.pos.z+g.pos.z)/2+.15*f;t.pos.set((1-m)*(1-m)*d.pos.x+2*(1-m)*m*_+m*m*g.pos.x,(1-m)*(1-m)*d.pos.y+2*(1-m)*m*T+m*m*g.pos.y,(1-m)*(1-m)*d.pos.z+2*(1-m)*m*C+m*m*g.pos.z)}else t.pos.lerpVectors(d.pos,g.pos,m);return t.q.slerpQuaternions(d.q,g.q,m),t.dims.lerpVectors(d.dims,g.dims,m),t}function dh(n,e,t){let i=n.p,s=n.cat.motion,r=qo(n);if(s==="swing"){if(gf(n,e,t,Uf,i.path==="curve"),i.quant){let o=Je.degToRad(i.quant);ir.setFromQuaternion(t.q,"YXZ"),ir.set(Math.round(ir.x/o)*o,Math.round(ir.y/o)*o,Math.round(ir.z/o)*o,"YXZ"),t.q.setFromEuler(ir)}return t}if(s==="arm")return _S(n,e,t);if(s==="format")return gf(n,e,t,iS,!0),n.g&&n.g.follower&&t.pos.multiplyScalar(.3),t;if(s==="spin"){let o=e/r+n.phase,a=Math.PI*2*o,l=Je.degToRad(i.tilt);return t.pos.copy(n.E),t.q.setFromEuler(new Pi(l*Math.sin(a),l*.5*Math.cos(a),a*i.spin,"XYZ")),t.dims.copy(n.dims),t}return t.pos.copy(n.E),t.q.identity(),t.dims.copy(n.dims),t}function Gf(n){let e=`${n.p.reverse}|${n.p.lineColor}`;if(n._col&&n._colKey===e)return n._col;let t=rh(n.cat).map(s=>new Re(s)),i=n.cat.stops||t.map((s,r)=>r/(t.length-1));return n.p.reverse&&(t=t.reverse(),i=i.map(s=>1-s).reverse()),n.p.lineColor==="white"&&(t=[new Re("#FFFFFF"),new Re("#FFFFFF")],i=[0,1]),n.p.lineColor==="black"&&(t=[new Re("#000000"),new Re("#000000")],i=[0,1]),n._col={A:t[0],B:t[t.length-1],list:t,stops:i},n._colKey=e,n._col}var de={yaw:0,pitch:0,ty:0,tp:0,vy:0,vp:0,active:!1,last:null,releasedAt:0,start:null};function Yo(){de.ty=de.tp=de.vy=de.vp=0}var Mn=new Map,Bi=null;function zi(n){ne.camDist=Math.round(Je.clamp(n,.15,2.5)*100)/100,Hi()}bt.addEventListener("pointerdown",n=>{if(Mn.set(n.pointerId,[n.clientX,n.clientY]),Mn.size===2){let[e,t]=[...Mn.values()];Bi={d0:Math.hypot(e[0]-t[0],e[1]-t[1])||1,z0:ne.camDist},de.active=!1,de.vy=de.vp=0,de.ty=de.yaw0,de.tp=de.pitch0;try{bt.setPointerCapture(n.pointerId)}catch{}return}Mn.size>2});bt.addEventListener("pointermove",n=>{if(Mn.has(n.pointerId)&&(Mn.set(n.pointerId,[n.clientX,n.clientY]),Bi&&Mn.size>=2)){let[e,t]=[...Mn.values()];zi(Bi.z0*Bi.d0/(Math.hypot(e[0]-t[0],e[1]-t[1])||1))}});var Wf=n=>{Mn.delete(n.pointerId),Mn.size<2&&Bi&&(Bi=null,de.start=null,de.pinched=!0),Mn.size||setTimeout(()=>{de.pinched=!1},0)};bt.addEventListener("pointerup",Wf);bt.addEventListener("pointercancel",Wf);if(!oh){let n=1;bt.addEventListener("gesturestart",e=>{e.preventDefault(),n=ne.camDist}),bt.addEventListener("gesturechange",e=>{e.preventDefault(),zi(n/(e.scale||1))}),bt.addEventListener("gestureend",e=>e.preventDefault())}document.getElementById("zoomOut").addEventListener("click",()=>zi(ne.camDist*1.25));document.getElementById("zoomIn").addEventListener("click",()=>zi(ne.camDist/1.25));document.getElementById("zoomFit").addEventListener("click",()=>{zi(ne.edit?Wr[ne.edit].fit??1:1),ne.panX=0,ne.panY=0,Hi()});bt.addEventListener("pointerdown",n=>{if(!(Bi||Mn.size>1)){de.active=!0,de.vy=0,de.vp=0,de.last=[n.clientX,n.clientY],de.start=[n.clientX,n.clientY],de.yaw0=de.ty,de.pitch0=de.tp;try{bt.setPointerCapture(n.pointerId)}catch{}}});bt.addEventListener("pointermove",n=>{if(!de.active||Bi)return;let e=-(n.clientX-de.last[0])*.005,t=-(n.clientY-de.last[1])*.005;de.ty+=e,de.tp=Je.clamp(de.tp+t,-1.2,1.2),de.vy=de.vy*.5+e*.5,de.vp=de.vp*.5+t*.5,de.last=[n.clientX,n.clientY]});var Xf=()=>{de.active&&(de.active=!1,de.releasedAt=performance.now())},yf=new Ya,OS=new Tn(new w(0,0,1),0);function FS(n,e){if(!ne.edit||!ne.on.has(ne.edit))return;let t=bt.getBoundingClientRect(),i=(n-t.left)/t.width*2-1,s=-((e-t.top)/t.height*2-1);qf(Yr),yf.setFromCamera(new Ke(i,s),Mt);let r=new w;if(!yf.ray.intersectPlane(OS,r))return;let{Ws:o,Hs:a}=an(),l=sh();l.posX=Je.clamp(r.x/o+.5,.05,.95),l.posY=Je.clamp(.5-r.y/a,.05,.95),Hi(),Bf(ne.edit),pn=!0,_s()}bt.addEventListener("pointerup",n=>{let e=de.start&&!de.pinched?Math.hypot(n.clientX-de.start[0],n.clientY-de.start[1]):99;Xf(),e<5&&(de.ty=de.yaw0,de.tp=de.pitch0,de.vy=de.vp=0,FS(n.clientX,n.clientY))});bt.addEventListener("pointercancel",Xf);bt.addEventListener("wheel",n=>{n.preventDefault(),zi(ne.camDist*Math.exp(n.deltaY*(n.ctrlKey?.01:.0015)))},{passive:!1});function jc(n,e,t,i){return new w(n.x+Math.sin(e)*Math.cos(t)*i,n.y+Math.sin(t)*i,n.z+Math.cos(e)*Math.cos(t)*i)}var BS={pos:new w,q:new et,dims:new w},Ao=0;function _f(){for(let n of Wo)if(yt[n]&&yt[n].units.length)return yt[n].units[0];return null}function qf(n){let{Ws:e,Hs:t,D:i}=an(),s=new w,r=ne.camDist,o=e*.46,a,l,c=new w(0,0,i*r),h=new w;if(ne.camera==="front")a=c.clone(),l=h.clone();else if(ne.camera==="low"){let d=Math.sin(n*.2)*.05,g=Math.tan(Je.degToRad(ko/2))*Mt.aspect;l=s.clone().add(new w(-.2*o,.03*o,-.25*o)),a=jc(s,Je.degToRad(24)+d,Je.degToRad(-19),Math.max(1.9*o,.75*o/g)*r)}else if(ne.camera==="side"){let d=Math.sin(n*.18)*.08;a=jc(s,Je.degToRad(78)+d,Je.degToRad(-6),2.2*o*r),l=s.clone().add(new w(0,0,-.15*o))}else if(ne.camera==="orbit")a=jc(s,Je.degToRad(35)*Math.sin(n*.3),Je.degToRad(-8),i*.75*r),l=s.clone();else{let d=_f(),g=d?dh(d,qr(d.g)-d.off,BS).pos.clone():s.clone();a=g.clone().add(new w(e*.12,-t*.18,i*.45*r)),l=g.clone().lerp(d?d.E:s,.5)}if(ne.returnFront){let d=_f(),g=!1;if(d&&d.keys){let m=d.p.duration+d.p.interval,y=qo(d),p=((qr(d.g)-d.off)%y+y)%y;g=p-Math.floor(p/m)*m>d.p.duration}Ao+=((g?1:0)-Ao)*.06,a.lerp(c,Ao),l.lerp(h,Ao)}if(!de.active&&!gs&&(de.ty+=de.vy,de.tp=Je.clamp(de.tp+de.vp,-1.2,1.2),de.vy*=.93,de.vp*=.93),gs?(de.yaw=de.ty,de.pitch=de.tp):(de.yaw+=(de.ty-de.yaw)*.14,de.pitch+=(de.tp-de.pitch)*.14),de.yaw||de.pitch){let d=a.clone().sub(l);d.applyAxisAngle(new w(0,1,0),de.yaw);let g=new w().crossVectors(new w(0,1,0),d).normalize();d.applyAxisAngle(g,de.pitch),a=l.clone().add(d)}let u=new w(ne.panX*e*.3,ne.panY*t*.3,0);Mt.position.copy(a.add(u)),Mt.lookAt(l.add(u)),Mt.updateMatrixWorld()}var On={pos:new w,q:new et,dims:new w},sr={pos:new w,q:new et,dims:new w},Yf=new Re,FM=new w(0,1,0),vf={partner:{},leader:null},xf=new Set(["grid","net"]);function Sf(n){let e=n.p;switch(n.cat.motion){case"swing":case"format":case"arm":return e.duration+e.interval;case"spin":return e.duration;case"net":return e.duration*2.2;case"grid":return e.tick*8;default:return 1}}var qr=n=>(Bn-n.t0)*n.tscale+(n.phase||0),Mf={pos:new w,q:new et,dims:new w},Qc=new w;function bf(n,e){if(n.role===e)return;n.role=e;let t=e==="follow"?-2e4:0;n.units.forEach(i=>i.meshes.forEach((s,r)=>{s.renderOrder=t+i.order*1e3+(Xr-r)})),n.dyn.forEach(i=>i.layers.forEach((s,r)=>{s.mesh.renderOrder=t-1e4+n.order*1e3+r}))}function zS(){let n=[...ne.on].filter(m=>yt[m]),e=m=>{m.follower=!1,m.tscale=1,m.phase=0,m.dim=1,m.echoMul=1,m.group.position.set(0,0,0),m.group.scale.setScalar(1),bf(m,"lead")};if(n.length<2){n.forEach(m=>e(yt[m])),vf.leader=null;return}let t=n.filter(m=>!xf.has(yt[m].cat.motion)),i=t[0]||n[0],s=yt[i];vf.leader=i,e(s);let r=Sf(s),{Ws:o}=an(),a=.46*o;if(Qc.set(0,0,0),s.units.length){let m=s.units[0];dh(m,qr(s)-m.off,Mf),Qc.copy(Mf.pos).sub(m.E)}let c=t.filter(m=>m===i||yt[m].cat.motion!=="format").length,h=a*(c===2?.62:.5),u=c>1?c===2?.78:.66:1,d=m=>(m-(c-1)/2)*h;c>1&&(s.group.scale.setScalar(u),s.group.position.set(d(0),0,0));let g=0;n.forEach(m=>{if(m===i)return;let y=yt[m],p=Sf(y),f=p>=r?r*Math.max(1,Math.round(p/r)):r/Math.max(1,Math.round(r/p));if(y.tscale=p/f,y.phase=r*.5*y.tscale,bf(y,"follow"),xf.has(y.cat.motion)){y.follower=!1,y.dim=t.length?.5:1,y.echoMul=1,y.group.position.set(0,0,0);return}y.cat.motion!=="format"&&g++,y.follower=!0,y.dim=1,y.echoMul=.5;let x=y.cat.motion==="format"?new w(d(0),0,-a*.5):new w(d(g),-a*.05*g,-a*.3);y.group.scale.setScalar(y.cat.motion==="format"?1:u),y.follow.lerp(x.add(Qc.clone().multiplyScalar(u*.5)),gs||Uo?1:.08),y.group.position.copy(y.follow)}),n.forEach(m=>yt[m].dyn.forEach(y=>{y.mul=yt[m].dim}))}function kS(){zS(),Object.values(yt).forEach(n=>{n.units.forEach(e=>{let t=e.p,i=e.cat.motion==="format"?1:Math.min(Xr,t.echoLength),s=Dn.spacing/t.echoDensity,r=Mt.position.distanceTo(e.E),o=t.distanceFade,a=Gf(e),l=!1;for(let c=0;c<Xr;c++){let h=e.meshes[c];if(c>=i){h.visible=!1;continue}if(dh(e,qr(n)-e.off-c*s,On),c>0&&l&&On.pos.distanceTo(sr.pos)/e.w+(1-Math.abs(On.q.dot(sr.q)))*40+On.dims.distanceTo(sr.dims)/e.w<.004){h.visible=!1;continue}sr.pos.copy(On.pos),sr.q.copy(On.q),sr.dims.copy(On.dims),l=!0,h.visible=!0,h.position.copy(On.pos),h.quaternion.copy(On.q),h.scale.copy(On.dims);let u=c/i;if(h.material.color.copy(Yf.copy(a.A).lerp(a.B,u*t.colorShift)),c===0){h.material.opacity=Dn.headOpacity;continue}let d=Je.clamp((r+o-Mt.position.distanceTo(On.pos))/o,0,1);gi(h.material.color,(t.air??0)*(.85*Math.pow(u,.7)+.35*(1-d))),h.material.opacity=Math.min(1,Dn.echoBase*Math.pow(1-u,Dn.falloff)*(Dn.nearMin+(1-Dn.nearMin)*d)*t.echoOpacity*(n.echoMul??1))}}),n.update&&n.update(n,qr(n))})}function dr(n){Gr.set(ne.bg),pi.setClearColor(ne.bg,1),qf(n),kS(),pi.render(zo,Mt)}var Ef=performance.now(),Yr=0,Co=1;function $f(n){let e=Math.min(.1,(n-Ef)/1e3);if(Ef=n,!Uo){let t=de.active||Math.abs(de.vy)+Math.abs(de.vp)>5e-4;Co+=((t?.1:1)-Co)*(t?.2:.04),pn&&(Bn+=e*Co*(ne.speed??1)),Yr+=e*Co,dr(Yr)}requestAnimationFrame($f)}var Zf=document.getElementById("playBtn");function _s(){document.getElementById("pIcon1").style.display=pn?"":"none",document.getElementById("pIcon2").style.display=pn?"":"none",document.getElementById("playIcon").style.display=pn?"none":"",Zf.setAttribute("aria-label",rt(pn?"pause":"play"))}function Jf(){mi||(pn=!pn,_s())}function Kf(){mi||(Bn=0,pn=!0,_s())}Zf.addEventListener("click",Jf);var fh=document.querySelector(".window");document.getElementById("resetBtn").addEventListener("click",()=>{location.reload()});document.getElementById("panelBtn").addEventListener("click",()=>{fh.classList.toggle("panel-hidden")});document.getElementById("fullBtn").addEventListener("click",()=>{let n=document,e=n.documentElement;n.fullscreenElement||n.webkitFullscreenElement?(n.exitFullscreen||n.webkitExitFullscreen).call(n):e.requestFullscreen||e.webkitRequestFullscreen?(e.requestFullscreen||e.webkitRequestFullscreen).call(e):fh.classList.add("panel-hidden")});oh&&innerWidth<1e3&&fh.classList.add("panel-hidden");document.getElementById("replayBtn").addEventListener("click",Kf);var eh=["low","side","orbit","fly","front"];window.addEventListener("keydown",n=>{n.target.closest("input, select, textarea")||(n.code==="Space"?(n.preventDefault(),Jf()):n.key==="r"||n.key==="R"?Kf():n.key==="c"||n.key==="C"?(ne.camera=eh[(eh.indexOf(ne.camera)+1)%eh.length],Yo(),Hi()):n.key==="+"||n.key==="="?zi(ne.camDist/1.25):n.key==="-"||n.key==="_"?zi(ne.camDist*1.25):n.key==="0"&&document.getElementById("zoomFit").click())});var th=document.getElementById("toast");function ki(n,e=2200){th.textContent=n,th.hidden=!1,clearTimeout(ki.h),ki.h=setTimeout(()=>{th.hidden=!0},e)}function $o(n){let e=Wo.filter(r=>ne.on.has(r)).join("-")||"empty",t=new Date,i=r=>String(r).padStart(2,"0"),s=`${t.getFullYear()}${i(t.getMonth()+1)}${i(t.getDate())}-${i(t.getHours())}${i(t.getMinutes())}${i(t.getSeconds())}`;return`material-media_${e}${n==="mp4"&&ne.exportLoop?"_loop":""}_${s}.${n}`}function Zo(n,e){let t=document.createElement("a");t.href=n,t.download=e,document.body.appendChild(t),t.click(),t.remove()}function $r(n){["exportPng","exportMp4","exportSvg"].forEach(t=>{let i=document.getElementById(t);i&&(i.disabled=n)});let e=document.getElementById("exportMp4");e&&(e.textContent=rt(n?"exporting":"exportMp4"))}var Jo={standard:{png:1,mbps:[16,40],offline:!1},high:{png:2,mbps:[60,140],offline:!0},max:{png:4,mbps:[100,200],offline:!0}};function HS(n,e){return Math.max(1,Math.min(Jo[ne.exportQuality].png,Math.floor(8192/Math.max(n,e))))}function jf(n,e=1){let[t,i]=as[ne.exportSize],s=t*e,r=i*e;gs=!0,Go(s,r,1,!1),dr(Yr);let o=n(s,r);return gs=!1,ys(),o}function ph(){return ne.on.size?!1:(ki(rt("nothingToExport")),!0)}function VS(){if(ph())return;let[n,e]=as[ne.exportSize];jf(()=>{Zo(pi.domElement.toDataURL("image/png"),$o("png"))},HS(n,e)),ki(rt("exported"))}async function GS(){mi||ph()||(Jo[ne.exportQuality].offline||ne.exportLoop)&&window.VideoEncoder&&await WS()||XS()}async function WS(){let[n,e]=as[ne.exportSize],t=60,i=Math.round(ne.exportDuration*t),s=n*e>1920*1080,r=Jo[ne.exportQuality].mbps[s?1:0]*1e6,o={standard:22,high:16,max:10}[ne.exportQuality]??16,a=[{codec:s?"avc1.640033":"avc1.64002A",mux:"avc"},{codec:"vp09.00.51.08",mux:"vp9"}],l=null,c=null;for(let T of a){for(let C of["quantizer","constant","variable"]){let R={codec:T.codec,width:n,height:e,framerate:t,latencyMode:"quality",bitrateMode:C};C!=="quantizer"&&(R.bitrate=r),T.mux==="avc"&&(R.avc={format:"avc"});try{if((await VideoEncoder.isConfigSupported(R)).supported){l=T,c=R;break}}catch{}}if(l)break}if(!l)return!1;let h,u;try{({Muxer:h,ArrayBufferTarget:u}=await Promise.resolve().then(()=>(Gd(),Vd)))}catch{return!1}mi=!0,Uo=!0,gs=!0,$r(!0);let d=pn;Go(n,e,s?1.5:2,!1);let m=document.createElement("canvas");m.width=n,m.height=e;let y=m.getContext("2d",{alpha:!1});y.imageSmoothingEnabled=!0,y.imageSmoothingQuality="high";let p=new h({target:new u,video:{codec:l.mux,width:n,height:e,frameRate:t},fastStart:"in-memory"}),f=null,x=new VideoEncoder({output:(T,C)=>p.addVideoChunk(T,C),error:T=>{f=T}});x.configure(c);let _=document.getElementById("exportMp4");try{let T=Bn,C=Yr,R=ne.speed??1,A=i/t,O=ne.exportLoop?Math.min(1.5,A*.25):0;for(let M=0;M<i&&!f;M++){let N=M/t;N<O?(Bn=T+(N+A)*R,dr(C+N+A),y.globalAlpha=1,y.drawImage(pi.domElement,0,0,n,e),Bn=T+N*R,dr(C+N),y.globalAlpha=Je.smootherstep(N,0,O),y.drawImage(pi.domElement,0,0,n,e),y.globalAlpha=1):(Bn=T+N*R,dr(C+N),y.drawImage(pi.domElement,0,0,n,e));let G=new VideoFrame(m,{timestamp:Math.round(M*1e6/t),duration:Math.round(1e6/t)}),q={keyFrame:M%10===0};for(c.bitrateMode==="quantizer"&&(l.mux==="avc"?q.avc={quantizer:o}:q.vp9={quantizer:Math.round(o*2.5)}),x.encode(G,q),G.close(),M%15===0&&(_&&(_.textContent=`${rt("exporting")} ${Math.round(M/i*100)}%`),await new Promise(I=>setTimeout(I,0)));x.encodeQueueSize>8;)await new Promise(I=>setTimeout(I,2))}if(await x.flush(),f)throw f;p.finalize();let v=URL.createObjectURL(new Blob([p.target.buffer],{type:"video/mp4"}));Zo(v,$o("mp4")),setTimeout(()=>URL.revokeObjectURL(v),5e3),ki(l.mux==="avc"?rt("exported"):rt("vp9Note"),l.mux==="avc"?2200:5e3)}catch{ki(rt("exportFailed"),4e3)}finally{try{x.close()}catch{}Uo=!1,mi=!1,gs=!1,pn=d,$r(!1),ys(),_s()}return!0}function XS(){if(!window.MediaRecorder)return;let e=["video/mp4;codecs=avc1.640028","video/mp4;codecs=avc1.42E01E","video/mp4","video/webm;codecs=vp9","video/webm"].find(a=>MediaRecorder.isTypeSupported(a));if(!e)return;let t=e.startsWith("video/mp4"),[i,s]=as[ne.exportSize];mi=!0,$r(!0),Go(i,s,1,!1),pn=!0,_s();let r=new MediaRecorder(pi.domElement.captureStream(60),{mimeType:e,videoBitsPerSecond:Jo[ne.exportQuality].mbps[i*s>1920*1080?1:0]*1e6}),o=[];r.ondataavailable=a=>{a.data.size&&o.push(a.data)},r.onstop=()=>{let a=URL.createObjectURL(new Blob(o,{type:e.split(";")[0]}));Zo(a,$o(t?"mp4":"webm")),setTimeout(()=>URL.revokeObjectURL(a),5e3),mi=!1,$r(!1),ys(),ki(rt(t?"exported":"mp4Fallback"),t?2200:4500)},r.start(),setTimeout(()=>r.stop(),ne.exportDuration*1e3)}function wf(n,e,t,i){let s=0,r=1,o=e.x-n.x,a=e.y-n.y,l=(u,d)=>{if(u===0)return d>=0;let g=d/u;if(u<0){if(g>r)return!1;g>s&&(s=g)}else{if(g<s)return!1;g<r&&(r=g)}return!0};if(!l(-o,n.x)||!l(o,t-n.x)||!l(-a,n.y)||!l(a,i-n.y))return!1;let c=n.x,h=n.y;return r<1&&(e.x=c+o*r,e.y=h+a*r),s>0&&(n.x=c+o*s,n.y=h+a*s),!0}function Qf(){if(ph())return;let n=jf((t,i)=>{let s=Math.min(t,i)/jt.basis,r=new w,o=new w,a=new w,l=new w,c=(d,g)=>(o.copy(d).applyMatrix4(Mt.matrixWorldInverse),o.z>-Mt.near?!1:(g.copy(d).project(Mt),g.set((g.x+1)/2*t,(1-g.y)/2*i,0),!0)),h=()=>`<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${l.x.toFixed(2)}" y2="${l.y.toFixed(2)}"/>`,u=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${i}" width="${t}" height="${i}">
<rect width="100%" height="100%" fill="${ne.bg}"/>
`;return zo.updateMatrixWorld(!0),Wo.filter(d=>yt[d]).forEach(d=>{let g=yt[d];u+=`<g id="${d}">
`,g.dyn.forEach((m,y)=>m.layers.forEach((p,f)=>{if(!p.mesh.visible||p.mesh.material.opacity<.01)return;let x=v=>Math.round(v*10)/10,_=new Set,T=[],C=new Map,R=new Map;for(let v=0;v<p.n;v++){let M=v*6;r.set(p.pos[M],p.pos[M+1],p.pos[M+2]);let N=c(r,a);r.set(p.pos[M+3],p.pos[M+4],p.pos[M+5]);let G=c(r,l);if(!N||!G||!wf(a,l,t,i))continue;let q=x(a.x),I=x(a.y),U=x(l.x),Y=x(l.y),J=q<U||q===U&&I<=Y?`${q},${I},${U},${Y}`:`${U},${Y},${q},${I}`;if(_.has(J))continue;_.add(J);let Z=p.col[M],$=p.col[M+1],K=p.col[M+2],j=ie=>ie&&Math.abs(Z-ie.r)+Math.abs($-ie.g)+Math.abs(K-ie.b)<.12,ce=`${q},${I}`,z=`${U},${Y}`,k=C.get(ce),te=R.get(z);if(j(k)){C.delete(ce);let ie=k.pts,oe=ie.length,ge=ie[oe-4],ye=ie[oe-3],xe=ie[oe-2],Ne=ie[oe-1],F=(xe-ge)*(Y-ye)-(Ne-ye)*(U-ge),Dt=Math.hypot(U-ge,Y-ye)||1;Math.abs(F)/Dt<.25&&(xe-ge)*(U-xe)+(Ne-ye)*(Y-Ne)>=0?(ie[oe-2]=U,ie[oe-1]=Y):ie.push(U,Y),C.has(z)||C.set(z,k)}else if(j(te)){R.delete(z);let ie=te.pts,oe=ie[2],ge=ie[3],ye=ie[0],xe=ie[1],Ne=(ye-oe)*(I-ge)-(xe-ge)*(q-oe),F=Math.hypot(q-oe,I-ge)||1;Math.abs(Ne)/F<.25&&(ye-oe)*(q-ye)+(xe-ge)*(I-xe)>=0?(ie[0]=q,ie[1]=I):ie.unshift(q,I),R.has(ce)||R.set(ce,te)}else{let ie={pts:[q,I,U,Y],r:Z,g:$,b:K,col:"#"+Yf.setRGB(Z,$,K).getHexString()};T.push(ie),C.has(z)||C.set(z,ie),R.has(ce)||R.set(ce,ie)}}let A=new Map;T.forEach(v=>{let M="M"+v.pts.join(" ");A.has(v.col)?A.get(v.col).push(M):A.set(v.col,[M])});let O=[...A].map(([v,M])=>`<path stroke="${v}" d="${M.join("")}"/>`);O.length&&(u+=`<g id="${d}-d${y+1}-${f+1}" stroke-opacity="${p.mesh.material.opacity.toFixed(3)}" stroke-width="${(m.px*s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" fill="none">${O.join("")}</g>
`)})),g.units.forEach((m,y)=>{for(let p=m.meshes.length-1;p>=0;p--){let f=m.meshes[p];if(!f.visible)continue;let x="";for(let _=0;_<Ii.length;_+=6){r.set(Ii[_],Ii[_+1],Ii[_+2]).applyMatrix4(f.matrixWorld);let T=c(r,a);r.set(Ii[_+3],Ii[_+4],Ii[_+5]).applyMatrix4(f.matrixWorld);let C=c(r,l);T&&C&&wf(a,l,t,i)&&(x+=h())}x&&(u+=`<g id="${d}-u${y+1}-${p===0?"screen":`echo-${String(p).padStart(3,"0")}`}" stroke="#${f.material.color.getHexString()}" stroke-opacity="${f.material.opacity.toFixed(3)}" stroke-width="${(jt.px*s).toFixed(2)}" stroke-linecap="round" fill="none">${x}</g>
`)}}),u+=`</g>
`}),u+`</svg>
`}),e=URL.createObjectURL(new Blob([n],{type:"image/svg+xml"}));Zo(e,$o("svg")),setTimeout(()=>URL.revokeObjectURL(e),5e3),ki(rt("exported"))}Lf();ys();Xo();bt.style.background=ne.bg;requestAnimationFrame($f);window.__mm={state:ne,toggleCategory:Rf,setCat:Ro,setGlobal:Pf,get clock(){return Bn},set clock(n){Bn=n},pause(){pn=!1,_s()},exportSVG:Qf,get groups(){return yt},renderFrame:dr};
