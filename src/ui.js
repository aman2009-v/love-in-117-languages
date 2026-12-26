const $ = (id) => document.getElementById(id);

export function updateUI(t, snap, duration, extra) {
  $("sent").textContent = snap.sentenceCount.toLocaleString("en-US");
  $("langs").textContent = String(snap.languageCount);

  // phase chips: reached = on, latest reached = now
  const chips = [...document.querySelectorAll("#chips span")];
  let cur = -1;
  chips.forEach((c, i) => { const on = t >= parseFloat(c.dataset.from); c.classList.toggle("on", on); if (on) cur = i; });
  chips.forEach((c, i) => c.classList.toggle("now", i === cur));

  const s = Math.floor(Math.min(t, duration));
  $("timer").textContent = `00:${String(s).padStart(2, "0")}`;
  $("progress").style.width = `${Math.min(100, (t / duration) * 100)}%`;

  // quote
  const q = extra.quote;
  $("quote").style.opacity = q.toFixed(3);
  $("quote").style.transform = `translateY(${(1 - q) * 10}px)`;

  // language spotlight card
  const spot = $("spot");
  if (extra.spot && extra.spot.alpha > 0.001) {
    if ($("spotLang").textContent !== extra.spot.name) {
      $("spotLang").textContent = extra.spot.name;
      $("spotNative").textContent = extra.spot.phrase;
      $("spotNative").style.fontFamily = extra.spot.fontFamily;
      $("spotNative").dir = extra.spot.rtl ? "rtl" : "ltr";
    }
    spot.style.opacity = extra.spot.alpha.toFixed(3);
    spot.style.transform = `translateY(${(1 - extra.spot.alpha) * 12}px)`;
  } else spot.style.opacity = "0";
}
