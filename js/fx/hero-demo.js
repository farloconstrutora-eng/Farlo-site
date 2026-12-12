/* FARLO — js/fx/hero-demo.js (etapa 3): movimento do topo da home (site + sistema).
   O HTML (.hero-demo[data-fx="hero-demo"]) já vem no estado final, que é o que fica sem JS e com
   movimento reduzido. Aqui ele vira uma cena em loop calmo (~11 s), só com transform e opacity:
   1. o estado final fica parado um instante; a cena "volta" (mensagem, seta e pedido novo saem);
   2. o site no celular rola e alguém toca em "Pedir pelo WhatsApp";
   3. a mensagem da Marina chega, aparece "Virou pedido", o #0128 entra no topo do painel
      (os outros pedidos descem) e o estoque cai de data-hd-from para data-hd-to;
   4. segura no estado final e recomeça.
   Pausa fora da tela (ScrollTrigger) e quando a aba some (ticker do GSAP). Com movimento reduzido
   o fx.js não chama init, então nada roda. */
(window.FX = window.FX || {}).add && FX.add("hero-demo", {
  order: 12,
  init: function () {
    var stage = FX.qs('[data-fx="hero-demo"]');
    if (!stage) return;
    var q = function (k) { return FX.qs('[data-hd="' + k + '"]', stage); };
    var chat = q("chat"), flow = q("flow"), fresh = q("order-new"), count = q("stock-count");
    var site = q("site-scroll"), phone = q("phone");
    var rows = FX.qsa('[data-hd="order"]', stage);
    var screen = phone && FX.qs(".hd-phone__screen", phone);
    var cta = site && FX.qs(".hd-site__cta", site);
    if (!chat || !flow || !fresh || !count) return;

    var from = parseInt(count.getAttribute("data-hd-from"), 10);
    var to = parseInt(count.getAttribute("data-hd-to"), 10);
    var finalText = count.textContent;
    if (isNaN(from) || isNaN(to)) { from = to = NaN; }
    var stock = { n: from };
    var paint = function () { if (!isNaN(stock.n)) count.textContent = String(Math.round(stock.n)); };

    /* quanto os pedidos antigos sobem para tapar a vaga do #0128, e quanto o site rola */
    var shift = function () {
      return rows.length ? rows[0].getBoundingClientRect().top - fresh.getBoundingClientRect().top : 0;
    };
    var scrollBy = function () {
      if (!site || !screen) return 0;
      var extra = site.scrollHeight - screen.clientHeight;
      return -Math.max(extra, screen.clientHeight * 0.22);
    };

    var touched = [chat, flow, fresh, count].concat(rows, site ? [site] : [], cta ? [cta] : []);
    var tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power3.out" } });

    /* 1. segura o estado final e desmonta a cena */
    tl.addLabel("out", 2.2)
      .to([chat, flow], { autoAlpha: 0, y: 10, duration: 0.45, ease: "power2.in", stagger: 0.05 }, "out")
      .to(fresh, { autoAlpha: 0, x: 12, duration: 0.4, ease: "power2.in" }, "out+=0.1")
      .to(rows, { y: function () { return -shift(); }, duration: 0.55, ease: "power2.inOut" }, "out+=0.35")
      .to(count, { autoAlpha: 0, duration: 0.2 }, "out+=0.35")
      .call(function () { stock.n = from; paint(); }, null, "out+=0.56")
      .to(count, { autoAlpha: 1, duration: 0.25 }, "out+=0.58");

    /* 2. o site no celular rola, volta e o botão de WhatsApp é tocado */
    if (site) {
      tl.addLabel("site", "out+=1.1")
        .to(site, { y: scrollBy, duration: 1.3, ease: "power2.inOut" }, "site")
        .to(site, { y: 0, duration: 0.9, ease: "power2.inOut" }, "site+=1.7");
      if (cta) {
        tl.to(cta, { scale: 0.9, duration: 0.14, ease: "power2.in" }, "site+=2.75")
          .to(cta, { scale: 1, duration: 0.5, ease: "back.out(3)" }, "site+=2.89");
      }
    } else {
      tl.addLabel("site", "out+=0.6");
    }

    /* 3. mensagem chega, vira pedido, painel e estoque atualizam */
    tl.addLabel("in", site ? "site+=3.1" : "site")
      .fromTo(chat, { autoAlpha: 0, y: 18, scale: 0.94, transformOrigin: "0% 100%" },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, "in")
      .fromTo(flow, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45, immediateRender: false }, "in+=0.85")
      .to(rows, { y: 0, duration: 0.6, ease: "power3.inOut" }, "in+=1.25")
      .fromTo(fresh, { autoAlpha: 0, x: 0, y: -10, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, immediateRender: false }, "in+=1.5");
    if (!isNaN(from)) {
      tl.to(stock, { n: to, duration: 0.7, ease: "steps(" + Math.max(1, Math.abs(from - to)) + ")", onUpdate: paint }, "in+=1.85")
        .fromTo(count, { scale: 1 }, { scale: 1.18, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "100% 50%", immediateRender: false }, "in+=1.85");
    }

    /* 4. segura no final antes de recomeçar */
    tl.to({}, { duration: 2.6 });

    /* começa depois do loader e só anda com o topo na tela */
    var visible = true, ready = false;
    var sync = function () { if (ready && visible) tl.play(); else tl.pause(); };
    var st = ScrollTrigger.create({
      trigger: stage, start: "top bottom", end: "bottom top",
      onToggle: function (self) { visible = self.isActive; sync(); }
    });
    visible = st.isActive;
    var offReady = FX.onReady(function () { ready = true; sync(); });
    var onRefresh = function () { tl.invalidate(); };
    ScrollTrigger.addEventListener("refreshInit", onRefresh);

    return function () {
      offReady();
      ScrollTrigger.removeEventListener("refreshInit", onRefresh);
      st.kill();
      tl.kill();
      gsap.set(touched, { clearProps: "transform,opacity,visibility" });
      count.textContent = finalText;
    };
  }
});
