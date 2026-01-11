document.addEventListener("DOMContentLoaded", () => {

  function setupISSDemo() {
    pollingManager.create(
      "iss",
      fetchISSPosition,
      10000,
      updateISSUI
    );

    pollingManager.start("iss");
  }

  document.getElementById("pause").addEventListener("click", () => {
    pollingManager.stop("iss");
  });

  document.getElementById("resume").addEventListener("click", () => {
    pollingManager.start("iss");
  });

  setupISSDemo();
});
