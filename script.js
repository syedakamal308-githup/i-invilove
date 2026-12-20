// Register the entrance action immediately so unrelated page features cannot block it.
(()=>{
 const button=document.getElementById("openEnvelope");
 if(!button) return;
 let entering=false;
 button.addEventListener("click",()=>{
  if(entering) return;
  const intro=document.getElementById("introScreen");
  const site=document.getElementById("site");
  if(!intro || !site) return;
  entering=true;
  button.disabled=true;
  intro.classList.add("opening");
  // Audio is optional; the gate animation and navigation must work without it.
  try { if(typeof startMusic==="function") startMusic(); } catch(e) {}
  try { if(typeof makePetals==="function") makePetals(); } catch(e) {}
  const finish=()=>{
   intro.classList.add("hide");
   document.body.classList.remove("locked");
   site.classList.add("entered");
   window.setTimeout(()=>{intro.style.display="none";},1000);
  };
  window.setTimeout(finish, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 1900);
 });
})();

const eventData=[
 {name:"Dholki",symbol:"♫",label:"PAKISTANI WEDDING",desc:"A lively evening of dhol beats, music, laughter and family traditions.",theme:"Dholki Green",className:"dholki",flower:"✿",decor:"Genda phool strings",palette:"Emerald green · Marigold yellow",details:["Genda phool garlands","Dhol & musical motifs","Green and gold invitation","Family dholki gathering"]},
 {name:"Mayun",symbol:"☼",label:"PAKISTANI WEDDING",desc:"A sunlit celebration of ubtan, blessings, yellow hues and joyful rituals.",theme:"Mayun Yellow",className:"mayun",flower:"❀",decor:"White flowers & ubtan",palette:"Marigold yellow · White",details:["Yellow and ivory palette","White flowers & ubtan bowls","Traditional sweets","Mayun ceremony details"]},
 {name:"Mehndi",symbol:"❧",label:"PAKISTANI WEDDING",desc:"A colourful night of henna, roses, tulips, sweets and celebration.",theme:"Mehndi Garden",className:"mehndi",flower:"❀",decor:"Roses & tulips",palette:"Mehndi green · Rose pink",details:["Mehndi green accents","Rose and tulip flowers","Henna-inspired patterns","Sweets and dhol motifs"]},
 {name:"Shadi",symbol:"♕",label:"PAKISTANI WEDDING",desc:"A grand wedding celebration wrapped in golden details and roses.",theme:"Golden Shadi",className:"shadi",flower:"✿",decor:"Golden stage & roses",palette:"Champagne gold · Rose",details:["Golden royal frames","Rose floral arrangements","Grand stage styling","Bride and groom details"]},
 {name:"Walima",symbol:"✧",label:"PAKISTANI WEDDING",desc:"An elegant reception with graceful purple tones and white florals.",theme:"Purple Walima",className:"walima",flower:"❀",decor:"White floral walima stage",palette:"Royal purple · White",details:["Purple and ivory palette","White flower arrangements","Elegant reception styling","Venue and guest details"]},
 {name:"Wedding",symbol:"♡",label:"LOVE & COMMITMENT",desc:"A timeless invitation for a beautiful beginning together.",theme:"Royal Romance",className:"royal",flower:"❦",decor:"Royal arches & drapes",palette:"Ivory · Antique gold",details:["Couple names optional","Ceremony and reception","Family hosts","Dress code and RSVP"]},
 {name:"Birthday",symbol:"✦",label:"MILESTONE MOMENTS",desc:"A memorable celebration designed around the guest of honour.",theme:"Blush Celebration",className:"birthday",flower:"✧",decor:"Candlelight & lanterns",palette:"Blush · Champagne",details:["Celebrant name","Age or milestone","Party details","Theme and dress code"]},
 {name:"Engagement",symbol:"◇",label:"LOVE & COMMITMENT",desc:"Celebrate the promise of a beautiful future.",theme:"Golden Promise",className:"royal",flower:"♡",decor:"Fresh floral arrangement",palette:"Champagne · Ivory",details:["Names optional","Engagement ceremony","Family hosts","Venue and timing"]},
 {name:"Anniversary",symbol:"∞",label:"MILESTONE MOMENTS",desc:"Celebrate a love story and every chapter within it.",theme:"Everlasting Rose",className:"birthday",flower:"❦",decor:"Roses & tulips",palette:"Rose · Warm gold",details:["Names optional","Years celebrated","Dinner or gathering","Personal message"]},
 {name:"Baby Shower",symbol:"☾",label:"LIFE'S LITTLE MIRACLES",desc:"Welcome a little wonder with a sweet and thoughtful invitation.",theme:"Little Blossom",className:"mayun",flower:"✿",decor:"White flowers & ubtan",palette:"Ivory · Soft yellow",details:["Parents' names","Shower date","Venue and gift note","Soft floral styling"]},
 {name:"Bridal Shower",symbol:"❀",label:"A CELEBRATION FOR THE BRIDE",desc:"A graceful gathering honouring the bride-to-be with soft florals, warm wishes and joyful moments.",theme:"Blushing Bride",className:"birthday",flower:"❀",decor:"Fresh floral arrangement",palette:"Blush rose · Ivory · Champagne gold",details:["Bride-to-be name","Shower date and time","Venue and hosts","Floral dress-code details"]},
 {name:"Graduation",symbol:"✧",label:"NEW BEGINNINGS",desc:"Celebrate hard work, achievement and the next chapter.",theme:"The Achievement Edit",className:"royal",flower:"✦",decor:"Royal arches & drapes",palette:"Midnight · Gold",details:["Graduate name","Degree or milestone","Ceremony details","Reception venue"]},
 {name:"International",symbol:"◎",label:"GLOBAL CELEBRATIONS",desc:"Elegant invitations for Eid, Christmas, New Year, cultural nights and celebrations from around the world.",theme:"Global Elegance",className:"royal",flower:"✦",decor:"Candlelight & lanterns",palette:"Ivory · Champagne gold · Deep wine",details:["Celebration name","Date, time and venue","Host details","Dress code and RSVP"]},
 {name:"Corporate Gala",symbol:"▣",label:"GATHER & CONNECT",desc:"A refined invitation for launches, galas and business celebrations.",theme:"Midnight Prestige",className:"walima",flower:"✧",decor:"Candlelight & lanterns",palette:"Onyx · Champagne",details:["Company or host","Event purpose","Venue and schedule","Attire and RSVP"]}
];
const themeData=[
 {name:"Dholki Green",event:"Dholki",cls:"dholki",flower:"✿",desc:"Emerald · Marigold · Genda phool",symbol:"✿"},
 {name:"Mayun Yellow",event:"Mayun",cls:"mayun",flower:"❀",desc:"Sunshine yellow · White flowers · Ubtan",symbol:"❀"},
 {name:"Mehndi Garden",event:"Mehndi",cls:"mehndi",flower:"❧",desc:"Mehndi green · Roses · Tulips",symbol:"❧"},
 {name:"Golden Shadi",event:"Shadi",cls:"shadi",flower:"✿",desc:"Champagne gold · Roses · Royal decor",symbol:"♕"},
 {name:"Purple Walima",event:"Walima",cls:"walima",flower:"❀",desc:"Royal purple · White flowers",symbol:"✧"},
 {name:"Royal Romance",event:"Wedding",cls:"royal",flower:"❦",desc:"Ivory · Antique gold · Ornate borders",symbol:"♕"},
 {name:"Blush Celebration",event:"Birthday",cls:"birthday",flower:"✧",desc:"Blush pink · Champagne · Candlelight",symbol:"✧"},
 {name:"Blushing Bride",event:"Bridal Shower",cls:"birthday",flower:"❀",desc:"Soft rose · Ivory · Champagne florals",symbol:"❀"},
 {name:"Golden Promise",event:"Engagement",cls:"royal",flower:"♡",desc:"Champagne · Ivory · Fresh florals",symbol:"◇"},
 {name:"Everlasting Rose",event:"Anniversary",cls:"birthday",flower:"❦",desc:"Rose · Warm gold · Roses & tulips",symbol:"∞"},
 {name:"Little Blossom",event:"Baby Shower",cls:"mayun",flower:"✿",desc:"Ivory · Soft yellow · White blossoms",symbol:"☾"},
 {name:"The Achievement Edit",event:"Graduation",cls:"royal",flower:"✦",desc:"Midnight · Gold · Royal drapes",symbol:"✧"},
 {name:"Midnight Prestige",event:"Corporate Gala",cls:"walima",flower:"✧",desc:"Onyx · Champagne · Candlelight",symbol:"▣"},
 {name:"Global Elegance",event:"International",cls:"royal",flower:"✦",desc:"Ivory · Champagne gold · Deep wine",symbol:"◎"}
];

