const calculators = [
  {id:'kdv',title:'KDV Hesaplama',fields:[['Tutar','number'],['KDV Oranı (%)','number']],calc:([a,b])=>a+a*b/100},
  {id:'indirim',title:'İndirim Hesaplama',fields:[['Fiyat','number'],['İndirim (%)','number']],calc:([a,b])=>a-a*b/100},
  {id:'faiz',title:'Basit Faiz',fields:[['Anapara','number'],['Oran (%)','number'],['Yıl','number']],calc:([p,r,t])=>p*(1+r/100*t)},
  {id:'bmi',title:'BMI',fields:[['Kilo (kg)','number'],['Boy (cm)','number']],calc:([w,h])=>w/((h/100)**2)},
  {id:'yas',title:'Yaş Hesabı',fields:[['Doğum yılı','number']],calc:([y])=>new Date().getFullYear()-y,suffix:' yaş'},
  {id:'ortalama',title:'Ortalama',fields:[['Sayılar (virgülle)','text']],calc:([s])=>{const a=s.split(',').map(Number).filter(x=>!isNaN(x));return a.reduce((m,n)=>m+n,0)/a.length}},
  {id:'alan_kare',title:'Kare Alanı',fields:[['Kenar','number']],calc:([a])=>a*a},
  {id:'alan_daire',title:'Daire Alanı',fields:[['Yarıçap','number']],calc:([r])=>Math.PI*r*r},
  {id:'cevre_daire',title:'Daire Çevresi',fields:[['Yarıçap','number']],calc:([r])=>2*Math.PI*r},
  {id:'hipotenus',title:'Hipotenüs',fields:[['a','number'],['b','number']],calc:([a,b])=>Math.hypot(a,b)},
  {id:'km_mil',title:'Km -> Mil',fields:[['Kilometre','number']],calc:([k])=>k*0.621371},
  {id:'mil_km',title:'Mil -> Km',fields:[['Mil','number']],calc:([m])=>m/0.621371},
  {id:'c_f',title:'Celsius -> Fahrenheit',fields:[['Celsius','number']],calc:([c])=>c*9/5+32},
  {id:'f_c',title:'Fahrenheit -> Celsius',fields:[['Fahrenheit','number']],calc:([f])=>(f-32)*5/9},
  {id:'vergi',title:'Gelir Vergisi (sabit)',fields:[['Gelir','number'],['Oran (%)','number']],calc:([g,o])=>g*o/100},
  {id:'birikim',title:'Aylık Birikim',fields:[['Aylık ödeme','number'],['Ay','number']],calc:([a,n])=>a*n},
  {id:'hiz',title:'Hız Hesabı',fields:[['Mesafe (km)','number'],['Süre (saat)','number']],calc:([d,t])=>d/t},
  {id:'zaman',title:'Zaman Hesabı',fields:[['Mesafe (km)','number'],['Hız (km/s)','number']],calc:([d,v])=>d/v},
  {id:'elektrik',title:'Elektrik Tüketimi',fields:[['Güç (W)','number'],['Saat','number']],calc:([w,h])=>w*h/1000,suffix:' kWh'},
  {id:'yuzde',title:'Yüzde Hesabı',fields:[['Sayı','number'],['Yüzde','number']],calc:([a,p])=>a*p/100},
  {id:'yuzde_artis',title:'Yüzde Artış',fields:[['Eski değer','number'],['Yeni değer','number']],calc:([o,n])=>((n-o)/o)*100,suffix:' %'},
];

const cards = document.getElementById('cards');
calculators.forEach(c=>{
  const card=document.createElement('article');card.className='card';
  card.innerHTML=`<h3>${c.title}</h3>${c.fields.map((f,i)=>`<div class="field"><label>${f[0]}</label><input data-i="${i}" type="${f[1]}"/></div>`).join('')}<button>Hesapla</button><div class="result"></div><div class="muted">Araç kimliği: ${c.id}</div>`;
  card.querySelector('button').addEventListener('click',()=>{
    try{
      const values=[...card.querySelectorAll('input')].map(i=>i.type==='number'?Number(i.value):i.value);
      const result=c.calc(values);
      if(!isFinite(result)) throw new Error('Geçersiz giriş');
      card.querySelector('.result').textContent=`Sonuç: ${result.toFixed(2)}${c.suffix||''}`;
    }catch{card.querySelector('.result').textContent='Hata: girişleri kontrol edin.';}
  });
  cards.appendChild(card);
});
