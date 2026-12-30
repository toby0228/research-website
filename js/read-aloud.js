// "Read this page": reads the main content using the browser's built-in voices.
// Pausing stops at the current sentence and resuming repeats that sentence,
// because the browser's own pause is unreliable on some phones.
(() => {
  const $ = (id) => document.getElementById(id);
  const play = $("read-play"), stop = $("read-stop"), speed = $("read-speed");
  const label = $("read-label"), status = $("read-status");
  const synth = window.speechSynthesis;

  if (!synth || !window.SpeechSynthesisUtterance) {
    status.textContent = "Read aloud is not available in this browser. Your device's own screen reader or read-aloud feature may still work.";
    return;
  }
  $("reader").hidden = false;

  let state = "idle"; // idle, reading, paused
  let queue = [], position = 0;
  let run = 0; // increases on every start or stop, so late events from old speech are ignored
  let current, timer; // keeping a reference stops some browsers from dropping the speech early

  function collect() {
    const parts = [];
    for (const node of document.querySelectorAll("#main :is(h1, h2, h3, h4, p, time)")) {
      if (node.closest("[data-noread], [hidden], noscript, .links")) continue;
      const text = node.textContent.replace(/\s+/g, " ").trim();
      for (const sentence of text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?]|$)+/g) || []) {
        if (sentence.trim()) parts.push({ node, text: sentence.trim() });
      }
    }
    return parts;
  }

  function highlight(node) {
    document.querySelector(".reading")?.classList.remove("reading");
    node?.classList.add("reading");
  }

  function setState(next, message) {
    state = next;
    label.textContent = { idle: "Read this page", reading: "Pause", paused: "Resume" }[next];
    if (next === "idle" && document.activeElement === stop) play.focus();
    stop.hidden = next === "idle";
    status.textContent = message;
  }

  function silence() {
    run++;
    clearTimeout(timer);
    synth.cancel();
  }

  function finish(message) {
    silence();
    highlight(null);
    position = 0;
    setState("idle", message);
  }

  function speak() {
    if (position >= queue.length) return finish("Finished reading.");
    const id = run;
    const { node, text } = queue[position];
    const failed = () => finish("Read aloud could not start. This browser or device may not have a voice installed.");
    current = new SpeechSynthesisUtterance(text);
    current.lang = document.documentElement.lang;
    current.rate = Number(speed.value);
    current.onstart = () => { if (id === run) { clearTimeout(timer); highlight(node); } };
    current.onend = () => { if (id === run) { clearTimeout(timer); position++; speak(); } };
    current.onerror = () => { if (id === run) failed(); };
    clearTimeout(timer);
    timer = setTimeout(() => { if (id === run) failed(); }, 6000);
    synth.speak(current);
  }

  play.addEventListener("click", () => {
    if (state === "reading") {
      silence();
      setState("paused", "Paused.");
      return;
    }
    if (state === "idle") { queue = collect(); position = 0; }
    run++;
    setState("reading", "Reading aloud.");
    speak();
  });

  stop.addEventListener("click", () => finish("Stopped."));

  // A new speed takes effect right away by restarting the current sentence.
  speed.addEventListener("change", () => {
    if (state !== "reading") return;
    silence();
    const id = run;
    setTimeout(() => { if (id === run) speak(); }, 80);
  });

  window.addEventListener("pagehide", () => finish(""));
})();
