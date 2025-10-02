// Atualiza ano automaticamente no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Feedback do formulário de contato
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("successMsg").style.display = "block";
  this.reset();
  setTimeout(() => {
    document.getElementById("successMsg").style.display = "none";
  }, 4000);
});
