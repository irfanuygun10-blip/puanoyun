/* PuanOyun veri dosyası: oyunlar (G) ve duyurular (A).
   Tüm sayfalar veriyi buradan okur. Yeni oyun eklemek için RAW listesinin SONUNA satır ekleyin.
   Satır: [ad, tür, puan, PC fiyat, PS fiyat, Xbox fiyat (çıkmadıysa null), açıklama, süre, mod]
   Fiyatlar örnektir, mağazalardan kontrol edip güncelleyin. */
var RAW=[
["The Last of Us Part I","aksiyon",9.4,1799,2199,null,"Salgın sonrası dünyada Joel ve Ellie'nin yolculuğu.","15 saat","Tek oyunculu"],
["Elden Ring","rpg",9.5,1299,1599,1599,"FromSoftware'in zorlu ve geniş açık dünyası.","60 saat","Tek oyunculu"],
["Baldur's Gate 3","rpg",9.7,1399,1799,1799,"Seçimlerin hikâyeyi şekillendirdiği devasa bir RPG.","80 saat","Tek / Co-op"],
["God of War Ragnarök","aksiyon",9.2,1699,2199,null,"Kratos ve Atreus'un İskandinav destanı.","25 saat","Tek oyunculu"],
["Red Dead Redemption 2","aksiyon",9.3,999,1499,1499,"Vahşi Batı'da canlı ve ayrıntılı bir dünya.","50 saat","Tek / Çevrimiçi"],
["Cyberpunk 2077","rpg",8.5,999,1299,1299,"Night City'de geçen fütüristik rol yapma oyunu.","45 saat","Tek oyunculu"],
["The Witcher 3: Wild Hunt","rpg",9.4,449,699,699,"Geralt'ın unutulmaz görevleri ve zengin hikâyesi.","100 saat","Tek oyunculu"],
["Hades","aksiyon",9.0,449,599,599,"Ölümsüz bir prensin zindandan kaçış mücadelesi.","20 saat","Tek oyunculu"],
["Civilization VI","strateji",8.6,799,999,999,"Bir medeniyeti tarihin başından itibaren yönet.","Sınırsız","Tek / Çok oyunculu"],
["Age of Empires IV","strateji",8.2,699,null,899,"Klasik gerçek zamanlı stratejinin dönüşü.","30 saat","Tek / Çok oyunculu"],
["Total War: Warhammer III","strateji",8.4,1299,null,null,"Devasa ordular ve fantastik savaşlar.","80 saat","Tek / Çok oyunculu"],
["XCOM 2","strateji",8.7,699,899,899,"İstilacılara karşı taktik sıra tabanlı savunma.","35 saat","Tek oyunculu"],
["Halo Infinite","aksiyon",8.0,799,null,899,"Master Chief'in açık dünyalı dönüşü.","12 saat","Tek / Çok oyunculu"],
["Forza Horizon 5","aksiyon",9.0,999,1299,1299,"Meksika'da özgürce yarış.","40 saat","Tek / Çok oyunculu"],
["Hollow Knight","aksiyon",9.1,249,349,349,"El çizimi, karanlık bir böcek krallığı.","30 saat","Tek oyunculu"],
["Persona 5 Royal","rpg",9.3,1299,1599,1599,"Gündüz öğrenci, gece hayalet hırsız.","100 saat","Tek oyunculu"],
["Final Fantasy VII Remake","rpg",8.8,999,1499,null,"Efsanevi RPG'nin yeniden yorumu.","35 saat","Tek oyunculu"],
["Sekiro: Shadows Die Twice","aksiyon",9.0,1099,1399,1399,"Feodal Japonya'da zorlu kılıç dövüşleri.","35 saat","Tek oyunculu"],
["Starfield","rpg",7.9,1699,null,1799,"Bethesda'nın uzay temalı RPG'si.","70 saat","Tek oyunculu"],
["Marvel's Spider-Man 2","aksiyon",8.9,1699,2199,null,"Peter ve Miles ile New York'u salla.","20 saat","Tek oyunculu"],
["Disco Elysium","rpg",9.2,599,799,799,"Diyalog ve karar odaklı polisiye RPG.","30 saat","Tek oyunculu"],
["Anno 1800","strateji",8.3,799,999,999,"Sanayi çağında ada imparatorluğu kur.","50 saat","Tek / Çok oyunculu"],
["Mass Effect Legendary Edition","rpg",9.0,699,899,899,"Komutan Shepard'ın üç oyunluk galaksi macerası.","90 saat","Tek oyunculu"],
["Resident Evil 4","aksiyon",9.1,1199,1599,1599,"Korku ve aksiyonu buluşturan yeniden yapım.","16 saat","Tek oyunculu"],
["Hogwarts Legacy","rpg",8.0,1099,1399,1399,"Büyücülük okulunda kendi hikâyeni yaz.","40 saat","Tek oyunculu"]
];
var G=RAW.map(function(r,i){return {id:i+1,n:r[0],c:r[1],p:r[2],pr:{pc:r[3],ps:r[4],xb:r[5]},d:r[6],ft:[r[7],r[8]]}});
var TUR={aksiyon:'Aksiyon',rpg:'RPG',strateji:'Strateji'};
var PL={pc:'PC',ps:'PlayStation',xb:'Xbox'};
/* Duyurular: d=tarih (YYYY-AA-GG), t=başlık, x=içerik, k=etiket, f=ekler [dosya adı, tür: pdf/doc/img] */
var A=[
{d:'2026-12-02',t:'Kış İndirimi başladı',k:'Kampanya',x:'Seçili 40 oyunda %50\'ye varan indirim 15 Aralık\'a kadar sürecek. İndirimli oyunların listesini ekteki dosyadan inceleyebilirsiniz.',f:[['kis-indirimi.pdf','pdf']]},
{d:'2026-11-28',t:'Yılın Oyunu adayları belli oldu',k:'Duyuru',x:'Editör ekibimiz 10 adayı belirledi. Topluluk oylaması bir hafta boyunca açık kalacak, sonuçlar yılın son yayınında açıklanacak.',f:[['adaylar.docx','doc']]},
{d:'2026-11-20',t:'Yeni inceleme formatı',k:'Duyuru',x:'Artık her incelemede oynanış süresi, performans notu ve platform fiyatları yer alacak. Böylece satın alma kararınızı tek sayfada verebilirsiniz.',f:[['format-ornek.png','img']]},
{d:'2026-11-12',t:'Çıkış takvimi güncellendi',k:'Takvim',x:'Aralık ayında çıkacak 12 oyunun tarihleri eklendi. Takvim her hafta güncellenmeye devam edecek.',f:[['aralik-takvimi.pdf','pdf']]},
{d:'2026-11-05',t:'Topluluk canlı yayını',k:'Etkinlik',x:'Cumartesi 20:00\'de canlı yayında okur sorularını yanıtlıyoruz. Sorularınızı iletişim formundan önceden gönderebilirsiniz.',f:[]},
{d:'2026-10-25',t:'Yeni editörler aramıza katıldı',k:'Ekip',x:'İnceleme ekibimize üç yeni editör katıldı. Strateji ve RPG incelemeleri artık daha sık yayınlanacak.',f:[['ekip.docx','doc']]},
{d:'2026-10-10',t:'Platform fiyat karşılaştırması yayında',k:'Yenilik',x:'Her oyunun PC, PlayStation ve Xbox fiyatlarını artık detay sayfasında yan yana görebilirsiniz.',f:[]}
];
function slug(n){return n.toLowerCase().replace(/ç/g,'c').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ı/g,'i').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function tl(n){return n.toLocaleString('tr-TR')+' ₺'}
function minPrice(g){return Math.min.apply(null,Object.keys(g.pr).map(function(k){return g.pr[k]}).filter(Boolean))}
function plats(g){return Object.keys(g.pr).filter(function(k){return g.pr[k]}).map(function(k){return PL[k]}).join(' · ')}
function fmtDate(s){var p=s.split('-');return p[2]+'.'+p[1]+'.'+p[0]}
/* Görsel bulunamazsa sırayla başka yolları dener, en sonda şablonun örnek görselini gösterir */
function imgErr(e){var s=e.getAttribute('data-s'),i=+e.getAttribute('data-i'),f=+e.getAttribute('data-f');
var l=['img/oyunlar/'+s+'.png','img/'+s+'.jpg','img/'+s+'.png','img/games/'+(f%9+1)+'.jpg'];
if(i<l.length){e.setAttribute('data-i',i+1);e.src=l[i]}else{e.onerror=null}}
function imgTag(g,cls){var s=slug(g.n);return '<img '+(cls?'class="'+cls+'" ':'')+'src="img/oyunlar/'+s+'.jpg" data-s="'+s+'" data-i="0" data-f="'+g.id+'" alt="'+g.n+' oyun görseli" onerror="imgErr(this)">'}

/* Yönetim panelinde (admin.html) eklenen oyun ve duyurular tarayıcıda saklanır ve buraya eklenir */
try{JSON.parse(localStorage.getItem('po_games')||'[]').forEach(function(x){x.id=G.length+1;G.push(x)});
JSON.parse(localStorage.getItem('po_ann')||'[]').forEach(function(a){A.push(a)})}catch(e){}
