import"./chunk-7CGTOI24.js";var i={name:"Minimalist Luxury",description:"\u062A\u0635\u0645\u064A\u0645 \u0641\u0627\u062E\u0631 \u0628\u0633\u064A\u0637 - \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0633\u0627\u0639\u0627\u062A \u0648\u0627\u0644\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A",generateHTML:e=>`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${e.productName} | \u0645\u0646\u062A\u062C \u0641\u0627\u062E\u0631</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;700;900&display=swap" rel="stylesheet">
  <style id="template-css"></style>
</head>
<body>
  <div class="luxury-container">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-badge">\u0645\u0646\u062A\u062C \u062D\u0635\u0631\u064A</div>
        <h1 class="hero-title">${e.headline}</h1>
        <p class="hero-subtitle">${e.subheadline}</p>
        <div class="hero-price">${e.price.toLocaleString()} \u062F\u062C</div>
        <button class="cta-primary">${e.cta}</button>
      </div>
      <div class="hero-image">
        <img src="${e.productImage}" alt="${e.productName}">
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <h2 class="section-title">\u0644\u0645\u0627\u0630\u0627 ${e.productName}\u061F</h2>
      <div class="features-grid">
        ${e.features.map(t=>`
          <div class="feature-card">
            <div class="feature-icon">${t.icon}</div>
            <h3 class="feature-title">${t.title}</h3>
            <p class="feature-desc">${t.description}</p>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <h2>\u062C\u0627\u0647\u0632 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 ${e.productName}\u061F</h2>
      <button class="cta-secondary">${e.cta} \u0627\u0644\u0622\u0646</button>
    </section>
  </div>
</body>
</html>
  `,generateCSS:()=>`
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Tajawal', sans-serif;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: #fff;
  overflow-x: hidden;
}
.luxury-container { max-width: 1400px; margin: 0 auto; padding: 0 20px; }

/* Hero Section */
.hero-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  min-height: 100vh;
  align-items: center;
  padding: 40px 0;
}
.hero-badge {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(255,215,0,0.1);
  border: 1px solid #FFD700;
  border-radius: 30px;
  font-size: 12px;
  letter-spacing: 2px;
  color: #FFD700;
  margin-bottom: 30px;
}
.hero-title {
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1.2;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #FFD700, #FFF);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-subtitle {
  font-size: 1.2rem;
  line-height: 1.8;
  color: #ccc;
  margin-bottom: 30px;
  font-weight: 300;
}
.hero-price {
  font-size: 2.5rem;
  font-weight: 900;
  color: #FFD700;
  margin-bottom: 40px;
}
.cta-primary {
  padding: 18px 50px;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  border: none;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  color: #000;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(255,215,0,0.3);
}
.cta-primary:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(255,215,0,0.5);
}
.hero-image {
  position: relative;
  animation: float 6s ease-in-out infinite;
}
.hero-image img {
  width: 100%;
  height: auto;
  border-radius: 20px;
  box-shadow: 0 30px 60px rgba(0,0,0,0.5);
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

/* Features Section */
.features-section {
  padding: 100px 0;
  text-align: center;
}
.section-title {
  font-size: 2.5rem;
  font-weight: 900;
  margin-bottom: 60px;
  color: #FFD700;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
}
.feature-card {
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,215,0,0.2);
  border-radius: 20px;
  padding: 40px 30px;
  transition: all 0.3s ease;
}
.feature-card:hover {
  background: rgba(255,215,0,0.1);
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(255,215,0,0.2);
}
.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}
.feature-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 15px;
  color: #FFD700;
}
.feature-desc {
  font-size: 1rem;
  line-height: 1.8;
  color: #ccc;
}

