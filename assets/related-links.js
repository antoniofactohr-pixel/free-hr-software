/* Internal interlinking module.
   Injects a contextual "related pages" block (keyword-rich anchor text + correct
   paths) into any [data-related-links] placeholder, based on the current page.
   One file drives interlinking for the whole site -> better crawl depth in GSC. */
(function () {
  var PAGES = {
    home:       { href: '/',                                                title: 'Free HR Software for small teams', desc: 'HR tools, free for up to 20 employees', icon: '<path d="M3 11.5 12 4l9 7.5M5 10v10h14V10"/>' },
    freetools:  { href: '/free-tools/',                                     title: 'Free HR tools (no signup)',        desc: 'Payslips and HR letters in one place', icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
    payslip:    { href: '/payslip-generator/',                              title: 'Free Payslip Generator',           desc: 'Create a salary slip and download as PDF', icon: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-2.5-1.6L14 21l-2-1.6L10 21l-2.5-1.6L5 21V4a1 1 0 0 1 1-1zM9 8h6M9 12h6"/>' },
    offer:      { href: '/offer-letter-generator/',                         title: 'Offer Letter Generator',           desc: 'Draft professional offer letters fast', icon: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 13h8M8 16h5"/>' },
    experience: { href: '/experience-letter-generator/',                    title: 'Experience Letter Generator',      desc: 'Issue work experience certificates', icon: '<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 21l-4.9-2.6.9-5.5-4-3.9 5.5-.8z"/>' },
    blog:       { href: '/blog/',                                           title: 'HR guides on the blog',            desc: 'Tips and how-tos for small HR teams', icon: '<path d="M4 5h13a1 1 0 0 1 1 1v13a2 2 0 0 0 2-2V8M4 5a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h12M7 8h7M7 12h7M7 16h4"/>' },
    blogpost:   { href: '/blog/what-can-you-manage-with-free-hr-software/', title: 'What can you manage with free HR software?', desc: 'A guide to the HR essentials', icon: '<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2zM4 17h16"/>' },
    about:      { href: '/about-us/',                                       title: 'About Free HR Software by factoHR', desc: 'Who we are and why HR is free', icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>' }
  };

  var RELATED = {
    '/':                                                ['freetools', 'payslip', 'offer', 'blog'],
    '/free-tools/':                                     ['payslip', 'offer', 'experience', 'blog'],
    '/payslip-generator/':                              ['offer', 'experience', 'freetools', 'blogpost'],
    '/offer-letter-generator/':                         ['experience', 'payslip', 'freetools', 'blogpost'],
    '/experience-letter-generator/':                    ['offer', 'payslip', 'freetools', 'blogpost'],
    '/blog/':                                           ['blogpost', 'freetools', 'payslip', 'about'],
    '/blog/what-can-you-manage-with-free-hr-software/': ['payslip', 'offer', 'experience', 'freetools'],
    '/about-us/':                                       ['freetools', 'payslip', 'blog', 'home']
  };

  var HEADINGS = {
    '/blog/':                                           'Read more on the HR blog',
    '/blog/what-can-you-manage-with-free-hr-software/': 'Try these free HR tools',
    '/about-us/':                                       'Explore Free HR Software'
  };

  function norm(p) {
    p = p.replace(/index\.html$/, '');
    if (p.length > 1 && p.charAt(p.length - 1) !== '/') p += '/';
    return p;
  }

  var path = norm(window.location.pathname);
  var keys = RELATED[path];
  if (!keys) return;
  var heading = HEADINGS[path] || 'Explore more free HR tools';

  function card(key) {
    var p = PAGES[key];
    if (!p) return '';
    return '<a class="rl-card" href="' + p.href + '">' +
      '<span class="rl-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p.icon + '</svg></span>' +
      '<span class="rl-text"><span class="rl-title">' + p.title + '</span><span class="rl-desc">' + p.desc + '</span></span>' +
      '<svg class="rl-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
    '</a>';
  }

  var html = '<section class="rl-section no-print" aria-labelledby="rl-heading">' +
    '<div class="rl-container">' +
      '<h2 id="rl-heading" class="rl-heading">' + heading + '</h2>' +
      '<div class="rl-grid">' + keys.map(card).join('') + '</div>' +
    '</div>' +
  '</section>';

  function mount() {
    document.querySelectorAll('[data-related-links]').forEach(function (node) {
      node.innerHTML = html;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
