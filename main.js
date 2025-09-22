const h2 = document.querySelector(".h2");
const boutonCouleur = document.querySelector(".bouton-couleur");

boutonCouleur.addEventListener("click", (e) => {
	const declencheur = e.target;

	if (declencheur) {
		h2.classList.toggle("red");
	}
});
