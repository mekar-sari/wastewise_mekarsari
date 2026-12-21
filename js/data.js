document.addEventListener('DOMContentLoaded', () => {
  const ctx = document.getElementById('wasteChart');
  if (!ctx || typeof Chart === 'undefined') return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Organik (62%)', 'Anorganik (28%)', 'Residu (10%)'],
      datasets: [{
        data: [62, 28, 10],
        backgroundColor: ['#43a047', '#fbc02d', '#78909c'],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
  });
});
