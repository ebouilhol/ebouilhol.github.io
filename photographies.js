const landscapes = [
  {file:'soleil-sur-les-cretes', caption:'Soleil sur les crêtes', alt:'Le soleil bas découpe les crêtes en silhouettes dans une lumière dorée.'},
  {file:'mer-de-nuages', caption:'Mer de nuages', alt:'Des sommets boisés émergent d’une nappe de nuages bas, sous un ciel orange.'},
  {file:'eclairs-au-crepuscule', caption:'Éclairs au crépuscule', alt:'Des éclairs ramifiés éclairent les nuages violets au-dessus de silhouettes d’arbres.'},
  {file:'chemin-dans-la-brume', caption:'Chemin dans la brume', alt:'Un chemin bordé d’arbres nus se perd dans la brume, sous un soleil brillant.'},
  {file:'vallee-sous-les-nuages-roses', caption:'Vallée sous les nuages roses', alt:'Deux promontoires rocheux encadrent une vallée sous un ciel bleu et rose.'},
  {file:'cascade-en-automne', caption:'Cascade en automne', alt:'Une cascade à plusieurs étages descend entre des feuillus roux et des conifères.'},
  {file:'versants-roux', caption:'Versants roux', alt:'Des bois aux couleurs d’automne couvrent les versants en contrebas de sommets enveloppés de nuages.'},
  {file:'vallee-aux-forets-rousses', caption:'Vallée aux forêts rousses', alt:'Deux versants couverts d’arbres roux encadrent une vallée ouverte sur des sommets enneigés.'},
  {file:'route-dans-la-brume', caption:'Route dans la brume', alt:'Une route mouillée s’incurve vers la brume entre les arbres sombres et un talus moussu.'},
  {file:'neige-au-dessus-du-lac', caption:'Neige au-dessus du lac', alt:'Des sommets enneigés se détachent derrière un lac et des versants déjà à l’ombre.'},
  {file:'route-au-bord-du-lac', caption:'Route au bord du lac', alt:'Une route longe un lac et s’éloigne vers des pentes éclairées par une lumière orangée.'},
  {file:'lac-derriere-la-grille', caption:'Le lac derrière la grille', alt:'Une grille floue au premier plan cadre un lac et des montagnes sous un ciel nuageux.'},
  {file:'collines-en-lumiere-rasante', caption:'Collines en lumière rasante', alt:'Une lumière cuivrée éclaire des collines boisées et cultivées au-delà d’un champ à l’ombre.'},
  {file:'chemin-dans-les-champs', caption:'Chemin dans les champs', alt:'Un chemin de terre descend vers des collines cultivées sous un ciel bleu traversé de nuages fins.'},
  {file:'croix-et-collines', caption:'Croix et collines', alt:'Une croix en fer, floue au premier plan, devant un champ sec et des collines boisées.'},
  {file:'champ-au-crepuscule', caption:'Champ au crépuscule', alt:'Des bottes de foin dans un champ encadré par des arbres, sous un horizon rose.'},
  {file:'vache-et-veau', caption:'Une vache et un veau', alt:'Une vache rousse aux cornes courbes baisse la tête près d’un veau, dans un pré sec.'},
  {file:'panache-au-pied-du-sommet', caption:'Panache au pied du sommet', alt:'Un panache blanc monte derrière un champ, devant une montagne coiffée d’une antenne.'},
  {file:'montagne-sous-les-eclaircies', caption:'Montagne sous les éclaircies', alt:'Des nuages blancs surplombent une montagne boisée et les villages au pied de ses versants.'},
  {file:'sommets-sur-fond-orange', caption:'Sommets sur fond orange', alt:'La silhouette d’une chaîne de montagnes se découpe sur un ciel orange strié de nuages.'},
  {file:'bandes-de-nuages-rouges', caption:'Bandes de nuages rouges', alt:'Les nuages dessinent des bandes violettes, roses et orange au-dessus d’un horizon sombre.'},
  {file:'soleil-sous-les-nuages', caption:'Soleil sous les nuages', alt:'Une lumière jaune et orange traverse les couches de nuages près de l’horizon.'},
  {file:'arbre-sous-un-ciel-orange', caption:'Un arbre sous un ciel orange', alt:'Un arbre isolé se découpe sur un relief sombre, devant des collines bleues et un ciel orange.'},
  {file:'brume-entre-les-reliefs', caption:'Brume entre les reliefs', alt:'Des bandes de brume se glissent entre des collines, sous un ciel gris et doré.'},
  {file:'couleurs-a-cote-du-soleil', caption:'Couleurs à côté du soleil', alt:'Une tache aux couleurs de l’arc-en-ciel apparaît à droite du soleil voilé, sous des traînées blanches.'},
  {file:'silhouettes-sous-une-eclaircie', caption:'Silhouettes sous une éclaircie', alt:'Deux silhouettes se détachent sur une ligne d’horizon au-dessous d’une ouverture lumineuse dans les nuages.'},
  {file:'champ-et-nuages-bleus', caption:'Champ et nuages bleus', alt:'Un champ vert éclairé contraste avec les nuages bleu sombre et gris clair qui couvrent les collines.'},
  {file:'champ-sous-le-ciel-sombre', caption:'Champ sous le ciel sombre', alt:'Une bande d’herbe jaune et verte reste éclairée sous une épaisse masse de nuages sombres.'},
  {file:'pyrenees-lac', caption:'Pyrénées, octobre 2020 · Le lac sous les nuages.', alt:'Un lac de montagne entre deux versants, sous un ciel bleu-gris chargé de nuages.'},
  {file:'pyrenees-sommets', caption:'Pyrénées, octobre 2020 · Les sommets dans une éclaircie.', alt:'Des sommets enneigés éclairés entre deux versants sombres couverts de sapins.'},
  {file:'cretes-enneigees-sous-un-ciel-dore', caption:'Crêtes enneigées sous un ciel doré', alt:'Des crêtes enneigées traversent l’image entre deux versants boisés en contre-jour, sous des nuages dorés.'},
  {file:'pyrenees-brume', caption:'Pyrénées, octobre 2020 · La brume descend sur la forêt.', alt:'Une forêt rousse au pied d’un versant rocheux, partiellement caché par la brume.'},
  {file:'paysage', caption:'Reliefs, lumière du soir.', alt:'Un paysage de collines et de prairies, sous une lumière de fin de journée.'},
  {file:'nuages-dores', caption:'Les couleurs d’un ciel.', alt:'Des nuages éclairés de lumière dorée devant un ciel bleu.'},
  {file:'rayons-collines', caption:'Lumière sur les collines.', alt:'Des rayons de soleil traversent les nuages au-dessus de collines sombres.'}
];
const heritage = [
  {file:'pont-aux-trois-arches', caption:'Pont aux trois arches', alt:'Les trois arches d’un pont en pierre rouge et les maisons alentour se reflètent dans la rivière.'},
  {file:'sur-le-pont-pave', caption:'Sur le pont pavé', alt:'Le tablier pavé d’un pont de pierre monte vers le clocher d’une église, entre des arbres.'},
  {file:'fontaine-face-aux-montagnes', caption:'Fontaine face aux montagnes', alt:'Un filet d’eau remplit des bassins de pierre au pied d’un mur, face à une vallée d’automne et à des sommets enneigés.'},
  {file:'clocher-au-bord-de-la-falaise', caption:'Clocher au bord de la falaise', alt:'Un clocher pointu et plusieurs bâtiments aux toits d’ardoise dominent une falaise claire.'},
  {file:'eglise-sur-les-rochers', caption:'Église sur les rochers', alt:'Une église en pierre et des maisons aux toits bruns occupent le rebord d’un escarpement boisé.'},
  {file:'chateau-sur-la-colline', caption:'Château sur la colline', alt:'Une forteresse en pierre domine une colline verte, avec des bois aux couleurs d’automne en arrière-plan.'},
  {file:'ruines-au-dessus-de-la-vallee', caption:'Ruines au-dessus de la vallée', alt:'Les vestiges de deux tours se dressent sur un éperon rocheux au-dessus d’une vallée boisée.'},
  {file:'lanterne-a-contre-jour', caption:'Lanterne à contre-jour', alt:'La lumière passe à travers une lanterne suspendue à un lampadaire en volute.'}
];
const music = [
  {file:'guitare-sur-les-galets', caption:'Guitare sur les galets', alt:'Emmanuel joue de la guitare, allongé sur une plage de galets devant les vagues.'},
  {file:'silhouette-ambree', caption:'Silhouette ambrée', alt:'Un musicien penché sur son instrument se détache devant deux projecteurs dans la brume orange.'},
  {file:'danse-a-leventail', caption:'Danse à l’éventail', alt:'Une danseuse tient un éventail jaune, la jupe en mouvement sous des éclairages verts et bleus.'},
  {file:'basse-sous-les-projecteurs', caption:'Basse sous les projecteurs', alt:'Un bassiste en chemise blanche joue sur une scène éclairée de rouge et d’orange.'},
  {file:'cordes-de-basse', caption:'Cordes de basse', alt:'Gros plan sur une main qui pince les cordes d’une basse électrique.'},
  {file:'voix-a-contre-jour', caption:'Voix à contre-jour', alt:'Une chanteuse de profil tient un micro et lève le bras devant des lumières bleues floues.'}
];
const dialog = document.querySelector('#photo-dialog');
const viewerImage = document.querySelector('#viewer-image');
const viewerCaption = document.querySelector('#viewer-caption');
const closeButton = document.querySelector('#close-viewer');