/* CTA Section */
.cta-section {
  text-align: center;
  padding: 100px 0;
  background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,165,0,0.1));
  border-radius: 30px;
  margin: 60px 0;
}
.cta-section h2 {
  font-size: 2rem;
  margin-bottom: 30px;
}
.cta-secondary {
  padding: 18px 50px;
  background: transparent;
  border: 2px solid #FFD700;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  color: #FFD700;
  cursor: pointer;
  transition: all 0.3s ease;
}
.cta-secondary:hover {
  background: #FFD700;
  color: #000;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .hero-section { grid-template-columns: 1fr; gap: 40px; text-align: center; }
  .hero-title { font-size: 2.5rem; }
  .hero-price { font-size: 2rem; }
  .features-grid { grid-template-columns: 1fr; }
}
  `},n={name:"Modern Gradient",description:"\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0628\u0623\u0644\u0648\u0627\u0646 \u0645\u062A\u062F\u0631\u062C\u0629 - \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0627\u062A",generateHTML:e=>`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${e.productName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;700;900&display=swap" rel="stylesheet">
  <style id="template-css"></style>
</head>
<body>
  <div class="gradient-bg"></div>
  <div class="container">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-text">
        <h1 class="glow-text">${e.headline}</h1>
        <p class="subtitle">${e.subheadline}</p>
        <div class="price-tag">
          <span class="currency">DZD</span>
          <span class="amount">${e.price.toLocaleString()}</span>
        </div>
        <button class="neon-btn">${e.cta}</button>
      </div>
      <div class="hero-img">
        <div class="floating-card">
          <img src="${e.productImage}" alt="${e.productName}">
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      ${e.features.map((t,a)=>`
        <div class="feature-box" style="animation-delay: ${a*.2}s">
          <div class="icon-circle">${t.icon}</div>
          <h3>${t.title}</h3>
          <p>${t.description}</p>
        </div>
      `).join("")}
    </section>

    <!-- Final CTA -->
    <section class="final-cta">
      <h2>\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 ${e.productName} \u0627\u0644\u064A\u0648\u0645</h2>
      <button class="pulse-btn">${e.cta} \u0627\u0644\u0622\u0646 \u{1F680}</button>
    </section>
  </div>
</body>
</html>
  `,generateCSS:()=>`
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Cairo', sans-serif;
  background: #0a0a0a;
  color: #fff;
  position: relative;
  overflow-x: hidden;
}
.gradient-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 20% 50%, rgba(120,0,255,0.3), transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(0,150,255,0.3), transparent 50%),
              radial-gradient(circle at 50% 20%, rgba(255,0,150,0.2), transparent 50%);
  z-index: -1;
  animation: gradientShift 15s ease infinite;
}
@keyframes gradientShift {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}
.container { max-width: 1200px; margin: 0 auto; padding: 20px; }

/* Hero */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  min-height: 100vh;
  padding: 40px 0;
}
.glow-text {
  font-size: 4rem;
  font-weight: 900;
  background: linear-gradient(135deg, #00f5ff, #ff00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(0,245,255,0.5);
  margin-bottom: 20px;
  animation: glow 2s ease-in-out infinite;
}
@keyframes glow {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.3); }
}
.subtitle {
  font-size: 1.3rem;
  color: #b0b0b0;
  margin-bottom: 30px;
  line-height: 1.8;
}
.price-tag {
  display: inline-block;
  padding: 15px 30px;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(0,245,255,0.5);
  border-radius: 15px;
  margin-bottom: 30px;
}
.currency {
  font-size: 1rem;
  color: #00f5ff;
  margin-left: 10px;
}
.amount {
  font-size: 2.5rem;
  font-weight: 900;
  color: #fff;
}
.neon-btn {
  padding: 18px 50px;
  background: linear-gradient(135deg, #00f5ff, #ff00ff);
  border: none;
  border-radius: 50px;
  font-size: 1.2rem;
  font-weight: 700;
  color: #000;
  cursor: pointer;
  box-shadow: 0 0 30px rgba(0,245,255,0.5);
  transition: all 0.3s ease;
}
.neon-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 0 50px rgba(0,245,255,0.8);
}
.floating-card {
  position: relative;
  animation: float 4s ease-in-out infinite;
}
.floating-card img {
  width: 100%;
  border-radius: 30px;
  box-shadow: 0 30px 60px rgba(0,245,255,0.3);
}

/* Features */
.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  padding: 100px 0;
}
.feature-box {
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0,245,255,0.3);
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  transition: all 0.3s ease;
  animation: fadeIn 1s ease backwards;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.feature-box:hover {
  transform: translateY(-10px);
  background: rgba(0,245,255,0.1);
  border-color: #00f5ff;
}
.icon-circle {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, rgba(0,245,255,0.2), rgba(255,0,255,0.2));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
}
.feature-box h3 {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #00f5ff;
}
.feature-box p {
  color: #b0b0b0;
  line-height: 1.8;
}

