/* PuanOyun: sayfaya göre içerik üretir. games.js'e bağlıdır. */
(function(){
var page=document.body.getAttribute('data-page'),Q=new URLSearchParams(location.search);
function $i(i){return document.getElementById(i)}
var AR='<img src="img/icons/double-arrow.png" alt="" style="width:auto;height:auto;display:inline;margin-left:13px">';
var ICON={pdf:'fa-file-pdf-o',doc:'fa-file-word-o',img:'fa-file-image-o'};
var SA=A.map(function(a,i){a.i=i;return a}).sort(function(x,y){return y.d.localeCompare(x.d)}); /* en yeniden en eskiye */

function annItem(a,n){return '<div class="blog-item"><div class="blog-thumb"><img src="img/blog/'+(n%3+1)+'.jpg" alt=""></div><div class="blog-text text-box text-white"><div class="top-meta">'+fmtDate(a.d)+'  /  <span>'+a.k+'</span></div><h3>'+a.t+'</h3><p>'+a.x.slice(0,110)+'...</p><a href="#" class="read-more" data-ann="'+a.i+'">Detayları gör '+AR+'</a></div></div>'}
function annModal(i){var a=A[i],h='<p class="text-white-50">'+fmtDate(a.d)+' · '+a.k+'</p><p>'+a.x+'</p>';
 if(a.f.length){h+='<h6 class="mt-4">Ekler</h6>'+a.f.map(function(f){return '<div class="att"><i class="fa '+ICON[f[1]]+'" aria-hidden="true"></i><a href="#" onclick="return false">'+f[0]+'</a></div>'}).join('')}
 $i('annTitle').textContent=a.t;$i('annBody').innerHTML=h;jQuery('#annModal').modal('show')}
document.addEventListener('click',function(e){var t=e.target.closest('[data-ann]');if(t){e.preventDefault();annModal(+t.getAttribute('data-ann'))}});

function gameCard(g){return '<div class="col-xl-3 col-lg-4 col-md-6"><div class="game-item"><a href="game-single.html?id='+g.id+'">'+imgTag(g)+'</a><h5>'+g.n+'</h5><p class="gi-meta"><span class="score">'+g.p+'</span>'+TUR[g.c]+' · '+tl(minPrice(g))+'\'den</p><p class="gi-plat">'+plats(g)+'</p><a href="game-single.html?id='+g.id+'" class="read-more">İncele '+AR+'</a></div></div>'}

/* ---- Ana sayfa ---- */
if(page==='home'){
 var top=G.slice().sort(function(a,b){return b.p-a.p});
 var ids=[1,2,3];try{var sl=JSON.parse(localStorage.getItem('po_slider')||'[]');if(sl.length>=3)ids=sl.slice(0,5)}catch(e){}
 $i('heroSlider').innerHTML=ids.map(function(id,k){var g=G[id-1];
  return '<div class="hero-item set-bg d-flex align-items-center justify-content-center text-center" data-setbg="img/slider-bg-'+(k%2+1)+'.jpg" data-href="game-single.html?id='+g.id+'" data-slug="'+slug(g.n)+'"><div class="container"><h2>'+g.n+'</h2><p>'+g.d+'<br><strong>'+Object.keys(g.pr).filter(function(x){return g.pr[x]}).map(function(x){return PL[x]+' '+tl(g.pr[x])}).join(' · ')+'</strong></p><a href="game-single.html?id='+g.id+'" class="site-btn">İncele '+AR+'</a></div></div>'}).join('');
 /* gerçek oyun görseli varsa slider arka planına koy */
 [].forEach.call(document.querySelectorAll('.hero-item'),function(el){
  var s=el.getAttribute('data-slug'),c=['img/oyunlar/'+s+'-hero.jpg','img/oyunlar/'+s+'-hero.png','img/oyunlar/'+s+'.jpg','img/oyunlar/'+s+'.png','img/'+s+'.jpg','img/'+s+'.png'],k=0;
  (function t(){if(k>=c.length)return;var im=new Image();im.onload=function(){el.style.backgroundImage='url('+im.src+')'};im.onerror=function(){k++;t()};im.src=c[k]})()});
 document.addEventListener('click',function(e){var h=e.target.closest('.hero-item');if(h&&!e.target.closest('a'))location.href=h.getAttribute('data-href')});
 $i('introBoxes').innerHTML=top.slice(0,3).map(function(g){return '<div class="col-md-4"><div class="intro-text-box text-box text-white"><div class="top-meta">Puan '+g.p+' / 10  /  <span>'+TUR[g.c]+'</span></div><h3>'+g.n+'</h3><p>'+g.d+'</p><a href="game-single.html?id='+g.id+'" class="read-more">İncele '+AR+'</a></div></div>'}).join('');
 $i('annList').innerHTML=SA.slice(0,5).map(annItem).join('');
 $i('topList').innerHTML=top.slice(0,4).map(function(g){return '<div class="tw-item"><div class="tw-thumb"><a href="game-single.html?id='+g.id+'">'+imgTag(g)+'</a></div><div class="tw-text"><div class="tw-meta">Puan '+g.p+'  /  '+TUR[g.c]+'</div><h5><a href="game-single.html?id='+g.id+'" class="text-white">'+g.n+'</a></h5></div></div>'}).join('');
 var f=top[0];$i('featText').innerHTML='<div class="top-meta">Haftanın oyunu  /  <span>'+TUR[f.c]+'</span></div><h3>'+f.n+'</h3><p>'+f.d+' Editör puanımız '+f.p+' / 10. '+plats(f)+' platformlarında '+tl(minPrice(f))+'\'den başlayan fiyatlarla.</p><a href="game-single.html?id='+f.id+'" class="read-more">İncele '+AR+'</a>';
}

/* ---- Duyurular sayfası ---- */
if(page==='announcements'){$i('annList').innerHTML=SA.map(annItem).join('')}

/* ---- Oyunlar sayfası ---- */
if(page==='games'){
 var fQ=$i('fQ'),fT=$i('fT'),fP=$i('fP');fQ.value=Q.get('q')||'';fT.value=Q.get('tur')||'';fP.value=Q.get('pl')||'';
 function draw(){var l=G.filter(function(g){return(!fT.value||g.c===fT.value)&&(!fP.value||g.pr[fP.value])&&g.n.toLowerCase().indexOf(fQ.value.toLowerCase())>-1});
  $i('gameGrid').innerHTML=l.map(gameCard).join('')||'<p class="col-12 text-white">Aradığınız oyun bulunamadı.</p>';
  $i('gCount').textContent=l.length+' oyun listeleniyor';$i('pageTitle').textContent=fT.value?TUR[fT.value]+' Oyunları':'Tüm Oyunlar'}
 fQ.oninput=fT.onchange=fP.onchange=draw;draw();
}

/* ---- Oyun detay sayfası ---- */
if(page==='game'){
 var g=G[(+Q.get('id')||1)-1]||G[0];document.title=g.n+' – PuanOyun';
 $i('gsPreview').innerHTML=imgTag(g);var sg=slug(g.n);$i('gsGallery').innerHTML=[2,3,4].map(function(k){var n=sg+'-'+k;return '<a href="img/oyunlar/'+n+'.jpg"><img src="img/oyunlar/'+n+'.jpg" data-n="'+n+'" data-i="0" alt="'+g.n+' ek görsel '+(k-1)+'" onerror="galErr(this)"></a>'}).join('');
 jQuery('#gsGallery').magnificPopup({delegate:'a',type:'image',gallery:{enabled:true}});$i('gsMeta').innerHTML=TUR[g.c]+'  /  Puan '+g.p+' / 10';$i('gsTitle').textContent=g.n;
 $i('gsAbout').textContent=g.d+' '+g.n+', '+TUR[g.c]+' türünün sevilen örneklerinden biri.';
 $i('gsInfo').innerHTML='<li>Tür: '+TUR[g.c]+'</li><li>Tahmini süre: '+g.ft[0]+'</li><li>Mod: '+g.ft[1]+'</li><li>Platformlar: '+plats(g)+'</li>';
 $i('gsReview').textContent='Editör puanımız '+g.p+' / 10. '+(g.p>=9?'Türünde çıtayı belirleyen bir oyun, tereddütsüz öneriyoruz.':g.p>=8?'Eksiklerine rağmen alınmaya değer sağlam bir deneyim.':'Hayranları için keyifli, diğerleri için indirimi beklemeye değer bir oyun.');
 $i('gsPrices').innerHTML=Object.keys(PL).map(function(k){return '<li>'+PL[k]+'<span>'+(g.pr[k]?tl(g.pr[k]):'Çıkmadı')+'</span></li>'}).join('');
 $i('gsScore').textContent=g.p;
 $i('gsSimilar').innerHTML=G.filter(function(x){return x.c===g.c&&x.id!==g.id}).slice(0,4).map(gameCard).join('');
}

/* ---- Yönetim panelinden kaydedilen sayfa metinleri ve iletişim bilgileri ---- */
try{var PG=JSON.parse(localStorage.getItem('po_pages')||'{}'),CT=JSON.parse(localStorage.getItem('po_contact')||'{}');
 [['about','aboutText'],['misyon','txtMisyon'],['vizyon','txtVizyon']].forEach(function(m){if(PG[m[0]]&&$i(m[1]))$i(m[1]).textContent=PG[m[0]]});
 if(CT.addr&&$i('ftAddr'))$i('ftAddr').textContent=CT.addr;
 if(CT.tel&&$i('ftTel')){$i('ftTel').textContent=CT.tel;$i('ftTel').href='tel:'+CT.tel.replace(/\s/g,'')}
 if(CT.mail&&$i('ftMail')){$i('ftMail').textContent=CT.mail;$i('ftMail').href='mailto:'+CT.mail}}catch(e){}

/* ---- Bülten ve iletişim formları (sunucu kodu yok, davranış simüle edilir) ---- */
var nl=$i('nl');if(nl)nl.addEventListener('submit',function(e){e.preventDefault();$i('nlMsg').textContent='Teşekkürler, bültene kaydınız alındı (örnek).';nl.reset()});
var cf=$i('cf');if(cf)cf.addEventListener('submit',function(e){e.preventDefault();$i('cfMsg').textContent='Mesajınız müşteri ilişkileri temsilcisine e-posta ile iletilecektir (örnek gösterim).';cf.reset()});
})();
