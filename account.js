/* VlaamsGoTaxi: klantaccount (particulier en bedrijf), het deel dat op elke pagina staat: icoon en menu in de header, "Particulier | Bedrijf" bovenaan, Thuis en Werk bij het boeken.
   Geladen vlak na de <header>, zodat het icoon er meteen staat. Uit te zetten in config.js: VGT_ACCOUNT=false, dan is de site zoals voordien.
   Inloggen is nooit verplicht. Geen wachtwoord: een code per e-mail. Server: Edge Function vgt-site, acties "acc.…" (repo myfin-drive, supabase/functions/vgt-site/account.ts).
   De accountpagina zelf (account.html) staat in account-page.js. Teksten in NL, FR en EN staan in deze twee bestanden, niet in _i18n. */
(function(){
"use strict";
if(!window.VGT_ACCOUNT||!window.VGT_RITRADAR_URL)return;
var API=window.VGT_RITRADAR_URL,LANG=(document.documentElement.lang||"nl").slice(0,2);
if(LANG!=="fr"&&LANG!=="en")LANG="nl";
var t={nl:{errs:{login:"Log opnieuw in.",credit:"Uw maandbedrag is bereikt. Kies een andere betaalwijze of bel ons."},in:"Inloggen",rides:"Mijn ritten",prof:"Mijn profiel",out:"Uitloggen",over:"Overzicht",menu:"Mijn account",kind:"Soort klant",P:"Particulier",B:"Bedrijf",bprof:"Bedrijfsprofiel",grp:"Gasten boeken",inv:"Facturen",brides:"Ritten",home:"Thuis",work:"Werk",biz:"Bedrijf",pick:"Ophalen",to:"Naar",mail:"E-mail",invP:"Op maandfactuur",invPs:"Eén factuur per maand"},
fr:{errs:{login:"Reconnectez-vous.",credit:"Votre montant mensuel est atteint. Choisissez un autre paiement ou appelez-nous."},in:"Se connecter",rides:"Mes courses",prof:"Mon profil",out:"Se déconnecter",over:"Aperçu",menu:"Mon compte",kind:"Type de client",P:"Particulier",B:"Entreprise",bprof:"Profil de l’entreprise",grp:"Réserver pour des invités",inv:"Factures",brides:"Courses",home:"Maison",work:"Travail",biz:"Entreprise",pick:"Départ",to:"Vers",mail:"E-mail",invP:"Facture du mois",invPs:"Une facture par mois"},
en:{errs:{login:"Please sign in again.",credit:"Your monthly amount has been reached. Choose another payment or call us."},in:"Sign in",rides:"My rides",prof:"My profile",out:"Sign out",over:"Overview",menu:"My account",kind:"Type of customer",P:"Personal",B:"Business",bprof:"Business profile",grp:"Book for guests",inv:"Invoices",brides:"Rides",home:"Home",work:"Work",biz:"Company",pick:"Pick-up",to:"To",mail:"Email",invP:"Monthly invoice",invPs:"One invoice a month"}}[LANG];

/* ---------- klein gereedschap ---------- */
var $=function(i){return document.getElementById(i)},Q=function(s,r){return(r||document).querySelector(s)},QA=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function mem(st,k,v){try{if(v===undefined)return JSON.parse(st.getItem(k)||"null");if(v===null)st.removeItem(k);else st.setItem(k,JSON.stringify(v))}catch(e){}return null}
var L=null,S=null;try{L=window.localStorage;S=window.sessionStorage}catch(e){}
function keep(k,v){return L?mem(L,k,v):null}
function tab(k,v){return S?mem(S,k,v):null}
var I={o:'<path d="M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z"/>',pen:'<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.900zM14.500 6l3.200 3.200"/>',plus:'<path d="M12 5v14M5 12h14"/>',card:'<path d="M3 6h18v12H3zM3 10h18M6.500 14.500h4"/>',tel:'<path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1.900.4 1.800.7 2.700a2 2 0 0 1-.5 2.100L8 9.800a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.600 2.700.700a2 2 0 0 1 1.700 2z"/>',p:'<path d="M12 12a4.2 4.2 0 1 0 0-8.4A4.2 4.2 0 0 0 12 12zM4 20.5c.8-3.7 4-5.6 8-5.6s7.2 1.9 8 5.6"/>',car:'<path d="M4 16.5v-4l2-5.5h12l2 5.5v4zM4 12.5h16M6 16.5V19M18 16.5V19"/>',out:'<path d="M14 4H5v16h9M10 12h10M16.5 8.5L20 12l-3.5 3.5"/>',h:'<path d="M4 11l8-7 8 7v9h-5.5v-5.5h-5V20H4z"/>',w:'<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',u:'<path d="M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 19.5c.6-3.2 3.2-4.8 6.5-4.8s5.9 1.6 6.5 4.8M15.5 4.8a3.5 3.5 0 0 1 0 6.5M18 15c2 .7 3.2 2.2 3.6 4.5"/>',f:'<path d="M6 3h9l4 4v14H6zM9.5 11h6M9.5 15h6"/>',ch:'<path d="M9 5l7 7-7 7"/>',b:'<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>'};
function ic(k,s){return'<svg viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+"</svg>"}

/* ---------- wie is ingelogd ---------- */
/* me = profiel, t = sleutel van deze browser, on = na een verandering (boekingspagina), out = afgemeld (accountpagina) */
var A=window.VGTacc={me:null,t:null,txt:t,on:null,out:null},box=keep("vgt_acc");
if(box&&box.t&&box.me){A.t=box.t;A.me=box.me}
function put(me,key){A.me=me;if(key)A.t=key;keep("vgt_acc",{t:A.t,me:me});head()}
function gone(){A.me=A.t=null;keep("vgt_acc",null);head();if(A.on)A.on()}
function call(what,d){
  var k=A.t,ac=window.AbortController?new AbortController():null,to=setTimeout(function(){if(ac)ac.abort()},25000);
  return fetch(API,{method:"POST",signal:ac?ac.signal:undefined,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:what,t:A.t||undefined,d:Object.assign({lang:LANG},d||{})})})
  .then(function(r){clearTimeout(to);return r.json()},function(){clearTimeout(to);return{ok:false,error:"net"}})
  .then(function(j){if(A.t!==k)return j||{ok:false}; /* intussen in- of uitgelogd */
    if(j&&j.me)put(j.me);if(j&&j.error==="login"&&A.t){gone();if(A.out)A.out()}return j||{ok:false,error:"other"}},function(){return{ok:false,error:"net"}})}
A.inv=function(){return!!(A.me&&A.me.kind==="business"&&A.me.monthly==="yes"&&A.me.offer)};
A.gone=gone;
function isBiz(){return!!(A.me&&A.me.kind==="business")}

/* ---------- icoon en menu in de header ---------- */
document.documentElement.classList.add("k-on");
var hd=Q("header"),bar=Q("header .bar"),PAGE=document.documentElement.hasAttribute("data-account");
function link(h){return"account.html#"+h}
function initials(){var n=(isBiz()&&A.me.company)||A.me.name||A.me.email,w=n.trim().split(/[\s@.]+/).filter(Boolean);return((w[0]||"?").charAt(0)+(w.length>1&&A.me.name?w[w.length-1].charAt(0):"")).toUpperCase()}
function head(){
  if(!bar)return;
  var w=Q(".accwrap",bar);if(!w){w=document.createElement("div");w.className="accwrap";bar.insertBefore(w,Q(".burger",bar))}
  if(!A.me){w.innerHTML='<a class="acc" href="'+link("inloggen")+'" aria-label="'+esc(t.in)+'">'+ic("p",26)+'<span class="txt">'+esc(t.in)+"</span></a>";top_();return}
  var b=isBiz(),nm=b?(A.me.company||A.me.email):(A.me.name||A.me.email),it=[["overzicht","o",t.over]].concat(b?[["gasten","u",t.grp],["ritten","car",t.brides],["facturen","f",t.inv],["profiel","b",t.bprof]]:[["ritten","car",t.rides],["profiel","p",t.prof]]);
  w.innerHTML='<button type="button" class="acc" aria-haspopup="true" aria-expanded="false" aria-controls="accmenu" aria-label="'+esc(t.menu)+'"><span class="ini" aria-hidden="true">'+esc(initials())+'</span><span class="txt">'+esc(b?A.me.company||t.menu:(A.me.name.split(/\s+/)[0]||t.menu))+'</span></button>'
   +'<div class="accmenu" id="accmenu" hidden><div class="who"><b>'+esc(nm)+"</b>"+(nm!==A.me.email?"<span>"+esc(A.me.email)+"</span>":"")+"</div>"
   +it.map(function(x){return'<a href="'+link(x[0])+'">'+ic(x[1],24)+esc(x[2])+"</a>"}).join("")+'<button type="button" class="out">'+ic("out",24)+esc(t.out)+"</button></div>";
  var bt=Q(".acc",w),m=Q(".accmenu",w);
  bt.onclick=function(e){e.stopPropagation();var o=m.hidden;m.hidden=!o;bt.setAttribute("aria-expanded",o);if(o){var n=$("nav"),u=$("burger");if(n)n.classList.remove("open");if(u)u.setAttribute("aria-expanded","false")}};
  Q(".out",m).onclick=function(){call("acc.out");gone();if(A.out)A.out()};
  top_()}
function shut(focus){var m=$("accmenu");if(!m||m.hidden)return;m.hidden=true;var b=Q(".accwrap .acc");b.setAttribute("aria-expanded","false");if(focus)b.focus()}
document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".accmenu")||e.target.closest(".accmenu a"))shut()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")shut(true)});
/* "Particulier | Bedrijf" helemaal bovenaan, op de homepage en op de accountpagina, zolang niemand ingelogd is */
function top_(){
  var k=Q(".k-top"),want=!A.me&&(PAGE||document.documentElement.hasAttribute("data-home")),h=location.hash.slice(1),sel=PAGE?(h==="bedrijf"||(tab("vgt_in")||{}).kind==="business"&&h!=="particulier"?"b":"p"):"";
  if(!want){if(k)k.remove();return}
  if(!k){k=document.createElement("nav");k.className="k-top";k.setAttribute("aria-label",t.kind);hd.parentNode.insertBefore(k,hd)}
  k.innerHTML='<div class="in"><a href="'+link("particulier")+'"'+(sel==="p"?' class="on" aria-current="true"':"")+">"+esc(t.P)+'</a><a href="'+link("bedrijf")+'"'+(sel==="b"?' class="on" aria-current="true"':"")+">"+esc(t.B)+"</a></div>"}
