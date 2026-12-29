// The sample sheet on the landing page: search, sort, edit, and see the export
// change. Without JavaScript the page still shows the table and its CSV text.
(function () {
  var table = document.getElementById('sheet');
  if (!table) return;
  var body = table.tBodies[0];
  var heads = Array.from(table.tHead.rows[0].cells);
  var cols = ['Item', 'HSN', 'Qty', 'Rate'];
  var EDITABLE = 2; // Qty and Rate can be changed
  var data = Array.from(body.rows, function (tr) {
    return Array.from(tr.cells, function (td) { return td.textContent; });
  });
  var search = document.getElementById('q');
  var count = document.getElementById('count');
  var out = document.getElementById('out');
  var format = 'csv';
  var sort = { col: -1, dir: 1 };

  function visible() {
    var term = search.value.trim().toLowerCase();
    var rows = data.filter(function (row) { return row.join(' ').toLowerCase().includes(term); });
    if (sort.col >= 0) {
      rows.sort(function (a, b) {
        return sort.dir * a[sort.col].localeCompare(b[sort.col], 'en', { numeric: true });
      });
    }
    return rows;
  }

  function csvCell(value) {
    return /[",\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
  }

  function writeExport(rows) {
    if (format === 'csv') {
      out.textContent = [cols].concat(rows).map(function (r) { return r.map(csvCell).join(','); }).join('\n');
      return;
    }
    var objects = rows.map(function (r) {
      var o = {};
      cols.forEach(function (c, i) { o[c] = i >= EDITABLE && r[i].trim() !== '' && !isNaN(r[i]) ? Number(r[i]) : r[i]; });
      return o;
    });
    out.textContent = format === 'json'
      ? JSON.stringify(objects, null, 2)
      : objects.map(function (o) { return JSON.stringify(o); }).join('\n');
  }

  function draw() {
    var rows = visible();
    body.replaceChildren.apply(body, rows.map(function (row) {
      var tr = document.createElement('tr');
      row.forEach(function (value, i) {
        var td = document.createElement('td');
        if (i < EDITABLE) {
          td.textContent = value;
        } else {
          var input = document.createElement('input');
          input.value = value;
          input.inputMode = 'decimal';
          input.setAttribute('aria-label', cols[i] + ' of ' + row[0]);
          // Only the export follows while typing, so the cell keeps its place and focus.
          input.addEventListener('input', function () { row[i] = input.value; writeExport(rows); });
          td.append(input);
        }
        tr.append(td);
      });
      return tr;
    }));
    count.textContent = rows.length + (rows.length === 1 ? ' row' : ' rows') + ' × ' + cols.length + ' cols';
    writeExport(rows);
  }

  heads.forEach(function (th, i) {
    var button = th.querySelector('button');
    button.addEventListener('click', function () {
      sort = { col: i, dir: sort.col === i ? -sort.dir : 1 };
      heads.forEach(function (other, j) {
        other.querySelector('i').textContent = j !== i ? '↕' : sort.dir > 0 ? '↑' : '↓';
        if (j === i) other.setAttribute('aria-sort', sort.dir > 0 ? 'ascending' : 'descending');
        else other.removeAttribute('aria-sort');
      });
      draw();
    });
  });
  search.addEventListener('input', draw);
  document.querySelectorAll('#formats button').forEach(function (button) {
    button.addEventListener('click', function () {
      format = button.dataset.f;
      document.querySelectorAll('#formats button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === button));
      });
      writeExport(visible());
    });
  });
  document.getElementById('search-bar').hidden = false;
  draw();
})();
