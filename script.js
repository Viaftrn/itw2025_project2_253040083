function KirimWA() {
  const select = document.getElementById('rasa');
  const rasaDipilih = Array.from(select.Selectedoptions)
    .map((Option) => Option.value)
    .join(',');

  if (rasaDipilih === '') {
    alert('pilih Minimal 1 Rasa!');
    return;
  }
}
