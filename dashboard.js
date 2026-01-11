function updateStats() {
  document.getElementById("stats").textContent =
    JSON.stringify(pollingManager.stats(), null, 2);
}

setInterval(updateStats, 3000);
