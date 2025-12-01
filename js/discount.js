/* ------------------ Coffee Discount Marquee ------------------ */
function updateDiscount() {
  var now = new Date();
  var currentHour = now.getHours(); // 0-23
  var marquee = document.getElementById("coffee-discount");

  if (!marquee) return; // just in case

  if (currentHour >= 14) {
    marquee.innerHTML = "☕ Special Offer: $1 off each coffee cup after 2PM!";
  } else {
    marquee.innerHTML = ""; // Empty before 2 PM
  }
}

/* ----- Run once when page loads ----- */
window.addEventListener("load", function () {
  updateDiscount();

  /* ----- Then check every minute ----- */
  setInterval(updateDiscount, 60000);
});
