document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('volunteerForm');
  const formMessage = document.getElementById('formMessage');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value.trim();
    const peran = document.getElementById('peran').value;
    formMessage.textContent = `Terima kasih, ${nama}! Anda terdaftar sebagai relawan "${peran}" di Waste Wise Desa Mekar Sari.`;
    form.reset();
  });
});
