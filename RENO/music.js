document.addEventListener('DOMContentLoaded', function() {
  const songMap = {
    'memories.html': 'music1.mp3',
    'message.html': 'music2.mp3',
    'your gift sweeti.html': 'music3.mp3',
    'index.html': 'music4.mp3',
    'home.html': 'music4.mp3',
    'game.html': 'music5.mp3'
  };

  const page = decodeURIComponent(location.pathname.split('/').pop());
  const song = songMap[page];
  if (!song) return;

  const audio = document.createElement('audio');
  audio.src = song;
  audio.loop = true;
  audio.volume = 0.5;
  document.body.appendChild(audio);

  audio.play().catch(() => {
    document.addEventListener('click', () => {
      audio.play();
    }, { once: true });
  });

  const btn = document.createElement('button');
  btn.style.cssText = `
    position: fixed; bottom: 20px; right: 20px;
    width: 45px; height: 45px; border-radius: 50%;
    border: none; background: #f9b8d8;
    font-size: 1.2rem; cursor: pointer;
    box-shadow: 0 4px 12px rgba(255,150,200,0.4);
    z-index: 9999;
  `;
  document.body.appendChild(btn);

  let playing = true;
  btn.textContent = '🎵';

  btn.addEventListener('click', function() {
    if (playing) {
      audio.pause();
      btn.textContent = '🔇';
    } else {
      audio.play();
      btn.textContent = '🎵';
    }
    playing = !playing;
  });
});