let seats = 5;

const button = document.querySelector('#signup');
const seatsText = document.querySelector('#seats');
const message = document.querySelector('#message');

button.addEventListener('click', () => {
  if (seats === 0) return;
  seats -= 1;
  seatsText.textContent = `Quedan ${seats} cupos`;
  message.textContent = 'Listo, tienes un cupo (simulación).';
  if (seats === 0) {
    button.disabled = true;
    seatsText.textContent = 'No quedan cupos';
  }
});
