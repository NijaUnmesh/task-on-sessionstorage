const colorSelect = document.getElementById("colorSelect");

window.onload = () => {
  const savedColor = sessionStorage.getItem("bgColor");
  if (savedColor) {
    document.body.style.backgroundColor = savedColor;
    colorSelect.value = savedColor; 
  }
};

colorSelect.addEventListener("change", () => {
  const selectedColor = colorSelect.value;
  document.body.style.backgroundColor = selectedColor;

  sessionStorage.setItem("bgColor", selectedColor);
});


