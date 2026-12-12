// Questo file contiene il comportamento della pagina.
const ciaoButton = document.getElementById('ciao-button');
const ciaoMessage = document.getElementById('ciao-message');

// Mostra il saluto quando viene cliccato il pulsante.
ciaoButton.addEventListener('click', function () {
  ciaoMessage.textContent = 'Ciao!';
});
