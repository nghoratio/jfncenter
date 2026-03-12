// Alerte de démonstration sans bloquer la navigation
document.addEventListener('DOMContentLoaded', function() {
  
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      
      // Récupérer la valeur de l'attribut value (si existe)
      // Si value n'existe pas, utiliser le texte comme fallback
      let linkValue = this.getAttribute('value');
      
      
      // Vérifier si la valeur est dans les exceptions
      if (!['accueil', 'formations', 'incubation'].includes(linkValue)) {
        alert("🔧 Ceci n'est qu'une demo, les autres pages ne sont pas disponibles.\n \n Nous vous redirigerons vers une section de la page actuelle");
      }
      
      // Le lien continue son action normale (navigation ou ancre)
      // Pas de event.preventDefault()
      
    });
  });
  
});