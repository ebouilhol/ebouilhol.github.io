const finite = v => Number.isFinite(Number(v)) ? Math.max(0, Number(v)) : 0;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export function jamBalance(fruit, added, natural, evaporation) {
  fruit = Math.min(1e9, finite(fruit)); added = Math.min(1e9, finite(added));
  const sugar = fruit * clamp(finite(natural),0,100) / 100 + added;
  const initialMass = fruit + added;
  const finalMass = Math.max(sugar, initialMass * (1 - clamp(finite(evaporation),0,100)/100));
  return {sugar, initialMass, finalMass, percent: finalMass ? clamp(sugar/finalMass*100,0,100) : 0, evaporated: initialMass-finalMass};
}
const normalized = s => String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').trim();
export function filterBooks(books, query='', genre='all') {
  const q=normalized(query);
  return books.filter(b => (genre==='all' || b.genre===genre) && normalized(`${b.title} ${b.author}`).includes(q));
}

// The reference is geometric; it is never inferred from the image being scored.
export function segmentationMetrics(truth, mask) {
  if (truth.length !== mask.length) throw new RangeError('Masks must have the same size');
  let tp=0,fp=0,fn=0,tn=0;
  for(let i=0;i<truth.length;i++) {
    if(truth[i]) { if(mask[i]) tp++; else fn++; }
    else { if(mask[i]) fp++; else tn++; }
  }
  return {tp,fp,fn,tn,selected:tp+fp,reference:tp+fn,
    precision:tp+fp ? tp/(tp+fp) : null,recall:tp+fn ? tp/(tp+fn) : null};
}

export function createCellField({seed=2026}={}) {
  const width=240,height=300,size=width*height;
  const truth=new Uint8Array(size),signal=new Float32Array(size),noise=new Float32Array(size);
  let state=seed>>>0;
  const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state+.5)/4294967296;};
  for(let i=0;i<size;i++) {
    signal[i]=24+8*(i%width)/width;
    noise[i]=Math.sqrt(-2*Math.log(random()))*Math.cos(2*Math.PI*random());
  }
  for(let i=0;i<48;i++) {
    const cx=(i%6+.5)*width/6,cy=(Math.floor(i/6)+.5)*height/8;
    const radius=10+(i*7%4),aspect=.65+(i%4)*.1,angle=i*2.4,cs=Math.cos(angle),sn=Math.sin(angle);
    const extent=Math.ceil(radius*1.8),amplitude=150+(i*29%75);
    for(let y=Math.max(0,Math.floor(cy-extent));y<Math.min(height,cy+extent);y++) {
      for(let x=Math.max(0,Math.floor(cx-extent));x<Math.min(width,cx+extent);x++) {
        const dx=x+.5-cx,dy=y+.5-cy,rx=(dx*cs+dy*sn)/radius,ry=(-dx*sn+dy*cs)/(radius*aspect);
        const r2=rx*rx+ry*ry,index=y*width+x;
        if(r2<=1) truth[index]=1;
        if(r2<=3.24) signal[index]+=amplitude*Math.exp(-.75*r2);
      }
    }
  }
  return {width,height,seed:seed>>>0,truth,signal,noise,objects:48};
}

export function segmentCellField(field,{threshold=110,noise=12}={}) {
  const level=clamp(Number.isFinite(+threshold)?+threshold:110,0,255);
  const sigma=clamp(Number.isFinite(+noise)?+noise:12,0,100);
  const intensities=Uint8Array.from(field.signal,(v,i)=>Math.round(clamp(v+sigma*field.noise[i],0,255)));
  const mask=Uint8Array.from(intensities,v=>Number(v>=level));
  return {intensities,mask,...segmentationMetrics(field.truth,mask)};
}

// x/z gradients, azimuth in the model's horizontal plane, altitude above it.
export function lambertLight(dx,dz,azimuth,altitude) {
  const az=azimuth*Math.PI/180,alt=altitude*Math.PI/180;
  const dot=(-dx*Math.cos(az)*Math.cos(alt)+Math.sin(alt)-dz*Math.sin(az)*Math.cos(alt))/Math.hypot(dx,1,dz);
  return .2+.8*Math.max(0,Math.min(1,dot));
}

export function readLabParameters(search='') {
  const query=new URLSearchParams(search),spec={
    'cell-threshold':[110,0,255],'cell-noise':[12,0,70],'cell-seed':[2026,1,4294967295],
    'terrain-angle':[35,0,360],'terrain-light':[220,0,360],'terrain-altitude':[40,0,90]
  };
  return Object.fromEntries(Object.entries(spec).map(([key,[fallback,min,max]])=>{
    const raw=query.get(key),value=raw===null||raw.trim()===''?fallback:Number(raw);
    return [key,Math.round(clamp(Number.isFinite(value)?value:fallback,min,max))];
  }));
}
