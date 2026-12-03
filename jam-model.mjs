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
 if(!base.initial||!p||!base.sugar)return {ok:false,reason:'Une masse et une quantité de sucres positives sont nécessaires.'};
 const loss=base.initial-base.sugar/p;
 if(loss < -1e-8)return {ok:false,reason:'La concentration initiale dépasse déjà cette cible. Évaporer ne peut pas la réduire.'};
 if(loss>base.water+1e-8)return {ok:false,reason:'Cette cible exigerait plus d’eau que le mélange n’en contient.'};
 return {ok:true,evaporation:base.water?Math.max(0,loss/base.water*100):0,loss:Math.max(0,loss)};
}
export function measured(value,min,max){
 if(value===null||value===undefined||String(value).trim()==='')return null;
 const n=Number(value);return Number.isFinite(n)&&n>=min&&n<=max?n:null;
}
export function gelAdvice(type,ph,brix){
 const p=measured(ph,0,14),b=measured(brix,0,100);
 if(type==='agar')return {title:'Agar : la prise vient en refroidissant.',text:'Disperser puis dissoudre selon la notice du produit. Le réseau se forme au refroidissement ; la texture peut être nette, parfois cassante. Prolonger le chauffage en milieu acide peut dégrader les chaînes. Un pH ou un °Brix ne permet pas de calculer ici la dose, le temps de cuisson ni la tenue. La gélification ne valide pas la conservation.'};
 if(type==='mix')return {title:'Sucre gélifiant : revenir au paquet.',text:'Le produit associe sucre, pectine et parfois acidifiant. La classe de pectine et les proportions ne se devinent pas. Suivre ses instructions et la recette correspondante ; le bilan ci-dessus suppose du saccharose pur et ne décrit donc pas exactement ce mélange commercial.'};
 if(type==='natural')return {title:'Le fruit décide aussi.',text:'Quantité, longueur et structure des pectines natives varient avec la variété, la maturité et la cuisson. L’atlas donne un repère qualitatif ; il ne prédit pas une prise. Un essai refroidi permet d’observer le résultat.'};
 if(type==='lm'||type==='lma')return {title:type==='lma'?'LM amidée : calcium et formulation.':'LM : des ponts de calcium.',text:'Ces pectines peuvent former un gel avec moins de sucre. La disponibilité du calcium et sa répartition comptent : en ajouter davantage ne renforce pas toujours le réseau. '+(type==='lma'?'L’amidation modifie la réponse au calcium et à l’acidité.':'Une acidité très forte peut affaiblir certaines LM non amidées.')+' Suivre le dosage et la méthode du fabricant ; ce modèle ne calcule pas la dose de calcium.'};
 if(p===null||b===null)return {title:'HM : deux mesures manquent peut-être.',text:'Une pectine fortement méthylée forme généralement son gel en milieu acide et riche en solutés. Renseigner le pH et le °Brix mesurés permet une lecture indicative ; le pourcentage de sucres calculé ne les remplace pas.'};
 const acid=p>=2.5&&p<=3.5,solutes=b>=55&&b<=75;
 return {title:acid&&solutes?'Des conditions indicatives compatibles.':'Un point à examiner dans la formulation.',text:(acid?'Le pH est dans le domaine conventionnel souvent décrit pour les HM (2,5–3,5). ':'Le pH est hors du domaine conventionnel souvent décrit pour les HM (2,5–3,5). ')+(solutes?'Le °Brix mesuré évoque un milieu riche en solutés. ':'Le °Brix mesuré est hors du repère usuel 55–75. ')+'Le °Brix est ici un repère de solides solubles, pas une mesure exacte des cosolutés de l’étude. Grade, dose de pectine et procédé restent déterminants : aucune garantie de prise.'};
}
