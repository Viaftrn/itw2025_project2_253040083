function KirimWA() {
  const select = document.getElementById('rasa');
  const rasaDipilih = Array.from(select.Selectedoptions)
    .map((Option) => Option.value)
    .join(',');

  if (rasaDipilih === '') {
    alert('pilih Minimal 1 Rasa!');
    return;
  }

  const KirimWA = `Halo Saya Mau Pesan bola Susu Paket isi 10\nRasa: ${rasaDipilih}`;
  const wa = `https://wa.me/6285795510823?text=${encodeURIComponent(pesan)}`;

  window.open(wa, '_blank');
}

function kirimWA() {
  var nama = document.getElementById('nama').value;
  var email = document.getElementById('email').value;

  if (nama === '' || email === '') {
    alert('Nama dan Email wajib diisi 😊');
    return;
  }

  var pesan = 'Halo, saya mau menghubungi.\n' + 'Nama: ' + nama + '\n' + 'Email: ' + email;

  var nomorWA = '6285795510823'; // ganti nomor kamu
  var url = 'https://wa.me/' + nomorWA + '?text=' + encodeURIComponent(pesan);

  window.open(url, '_blank');
}
