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
