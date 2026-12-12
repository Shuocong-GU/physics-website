// Change only the password inside the quotes below, then upload this file again.
// This is a simple browser-side gate, not server-side access control.
const TEST_PASSWORD = "10086";

(() => {
  const storageKey = 'physics-test-access';
  const accessVersion = 'test-password:' + TEST_PASSWORD;
  const root = document.documentElement;
  function remembered() {
    try { return sessionStorage.getItem(storageKey) === accessVersion; }
    catch (_) { return false; }
  }
  if (remembered()) return;
  root.classList.add('test-access-locked');
  const style = document.createElement('style');
  style.textContent = `
    .test-access-locked body { visibility: hidden; }
    #test-access-dialog { visibility: visible; box-sizing: border-box; width: min(440px, calc(100% - 32px)); padding: 36px; border: 1px solid #dbe3ef; border-radius: 20px; color: #102b50; background: white; font: 17px/1.6 Arial, sans-serif; }
    #test-access-dialog::backdrop { background: #f0f4fa; }
    #test-access-dialog h1 { margin: 0 0 12px; font-size: 30px; letter-spacing: 2px; }
    #test-access-dialog label { display: block; margin-bottom: 8px; }
    #test-access-dialog input { box-sizing: border-box; width: 100%; padding: 12px; border: 1px solid #aabbd2; border-radius: 8px; font: inherit; }
    #test-access-dialog button { width: 100%; margin: 18px 0; padding: 12px; border: 0; border-radius: 8px; background: #102b50; color: white; font: inherit; cursor: pointer; }
    #test-access-dialog a { color: #102b50; }
    #test-access-error { color: #b42318; margin: 8px 0 0; }
  `;
  document.head.append(style);
  function showGate() {
    const dialog = document.createElement('dialog');
    dialog.id = 'test-access-dialog';
    dialog.setAttribute('aria-labelledby', 'test-access-title');
    dialog.innerHTML = `<h1 id="test-access-title">TEST ACCESS</h1>
      <form><label for="test-access-password">Enter the test password</label>
      <input id="test-access-password" type="password" autocomplete="current-password" required aria-describedby="test-access-error">
      <p id="test-access-error" role="alert" hidden>Incorrect password. Please try again.</p>
      <button type="submit">Enter Test</button></form>
      <a href="index.html">Back to Home</a>`;
    document.body.append(dialog);
    const input = dialog.querySelector('input');
    const error = dialog.querySelector('#test-access-error');
    dialog.addEventListener('cancel', event => event.preventDefault());
    dialog.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      if (input.value !== TEST_PASSWORD) {
        error.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      try { sessionStorage.setItem(storageKey, accessVersion); } catch (_) {}
      root.classList.remove('test-access-locked');
      dialog.close();
      dialog.remove();
      input.value = '';
    });
    dialog.showModal();
    input.focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showGate, { once: true });
  else showGate();
})();
