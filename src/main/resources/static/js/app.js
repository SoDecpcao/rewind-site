// ----- contador “eu te amo há”
const start = new Date(REL_START_ISO);
const el = document.getElementById('timer');

function pad(n){ return String(n).padStart(2,'0'); }

function tick() {
    const now = new Date();
    let diff = Math.floor((now - start) / 1000); // segundos

    const years  = Math.floor(diff / (365*24*3600)); diff %= 365*24*3600;
    const months = Math.floor(diff / (30*24*3600));  diff %= 30*24*3600;
    const days   = Math.floor(diff / (24*3600));     diff %= 24*3600;
    const hours  = Math.floor(diff / 3600);          diff %= 3600;
    const mins   = Math.floor(diff / 60);
    const secs   = diff % 60;

    el.textContent =
        `${years} anos, ${months} meses, ${days} dias, ${pad(hours)} horas, ${pad(mins)} minutos e ${pad(secs)} segundos`;
}
setInterval(tick, 1000); tick();

// ----- corações flutuando
const hearts = document.getElementById('hearts');
function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = '💙';
    const left = Math.random() * 100;
    const dur  = 6 + Math.random() * 8;
    h.style.left = left + 'vw';
    h.style.bottom = '-20px';
    h.style.animationDuration = dur + 's';
    hearts.appendChild(h);
    setTimeout(()=>h.remove(), dur*1000);
}
setInterval(spawnHeart, 600);
for(let i=0;i<10;i++) setTimeout(spawnHeart, i*200);

// ===== Player custom
const audio = document.getElementById('music');
const btn   = document.getElementById('playPause');
const seek  = document.getElementById('seek');
const curT  = document.getElementById('cur');
const durT  = document.getElementById('dur');

function fmt(t){
    if(isNaN(t)) return '0:00';
    const m = Math.floor(t/60), s = Math.floor(t%60);
    return m+':'+String(s).padStart(2,'0');
}

audio.addEventListener('loadedmetadata', () => {
    seek.max = Math.floor(audio.duration || 0);
    durT.textContent = fmt(audio.duration);
});

audio.addEventListener('timeupdate', () => {
    seek.value = Math.floor(audio.currentTime);
    curT.textContent = fmt(audio.currentTime);
});

seek.addEventListener('input', () => {
    audio.currentTime = Number(seek.value);
});

btn.addEventListener('click', async () => {
    if(audio.paused){
        try { await audio.play(); btn.textContent = '⏸'; btn.classList.add('pause'); }
        catch(e){ console.log(e); }
    } else {
        audio.pause(); btn.textContent = '▶'; btn.classList.remove('pause');
    }
});

// tenta iniciar após primeira interação da página (autoplay costuma ser bloqueado)
document.addEventListener('click', function once(){
    audio.play().catch(()=>{});
    document.removeEventListener('click', once);
}, {once:true});