const PALETTE={
 dholki:{accent:"#f0c957",glow:"#2f8f5a66",bg:"linear-gradient(145deg,#0b2a1b,#1f6b43)",flower:"#f0c957"},
 mayun:{accent:"#ffd34d",glow:"#ffd34d66",bg:"linear-gradient(145deg,#8a5d0d,#e6b93f)",flower:"#fff4c2"},
 mehndi:{accent:"#a8d889",glow:"#4f8f4a66",bg:"linear-gradient(145deg,#1d3d1f,#5f8f45)",flower:"#f4b6c2"},
 shadi:{accent:"#f0cf8a",glow:"#d4a54a77",bg:"linear-gradient(145deg,#5b1226,#a8374d)",flower:"#f6dc9a"},
 walima:{accent:"#d9c2f0",glow:"#9a73c477",bg:"linear-gradient(145deg,#2f1b4a,#7a58a8)",flower:"#ffffff"},
 royal:{accent:"#e5c98d",glow:"#c9a45c66",bg:"linear-gradient(145deg,#3a1220,#8a5a2b)",flower:"#f2dca9"},
 birthday:{accent:"#f4b6c8",glow:"#e48aa877",bg:"linear-gradient(145deg,#7a2d4a,#e8a2b8)",flower:"#fff0f4"}
};
function pal(cls){return PALETTE[cls]||PALETTE.royal}
function accent(cls){return pal(cls).accent}
function glow(cls){return pal(cls).glow}
function themeStyle(cls){const p=pal(cls);return `--theme-bg:${p.bg};--theme-glow:${p.glow};--theme-flower:${p.flower};color:#fff6e0`}
const eventGrid=document.getElementById("eventGrid"),themeGrid=document.getElementById("themeGrid");
eventData.forEach((ev,i)=>{
 const c=document.createElement("article");c.className="occasion-item";
 c.style.setProperty("--accent",accent(ev.className));c.style.setProperty("--glow",glow(ev.className));
 c.innerHTML=`<div class="dori-wrap"><button type="button" class="occasion-btn" aria-label="Open ${safe(ev.name)} invitations"><small>${safe(ev.label)}</small><span class="occ-symbol">${ev.symbol}</span><b>${safe(ev.name)}</b></button><div class="dori" role="button" tabindex="0" aria-label="Pull the golden cord to open ${safe(ev.name)}"><i class="dori-line"></i><span class="dori-tassel">✧</span></div><em class="dori-hint">PULL DOWN</em></div>`;
 const btn=c.querySelector(".occasion-btn"),dori=c.querySelector(".dori");let startY=null,opened=false;
 const open=()=>{if(opened)return;opened=true;foldOpen(i,()=>{opened=false;dori.style.transform=""})};
 btn.addEventListener("click",open);
 dori.addEventListener("pointerdown",e=>{startY=e.clientY;dori.setPointerCapture(e.pointerId);dori.classList.add("pulling")});
 dori.addEventListener("pointermove",e=>{if(startY!==null)dori.style.transform=`translateY(${Math.max(0,Math.min(70,e.clientY-startY))}px)`});
 const end=e=>{if(startY===null)return;const dy=e.clientY-startY;startY=null;dori.classList.remove("pulling");if(dy>30||e.type==="click")open();else dori.style.transform=""};
 dori.addEventListener("pointerup",end);dori.addEventListener("pointercancel",()=>{startY=null;dori.style.transform="";dori.classList.remove("pulling")});
 dori.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
 eventGrid.appendChild(c)});
