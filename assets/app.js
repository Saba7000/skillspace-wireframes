(function () {
  var state = { past: false, list: document.documentElement.hasAttribute('data-list'), company: false };
  var acts = { goPlanned: ['past', false], goPast: ['past', true], goList: ['list', true], goMonth: ['list', false], pickPerson: ['company', false], pickCompany: ['company', true] };
  function all(q) { return Array.prototype.slice.call(document.querySelectorAll(q)); }
  function draw() {
    var p = state.past, l = state.list, c = state.company;
    var v = { past: p, planned: !p, isList: !p && l, isMonth: !p && !l, listOn: l, monthOn: !l, company: c, person: !c };
    all('[data-if]').forEach(function (e) { e.toggleAttribute('data-off', !v[e.getAttribute('data-if')]); });
    all('[data-act]').forEach(function (e) {
      var on = v[e.getAttribute('data-on')];
      e.setAttribute('aria-pressed', on);
      e.style.background = on ? (e.getAttribute('data-act') === 'pickCompany' ? '#F1E3F4' : '#F7E64A') : 'transparent';
    });
  }
  draw();
  var toast = document.createElement('div'), timer;
  toast.className = 'wf-toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast);
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    var a = acts[b.getAttribute('data-act')];
    if (a) { state[a[0]] = a[1]; draw(); return; }
    if (b.hasAttribute('data-menu')) {
      var m = document.getElementById('wf-menu'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden); return;
    }
    toast.textContent = 'ეს ღილაკი ვაიერფრეიმში არ მოქმედებს.';
    clearTimeout(timer); timer = setTimeout(function () { toast.textContent = ''; }, 3000);
  });
})();
