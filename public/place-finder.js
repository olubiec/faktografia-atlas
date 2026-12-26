// „Znajdź swoją gminę / swój powiat” (docs/SEO.md D24): wartość, miejsce w kraju i w województwie, porównanie z typową jednostką.
(function () {
  var form = document.getElementById('znajdz');
  if (!form) return;
  var input = form.elements.miejsce;
  var list = form.querySelector('ul');
  var out = form.querySelector('[role="status"]');
  var gmina = form.getAttribute('data-level') === 'gmi';
  var data = null;
  var loading = null;
  var MAX = 6;
  var plain = function (s) {
    return s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  };
  function load() {
    if (!loading) {
      loading = fetch(form.getAttribute('data-file'))
        .then(function (r) {
          if (!r.ok) throw new Error(String(r.status));
          return r.json();
        })
        .then(function (d) {
          data = d;
          data.names = d.rows.map(function (r) {
            return plain(r[1]);
          });
        })
        .catch(function () {
          loading = null;
          out.textContent = 'Nie udało się wczytać danych. Spróbuj ponownie albo zobacz tabelę niżej.';
        });
    }
    return loading;
  }
  function line(tag, cls, value) {
    var el = document.createElement(tag);
    el.className = cls;
    el.textContent = value;
    out.appendChild(el);
    return el;
  }
  function show(row) {
    list.textContent = '';
    out.textContent = '';
    var own = data.rows.filter(function (r) {
      return r[0].slice(0, 2) === row[0].slice(0, 2);
    });
    var place = own.filter(function (r) {
      return r[4] < row[4];
    }).length + 1;
    line('p', 'mt-2 font-bold', row[1]);
    line('p', 'font-mono text-xl font-extrabold tabular-nums', row[3]);
    line('p', 'mt-2 text-sm', row[4] + '. miejsce na ' + data.rows.length + ' w Polsce i ' + place + '. na ' + own.length + ' w województwie, licząc od ' + (data.asc ? 'najniższej' : 'najwyższej') + ' wartości (GUS, ' + data.year + ').');
    var typical = gmina ? 'w typowej gminie' : 'w typowym powiecie';
    line('p', 'mt-2 text-sm', (row[5] > 0 ? 'Więcej niż ' : row[5] < 0 ? 'Mniej niż ' : 'Tyle samo co ') + typical + ' (' + data.typical + ').');
    if (row[2]) {
      var a = line('a', 'inline-flex min-h-[44px] items-center underline underline-offset-4', 'Wszystkie dane: ' + row[1]);
      a.href = row[2];
    }
  }
  function suggest() {
    var q = plain(input.value);
    list.textContent = '';
    out.textContent = '';
    if (!data || q.length < 2) return;
    var hits = data.rows
      .map(function (r, i) {
        var at = (' ' + data.names[i]).indexOf(' ' + q);
        return { row: r, name: data.names[i], at: at >= 0 ? 0 : data.names[i].indexOf(q) >= 0 ? 1 : 2 };
      })
      .filter(function (h) {
        return h.at < 2;
      })
      .sort(function (a, b) {
        return a.at - b.at || a.name.length - b.name.length || (a.name < b.name ? -1 : 1);
      });
    if (hits.length === 0) out.textContent = 'Nie ma takiej nazwy w tym rankingu.';
    hits.slice(0, MAX).forEach(function (h) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'min-h-[44px] w-full border-b border-linia text-left underline underline-offset-4';
      b.textContent = h.row[1];
      b.addEventListener('click', function () {
        input.value = h.row[1];
        show(h.row);
      });
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  function fromAddress() {
    var m = /^#m-(\d{4}|\d{7})$/.exec(location.hash);
    if (!m) return;
    load().then(function () {
      var row = data && data.rows.filter(function (r) {
        return r[0] === m[1];
      })[0];
      if (row) {
        input.value = row[1];
        show(row);
      }
    });
  }
  input.addEventListener('focus', load);
  input.addEventListener('input', function () {
    load().then(suggest);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = list.querySelector('button');
    if (first) first.click();
  });
  window.addEventListener('hashchange', fromAddress);
  form.hidden = false;
  fromAddress();
})();
