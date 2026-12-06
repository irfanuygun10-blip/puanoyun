/* Rakamlarla PuanOyun sayfası: grafikler Chart.js ile, veriler games.js'teki G listesinden hesaplanır */
(function(){
function $i(i){return document.getElementById(i)}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var avg=function(a){return a.reduce(function(x,y){return x+y},0)/a.length};
var mins=G.map(minPrice);
/* sayaçlar */
var stats=[['cOyun',G.length,0,''],['cPuan',avg(G.map(function(g){return g.p})),1,''],['cNot',G.filter(function(g){return g.p>=9}).length,0,''],['cFiyat',avg(mins),0,' ₺']];
stats.forEach(function(s){var el=$i(s[0]),t0=null,dur=1400;
 function fmt(v){return s[2]?v.toFixed(s[2]).replace('.',','):Math.round(v).toLocaleString('tr-TR')}
 if(reduce){el.textContent=fmt(s[1])+s[3];return}
 function st(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/dur,1);el.textContent=fmt(s[1]*p)+s[3];if(p<1)requestAnimationFrame(st)}
 requestAnimationFrame(st)});
if(typeof Chart==='undefined'){$i('chartErr').hidden=false;return}
Chart.defaults.color='#ffffff';Chart.defaults.borderColor='rgba(255,255,255,.16)';Chart.defaults.font.family="Roboto, sans-serif";Chart.defaults.font.size=13;
if(reduce)Chart.defaults.animation=false;
var C=['#b01ba5','#e53bdb','#7a4bd6','#f5c8f2','#4ea8de'];
function lab(id,t){$i(id).setAttribute('aria-label',t)}
var plk=Object.keys(PL);
var cnt=plk.map(function(k){return G.filter(function(g){return g.pr[k]}).length});
new Chart($i('ch1'),{type:'bar',data:{labels:plk.map(function(k){return PL[k]}),datasets:[{label:'Oyun sayısı',data:cnt,backgroundColor:C.slice(0,3)}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0}}}}});
lab('ch1','Platforma göre oyun sayısı: '+plk.map(function(k,i){return PL[k]+' '+cnt[i]}).join(', '));
var tk=Object.keys(TUR),tc=tk.map(function(k){return G.filter(function(g){return g.c===k}).length});
new Chart($i('ch2'),{type:'doughnut',data:{labels:tk.map(function(k){return TUR[k]}),datasets:[{data:tc,backgroundColor:C.slice(0,3),borderColor:'#2d1854'}]},options:{maintainAspectRatio:false,plugins:{legend:{position:'bottom'}}}});
lab('ch2','Türe göre oyun dağılımı: '+tk.map(function(k,i){return TUR[k]+' '+tc[i]}).join(', '));
var top=G.slice().sort(function(a,b){return b.p-a.p}).slice(0,8);
new Chart($i('ch3'),{type:'bar',data:{labels:top.map(function(g){return g.n}),datasets:[{label:'Puan',data:top.map(function(g){return g.p}),backgroundColor:'#e53bdb'}]},options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{min:0,max:10}}}});
lab('ch3','En yüksek puanlı 8 oyun: '+top.map(function(g){return g.n+' '+g.p}).join(', '));
var av=plk.map(function(k){var l=G.filter(function(g){return g.pr[k]}).map(function(g){return g.pr[k]});return l.length?Math.round(avg(l)):0});
new Chart($i('ch4'),{type:'line',data:{labels:plk.map(function(k){return PL[k]}),datasets:[{label:'Ortalama fiyat (₺)',data:av,borderColor:'#f5c8f2',backgroundColor:'rgba(229,59,219,.35)',fill:true,tension:.35,pointRadius:5}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}});
lab('ch4','Platforma göre ortalama oyun fiyatı: '+plk.map(function(k,i){return PL[k]+' '+av[i]+' TL'}).join(', '));
})();
