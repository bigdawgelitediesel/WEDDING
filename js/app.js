(function () {
  'use strict';
  var KEY = 'wedding-planner-v1';
  var SEED = window.SEED;
  var uid = function () { return Math.random().toString(36).slice(2, 9); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var money = function (n) { return '$' + Math.round(Number(n) || 0).toLocaleString('en-US'); };
  var num = function (v) { return Number(String(v).replace(/[^0-9.\-]/g, '')) || 0; };

  function fresh() {
    return {
      version: 1,
      settings: Object.assign({}, SEED.settings),
      tasks: SEED.tasks.map(function (t) { return { id: uid(), phase: t[0], m: t[1], text: t[2], done: false }; }),
      budget: SEED.budget.map(function (b) { return { id: uid(), cat: b[0], pct: b[1], est: 0, actual: 0, paid: 0, notes: '' }; }),
      guests: [],
      vendors: SEED.vendors.map(function (v) { return { id: uid(), type: v, name: '', contact: '', phone: '', cost: 0, deposit: 0, due: '', status: 'Researching', notes: '' }; }),
      dayof: SEED.dayof.map(function (d) { return { id: uid(), time: d[0], what: d[1], who: d[2], where: d[3] }; })
    };
  }
  function load() {
    try {
      var j = JSON.parse(localStorage.getItem(KEY));
      if (j && j.settings) return Object.assign(fresh(), j);
    } catch (e) {}
    return fresh();
  }
  var S = load();
  (function () {
    var G = window.GUESTS || [], rev = window.GUESTS_REV || 0;
    if (!G.length || S.guestRev === rev) return;
    var have = {}; S.guests.forEach(function (g) { have[String(g.name).trim().toLowerCase()] = 1; });
    G.forEach(function (r) {
      if (have[r[0].toLowerCase()]) return;
      S.guests.push({ id: uid(), name: r[0], side: '', party: r[1] || 1, tier: r[2] || '', rsvp: 'Not invited yet', meal: '', table: '', notes: '' });
    });
    S.guestRev = rev;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  })();
  // Known wedding details (js/known.js). Fills blanks only, once per KNOWN_REV; never overwrites what was typed.
  (function () {
    var K = window.KNOWN, rev = window.KNOWN_REV || 0;
    if (!K || S.knownRev === rev) return;
    Object.keys(K.settings || {}).forEach(function (k) { if (!S.settings[k]) S.settings[k] = K.settings[k]; });
    (K.budget || []).forEach(function (b) {
      var row = S.budget.filter(function (r) { return r.cat === b[0]; })[0];
      if (!row) { row = { id: uid(), cat: b[0], pct: 0, est: 0, actual: 0, paid: 0, notes: '' }; S.budget.push(row); }
      if (!Number(row.est)) row.est = b[1];
      if (!Number(row.actual)) row.actual = b[2];
      if (!row.notes) row.notes = b[3];
    });
    (K.vendors || []).forEach(function (v) {
      if (v[1] && S.vendors.some(function (x) { return x.name === v[1]; })) return;
      var used = function (x) { return x.name || Number(x.cost) || x.notes; };
      var same = S.vendors.filter(function (x) { return x.type === v[0]; });
      if (!v[1] && same.some(used)) return;
      var row = same.filter(function (x) { return !used(x); })[0];
      if (!row) { row = { id: uid(), type: v[0], name: '', contact: '', phone: '', cost: 0, deposit: 0, due: '', status: 'Researching', notes: '' }; S.vendors.push(row); }
      row.name = v[1]; row.contact = v[2]; row.phone = v[3]; row.cost = v[4]; row.status = v[5]; row.notes = v[6];
    });
    (K.dayof || []).forEach(function (d) {
      if (S.dayof.some(function (x) { return x.what === d[1]; })) return;
      S.dayof.push({ id: uid(), time: d[0], what: d[1], who: d[2], where: d[3] });
    });
    (K.dayofTimes || []).forEach(function (d) {
      S.dayof.forEach(function (x) { if (x.what === d[0] && x.time === d[1]) x.time = d[2]; });
    });
    if (S.dayof.some(function (x) { return x.what === 'Photographer arrives, getting ready photos'; }))
      S.dayof = S.dayof.filter(function (x) { return !(x.what === 'Photographer arrives' && x.who === 'Ethan Lowder'); });
    (K.dayofRemove || []).forEach(function (w) { S.dayof = S.dayof.filter(function (x) { return x.what !== w; }); });
    (K.addNotes || []).forEach(function (n) {
      var add = function (x) { if (String(x.notes || '').indexOf('2:00 PM') < 0 && String(x.notes || '').indexOf(n[2]) < 0) x.notes = (x.notes ? x.notes + ' ' : '') + n[2]; };
      S.vendors.forEach(function (x) { if (x.name === n[0]) add(x); });
      S.budget.forEach(function (x) { if (x.cat === n[1]) add(x); });
    });
    (K.done || []).forEach(function (t) { S.tasks.forEach(function (x) { if (x.text === t) x.done = true; }); });
    S.knownRev = rev;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- dates ----------
  function wdate() { return S.settings.date ? new Date(S.settings.date + 'T12:00:00') : null; }
  function daysLeft() { var d = wdate(); return d ? Math.ceil((d - new Date()) / 86400000) : null; }
  function fmt(d) { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function dueOf(t) {
    var d = wdate(); if (!d) return null;
    var x = new Date(d); x.setDate(x.getDate() - Math.round(t.m * 30.4)); return x;
  }

  // ---------- table definitions ----------
  var RSVP = ['Not invited yet', 'Invited', 'Yes', 'No', 'Maybe'];
  var STATUS = ['Researching', 'Contacted', 'Quoted', 'Booked', 'Paid in full'];
  var TABLES = {
    budget: {
      cols: [
        { k: 'cat', label: 'Category' }, { k: 'est', label: 'Planned', type: 'money' },
        { k: 'actual', label: 'Actual', type: 'money' }, { k: 'paid', label: 'Paid so far', type: 'money' }, { k: 'notes', label: 'Notes' }
      ],
      blank: function () { return { id: uid(), cat: '', pct: 0, est: 0, actual: 0, paid: 0, notes: '' }; }, add: 'Add a budget line'
    },
    guests: {
      cols: [
        { k: 'name', label: 'Name or household' }, { k: 'side', label: 'Side', cls: 'w-m' }, { k: 'party', label: 'Seats', type: 'int', cls: 'w-s' }, { k: 'tier', label: 'Priority', cls: 'w-s' },
        { k: 'rsvp', label: 'RSVP', type: 'select', opts: RSVP, cls: 'w-m' }, { k: 'meal', label: 'Meal or allergy' },
        { k: 'table', label: 'Table', cls: 'w-s' }, { k: 'notes', label: 'Notes' }
      ],
      blank: function () { return { id: uid(), name: '', side: '', party: 1, tier: '', rsvp: 'Not invited yet', meal: '', table: '', notes: '' }; }, add: 'Add a guest or household'
    },
    vendors: {
      cols: [
        { k: 'type', label: 'What', cls: 'w-m' }, { k: 'name', label: 'Business' }, { k: 'contact', label: 'Contact' }, { k: 'phone', label: 'Phone or email' },
        { k: 'cost', label: 'Total', type: 'money' }, { k: 'deposit', label: 'Paid', type: 'money' },
        { k: 'due', label: 'Balance due', type: 'date' }, { k: 'status', label: 'Status', type: 'select', opts: STATUS, cls: 'w-m' }, { k: 'notes', label: 'Notes' }
      ],
      blank: function () { return { id: uid(), type: '', name: '', contact: '', phone: '', cost: 0, deposit: 0, due: '', status: 'Researching', notes: '' }; }, add: 'Add a vendor'
    },
    dayof: {
      cols: [{ k: 'time', label: 'Time', type: 'time', cls: 'w-m' }, { k: 'what', label: 'What happens' }, { k: 'who', label: 'Who' }, { k: 'where', label: 'Where' }],
      blank: function () { return { id: uid(), time: '', what: '', who: '', where: '' }; }, add: 'Add a line'
    }
  };

  function cell(t, row, c) {
    var v = row[c.k], a = ' data-t="' + t + '" data-id="' + row.id + '" data-k="' + c.k + '"';
    if (c.type === 'select') return '<select' + a + '>' + c.opts.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
    if (c.type === 'money') return '<input inputmode="decimal"' + a + ' value="' + (num(v) ? esc(v) : '') + '" placeholder="0">';
    if (c.type === 'int') return '<input inputmode="numeric"' + a + ' value="' + esc(v) + '">';
    if (c.type === 'date' || c.type === 'time') return '<input type="' + c.type + '"' + a + ' value="' + esc(v) + '">';
    return '<input' + a + ' value="' + esc(v) + '">';
  }
  function table(t, foot) {
    var def = TABLES[t], rows = S[t];
    if (t === 'dayof') rows.sort(function (a, b) { return (a.time || '99') < (b.time || '99') ? -1 : 1; });
    var h = '<div class="wrap"><table><thead><tr>' + def.cols.map(function (c) { return '<th>' + c.label + '</th>'; }).join('') + '<th></th></tr></thead><tbody>';
    if (!rows.length) h += '<tr><td colspan="' + (def.cols.length + 1) + '" class="empty">Nothing here yet.</td></tr>';
    rows.forEach(function (r) {
      h += '<tr>' + def.cols.map(function (c) { return '<td class="' + (c.type === 'money' || c.type === 'int' ? 'num w-s ' : '') + (c.cls || '') + '">' + cell(t, r, c) + '</td>'; }).join('') +
        '<td class="w-x"><button class="del" data-del="' + t + '" data-id="' + r.id + '" title="Remove">&times;</button></td></tr>';
    });
    h += '</tbody>' + (foot ? '<tfoot id="foot-' + t + '">' + foot() + '</tfoot>' : '') + '</table></div>';
    return h + '<button class="btn" data-add="' + t + '">' + def.add + '</button>';
  }

  // ---------- numbers ----------
  function sum(arr, k) { return arr.reduce(function (a, r) { return a + num(r[k]); }, 0); }
  function stats() {
    var g = S.guests, seats = function (f) { return g.filter(f).reduce(function (a, r) { return a + (num(r.party) || 1); }, 0); };
    return {
      done: S.tasks.filter(function (t) { return t.done; }).length, total: S.tasks.length,
      planned: sum(S.budget, 'est'), actual: sum(S.budget, 'actual'), paid: sum(S.budget, 'paid'), budget: num(S.settings.budget),
      listed: seats(function () { return true; }), yes: seats(function (r) { return r.rsvp === 'Yes'; }), no: seats(function (r) { return r.rsvp === 'No'; }),
      waiting: seats(function (r) { return r.rsvp === 'Invited' || r.rsvp === 'Maybe'; }),
      booked: S.vendors.filter(function (v) { return v.status === 'Booked' || v.status === 'Paid in full'; }).length,
      owed: S.vendors.reduce(function (a, v) { return a + Math.max(0, num(v.cost) - num(v.deposit)); }, 0)
    };
  }
  function bar(part, whole) {
    var p = whole ? Math.min(100, part / whole * 100) : 0;
    return '<div class="bar"><i class="' + (whole && part > whole ? 'over' : '') + '" style="width:' + p + '%"></i></div>';
  }
  var foots = {
    budget: function () { var s = stats(); return '<tr><td>Total</td><td class="num">' + money(s.planned) + '</td><td class="num">' + money(s.actual) + '</td><td class="num">' + money(s.paid) + '</td><td colspan="2">' + (s.budget ? money(s.budget - Math.max(s.planned, s.actual)) + ' left of ' + money(s.budget) : 'Set the total budget in Settings') + '</td></tr>'; },
    vendors: function () { return '<tr><td colspan="4">Total</td><td class="num">' + money(sum(S.vendors, 'cost')) + '</td><td class="num">' + money(sum(S.vendors, 'deposit')) + '</td><td colspan="4">' + money(stats().owed) + ' still owed</td></tr>'; }
  };

  // ---------- views ----------
  var V = {};
  V.home = function () {
    var s = stats(), d = daysLeft(), st = S.settings;
    var next = S.tasks.filter(function (t) { return !t.done; }).sort(function (a, b) { return b.m - a.m; }).slice(0, 6);
    var h = '<div class="card hero">' + (d == null ? '<div class="big">Pick a date</div><div class="sub">Add your names, date and budget in <a href="#settings">Settings</a> and everything below fills in.</div>'
      : d >= 0 ? '<div class="big">' + d + '</div><div class="sub">days to go &middot; ' + fmt(wdate()) + (st.venue ? ' &middot; ' + esc(st.venue) : '') + '</div>'
        : '<div class="big">Married</div><div class="sub">' + fmt(wdate()) + '</div>') + '</div>';
    h += '<div class="grid">' +
      '<a class="card" href="#checklist" style="text-decoration:none;color:inherit"><div class="lab">Checklist</div><div class="big">' + s.done + ' / ' + s.total + '</div><div class="sub">tasks done</div>' + bar(s.done, s.total) + '</a>' +
      '<a class="card" href="#budget" style="text-decoration:none;color:inherit"><div class="lab">Budget</div><div class="big">' + money(Math.max(s.planned, s.actual)) + '</div><div class="sub">' + (s.budget ? 'of ' + money(s.budget) + ' &middot; ' + money(s.paid) + ' paid' : 'planned so far') + '</div>' + bar(Math.max(s.planned, s.actual), s.budget) + '</a>' +
      '<a class="card" href="#guests" style="text-decoration:none;color:inherit"><div class="lab">Guests</div><div class="big">' + s.yes + '</div><div class="sub">yes &middot; ' + s.waiting + ' waiting &middot; ' + s.listed + ' on the list</div>' + bar(s.yes, s.listed) + '</a>' +
      '<a class="card" href="#vendors" style="text-decoration:none;color:inherit"><div class="lab">Vendors</div><div class="big">' + s.booked + ' / ' + S.vendors.length + '</div><div class="sub">booked &middot; ' + money(s.owed) + ' still owed</div>' + bar(s.booked, S.vendors.length) + '</a></div>';
    h += '<h2>Next up</h2><div class="card" style="padding:4px 0">' + (next.length ? next.map(taskRow).join('') : '<div class="empty">Every task is checked off.</div>') + '</div>';
    return h;
  };
  function taskRow(t) {
    var due = dueOf(t), late = due && !t.done && due < new Date();
    return '<div class="task' + (t.done ? ' done' : '') + '"><input type="checkbox" data-task="' + t.id + '"' + (t.done ? ' checked' : '') + '><span class="t">' + esc(t.text) + '</span>' +
      (due ? '<span class="due' + (late ? ' late' : '') + '">' + (late ? 'Late &middot; ' : '') + fmt(due) + '</span>' : '') +
      '<button class="del" data-del="tasks" data-id="' + t.id + '" title="Remove">&times;</button></div>';
  }
  V.checklist = function () {
    var s = stats(), phases = [];
    S.tasks.forEach(function (t) { if (phases.indexOf(t.phase) < 0) phases.push(t.phase); });
    var h = '<h1>Checklist</h1><p class="lede">' + s.done + ' of ' + s.total + ' done. Due dates count back from the wedding date.</p>';
    phases.forEach(function (p) {
      var ts = S.tasks.filter(function (t) { return t.phase === p; }), dn = ts.filter(function (t) { return t.done; }).length;
      h += '<h2>' + esc(p) + '<small>' + dn + ' / ' + ts.length + '</small></h2><div class="card" style="padding:4px 0">' + ts.map(taskRow).join('') + '</div>';
    });
    h += '<div class="addrow"><input id="nt-text" placeholder="Add your own task"><select id="nt-phase">' + phases.map(function (p) { return '<option>' + esc(p) + '</option>'; }).join('') + '</select><button class="btn" id="nt-add">Add task</button></div>';
    return h;
  };
  V.budget = function () {
    var b = num(S.settings.budget);
    return '<h1>Budget</h1><p class="lede">Planned is what you expect to spend. Actual is the real quote or bill. Paid is what has left your account.</p>' +
      table('budget', foots.budget) + (b ? '<button class="btn ghost" id="fill-budget">Fill Planned from the ' + money(b) + ' total</button>' : '');
  };
  V.guests = function () {
    var s = stats(), tgt = num(S.settings.guestTarget);
    return '<h1>Guests</h1><p class="lede" id="guest-sum">' + guestSum() + '</p>' + table('guests') +
      '<button class="btn ghost" id="gimp">Import a guest list (CSV)</button><input type="file" id="gimpf" accept=".csv,text/csv" hidden> <span class="sub">Columns: Name, Seats, Priority. Names already on the list are skipped.</span>' +
      (tgt ? '<p class="lede" style="margin-top:12px">Guest target: ' + tgt + '. ' + (s.listed > tgt ? (s.listed - tgt) + ' over.' : (tgt - s.listed) + ' seats open.') + '</p>' : '');
  };
  function guestSum() { var s = stats(); return '<span class="pill">' + s.listed + ' on the list</span><span class="pill">' + s.yes + ' yes</span><span class="pill">' + s.no + ' no</span><span class="pill">' + s.waiting + ' waiting</span> One row per household. Seats is how many people that row brings.'; }
  V.vendors = function () { return '<h1>My Vendors</h1><p class="lede">Everyone you are paying, what they cost, and when the balance is due.</p>' + table('vendors', foots.vendors); };
  V.dayof = function () { return '<h1>Day Of</h1><p class="lede">The run of the day. The times are a starting template, change them to fit. Print this page for the wedding party and vendors.</p>' + table('dayof') + '<button class="btn ghost" onclick="window.print()">Print</button>'; };
  V.settings = function () {
    var st = S.settings, f = function (k, label, type, ph) { return '<div><label>' + label + '<input data-set="' + k + '" type="' + (type || 'text') + '" value="' + esc(st[k] || '') + '" placeholder="' + (ph || '') + '"></label></div>'; };
    return '<h1>Settings</h1><p class="lede">The basics. Everything else on the site keys off these.</p><div class="card"><div class="form">' +
      f('p1', 'First name') + f('p2', 'First name') + f('date', 'Wedding date', 'date') + f('venue', 'Venue') + f('city', 'City') +
      f('budget', 'Total budget', 'text', '0') + f('guestTarget', 'Guest target', 'text', '0') + '</div></div>' +
      '<h2>Backup and move</h2><div class="card"><p>Your plan is saved in this browser only. Download a backup, then load it on another phone or computer to carry it over.</p>' +
      '<button class="btn" id="exp">Download backup</button><button class="btn ghost" id="imp">Load a backup</button><input type="file" id="impf" accept=".json" hidden>' +
      '<button class="btn danger" id="reset">Start over</button></div>';
  };


  // ---------- vendor responses (js/responses.js, read only) ----------
  var RESP = window.RESPONSES || [];
  V.responses = function () {
    var h = '<h1>Vendor Responses</h1>';
    if (!RESP.length) return h + '<p class="lede">Vendors that have written back, with the price and the highlights.</p><div class="card empty">' + esc(window.RESPONSES_NOTE || 'No replies yet.') + '</div>';
    var rows = RESP.slice().sort(function (x, y) { return (x.total == null ? 1e12 : x.total) - (y.total == null ? 1e12 : y.total); });
    h += '<p class="lede">' + rows.length + ' vendor' + (rows.length === 1 ? ' has' : 's have') + ' written back. Lowest total first.' + (window.RESPONSES_DATE ? ' Updated ' + esc(window.RESPONSES_DATE) + '.' : '') + '</p><div class="dir">';
    return h + rows.map(function (r) {
      return '<div class="card vend"><div class="vh"><b>' + esc(r.name) + '</b><span class="city">' + esc(r.city || '') + '</span></div>' +
        '<div>' + (r.food ? '<span class="pill">' + esc(r.food) + '</span>' : '') + (r.available ? '<span class="pill alt">' + esc(r.available) + '</span>' : '') + '</div>' +
        (r.total != null ? '<div class="cmp">' + money(r.total) + ' <span>' + esc(r.basis || 'for about 150 guests') + '</span></div>' : '<div class="cmp none">No total yet</div>') +
        (r.price ? '<div class="price">' + esc(r.price) + '</div>' : '') +
        (r.fees ? '<div class="sub">Fees: ' + esc(r.fees) + '</div>' : '') +
        (r.notes ? '<div class="sub">' + esc(r.notes) + '</div>' : '') +
        (r.replied ? '<div class="sub">Replied ' + esc(r.replied) + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  };

  // ---------- render ----------
  var view = document.getElementById('view');
  function route() { var r = location.hash.replace('#', ''); return V[r] ? r : 'home'; }
  function header() {
    var st = S.settings, d = daysLeft();
    document.getElementById('hdr-names').textContent = st.p1 && st.p2 ? st.p1 + ' & ' + st.p2 : 'Our Wedding';
    document.getElementById('hdr-when').textContent = wdate() ? fmt(wdate()) + (st.city ? ' · ' + st.city : '') + (d >= 0 ? ' · ' + d + ' days' : '') : 'Set the date in Settings';
    document.title = (st.p1 && st.p2 ? st.p1 + ' & ' + st.p2 + ' · ' : '') + 'Wedding Planner';
  }
  function render() {
    var r = route(); view.innerHTML = V[r](); header();
    [].forEach.call(document.querySelectorAll('#nav a'), function (a) { a.className = a.getAttribute('href') === '#' + r ? 'on' : ''; });
  }
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

  // ---------- events ----------
  view.addEventListener('change', function (e) {
    var el = e.target, d = el.dataset;
    if (d.task) { var t = S.tasks.filter(function (x) { return x.id === d.task; })[0]; if (t) t.done = el.checked; save(); render(); return; }
    if (d.set) { S.settings[d.set] = (d.set === 'budget' || d.set === 'guestTarget') ? num(el.value) : el.value.trim(); save(); header(); return; }
    if (d.t) {
      var row = S[d.t].filter(function (x) { return x.id === d.id; })[0]; if (!row) return;
      var col = TABLES[d.t].cols.filter(function (c) { return c.k === d.k; })[0];
      row[d.k] = (col.type === 'money' || col.type === 'int') ? num(el.value) : el.value;
      save();
      if (d.t === 'dayof' && d.k === 'time') { render(); return; }
      var f = document.getElementById('foot-' + d.t); if (f) f.innerHTML = foots[d.t]();
      var gs = document.getElementById('guest-sum'); if (gs) gs.innerHTML = guestSum();
    }
  });
  view.addEventListener('click', function (e) {
    var el = e.target, d = el.dataset;
    if (d.add) { S[d.add].push(TABLES[d.add].blank()); save(); render(); var ins = view.querySelectorAll('tbody tr:last-child input'); if (ins[d.add === 'dayof' ? 1 : 0]) ins[0].focus(); return; }
    if (d.del) { S[d.del] = S[d.del].filter(function (x) { return x.id !== d.id; }); save(); render(); return; }
    if (el.id === 'nt-add') {
      var tx = document.getElementById('nt-text').value.trim(), ph = document.getElementById('nt-phase').value; if (!tx) return;
      var sib = S.tasks.filter(function (t) { return t.phase === ph; });
      S.tasks.push({ id: uid(), phase: ph, m: sib.length ? sib[sib.length - 1].m : 0, text: tx, done: false }); save(); render(); return;
    }
    if (el.id === 'fill-budget') {
      if (sum(S.budget, 'est') && !confirm('Replace the Planned column with the suggested split?')) return;
      var b = num(S.settings.budget); S.budget.forEach(function (r) { if (r.pct) r.est = Math.round(b * r.pct / 100 / 25) * 25; }); save(); render(); return;
    }
    if (el.id === 'exp') {
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
      a.download = 'wedding-plan-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); return;
    }
    if (el.id === 'gimp') { document.getElementById('gimpf').click(); return; }
    if (el.id === 'imp') { document.getElementById('impf').click(); return; }
    if (el.id === 'reset') { if (confirm('Erase everything on this device and start over?')) { S = fresh(); save(); render(); } return; }
  });
  function csvRows(t) {
    var rows = [], row = [], cur = '', q = false;
    t = t.replace(/^\uFEFF/, '');
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(cur); cur = ''; rows.push(row); row = []; }
      else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  view.addEventListener('change', function (e) {
    if (e.target.id !== 'gimpf' || !e.target.files[0]) return;
    var fr = new FileReader();
    fr.onload = function () {
      var rows = csvRows(String(fr.result)), have = {}, added = 0, skipped = 0;
      S.guests.forEach(function (g) { have[g.name.trim().toLowerCase()] = 1; });
      rows.forEach(function (r, i) {
        var name = (r[0] || '').trim(); if (!name || (i === 0 && /^name/i.test(name))) return;
        if (have[name.toLowerCase()]) { skipped++; return; }
        have[name.toLowerCase()] = 1;
        var g = TABLES.guests.blank(); g.name = name; g.party = num(r[1]) || 1; g.tier = (r[2] || '').trim();
        S.guests.push(g); added++;
      });
      save(); render(); alert(added + ' added' + (skipped ? ', ' + skipped + ' already on the list' : '') + '.');
    };
    fr.readAsText(e.target.files[0]);
  });
  view.addEventListener('change', function (e) {
    if (e.target.id !== 'impf' || !e.target.files[0]) return;
    var fr = new FileReader();
    fr.onload = function () {
      try { var j = JSON.parse(fr.result); if (!j.settings || !j.tasks) throw 0; S = Object.assign(fresh(), j); save(); location.hash = '#home'; render(); }
      catch (err) { alert('That file is not a wedding plan backup.'); }
    };
    fr.readAsText(e.target.files[0]);
  });


  render();
})();
