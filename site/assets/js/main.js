/* ==========================================================================
   众桐数智 · 官网交互脚本（无依赖）
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  /* ---------------- 1. 导航 / 进度条 / 移动端菜单 ---------------- */
  var nav = $('#nav');
  var scrollBar = $('#scrollBar');
  var toTop = $('#toTop');
  var menuBtn = $('#menuBtn');
  var mobileMenu = $('#mobileMenu');

  function onScroll() {
    var y = window.scrollY || doc.documentElement.scrollTop;
    var h = doc.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle('is-scrolled', y > 24);
    if (scrollBar) scrollBar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    if (toTop) toTop.hidden = y < 560;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    doc.body.classList.remove('no-scroll');
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      if (open) { closeMenu(); return; }
      menuBtn.setAttribute('aria-expanded', 'true');
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      doc.body.classList.add('no-scroll');
    });
    $$('a', mobileMenu).forEach(function (a) { a.addEventListener('click', closeMenu); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* 价值链动态图：用户偏好减少动效时，暂停 SVG 内的 SMIL 动画 */
  var orbitSvg = $('.orbit-svg');
  if (orbitSvg && reduceMotion && typeof orbitSvg.pauseAnimations === 'function') orbitSvg.pauseAnimations();

  /* ---------------- 2. 滚动显现 ---------------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); revealIO.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------- 3. 导航高亮（scrollspy） ---------------- */
  var navLinks = $$('.nav-links a');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var heroEl = $('#top');
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id === 'top' ? '' : en.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-current', id !== '' && a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    if (heroEl) spyIO.observe(heroEl);
    sections.forEach(function (s) { spyIO.observe(s); });
  }

  /* ---------------- 4. Hero 粒子网络画布 ---------------- */
  (function heroCanvas() {
    var canvas = $('#heroCanvas');
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var hero = canvas.parentElement;
    var W = 0, H = 0, dpr = 1, particles = [], raf = null, running = false;
    var mouse = { x: -9999, y: -9999 };
    var COLORS = ['138,220,110', '236,185,95', '190,235,150'];

    function resize() {
      var rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, rect.width); H = Math.max(1, rect.height);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function build() {
      var count = Math.round(Math.min(84, Math.max(34, (W * H) / 28000)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.32, vy: (Math.random() - 0.5) * 0.32,
          r: Math.random() * 1.5 + 0.6,
          c: COLORS[Math.random() < 0.74 ? 0 : (Math.random() < 0.55 ? 1 : 2)],
          a: Math.random() * 0.5 + 0.25
        });
      }
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      var maxD = Math.min(150, W * 0.16);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < maxD * maxD) {
            var alpha = (1 - Math.sqrt(d2) / maxD) * 0.26;
            ctx.strokeStyle = 'rgba(120,206,104,' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        // 鼠标附近的粒子高亮连线
        var mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        var md2 = mdx * mdx + mdy * mdy;
        if (md2 < 19600) {
          var ma = (1 - Math.sqrt(md2) / 140) * 0.42;
          ctx.strokeStyle = 'rgba(236,185,95,' + ma.toFixed(3) + ')';
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')';
        ctx.shadowColor = 'rgba(' + p.c + ',.85)'; ctx.shadowBlur = 7;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = null; }

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', function () { mouse.x = -9999; mouse.y = -9999; });

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    });
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) stop(); else if (isVisible) start();
    });

    var isVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        isVisible = entries[0].isIntersecting;
        if (isVisible) start(); else stop();
      }, { threshold: 0.02 }).observe(hero);
    }
    resize();
    start();
  })();

  /* ---------------- 5. Bento 卡片跟随光斑 ---------------- */
  if (!reduceMotion) {
    $$('.bento-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
  }

  /* ---------------- 6. 30 秒选型 ---------------- */
  var MATCHER = {
    train: {
      badge: '推荐方案 · 01',
      title: '算力租赁 · 按周期租用',
      text: '训练与微调看重显存、互联带宽与稳定性。建议按周期租用 GPU 集群，训练完成即释放；负载长期稳定后可转包月、包年或专属集群方案。',
      cta: '获取算力租赁报价',
      prefill: '算力租赁'
    },
    token: {
      badge: '推荐方案 · 02',
      title: 'Token 销售（可叠加算力租赁）',
      text: '应用上线、智能客服、内容生成等按调用量付费的场景，优先购买 Token 额度包，零硬件投入即可接入大模型。调用量增长后，再叠加专属算力优化成本。',
      cta: '咨询 Token 采购方案',
      prefill: 'Token 销售'
    },
    longterm: {
      badge: '推荐方案 · 03',
      title: '算力租赁 · 长期方案',
      text: '自建机房或长期稳定负载，适合包月、包年或专属集群方案；设备投入由投资方与租赁方渠道覆盖，我们负责选型与集成交付。',
      cta: '获取长期算力方案',
      prefill: '算力租赁'
    },
    invest: {
      badge: '推荐方案 · 04',
      title: 'A1 投资型租赁 · 算力金融',
      text: '以资金参与优质算力租赁项目：我们先拿租单、再组织资产与资金，只做强信用承租方与锁价结构，为投资方构建回报稳定、现金流可测的项目。',
      cta: '咨询算力投资合作',
      prefill: '算力投资合作'
    }
  };
  var matcherBtns = $$('.matcher-btn');
  var matcherResult = $('#matcherResult');
  var matcherTimer = null;
  if (matcherBtns.length && matcherResult) {
    matcherBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.classList.contains('is-active')) return;
        matcherBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        var data = MATCHER[btn.getAttribute('data-need')];
        if (!data) return;
        var apply = function () {
          $('.matcher-badge', matcherResult).textContent = data.badge;
          $('h4', matcherResult).textContent = data.title;
          $('p', matcherResult).textContent = data.text;
          var cta = $('.btn', matcherResult);
          cta.setAttribute('data-prefill', data.prefill);
          cta.innerHTML = data.cta + ' →';
          matcherResult.classList.remove('is-switching');
        };
        if (reduceMotion) { apply(); return; }
        matcherResult.classList.add('is-switching');
        clearTimeout(matcherTimer);
        matcherTimer = setTimeout(apply, 180);
      });
    });
  }

  /* ---------------- 7. 合作方向联动 ---------------- */
  var directionSel = $('#fDirection');
  var entryCards = $$('.entry-card');
  var form = $('#inquiryForm');

  function syncDirection(value, scrollToForm) {
    if (directionSel) directionSel.value = value;
    entryCards.forEach(function (c) { c.classList.toggle('is-active', c.getAttribute('data-prefill') === value); });
    if (scrollToForm && form) {
      var top = form.getBoundingClientRect().top + window.scrollY - (window.innerWidth > 640 ? 110 : 90);
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      var nameInput = $('#fName');
      if (nameInput) setTimeout(function () { nameInput.focus({ preventScroll: true }); }, reduceMotion ? 0 : 520);
    }
  }
  entryCards.forEach(function (card) {
    card.addEventListener('click', function () { syncDirection(card.getAttribute('data-prefill'), true); });
  });
  $$('[data-prefill]').forEach(function (el) {
    if (el.classList.contains('entry-card')) return;
    el.addEventListener('click', function () {
      var val = el.getAttribute('data-prefill');
      if (!directionSel) return;
      var exists = $$('option', directionSel).some(function (o) { return o.value === val; });
      if (exists) syncDirection(val, false);
    });
  });

  /* ---------------- 8. 表单：生成需求单 ---------------- */
  var resultBox = $('#formResult');
  var resultText = $('#resultText');
  var resultHint = $('#resultHint');
  var copyBtn = $('#copyBtn');
  var mailBtn = $('#mailBtn');
  var resetBtn = $('#resetBtn');
  var currentInquiry = '';

  function markInvalid(input, invalid) {
    var field = input.closest('.field');
    if (field) field.classList.toggle('is-invalid', invalid);
  }

  function validate() {
    var ok = true;
    [['#fName', 'name'], ['#fContact', 'contact']].forEach(function (pair) {
      var el = $(pair[0]);
      if (!el || !el.value.trim()) { markInvalid(el, true); ok = false; } else { markInvalid(el, false); }
    });
    if (directionSel && !directionSel.value) { markInvalid(directionSel, true); ok = false; } else if (directionSel) { markInvalid(directionSel, false); }
    if (!ok) {
      var first = $('.field.is-invalid input, .field.is-invalid select');
      if (first) first.focus();
    }
    return ok;
  }
  if (form) {
    $$('input, select, textarea', form).forEach(function (el) {
      el.addEventListener('input', function () { markInvalid(el, false); });
      el.addEventListener('change', function () { markInvalid(el, false); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.contact) || {};
      var data = {
        direction: directionSel.value,
        name: $('#fName').value.trim(),
        company: $('#fCompany').value.trim(),
        contact: $('#fContact').value.trim(),
        scale: $('#fBudget').value,
        message: $('#fMsg').value.trim()
      };
      var now = new Date();
      var stamp = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes());
      var lines = [
        '【众桐数智 · 合作需求单】',
        '合作方向：' + data.direction,
        '姓名：' + data.name,
        data.company ? '公司 / 团队：' + data.company : null,
        '联系方式：' + data.contact,
        '预算 / 规模：' + data.scale,
        data.message ? '需求描述：' + data.message : null,
        '提交时间：' + stamp
      ].filter(Boolean);
      currentInquiry = lines.join('\n');
      resultText.textContent = currentInquiry;

      var hasMail = !!(cfg.email && String(cfg.email).indexOf('@') > 0);
      if (hasMail) {
        var subject = '合作需求｜' + data.direction + '｜' + data.name + (data.company ? '（' + data.company + '）' : '');
        var mailto = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(currentInquiry);
        mailBtn.hidden = false;
        mailBtn.setAttribute('href', mailto);
        resultHint.textContent = '需求单已生成。点击"通过邮件发送"即可发送至 ' + cfg.email + '，也可复制后通过微信发给顾问。';
      } else {
        mailBtn.hidden = true;
        resultHint.textContent = '需求单已生成。请复制下方内容，发送给我们的商务顾问，我们将尽快与您联系。';
      }

      form.hidden = true;
      resultBox.hidden = false;
      try { localStorage.setItem('ztsz_last_inquiry', currentInquiry); } catch (err) { /* 忽略隐私模式下的存储异常 */ }
      resultBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function copyText(text, cb) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { cb(true); }, function () { cb(fallbackCopy(text)); });
    } else {
      cb(fallbackCopy(text));
    }
  }
  function fallbackCopy(text) {
    var ta = doc.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    doc.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
    doc.body.removeChild(ta);
    return ok;
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!currentInquiry) return;
      var original = copyBtn.textContent;
      copyText(currentInquiry, function (ok) {
        if (!ok) selectResultText();
        copyBtn.textContent = ok ? '已复制 ✓' : '复制失败，已选中文本，请按 Ctrl+C';
        setTimeout(function () { copyBtn.textContent = original; }, 2600);
      });
    });
  }
  function selectResultText() {
    if (!resultText) return;
    var range = doc.createRange();
    range.selectNodeContents(resultText);
    var sel = window.getSelection();
    if (sel) { sel.removeAllRanges(); sel.addRange(range); }
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      resultBox.hidden = true;
      form.hidden = false;
      form.reset();
      $$('.field', form).forEach(function (f) { f.classList.remove('is-invalid'); });
      syncDirection('算力租赁', false);
      form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }

  /* ---------------- 9. 渲染配置中的联系方式 ---------------- */
  (function renderContact() {
    var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.contact) || {};
    var box = $('#configContact');
    if (!box) return;
    var html = '';
    if (cfg.phone) {
      html += '<div class="info-row"><span class="info-label">商务电话</span><p><a href="tel:' + escAttr(cfg.phone) + '">' + escHtml(cfg.phone) + '</a></p></div>';
    }
    if (Array.isArray(cfg.offices)) {
      cfg.offices.forEach(function (office) {
        var contacts = Array.isArray(office.contacts) ? office.contacts : [];
        if (!contacts.length) return;
        var lines = contacts.map(function (c) {
          var tel = c.phone ? '<a class="contact-tel" href="tel:' + escAttr(c.phone) + '">' + escHtml(c.phone) + '</a>' : '';
          return (c.name ? '<b class="office-name">' + escHtml(c.name) + '</b>' : '') + tel;
        }).join('<br />');
        html += '<div class="info-row"><span class="info-label">' + escHtml(office.name || '联系人') + ' · 联系人</span><p>' + lines + '</p></div>';
      });
    }
    if (cfg.email) {
      html += '<div class="info-row"><span class="info-label">商务邮箱</span><p><a href="mailto:' + escAttr(cfg.email) + '">' + escHtml(cfg.email) + '</a></p></div>';
    }
    if (cfg.wechat) {
      html += '<div class="info-row"><span class="info-label">商务微信</span><p>' + escHtml(cfg.wechat) + '</p></div>';
    }
    if (html) { box.innerHTML = html; box.hidden = false; }
  })();
  function escHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function escAttr(s) { return escHtml(s).replace(/\s/g, ''); }
})();
