/* Yönetim paneli: sunucu kodu yoktur, veriler tarayıcıda (localStorage) saklanır. Ön yüz bu verileri okur. */
(function(){
function $i(i){return document.getElementById(i)}
function ls(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function sv(k,v){localStorage.setItem(k,JSON.stringify(v))}
function say(t){$i('amsg').textContent=t}
var storedAnn0=ls('po_ann','[]').length,BASE_A=A.slice(0,A.length-storedAnn0),BASE_G=G.slice(0,G.length-ls('po_games','[]').length);
/* giriş (örnek: yalnızca tarayıcıda kontrol edilir) */
function show(){var ok=sessionStorage.getItem('po_admin')==='1';$i('loginBox').hidden=ok;$i('panel').hidden=!ok;if(ok)all()}
$i('lf').addEventListener('submit',function(e){e.preventDefault();if($i('lu').value==='admin'&&$i('lp').value==='admin123'){sessionStorage.setItem('po_admin','1');show()}else{$i('lmsg').textContent='Kullanıcı adı veya şifre hatalı.'}});
$i('logout').onclick=function(){sessionStorage.removeItem('po_admin');show()};
/* duyurular */
function ftype(n){var e=n.split('.').pop().toLowerCase();return e==='pdf'?'pdf':(e==='doc'||e==='docx')?'doc':/^(png|jpe?g|gif|webp)$/.test(e)?'img':null}
$i('af').addEventListener('submit',function(e){e.preventDefault();var f=[],bad=false;
 [].forEach.call($i('aFiles').files,function(x){var t=ftype(x.name);if(t)f.push([x.name,t]);else bad=true});
 if(bad){say('Yalnızca PDF, Word (doc/docx) ve resim dosyaları eklenebilir.');return}
 var l=ls('po_ann','[]');l.push({d:$i('aDate').value,t:$i('aT').value,k:$i('aK').value||'Duyuru',x:$i('aX').value,f:f});sv('po_ann',l);
 $i('af').reset();say('Duyuru kaydedildi. Ana sayfada ve Duyurular sayfasında görünür.');all()});
function annList(){var st=ls('po_ann','[]'),rows=BASE_A.map(function(a){return '<tr><td>'+fmtDate(a.d)+'</td><td>'+a.t+'</td><td>Örnek</td><td></td></tr>'}).concat(st.map(function(a,i){return '<tr><td>'+fmtDate(a.d)+'</td><td>'+a.t+'</td><td>'+a.f.length+' ek</td><td><button class="btn-del" data-da="'+i+'" aria-label="'+a.t+' duyurusunu sil">Sil</button></td></tr>'}));
 $i('annTbl').innerHTML='<tr><th>Tarih</th><th>Başlık</th><th>Ek</th><th></th></tr>'+rows.join('')}
/* oyunlar */
$i('gf').addEventListener('submit',function(e){e.preventDefault();var n=function(i){var v=$i(i).value;return v===''?null:+v};
 var l=ls('po_games','[]');l.push({n:$i('gN').value,c:$i('gC').value,p:+$i('gP').value,pr:{pc:n('gPc'),ps:n('gPs'),xb:n('gXb')},d:$i('gD').value,ft:[$i('gS').value||'-',$i('gM').value||'-']});sv('po_games',l);
 $i('gf').reset();say('Oyun kaydedildi. Oyunlar ve Rakamlarla sayfalarında görünür. Görselini img/oyunlar klasörüne elle ekleyin.');all()});
function gameList(){var st=ls('po_games','[]');$i('gameTbl').innerHTML='<tr><th>Oyun</th><th>Tür</th><th>Puan</th><th></th></tr>'+BASE_G.map(function(g){return '<tr><td>'+g.n+'</td><td>'+TUR[g.c]+'</td><td>'+g.p+'</td><td></td></tr>'}).concat(st.map(function(g,i){return '<tr><td>'+g.n+'</td><td>'+TUR[g.c]+'</td><td>'+g.p+'</td><td><button class="btn-del" data-dg="'+i+'" aria-label="'+g.n+' oyununu sil">Sil</button></td></tr>'})).join('')}
/* slider */
function sliderForm(){var cur=ls('po_slider','[1,2,3]');if(cur.length<3)cur=[1,2,3];
 [0,1,2].forEach(function(k){$i('sl'+k).innerHTML=BASE_G.concat(ls('po_games','[]').map(function(g,i){g.id=BASE_G.length+i+1;return g})).map(function(g,i){return '<option value="'+(i+1)+'"'+(cur[k]===i+1?' selected':'')+'>'+g.n+'</option>'}).join('')})}
$i('sf').addEventListener('submit',function(e){e.preventDefault();sv('po_slider',[0,1,2].map(function(k){return +$i('sl'+k).value}));say('Slider güncellendi. Ana sayfada görünür.')});
/* sayfa metinleri */
$i('pf').addEventListener('submit',function(e){e.preventDefault();var o=ls('po_pages','{}');if($i('pX').value.trim())o[$i('pK').value]=$i('pX').value;else delete o[$i('pK').value];sv('po_pages',o);say('Sayfa metni kaydedildi (boş bırakırsanız varsayılan metin döner).')});
$i('cf2').addEventListener('submit',function(e){e.preventDefault();sv('po_contact',{addr:$i('cA').value,tel:$i('cT').value,mail:$i('cM').value});say('İletişim bilgileri kaydedildi. Sayfa altlığında görünür.')});
$i('reset').onclick=function(){['po_ann','po_games','po_slider','po_pages','po_contact'].forEach(function(k){localStorage.removeItem(k)});say('Tüm örnek veriler sıfırlandı, sayfayı yenileyin.');setTimeout(function(){location.reload()},900)};
document.addEventListener('click',function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-da'),g=e.target.getAttribute&&e.target.getAttribute('data-dg');
 if(a!==null&&a!==undefined){var l=ls('po_ann','[]');l.splice(+a,1);sv('po_ann',l);all()}
 if(g!==null&&g!==undefined){var m=ls('po_games','[]');m.splice(+g,1);sv('po_games',m);all()}});
function all(){annList();gameList();sliderForm();$i('sumA').textContent=BASE_A.length+ls('po_ann','[]').length;$i('sumG').textContent=BASE_G.length+ls('po_games','[]').length}
show();
})();
