// Pedagogical mass balance. Not a Brix, pH, rheology or preservation predictor.
export const bounded=(v,min=0,max=100000)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):min;
export function blend(a,b,share=100){
 const x=b?bounded(share,0,100)/100:1;
 return {water:a.water*x+(b?.water||0)*(1-x),sugar:a.sugar*x+(b?.sugar||0)*(1-x)};
}
// Sensitivity experiment: alter the water fraction while preserving the ratio
// of sugar to other dry matter. This is not a model of ripening or weather.
export function waterScenario(composition,delta=0){
 const oldWater=bounded(composition.water,0,99.9),sugar=bounded(composition.sugar,0,100-oldWater);
 const water=bounded(oldWater+bounded(delta,-3,3),0,99.9);
 return {water,sugar:sugar*(100-water)/(100-oldWater)};
}
export function balance({fruit=0,addedSugar=0,addedWater=0,evaporation=0,composition}){
 fruit=bounded(fruit);addedSugar=bounded(addedSugar);addedWater=bounded(addedWater);
 const w=bounded(composition.water,0,100)/100,s=bounded(composition.sugar,0,100-composition.water)/100;
 const water=fruit*w+addedWater,sugar=fruit*s+addedSugar,other=fruit*Math.max(0,1-w-s);
 const initial=fruit+addedSugar+addedWater,evaporated=water*bounded(evaporation,0,100)/100;
 const remainingWater=water-evaporated,final=sugar+other+remainingWater;
 return {initial,water,sugar,other,evaporated,remainingWater,final,sugarPct:final?sugar/final*100:0};
}
export function targetEvaporation(base,percent){
 const p=bounded(percent,0,100)/100;
 if(!base.initial||!p||!base.sugar)return {ok:false,reason:"A mass and a quantity of positive sugars are needed."};
 const loss=base.initial-base.sugar/p;
 if(loss < -1e-8)return {ok:false,reason:"The initial concentration already exceeds this target. Evaporating cannot reduce it."};
 if(loss>base.water+1e-8)return {ok:false,reason:"This target would require more water than the mixture contains."};
 return {ok:true,evaporation:base.water?Math.max(0,loss/base.water*100):0,loss:Math.max(0,loss)};
}
export function measured(value,min,max){
 if(value===null||value===undefined||String(value).trim()==='')return null;
 const n=Number(value);return Number.isFinite(n)&&n>=min&&n<=max?n:null;
}
export function gelAdvice(type,ph,brix){
 const p=measured(ph,0,14),b=measured(brix,0,100);
 if(type==='agar')return {title:"Agar: The socket comes cooling.",text:"Disperse then dissolve according to the product leaflet. The network forms at cooling; the texture can be clear, sometimes brittle. Extending the heating in acid medium can degrade the chains. A pH or a °Brix does not allow to calculate here the dose, the cooking time or the holding. Gelification does not validate the storage."};
 if(type==='mix')return {title:"Jelly sugar: come back to the package.",text:"The product combines sugar, pectin and sometimes acidifying. The class of pectin and the proportions do not guess. Follow its instructions and the corresponding recipe; the above balance assumes pure sucrose and therefore does not describe exactly this commercial mixture."};
 if(type==='natural')return {title:"The fruit also decides.",text:"Quantity, length, and structure of native pectins vary with variety, maturity, and cooking. L的atlas gives a qualitative benchmark; it does not predict a catch. A cool test allows to observe the result."};
 if(type==='lm'||type==='lma')return {title:type==='lma'?"Amide LM: calcium and formulation.":"LM: calcium bridges.",text:"These pectins can form a gel with less sugar. Calcium availability and distribution count: adding more does not always strengthen the network. "+(type==='lma'?"Amidation alters the response to calcium and acidity.":"Very strong acidity may weaken some unamended LMs.")+"Follow the manufacturer's dosage and method; this model does not calculate the calcium dose."};
 if(p===null||b===null)return {title:"HM: two measures may be missing.",text:"A highly methylated pectin usually forms its gel in acidic medium and rich in solutes. Informing the measured pH and °Brix allows an indicative reading; the percentage of sugars calculated does not replace them."};
 const acid=p>=2.5&&p<=3.5,solutes=b>=55&&b<=75;
 return {title:acid&&solutes?"Compatible indicative conditions.":"A point to be considered in the formulation.",text:(acid?"pH is in the conventional domain often described for HMs (2.5–3.5). ":"pH is outside the conventional domain often described for HMs (2.5–3.5). ")+(solutes?"The measured °Brix evokes a medium rich in solutes. ":"The measured °Brix is out of the usual 55–75 mark. ")+"The °Brix is here a benchmark of soluble solids, not an exact measurement of the cosolutes of the study. Grade, dose of pectin and process remain decisive: no guarantee of intake."};
}
