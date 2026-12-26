// Shared by the editor and standalone cards. Keep this function self-contained:
// export embeds its source so playback needs no server or external libraries.
function mountPlayer(state, I18N, escapeHtml, standalone) {
  "use strict";
  const el = { body: document.body };
  document.querySelectorAll("[id]").forEach(node => { el[node.id] = node; });
  if (standalone) el.body.dataset.layout = state.layout;

  // Fit decorative paper to the frame without stretching its corner motifs.
  // The extra space comes from the quiet bands either side of the centre.
  function fitPaper(image) {
    if (!image) return;
    const sheet = document.createElement("canvas");
    sheet.className = image.className;
    sheet.setAttribute("aria-hidden", "true");
    image.after(sheet);
    function draw() {
      const sw = image.naturalWidth, sh = image.naturalHeight;
      const width = image.clientWidth, height = image.clientHeight;
      if (!sw || !sh || !width || !height) return;
      const ratio = Math.min(devicePixelRatio || 1, 1.5, 1760 / Math.max(width, height));
      const w = sheet.width = Math.round(width * ratio);
      const h = sheet.height = Math.round(height * ratio);
      const ctx = sheet.getContext("2d");
      const scale = Math.min(w / sw, h / sh);
      const cuts = (src, dst) => {
        if (Math.abs(src * scale - dst) < 2) return [[0,0], [src,dst]];
        const centre = ["starlit-pair", "seaside-vow", "marquee"].includes(state.theme);
        const slices = centre ? [0, .24, .39, .61, .76, 1] : [0, .32, .68, 1];
        return slices.map(f => {
          const anchor = f < .35 ? 0 : f > .65 ? 1 : .5;
          return [Math.round(f * src), Math.round(anchor * dst + (f - anchor) * src * scale)];
        });
      };
      const xs = cuts(sw, w), ys = cuts(sh, h);
      for (let i = 1; i < xs.length; i++) {
        for (let j = 1; j < ys.length; j++) {
          const [sx,x] = xs[i-1], [sy,y] = ys[j-1];
          ctx.drawImage(image, sx, sy, xs[i][0]-sx, ys[j][0]-sy, x, y, xs[i][1]-x, ys[j][1]-y);
        }
      }
    }
    image.addEventListener("load", draw);
    new ResizeObserver(draw).observe(image);
    draw();
  }
  fitPaper(el.playerBgImg);
  fitPaper(el.previewBgImg);

  const Music = (() => {
    let ctx = null, playing = false, timer = null, step = 0;

    const TRACKS = {
      jingle: {
        tempo: 420,
        wave: "triangle",
        gain: 0.048,
        // Warm delicate music-box Jingle Bells motif
        notes: [
          659.25, 659.25, 659.25, 0, 659.25, 659.25, 659.25, 0,
          659.25, 783.99, 523.25, 587.33, 659.25, 0, 0, 0,
          698.46, 698.46, 698.46, 698.46, 698.46, 659.25, 659.25, 659.25,
          659.25, 587.33, 587.33, 659.25, 587.33, 0, 783.99, 0,
        ],
      },
      box: {
        tempo: 660,
        wave: "sine",
        gain: 0.052,
        notes: [
          261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 392.0,
          440.0, 523.25, 392.0, 329.63, 293.66, 329.63, 392.0, 261.63,
          392.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 329.63,
          293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63, 0,
        ],
      },
      piano: {
        tempo: 880,
        wave: "sine",
        gain: 0.05,
        notes: [
          261.63, 392.0, 493.88, 392.0, 220.0, 329.63, 440.0, 329.63,
          174.61, 261.63, 349.23, 261.63, 196.0, 293.66, 392.0, 293.66,
        ],
      },
    };

    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playNote(freq, cfg) {
      if (!freq || !ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(cfg.gain, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.4);
    }

    function syncUI() {
      const t = I18N[state.lang];
      [el.musicBtn, el.playerMusicBtn].forEach((b) => {
        if (!b) return;
        b.setAttribute("aria-pressed", String(playing));
        b.setAttribute("aria-label", playing ? t.musicOn : t.musicOff);
        const lbl = b.querySelector(".btn-label");
        if (lbl) lbl.textContent = playing ? t.musicOn : t.musicOff;
      });
    }

    function stop() {
      playing = false;
      clearInterval(timer);
      timer = null;
      syncUI();
    }

    function start() {
      if (state.track === "off") return;
      if (!ensure()) return;
      stop();
      playing = true;
      const cfg = TRACKS[state.track] || TRACKS.jingle;
      step = 0;
      playNote(cfg.notes[step % cfg.notes.length], cfg);
      step++;
      timer = setInterval(() => {
        if (!playing) return;
        const c = TRACKS[state.track];
        if (!c) { stop(); return; }
        playNote(c.notes[step % c.notes.length], c);
        step++;
      }, cfg.tempo);
      syncUI();
    }

    function toggle() {
      if (playing) stop();
      else {
        if (state.track === "off") { if (standalone) return; state.track = "jingle"; el.musicSelect.value = "jingle"; }
        start();
      }
    }

    function restartIfPlaying() {
      if (state.track === "off") stop();
      else if (playing) start();
    }

    return { toggle, syncUI, restartIfPlaying };
  })();


  // A single low-resolution layer below the photographs and text. Positions
  // are normalized to the viewport, so rotation doesn't reset the scene.
  const canvas = el.ambientCanvas;
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  const heart = new Path2D("M0 6 C-14 -3 -4 -10 0 -5 C4 -10 14 -3 0 6Z");
  const petal = new Path2D("M-5 3 Q-9 -5 -1 -7 Q5 -8 7 -4 Q8 3 0 6 Q-3 6 -5 3Z");
  const wing = new Path2D("M0 0 C5 -13 16 -10 9 0 C14 5 6 10 0 2Z");
  const flare = new Path2D("M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9Z");
  const colors = ["#dc6051", "#168e93", "#eeab2f", "#986aba", "#d46da0"];
  let frame = 0, last = 0, elapsed = 0, w, h, dark;
  const fract = x => x - Math.floor(x);
  const particles = Array.from({ length: 64 }, (_, i) => ({
    x: fract(i * .754878 + .035), y: fract(i * .56984 + .12),
    phase: i * 2.4, scale: .6 + .7 * fract(i * .427),
  }));
  function oval(x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, tau);
    if (color) { ctx.fillStyle = color; ctx.fill(); }
    else ctx.stroke();
  }
  function landscape(time, mode) {
    const sky = mode === "aurora";
    const layers = sky ? 6 : 4;
    for (let j = 0; j < layers; j++) {
      ctx.beginPath();
      const base = sky ? h * .09 : h * .93;
      for (let x = 0; x <= w + 8; x += 8) {
        const a = x / w * tau;
        const y = base + h * (sky
          ? .04 * Math.sin(1.4*a + time*.55 + j*.18) + .02 * Math.cos(2.8*a - time*.4) + .009*j
          : .009 * Math.sin(2*a + time + j) + .008 * Math.cos(4*a - time*.8) + .013*j);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = sky ? ["#45ffd7","#71edaa","#be9dff"][j%3] : "#fff3ca";
      ctx.lineWidth = sky ? h * .03 : 1.5;
      ctx.globalAlpha = sky ? .07 : .55;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function fireworks(t) {
    for (let i = 0; i < 4; i++) {
      const k = fract(t / 4.5 + i * .25);
      if (k > .64) continue;
      const x = w * [.16, .87, .8, .1][i], y = h * [.26, .69, .18, .73][i];
      const r = Math.min(w,h) * .19 * (1 - Math.exp(-k*5));
      ctx.save();
      ctx.globalAlpha = .95 * (1 - k/.64);
      ctx.lineWidth = 1.6;
      for (let j = 0; j < 28; j++) {
        const a = j*tau/28, radius = r * (j%2 ? .76 : 1);
        const dx = Math.cos(a)*radius, dy = Math.sin(a)*radius;
        ctx.strokeStyle = j%3 ? "#ffcc71" : "#fff7c4";
        ctx.beginPath();
        ctx.moveTo(x+dx*.77, y+dy*.77+k*k*65);
        ctx.lineTo(x+dx, y+dy+k*k*80);
        ctx.stroke();
        oval(x+dx, y+dy+k*k*80, 1.5, 1.5, "#fff6d1");
      }
      ctx.restore();
    }
  }

  function paint(t) {
    const mode = state.activeEffect;
    ctx.clearRect(0,0,w,h);
    if (mode === "fireworks") { fireworks(t); return; }
    if (mode === "aurora" || mode === "waves") landscape(t,mode);
    const count = ({ snow: 60, gold: 58, embers: 38, ripples: 8, butterflies: 9,
      blossom: 15, lanterns: 14, stars: 42, lights: 26, diamonds: 26 })[mode] || 32;
    const limit = w < 620 ? Math.ceil(count * .64) : count;
    const gold = dark ? "#ffdf9e" : "#ae681e";
    for (let i = 0; i < limit; i++) {
      const {x, y, phase, scale} = particles[i];
      const wave = Math.sin(t * 1.2 + phase), beat = .5 + .5 * wave;
      const falling = ["confetti","snow","petals","roses","leaves","blossom"].includes(mode);
      const speed = mode === "confetti" ? .105 : mode === "snow" ? .067 : .044;
      let px = w*x + wave*13;
      let py = fract(y + (falling ? 1 : -1)*t*speed*scale) * (h+40)-20;
      if (mode === "lights" || mode === "ripples" || mode === "sparkles" || mode === "stars") {
        px = w*x; py = h*y;
      }
      if (mode === "waves") py = h*(.9+.1*y)+wave*4;
      if (mode === "aurora") py = h*y*.34;
      if (mode === "diamonds") {
        px = (i % 2 ? (1-x*.12) : x*.12) * w;
        py = h*fract(y-t*.012);
      }
      const edge = Math.min(px/w,1-px/w,py/h,1-py/h);
      ctx.save();
      ctx.translate(px,py);
      const s = scale * (w < 620 ? .83 : 1.1);
      ctx.scale(s,s);
      ctx.globalAlpha = edge > .23 ? .14 : .72;
      ctx.fillStyle = ctx.strokeStyle = gold;
      switch (mode) {
        case "snow":
          if (i % 4) oval(0,0,2,2,"#fff");
          else {
            ctx.rotate(t*.35+phase);
            ctx.strokeStyle = "#fff";
            ctx.beginPath();
            for(let j=0;j<6;j++) {
              ctx.rotate(tau/6); ctx.moveTo(0,0); ctx.lineTo(0,-8);
              ctx.moveTo(-2,-5); ctx.lineTo(0,-3); ctx.lineTo(2,-5);
            }
            ctx.stroke();
          }
          break;
        case "lights":
          ctx.globalAlpha *= .32+.68*beat;
          oval(0,0,12,12,"#ffd37630"); oval(0,0,7,7,"#ffb83755"); oval(0,0,3,3,"#fff9c5");
          break;
        case "confetti":
          ctx.rotate(t*1.6+phase); ctx.scale(1,wave);
          ctx.fillStyle=colors[i%5]; ctx.fillRect(-2,-5,4,10);
          break;
        case "leaves":
          ctx.rotate(t*.58 + phase); oval(0,0,4,10,i%2 ? "#a1743a" : "#717b48");
          ctx.strokeStyle="#fff1ba"; ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,11);ctx.stroke();
          break;
        case "lanterns":
          ctx.rotate(wave*.12);
          oval(0,0,14,17,"#ff992220");
          ctx.fillStyle="#ffae4f";ctx.fillRect(-5,-8,10,15);
          oval(0,-8,5,2,"#ffd68d");oval(0,6,4,2,"#fff2ae");
          break;
        case "blossom":
          ctx.rotate(t*.4);
          for(let j=0;j<5;j++){ctx.rotate(tau/5);oval(1,-5,3,5,"#fffdf1");}
          oval(0,0,2.6,2.6,"#edaa33"); break;
        case "petals":
          ctx.rotate(t*.65+phase);oval(0,0,3,7,i%2?"#e78d99":"#ffbbb4"); break;
        case "hearts":
          ctx.rotate(wave*.25);ctx.scale(.75+beat*.3,.75+beat*.3);
          ctx.fillStyle = i%2 ? "#be3a46" : "#d38374";ctx.fill(heart);break;
        case "roses":
          ctx.rotate(t*.65+phase);ctx.scale(Math.cos(t+phase),1);
          ctx.fillStyle = i%2 ? "#bf4559" : "#e78998";ctx.fill(petal);break;
        case "stars": {
          const k=fract(t*.21+y);
          if (i%7===0 && k<.22) {
            ctx.translate(-k*w,k*h*.48);
            ctx.rotate(-.5);ctx.fillStyle="#fff";ctx.fill(flare);
            const tail=ctx.createLinearGradient(0,0,95,0);
            tail.addColorStop(0,"#f9e8be");tail.addColorStop(1,"#ffedb200");
            ctx.fillStyle=tail;ctx.fillRect(0,-1,95,2);
          } else oval(0,0,.4+beat*1.6,.4+beat*1.6,"#fff4ca");
          break;
        }
        case "ripples": {
          const k=fract(t*.22+phase);
          ctx.globalAlpha *= Math.sin(k*Math.PI);
          ctx.strokeStyle="#498d88";oval(0,0,64*k,33*k);
          ctx.strokeStyle="#fff";oval(0,1,52*k,26*k);break;
        }
        case "sparkles":
          ctx.rotate(phase+t*.21);ctx.scale(beat,beat);ctx.fill(flare);break;
        case "embers":
          ctx.rotate(.4+wave*.3);oval(0,0,1.6,3.5,"#ffc662");break;
        case "diamonds":
          ctx.rotate(Math.PI/4);ctx.globalAlpha *= .3+beat*.7;
          ctx.strokeRect(-5,-5,10,10);ctx.fillRect(-2,-2,4,4);break;
        case "bubbles":
          ctx.strokeStyle="#fff";oval(0,0,10,10);oval(-4,-4,2,2,"#fff");break;
        case "butterflies":
          ctx.rotate(.5*wave);ctx.scale(.3+.7*Math.abs(Math.sin(t*4+phase)),1);
          ctx.fillStyle=i%2?"#2d6c9b":"#e78814";
          ctx.fill(wing);ctx.scale(-1,1);ctx.fill(wing);break;
        default:
          ctx.globalAlpha *= .3+.7*beat;
          oval(0,0,2,2,mode === "gold" ? gold : "#fff7d2");
      }
      ctx.restore();
    }
  }

  function tick(now) {
    if (now - last >= 33) {
      elapsed += Math.min(.08,(now-last)/1000);
      last = now;
      paint(elapsed);
    }
    frame = requestAnimationFrame(tick);
  }
  function syncEffects() {
    cancelAnimationFrame(frame);
    if (el.storyPlayer.classList.contains("hidden") || document.hidden) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.5, 1500 / Math.max(innerWidth,innerHeight));
    w = innerWidth; h = innerHeight;
    canvas.width = Math.round(w*ratio); canvas.height = Math.round(h*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    if (reduced.matches || state.activeEffect === "none") return;
    dark = getComputedStyle(el.storyPlayer).getPropertyValue("--dark").trim() === "1";
    paint(elapsed);
    last = performance.now();
    if (!state.paused && el.lightbox.classList.contains("hidden")) frame = requestAnimationFrame(tick);
  }
  window.addEventListener("resize", syncEffects);
  reduced.addEventListener("change", syncEffects);
  document.addEventListener("visibilitychange", syncEffects);

  function showPhoto(photo) {
    const img = el.playerStage.querySelector("img");
    if (!img) return;
    // A tall phone photograph needs its full height, even in the cinema layout.
    const fit = () => {
      const mismatch = img.naturalWidth / img.naturalHeight / (img.clientWidth / img.clientHeight);
      img.parentElement.style.setProperty("--image-ratio", img.naturalWidth + "/" + img.naturalHeight);
      if (mismatch < .76 || mismatch > 1.4) img.classList.add("fit-photo");
    };
    if (img.complete && img.naturalWidth) fit();
    else img.addEventListener("load", fit, { once: true });
    img.alt = photo.caption || photo.date || "";
  }

  function totalSlides() { return state.memories.length + 2; }

  function buildProgressBars() {
    el.progressSegments.innerHTML = Array.from({ length: totalSlides() })
      .map(() => `<div class="seg-track"><div class="seg-fill"></div></div>`)
      .join("");
  }

  function updateProgressUI() {
    el.playerChapterLabel.textContent = `${state.slideIndex + 1} / ${totalSlides()}`;
    el.progressSegments.querySelectorAll(".seg-track").forEach((tr, i) => {
      const f = tr.firstChild;
      if (i < state.slideIndex) { tr.classList.add("done"); f.style.width = "100%"; }
      else if (i === state.slideIndex) { tr.classList.remove("done"); f.style.width = `${Math.min(100, state.progress * 100)}%`; }
      else { tr.classList.remove("done"); f.style.width = "0%"; }
    });
  }

  function renderSlide(idx) {
    const t = I18N[state.lang];

    state.slideIndex = Math.max(0, Math.min(totalSlides() - 1, idx));
    const final = state.slideIndex === totalSlides() - 1;
    state.progress = final ? 1 : 0;
    el.storyPlayer.dataset.page = final ? "board" : state.slideIndex === 0 ? "cover" : "photo";
    el.playerEnd.hidden = !final;
    el.playerPauseBtn.hidden = final;
    el.prevZone.hidden = final || state.slideIndex === 0;
    el.nextZone.hidden = final;
    el.playerStage.scrollTop = 0;
    el.playerStage.className = `player-stage mode-${state.motion}`;

    if (state.slideIndex === 0) {
      const count = { fan: 3, letter: 2, cameo: 1, wide: 1, album: 1 }[state.layout];
      const fan = state.memories.slice(0, count);
      if (fan.length === 3) [fan[0], fan[1]] = [fan[1], fan[0]];
      el.playerStage.innerHTML = `
        <div class="slide-intro">
          <div class="intro-year">${escapeHtml(state.tag)}</div>
          <h1 class="intro-title">${escapeHtml(state.title.trim() || state.defaultTitle)}</h1>
          <p class="intro-to">${escapeHtml(t.cardTo)} <strong>${escapeHtml(state.to || "—")}</strong></p>
          <div class="intro-fan">${fan.map((m) => `<div class="intro-fan-card"><img src="${m.src}" alt="" /></div>`).join("")}</div>
        </div>
      `;
    } else if (state.slideIndex <= state.memories.length) {
      const mIdx = state.slideIndex - 1;
      const m = state.memories[mIdx];
      const num = String(mIdx + 1).padStart(2, "0");
      const cap = escapeHtml(m.caption || state.title.trim() || state.defaultTitle);
      const dt = escapeHtml(m.date || "2026");

      if (state.motion === "cinema") {
        el.playerStage.innerHTML = `
          <div class="cinema-wrap">
            <div class="cinema-bar"><span>${escapeHtml(state.tag)}</span><span>CHAPTER ${num}</span></div>
            <div class="cinema-screen">
              <img src="${m.src}" alt="" />
              <div class="cinema-subtitle"><span>${dt}</span><h2>${cap}</h2></div>
            </div>
            <div class="cinema-bar"><span>SUKSAN STORY</span><span>35MM</span></div>
          </div>`;
      } else if (state.motion === "editorial") {
        el.playerStage.innerHTML = `
          <div class="mag-spread">
            <div class="mag-photo"><img src="${m.src}" alt="" /></div>
            <div class="mag-copy">
              <div class="mag-big-num">${num}</div>
              <div class="mag-date">${dt}</div>
              <h2 class="mag-headline">${cap}</h2>
            </div>
          </div>`;
      } else if (state.motion === "postcards") {
        el.playerStage.innerHTML = `
          <div class="postcard">
            <div class="pc-left"><img src="${m.src}" alt="" /></div>
            <div class="pc-right">
              <div class="pc-stamp"><span>26</span><small>${state.occasion === "xmas" ? "XMAS" : "POST"}</small></div>
              <div class="pc-lines">
                <p>${cap}</p>
                <span class="pc-date">${dt} · ${escapeHtml(t.cardTo)} ${escapeHtml(state.to)}</span>
              </div>
            </div>
          </div>`;
      } else if (state.motion === "filmreel") {
        const sp = Array.from({ length: 12 }).map(() => `<span class="sprocket"></span>`).join("");
        el.playerStage.innerHTML = `
          <div class="film-strip">
            <div class="sprockets">${sp}</div>
            <div class="film-frame">
              <img src="${m.src}" alt="" />
              <span class="film-timestamp">'26 · ${num}</span>
            </div>
            <div class="film-caption">${cap}</div>
            <div class="sprockets">${sp}</div>
          </div>`;
      } else if (state.motion === "snowglobe") {
        el.playerStage.innerHTML = `
          <div class="globe-wrap">
            <div class="globe-arch"><img src="${m.src}" alt="" /></div>
            <span class="globe-date">${dt}</span>
            <h2 class="globe-title">${cap}</h2>
          </div>`;
      } else {
        // Polaroid Drop
        const tilt = mIdx % 2 === 0 ? "-2.4deg" : "2.3deg";
        el.playerStage.innerHTML = `
          <div class="slide-memory">
            <div class="pol-frame" style="--card-rot:${tilt}">
              <img src="${m.src}" alt="" />
              <div class="pol-note"><span>${cap}</span><strong>${dt}</strong></div>
            </div>
          </div>`;
      }
      showPhoto(m);
    } else {
      const rots = [-4, 2.5, -2, 3.8, -3.2, 2, -1.8, 3.4, -2.8, 2.2, -3.6, 1.6];
      el.playerStage.innerHTML = `
        <div class="slide-board">
          <div class="board-header">
            <div class="intro-year">${escapeHtml(state.tag)}</div>
            <h2>${escapeHtml(state.title.trim() || state.defaultTitle)}</h2>
            <p>${escapeHtml(state.closing)}</p>
          </div>
          <div class="board-signoff">
            <span>${escapeHtml(t.cardTo)} <strong>${escapeHtml(state.to)}</strong></span><span>·</span>
            <span>${escapeHtml(t.cardFrom)} <strong>${escapeHtml(state.from)}</strong></span>
          </div>
          <p class="board-hint"></p>
          <div class="pinboard-grid">
            ${state.memories
              .map((m, i) => `<button type="button" class="pinned-photo" data-idx="${i}" style="--rot:${rots[i % 12]}deg;--tape-rot:${i % 2 === 0 ? -4 : 4}deg;--delay:${(i * 0.08).toFixed(2)}s"><img src="${m.src}" alt="" /><span class="pinned-photo-caption">${escapeHtml(m.caption || m.date || `#${i + 1}`)}</span></button>`)
              .join("")}
          </div>

        </div>`;
      const hint = el.playerStage.querySelector(".board-hint");
      hint.textContent = t.zoomHint;
      if (el.playerStage.scrollHeight > el.playerStage.clientHeight + 8) hint.textContent += " · " + t.more;
      el.playerStage.querySelectorAll(".pinned-photo").forEach((c) => c.addEventListener("click", () => openLightbox(state.memories[Number(c.dataset.idx)])));

    }

    updateProgressUI();
  }

  function startAutoTimer() {
    clearInterval(state.timerId);
    const tick = 80;
    state.timerId = setInterval(() => {
      if (state.paused || el.storyPlayer.classList.contains("hidden") || !el.lightbox.classList.contains("hidden")) return;
      if (state.slideIndex === totalSlides() - 1 || document.hidden) return;
      state.progress += tick / state.slideMs;
      if (state.progress >= 1) renderSlide(state.slideIndex + 1);
      else updateProgressUI();
    }, tick);
  }


  function setPaused(value) {
    state.paused = value;
    el.pauseIcon.classList.toggle("hidden", value);
    el.playIcon.classList.toggle("hidden", !value);
    el.playerPauseBtn.setAttribute("aria-label", value ? I18N[state.lang].resume : I18N[state.lang].pause);
    el.storyPlayer.classList.toggle("paused", value);
    syncEffects();
  }

  let previousFocus;
  function open() {
    previousFocus = document.activeElement;
    const t = I18N[state.lang];
    el.playerOccasionTag.textContent = state.tag;
    el.storyPlayer.style.setProperty("--entrance", (state.slideMs * .165) + "ms");
    el.storyPlayer.style.setProperty("--duration", state.slideMs + "ms");
    el.prevZone.setAttribute("aria-label", t.prev);
    el.nextZone.setAttribute("aria-label", t.next);
    el.closePlayerBtn.setAttribute("aria-label", t.closeBtn);
    el.closeLightboxBtn.setAttribute("aria-label", t.close);
    el.playerExportBtn.title = t.exportHtml;
    el.playerMusicBtn.hidden = state.track === "off";
    Music.syncUI();
    buildProgressBars();
    el.body.classList.add("player-open");
    el.storyPlayer.classList.remove("hidden");
    elapsed = .8;
    setPaused(false);
    renderSlide(0);
    startAutoTimer();
    if (!standalone) el.playerPauseBtn.focus({ preventScroll: true });
  }

  function close() {
    if (standalone) return;
    el.body.classList.remove("player-open");
    el.storyPlayer.classList.add("hidden");
    syncEffects();
    clearInterval(state.timerId);
    previousFocus?.focus({ preventScroll: true });
  }
  function hideLightbox() {
    el.lightbox.classList.add("hidden");
    syncEffects();
  }
  function openLightbox(m) {
    if (!m) return;
    el.lightboxImg.src = m.src;
    el.lightboxDate.textContent = m.date || "2026";
    el.lightboxCaption.textContent = m.caption || "";
    el.lightbox.classList.remove("hidden");
    syncEffects();
  }


  if (standalone) {
    const portrait = matchMedia("(orientation: portrait)");
    function setBackground() {
      el.playerBgImg.src = portrait.matches && state.portrait ? state.portrait : state.bg;
    }
    setBackground();
    portrait.addEventListener("change", setBackground);
    [el.playerExportBtn, el.closePlayerBtn, el.boardCloseBtn, el.boardExportBtn].forEach(b => b.hidden = true);
  }
  el.playerMusicBtn.addEventListener("click", Music.toggle);
  el.playerPauseBtn.addEventListener("click", () => setPaused(!state.paused));
  el.boardReplayBtn.addEventListener("click", () => {
    setPaused(false);
    renderSlide(0);
    el.playerPauseBtn.focus({ preventScroll: true });
  });
  el.boardCloseBtn.addEventListener("click", close);
  el.closePlayerBtn.addEventListener("click", close);
  el.prevZone.addEventListener("click", () => renderSlide(state.slideIndex - 1));
  el.nextZone.addEventListener("click", () => renderSlide(state.slideIndex + 1));
  el.closeLightboxBtn.addEventListener("click", () => hideLightbox());
  el.lightbox.addEventListener("click", (e) => { if (e.target === el.lightbox) hideLightbox(); });

  window.addEventListener("keydown", (e) => {
    if (el.storyPlayer.classList.contains("hidden")) return;
    if (!el.lightbox.classList.contains("hidden")) { if (e.key === "Escape") hideLightbox(); return; }
    if (e.key === "ArrowRight") renderSlide(state.slideIndex + 1);
    else if (e.key === "ArrowLeft") renderSlide(state.slideIndex - 1);
    else if (e.key === "Escape") close();
    else if (e.key === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); setPaused(!state.paused); }
  });


  return { open, Music };
}

