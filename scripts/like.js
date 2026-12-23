document.querySelectorAll('.article').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const icon = card.querySelector('.card__icon-button');
  const button = card.querySelector('.card__like-button');
  const text = button.querySelector('.button__text');
  let timer;

  function toggleLike() {
    const liked = heart.classList.toggle('is-liked');
    icon.setAttribute('aria-pressed', String(liked));
    clearTimeout(timer);
    timer = setTimeout(() => {
      text.textContent = liked ? 'Unlike' : 'Like';
    }, 500);
  }

  icon.addEventListener('click', toggleLike);
  button.addEventListener('click', toggleLike);
});

const dialog = document.querySelector('#floppy_dialog');
document
  .querySelector('#save')
  .addEventListener('click', () => dialog.showModal());
