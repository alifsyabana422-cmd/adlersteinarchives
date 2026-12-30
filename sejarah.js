// Menambah tombol "Baca sejarah lengkap" di setiap kotak Sejarah & Lore
(()=>{const main=document.querySelector('main');
const slug=t=>t.trim().toLowerCase().replace(/\s+/g,'-');
const ada=['republik-adlerstein','benua-leisia','der-kontinentalkrieg','delapan-provinsi-adlerstein','relik','kota-silberhafen','utara','barat','selatan','timur','sihir','kuno','religius','budaya'];
// Halaman detail dibuka di atas web utama, jadi lagu tetap berputar
function buka(url){const f=document.createElement('iframe');f.src=url;f.title='Sejarah detail';
f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:100';
const tutup=()=>{f.remove();document.body.style.overflow='';removeEventListener('hashchange',tutup)};
f.onload=()=>{const k=f.contentDocument.querySelector('a[href^="index.html"]');if(k)k.onclick=e=>{e.preventDefault();tutup()}};
addEventListener('hashchange',tutup);document.body.style.overflow='hidden';document.body.append(f)}
function pasang(){if(location.hash!='#arsip')return;
// Kotak tambahan: Republik Adlerstein, diletakkan sebelum Delapan provinsi
const semua=[...main.querySelectorAll('details')],cari=t=>semua.find(d=>slug(d.querySelector('summary').textContent)==t);
const prov=cari('delapan-provinsi-adlerstein');
if(prov&&!cari('republik-adlerstein')){const k=document.createElement('details');
k.innerHTML='<summary>Republik Adlerstein</summary><p>Republik parlementer bermahkota di utara Falenische: delapan provinsi mungil dengan batas laut yang bertemu lima negara.</p>';
prov.before(k)}
main.querySelectorAll('details').forEach(d=>{const id=slug(d.querySelector('summary').textContent);
if(!ada.includes(id)||d.querySelector('.lanjut'))return;
const a=document.createElement('a');a.className='lanjut';a.textContent='Baca sejarah lengkap →';
a.style.cssText='display:inline-block;border:1px solid var(--line);padding:6px 14px;margin:0 0 12px;text-decoration:none';
a.href='sejarah.html#'+id;a.onclick=e=>{e.preventDefault();buka('sejarah.html'+(document.documentElement.dataset.mode=='malam'?'?mode=malam':'')+'#'+id)};
d.append(a)})}
new MutationObserver(pasang).observe(main,{childList:true});pasang()})();
