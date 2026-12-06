// Tab Vault isn't out yet, so the button shows a "coming soon" message.
(function () {
  var btn = document.getElementById('getBtn');
  var note = document.getElementById('soonNote');
  if (!btn || !note) return;

  btn.addEventListener('click', function () {
    note.textContent = 'Coming soon! Tab Vault is still being built.';
  });
})();
