(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,64143,a=>{"use strict";var b=a.i(90072),c=a.i(8560);let d=Math.PI/180,e={eye:1.769,climb:1.55,high:.333,lean:.1,end:255,tip:1.6,roll:-3.7,lift:.04},f={eye:2,climb:2.5,high:.42,lean:.3,end:290,tip:0,roll:0,lift:0},g=`
  uniform float uRadius, uClimb, uLean, uLift, uFlip, uEnd;
  uniform vec4 uTilt;

  /* A place on the band: the angle around it, 0 in front, and the distance above its middle line. */
  vec3 wind(float around, float up) {
    float a = around + uLean * up / uRadius;
    vec3 p = vec3(sin(a) * uRadius, up - uClimb * around, cos(a) * uRadius);
    p.yz = mat2(uTilt.x, uTilt.y, -uTilt.y, uTilt.x) * p.yz;
    p.xy = mat2(uTilt.z, uTilt.w, -uTilt.w, uTilt.z) * p.xy;
    return vec3(p.x * uFlip, p.y + uLift, p.z);
  }
`,h=()=>new Promise(a=>setTimeout(a,16)),i=a=>new b.Es().setStyle(a,b.Rg);a.s(["createRibbon",0,async function(a,j,k,l){var m;let n,o,p,q,r=a.getContext("webgl2",{antialias:!0,alpha:!0,failIfMajorPerformanceCaveat:!0});if(!r)throw Error("No WebGL");let s=new c.f({canvas:a,context:r});s.debug.checkShaderErrors=!1;let t=new b.P6,u=new b.zm;await h();let v=(m=600>Math.min(innerWidth,innerHeight)?384:640,n=Math.ceil(j.length/5),o=Math.round(m/1.2),p=m/120,(q=new b.U7(null,5*m,o*n,b.Tr)).magFilter=b.VV,q.minFilter=b.Q4,q.anisotropy=8,q.source.dataReady=!1,q.needsUpdate=!0,{texture:q,cell:new b.wq(.2,1/n),place:a=>[a%5,Math.floor(a/5)],draw:async()=>{let a=await Promise.all(j.map(async({name:a})=>{let b=new Image;return b.src="data:image/svg+xml,"+encodeURIComponent(l(a).replace("<svg",`<svg width="${m/2}" height="${m/2}" color="#fff" font-family="Arial, sans-serif"`)),await b.decode(),b})),c=document.createElement("canvas"),d=c.getContext("2d",{willReadFrequently:!0}),e=new b.Nk(c);c.width=5*m,c.height=o;let f=getComputedStyle(document.body).fontFamily,g=a=>d.font=`700 ${a}px ${f}`;d.direction="ltr",d.textAlign=k?"right":"left",q.generateMipmaps=!0,s.initTexture(q);for(let f=0;f<n;f++)await h(),d.fillStyle="#000",d.fillRect(0,0,c.width,o),d.fillStyle="#fff",j.slice(5*f,(f+1)*5).forEach(({name:b},c)=>{let e=(c+ +!!k)*m+(k?-11:11)*p,h=b.split(" "),i=96*p;d.drawImage(a[5*f+c],e-(k?40*p:0),11*p,40*p,40*p),g(17*p),g(17*p*Math.min(1,i/Math.max(...h.map(a=>d.measureText(a).width))));let j=h.reduce((a,b)=>{let c=a.length?`${a.at(-1)} ${b}`:b;return a.length&&d.measureText(c).width>i?[...a,b]:[...a.slice(0,-1),c]},[]);j.forEach((a,b)=>d.fillText(a,e,o-(12.5+(j.length-1-b)*19)*p))}),q.generateMipmaps=f===n-1,s.copyTextureToTexture(e,q,null,new b.wq(0,f*o))}}),w=()=>void v.draw();a.addEventListener("webglcontextrestored",w),await v.draw();let x={uRadius:{value:1},uClimb:{value:1},uLean:{value:0},uLift:{value:0},uFlip:{value:k?-1:1},uEnd:{value:1},uTilt:{value:new b.$h(1,0,1,0)},uTravel:{value:0},uStep:{value:1},uWide:{value:1},uHigh:{value:1},uPrint:{value:v.texture},uCell:{value:v.cell},uRail:{value:0},uHaze:{value:new b.wq(1e6,2e6)}},{points:y,index:z}=function(){let a=Array.from({length:7},(a,b)=>{let c=b/6*90*d;return[-.5+.075*(1-Math.cos(c)),.5-.09*(1-Math.sin(c))]}),[c]=a.at(-1),e=Array.from({length:13},(a,b)=>[c*(1-(b+1)/7),.5]),f=[...a,...e,...a.toReversed().map(([a,b])=>[-a,b])],g=f.flatMap(([a,b])=>[a,b,0,a,-b,0]),h=f.slice(1).flatMap((a,b)=>[2*b,2*b+1,2*b+2,2*b+2,2*b+1,2*b+3]);return{points:new b.f5(new Float32Array(g),3),index:h}}(),A=new b.Kx;A.instanceCount=j.length,A.setIndex(z),A.setAttribute("position",y),A.setAttribute("aPlace",new b.VZ(new Float32Array(j.map((a,b)=>b)),1)),A.setAttribute("aCell",new b.VZ(new Float32Array(j.flatMap((a,b)=>v.place(b))),2)),A.setAttribute("aBack",new b.VZ(new Float32Array(j.flatMap(a=>i(a.back).toArray())),3)),A.setAttribute("aInk",new b.VZ(new Float32Array(j.flatMap(a=>i(a.ink).toArray())),3));let B=new b.kE(A,new b.Zg({uniforms:x,side:b.Vs,vertexShader:`${g}
      attribute float aPlace;
      attribute vec2 aCell;
      attribute vec3 aBack, aInk;
      uniform float uTravel, uStep, uWide, uHigh;
      varying vec2 vAt, vCell;
      varying vec3 vBack, vInk;
      varying float vFaces, vShow;
      void main() {
        float around = uTravel + aPlace * uStep + position.x * uWide;
        vec3 here = wind(around, position.y * uHigh);
        vAt = vec2(0.5 + position.x, 0.5 - position.y);
        vCell = aCell;
        vBack = aBack;
        vInk = aInk;
        vFaces = dot(vec3(sin(around) * uFlip, 0.0, cos(around)), normalize(cameraPosition - here));
        vShow = 1.0 - smoothstep(uEnd - 0.5, uEnd, abs(around));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(here, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uPrint;
      uniform vec2 uCell, uHaze;
      varying vec2 vAt, vCell;
      varying vec3 vBack, vInk;
      varying float vFaces, vShow;
      void main() {
        /* The print can be read from both sides */
        vec2 at = vec2(gl_FrontFacing ? vAt.x : 1.0 - vAt.x, vAt.y);
        vec3 colour = mix(vBack, vInk, texture2D(uPrint, (vCell + at) * uCell).r);
        colour *= mix(0.74, 1.0, smoothstep(0.0, 0.75, abs(vFaces)));
        float clear = vShow * mix(1.0, 0.84, smoothstep(0.0, -0.8, vFaces)); // the page shows through a little in the distance
        gl_FragColor = vec4(colour, 1.0) * clear * (1.0 - smoothstep(uHaze.x, uHaze.y, gl_FragCoord.y));
      }`}));B.frustumCulled=!1,t.add(B);let C=new b.ld;C.setAttribute("position",new b.f5(new Float32Array(Array.from({length:161},(a,b)=>[b/160,1,0,b/160,-1,0]).flat()),3)),C.setIndex(Array.from({length:160},(a,b)=>[2*b,2*b+1,2*b+2,2*b+2,2*b+1,2*b+3]).flat());let D=new b.kE(C,new b.Zg({uniforms:x,transparent:!0,depthWrite:!1,side:b.Vs,vertexShader:`${g}
      uniform float uTravel, uStep, uWide, uHigh;
      varying float vAcross, vDark;
      void main() {
        float along = mix(-0.5 * uWide, ${(j.length-1).toFixed(1)} * uStep + 0.5 * uWide, position.x), around = uTravel + along;
        vAcross = position.y;
        vDark = smoothstep(0.62, 0.95, cos(around)) * (1.0 - smoothstep(1.4, 1.9, abs(around))) * smoothstep(0.0, 0.03, position.x) * (1.0 - smoothstep(0.97, 1.0, position.x));
        vec3 here = wind(around, position.y * uHigh * 0.72) + vec3(0.03 * uFlip, -0.075, -0.2) * uRadius;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(here, 1.0);
      }`,fragmentShader:"varying float vAcross, vDark;\nvoid main() { gl_FragColor = vec4(0.02, 0.16, 0.2, 0.3 * vDark * (1.0 - smoothstep(0.45, 1.0, abs(vAcross)))); }"}));D.frustumCulled=!1,t.add(D);let E=new b.ld;E.setAttribute("position",new b.f5(new Float32Array(Array.from({length:240},(a,b)=>[b/239*2-1,0,0]).flat()),3));let F=[-.6,.6].map(a=>{let c=new b.DL(E,new b.Zg({uniforms:{...x,uUp:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`${g}
uniform float uUp, uHigh;
varying float vShow;
        void main() {
          float around = position.x * uEnd;
          vec3 here = wind(around, uUp * uHigh);
          vShow = 1.0 - smoothstep(0.55, 1.0, abs(position.x));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(here, 1.0);
        }`,fragmentShader:`uniform vec2 uHaze;
uniform float uRail;
varying float vShow;
void main() { gl_FragColor = vec4(0.05, 0.35, 0.42, 0.22 * uRail * vShow * (1.0 - smoothstep(uHaze.x, uHaze.y, gl_FragCoord.y))); }`}));return c.frustumCulled=!1,t.add(c),c}),G=1,H=1,I=1,J=64,K=1,L=1,M=0,N=()=>{let a=Math.min(devicePixelRatio,2,Math.sqrt(4e6/(G*I)));s.setDrawingBufferSize(G,I,Math.max(Math.min(a,1),a*L))};function O({turn:a,pointer:b}){let c=s.getPixelRatio(),d=x.uEnd.value+x.uWide.value/2;x.uHaze.value.set((I-1.7*J)*c,(I-.7*J)*c),x.uTravel.value=d-(2*d+M)*a,x.uRail.value=Math.min(1,12*a,(1-a)*8),u.position.set(b[0]*G*.02,-b[1]*H*.02,K),u.lookAt(0,0,0),s.render(t,u)}return{resize:function(a,b,c,g){[G,H,I,J]=[a,b,c,g],N();let h=H>G,i=h?f:e,k=h?Math.min(.47*G,.3*H):.3505*Math.min(G,1.8*H),l=1.2*i.high;x.uRadius.value=k,x.uClimb.value=i.climb*k/(2*Math.PI),x.uLean.value=i.lean,x.uLift.value=i.lift*k,x.uHigh.value=i.high*k,x.uWide.value=l,x.uStep.value=l+1.1*d,x.uEnd.value=i.end*d,x.uTilt.value.set(Math.cos(i.tip*d),Math.sin(i.tip*d),Math.cos(i.roll*d),Math.sin(i.roll*d)),M=(j.length-1)*x.uStep.value,K=i.eye*k,u.fov=2*Math.atan(H/2/K)/d,u.aspect=G/H,u.near=.05*K,u.far=4*K,u.setViewOffset(G,H,0,0,G,I)},render:O,warm:async()=>{let a=s.getContext(),b=new Uint8Array(4);await s.compileAsync(t,u);let c=1/0;for(let d=0;d<4;d++){await h();let e=performance.now();O({turn:.5,pointer:[0,0]}),a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,b),d&&(c=Math.min(c,performance.now()-e))}return s.clear(),c},tune:a=>{L*=a,N()},dispose:()=>{for(let b of(a.removeEventListener("webglcontextrestored",w),v.texture.dispose(),[B,D,...F]))b.geometry.dispose(),b.material.dispose();s.dispose()}}}])}]);