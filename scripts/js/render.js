/* Renders the dynamic, data-driven parts: requirements, stories, backlog, workflow stages, tracks, games. */
(function (P) {
  'use strict';
  var C = P.content, t = P.i18n.t;
  var state = { req: 'all', stage: 'all' };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function $(id) { return document.getElementById(id); }
  function safeLink(url, text, cls) {
    var a = el('a', cls, text);
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }
  function tags(list) {
    var ul = el('span', 'tags');
    list.forEach(function (x) { ul.appendChild(el('span', 'tag', x)); });
    return ul;
  }

  function chips(host, options, current, onPick) {
    var hadFocus = host.contains(document.activeElement);
    host.textContent = '';
    options.forEach(function (o) {
      var b = el('button', 'chip', o.label);
      b.type = 'button'; b.setAttribute('data-value', o.value);
      b.setAttribute('aria-pressed', String(o.value === current));
      b.addEventListener('click', function () { onPick(o.value); });
      host.appendChild(b);
    });
    if (hadFocus) { var f = host.querySelector('[data-value="' + current + '"]'); if (f) f.focus(); }
  }

  function requirements() {
    chips($('req-filter'), [
      { value: 'all', label: t('ui.all') }, { value: 'FR', label: t('req.fr') }, { value: 'NFR', label: t('req.nfr') }
    ], state.req, function (v) { state.req = v; requirements(); });

    var list = $('req-list'); list.textContent = '';
    var rows = [];
    C.fr.forEach(function (id, i) { rows.push({ kind: 'FR', id: id, text: t('req.frItems')[i] }); });
    C.nfr.forEach(function (id, i) { rows.push({ kind: 'NFR', id: id, text: t('req.nfrItems')[i] }); });
    rows.filter(function (r) { return state.req === 'all' || r.kind === state.req; }).forEach(function (r) {
      var li = el('li', 'req ' + r.kind.toLowerCase());
      li.appendChild(el('span', 'id', r.id));
      li.appendChild(el('span', 'req-text', r.text));
      var tr = el('span', 'trace'); tr.appendChild(el('span', 'trace-label', t('ui.tracesTo')));
      tr.appendChild(tags(C.trace[r.id])); li.appendChild(tr);
      list.appendChild(li);
    });
  }

  function stories() {
    var host = $('stories'); host.textContent = '';
    C.stories.forEach(function (s, i) {
      var d = el('details', 'card detail');
      var sm = el('summary'); sm.appendChild(el('span', 'id', s.id)); sm.appendChild(el('span', null, t('stories.items')[i]));
      d.appendChild(sm);
      d.appendChild(tags(s.refs));
      d.appendChild(el('p', 'mini', t('stories.acLabel')));
      var ul = el('ul', 'ac');
      s.ac.forEach(function (acId) {
        var li = el('li'); li.appendChild(el('span', 'id soft', acId));
        li.appendChild(el('span', null, t('stories.ac')[parseInt(acId.slice(3), 10) - 1]));
        ul.appendChild(li);
      });
      d.appendChild(ul); host.appendChild(d);
    });
  }

  function backlog() {
    var host = $('backlog'); host.textContent = '';
    t('backlog.iterations').forEach(function (name, n) {
      var card = el('article', 'card' + (n ? ' tone-lilac' : ''));
      card.appendChild(el('h4', null, name));
      var ul = el('ul', 'bl');
      C.backlog.forEach(function (b, i) {
        if (b.iter !== n) return;
        var li = el('li');
        li.appendChild(el('span', 'id', b.id));
        li.appendChild(el('span', null, t('backlog.items')[i]));
        li.appendChild(tags([t('ui.priority') + ' ' + b.p, b.us]));
        ul.appendChild(li);
      });
      card.appendChild(ul); host.appendChild(card);
    });
  }

  function stages() {
    var opts = [{ value: 'all', label: t('ui.all') }].concat(C.stages.map(function (s) {
      return { value: s.key, label: t('stages.items.' + s.key + '.n') };
    }));
    chips($('stage-filter'), opts, state.stage, function (v) { state.stage = v; stages(); });

    var host = $('stages'); host.textContent = '';
    C.stages.forEach(function (s) {
      if (state.stage !== 'all' && state.stage !== s.key) return;
      var base = 'stages.items.' + s.key;
      var d = el('details', 'card detail');
      if (state.stage !== 'all') d.open = true;
      d.appendChild(el('summary', null, t(base + '.n')));
      var dl = el('dl');
      dl.appendChild(el('dt', null, t('stages.decisionLabel'))); dl.appendChild(el('dd', null, t(base + '.d')));
      dl.appendChild(el('dt', null, t('stages.verifyLabel'))); dl.appendChild(el('dd', null, t(base + '.v')));
      dl.appendChild(el('dt', null, t('stages.refsLabel')));
      var dd = el('dd'); dd.appendChild(tags(s.refs)); dl.appendChild(dd);
      d.appendChild(dl); host.appendChild(d);
    });
  }

  function tracks() {
    var host = $('tracks'); host.textContent = '';
    C.tracks.forEach(function (tr, i) {
      var card = el('article', 'card' + (i === 1 ? ' tone-lilac' : i === 2 ? ' tone-mint' : ''));
      card.appendChild(el('h3', null, tr.title));
      card.appendChild(el('p', 'credit', t('ui.owner') + ': ' + tr.owner + (tr.via ? ' · ' + t('ui.via') + ' ' + tr.via : '')));
      card.appendChild(safeLink(tr.url, '▶ ' + t('ui.watch'), 'btn btn-soft'));
      host.appendChild(card);
    });
  }

  function games() {
    var host = $('games'); host.textContent = '';
    var tones = ['', ' tone-lilac', ' tone-mint', ''];
    C.games.forEach(function (g, i) {
      var card = el('article', 'card game' + tones[i]);
      card.appendChild(el('span', 'game-icon', '🎮'));
      card.appendChild(el('h3', null, g.title));
      card.appendChild(el('p', 'credit', '© ' + g.owner));
      var p = el('p', 'credit', t('ui.source') + ': '); p.appendChild(safeLink(g.url, g.src));
      card.appendChild(p); host.appendChild(card);
    });
  }

  function all() { requirements(); stories(); backlog(); stages(); tracks(); games(); }
  P.render = { all: all };
})(window.Portfolio);
