// MUSIC PLAYER - Spotify-style look, palitan mo lang yung mp3 files sa images folder
const songs = [
  { title: "Jham's Chill Mix - Song 1", artist: "For deep talks & random laughs", file: "music/song1.mp3" },
  { title: "Journaling Vibes", artist: "For writing & overthinking", file: "music/song2.mp3" },
  { title: "Bubbly Energy", artist: "For dancing & singing", file: "music/song3.mp3" },
];
let current = 0;
const audio = document.getElementById('audio');
const titleEl = document.getElementById('song-title');
const playBtn = document.getElementById('play-btn');
const select = document.getElementById('song-select');

if (select) {
  songs.forEach((s, i) => {
    const o = document.createElement('option');
    o.value = i; o.textContent = s.title; select.appendChild(o);
  });
  select.addEventListener('change', () => loadSong(Number(select.value), true));
}
function loadSong(i, autoplay = false) {
  current = i;
  if (!audio) return;
  audio.src = songs[i].file;
  if (titleEl) titleEl.textContent = songs[i].title;
  if (select) select.value = i;
  if (autoplay) audio.play().catch(()=>{});
  if (playBtn) playBtn.textContent = autoplay ? '⏸' : '▶';
}
function togglePlay() {
  if (!audio) return;
  if (audio.paused) { audio.play(); if(playBtn) playBtn.textContent='⏸'; }
  else { audio.pause(); if(playBtn) playBtn.textContent='▶'; }
}
function nextSong(){ loadSong((current+1)%songs.length, true); }
function prevSong(){ loadSong((current-1+songs.length)%songs.length, true); }
if (playBtn) playBtn.addEventListener('click', togglePlay);
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
if (nextBtn) nextBtn.addEventListener('click', nextSong);
if (prevBtn) prevBtn.addEventListener('click', prevSong);
loadSong(0);

// GUESTBOOK - naka-save lang sa browser (localStorage)
const form = document.getElementById('guest-form');
const list = document.getElementById('guest-list');
function renderGuest(){
  if(!list) return;
  const items = JSON.parse(localStorage.getItem('jham-guest') || '[]');
  list.innerHTML = items.length ? items.map(m=>`<div class="card" style="margin-bottom:10px"><b>${m.name}</b><p>${m.msg}</p></div>`).join('') : '<p style="color:var(--muted)">Wala pang message. Ikaw una mag-iwan!</p>';
}
if(form){
  renderGuest();
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('guest-name').value.trim();
    const msg = document.getElementById('guest-msg').value.trim();
    if(!name || !msg) return;
    const items = JSON.parse(localStorage.getItem('jham-guest') || '[]');
    items.unshift({name,msg});
    localStorage.setItem('jham-guest', JSON.stringify(items));
    form.reset(); renderGuest();
  });
}
