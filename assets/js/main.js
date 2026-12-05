/* Tôtem · illustrations, contact et animations */
// À compléter : l'adresse de contact de l'équipe
const CONTACT_URL = 'mailto:VOTRE-ADRESSE@exemple.fr';
document.querySelectorAll('.js-contact').forEach(a=>{a.href=CONTACT_URL;});

// Illustration : Léa devant un tableau flou
const CAP='M-82,8 C-88,-64 -44,-98 0,-98 C44,-98 88,-64 82,8 C76,-32 56,-50 32,-54 C12,-42 -30,-46 -52,-52 C-70,-42 -78,-20 -82,8Z';
const sk='#9a6440',hr='#2e1a10';
document.getElementById('heroArt').innerHTML=`
<defs><filter id="bl" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<circle cx="280" cy="290" r="260" fill="#f2eadb"/>
<rect x="60" y="70" width="440" height="230" rx="18" fill="#24493f" stroke="#8a5e3c" stroke-width="12"/>
<g filter="url(#bl)" fill="#f3efe2" font-family="Bricolage Grotesque, sans-serif" font-weight="800" text-anchor="middle"><text x="280" y="170" font-size="50">Le soleil brille</text><text x="280" y="235" font-size="32">sur la petite maison</text></g>
<g transform="translate(280,400) scale(.78)"><path d="M-132,310 C-132,176 -92,124 0,124 C92,124 132,176 132,310 Z" fill="#f4b731"/><path d="M-30,124 Q0,160 30,124" fill="#e5683f"/><rect x="-24" y="60" width="48" height="74" rx="20" fill="${sk}"/>
<circle cx="-98" cy="22" r="32" fill="${hr}"/><circle cx="98" cy="22" r="32" fill="${hr}"/><circle cx="-78" cy="10" r="15" fill="${sk}"/><circle cx="78" cy="10" r="15" fill="${sk}"/><circle cx="0" cy="0" r="80" fill="${sk}"/><path d="${CAP}" fill="${hr}"/><circle cx="-80" cy="-6" r="11" fill="#e5683f"/><circle cx="80" cy="-6" r="11" fill="#e5683f"/>
<path d="M-40,-20 Q-28,-25 -16,-18 M16,-18 Q28,-25 40,-20" stroke="${hr}" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M-38,2 Q-28,-4 -18,2 M18,2 Q28,-4 38,2" stroke="#1f2a44" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M-4,10 Q0,20 6,18" stroke="rgba(0,0,0,.25)" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-46" cy="26" r="11" fill="#e5683f" opacity=".22"/><circle cx="46" cy="26" r="11" fill="#e5683f" opacity=".22"/>
<path d="M-14,36 L14,36" stroke="#4a1f14" stroke-width="5" stroke-linecap="round"/></g>
<g transform="translate(360,330)"><rect width="170" height="64" rx="28" fill="#fff"/><path d="M30 60 L18 88 L56 62Z" fill="#fff"/><text x="85" y="40" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="#1f2a44">C'est flou…</text></g>`;

// Planche de points du jeu « Les animaux cachés »
(function(){
  let s=7;const rnd=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
  const pts=[];let tr=0;while(pts.length<300&&tr<25000){tr++;const r=3.5+rnd()*8.5,a=rnd()*6.283,d=Math.sqrt(rnd())*(146-r);const x=Math.cos(a)*d,y=Math.sin(a)*d;if(pts.every(q=>Math.hypot(q.x-x,q.y-y)>q.r+r+2))pts.push({x,y,r});}
  const inF=(x,y)=>{const bx=(x-18)/72,by=y/48;if(bx*bx+by*by<1&&Math.hypot(x-60,y+12)>9)return true;if(x>-96&&x<-36)return Math.abs(y)<(-36-x)*.8;return false;};
  const wm=['#e2763f','#d9653a','#e98a4e'],cm=['#8fae5b','#a3b864','#7d9e4f','#b4c06d'];
  document.getElementById('plate').innerHTML=`<circle r="152" fill="#f6f1e4"/>`+pts.map((q,i)=>{const p=inF(q.x,q.y)?wm:cm;return `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${q.r.toFixed(1)}" fill="${p[i%p.length]}"/>`;}).join('');
})();

const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.1}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
