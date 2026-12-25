// Tarayıcının Geri tuşu: bina > kat > daire > oda, her seviyeye bir kayıt. Fotoğraf değiştirmek aynı kaydı kullanır.
// Üstte açılan pencereler (film, 3B tur, oda kartı, Q Asist) "+" kaydıdır; Geri önce onları kapatır.
(() => {
  const kok = () => location.pathname + location.search, ust = "+", girisMi = h => /^(#giris)?$/.test(h);
  const sira = h => h === ust ? 9 : girisMi(h) ? 0 : /^#daire-\d+\//.test(h) ? 5 : /^#daire/.test(h) ? 4 : /^#kat/.test(h) ? 3 : /^#bina\//.test(h) ? 2 : 1;
  let S = [], P = [], bek = 0, sirada = [], ciz = () => {}, cizili = null;
  const son = () => S.findLast(x => x !== ust) ?? "", yaz = f => { const h = son(); history[f]({ s: S }, "", girisMi(h) ? kok() : h); };
  const cizBak = geri => { const h = location.hash; if (h === cizili) return; cizili = h; ciz(geri); };
  const pencere = () => { const n = S.filter(x => x === ust).length; while (P.length > n) P.pop().kapat(); };
  const bitti = () => { clearTimeout(bek); bek = 0; const f = sirada.shift(); f?.(); if (!bek && sirada.length) bitti(); };
  const sirala = f => bek ? sirada.push(f) : f();
  function uygula(t) {
    const f = S.length - t.length; S = t; pencere();
    if (f > 0) { bek = setTimeout(() => { yaz("replaceState"); cizBak(); bitti(); }, 1500); history.go(-f); return; }
    yaz(f < 0 ? "pushState" : "replaceState"); cizBak();
  }
  const git = h => sirala(() => { const r = sira(h), i = S.findIndex(x => sira(x) >= r); uygula([...(i < 0 ? S : S.slice(0, i)), h]); });
  // pencere açıldı: dönen işlev, pencere kendi düğmesiyle kapanınca çağrılır
  function ac(kapat) {
    const p = { kapat }; sirala(() => { if (p.bitti) return; P.push(p); uygula([...S, ust]); });
    return () => { if (p.bitti) return; p.bitti = 1; sirala(() => { const i = P.indexOf(p); if (i < 0) return; P.splice(i, 1); const j = S.lastIndexOf(ust); uygula(S.filter((_, k) => k !== j)); }); };
  }
  addEventListener("popstate", e => {
    const s = e.state?.s;
    if (bek) { yaz("replaceState"); cizBak(); return bitti(); }
    if (!s) { S = [...S.filter(x => x !== ust), location.hash]; pencere(); yaz("replaceState"); return cizBak(); }   // elle yazılan adres
    S = s; pencere(); if (S.filter(x => x === ust).length > P.length) return history.go(-1);                        // kapanmış pencerenin kaydı
    cizBak(true);
  });
  addEventListener("click", e => {
    const a = e.target.closest?.('a[href^="#"]'), h = a?.getAttribute("href");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || !/^#(giris|bina|kat-|daire-|cevre)/.test(h)) return; e.preventDefault(); git(h);
  });
  window.Gecmis = { git, ac, basla(f) { ciz = f; S = history.state?.s || [location.hash]; if (S.at(-1) === ust) return void (cizBak(), history.go(-1)); yaz("replaceState"); cizBak(); } };
})();
