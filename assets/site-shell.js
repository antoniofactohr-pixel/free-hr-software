(function () {
  var currentPath = window.location.pathname.replace(/\/index\.html$/, '/');
  var year = new Date().getFullYear();

  var resources = [
    {
      title: 'Free Tools',
      text: 'Payslips & HR letters, free',
      href: '/free-tools/',
      icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
    },
    {
      title: 'Blog',
      text: 'Guides for small HR teams',
      href: '/blog/',
      icon: '<path d="M4 5h13a1 1 0 0 1 1 1v13a2 2 0 0 0 2-2V8M4 5a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h12M7 8h7M7 12h7M7 16h4" stroke-linejoin="round"/>'
    }
  ];

  function isActive(href) {
    return currentPath === href || (href !== '/' && currentPath.indexOf(href) === 0);
  }

  function topHref(anchor) {
    return currentPath === '/' ? anchor : '/' + anchor;
  }

  function navLink(label, href) {
    return '<a href="' + href + '" class="site-nav-link' + (isActive(href) ? ' is-active' : '') + '">' + label + '</a>';
  }

  function logoMark(cls) {
    return '<svg class="' + cls + '" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="24" fill="#3B82F6"/>' +
      '<circle cx="24" cy="14.5" r="4.4" fill="#fff"/>' +
      '<path d="M10.8 19.4C14.8 22.1 19.2 23.4 24 23.4S33.2 22.1 37.2 19.4C35.1 24.4 31.6 27 27.6 27.8L25.3 38.6C25 40 23 40 22.7 38.6L20.4 27.8C16.4 27 12.9 24.4 10.8 19.4Z" fill="#fff"/>' +
    '</svg>';
  }

  function headerLogo() {
    return '<a href="/" class="site-header-logo" aria-label="Free HR Software by factoHR home">' +
      logoMark('site-logo-mark') +
      '<span class="site-logo-text"><span class="site-logo-word">factoHR</span><span class="site-logo-sub">Free HR Software</span></span>' +
    '</a>';
  }

  function footerBrand() {
    return '<a href="/" class="site-footer-brand" aria-label="Free HR Software by factoHR home">' +
      logoMark('site-footer-logo-mark') +
      '<span class="site-footer-logo-text"><span class="site-footer-logo-word">factoHR</span><span class="site-footer-logo-sub">Free HR Software</span></span>' +
    '</a>';
  }

  function resourceItem(item) {
    return '<a href="' + item.href + '" class="site-menu-item">' +
      '<span class="site-menu-icon"><svg class="site-menu-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' + item.icon + '</svg></span>' +
      '<span><span class="site-menu-title">' + item.title + '</span><span class="site-menu-text">' + item.text + '</span></span>' +
    '</a>';
  }

  function resourcesDropdown() {
    return '<div class="site-resources" data-site-resources>' +
      '<button type="button" class="site-nav-link site-resources-button" aria-expanded="false" aria-controls="site-resources-menu" data-site-resources-button>' +
        'Resources' +
        '<svg class="site-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd"/></svg>' +
      '</button>' +
      '<div id="site-resources-menu" class="site-resources-menu" data-site-resources-menu>' +
        '<div class="site-resources-panel">' + resources.map(resourceItem).join('') + '</div>' +
      '</div>' +
    '</div>';
  }

  function mobileResourceLinks() {
    return resources.map(function (item) {
      return '<a href="' + item.href + '" class="site-mobile-sub-link">' + item.title + '</a>';
    }).join('');
  }

  function headerHTML() {
    return '<header class="site-header no-print">' +
      '<nav class="site-shell-container site-header-row" aria-label="Primary">' +
        headerLogo() +
        '<div class="site-desktop-nav">' +
          resourcesDropdown() +
          navLink('About Us', '/about-us/') +
          navLink('Contact Us', topHref('#contact')) +
        '</div>' +
        '<div class="site-actions">' +
          '<a href="https://go.factohr.com/" class="site-primary-cta">Start Free</a>' +
          '<button class="site-menu-button" type="button" aria-expanded="false" aria-controls="site-mobile-menu" data-site-menu-button>' +
            '<span class="sr-only">Toggle navigation menu</span>' +
            '<svg class="site-menu-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>' +
            '<svg class="site-menu-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
      '</nav>' +
      '<div id="site-mobile-menu" class="site-mobile-menu" data-site-mobile-menu>' +
        '<div class="site-shell-container site-mobile-links">' +
          '<button type="button" class="site-mobile-resource-button" aria-expanded="false" data-site-mobile-resources-button>Resources <svg class="site-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd"/></svg></button>' +
          '<div class="site-mobile-resources" data-site-mobile-resources>' + mobileResourceLinks() + '</div>' +
          '<a href="' + '/about-us/' + '" class="site-mobile-link">About Us</a>' +
          '<a href="' + topHref('#contact') + '" class="site-mobile-link">Contact Us</a>' +
          '<a href="https://go.factohr.com/" class="site-primary-cta site-mobile-cta">Start Free</a>' +
        '</div>' +
      '</div>' +
    '</header>';
  }

  function footerHTML() {
    return '<footer id="contact" class="site-footer no-print" aria-labelledby="site-footer-heading">' +
      '<h2 id="site-footer-heading" class="sr-only">Site footer</h2>' +
      '<div class="site-shell-container site-footer-inner">' +
        '<div class="site-footer-grid">' +
          '<div class="site-footer-brand-col">' +
            footerBrand() +
            '<p class="site-footer-copy">Free HR software for small teams in India. Manage employee data, generate letters, and run payslips for up to 20 employees.</p>' +
            '<a href="https://go.factohr.com/" class="site-footer-cta">Start Free <span aria-hidden="true">-></span></a>' +
          '</div>' +
          '<nav class="site-footer-col" aria-label="Company">' +
            '<h3 class="site-footer-heading">Company</h3>' +
            '<ul class="site-footer-list">' +
              '<li><a href="' + '/about-us/' + '">About Us</a></li>' +
              '<li><a href="https://factohr.com/plans/" target="_blank" rel="noopener noreferrer">Pricing</a></li>' +
              '<li><a href="' + topHref('#contact') + '">Contact</a></li>' +
            '</ul>' +
          '</nav>' +
          '<nav class="site-footer-col" aria-label="Resources">' +
            '<h3 class="site-footer-heading">Resources</h3>' +
            '<ul class="site-footer-list">' +
              resources.map(function (item) { return '<li><a href="' + item.href + '">' + item.title + '</a></li>'; }).join('') +
            '</ul>' +
          '</nav>' +
          '<div class="site-footer-contact-col">' +
            '<h3 class="site-footer-heading">Contact</h3>' +
            '<address class="site-footer-contact">' +
              '<p><span class="site-contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span><strong>factoHR Registered Office</strong><br>20-21, Pranav Complex, Kanaiya Chowk,<br>Raiya Road, Rajkot, Gujarat 360007, India</span></p>' +
              '<p><span class="site-contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 0 1 2-2h2.3a1 1 0 0 1 1 .76l1 3.6a1 1 0 0 1-.5 1.13l-1.6.9a13 13 0 0 0 6 6l.9-1.6a1 1 0 0 1 1.13-.5l3.6 1a1 1 0 0 1 .76 1V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5z"/></svg></span><a href="tel:+917820003100">+91 78200 03100</a></p>' +
              '<p><span class="site-contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7l9 6 9-6M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg></span><a href="mailto:sales@factohr.com">sales@factohr.com</a></p>' +
            '</address>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer-bottom">' +
          '<p>&copy; ' + year + ' Free HR Software by factoHR. All rights reserved.</p>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  function mountHeaderInteractions(root) {
    var menuButton = root.querySelector('[data-site-menu-button]');
    var mobileMenu = root.querySelector('[data-site-mobile-menu]');
    var resourcesWrap = root.querySelector('[data-site-resources]');
    var resourcesButton = root.querySelector('[data-site-resources-button]');
    var mobileResourcesButton = root.querySelector('[data-site-mobile-resources-button]');
    var mobileResources = root.querySelector('[data-site-mobile-resources]');

    if (menuButton && mobileMenu) {
      menuButton.addEventListener('click', function () {
        var open = mobileMenu.classList.toggle('is-open');
        menuButton.classList.toggle('is-open', open);
        menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    if (resourcesWrap && resourcesButton) {
      function setOpen(open) {
        resourcesWrap.classList.toggle('is-open', open);
        resourcesButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      resourcesButton.addEventListener('click', function () {
        setOpen(!resourcesWrap.classList.contains('is-open'));
      });
      resourcesWrap.addEventListener('mouseenter', function () { setOpen(true); });
      resourcesWrap.addEventListener('mouseleave', function () { setOpen(false); });
      document.addEventListener('click', function (event) {
        if (!resourcesWrap.contains(event.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') setOpen(false);
      });
    }

    if (mobileResourcesButton && mobileResources) {
      mobileResourcesButton.addEventListener('click', function () {
        var open = mobileResources.classList.toggle('is-open');
        mobileResourcesButton.classList.toggle('is-open', open);
        mobileResourcesButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    var header = root.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        header.classList.toggle('is-scrolled', y > 8);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  function mount() {
    document.querySelectorAll('[data-site-header]').forEach(function (node) {
      node.innerHTML = headerHTML();
      mountHeaderInteractions(node);
    });
    document.querySelectorAll('[data-site-footer]').forEach(function (node) {
      node.innerHTML = footerHTML();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
