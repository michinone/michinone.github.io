// 招待の中身は、URLの # より後ろに入っている。# より後ろは、ブラウザがサーバーに送らない。
// このページは中身を読み解かず、そのままアプリに渡すだけにする。
const invitation = location.hash.slice(1);
const isValid = /^[A-Za-z0-9_-]{20,2000}$/.test(invitation);
document.getElementById("invitation").hidden = !isValid;
document.getElementById("broken").hidden = isValid;
if (isValid) {
  document.getElementById("open").href = "michinone://invite#" + invitation;
  const isApple = /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  document.getElementById("open").hidden = !isApple;
  document.getElementById("other").hidden = isApple;
}
