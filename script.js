// Espera o documento carregar completamente antes de rodar o script
document.addEventListener('DOMContentLoaded', function() {

  // --- PARTE DA ANIMAÇÃO ---
  const avatar = document.querySelector('.avatar');
  const links = document.querySelectorAll('.link');
  
  // Adiciona a classe 'visible' para disparar a animação da foto
  if (avatar) {
    avatar.classList.add('visible');
  }
  
  // Adiciona a classe 'visible' para disparar a animação dos links
  links.forEach(function(link) {
    link.classList.add('visible');
  });

  // --- PARTE DO BOTÃO DE TEMA ---
  const themeToggle = document.getElementById('theme-toggle');

  // Verifica se o botão realmente existe na página antes de adicionar o evento
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      // Adiciona ou remove a classe 'dark-mode' do body
      document.body.classList.toggle('dark-mode');
    });
  } else {
    // Se o botão não for encontrado, exibe um aviso no console
    console.log('Aviso: O botão com id "theme-toggle" não foi encontrado.');
  }

});