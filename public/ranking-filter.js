// Filtr rankingu powiatów (docs/SEO.md D21): województwo i nazwa. Bez JavaScriptu formularz jest ukryty, a tabela pełna.
(function () {
  var form = document.getElementById('filtr');
  if (!form) return;
  var rows = Array.prototype.slice.call(document.querySelectorAll('tr[data-w]'));
  var status = form.querySelector('[role="status"]');
  var plain = function (s) {
    return s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  };
  var names = rows.map(function (r) {
    return plain(r.cells[1].textContent || '');
  });
  function apply() {
    var woj = form.elements.woj.value;
    var name = plain(form.elements.nazwa.value);
    var shown = 0;
    rows.forEach(function (r, i) {
      var ok = (!woj || r.getAttribute('data-w') === woj) && (!name || names[i].indexOf(name) >= 0);
      r.hidden = !ok;
      if (ok) shown++;
    });
    status.textContent = woj || name ? 'Pokazuję ' + shown + ' z ' + rows.length + '. Miejsce liczone w całej Polsce.' : '';
  }
  form.addEventListener('input', apply);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
  });
  form.hidden = false;
  apply();
})();
