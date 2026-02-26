// content hotbar toggle!
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".content-menu button");
  const panes = document.querySelectorAll(".content-pane");

  function showPane(id) {
    panes.forEach(pane => pane.style.display = "none");

    const activePane = document.getElementById(id);
    if (activePane) activePane.style.display = "block";

    buttons.forEach(btn => btn.classList.remove("active"));
    const activeBtn = document.querySelector(`[data-target="${id}"]`);
    if (activeBtn) activeBtn.classList.add("active");
  }

  showPane("maps"); 

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const target = button.getAttribute("data-target");
      showPane(target);
    });
  });
});

function randomFromArray(array) {
  return array[Math.floor(Math.random()*array.length)];
}

// fun stuff
const hello = ["Hello!", "Bonjour!", "Salut!", "Ciao!", "Hola!", "Guten Tag!", "Hej!", "Hallo!", "Konnichiwa!"]
const facts = ["snails have teeth", 
              "the US almost started importing hippos to combat invasive water hyacinth (and for meat)",
              "some butterflies and moths can feed on tears and blood for nutrients",
              "penguins have knees"];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("hello").textContent = randomFromArray(hello);

  const fact = document.getElementById("fact");
  fact.textContent = fact.textContent.replace(":fact:", randomFromArray(facts));
})