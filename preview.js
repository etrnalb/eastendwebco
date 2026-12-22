// The free preview form. One of email or phone is enough, and without a server the form becomes an email.
(function () {
  var form = document.querySelector('.intake');
  var email = form.elements.email, phone = form.elements.phone;
  var either = function () {
    email.setCustomValidity(email.value.trim() || phone.value.trim() ? '' : 'Add your email or your phone number, so I can send it to you.');
  };
  email.addEventListener('input', either);
  phone.addEventListener('input', either);
  either();

  var to = form.getAttribute('data-email');
  if (!to) return; // the site sends it
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var lines = [];
    form.querySelectorAll('.field').forEach(function (field) {
      var value = field.querySelector('input, textarea').value.trim();
      if (value) lines.push(field.querySelector('label').firstChild.textContent.trim().replace(/\?$/, '') + ': ' + value);
    });
    if (phone.value.trim()) lines.push('Texts: ' + (form.elements.texts.checked ? 'yes, you can text me' : 'no'));
    var text = lines.join('\n');

    var sent = document.querySelector('.sent');
    sent.querySelector('[data-details]').textContent = text;
    var book = sent.querySelector('[data-book]');
    if (book) { var u = new URL(book.href); u.searchParams.set('notes', 'Free preview\n' + text); book.href = u.toString(); }
    var again = sent.querySelector('[data-again]');
    again.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Free preview: ' + form.elements.business.value.trim()) + '&body=' + encodeURIComponent(text);
    sent.hidden = false;
    again.click();
    sent.focus();
  });
})();
