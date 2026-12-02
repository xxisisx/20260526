(() => {
  const dialog = document.getElementById('image-dialog');
  const image = dialog.querySelector('img');
  const description = dialog.querySelector('#image-dialog-caption');
  const close = dialog.querySelector('button');
  let trigger;
  document.querySelectorAll('.article-image-button').forEach((button) => {
    button.addEventListener('click', () => {
      const source = button.querySelector('img');
      trigger = button;
      image.src = source.currentSrc || source.src;
      image.alt = source.alt;
      description.textContent = button.closest('figure').querySelector('figcaption').textContent;
      dialog.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); if (trigger) trigger.focus(); });
})();