let album = [];
let index = 0;
let trigger = null;
let swipeStart = null;

function largePhoto(photo) {
  return `assets/${photo.file}.webp`;
}

function showPhoto(position) {
  index = (position + album.length) % album.length;
  const photo = album[index];
  viewerImage.src = largePhoto(photo);
  viewerImage.alt = photo.alt;
  viewerCaption.textContent = `${photo.caption} · ${index + 1} / ${album.length}`;
}

function renderPhotos(id, photos, start = 0, end = photos.length) {
  const tiles = photos.slice(start, end).map((photo, position) => {
    const link = document.createElement('a');
    link.className = 'gallery-tile';
    link.href = largePhoto(photo);
    link.setAttribute('aria-label', photo.caption);

    const image = document.createElement('img');
    const feature = position === 0 && (photos === music || (photos === landscapes && start === 0));
    image.src = feature ? link.getAttribute('href') : `assets/photo-thumbs/${photo.file}.webp`;
    image.alt = photo.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    link.append(image);
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
      event.preventDefault();
      trigger = link;
      album = photos;
      showPhoto(start + position);
      dialog.showModal();
    });
    return link;
  });
  document.getElementById(id).replaceChildren(...tiles);
}

const landscapePreview = 6;
renderPhotos('gallery-landscapes', landscapes, 0, landscapePreview);
renderPhotos('gallery-landscapes-more', landscapes, landscapePreview);
renderPhotos('gallery-heritage', heritage);
renderPhotos('gallery-music', music);
for (const id of ['gallery-more', 'gallery-heritage-album', 'gallery-music-album']) {
  document.getElementById(id).hidden = false;
}

