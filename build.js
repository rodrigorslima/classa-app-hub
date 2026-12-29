const fs = require('fs');
const path = require('path');

// SVGs das Lojas para uso geral
const SVG_PLAYSTORE = `<svg viewBox="0 0 512 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58-33.2-67.8 67.8 67.8 67.8 58-33.2c20.8-11.9 28.7-33.4 28.7-56.1 0-22.8-7.9-44.3-28.7-56.1zM325.3 277.7l60.1 60.1L104.6 499l220.7-221.3z"/></svg>`;
const SVG_APPSTORE = `<svg viewBox="0 0 384 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-48.7-22.9-84.5-22.4-45.3.6-87.4 25.9-111.1 66.2-48.6 82.2-12.1 201.3 34 263.7 22.4 30.7 49 61.1 82.5 60 32.5-1.2 44.7-20.8 84.4-20.8 39.5 0 50.7 20.8 84.5 20.1 34.1-.7 57.5-27.4 79.8-60.1 25.7-37.1 36.2-73 36.8-75-1.1-.5-70.2-26.2-70.8-106.5zM290.4 86.1c31.3-37.9 25.2-71.8 25.2-71.8s-31.3 2.7-57.9 33.7c-24.9 29-22.8 61.2-22.8 61.2s24.2 4.8 55.5-23.1z"/></svg>`;
const SVG_GLOBE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
const SVG_CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

