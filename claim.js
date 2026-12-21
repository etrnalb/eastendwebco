// Shows which business the preview was for, and tags each checkout link with the preview id
// (Stripe client_reference_id) so the payment can be matched to the right preview.
(function () {
  var q = new URLSearchParams(location.search);
  var p = (q.get('p') || '').toLowerCase();
  var n = (q.get('n') || '').slice(0, 80);
  if (!/^[a-z0-9-]{3,40}$/.test(p)) p = '';
  try { if (p) sessionStorage.setItem('preview', p); if (n) sessionStorage.setItem('business', n); } catch (e) {}
  if (n) document.querySelectorAll('[data-business]').forEach(function (el) { el.textContent = n; });
  if (p) document.querySelectorAll('a[data-pay]').forEach(function (a) {
    var u = new URL(a.href);
    u.searchParams.set('client_reference_id', p);
    a.href = u.toString();
  });
})();
