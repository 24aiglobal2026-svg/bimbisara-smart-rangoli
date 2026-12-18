
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".grid button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const name = button.textContent.trim();

      alert("Welcome to BIMBISARA! ❤️\n\n" + name + "\n\nComing Soon!");
    });
  });

  console.log("BIMBISARA SMART RANGOLI loaded successfully!");
});