if(hd)head();
if(A.t&&!PAGE)call("acc.me").then(function(j){if(j.ok&&A.on)A.on()});

/* ---------- op de boekingspagina's: Thuis en Werk met één tik, en opnieuw boeken ---------- */
A.places=function(){return!A.me?[]:(isBiz()?[["work","b",t.biz]]:[["home","h",t.home],["work","w",t.work]]).filter(function(x){return A.me[x[0]]})};
A.chips=function(st,put){
  var r=Q(".route");if(!r)return;var e=Q(".k-sc");if(!e){e=document.createElement("div");e.className="k-sc";r.parentNode.insertBefore(e,r.nextSibling)}
  var k=!st.a?"a":!st.b?"b":"",o=k==="b"?st.a:st.b,li=k?A.places().filter(function(x){var p=A.me[x[0]];return!(o&&Math.abs(o.lat-p.lat)<1e-4&&Math.abs(o.lon-p.lon)<1e-4)}):[];
  e.hidden=!li.length;e.innerHTML=li.length?"<span>"+esc(k==="a"?t.pick:t.to)+"</span>"+li.map(function(x){return'<button type="button" data-p="'+x[0]+'">'+ic(x[1],20)+esc(x[2])+"</button>"}).join(""):"";
  QA("button",e).forEach(function(b){b.onclick=function(){put(k,A.me[b.dataset.p])}})};
A.take=function(k){var v=tab(k);tab(k,null);return v};
A.kit={LANG:LANG,$:$,Q:Q,QA:QA,esc:esc,tab:tab,ic:ic,call:call,put:put,gone:gone,isBiz:isBiz,top_:top_,initials:initials};
})();
