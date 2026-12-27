// 上の「日本語」「English」で切り替える。はじめはブラウザの言語に合わせる。このしくみが動かないときは、両方が続けて出る。
function show() {
  const chosen = location.hash === "#ja" || location.hash === "#en" ? location.hash.slice(1) : document.documentElement.lang;
  for (const one of document.querySelectorAll("article")) one.hidden = one.id !== chosen;
  for (const one of document.querySelectorAll(".languages a")) one.toggleAttribute("aria-current", one.lang === chosen);
  scrollTo(0, 0);
}
addEventListener("hashchange", show);
show();
