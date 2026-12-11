// Hoop Resume — a small basketball game. Each basket reveals one fact about Javid.
const FACTS = [
  ["👋 Who", "Javid Hasanli, second-year student at ADA University in Baku."],
  ["🎓 Education", "School of IT and Engineering, ADA University (2026 – present)."],
  ["🔧 Project 1", "Built NOT, AND, OR and XOR gates from transistors on a breadboard."],
  ["👩‍🏫 Project 2", "Co-ran an Hour of Code session: AI intro + the \"Bug Arena\" MakeCode game."],
  ["🤖 Project 3", "Programmed a LEGO EV3 robot to follow a black line with a color sensor."],
  ["💻 Skills", "HTML, CSS, JavaScript, git & GitHub, MakeCode, breadboard circuits."],
  ["🌍 Languages", "Azerbaijani, English, Russian, Turkish."],
  ["🤝 Team 65", "Worked with Shukur Ismayilov and Aykhan Nabizade all semester."],
];

const cv = document.getElementById("court"), ctx = cv.getContext("2d");
const W = cv.width, H = cv.height, FLOOR = H - 40, G = 0.35, R = 14;
const START = { x: 120, y: FLOOR - R - 60 };
const $ = id => document.getElementById(id);
let ball, hoop, score, shots, aiming, drag, scoredThisShot;

function placeHoop() {
  hoop = { x: 520 + Math.random() * 180, y: 150 + Math.random() * 140, w: 84 };
}
function resetBall() {
  ball = { x: START.x, y: START.y, vx: 0, vy: 0, flying: false, prevY: START.y };
  scoredThisShot = false;
}
function reset() {
  score = 0; shots = 0; placeHoop(); resetBall();
  $("log").innerHTML = '<div class="card"><h3>🔒 Resume locked</h3><p>Score your first basket to unlock it.</p></div>';
  $("total").textContent = FACTS.length; updateHud("Aim and shoot!");
}
function updateHud(m) { $("score").textContent = score; $("shots").textContent = shots; if (m) $("msg").textContent = m; }

function pos(e) {
  const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - r.left) * W / r.width, y: (p.clientY - r.top) * H / r.height };
}
function down(e) {
  if (ball.flying) return;
  const p = pos(e);
  if (Math.hypot(p.x - ball.x, p.y - ball.y) < 70) { aiming = true; drag = p; e.preventDefault(); }
}
function move(e) { if (aiming) { drag = pos(e); e.preventDefault(); } }
function up() {
  if (!aiming) return;
  aiming = false;
  const dx = ball.x - drag.x, dy = ball.y - drag.y;
  if (Math.hypot(dx, dy) < 10) return;
  ball.vx = Math.max(-22, Math.min(22, dx * 0.16));
  ball.vy = Math.max(-22, Math.min(22, dy * 0.16));
  ball.flying = true; shots++; updateHud("");
}
cv.addEventListener("mousedown", down); cv.addEventListener("touchstart", down, { passive: false });
addEventListener("mousemove", move); addEventListener("touchmove", move, { passive: false });
addEventListener("mouseup", up); addEventListener("touchend", up);
$("resetBtn").onclick = reset;

function bounceOff(px, py) {           // ball vs rim end-point collision
  const dx = ball.x - px, dy = ball.y - py, d = Math.hypot(dx, dy);
  if (d < R + 3 && d > 0) {
    const nx = dx / d, ny = dy / d, dot = ball.vx * nx + ball.vy * ny;
    if (dot < 0) { ball.vx -= 1.6 * dot * nx; ball.vy -= 1.6 * dot * ny; }
    ball.x = px + nx * (R + 3); ball.y = py + ny * (R + 3);
  }
}

function unlock() {
  const i = score - 1;
  if (i === 0) $("log").innerHTML = "";
  if (i < FACTS.length) {
    const c = document.createElement("div");
    c.className = "card";
    c.innerHTML = `<h3>${FACTS[i][0]}</h3><p>${FACTS[i][1]}</p>`;
    $("log").prepend(c);
  }
  updateHud(score >= FACTS.length ? "🏆 Resume complete!" : "Swish! New card unlocked");
}

