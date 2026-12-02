document.querySelectorAll('.reading pre > code.language-excel, .reading pre > code.language-vb').forEach((code) => {
  const pre = code.parentElement;
  const wrapper = document.createElement('div');
  wrapper.className = 'code-example';
  const bar = document.createElement('div');
  bar.className = 'code-example__bar';
  const status = document.createElement('span');
  status.className = 'code-example__status';
  status.setAttribute('role', 'status');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-example__button';
  button.textContent = code.classList.contains('language-vb') ? '複製 VBA' : '複製公式';
  button.addEventListener('click', async () => {
    const value = code.textContent.replace(/\n$/, '');
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      status.textContent = '已複製';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '已選取內容，請使用複製快捷鍵';
    }
  });
  bar.append(status, button);
  pre.before(wrapper);
  wrapper.append(bar, pre);
});
