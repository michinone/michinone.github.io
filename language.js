// 日本語で使っている人には日本語、それ以外の人には英語で出す。英語は data-en に書く。
if (!/^ja\b/i.test(navigator.language)) {
  document.documentElement.lang = "en";
  for (const one of document.querySelectorAll("[data-en]")) one.textContent = one.dataset.en;
}
