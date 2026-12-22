let nama = "";
let laguMain = false;
let musicIndex = 0;

// 3 LAGU CADANGAN, KALAU 1 GAGAL, OTOMATIS PINDAH KE LAGU LAIN!
const laguList = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  "https://cdn.pixabay.com/audio/2023/09/11/audio_2c1c5a5b6a.mp3",
  "https://cdn.pixabay.com/audio/2022/10/25/audio_1c2b5a1b8c.mp3"
];

function masuk(){
  const input = document.getElementById('namaInput').value;
  if(!input){ alert('Isi dulu nama sayang kamu!'); return; }
  nama = input;
  document.getElementById('namaSayang').innerText = nama;
  document.getElementById('opening').classList.add('hidden');
  document.getElementById('main').classList.remove('hidden');
  document.getElementById('tanggal').innerText = new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long'});
  let persen = 90 + Math.floor(Math.random()*11);
  document.getElementById('meterFill').style.width = persen + '%';
  document.getElementById('meterText').innerText = persen + '% - Sayang Banget!';
  gombalLagi();
  // OTOMATIS JATUHIN HATI
  setInterval(buatHatiJatuh, 800);
}

const gombals = [
  "Kamu itu kayak notifikasi penting, sekali muncul langsung bikin senyum.",
  "Kalau dunia ini film, kamu pemeran utamanya di hati aku.",
  "Aku nggak butuh Google Maps, soalnya ujung-ujungnya pulangnya ke kamu.",
  "Kamu tau nggak? Senyum kamu itu kayak charger, bikin hati aku penuh lagi.",
  "Orang bilang cinta itu buta, tapi aku liat kamu jelas banget cantiknya.",
  "Kalau kamu jadi lagu, aku bakal puter kamu tiap hari tanpa skip.",
  "Kamu itu kayak matahari sore di sawah, selalu bikin tenang.",
  "Jangan jauh-jauh ya, soalnya hati aku nggak ada GPS buat nyari kamu.",
  "Kamu itu rumah, mau pergi sejauh apapun pulangnya tetep ke kamu.",
  "Kalau sayang bisa dihitung, kalkulator aku udah meledak.",
  "Nanat, kamu itu alasan kenapa HP aku nggak pernah sepi notif.",
  "Setiap hari sama kamu itu kayak hari Minggu, selalu pengen diulang."
];

const challenges = [
  "Peluk orang yang ngirimin ini, sekarang juga!",
  "Kirim foto senyum kamu sekarang!",
  "Chat 'Aku Sayang Kamu' ke yang ngirim ini!",
  "Video call 1 menit, nggak boleh ketawa!",
  "Sebut 3 hal yang kamu suka dari dia!"
];

function gombalLagi(){
  const acak = gombals[Math.floor(Math.random()*gombals.length)];
  const el = document.getElementById('gombalText');
  // EFEK KETIK - BIAR WOW!
  el.innerText = "";
  let i = 0;
  let ketik = setInterval(()=>{
    el.innerText += acak.charAt(i);
    i++;
    if(i >= acak.length) clearInterval(ketik);
  }, 25);
  buatHatiJatuh();
  // GETARIN HP - BIAR KERASA KAYAK APK!
  if(navigator.vibrate) navigator.vibrate(50);
}
function gantiChallenge(){
  document.getElementById('challengeText').innerText = challenges[Math.floor(Math.random()*challenges.length)];
}
function kirimWa(){
  const teks = document.getElementById('gombalText').innerText;
  window.open('https://wa.me/?text=' + encodeURIComponent('Buat '+nama+' ❤️\n\n'+teks+'\n\nCoba buka ini: https://mistu123-bib.github.io/mistu/'),'_blank');
}
function putarMusik(){
  const m = document.getElementById('musik');
  if(!laguMain){
    m.src = laguList[musicIndex];
    m.play().then(()=>{
      laguMain = true;
      alert('🎵 Musiknya udah main! Gedein volumenya ya!');
    }).catch(()=>{
      // KALAU GAGAL, COBA LAGU BERIKUTNYA
      musicIndex++;
      if(musicIndex < laguList.length){ putarMusik(); }
      else{ alert('Musiknya ke-block sama browser, coba klik lagi ya!'); }
    });
  } else {
    m.pause(); laguMain = false;
  }
}
function buatHatiJatuh(){
  const hearts = ['❤️','💕','💖','✨','🌸'];
  const h = document.createElement('div');
  h.innerText = hearts[Math.floor(Math.random()*hearts.length)];
  h.style.cssText = 'position:fixed;top:-20px;left:'+Math.random()*100+'vw;font-size:'+(18+Math.random()*20)+'px;z-index:999;pointer-events:none;animation:jatuh 3s linear forwards';
  document.body.appendChild(h);
  setTimeout(()=>h.remove(), 3000);
}
