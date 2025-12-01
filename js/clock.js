/* ------------------ Live Clock ------------------ */
function updateClock() {
  var now = new Date();
  var hours = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();

  if (hours < 10) hours = "0" + hours;
  if (minutes < 10) minutes = "0" + minutes;
  if (seconds < 10) seconds = "0" + seconds;

  var timeStr = hours + ":" + minutes + ":" + seconds;

  var clockDiv = document.getElementsByClassName("live-clock")[0]; // <-- fix here
  if (clockDiv) {
    clockDiv.innerHTML = timeStr;
  }
}

/* Run once immediately, then update every second */
window.onload = function () {
  updateClock();
  setInterval(updateClock, 1000);
};
