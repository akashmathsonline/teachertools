(function () {
  const BASE = 'https://www.akashmaths.online';
  const TOOLS_BASE = '/';

  function renderHeader() {
    const mount = document.getElementById('akmHeaderMount');
    if (!mount) return;
    const path = window.location.pathname;
    const isSlides = path.includes('smart-slides');
    const isHome = path === '/' || path.endsWith('/index.html');

    mount.innerHTML = `
      <header class="akm-site-header">
        <div class="akm-site-nav">
          <a href="${BASE}/" class="akm-brand">
            <span class="akm-brand-star">✦</span>
            <span>Akash Srivastva</span>
          </a>
          <nav class="akm-nav-links" id="akmNavLinks">
            <a href="${BASE}/">Home</a>
            <a href="${BASE}/p/mathematics-hub.html">Mathematics Hub</a>
            <a href="${TOOLS_BASE}index.html" class="${isHome ? 'active' : ''}">Teacher's Tools</a>
            <a href="${TOOLS_BASE}tools/smart-slides.html" class="${isSlides ? 'active' : ''}">Smart Slides</a>
            <a href="${BASE}/p/about-me.html">About Me</a>
            <a href="${BASE}/p/resource-finder.html">Find Resources</a>
          </nav>
          <div class="akm-nav-actions">
            <a href="https://wa.me/919431685016?text=Hello%20Akash%20Sir%2C%20I%20visited%20your%20website%20akashmaths.online%20and%20wanted%20to%20connect%20with%20you." target="_blank" rel="noopener noreferrer" class="akm-cta-btn">Let's Talk →</a>
            <button type="button" class="akm-menu-toggle" id="akmMenuToggle" aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
    `;

    const toggle = document.getElementById('akmMenuToggle');
    const links = document.getElementById('akmNavLinks');
    if (toggle && links) {
      toggle.addEventListener('click', () => links.classList.toggle('open'));
    }
  }

  function renderFooter() {
    const mount = document.getElementById('akmFooterMount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="akm-site-footer">
        <div class="akm-footer-inner">
          <div class="akm-footer-brand">
            <h3>✦ Akash Srivastva</h3>
            <p>TGT Mathematics | Educational Innovator &amp; Creator. NEP-aligned worksheets, smart classroom slides, digital TLMs, and interactive mathematics resources.</p>
          </div>
          <div class="akm-footer-col">
            <h4>Explore</h4>
            <a href="${BASE}/">Home</a>
            <a href="${BASE}/p/mathematics-hub.html">Mathematics Hub</a>
            <a href="${TOOLS_BASE}tools/smart-slides.html">Smart Slides</a>
            <a href="${TOOLS_BASE}tools/lesson-plan.html">Lesson Plan Studio</a>
            <a href="https://www.youtube.com/@kissagoAkash" target="_blank" rel="noopener noreferrer">YouTube (किस्सागो Akash)</a>
          </div>
          <div class="akm-footer-col">
            <h4>Information</h4>
            <a href="${BASE}/p/about-me.html">About Me</a>
            <a href="${BASE}/p/contact.html">Contact</a>
            <a href="${BASE}/p/privacy-policy.html">Privacy Policy</a>
            <a href="${BASE}/p/disclaimer.html">Disclaimer</a>
            <a href="${BASE}/p/terms-and-conditions.html">Terms &amp; Conditions</a>
          </div>
          <div class="akm-footer-col">
            <h4>Connect</h4>
            <a href="mailto:srivastvaakash2020@gmail.com">srivastvaakash2020@gmail.com</a>
            <a href="https://wa.me/919431685016" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9431685016</a>
            <a href="https://whatsapp.com/channel/0029VbDHMPCCnA7sKARved2q" target="_blank" rel="noopener noreferrer">Join WhatsApp Channel</a>
          </div>
        </div>
        <div class="akm-footer-bottom">
          © 2026 Akash Srivastva. All rights reserved.
        </div>
      </footer>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { renderHeader(); renderFooter(); });
  } else {
    renderHeader();
    renderFooter();
  }
})();
