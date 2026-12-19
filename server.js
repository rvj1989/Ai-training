const express = require('express');
const path = require('path');
const profile = require('./data/profile.json');

const app = express();
app.disable('x-powered-by');

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function render() {
  const p = profile;
  const stats = p.stats.map((s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('');
  const jobs = p.experience.map((j) => `
    <article class="job">
      <header>
        <div><h3>${esc(j.role)}</h3><p class="co">${esc(j.company)} · ${esc(j.place)}</p></div>
        <p class="when">${esc(j.period)}<span>${esc(j.type)}</span></p>
      </header>
      ${j.points.length ? `<ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${j.award ? `<p class="award">${esc(j.award)}</p>` : ''}
    </article>`).join('');
  const edu = p.education.map((e) => `
    <div class="card"><h3>${esc(e.degree)}</h3><p>${esc(e.school)}</p><p class="muted">${esc(e.period)} · ${esc(e.note)}</p></div>`).join('');
  const skills = p.skills.map((g) => `
    <div class="card"><h3>${esc(g.group)}</h3><div class="tags">${g.items.map((i) => `<span>${esc(i)}</span>`).join('')}</div></div>`).join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name)} · ${esc(p.title)}</title>
<meta name="description" content="${esc(p.summary)}">
<meta name="theme-color" content="#0B1F3A">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<nav class="nav"><a class="brand" href="#top">${esc(p.short)}</a>
  <div><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a><a class="btn small" href="#contact">Contact</a></div></nav>
<header class="hero" id="top">
  <div class="wrap">
    <p class="eyebrow">${esc(p.tagline)}</p>
    <h1>${esc(p.name)}</h1>
    <p class="role">${esc(p.title)}</p>
    <p class="lead">${esc(p.summary)}</p>
    <div class="cta"><a class="btn" href="#contact">Get in touch</a><a class="btn ghost" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></div>
  </div>
</header>
<section class="stats wrap">${stats}</section>
<section id="experience" class="wrap"><h2>Experience</h2>${jobs}</section>
<section id="skills" class="wrap"><h2>Skills</h2><div class="grid">${skills}</div></section>
<section id="education" class="wrap"><h2>Education</h2><div class="grid two">${edu}</div></section>
<section id="contact" class="contact"><div class="wrap">
  <h2>Let's talk</h2><p>Open to data, AI and teaching opportunities.</p>
  <div class="cta"><a class="btn" href="mailto:${esc(p.links.email)}">${esc(p.links.email)}</a><a class="btn ghost light" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></div>
</div></section>
<footer><p>© ${new Date().getFullYear()} ${esc(p.name)}</p></footer>
</body></html>`;
}

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));
app.get('/', (_req, res) => res.type('html').send(render()));
app.get('/api/profile', (_req, res) => res.json(profile));
app.get('/healthz', (_req, res) => res.json({ ok: true }));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
}
module.exports = app;
