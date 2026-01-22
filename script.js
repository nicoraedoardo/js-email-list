// Seleziono elementi
const btn = document.getElementById("btn");
const list = document.getElementById("list");
const API = "https://flynn.boolean.careers/exercises/api/random/mail";

// Funzione per generare 10 email
function generateEmails() {
  list.innerHTML = ""; // pulisco lista

  for (let i = 0; i < 10; i++) {
    axios
      .get(API)
      .then((response) => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = response.data.response;
        list.appendChild(li);
      })
      .catch((error) => console.error("Errore fetch email:", error));
  }
}

// Evento click
btn.addEventListener("click", generateEmails);

// Genera email al caricamento pagina
generateEmails();