function foldOpen(i,done){
 const ev=eventData[i],ov=document.getElementById("foldOverlay");
 if(!ov||window.matchMedia("(prefers-reduced-motion: reduce)").matches){showEvent(i);done&&done();return}
 ov.className="fold-overlay "+"fold-"+ev.className;ov.querySelector(".fold-title").textContent=ev.name;ov.querySelector(".fold-flower").textContent=ev.flower;
 void ov.offsetWidth;ov.classList.add("show");
 setTimeout(()=>ov.classList.add("unfold"),150);
 setTimeout(()=>{showEvent(i);const pg=document.getElementById("occasionPage");pg.classList.remove("slide-in");void pg.offsetWidth;pg.classList.add("slide-in")},1250);
 setTimeout(()=>{ov.classList.remove("show","unfold");done&&done()},1700);
}
themeData.forEach((t,i)=>{const c=document.createElement("article");c.className="theme-card";c.innerHTML=`<div class="theme-art" style="${themeStyle(t.cls)}"><span class="floral">${t.flower}</span><small>THE ${t.event.toUpperCase()} EDIT</small><strong>${t.name}</strong></div><div class="theme-meta"><b>${t.name}</b><span>${t.desc}</span></div>`;c.addEventListener("click",()=>selectTheme(i));themeGrid.appendChild(c)});
const occasion=document.getElementById("occasion"),themeSelect=document.getElementById("themeSelect");
eventData.forEach(ev=>{const o=document.createElement("option");o.value=ev.name;o.textContent=ev.name;occasion.appendChild(o)});
themeData.forEach(t=>{const o=document.createElement("option");o.value=t.name;o.textContent=t.name;themeSelect.appendChild(o)});
let currentEvent=eventData[0],currentTheme=themeData[0];
/* ===== Floral envelope collection (shared by the website and the downloaded invitation) ===== */
const ENV={
 royal:{n:"Royal Burgundy",c:["#8c2539","#451020"],f:["#a63348","#5a1427"],ln:"#e6c77d",liner:"#f3e0b8",lp:"#c9a35e",s:["#f4d99a","#98652b"],ink:"#4a1b20",pat:"dots",k:"rose",p:["#f7cdd2","#df7a8c"],c0:"#f6e2a6",lf:"#7fa27c"},
 ivory:{n:"Ivory & Gold",c:["#fbefd0","#d7ba7c"],f:["#fff6e2","#d0af70"],ln:"#b8903f",liner:"#fff9ea",lp:"#dbc088",s:["#f3d58b","#9a6a2c"],ink:"#5a3d17",pat:"diamond",k:"peony",p:["#ffffff","#f1c8c0"],c0:"#e6b86a",lf:"#8fae84"},
 emerald:{n:"Emerald Garden",c:["#2f6a49","#0f2b1d"],f:["#3f8159","#173a27"],ln:"#e0c27c",liner:"#e6f0dc",lp:"#8db38a",s:["#f1d48b","#946428"],ink:"#12301f",pat:"dots",k:"daisy",p:["#fffaf0","#f3dfa6"],c0:"#e8b84a",lf:"#9ccf94"},
 midnight:{n:"Midnight Plum",c:["#65447a","#1f142b"],f:["#7c5a92","#2d1d3a"],ln:"#e4c987",liner:"#efe4f5",lp:"#b79ac8",s:["#f2d894","#8a5d2a"],ink:"#2d1d3a",pat:"diamond",k:"lotus",p:["#f4d9f2","#c58ad0"],c0:"#f5d27a",lf:"#8f7fb0"},
 blush:{n:"Blush Rose Garden",c:["#f6d3d4","#d99aa4"],f:["#fae0e0","#d58f9b"],ln:"#c58a52",liner:"#fff2f0",lp:"#eab2ba",s:["#f6d9a2","#a46c35"],ink:"#6b2a38",pat:"dots",k:"rose",p:["#fff0f0","#e8828f"],c0:"#f8dc9a",lf:"#86ac84"},
 sage:{n:"Sage Botanical",c:["#a9bf9f","#5f7b5b"],f:["#bcd0b1","#66855f"],ln:"#f0e0b0",liner:"#f6f8ee",lp:"#b7ccaa",s:["#f6e4aa","#8e7236"],ink:"#2f4a2f",pat:"stripe",k:"daisy",p:["#ffffff","#e8e8d0"],c0:"#f0c85a",lf:"#4f7a4c"},
 dusty:{n:"Dusty Blue Hydrangea",c:["#9db7d1","#53718f"],f:["#b3c8de","#5d7c9b"],ln:"#f0e2bc",liner:"#f2f6fb",lp:"#a9bfd6",s:["#f4e2ae","#8d6f35"],ink:"#2d4561",pat:"diamond",k:"blossom",p:["#e9f0fa","#8fa9ce"],c0:"#f5df9a",lf:"#6e9a8a"},
 terracotta:{n:"Terracotta Marigold",c:["#c8623e","#7a2d17"],f:["#d6784f","#8c3720"],ln:"#f1d28e",liner:"#fbead3",lp:"#e1a070",s:["#f6dc96","#9a5a22"],ink:"#5a2112",pat:"stripe",k:"marigold",p:["#ffc13d","#f08a1c"],c0:"#a8460f",lf:"#6f9a58"},
 lavender:{n:"Lavender Wisteria",c:["#cdbce6","#8f78b8"],f:["#dccff0","#9883c0"],ln:"#e9d7a0",liner:"#f7f2fc",lp:"#c4b0e0",s:["#f3e0a8","#8d6d3a"],ink:"#4a3470",pat:"dots",k:"blossom",p:["#f3ecfb","#b79fe0"],c0:"#f4d77c",lf:"#8aa883"},
 champagne:{n:"Champagne Lotus",c:["#f1e1c4","#c9a877"],f:["#f8ecd3","#c4a06c"],ln:"#a8803c",liner:"#fffaf0",lp:"#dcc08b",s:["#f5dc9c","#9a6c2c"],ink:"#5a4020",pat:"diamond",k:"lotus",p:["#fff7f0","#f0bfb0"],c0:"#e7b95e",lf:"#8aa682"},
 peach:{n:"Peach Blossom",c:["#f9c9ae","#e08f78"],f:["#fcdac4","#df9078"],ln:"#d9a45e",liner:"#fff3ea",lp:"#f0b9a0",s:["#f7dca0","#a5693a"],ink:"#6b2f22",pat:"dots",k:"blossom",p:["#fff4ee","#f59aa6"],c0:"#f7d27a",lf:"#7fa77c"},
 sunshine:{n:"Sunshine Haldi",c:["#f4c542","#c78a12"],f:["#f8d466","#c98f18"],ln:"#8a5a12",liner:"#fff6d6",lp:"#efc65a",s:["#fff0b0","#a86e12"],ink:"#5e3a05",pat:"stripe",k:"marigold",p:["#ffe27a","#f5a623"],c0:"#c2570c",lf:"#6e9b4f"}
};
const ENV_KEYS=Object.keys(ENV);
const envelopeNames=Object.fromEntries(ENV_KEYS.map(k=>[k,ENV[k].n]));
function envKey(k){return ENV[k]?k:"royal"}
function bloomSVG(cx,cy,r,k,p,c0){
 const ring=(n,rr,rot,fill,rx,ry)=>{let o="";for(let i=0;i<n;i++)o+=`<ellipse cx="${cx}" cy="${(cy-rr).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${(rot+i*360/n).toFixed(1)} ${cx} ${cy})" fill="${fill}" stroke="${p[1]}" stroke-width=".7" stroke-opacity=".55"/>`;return o};
 const tip=(n,len,w,rot,fill)=>{let o="";for(let i=0;i<n;i++)o+=`<path d="M${cx} ${cy}Q${cx+w} ${cy-len*.55} ${cx} ${cy-len}Q${cx-w} ${cy-len*.55} ${cx} ${cy}Z" transform="rotate(${(rot+i*360/n).toFixed(1)} ${cx} ${cy})" fill="${fill}" stroke="${p[1]}" stroke-width=".7" stroke-opacity=".6"/>`;return o};
 let s="";
 if(k==="rose"){s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p[1]}"/>`+ring(5,r*.5,0,p[0],r*.42,r*.52)+ring(5,r*.33,36,p[0],r*.3,r*.36)+`<circle cx="${cx}" cy="${cy}" r="${r*.3}" fill="${p[1]}" fill-opacity=".85"/><path d="M${cx-r*.18} ${cy}a${r*.18} ${r*.18} 0 1 1 ${r*.36} 0a${r*.3} ${r*.3} 0 1 1 ${-r*.55} ${r*.05}" fill="none" stroke="${p[0]}" stroke-width="1.1" stroke-linecap="round"/>`}
 else if(k==="peony"){s=ring(9,r*.62,0,p[1],r*.34,r*.5)+ring(9,r*.5,20,p[0],r*.3,r*.44)+ring(7,r*.32,10,p[0],r*.24,r*.32)+`<circle cx="${cx}" cy="${cy}" r="${r*.16}" fill="${c0}"/>`}
 else if(k==="daisy"){s=ring(14,r*.62,0,p[0],r*.13,r*.42)+`<circle cx="${cx}" cy="${cy}" r="${r*.26}" fill="${c0}" stroke="${p[1]}" stroke-width=".6"/>`}
 else if(k==="lotus"){s=tip(8,r,r*.34,22,p[1])+tip(8,r*.82,r*.3,0,p[0])+tip(6,r*.5,r*.2,30,p[0])+`<circle cx="${cx}" cy="${cy}" r="${r*.1}" fill="${c0}"/>`}
 else if(k==="marigold"){s=ring(18,r*.62,0,p[1],r*.14,r*.4)+ring(14,r*.46,12,p[0],r*.14,r*.34)+ring(10,r*.3,5,p[1],r*.13,r*.26)+`<circle cx="${cx}" cy="${cy}" r="${r*.1}" fill="${c0}"/>`}
 else {s=ring(5,r*.52,0,p[0],r*.4,r*.52)+`<circle cx="${cx}" cy="${cy}" r="${r*.2}" fill="${c0}"/>`+[0,1,2,3,4].map(i=>`<circle cx="${(cx+Math.cos(i*1.2566)*r*.34).toFixed(1)}" cy="${(cy+Math.sin(i*1.2566)*r*.34).toFixed(1)}" r="${r*.045}" fill="${p[1]}"/>`).join("")}
 return s;
}
function floraSVG(E){
 const lf=E.lf,k=E.k,p=E.p,c0=E.c0;
 let leaves="";[[28,86,-40],[66,104,10],[118,80,50],[16,50,-70],[96,28,35],[52,22,-20]].forEach(([x,y,a])=>leaves+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="19" transform="rotate(${a} ${x} ${y})" fill="${lf}" stroke="#0003" stroke-width=".5"/>`);
 let buds="";[[104,100],[12,100],[136,56],[80,8],[10,20]].forEach(([x,y])=>buds+=`<circle cx="${x}" cy="${y}" r="3.4" fill="${p[0]}" stroke="${p[1]}" stroke-width=".6"/>`);
 return `<svg class="flora-svg" viewBox="0 0 150 120" aria-hidden="true">${leaves}${buds}${bloomSVG(62,72,34,k,p,c0)}${bloomSVG(112,46,22,k,p,c0)}${bloomSVG(30,34,17,k,p,c0)}</svg>`;
}
function sealSVG(E){return `<svg viewBox="-20 -20 40 40" aria-hidden="true">${bloomSVG(0,0,17,E.k==="rose"?"peony":E.k,[E.s[0],E.s[1]],E.ink)}</svg>`}
function envVars(k){const E=ENV[envKey(k)];return `--e1:${E.c[0]};--e2:${E.c[1]};--f1:${E.f[0]};--f2:${E.f[1]};--ln:${E.ln};--liner:${E.liner};--lp:${E.lp};--s1:${E.s[0]};--s2:${E.s[1]};--ink:${E.ink}`}
function envSwatch(k){const E=ENV[envKey(k)];return `<svg viewBox="0 0 54 38" width="54" height="38" aria-hidden="true"><defs><linearGradient id="sw${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${E.c[0]}"/><stop offset="1" stop-color="${E.c[1]}"/></linearGradient></defs><rect x=".5" y=".5" width="53" height="37" fill="url(#sw${k})" stroke="${E.ln}"/><path d="M.5 .5L27 24L53.5 .5" fill="${E.f[0]}" stroke="${E.ln}" stroke-width=".8"/><g transform="translate(9 29) scale(.34)">${bloomSVG(0,0,26,E.k,E.p,E.c0)}</g><g transform="translate(45 29) scale(.34)">${bloomSVG(0,0,26,E.k,E.p,E.c0)}</g><circle cx="27" cy="21" r="5" fill="${E.s[0]}" stroke="${E.s[1]}"/></svg>`}
(function(){
 const sel=document.getElementById("envelopeSelect"),pick=document.getElementById("envelopePicker");
 if(sel)sel.innerHTML=ENV_KEYS.map(k=>`<option value="${k}">${ENV[k].n}</option>`).join("");
 if(pick)pick.innerHTML=ENV_KEYS.map((k,i)=>`<button type="button" class="envelope-choice${i===0?" selected":""}" data-envelope="${k}"><span class="env-swatch">${envSwatch(k)}</span><b>${ENV[k].n}</b></button>`).join("");
})();
/* skin: colours, trims, patterns and florals. S = ".env3d" (website) or ".envelope" (downloaded page) */
function envSkinCSS(S,apex){apex=apex||"96%";return `
${S} .env-back{background:radial-gradient(circle,var(--lp) 1.1px,transparent 1.7px) 0 0/15px 15px,linear-gradient(160deg,var(--liner),color-mix(in srgb,var(--liner) 82%,#7a5a2a))!important;filter:none!important;border:1px solid var(--ln)!important}
${S} .env-front{background:var(--ln)!important;border:0!important}
${S} .env-front:after{content:"";position:absolute;inset:0;clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%);background:linear-gradient(135deg,var(--e1),var(--e2));-webkit-clip-path:polygon(.8% 0,50% 52%,99.2% 0,99.2% 99%,.8% 99%);clip-path:polygon(.8% 0,50% 52%,99.2% 0,99.2% 99%,.8% 99%)}
${S} .env-front:before{content:"";position:absolute;inset:0;z-index:1;opacity:.32;clip-path:polygon(.8% 0,50% 52%,99.2% 0,99.2% 99%,.8% 99%);pointer-events:none}
${S}.pat-dots .env-front:before{background:radial-gradient(circle,#fff 1.1px,transparent 1.6px) 0 0/14px 14px}
${S}.pat-diamond .env-front:before{background:repeating-linear-gradient(45deg,transparent 0 9px,#fff6 9px 10px),repeating-linear-gradient(-45deg,transparent 0 9px,#fff6 9px 10px)}
${S}.pat-stripe .env-front:before{background:repeating-linear-gradient(90deg,transparent 0 10px,#fff5 10px 11px)}
${S} .env-flap{background:var(--ln)!important;filter:none!important;border:0!important}
${S} .env-flap:after{content:"";position:absolute;inset:0;background:linear-gradient(160deg,var(--f1),var(--f2));clip-path:polygon(1% 0,99% 0,50% ${apex})}
${S} .env-flora{position:absolute;inset:0;z-index:4;pointer-events:none}
${S} .env-flora .flora-svg{position:absolute;width:44%;height:auto;bottom:-3%;filter:drop-shadow(0 2px 3px #0005)}
${S} .env-flora .fl-l{left:-3%}
${S} .env-flora .fl-r{right:-3%;transform:scaleX(-1) rotate(-8deg)}
${S} .env-flora .fl-l{transform:rotate(-4deg)}
${S} .env-flora .fl-t{position:absolute;width:26%;height:auto;top:-8%;right:2%;opacity:.95;transform:rotate(160deg);filter:drop-shadow(0 2px 3px #0005)}
${S} .env-seal,${S} .seal{background:radial-gradient(circle at 35% 25%,var(--s1),var(--s2) 78%)!important;border:1px solid var(--s1)!important;color:var(--ink)!important;padding:0;overflow:hidden}
${S} .env-seal svg,${S} .seal svg{width:92%;height:92%;display:block}
`}

function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function setSiteOccasion(cls){document.body.dataset.occ=cls||"shadi"}
function leaveOccasionPage(){const pg=document.getElementById("occasionPage");pg.classList.remove("active","slide-in");document.querySelectorAll("main > section:not(#occasionPage)").forEach(el=>el.classList.remove("page-hidden"))}
function goTo(id){leaveOccasionPage();requestAnimationFrame(()=>requestAnimationFrame(()=>{const t=document.getElementById(id);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}))}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);if(!id||id.startsWith("invite="))return;if(!document.getElementById(id))return;e.preventDefault();goTo(id)});
function showEvent(i){
 currentEvent=eventData[i];occasion.value=currentEvent.name;setSiteOccasion(currentEvent.className);
 const t=themeData.find(x=>x.event===currentEvent.name)||themeData[5];selectTheme(themeData.indexOf(t));
 const page=document.getElementById("occasionPage");page.className="occasion-page active page-"+currentEvent.className;
 document.getElementById("pageLabel").textContent=currentEvent.label;document.getElementById("pageFlower").textContent=currentEvent.flower;
 document.getElementById("pageTitle").textContent=currentEvent.name;document.getElementById("pageDescription").textContent=currentEvent.desc;
 document.getElementById("pagePalette").textContent=currentEvent.theme+" · "+currentEvent.palette;
 document.getElementById("pageDetails").innerHTML=currentEvent.details.map((x,j)=>`<div class="page-detail"><span>0${j+1}</span><b>${safe(x)}</b></div>`).join("");
 document.querySelectorAll("main > section:not(#occasionPage)").forEach(el=>el.classList.add("page-hidden"));
 window.scrollTo({top:0,behavior:"smooth"});
}
function selectTheme(i){if(i<0)i=0;currentTheme=themeData[i];setSiteOccasion(currentTheme.cls);themeSelect.value=currentTheme.name;document.querySelectorAll(".theme-card").forEach((c,j)=>c.classList.toggle("selected",j===i));document.getElementById("invitePreview").className="invite-preview theme-"+currentTheme.cls;document.getElementById("previewFlower").textContent=currentTheme.flower;updatePreview()}
document.getElementById("useEvent").addEventListener("click",()=>{document.getElementById("eventModal").classList.remove("show");updatePreview();goTo("create")});
document.getElementById("backEvents").addEventListener("click",()=>goTo("events"));
document.getElementById("pageCreate").addEventListener("click",()=>{updatePreview();goTo("create")});
document.getElementById("pageThemes").addEventListener("click",()=>goTo("themes"));
document.getElementById("closeEvent").addEventListener("click",()=>document.getElementById("eventModal").classList.remove("show"));
document.getElementById("eventModal").addEventListener("click",e=>{if(e.target.id==="eventModal")e.currentTarget.classList.remove("show")});
occasion.addEventListener("change",()=>{currentEvent=eventData.find(e=>e.name===occasion.value)||eventData[0];const t=themeData.find(x=>x.event===currentEvent.name)||themeData[5];selectTheme(themeData.indexOf(t));updatePreview()});
themeSelect.addEventListener("change",()=>selectTheme(themeData.findIndex(t=>t.name===themeSelect.value)));
["decoration","openingStyle","personOne","personTwo","heading","date","time","venue","host","dress","message","cardQuantity"].forEach(id=>document.getElementById(id).addEventListener("input",updatePreview));
function currentDesign(){
 currentEvent=eventData.find(e=>e.name===occasion.value)||currentEvent;
 return {
  event:occasion.value,theme:themeSelect.value,themeClass:currentTheme.cls,envelope:document.getElementById("envelopeSelect").value,
  one:document.getElementById("personOne").value.trim(),two:document.getElementById("personTwo").value.trim(),
  heading:document.getElementById("heading").value.trim()||currentEvent.name+" Celebration",
  date:document.getElementById("date").value,time:document.getElementById("time").value,
  venue:document.getElementById("venue").value.trim(),host:document.getElementById("host").value.trim(),
  dress:document.getElementById("dress").value.trim(),message:document.getElementById("message").value.trim(),
  decoration:document.getElementById("decoration").value,opening:document.getElementById("openingStyle").value,quantity:Math.max(1,Math.min(50,Number(document.getElementById("cardQuantity").value)||1))
 };
}
function updatePreview(){
 const d=currentDesign();
 document.getElementById("previewOccasion").textContent="YOU ARE INVITED TO CELEBRATE "+d.event.toUpperCase();
 document.getElementById("previewHeading").textContent=d.heading;
 document.getElementById("previewNames").textContent=d.one?(d.two?d.one+" & "+d.two:d.one):d.two;
 document.getElementById("previewMessage").textContent=d.message||"Join us for a beautiful celebration filled with joy, warmth and cherished memories.";
 document.getElementById("previewDate").textContent=(d.date?new Date(d.date+"T12:00:00").toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase():"DATE TO BE ANNOUNCED")+(d.time?" · "+d.time:"");
 document.getElementById("previewVenue").textContent=d.venue||"VENUE DETAILS";
 document.getElementById("previewHost").textContent=d.host?"HOSTED BY "+d.host.toUpperCase():"";
 document.getElementById("previewDecoration").textContent="✧ "+d.decoration.toUpperCase()+" ✧";
 document.getElementById("invitePreview").className="invite-preview theme-"+currentTheme.cls;
 document.getElementById("downloadStatus").textContent=`${d.quantity} card${d.quantity===1?"":"s"} · ${envelopeNames[d.envelope]} envelope selected`;
}
document.getElementById("createForm").addEventListener("submit",e=>{e.preventDefault();updatePreview();document.getElementById("invitePreview").scrollIntoView({behavior:"smooth",block:"center"});toast("Your invitation design is updated ✦")});
document.getElementById("envelopeSelect").addEventListener("change",e=>{document.querySelectorAll(".envelope-choice").forEach(b=>b.classList.toggle("selected",b.dataset.envelope===e.target.value));updatePreview()});
document.querySelectorAll(".envelope-choice").forEach(b=>b.addEventListener("click",()=>{document.getElementById("envelopeSelect").value=b.dataset.envelope;document.querySelectorAll(".envelope-choice").forEach(x=>x.classList.toggle("selected",x===b));updatePreview()}));
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
const GALLERY_KEY="invilove_gallery_v1";
function readGallery(){try{const value=JSON.parse(localStorage.getItem(GALLERY_KEY)||"[]");return Array.isArray(value)?value:[]}catch{return []}}
function writeGallery(items){try{localStorage.setItem(GALLERY_KEY,JSON.stringify(items));return true}catch(e){toast("Browser storage is full. Export or remove older designs.");return false}}
function saveCurrentDesign(){const d=currentDesign();const items=readGallery();const id=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random());items.unshift({id,savedAt:new Date().toISOString(),design:d});if(writeGallery(items.slice(0,50))){renderGallery(id);toast("Invitation saved to My Gallery ✦")}}
const CARDCOL={dholki:["#e9f0c8","#1d4a2c","#2f8f5a"],mayun:["#fbeab0","#6b4f12","#c9962a"],mehndi:["#dde8c4","#2b4a2a","#5a8a47"],shadi:["#f1dcae","#5a1b2c","#b08436"],walima:["#e4d6f1","#42285e","#8a62b0"],royal:["#eadcb8","#3b2a1c","#a37c3c"],birthday:["#f6d9e1","#6a2f46","#c0708c"]};
const READYMADE=[
 {event:"Shadi",theme:"Golden Shadi",envelope:"royal",opening:"dori",one:"Aisha",two:"Ahmed",heading:"Two hearts, one beautiful beginning",message:"With the blessings of our families, we invite you to celebrate the wedding of our beloved children.",decoration:"Golden stage & roses",dress:"Traditional formal"},
 {event:"Walima",theme:"Purple Walima",envelope:"midnight",opening:"dori",one:"Aisha",two:"Ahmed",heading:"An evening of grace & gratitude",message:"Join us as we celebrate the Walima with dinner, prayers and cherished company.",decoration:"White floral walima stage",dress:"Elegant formal"},
 {event:"Mayun",theme:"Mayun Yellow",envelope:"ivory",opening:"tap",one:"Aisha",two:"",heading:"Sunshine, ubtan & blessings",message:"Come brighten the Mayun with us in yellow, laughter and traditional joy.",decoration:"White flowers & ubtan",dress:"Yellow & white"},
 {event:"Mehndi",theme:"Mehndi Garden",envelope:"emerald",opening:"dori",one:"Aisha",two:"Ahmed",heading:"A night of henna & roses",message:"Dance, sweets and henna — join us for a colourful Mehndi night.",decoration:"Roses & tulips",dress:"Green & festive"},
 {event:"Dholki",theme:"Dholki Green",envelope:"emerald",opening:"tap",one:"Aisha",two:"",heading:"Dhol beats & family songs",message:"An evening of music, tradition and togetherness. Come sing with us!",decoration:"Genda phool strings",dress:"Colourful traditional"},
 {event:"Bridal Shower",theme:"Blushing Bride",envelope:"ivory",opening:"dori",one:"Aisha",two:"",heading:"A bride-to-be in bloom",message:"Join us for an afternoon of soft florals, warm wishes and sweet moments for the bride.",decoration:"Fresh floral arrangement",dress:"Blush & ivory"},
 {event:"Engagement",theme:"Golden Promise",envelope:"royal",opening:"tap",one:"Aisha",two:"Ahmed",heading:"A promise begins",message:"Be with us as two families celebrate a beautiful engagement.",decoration:"Fresh floral arrangement",dress:"Semi-formal"},
 {event:"Baby Shower",theme:"Little Blossom",envelope:"ivory",opening:"dori",one:"",two:"",heading:"A little blossom is on the way",message:"Shower the parents-to-be with love, laughter and good wishes.",decoration:"White flowers & ubtan",dress:"Soft pastels"},
 {event:"Corporate Gala",theme:"Midnight Prestige",envelope:"midnight",opening:"tap",one:"",two:"",heading:"An evening of distinction",message:"You are invited to an evening of recognition, connection and celebration.",decoration:"Candlelight & lanterns",dress:"Black tie"}
];
function themeClassOf(d){return d.themeClass||(themeData.find(t=>t.name===d.theme)||{}).cls||"royal"}
function miniCardHTML(d,i,n){
 const cls=themeClassOf(d),c=CARDCOL[cls]||CARDCOL.royal,fl=(themeData.find(t=>t.name===d.theme)||{}).flower||"✿";
 const names=[d.one,d.two].filter(Boolean).join(" & "),mid=(n-1)/2;
 const when=d.date?new Date(d.date+"T12:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"}):"";
 return `<div class="mini-card" style="--bg:${c[0]};--ink:${c[1]};--ac:${c[2]};--r:${(i-mid)*8}deg;--x:${(i-mid)*34}px;--z:${i+1}">${d.opening==="tap"?"":'<i class="mc-dori"><b>✧</b></i>'}<div class="mc-in"><span class="mc-fl">${safe(fl)}</span><small>${safe(String(d.event||"").toUpperCase())}</small><h4>${safe(d.heading||d.event)}</h4>${names?`<em>${safe(names)}</em>`:""}<u>✧ ─ ✧</u>${when||d.venue?`<small>${safe([when,d.venue].filter(Boolean).join(" · "))}</small>`:""}</div></div>`;
}
function buildEnvelope(d,count,startOpen){
 const n=Math.max(1,Math.min(3,count||1)),w=document.createElement("div"),k=envKey(d.envelope),E=ENV[k];
 w.className="env3d ev-"+k+" pat-"+E.pat+(startOpen?" open":"");w.setAttribute("style",envVars(k));
 let cards="";for(let i=0;i<n;i++)cards+=miniCardHTML(d,i,n);
 const fl=floraSVG(E);
 w.innerHTML=`<div class="env-back"></div><div class="env-cards">${cards}</div><div class="env-front"></div><div class="env-flora">${fl.replace('class="flora-svg"','class="flora-svg fl-l"')}${fl.replace('class="flora-svg"','class="flora-svg fl-r"')}</div><div class="env-flap"></div><div class="env-seal">${sealSVG(E)}</div><span class="env-tap">TAP TO OPEN</span>`;
 w.addEventListener("click",()=>w.classList.toggle("open"));
 return w;
}
function renderReadymade(){
 const g=document.getElementById("readymadeGrid");if(!g)return;g.innerHTML="";
 READYMADE.forEach(t=>{
  const d=Object.assign({quantity:1,date:"",time:"",venue:"",host:""},t);d.themeClass=themeClassOf(d);
  const card=document.createElement("article");card.className="gallery-card ready-card";
  const stage=document.createElement("div");stage.className="env-stage";stage.append(buildEnvelope(d,1,false));
  const h=document.createElement("h3");h.textContent=t.event+" · "+t.theme;
  const p=document.createElement("p");p.textContent=t.opening==="dori"?"Golden dori opening":"Tap-to-open (no dori)";
  const a=document.createElement("div");a.className="gallery-actions";
  const edit=document.createElement("button");edit.type="button";edit.className="gold-btn";edit.textContent="Customise";
  edit.addEventListener("click",()=>{loadDesign(d);goTo("create");toast("Readymade card loaded — edit names, date & venue ✦")});
  const dl=document.createElement("button");dl.type="button";dl.className="outline-btn";dl.textContent="Download as is";
  dl.addEventListener("click",()=>{loadDesign(d);downloadPackage()});
  a.append(edit,dl);card.append(stage,h,p,a);g.append(card);
 });
}
function renderGallery(openId){
 const grid=document.getElementById("galleryGrid");if(!grid)return;
 const items=readGallery();
 document.getElementById("galleryCount").textContent=items.length+" saved invitation"+(items.length===1?"":"s");
 grid.innerHTML="";
 if(!items.length){grid.innerHTML='<p class="gallery-empty">Your downloaded invitations will rest here, each inside its own envelope. Customise a readymade card above, or create your own.</p>';return}
 items.forEach(item=>{
  const d=item.design||{};d.themeClass=themeClassOf(d);
  const card=document.createElement("article");card.className="gallery-card saved-card";
  const stage=document.createElement("div");stage.className="env-stage";stage.append(buildEnvelope(d,d.quantity||1,item.id===openId));
  const title=document.createElement("h3");title.textContent=d.heading||d.event||"Untitled invitation";
  const meta=document.createElement("p");meta.textContent=[d.event||"Celebration",d.one,d.two].filter(Boolean).join(" · ");
  const info=document.createElement("small");info.textContent=`${d.quantity||1} card${(d.quantity||1)===1?"":"s"} · ${envelopeNames[d.envelope]||"Royal Burgundy"} · ${d.opening==="tap"?"without dori":"with golden dori"} · saved ${new Date(item.savedAt).toLocaleDateString()}`;
  const actions=document.createElement("div");actions.className="gallery-actions";
  const mk=(cls,txt,fn)=>{const b=document.createElement("button");b.type="button";b.className=cls;b.textContent=txt;b.addEventListener("click",fn);return b};
  actions.append(
   mk("gold-btn","Edit",()=>{loadDesign(d);goTo("create");toast("Design reopened ✦")}),
   mk("outline-btn","Download",()=>{loadDesign(d);downloadPackage()}),
   mk("outline-btn","Share link",async()=>{const url=location.origin+location.pathname+"#invite="+base64UrlEncode(d);try{await navigator.clipboard.writeText(url);toast("Shareable link copied ✦")}catch(e){window.prompt("Copy your invitation link:",url)}}),
   mk("outline-btn gallery-remove","Remove",()=>{writeGallery(readGallery().filter(x=>x.id!==item.id));renderGallery();toast("Invitation removed from this browser")}));
  card.append(stage,title,meta,info,actions);grid.append(card);
 });
}
function saveDownloaded(d){
 const items=readGallery(),sig=JSON.stringify(d),found=items.findIndex(x=>JSON.stringify(x.design)===sig);
 let id;
 if(found>=0){const [it]=items.splice(found,1);it.savedAt=new Date().toISOString();id=it.id;items.unshift(it)}
 else{id=crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();items.unshift({id,savedAt:new Date().toISOString(),design:d})}
 if(!writeGallery(items.slice(0,50)))return;
 renderGallery(id);
 setTimeout(()=>{const g=document.getElementById("gallery");if(g)g.scrollIntoView({behavior:"smooth"});toast("Saved in My Gallery — your envelope is open ✦")},700);
}
function loadDesign(d){occasion.value=d.event||eventData[0].name;currentEvent=eventData.find(e=>e.name===occasion.value)||eventData[0];const ti=themeData.findIndex(t=>t.name===d.theme);selectTheme(ti>=0?ti:0);document.getElementById("envelopeSelect").value=d.envelope||"royal";for(const [id,key] of [["personOne","one"],["personTwo","two"],["heading","heading"],["date","date"],["time","time"],["venue","venue"],["host","host"],["dress","dress"],["message","message"],["cardQuantity","quantity"],["decoration","decoration"],["openingStyle","opening"]]){const el=document.getElementById(id);if(el&&d[key]!==undefined)el.value=d[key]}document.querySelectorAll(".envelope-choice").forEach(b=>b.classList.toggle("selected",b.dataset.envelope===(d.envelope||"royal")));updatePreview()}
document.getElementById("saveToGallery").addEventListener("click",saveCurrentDesign);
document.getElementById("exportGallery").addEventListener("click",()=>{const items=readGallery();if(!items.length){toast("There are no saved invitations to back up yet.");return}downloadBlob(new Blob([JSON.stringify({app:"InviLove",version:1,exportedAt:new Date().toISOString(),items},null,2)],{type:"application/json"}),"InviLove-Gallery-Backup.json")});
renderGallery();renderReadymade();
function base64UrlEncode(value){const bytes=new TextEncoder().encode(JSON.stringify(value));let binary="";bytes.forEach(b=>binary+=String.fromCharCode(b));return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function base64UrlDecode(value){const raw=atob(value.replace(/-/g,"+").replace(/_/g,"/"));const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(bytes))}
function buildRecipientHtml(d){
 const payload=JSON.stringify(d).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#170b10"><title>${safe(d.heading)} | InviLove</title><style>
 *{box-sizing:border-box}body{margin:0;min-height:100svh;background:radial-gradient(ellipse at 50% 35%,#563329,#170d12 70%);color:#f8e8c9;font-family:Georgia,serif;overflow:hidden}.experience{min-height:100svh;display:grid;place-items:center;padding:24px;position:relative;isolation:isolate}.experience:before,.experience:after{content:"✧  ❀  ✧";position:absolute;color:#d6b46b55;font-size:clamp(50px,10vw,130px);z-index:-1}.experience:before{top:5%;left:4%}.experience:after{bottom:5%;right:4%}.brand{position:absolute;top:28px;left:0;right:0;text-align:center;letter-spacing:5px;font-size:12px;color:#e5c98d}.hint{position:absolute;bottom:30px;left:10px;right:10px;text-align:center;font:10px Arial,sans-serif;letter-spacing:2px;color:#d8c4a2}.scene{width:min(520px,92vw);height:min(690px,76svh);min-height:470px;position:relative;display:grid;place-items:center;perspective:1200px}.envelope{width:min(390px,82vw);height:260px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);cursor:pointer;filter:drop-shadow(0 30px 30px #0009);transition:transform .9s}.env-back{position:absolute;inset:0;background:linear-gradient(145deg,#6f172b,#350d1b);border:1px solid #d8b86e;box-shadow:inset 0 0 0 8px #d7b56a22}.env-front{position:absolute;inset:0;background:linear-gradient(135deg,#7e2033,#4a1022);clip-path:polygon(0 0,50% 58%,100% 0,100% 100%,0 100%);border:1px solid #d8b86e}.env-flap{position:absolute;inset:0;background:linear-gradient(145deg,#9a3042,#591327);clip-path:polygon(0 0,100% 0,50% 68%);transform-origin:top;transition:transform 1s cubic-bezier(.2,.8,.2,1);border-top:2px solid #e6c77d}.seal{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 25%,#f0d58c,#98652b 72%);color:#4a1b20;border:2px solid #f0d58c;box-shadow:0 0 22px #d8b46a77;font-size:28px;z-index:3}.env-ivory .env-back{background:linear-gradient(145deg,#fff2d3,#b99b64)}.env-ivory .env-front{background:linear-gradient(135deg,#fff0ce,#d2b77f)}.env-ivory .env-flap{background:linear-gradient(145deg,#fff5df,#c3a36b)}.env-ivory .seal{background:radial-gradient(circle at 35% 25%,#fff1c8,#a77c3d)}.env-ivory .env-label{color:#563d1c}.env-emerald .env-back,.env-emerald .env-front{background:linear-gradient(145deg,#315d43,#102b1e)}.env-emerald .env-flap{background:linear-gradient(145deg,#477b59,#173824)}.env-midnight .env-back,.env-midnight .env-front{background:linear-gradient(145deg,#60426f,#20152c)}.env-midnight .env-flap{background:linear-gradient(145deg,#795a87,#30203c)}.env-label{position:absolute;bottom:22px;left:0;right:0;text-align:center;font:9px Arial,sans-serif;letter-spacing:3px;color:#f2dca9;z-index:4}.letter{position:absolute;bottom:50%;left:50%;width:min(340px,76vw);height:400px;max-height:60svh;transform:translate(-50%,48%) scale(.78);background:linear-gradient(145deg,#fff6df,#e8d4ac);color:#47311e;border:1px solid #d2b36c;box-shadow:0 25px 50px #0008;padding:34px 25px;text-align:center;opacity:0;transition:all 1s;z-index:2;display:flex;flex-direction:column;justify-content:center;overflow:hidden}.letter:before{content:"";position:absolute;inset:12px;border:1px solid #c4a66a;pointer-events:none}.letter .ornament{font-size:36px;color:#a77a36}.letter .eyebrow{font:9px Arial,sans-serif;letter-spacing:2px;margin:12px 0}.letter h1{font-size:clamp(30px,7vw,48px);font-weight:400;line-height:1;margin:10px 0;color:#6c2630}.letter .names{font-size:24px;font-style:italic;margin:10px 0}.letter p{font-size:13px;line-height:1.65;margin:10px 0}.letter .details{font:11px Arial,sans-serif;line-height:1.8;letter-spacing:1px;margin-top:8px}.letter:after{content:"";position:absolute;left:18px;right:18px;top:50%;border-top:1px dashed #b99b6a55;transition:opacity .5s}.letter h1,.letter .names,.letter p,.letter .details,.letter .eyebrow{opacity:0;transition:opacity .5s}.experience.revealed .letter h1,.experience.revealed .letter .names,.experience.revealed .letter p,.experience.revealed .letter .details,.experience.revealed .letter .eyebrow{opacity:1}.experience.revealed .letter:after{opacity:0}.pull-zone{position:absolute;bottom:3%;left:50%;transform:translateX(-50%);display:flex;align-items:center;flex-direction:column;gap:8px;opacity:0;pointer-events:none;transition:opacity .5s;z-index:6}.pull-zone span{font:9px Arial,sans-serif;letter-spacing:2px;color:#e5c98d}.cord{width:2px;height:62px;background:linear-gradient(#e9d18d,#a87936);position:relative;touch-action:none;cursor:grab}.cord:after{content:"";position:absolute;bottom:-13px;left:-12px;width:26px;height:26px;border:2px solid #e6c77d;border-radius:50%;background:#5c2630;box-shadow:0 0 15px #d6b46b66}.pull-btn{border:1px solid #d9b86c;background:#4a1824;color:#f5dfac;padding:12px 20px;font:10px Arial,sans-serif;letter-spacing:2px;cursor:pointer}.experience.open .env-flap{transform:rotateX(180deg)}.experience.open .seal{opacity:0;transition:opacity .2s}.experience.open .letter{opacity:1;transform:translate(-50%,-4%) scale(1)}.experience.ready .letter{transform:translate(-50%,-8%) scale(1);height:min(530px,72svh);z-index:5}.experience.ready .pull-zone{opacity:1;pointer-events:auto}.no-dori .cord,.no-dori .pull-zone span{display:none}.experience.revealed .letter{height:min(590px,78svh);transform:translate(-50%,-8%) scale(1);z-index:7}.experience.revealed .letter h1{font-size:clamp(36px,8vw,56px)}.experience.revealed .letter .details{font-size:12px}.experience.open .envelope{transform:translate(-50%,-70%) scale(.86)}.actions{position:absolute;top:22px;right:20px}.actions button{border:1px solid #d8b86e;background:#32121c;color:#f4dfb4;padding:10px 14px;font:9px Arial,sans-serif;letter-spacing:1px;cursor:pointer}@media(max-width:480px){.scene{height:74svh;min-height:440px}.envelope{height:220px}.letter{height:360px;padding:26px 20px}.brand{top:18px}.hint{bottom:16px}.actions{top:56px;right:12px}}button{border-radius:0}button:focus-visible{outline:2px solid #f4d58a;outline-offset:4px}#experience{--H:min(650px,80svh);--Lh:min(510px,62svh);--Ew:min(390px,82vw);--Eh:260px}#experience .scene{width:min(520px,94vw);height:var(--H);min-height:0;position:relative;display:block;perspective:none;margin-top:34px}#experience .envelope{position:absolute;left:50%;top:auto;bottom:0;width:var(--Ew);height:var(--Eh);transform:translateX(-50%);z-index:3;transition:transform .9s,opacity .7s}#experience .letter{position:absolute;left:50%;top:0;bottom:auto;width:min(340px,76vw);height:var(--Lh);max-height:none;z-index:1;opacity:0;pointer-events:none;transform:translate(-50%,calc(var(--H) - var(--Lh) - 40px)) scale(.92);transition:transform 1.1s cubic-bezier(.2,.8,.2,1),opacity .7s}#experience.open .letter{opacity:1;transform:translate(-50%,calc(var(--H) - var(--Lh) - 130px)) scale(.96)}#experience.open .envelope{transform:translateX(-50%)}#experience.ready .letter,#experience.revealed .letter{height:var(--Lh);transform:translate(-50%,0) scale(1);z-index:5}#experience.ready .envelope{opacity:0;transform:translateX(-50%) translateY(50px);pointer-events:none}#experience .pull-zone{bottom:0;z-index:6}@media(max-width:480px){#experience{--Eh:220px}#experience .envelope{height:var(--Eh)}#experience .letter{height:var(--Lh);padding:26px 20px}}.letter{pointer-events:none}.envelope{z-index:3}.experience{background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--e1) 50%,#1a0d12),#0f090c 75%)}.letter .lf{position:absolute;width:23%;opacity:.55;pointer-events:none;z-index:0}.letter .lf svg{width:100%;height:auto;display:block}.letter .lf1{top:-3%;left:-4%;transform:rotate(180deg) scaleX(-1)}.letter .lf2{bottom:-3%;right:-4%}.letter>*:not(.lf){position:relative;z-index:1}.env-label{display:none}${envSkinCSS(".envelope","64%")}</style></head><body><main class="experience env-${envKey(d.envelope)}${d.opening==="tap"?" no-dori":""}" id="experience" style="${envVars(d.envelope)}"><div class="brand">✦ INVILOVE · THE ART OF INVITING ✦</div><div class="actions"><button id="copyLink">COPY INVITATION LINK</button></div><div class="scene"><button class="envelope pat-${ENV[envKey(d.envelope)].pat}" id="envelope" aria-label="Open your invitation envelope"><span class="env-back"></span><span class="env-front"></span><span class="env-flora">${floraSVG(ENV[envKey(d.envelope)]).replace('class="flora-svg"','class="flora-svg fl-l"')}${floraSVG(ENV[envKey(d.envelope)]).replace('class="flora-svg"','class="flora-svg fl-r"')}</span><span class="env-flap"></span><span class="seal">${sealSVG(ENV[envKey(d.envelope)])}</span></button><article class="letter" id="letter"><div class="lf lf1">${floraSVG(ENV[envKey(d.envelope)])}</div><div class="lf lf2">${floraSVG(ENV[envKey(d.envelope)])}</div><div class="ornament">❦</div><div class="eyebrow" id="occasion"></div><h1 id="heading"></h1><div class="names" id="names"></div><div class="ornament">✧</div><p id="message"></p><div class="details" id="details"></div><div class="ornament">❦</div></article><div class="pull-zone" id="pullZone"><span>PULL THE GOLDEN CORD</span><div class="cord" id="cord" role="button" tabindex="0" aria-label="Drag down to unfold the invitation"></div><button class="pull-btn" id="pullBtn">PULL TO REVEAL</button></div></div><div class="hint" id="hint">TOUCH THE ENVELOPE TO BEGIN</div></main><script>const INV=${payload};const root=document.getElementById('experience');const text=(id,value)=>document.getElementById(id).textContent=value;const date=INV.date?new Date(INV.date+'T12:00:00').toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'Date to be announced';text('occasion','YOU ARE INVITED TO '+String(INV.event||'CELEBRATE').toUpperCase());text('heading',INV.heading||'A Celebration');text('names',[INV.one,INV.two].filter(Boolean).join(' & '));text('message',INV.message||'Join us for a beautiful celebration filled with joy, warmth and cherished memories.');text('details',[date,INV.time,INV.venue,INV.host?'Hosted by '+INV.host:'',INV.dress?'Dress code: '+INV.dress:''].filter(Boolean).join(' · '));document.getElementById('envelope').addEventListener('click',()=>{if(root.classList.contains('open'))return;root.classList.add('open');text('hint','YOUR INVITATION IS WAITING INSIDE');setTimeout(()=>{root.classList.add('ready');text('hint',INV.opening==='tap'?'TAP TO UNFOLD THE CARD':'PULL THE GOLDEN CORD TO UNFOLD THE CARD')},950)});function reveal(){if(!root.classList.contains('open'))return;root.classList.add('revealed');text('hint','WITH LOVE · INVILOVE')}const pb=document.getElementById('pullBtn');if(INV.opening==='tap')pb.textContent='TAP TO UNFOLD';pb.addEventListener('click',reveal);const cord=document.getElementById('cord');let startY=null;cord.addEventListener('pointerdown',e=>{startY=e.clientY;cord.setPointerCapture(e.pointerId)});cord.addEventListener('pointermove',e=>{if(startY!==null){const dy=Math.max(0,Math.min(100,e.clientY-startY));cord.style.transform='translateY('+dy+'px)'}});cord.addEventListener('pointerup',e=>{if(startY!==null){const dy=e.clientY-startY;startY=null;cord.style.transform='';if(dy>35)reveal()}});cord.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}});document.getElementById('copyLink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);text('hint','INVITATION LINK COPIED')}catch(e){text('hint','USE YOUR BROWSER SHARE OPTION TO COPY THE LINK')}});</script></body></html>`;
}
function downloadBlob(blob,name){
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");a.href=url;a.download=name;a.rel="noopener";a.style.display="none";document.body.appendChild(a);
 try{a.click()}catch(e){window.open(url,"_blank")}
 a.remove();
 /* keep the file alive (mobile browsers read it late) and leave a tap-to-save link in case the browser blocked the automatic download */
 const st=document.getElementById("downloadStatus");
 if(st){st.innerHTML="";const l=document.createElement("a");l.href=url;l.download=name;l.textContent="Download didn't start? Tap here to save "+name;l.style.cssText="color:#8a5a12;text-decoration:underline;font-weight:600";st.appendChild(l)}
 setTimeout(()=>URL.revokeObjectURL(url),10*60*1000);
}
function crc32(bytes){let c=~0;for(let i=0;i<bytes.length;i++){c^=bytes[i];for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^~0)>>>0}
function makeZip(files){
 const enc=new TextEncoder(),local=[],central=[];let offset=0;
 for(const file of files){const name=enc.encode(file.name),data=typeof file.data==="string"?enc.encode(file.data):file.data,crc=crc32(data);
  const lh=new Uint8Array(30+name.length),lv=new DataView(lh.buffer);lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0,true);lv.setUint16(8,0,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,name.length,true);lh.set(name,30);local.push(lh,data);
  const ch=new Uint8Array(46+name.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0,true);cv.setUint16(10,0,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);ch.set(name,46);central.push(ch);offset+=lh.length+data.length;
 }
 const centralSize=central.reduce((n,x)=>n+x.length,0),end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true);
 return new Blob([...local,...central,end],{type:"application/zip"});
}
async function downloadPackage(){
 const d=currentDesign();const page=buildRecipientHtml(d);const files=[{name:"index.html",data:page},{name:"invitation-details.json",data:JSON.stringify(d,null,2)},{name:"README.txt",data:`INVILOVE INVITATION PACKAGE\n\nOpen index.html in a modern browser to experience the interactive envelope and pull-cord invitation.\nThe individual invitation files below are copies for your selected card quantity (${d.quantity}).\n\nShareable link: create one from the InviLove website using the Shareable Invitation button.\n` }];
 for(let i=1;i<=d.quantity;i++)files.push({name:`cards/invitation-${String(i).padStart(2,"0")}.html`,data:page});
 const blob=makeZip(files);downloadBlob(blob,"InviLove-Invitation-Package.zip");toast("Your complete invitation package is downloading ✦");saveDownloaded(d);
}
document.getElementById("previewDownload").addEventListener("click",downloadPackage);
document.getElementById("previewDownloadHtml").addEventListener("click",()=>{const d=currentDesign();downloadBlob(new Blob([buildRecipientHtml(d)],{type:"text/html"}),"InviLove-Invitation.html");toast("Your invitation page is downloading ✦");saveDownloaded(d)});
document.getElementById("shareInvitation").addEventListener("click",async()=>{
 const d=currentDesign(),token=base64UrlEncode(d),url=location.origin+location.pathname+"#invite="+token;
 try{await navigator.clipboard.writeText(url);toast("Shareable invitation link copied ✦")}catch(e){window.prompt("Copy your invitation link:",url)}
});
document.getElementById("aiWrite").addEventListener("click",async()=>{
 const btn=document.getElementById("aiWrite"),d=currentDesign();btn.disabled=true;btn.textContent="Writing your invitation…";
 try{const r=await fetch("/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({occasion:d.event,names:[d.one,d.two].filter(Boolean),date:d.date,time:d.time,venue:d.venue,host:d.host,tone:"warm, elegant and culturally respectful"})});const data=await r.json();if(!r.ok)throw new Error(data.error||"AI writing is unavailable");document.getElementById("message").value=data.message;updatePreview();toast("InviLove AI has written your invitation ✦")}
 catch(err){toast(err.message||"AI service unavailable. Check the Groq key on Cloudflare.")}finally{btn.disabled=false;btn.textContent="✧ Write with InviLove AI"}
});
let musicOn=false,audioCtx=null,musicTimer=null,musicStep=0;
function playNote(freq,duration=.9,volume=.035){if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(volume,audioCtx.currentTime+.12);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+duration);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+duration+.05)}
function startMusic(){musicOn=true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!audioCtx)audioCtx=new AC();audioCtx.resume();if(musicTimer)return;const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];syncMusicUI();musicTimer=setInterval(()=>{if(musicOn){playNote(notes[musicStep%notes.length],1.2,.015);if(musicStep%4===0)playNote(notes[musicStep%notes.length]/2,1.7,.009);musicStep++}},650)}
function syncMusicUI(){document.querySelectorAll(".sound-toggle").forEach(b=>{const sp=b.querySelector("span");if(sp)sp.textContent=musicOn?"Music ON":"Music OFF";b.setAttribute("aria-pressed",String(musicOn))})}
function stopMusic(){musicOn=false;if(musicTimer){clearInterval(musicTimer);musicTimer=null}if(audioCtx)audioCtx.suspend();syncMusicUI()}
function makePetals(){const layer=document.getElementById("petalLayer");for(let i=0;i<34;i++){const petal=document.createElement("i");petal.className="petal";petal.style.left=Math.random()*100+"%";petal.style.animationDuration=(5+Math.random()*6)+"s";petal.style.animationDelay=(Math.random()*2)+"s";petal.style.setProperty("--drift",(Math.random()*220-110)+"px");layer.appendChild(petal);setTimeout(()=>petal.remove(),12500)}}
document.querySelectorAll(".sound-toggle").forEach(b=>b.addEventListener("click",()=>{if(musicOn){stopMusic()}else{startMusic()}syncMusicUI()}));syncMusicUI();
function setupHeroRope(){
 const rope=document.getElementById("heroRope");let start=null;
 rope.addEventListener("pointerdown",e=>{start=e.clientY;rope.setPointerCapture(e.pointerId)});
 rope.addEventListener("pointermove",e=>{if(start!==null)rope.style.transform=`translateY(${Math.max(0,Math.min(100,e.clientY-start))}px)`});
 const finish=e=>{if(start===null)return;const delta=e.clientY-start;start=null;rope.style.transform="";if(delta>35||e.type==="click")goTo("events")};
 rope.addEventListener("pointerup",finish);rope.addEventListener("pointercancel",()=>{start=null;rope.style.transform=""});rope.addEventListener("click",()=>goTo("events"));
}
setupHeroRope();
function enterRecipientMode(){
 const match=location.hash.match(/(?:^#|&)invite=([^&]+)/);if(!match)return;
 try{const d=base64UrlDecode(match[1]);document.body.classList.remove("locked");document.getElementById("introScreen").remove();document.getElementById("site").remove();
  const wrapper=document.createElement("div");wrapper.innerHTML=buildRecipientHtml(d);document.open();document.write(wrapper.innerHTML);document.close();
 }catch(e){console.warn("Invitation link could not be opened",e)}
}
selectTheme(0);updatePreview();enterRecipientMode();

if(!/invite=/.test(location.hash)){
 try{
  const amb=document.createElement("div");amb.className="ambient";amb.setAttribute("aria-hidden","true");
  const sy=["✿","❀","❁","✾"];
  for(let i=0;i<14;i++){const f=document.createElement("i");f.textContent=sy[i%sy.length];f.style.left=(Math.random()*96)+"%";f.style.fontSize=(10+Math.random()*14)+"px";f.style.animationDuration=(16+Math.random()*16)+"s";f.style.animationDelay=(-Math.random()*20)+"s";amb.appendChild(f)}
  document.body.appendChild(amb);
  if("IntersectionObserver" in window){
   const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
   document.querySelectorAll(".section-heading,.event-grid,.theme-grid,.create-layout,.gallery-sub,.gallery-grid,.closing > *").forEach(el=>{el.classList.add("reveal");io.observe(el)});
  }
 }catch(e){}
}
(function(){const st=document.createElement("style");st.id="envSkin";st.textContent=envSkinCSS(".env3d");document.head.appendChild(st)})();