/* Final CTA */
.final-cta {
  text-align: center;
  padding: 100px 0;
  background: rgba(0,245,255,0.05);
  border-radius: 30px;
  margin: 60px 0;
}
.final-cta h2 {
  font-size: 2.5rem;
  margin-bottom: 40px;
  background: linear-gradient(135deg, #fff, #00f5ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.pulse-btn {
  padding: 20px 60px;
  background: linear-gradient(135deg, #ff00ff, #00f5ff);
  border: none;
  border-radius: 50px;
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { transform: scale(1); box-shadow: 0 0 30px rgba(0,245,255,0.5); }
  50% { transform: scale(1.05); box-shadow: 0 0 50px rgba(255,0,255,0.8); }
}

@media (max-width: 768px) {
  .hero { grid-template-columns: 1fr; text-align: center; }
  .glow-text { font-size: 2.5rem; }
  .features { grid-template-columns: 1fr; }
}
  `},o={name:"Clean Professional",description:"\u062A\u0635\u0645\u064A\u0645 \u0646\u0638\u064A\u0641 \u0648\u0627\u062D\u062A\u0631\u0627\u0641\u064A - \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A",generateHTML:e=>`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${e.productName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;600;800&display=swap" rel="stylesheet">
  <style id="template-css"></style>
</head>
<body>
  <header class="header">
    <div class="container">
      <div class="logo">${e.productName}</div>
      <button class="header-cta">${e.cta}</button>
    </div>
  </header>

  <section class="hero-clean">
    <div class="container">
      <div class="hero-content">
        <div class="tag">\u2728 \u062C\u062F\u064A\u062F</div>
        <h1>${e.headline}</h1>
        <p>${e.subheadline}</p>
        <div class="hero-actions">
          <button class="btn-primary">${e.cta}</button>
          <div class="price">${e.price.toLocaleString()} \u062F\u062C</div>
        </div>
      </div>
      <div class="hero-visual">
        <img src="${e.productImage}" alt="${e.productName}">
      </div>
    </div>
  </section>

  <section class="benefits">
    <div class="container">
      <h2>\u0644\u0645\u0627\u0630\u0627 \u062A\u062E\u062A\u0627\u0631 ${e.productName}\u061F</h2>
      <div class="benefits-grid">
        ${e.features.map(t=>`
          <div class="benefit-card">
            <div class="benefit-icon">${t.icon}</div>
            <h3>${t.title}</h3>
            <p>${t.description}</p>
          </div>
        `).join("")}
      </div>
    </div>
  </section>

  <section class="cta-banner">
    <div class="container">
      <h2>\u062C\u0627\u0647\u0632 \u0644\u0644\u0628\u062F\u0621\u061F</h2>
      <p>\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 ${e.productName} \u0627\u0644\u0622\u0646 \u0648\u0627\u0628\u062F\u0623 \u062A\u062C\u0631\u0628\u062A\u0643</p>
      <button class="btn-large">${e.cta} \u{1F680}</button>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <p>\xA9 2026 ${e.productName}. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.</p>
    </div>
  </footer>
</body>
</html>
  `,generateCSS:()=>`
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Tajawal', sans-serif;
  background: #f8f9fa;
  color: #1a1a1a;
  line-height: 1.6;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header */
.header {
  background: #fff;
  padding: 20px 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}
.header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 1.5rem;
  font-weight: 800;
  color: #2563eb;
}
.header-cta {
  padding: 12px 30px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.header-cta:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

/* Hero */
.hero-clean {
  padding: 80px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}
.hero-clean .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.tag {
  display: inline-block;
  padding: 8px 16px;
  background: rgba(255,255,255,0.2);
  border-radius: 20px;
  font-size: 0.9rem;
  margin-bottom: 20px;
}
.hero-clean h1 {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 20px;
  line-height: 1.2;
}
.hero-clean p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.95;
}
.hero-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}
.btn-primary {
  padding: 16px 40px;
  background: #fff;
  color: #667eea;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}
.btn-primary:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0,0,0,0.3);
}
.price {
  font-size: 2rem;
  font-weight: 800;
  padding: 10px 20px;
  background: rgba(255,255,255,0.2);
  border-radius: 10px;
}
.hero-visual img {
  width: 100%;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  animation: float 6s ease-in-out infinite;
}

/* Benefits */
.benefits {
  padding: 100px 0;
  background: #fff;
}
.benefits h2 {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 60px;
  color: #1a1a1a;
}
.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}
.benefit-card {
  background: #f8f9fa;
  padding: 40px;
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;
}
.benefit-card:hover {
  background: #fff;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
  transform: translateY(-10px);
}
.benefit-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}
.benefit-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 15px;
  color: #2563eb;
}
.benefit-card p {
  color: #6b7280;
  line-height: 1.8;
}

/* CTA Banner */
.cta-banner {
  padding: 80px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  text-align: center;
}
.cta-banner h2 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 20px;
}
.cta-banner p {
  font-size: 1.2rem;
  margin-bottom: 40px;
  opacity: 0.95;
}
.btn-large {
  padding: 20px 60px;
  background: #fff;
  color: #667eea;
  border: none;
  border-radius: 15px;
  font-size: 1.3rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  transition: all 0.3s ease;
}
.btn-large:hover {
  transform: scale(1.05);
}

/* Footer */
.footer {
  background: #1a1a1a;
  color: #fff;
  padding: 40px 0;
  text-align: center;
}

@media (max-width: 768px) {
  .hero-clean .container { grid-template-columns: 1fr; text-align: center; }
  .hero-clean h1 { font-size: 2rem; }
  .benefits-grid { grid-template-columns: 1fr; }
  .hero-actions { flex-direction: column; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
  `},d=[i,n,o];function c(e){let t=e.toLowerCase();return t.includes("\u0633\u0627\u0639\u0629")||t.includes("jewelry")||t.includes("\u0630\u0647\u0628")||t.includes("\u0641\u0636\u0629")?i:t.includes("\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0627\u062A")||t.includes("gaming")||t.includes("tech")||t.includes("\u0647\u0627\u062A\u0641")?n:o}function p(e,t){let a=t!==void 0?d[t]:c(e.productName),s=a.generateHTML(e),r=a.generateCSS();return{html:s.replace('<style id="template-css"></style>',`<style>${r}</style>`),css:r,templateName:a.name}}export{d as LANDING_PAGE_TEMPLATES,p as generateLandingPage,c as selectBestTemplate};
