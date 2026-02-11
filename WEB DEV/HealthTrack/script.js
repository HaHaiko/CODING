const ctx = document.getElementById('activityChart').getContext('2d');
const activityChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Steps',
      data: [8200, 9200, 8800, 7300, 7450, 9000, 8750],
      borderColor: 'rgba(0, 230, 64, 1)',
      fill: false
    }]
  }
});
