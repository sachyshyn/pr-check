const btn = document.querySelector("button");

const showAlert = () => {
  setTimeout(() => {
    alert("Alert shown after 1 second");
  }, 1000);
};

btn.addEventListener("click", showAlert);
