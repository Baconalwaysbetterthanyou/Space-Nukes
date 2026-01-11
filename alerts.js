function showAlert(msg) {
  const div = document.createElement("div");
  div.className = "alert";
  div.textContent = "⚠ " + msg;
  document.getElementById("alerts").prepend(div);

  setTimeout(() => div.remove(), 5000);
}
