document.getElementById('copy-prompt').addEventListener('click', async () => {
  const box = document.getElementById('prompt-text');
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(box.textContent);
    status.textContent = '已複製完整指令';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(box);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = document.execCommand('copy') ? '已複製完整指令' : '已選取指令，請使用裝置的複製功能。';
  }
});
