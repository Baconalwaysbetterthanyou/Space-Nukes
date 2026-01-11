const ctx = document.getElementById("chart");
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "Latitude",
      data: [],
      borderWidth: 2
    }]
  }
});

function updateISSUI(data) {
  document.getElementById("lat").textContent = data.lat.toFixed(4);
  document.getElementById("lng").textContent = data.lng.toFixed(4);
  document.getElementById("speed").textContent = data.speed;
  document.getElementById("time").textContent = data.time;

  chart.data.labels.push(data.time);
  chart.data.datasets[0].data.push(data.lat);
  chart.update();
}
