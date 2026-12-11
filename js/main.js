// Демо-отправка форм
document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.querySelector('[data-form-message]');
    if (message) {
      message.classList.remove('d-none');
    }
    form.reset();
  });
});

// При повторном открытии модального окна сообщение скрывается
document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('hidden.bs.modal', () => {
    const message = modal.querySelector('[data-form-message]');
    if (message) {
      message.classList.add('d-none');
    }
  });
});