function step() {
  if (ball.flying) {
    ball.prevY = ball.y;
    ball.vy += G; ball.x += ball.vx; ball.y += ball.vy;
    bounceOff(hoop.x, hoop.y); bounceOff(hoop.x + hoop.w, hoop.y);
    // backboard
    const bx = hoop.x + hoop.w + 6;
    if (ball.x + R > bx && ball.x < bx + 8 && ball.y > hoop.y - 90 && ball.y < hoop.y + 10) { ball.x = bx - R; ball.vx *= -0.6; }
    // basket: ball centre crosses rim line going down, between the rim ends
    if (!scoredThisShot && ball.vy > 0 && ball.prevY < hoop.y && ball.y >= hoop.y &&
        ball.x > hoop.x + 4 && ball.x < hoop.x + hoop.w - 4) {
      scoredThisShot = true; score++; unlock();
    }
    if (ball.y + R > FLOOR) { ball.y = FLOOR - R; ball.vy *= -0.55; ball.vx *= 0.8; }
    if (ball.x < R) { ball.x = R; ball.vx *= -0.6; }
    const stopped = ball.y + R >= FLOOR - 1 && Math.abs(ball.vy) < 1.2 && Math.abs(ball.vx) < 0.5;
    if (stopped || ball.x > W + 50) {
      if (scoredThisShot) placeHoop(); else updateHud("Missed — try again!");
      resetBall();
    }
  }
}

function draw() {
  ctx.fillStyle = "#0a0a0a"; ctx.fillRect(0, 0, W, H);
  // floor with yellow court lines
  ctx.fillStyle = "#1c1917"; ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, FLOOR); ctx.lineTo(W, FLOOR); ctx.stroke();
  ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.fillStyle = "rgba(250,204,21,.15)";
  ctx.fillText("JAVID HASANLI · HOOP RESUME", 20, 36);
  // backboard + pole
  const bx = hoop.x + hoop.w + 6;
  ctx.fillStyle = "#525252"; ctx.fillRect(bx + 8, hoop.y - 90, 6, FLOOR - hoop.y + 90);
  ctx.fillStyle = "#f5f5f5"; ctx.fillRect(bx, hoop.y - 90, 8, 100);
  // net
  ctx.strokeStyle = "#d4d4d4"; ctx.lineWidth = 1.5;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath(); ctx.moveTo(hoop.x + i * hoop.w / 6, hoop.y);
    ctx.lineTo(hoop.x + 12 + i * (hoop.w - 24) / 6, hoop.y + 40); ctx.stroke();
  }
  // rim
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(hoop.x, hoop.y); ctx.lineTo(hoop.x + hoop.w + 6, hoop.y); ctx.stroke();
  // aim guide
  if (aiming) {
    let x = ball.x, y = ball.y, vx = (ball.x - drag.x) * 0.16, vy = (ball.y - drag.y) * 0.16;
    vx = Math.max(-22, Math.min(22, vx)); vy = Math.max(-22, Math.min(22, vy));
    ctx.fillStyle = "rgba(250,204,21,.7)";
    for (let i = 0; i < 30; i++) { vy += G; x += vx; y += vy; if (i % 2) { ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); } }
  }
  // ball
  ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(ball.x, ball.y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = "#0a0a0a"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(ball.x, ball.y, R, 0, 7); ctx.moveTo(ball.x - R, ball.y); ctx.lineTo(ball.x + R, ball.y);
  ctx.moveTo(ball.x, ball.y - R); ctx.lineTo(ball.x, ball.y + R); ctx.stroke();
  if (!ball.flying && !aiming) { ctx.fillStyle = "#facc15"; ctx.font = "14px Segoe UI"; ctx.fillText("drag me ↙ & release", ball.x - 60, ball.y + 40); }
}

function loop() { step(); draw(); requestAnimationFrame(loop); }
reset(); loop();
