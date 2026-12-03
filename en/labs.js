const bookLabels = {"BD": "Comics", "Classiques": "Classics", "Cuisine & pratique": "Cooking and practical guides", "Essais & société": "Essays and society", "Fantasy": "Fantasy", "Histoire & spiritualités": "History and spirituality", "Jeunesse": "Children’s and YA", "Littérature & récits": "Literature and narrative", "Philosophie": "Philosophy", "Science-fiction": "Science fiction", "Sciences": "Science", "Auteur / corpus": "Author / body of work", "Collection / format": "Collection / format", "Corpus": "Body of work", "Corpus / thème": "Body of work / theme", "Série / corpus": "Series / body of work", "Série / cycle": "Series / cycle", "Thème": "Theme", "Thème / corpus": "Theme / body of work", "Titre": "Title", "Titre / cycle": "Title / cycle", "Titre / série": "Title / series", "Éditeur / corpus": "Publisher / body of work", "Beaucoup": "Many read", "Lu": "Read", "Lu / fréquenté": "Read / familiar", "Quelques albums": "A few albums", "Quelques-uns": "A few read", "Tout / presque tout": "All or almost all read", "Un ou deux": "One or two read"};
import {filterBooks, lambertLight, readLabParameters} from '../lab-models.mjs?v=6';

const $ = selector => document.querySelector(selector);
const num = id => Number(document.getElementById(id).value);
const fmt = new Intl.NumberFormat('en-GB').format;

function surface(id,draw){const canvas=$('#'+id),ctx=canvas.getContext('2d');let box={w:1,h:1};const redraw=()=>draw(ctx,box.w,box.h);new ResizeObserver(()=>{const r=canvas.parentElement.getBoundingClientRect();if (!r.width || !r.height) return;box={w:r.width,h:r.height};const dpr=Math.min(devicePixelRatio||1,2);canvas.width=box.w*dpr;canvas.height=box.h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);redraw();}).observe(canvas.parentElement);return {canvas,redraw};}
const restored=readLabParameters(location.search);
for(const [id,value] of Object.entries(restored)){const control=$('#'+id);if(control)control.value=value;}

// CPU-projected height field. Rotation, normals and Lambert lighting all respond to the controls.
function elevation(x,z){const r=Math.hypot(x+.13,z+.05);return .67*Math.exp(-r*r*5)-.24*Math.exp(-r*r*55)+.12*Math.exp(-((x-.72)**2+(z-.35)**2)*8)+.028*Math.sin(x*13+z*8)*Math.cos(z*11)*Math.exp(-(x*x+z*z)*.5);}
function terrainDraw(ctx,w,h){const angle=num('terrain-angle')*Math.PI/180,light=num('terrain-light'),altitude=num('terrain-altitude'),cs=Math.cos(angle),sn=Math.sin(angle);ctx.fillStyle='#dce1d2';ctx.fillRect(0,0,w,h);const scale=Math.min(w/2.9,h/2.3);function project(x,y,z){const a=x*cs-z*sn,b=x*sn+z*cs;return {x:w/2+a*scale,y:h*.58+b*scale*.45-y*scale*1.2,depth:b};}const polys=[],n=43,step=2/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-1+i*step,z=-1+j*step,pts=[[x,z],[x+step,z],[x+step,z+step],[x,z+step]].map(([a,b])=>project(a,elevation(a,b),b));const ht=elevation(x+step/2,z+step/2),dx=(elevation(x+.01,z)-elevation(x-.01,z))/.02,dz=(elevation(x,z+.01)-elevation(x,z-.01))/.02,lit=lambertLight(dx,dz,light,altitude);polys.push({pts,depth:pts.reduce((a,p)=>a+p.depth,0)/4,color:`hsl(${83+ht*20} ${20+lit*15}% ${23+lit*33+ht*8}%)`});}polys.sort((a,b)=>a.depth-b.depth);ctx.save();ctx.shadowColor='#47684433';ctx.shadowBlur=20;ctx.fillStyle='#bbc5b0';const base=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>project(x,-.05,z));ctx.beginPath();base.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fill();ctx.restore();for(const p of polys){ctx.beginPath();p.pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fillStyle=p.color;ctx.fill();ctx.strokeStyle=p.color;ctx.lineWidth=.45;ctx.stroke();}ctx.strokeStyle='#edf2cc33';ctx.lineWidth=.5;for(let i=0;i<=n;i+=4){ctx.beginPath();for(let j=0;j<=n;j++){const x=-1+i*step,z=-1+j*step,p=project(x,elevation(x,z)+.002,z);j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();}ctx.fillStyle='#48694f';ctx.font='9px monospace';ctx.fillText('Z',w-29,28);ctx.beginPath();ctx.moveTo(w-25,38);ctx.lineTo(w-25,62);ctx.strokeStyle='#48694f';ctx.stroke();$('#terrain-angle-value').textContent=num('terrain-angle')+'°';$('#terrain-light-value').textContent=num('terrain-light')+'°';$('#terrain-altitude-value').textContent=altitude+'°';}
const terrain=surface('terrain-canvas',terrainDraw);['terrain-angle','terrain-light','terrain-altitude'].forEach(id=>$('#'+id).addEventListener('input',terrain.redraw));

const search = $('#book-search');
const genre = $('#book-genre');
const results = $('#book-grid');
const count = $('#book-count');
const more = $('#book-more');
const pageSize = 6;
let books = [];
let limit = pageSize;

function renderBook(book) {
  const card = document.createElement('article');
  card.className = 'book-card';
  for (const [tag, value] of [
    ['small', book.genre], ['h3', book.title], ['p', book.author], ['span', `${book.kind} · ${book.status}`]
  ]) {
    const element = document.createElement(tag);
    if (tag === 'span') element.className = 'book-reading-status';
    element.textContent = value;
    card.append(element);
  }
  return card;
}

function renderBooks() {
  const filtered = filterBooks(books, search.value, genre.value);
  const visible = filtered.slice(0, limit);
  results.replaceChildren(...visible.map(renderBook));
  count.textContent = filtered.length
    ? `${fmt(filtered.length)} reading entr${filtered.length === 1 ? 'y' : 'ies'} · ${fmt(visible.length)} shown`
    : "No matching entries.";
  more.hidden = visible.length === filtered.length;
}

for (const [control, event] of [[search, 'input'], [genre, 'change']]) {
  control.addEventListener(event, () => {
    limit = pageSize;
    renderBooks();
  });
}
more.addEventListener('click', () => {
  const next = limit;
  limit += pageSize;
  renderBooks();
  const firstAdded = results.children[next];
  if (firstAdded) {
    firstAdded.tabIndex = -1;
    firstAdded.focus();
  }
});

fetch('../books.json?v=8').then(response => {
  if (!response.ok) throw new Error('reading inventory unavailable');
  return response.json();
}).then(data => {
  books = data.map(book => ({...book, genre: bookLabels[book.genre] ?? book.genre, kind: bookLabels[book.kind] ?? book.kind, status: bookLabels[book.status] ?? book.status}));
  $('#books-total').textContent = fmt(books.length);
  const individual = books.filter(book => book.kind === 'Title').length;
  $('#books-detail-count').textContent = `${fmt(individual)} individual titles · ${fmt(books.length - individual)} other entries`;
  const genres = [...new Set(books.map(book => book.genre))].sort((a,b) => a.localeCompare(b, 'fr'));
  for (const value of genres) genre.add(new Option(value));
  renderBooks();
}).catch(() => {
  count.textContent = "The reading list is temporarily unavailable.";
  search.disabled = true;
  genre.disabled = true;
});
