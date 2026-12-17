console.log("Bonjour Abidjan !");
console.log("Je m'appelle Soumahoro Khadidjatou Asma");
console.log(2026 - 2001);


const prenom = "Asma";
let ville = "Abidjan";
console.log(`Je m'appelle ${prenom} et j'habite à ${ville}.`);

const metier = document.querySelector(".metier");
metier.textContent = "Administratrice réseau et sécurité" ;

const dispo = document.createElement("p");
dispo.textContent = "Disponible immédiatement";
document.querySelector("header div").append(dispo);

document.querySelector("#annee").textContent = new Date().getFullYear();

 const btnTel = document.querySelector("#btn-tel");
const tel = document.querySelector("#tel");

btnTel.addEventListener("click", function () {
  
if (tel.hidden) {
    tel.hidden = false;
    btnTel.textContent = "Masquer mon numéro";
  } 
 
else{
    tel.hidden = true;
    btnTel.textContent = "Afficher mon numéro";
  }
});


const btnTheme = document.querySelector("#btn-theme");


const competences = ["Configuration switch/routeur", "Notion en DHCP,DNS,TCP/UDP", "Adressage IP", "Cisco Packet Tracer"];
console.log(competences.length);  // combien ?
console.log(competences[0]);      // la première


const liste = document.querySelector("#competences");

competences.forEach(function (competence) {
  const li = document.createElement("li");
  li.textContent = competence;
  liste.append(li);
});


const experiences = [
  { poste: "Stagiaire administratrice réseau et sécurité ", entreprise: "Elevate University, Cocody", annees: "2026" },
  { poste: "Bénévole communication", entreprise: "Association des jeunes de Yopougon", annees: "2024" }
];
const zone = document.querySelector("#experiences");

experiences.forEach(function (e) {
  zone.innerHTML += `<h3>${e.poste}</h3><p>${e.entreprise} · ${e.annees}</p>`;
});


const recherche = document.querySelector("#recherche");

recherche.addEventListener("input", function () {
  const mot = recherche.value.toLowerCase();
  liste.querySelectorAll("li").forEach(function (li) {
    li.hidden = !li.textContent.toLowerCase().includes(mot);
  });
});


const formulaire = document.querySelector("#contact-form");
const merci = document.querySelector("#merci");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  const nom = document.querySelector("#nom").value;
  merci.textContent = ` ${nom} ! Je te réponds très vite.`;
});


// Au chargement : relire le choix
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}

btnTheme.addEventListener("click", function () {
  const sombre = document.body.classList.toggle("sombre");
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});



