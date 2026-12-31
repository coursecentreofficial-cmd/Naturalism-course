(function () {
  const cfg = window.VOLUME_CONFIG;
  if (!cfg) return;
  const mount = document.getElementById("book-root");
  if (!mount) return;

  const sheet = (inner, footerNote = "") => `
    <section class="book-sheet">
      ${inner}
      <div class="meta-bar">${cfg.author} — ${cfg.seriesTitle} — Volume ${cfg.volume} ${footerNote ? "| " + footerNote : ""}</div>
    </section>
  `;

  mount.innerHTML += sheet(`
    <div class="cover">
      <div>
        <div class="vol-badge">VOLUME ${cfg.volume} • FULL STUDY EDITION</div>
        <h1>${cfg.seriesTitle}</h1>
        <h2 style="color:#4A5568;margin:0 0 18px;">${cfg.subtitle}</h2>
        <p><strong>Modules Included:</strong> ${cfg.modules.map(m => `Module ${m.id}: ${m.name} (${m.hours}h)`).join(" • ")}</p>
        <div class="callout">
          <strong>Assessment & Progression Gate:</strong> Mandatory closed-book Module Assessment. Minimum pass = <strong>78% (39/50)</strong>.
        </div>
      </div>
      <div>
        <p><strong>Author:</strong> ${cfg.author}</p>
        <p><strong>Edition:</strong> First Edition (2026) — GitHub Study Edition</p>
      </div>
    </div>
  `, "Cover");

  const studyStore = window.VOL1_STUDY_DATA || {};
  const keys = cfg.datasetKeys || Object.keys(studyStore);

  keys.forEach(key => {
    const units = studyStore[key] || [];
    units.forEach(u => {
      const opts = (u.mcq && u.mcq.options || []).map(o => `<li>${o}</li>`).join("");
      const pts = (u.keyPoints || []).map(p => `<li>${p}</li>`).join("");
      mount.innerHTML += sheet(`
        <h2 class="mod-title">${u.module} — ${u.title}</h2>
        <h3 class="sec-title">1. Core Theory & Subject Matter</h3>
        <p>${u.theory}</p>
        <h3 class="sec-title">2. Key Takeaways</h3>
        <ul>${pts}</ul>
        <h3 class="sec-title">3. Field Observation & Documentation Protocol</h3>
        <div class="callout">${u.fieldProtocol}</div>
        <h3 class="sec-title">4. Applied Case Study</h3>
        <table>
          <tbody>
            <tr><th>Scenario</th><td>${u.caseStudy.scenario}</td></tr>
            <tr><th>Naturalist Action</th><td>${u.caseStudy.action}</td></tr>
          </tbody>
        </table>
        <h3 class="sec-title">5. Module Check Question</h3>
        <p><strong>${u.mcq.q}</strong></p>
        <ul>${opts}</ul>
        <p><em>Answer Key: ${u.mcq.ans}</em></p>
      `, u.id);
    });
  });
})();