const SVG_ICONS = {
  '🎨': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="7.5 4.21 12 6.81 16.5 4.21"></polyline><polyline points="7.5 19.79 7.5 14.67 12 12 16.5 14.67 16.5 19.79"></polyline><polyline points="7.5 14.67 12 12.03 12 6.81"></polyline><polyline points="12 12 16.5 14.67"></polyline></svg>`,
  '🖨️': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`,
  '🏷️': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l4.58-4.58c.94-.94.94-2.48 0-3.42L12 2Z"></path><path d="M6 6h.01"></path></svg>`,
  '📲': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>`,
  '📋': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path></svg>`,
  '🛒': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`,
  '📈': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`,
  '✨': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912-1.275-1.275L12 3Z"></path></svg>`,
  '⚡': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  '📥': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`
};

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function isLiveUrl(val) {
  return Boolean(val && val !== 'soon' && val.startsWith('http'));
}

function build() {
  console.log('🚀 Iniciando compilação das Landing Pages...');

  const srcDir = path.join(__dirname, 'src');
  const appsDir = path.join(srcDir, 'apps');
  const templatesDir = path.join(srcDir, 'templates');
  const assetsSrcDir = path.join(srcDir, 'assets');

  const destAssetsDir = path.join(__dirname, 'assets');
  const destCssDir = path.join(destAssetsDir, 'css');
  const destJsDir = path.join(destAssetsDir, 'js');

  fs.mkdirSync(destCssDir, { recursive: true });
  fs.mkdirSync(destJsDir, { recursive: true });

  // Copiar todos os CSS e JS
  const cssSrcDir = path.join(assetsSrcDir, 'css');
  for (const file of fs.readdirSync(cssSrcDir)) {
    if (file.endsWith('.css')) {
      fs.copyFileSync(path.join(cssSrcDir, file), path.join(destCssDir, file));
    }
  }
  if (fs.existsSync(path.join(assetsSrcDir, 'js', 'app-page.js'))) {
    fs.copyFileSync(path.join(assetsSrcDir, 'js', 'app-page.js'), path.join(destJsDir, 'app-page.js'));
  }

  const imagesSrcDir = path.join(assetsSrcDir, 'images');
  const destImagesDir = path.join(destAssetsDir, 'images');
  if (fs.existsSync(imagesSrcDir)) {
    copyDirSync(imagesSrcDir, destImagesDir);
    console.log('✅ Imagens copiadas para o build.');
  }
  console.log('✅ Assets copiados com sucesso.');

  const homeTemplate = fs.readFileSync(path.join(templatesDir, 'home.html'), 'utf-8');
  const landingTemplate = fs.readFileSync(path.join(templatesDir, 'landing.html'), 'utf-8');
  const documentTemplate = fs.readFileSync(path.join(templatesDir, 'document.html'), 'utf-8');

  const appFiles = fs.readdirSync(appsDir).filter(file => file.endsWith('.json'));
  const apps = [];

  for (const file of appFiles) {
    try {
      const appData = JSON.parse(fs.readFileSync(path.join(appsDir, file), 'utf-8'));
      apps.push(appData);
    } catch (e) {
      console.error(`❌ Erro ao analisar o arquivo JSON: ${file}`, e);
    }
  }

  apps.sort((a, b) => a.name.localeCompare(b.name));

  for (const app of apps) {
    console.log(`📦 Gerando arquivos para: ${app.name}...`);

    const appDestDir = path.join(__dirname, app.id);
    fs.mkdirSync(appDestDir, { recursive: true });

    const playLink = app.links && app.links.playStore ? app.links.playStore : '';
    const iosLink = app.links && app.links.appStore ? app.links.appStore : '';
    const webLink = app.links && app.links.webApp ? app.links.webApp : '';

    const hasLivePlay = isLiveUrl(playLink);
    const hasLiveIos = isLiveUrl(iosLink);
    const hasLiveWeb = isLiveUrl(webLink);
    const primaryDownloadUrl = hasLivePlay ? playLink : (hasLiveIos ? iosLink : (hasLiveWeb ? webLink : ''));

    // Botões de download (padrão light-first)
    let downloadButtonsHtml = '';
    let primaryAssigned = false;

    if (hasLivePlay) {
      const cls = !primaryAssigned ? 'ca-store-btn--primary' : 'ca-store-btn--secondary';
      primaryAssigned = true;
      downloadButtonsHtml += `
            <a href="${playLink}" target="_blank" rel="noopener" class="ca-store-btn ${cls} js-android-btn">
              ${SVG_PLAYSTORE}
              <span class="ca-store-btn-text">
                <span class="ca-store-btn-sub">Baixar grátis no</span>
                <span class="ca-store-btn-main">Google Play</span>
              </span>
            </a>`;
    } else if (playLink === 'soon') {
      downloadButtonsHtml += `
            <div class="ca-store-btn ca-store-btn--soon" aria-disabled="true">
              ${SVG_PLAYSTORE}
              <span class="ca-store-btn-text">
                <span class="ca-store-btn-sub">Em breve no</span>
                <span class="ca-store-btn-main">Google Play</span>
              </span>
            </div>`;
    }

    if (hasLiveIos) {
      const cls = !primaryAssigned ? 'ca-store-btn--primary' : 'ca-store-btn--secondary';
      primaryAssigned = true;
      downloadButtonsHtml += `
            <a href="${iosLink}" target="_blank" rel="noopener" class="ca-store-btn ${cls} js-ios-btn">
              ${SVG_APPSTORE}
              <span class="ca-store-btn-text">
                <span class="ca-store-btn-sub">Baixar na</span>
                <span class="ca-store-btn-main">App Store</span>
              </span>
            </a>`;
    } else if (iosLink === 'soon') {
      downloadButtonsHtml += `
            <div class="ca-store-btn ca-store-btn--soon" aria-disabled="true">
              ${SVG_APPSTORE}
              <span class="ca-store-btn-text">
                <span class="ca-store-btn-sub">Em breve na</span>
                <span class="ca-store-btn-main">App Store</span>
              </span>
            </div>`;
    }

    if (hasLiveWeb) {
      const cls = !primaryAssigned ? 'ca-store-btn--primary' : 'ca-store-btn--secondary';
      primaryAssigned = true;
      downloadButtonsHtml += `
            <a href="${webLink}" target="_blank" rel="noopener" class="ca-store-btn ${cls}">
              ${SVG_GLOBE}
              <span class="ca-store-btn-text">
                <span class="ca-store-btn-sub">Acessar</span>
                <span class="ca-store-btn-main">Versão Web</span>
              </span>
            </a>`;
    }

    const headerCtaHtml = primaryDownloadUrl
      ? `<a href="${primaryDownloadUrl}" target="_blank" rel="noopener" class="ca-header-cta js-smart-download">Baixar grátis</a>`
      : `<span class="ca-header-cta ca-header-cta--muted">Em breve</span>`;

    const midCtaSectionHtml = primaryDownloadUrl
      ? `
        <div class="ca-mid-cta">
          <div class="ca-mid-cta-text">
            <strong>Quer experimentar o ${app.name}?</strong>
            <span>Baixe gratuitamente na loja oficial e comece a usar hoje mesmo.</span>
          </div>
          <a href="${primaryDownloadUrl}" target="_blank" rel="noopener" class="ca-mid-cta-btn js-smart-download">
            Baixar grátis agora
          </a>
        </div>`
      : '';

    const stickyBarHtml = primaryDownloadUrl
      ? `
  <div class="ca-sticky-bar" id="caStickyBar" aria-hidden="true">
    <div class="ca-sticky-info">
      <img src="${app.icon}" alt="${app.name}">
      <div>
        <div class="ca-sticky-title">${app.name}</div>
        <div class="ca-sticky-sub">★ ${app.rating || '4.8'} • Grátis</div>
      </div>
    </div>
    <a href="${primaryDownloadUrl}" target="_blank" rel="noopener" class="ca-sticky-btn js-smart-download">
      Baixar grátis
    </a>
  </div>`
      : '';

    const footerClass = primaryDownloadUrl ? '' : 'ca-footer--no-sticky';

    // Micro-checks de confiança abaixo do CTA no Hero
    const trustChecks = (app.bullets && app.bullets.length > 0)
      ? app.bullets.slice(0, 3)
      : ['Grátis para baixar', 'Simples de usar', 'Leve e rápido'];
    const heroTrustChecksHtml = trustChecks.map(item => `
            <span>${SVG_CHECK} ${item}</span>`).join('\n');

    // Recursos (features)
    const featuresHtml = (app.features && app.features.length > 0)
      ? app.features.map(feat => {
          const svgIcon = SVG_ICONS[feat.icon] || feat.icon || SVG_ICONS['✨'];
          return `
          <article class="ca-feature-card">
            <div class="ca-feature-icon" aria-hidden="true">${svgIcon}</div>
            <h3>${feat.title}</h3>
            <p>${feat.description}</p>
          </article>`;
        }).join('\n')
      : '<p>Recursos em breve.</p>';

    // Capturas de tela (carrossel com setas no desktop)
    let screenshotsSectionHtml = '';
    if (app.screenshots && app.screenshots.length > 0) {
      const showNav = app.screenshots.length > 3;
      screenshotsSectionHtml = `
    <section class="ca-section ca-section--tinted" id="telas">
      <div class="classa-wrap">
        <div class="ca-shots-head">
          <div class="ca-section-header">
            <span class="ca-eyebrow">Por dentro do app</span>
            <h2 class="ca-section-title">Telas reais do ${app.name}</h2>
            <p class="ca-section-lead">Arraste para o lado para conhecer a interface.</p>
          </div>
          ${showNav ? `
          <div class="ca-shots-nav" aria-label="Navegar pelas telas">
            <button type="button" class="ca-shots-arrow" id="caShotsPrev" aria-label="Tela anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button type="button" class="ca-shots-arrow" id="caShotsNext" aria-label="Próxima tela">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>` : ''}
        </div>
        <div class="ca-shots-track" id="caShotsTrack">
          ${app.screenshots.map((url, idx) => `
          <div class="ca-shot-item">
            <img src="${url}" alt="Tela ${idx + 1} do aplicativo ${app.name}" loading="lazy">
          </div>`).join('\n')}
        </div>
      </div>
    </section>`;
    }

    // Avaliações (simétricas: 3 colunas quando houver 3 reviews; 2 colunas quando 4 ou 6)
    let reviewsSectionHtml = '';
    if (app.reviews && app.reviews.length > 0) {
      const gridModifier = app.reviews.length === 3 ? ' ca-reviews-grid--3' : '';
      const revLabel = app.reviewsCount && app.reviewsCount !== 'Novo'
        ? `Baseado em ${app.reviewsCount} avaliações`
        : 'Avaliações de usuários';

      reviewsSectionHtml = `
    <section class="ca-section ca-section--tinted" id="avaliacoes">
      <div class="classa-wrap">
        <div class="ca-section-header">
          <span class="ca-eyebrow">Quem usa recomenda</span>
          <h2 class="ca-section-title">Avaliado com ${app.rating || '4.8'} estrelas</h2>
        </div>

        <div class="ca-reviews-summary">
          <div class="ca-score-big">${app.rating || '4.8'}</div>
          <div class="ca-score-meta">
            <span class="ca-stars">★★★★★</span>
            <span>${revLabel}</span>
          </div>
        </div>

        <div class="ca-reviews-grid${gridModifier}">
          ${app.reviews.map(rev => {
            const initials = rev.name.trim().split(/\s+/).map(n => n[0]).join('').substring(0, 2).toUpperCase();
            return `
          <article class="ca-review-card">
            <p class="ca-review-quote">"${rev.comment}"</p>
            <div class="ca-review-footer">
              <div class="ca-reviewer">
                <span class="ca-avatar" aria-hidden="true">${initials}</span>
                <div>
                  <strong>${rev.name}</strong>
                  <span>${rev.role}</span>
                </div>
              </div>
              <span class="ca-stars" aria-label="${rev.rating} de 5 estrelas">${'★'.repeat(rev.rating)}</span>
            </div>
          </article>`;
          }).join('\n')}
        </div>
      </div>
    </section>`;
    }

    // Política de privacidade e Termos
    const privacyContentHtml = (app.privacyPolicy && app.privacyPolicy.length > 0)
      ? app.privacyPolicy.map(section => `
      <h2>${section.title}</h2>
      ${section.paragraphs.map(p => `<p>${p}</p>`).join('\n')}`).join('\n')
      : '<p>Política de privacidade indisponível no momento.</p>';

    const termsContentHtml = (app.termsOfUse && app.termsOfUse.length > 0)
      ? app.termsOfUse.map(section => `
      <h2>${section.title}</h2>
      ${section.paragraphs.map(p => `<p>${p}</p>`).join('\n')}`).join('\n')
      : '<p>Termos de uso indisponíveis no momento.</p>';

    const phoneScreenshot = app.phoneScreenshot || (app.screenshots && app.screenshots.length > 0 ? app.screenshots[0] : app.icon);
    const appIconAbs = app.icon.startsWith('../') ? app.icon.replace('../', '') : app.icon;
    const reviewsPillLabel = app.reviewsCount && app.reviewsCount !== 'Novo'
      ? `${app.reviewsCount} avaliações`
      : 'Lançamento';

    // Template dedicado se existir (ex.: cartazpromocional.html), senão padrão light-first (landing.html)
    const customTemplatePath = path.join(templatesDir, `${app.id}.html`);
    const activeLandingTemplate = fs.existsSync(customTemplatePath)
      ? fs.readFileSync(customTemplatePath, 'utf-8')
      : landingTemplate;

    const cpScreenshotCaptions = [
      'Galeria com +80 encartes temáticos',
      'Monte encartes completos no celular',
      'Exporte em PDF pronto para imprimir',
      'Cartazes de gôndola e hortifrúti',
      'Divulgue no WhatsApp e Instagram'
    ];

    const cpScreenshotsHtml = (app.screenshots || []).map((url, idx) => `
            <figure class="cp-shot-item">
              <img src="${url}" alt="${cpScreenshotCaptions[idx] || `Tela ${idx + 1} do aplicativo ${app.name}`}" loading="lazy">
              <figcaption class="cp-shot-caption">${cpScreenshotCaptions[idx] || `Tela ${idx + 1}`}</figcaption>
            </figure>`).join('\n');

    const cpReviewsHtml = (app.reviews || []).map(rev => {
      const initials = rev.name.trim().split(/\s+/).map(n => n[0]).join('').substring(0, 2).toUpperCase();
      return `
          <article class="cp-review-card">
            <p class="cp-review-quote">"${rev.comment}"</p>
            <div class="cp-review-footer">
              <div class="cp-reviewer">
                <span class="cp-avatar" aria-hidden="true">${initials}</span>
                <div>
                  <strong>${rev.name}</strong>
                  <span>${rev.role}</span>
                </div>
              </div>
              <span class="cp-stars" aria-label="${rev.rating} de 5 estrelas">${'★'.repeat(rev.rating)}</span>
            </div>
          </article>`;
    }).join('\n');

    const compiledLandingHtml = activeLandingTemplate
      .replace(/{{APP_ID}}/g, app.id)
      .replace(/{{APP_NAME}}/g, app.name)
      .replace(/{{APP_TAGLINE}}/g, app.tagline)
      .replace(/{{APP_DESCRIPTION}}/g, app.description)
      .replace(/{{APP_CATEGORY}}/g, app.category)
      .replace(/{{APP_ICON}}/g, app.icon)
      .replace(/{{APP_ICON_ABS}}/g, appIconAbs)
      .replace(/{{THEME_PRIMARY}}/g, app.theme.primary)
      .replace(/{{THEME_SECONDARY}}/g, app.theme.secondary)
      .replace(/{{THEME_DARK}}/g, app.theme.dark)
      .replace(/{{THEME_LIGHT}}/g, app.theme.light)
      .replace(/{{HEADER_CTA_HTML}}/g, headerCtaHtml)
      .replace(/{{DOWNLOAD_BUTTONS_HTML}}/g, downloadButtonsHtml)
      .replace(/{{HERO_TRUST_CHECKS}}/g, heroTrustChecksHtml)
      .replace(/{{FEATURES_LIST}}/g, featuresHtml)
      .replace(/{{SCREENSHOTS_SECTION}}/g, screenshotsSectionHtml)
      .replace(/{{REVIEWS_SECTION}}/g, reviewsSectionHtml)
      .replace(/{{MID_CTA_SECTION}}/g, midCtaSectionHtml)
      .replace(/{{STICKY_BAR_HTML}}/g, stickyBarHtml)
      .replace(/{{FOOTER_CLASS}}/g, footerClass)
      .replace(/{{APP_RATING}}/g, app.rating || '4.8')
      .replace(/{{APP_REVIEWS_COUNT}}/g, app.reviewsCount || '1.000')
      .replace(/{{APP_REVIEWS_LABEL}}/g, reviewsPillLabel)
      .replace(/{{PHONE_SCREENSHOT}}/g, phoneScreenshot)
      .replace(/{{PLAY_STORE_URL}}/g, playLink || '#')
      .replace(/{{APP_STORE_URL}}/g, iosLink || '#')
      .replace(/{{APP_STORE_LIVE_URL}}/g, hasLiveIos ? iosLink : '')
      .replace(/{{CP_SCREENSHOTS}}/g, cpScreenshotsHtml)
      .replace(/{{CP_REVIEWS}}/g, cpReviewsHtml);

    fs.writeFileSync(path.join(appDestDir, 'index.html'), compiledLandingHtml);

    // Bloco oficial de identificação (Google Play Compliance)
    let docIdentityBlockHtml = '';
    if (app.storeDetails) {
      const details = app.storeDetails;
      const items = [];
      if (details.storeAppName) items.push({ label: 'Aplicativo (Google Play)', value: details.storeAppName });
      if (details.alternateNames) items.push({ label: 'Nomes Associados', value: details.alternateNames });
      if (details.packageId) items.push({ label: 'Identificador do Pacote (Package ID)', value: details.packageId });
      if (details.developerName) items.push({ label: 'Desenvolvedor (Google Play)', value: details.developerName });
      if (details.legalEntity) items.push({ label: 'Responsável / Pessoa Física ou Jurídica', value: details.legalEntity });
      if (details.contactEmail) items.push({ label: 'E-mail de Contato e Privacidade', value: details.contactEmail });

      if (items.length > 0) {
        docIdentityBlockHtml = `
          <div class="doc-identity-card">
            <div class="doc-identity-title">Identificação Oficial do Aplicativo e Desenvolvedor</div>
            <div class="doc-identity-grid">
              ${items.map(item => `
              <div class="doc-identity-item">
                <span class="doc-identity-label">${item.label}</span>
                <span class="doc-identity-value">${item.value}</span>
              </div>`).join('')}
            </div>
          </div>`;
      }
    }

    const developerNameFooter = (app.storeDetails && app.storeDetails.footerDeveloper)
      ? app.storeDetails.footerDeveloper
      : 'ClassA Tecnologia';

    const compiledPrivacyHtml = documentTemplate
      .replace(/{{APP_NAME}}/g, app.name)
      .replace(/{{APP_CATEGORY}}/g, app.category)
      .replace(/{{APP_ICON}}/g, app.icon)
      .replace(/{{THEME_PRIMARY}}/g, app.theme.primary)
      .replace(/{{DOC_TITLE}}/g, 'Política de Privacidade')
      .replace(/{{DOC_IDENTITY_BLOCK}}/g, docIdentityBlockHtml)
      .replace(/{{DEVELOPER_NAME}}/g, developerNameFooter)
      .replace(/{{DOC_CONTENT}}/g, privacyContentHtml);

    fs.writeFileSync(path.join(appDestDir, 'privacidade.html'), compiledPrivacyHtml);

    const compiledTermsHtml = documentTemplate
      .replace(/{{APP_NAME}}/g, app.name)
      .replace(/{{APP_CATEGORY}}/g, app.category)
      .replace(/{{APP_ICON}}/g, app.icon)
      .replace(/{{THEME_PRIMARY}}/g, app.theme.primary)
      .replace(/{{DOC_TITLE}}/g, 'Termos de Uso')
      .replace(/{{DOC_IDENTITY_BLOCK}}/g, docIdentityBlockHtml)
      .replace(/{{DEVELOPER_NAME}}/g, developerNameFooter)
      .replace(/{{DOC_CONTENT}}/g, termsContentHtml);

    fs.writeFileSync(path.join(appDestDir, 'termos.html'), compiledTermsHtml);
  }

  // Gerar página inicial do Portal (index.html na raiz)
  console.log('🗂️ Gerando página inicial do Portal...');

  const categories = Array.from(new Set(apps.map(a => a.category))).sort((a, b) => a.localeCompare(b));
  const categoryPillsHtml = [
    `<button type="button" class="ca-filter-pill is-active" data-cat="all">Todos (${apps.length})</button>`,
    ...categories.map(cat => `<button type="button" class="ca-filter-pill" data-cat="${cat}">${cat}</button>`)
  ].join('\n          ');

  const appLinksListHtml = apps.map(app => {
    const portalIconSrc = app.icon.startsWith('../') ? app.icon.replace('../', '') : app.icon;
    const hasAndroid = isLiveUrl(app.links && app.links.playStore);
    const hasIos = isLiveUrl(app.links && app.links.appStore);
    const storeTags = [];
    if (hasAndroid) storeTags.push(`<span class="ca-store-tag">Android</span>`);
    if (hasIos) storeTags.push(`<span class="ca-store-tag">iOS</span>`);
    if (!hasAndroid && !hasIos) storeTags.push(`<span class="ca-store-tag ca-store-tag--soon">Em breve</span>`);

    const searchText = `${app.name} ${app.category} ${app.tagline}`.replace(/"/g, '&quot;');

    return `
        <a href="${app.id}/" class="ca-app-card" data-category="${app.category}" data-search="${searchText}" style="--card-accent: ${app.theme.primary}">
          <div>
            <div class="ca-app-card-top">
              <img src="${portalIconSrc}" alt="${app.name}" class="ca-app-card-icon" loading="lazy">
              <div class="ca-app-card-meta">
                <h3>${app.name}</h3>
                <div class="ca-app-card-badges">
                  <span class="ca-cat-pill">${app.category}</span>
                  <span><span class="ca-stars">★</span> ${app.rating || '4.8'}</span>
                </div>
              </div>
            </div>
            <p class="ca-app-card-desc" style="margin-top: 12px;">${app.tagline}</p>
          </div>
          <div class="ca-app-card-foot">
            <div class="ca-store-tags">${storeTags.join('')}</div>
            <span class="ca-card-link">Ver detalhes →</span>
          </div>
        </a>`;
  }).join('\n');

  const compiledHomeHtml = homeTemplate
    .replace(/{{PORTAL_CATEGORY_PILLS}}/g, categoryPillsHtml)
    .replace(/{{PORTAL_APPS_COUNT}}/g, String(apps.length))
    .replace(/{{APP_LINKS_LIST}}/g, appLinksListHtml);

  fs.writeFileSync(path.join(__dirname, 'index.html'), compiledHomeHtml);

  console.log('🎉 Compilação concluída com sucesso! Estrutura física gerada na raiz.');
}

build();
