const assert = require('assert');
const approx=(a,b,e=1e-2)=>assert(Math.abs(a-b)<e, `${a} ~= ${b}`);

const fns = {
  kdv:(a,b)=>a+a*b/100,
  indirim:(a,b)=>a-a*b/100,
  faiz:(p,r,t)=>p*(1+r/100*t),
  bmi:(w,h)=>w/((h/100)**2),
  daireAlan:r=>Math.PI*r*r,
  hipotenus:(a,b)=>Math.hypot(a,b),
  kmMil:k=>k*0.621371,
  cF:c=>c*9/5+32,
  fC:f=>(f-32)*5/9,
  elektrik:(w,h)=>w*h/1000,
};

approx(fns.kdv(100,20),120);
approx(fns.indirim(100,20),80);
approx(fns.faiz(1000,10,2),1200);
approx(fns.bmi(80,180),24.69);
approx(fns.daireAlan(2),12.57);
approx(fns.hipotenus(3,4),5);
approx(fns.kmMil(10),6.21);
approx(fns.cF(0),32);
approx(fns.fC(212),100);
approx(fns.elektrik(1000,3),3);
console.log('Tüm testler geçti');