closeButton.addEventListener('click', () => dialog.close());
document.querySelector('#viewer-prev').addEventListener('click', () => showPhoto(index - 1));
document.querySelector('#viewer-next').addEventListener('click', () => showPhoto(index + 1));
dialog.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
});
dialog.addEventListener('close', () => {
  swipeStart = null;
  trigger?.focus({preventScroll: true});
});
viewerImage.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0].clientX : null;
}, {passive: true});
viewerImage.addEventListener('touchend', event => {
  if (swipeStart === null) return;
  const distance = event.changedTouches[0].clientX - swipeStart;
  swipeStart = null;
  if (Math.abs(distance) > 65) showPhoto(index + (distance < 0 ? 1 : -1));
}, {passive: true});
viewerImage.addEventListener('touchcancel', () => { swipeStart = null; });

const instagramPosts = document.querySelector('#instagram-posts');
let instagramRequested = false;

function showInstagramPosts() {
  if (!instagramPosts.open || instagramRequested) return;
  instagramRequested = true;
  const embedScript = document.createElement('script');
  embedScript.src = 'https://www.instagram.com/embed.js';
  embedScript.async = true;
  embedScript.addEventListener('load', () => window.instgrm?.Embeds?.process(), {once: true});
  embedScript.addEventListener('error', () => {
    embedScript.remove();
    instagramRequested = false;
  }, {once: true});
  document.head.append(embedScript);
}

instagramPosts.addEventListener('toggle', showInstagramPosts);
showInstagramPosts();
