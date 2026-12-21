let nama = "";
let laguMain = false;

function masuk(){
  const input = document.getElementById('namaInput').value;
  if(!input){ alert('Isi dulu nama sayang kamu!'); return; }
  nama = input;
  document.getElementById('namaSayang').innerText = nama;
  document.getElementById('opening').classList.add('hidden');
  document.getElementById('main').classList.remove('hidden');
  document.getElementById('tanggal').innerText = new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long'});
  // Love meter random 90-100%
  let persen = 90 + Math.floor(Math.random()*11);
  document.getElementById('meterFill').style.width = persen + '%';
  document.getElementById('meterText').innerText = persen + '% - Sayang Banget!';
  gombalLagi();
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
  "Kalau sayang bisa dihitung, kalkulator aku udah meledak."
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
  document.getElementById('gombalText').innerText = acak;
}
function gantiChallenge(){
  document.getElementById('challengeText').innerText = challenges[Math.floor(Math.random()*challenges.length)];
}
function kirimWa(){
  const teks = document.getElementById('gombalText').innerText;
  window.open('https://wa.me/?text=' + encodeURIComponent('Buat '+nama+' ❤️\n\n'+teks),'_blank');
}
function putarMusik(){
  const m = document.getElementById('musik');
  if(!laguMain){ m.play(); laguMain=true; alert('Musiknya udah main 🎵'); }
  else{ m.pause(); laguMain=false; }
}
