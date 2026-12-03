const landscapes = [
  {file:'soleil-sur-les-cretes', caption:"Sun on the ridges", alt:"The low sun cuts the ridges into silhouettes in golden light."},
  {file:'mer-de-nuages', caption:"Sea of clouds", alt:"Woody peaks emerge from a low cloud table beneath an orange sky."},
  {file:'eclairs-au-crepuscule', caption:"Flashes at dusk", alt:"Branched lightnings illuminate purple clouds above tree silhouettes."},
  {file:'chemin-dans-la-brume', caption:"Way in the mist", alt:"A path lined with bare trees is lost in the mist, under a bright sun."},
  {file:'vallee-sous-les-nuages-roses', caption:"Valley under the pink clouds", alt:"Two rocky promontories frame a valley under a blue and pink sky."},
  {file:'cascade-en-automne', caption:"Cascade in autumn", alt:"A multi-storey cascade descends between red hardwoods and conifers."},
  {file:'versants-roux', caption:"Red pourers", alt:"Autumn-coloured woods cover the slopes below the tops of clouds."},
  {file:'vallee-aux-forets-rousses', caption:"Valley with red forests", alt:"Two sides covered with red trees frame an open valley on snowy peaks."},
  {file:'route-dans-la-brume', caption:"Road in the mist", alt:"A wet road simmers towards the mist between the dark trees and a mossed slope."},
  {file:'neige-au-dessus-du-lac', caption:"Snow above the lake", alt:"Snowy peaks stand out behind a lake and slopes that are already shaded."},
  {file:'route-au-bord-du-lac', caption:"Road by the lake", alt:"A road runs along a lake and moves away to slopes lit by orange light."},
  {file:'lac-derriere-la-grille', caption:"The lake behind the gate", alt:"A blurred grid in the foreground frames a lake and mountains under a cloudy sky."},
  {file:'collines-en-lumiere-rasante', caption:"Shaving light hills", alt:"A coppery light illuminates wooded and cultivated hills beyond a shaded field."},
  {file:'chemin-dans-les-champs', caption:"Path in the fields", alt:"A dirt road descends to cultivated hills under a blue sky through thin clouds."},
  {file:'croix-et-collines', caption:"Cross and hills", alt:"An iron cross, blurred in the foreground, in front of a dry field and wooded hills."},
  {file:'champ-au-crepuscule', caption:"Field at dusk", alt:"Hay boots in a field framed by trees, under a pink horizon."},
  {file:'vache-et-veau', caption:"A cow and a calf", alt:"A red cow with curved horns drops her head near a calf, in a dry meadow."},
  {file:'panache-au-pied-du-sommet', caption:"Panache at the foot of the summit", alt:"A white plume rises behind a field, in front of a mountain with an antenna."},
  {file:'montagne-sous-les-eclaircies', caption:"Mountain under the thinning", alt:"White clouds overhang a wooded mountain and villages at the foot of its slopes."},
  {file:'sommets-sur-fond-orange', caption:"Summits on orange background", alt:"The silhouette of a mountain chain is cut off on a cloudy orange sky."},
  {file:'bandes-de-nuages-rouges', caption:"Red cloud strips", alt:"The clouds draw purple, pink and orange stripes over a dark horizon."},
  {file:'soleil-sous-les-nuages', caption:"Sun under the clouds", alt:"Yellow and orange light crosses the layers of clouds near the horizon."},
  {file:'arbre-sous-un-ciel-orange', caption:"A tree under an orange sky", alt:"An isolated tree is cut on a dark relief, in front of blue hills and orange sky."},
  {file:'brume-entre-les-reliefs', caption:"Brume between reliefs", alt:"Strips of mist slip between hills, under a grey and golden sky."},
  {file:'couleurs-a-cote-du-soleil', caption:"Colors next to the sun", alt:"A speck in the colours of the rainbow appears to the right of the veiled sun, under white drags."},
  {file:'silhouettes-sous-une-eclaircie', caption:"Silhouettes under a thinning", alt:"Two silhouettes detach themselves on a horizon line below a light opening in the clouds."},
  {file:'champ-et-nuages-bleus', caption:"Field and blue clouds", alt:"A bright green field contrasts with the dark blue and light grey clouds that cover the hills."},
  {file:'champ-sous-le-ciel-sombre', caption:"Field under the dark sky", alt:"A yellow and green grass band remains illuminated under a thick mass of dark clouds."},
  {file:'pyrenees-lac', caption:"Pyrénées, October 2020 · Lake under the clouds.", alt:"A mountain lake between two slopes, under a blue-grey sky loaded with clouds."},
  {file:'pyrenees-sommets', caption:"Pyrénées, October 2020 · The peaks in a thinning.", alt:"Snowy peaks lit between two dark slopes covered with fir trees."},
  {file:'cretes-enneigees-sous-un-ciel-dore', caption:"Snow-covered crates under a golden sky", alt:"Snowy ridges cross the image between two wooded slopes on the backlight, under golden clouds."},
  {file:'pyrenees-brume', caption:"Pyrénées, October 2020 · The mist descends on the forest.", alt:"A red forest at the foot of a rocky slope, partially hidden by the mist."},
  {file:'paysage', caption:"Reliefs, evening light.", alt:"A landscape of hills and meadows, under an end-of-day light."},
  {file:'nuages-dores', caption:"The colors of a sky.", alt:"Luminous clouds of golden light in front of a blue sky."},
  {file:'rayons-collines', caption:"Light on the hills.", alt:"Sun rays pass through the clouds over dark hills."}
];
const heritage = [
  {file:'pont-aux-trois-arches', caption:"Bridge to the three arches", alt:"The three arches of a red stone bridge and the surrounding houses are reflected in the river."},
  {file:'sur-le-pont-pave', caption:"On the paved deck", alt:"The paved apron of a stone bridge rises to the bell tower of a church, between trees."},
  {file:'fontaine-face-aux-montagnes', caption:"Fountain facing the mountains", alt:"A water net fills stone basins at the foot of a wall, facing a valley of autumn and snowy peaks."},
  {file:'clocher-au-bord-de-la-falaise', caption:"Belling at the edge of the cliff", alt:"A pointed bell tower and several buildings with dardian roofs dominate a clear cliff."},
  {file:'eglise-sur-les-rochers', caption:"Church on the rocks", alt:"A stone church and houses with brown roofs occupy the edge of a wooded escarpment."},
  {file:'chateau-sur-la-colline', caption:"Castle on the hill", alt:"A stone fortress dominates a green hill, with autumn-coloured woods in the background."},
  {file:'ruines-au-dessus-de-la-vallee', caption:"Ruins above the valley", alt:"The remains of two towers stand on a rocky spur above a wooded valley."},
  {file:'lanterne-a-contre-jour', caption:"Lantern against day", alt:"The light passes through a lantern suspended from a volute street lamp."}
];
const music = [
  {file:'guitare-sur-les-galets', caption:"Guitar on the pebbles", alt:"Emmanuel plays the guitar, lying on a pebble beach in front of the waves."},
  {file:'silhouette-ambree', caption:"Amber Silhouette", alt:"A musician leaning on his instrument stands out in front of two projectors in the orange mist."},
  {file:'danse-a-leventail', caption:"Fan dance", alt:"A dancer holds a yellow fan, the skirt moving under green and blue lights."},
  {file:'basse-sous-les-projecteurs', caption:"Bass under the spotlight", alt:"A bassist in white shirt plays on a scene lit with red and orange."},
  {file:'cordes-de-basse', caption:"Bass ropes", alt:"Close-up on a hand that pinches the strings of an electric bass."},
  {file:'voix-a-contre-jour', caption:"Voice against the day", alt:"A profile singer holds a microphone and raises her arm in front of blurred blue lights."}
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
  return `../assets/${photo.file}.webp`;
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
    image.src = feature ? link.getAttribute('href') : `../assets/photo-thumbs/${photo.file}.webp`;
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
