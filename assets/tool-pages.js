(function () {
  function byName(form, name) {
    var field = form.querySelector('[name="' + name + '"]');
    return field ? field.value.trim() : '';
  }

  function money(value) {
    var num = Number(value || 0);
    return num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  function readableDate(value) {
    if (!value) return '';
    var date = new Date(value + 'T00:00:00');
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function fill(root, key, value) {
    root.querySelectorAll('[data-field="' + key + '"]').forEach(function (node) {
      node.textContent = value || node.getAttribute('data-fallback') || '';
    });
  }

  function num(form, name) { return Number(byName(form, name) || 0); }

  function updatePayslip(form, preview) {
    var earn = { basic: num(form, 'basic'), da: num(form, 'da'), hra: num(form, 'hra'), special: num(form, 'special'), other: num(form, 'other') };
    var ded = { epf: num(form, 'epf'), professionalTax: num(form, 'professionalTax'), tds: num(form, 'tds') };
    var gross = earn.basic + earn.da + earn.hra + earn.special + earn.other;
    var totalDeductions = ded.epf + ded.professionalTax + ded.tds;
    var net = Math.max(gross - totalDeductions, 0);

    ['companyName', 'companyAddress', 'employeeName', 'employeeId', 'designation', 'payPeriod', 'payDate', 'paidDays', 'lopDays'].forEach(function (k) {
      fill(preview, k, byName(form, k));
    });
    Object.keys(earn).forEach(function (k) { fill(preview, k, money(earn[k])); });
    Object.keys(ded).forEach(function (k) { fill(preview, k, money(ded[k])); });
    fill(preview, 'gross', money(gross));
    fill(preview, 'totalDeductions', money(totalDeductions));
    fill(preview, 'net', money(net));
  }

  function updateLetter(form, preview) {
    ['candidateName', 'employeeName', 'employeeCode', 'employeeAddress', 'companyName', 'companyAddress', 'companyContactName', 'companyContactTitle', 'companyPhone', 'companyEmail', 'companyWebsite', 'position', 'designation', 'location', 'salary', 'fixedSalary', 'variableSalary', 'benefits', 'preEmployment', 'documentsRequired', 'signerName', 'conduct'].forEach(function (key) {
      fill(preview, key, byName(form, key));
    });
    fill(preview, 'letterDate', readableDate(byName(form, 'letterDate')));
    fill(preview, 'offerDate', readableDate(byName(form, 'offerDate')));
    fill(preview, 'joiningDate', readableDate(byName(form, 'joiningDate')));
    fill(preview, 'startDate', readableDate(byName(form, 'startDate')));
    fill(preview, 'endDate', readableDate(byName(form, 'endDate')));
    fill(preview, 'today', new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }));
  }

  /* ---- Offer letter: 20+ role templates (data-driven, shares EXPERIENCE_TYPES) ---- */
  function initOffer(form, preview) {
    var current = 'general';
    var bodyEl = preview.querySelector('[data-offer-body]');
    var tabsWrap = form.querySelector('[data-offer-tabs]');
    var labelEl = form.querySelector('[data-offer-label]');
    var selectedEl = form.querySelector('[data-offer-selected]');
    var headerKeys = ['candidateName', 'employeeAddress', 'companyName', 'companyAddress', 'companyContactName', 'companyContactTitle', 'companyPhone', 'companyEmail', 'companyWebsite', 'signerName'];
    function val(name, fallback) { return byName(form, name) || fallback; }
    function render() {
      var t = EXPERIENCE_TYPES[current] || EXPERIENCE_TYPES.general;
      headerKeys.forEach(function (k) { fill(preview, k, byName(form, k)); });
      fill(preview, 'offerDate', readableDate(byName(form, 'offerDate')));
      var d = {
        candidateName: val('candidateName', '[Candidate name]'),
        position: val('position', '[Position]'),
        companyName: val('companyName', '[Company name]'),
        location: val('location', '[Work location]'),
        joiningDate: readableDate(byName(form, 'joiningDate')) || '[Joining date]',
        salary: val('salary', '[Annual CTC]'),
        fixedSalary: byName(form, 'fixedSalary'),
        variableSalary: byName(form, 'variableSalary'),
        benefits: val('benefits', 'company policy'),
        preEmployment: byName(form, 'preEmployment'),
        documentsRequired: byName(form, 'documentsRequired'),
        responsibilities: byName(form, 'responsibilities')
      };
      if (bodyEl) {
        var pay = (d.fixedSalary || d.variableSalary)
          ? '<ul class="space-y-1.5 rounded-lg bg-surface p-4 text-sm">'
            + '<li class="flex justify-between gap-4"><span>Total annual CTC</span><strong class="text-heading">' + d.salary + '</strong></li>'
            + (d.fixedSalary ? '<li class="flex justify-between gap-4"><span>Fixed component</span><strong class="text-heading">' + d.fixedSalary + '</strong></li>' : '')
            + (d.variableSalary ? '<li class="flex justify-between gap-4"><span>Variable / performance pay</span><strong class="text-heading">' + d.variableSalary + '</strong></li>' : '')
            + '</ul>'
          : '';
        bodyEl.innerHTML = '<p class="font-semibold text-heading">Subject: Offer of employment</p>'
          + '<p>Dear <strong class="text-heading">' + d.candidateName + '</strong>,</p>'
          + '<p>We are pleased to offer you the position of <strong class="text-heading">' + d.position + '</strong> at <strong class="text-heading">' + d.companyName + '</strong>. Your work location will be ' + d.location + '.</p>'
          + '<p>In this role, you will be responsible for ' + t.duties + (d.responsibilities ? ', including ' + d.responsibilities : '') + '.</p>'
          + '<p>Your proposed date of joining is <strong class="text-heading">' + d.joiningDate + '</strong>, and your annual CTC will be <strong class="text-heading">' + d.salary + '</strong>, subject to company policy and applicable deductions.</p>'
          + pay
          + '<p>You may be eligible for benefits such as ' + d.benefits + '.</p>'
          + (d.preEmployment ? '<p>This offer is subject to ' + d.preEmployment + '.</p>' : '')
          + (d.documentsRequired ? '<div><p class="font-semibold text-heading">Documents required at joining</p><p class="mt-1">' + d.documentsRequired + '</p></div>' : '')
          + '<p>We look forward to welcoming you to the team.</p>';
      }
      if (labelEl) labelEl.textContent = (t.focus || 'Key responsibilities') + ' (optional)';
      if (selectedEl) selectedEl.textContent = t.label;
    }
    if (tabsWrap && !tabsWrap.children.length) {
      Object.keys(EXPERIENCE_TYPES).forEach(function (k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'exp-tile' + (k === current ? ' is-active' : '');
        b.setAttribute('data-offer-template', k);
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', k === current ? 'true' : 'false');
        b.textContent = EXPERIENCE_TYPES[k].label;
        b.addEventListener('click', function () {
          current = k;
          [].slice.call(tabsWrap.children).forEach(function (c) { var a = c === b; c.classList.toggle('is-active', a); c.setAttribute('aria-selected', a ? 'true' : 'false'); });
          render();
        });
        tabsWrap.appendChild(b);
      });
    }
    var searchEl = form.querySelector('[data-offer-search]');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        var q = searchEl.value.trim().toLowerCase();
        [].slice.call(tabsWrap.children).forEach(function (c) {
          c.style.display = (!q || c.textContent.toLowerCase().indexOf(q) > -1) ? '' : 'none';
        });
      });
    }
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    form.addEventListener('reset', function () { setTimeout(render, 0); });
    render();
  }

  /* ---- Experience letter: 20+ role templates (data-driven) ---- */
  function expP1(d) {
    return '<p>This is to certify that <strong class="text-heading">' + d.employeeName + '</strong> (Employee Code: <strong class="text-heading">' + d.employeeCode + '</strong>) was employed with <strong class="text-heading">' + d.companyName + '</strong> as <strong class="text-heading">' + d.designation + '</strong> from <strong class="text-heading">' + d.startDate + '</strong> to <strong class="text-heading">' + d.endDate + '</strong>.</p>';
  }
  function expClose() {
    return '<p>We appreciate their contribution to the organization and wish them continued success in their future endeavours.</p>';
  }
  function expTitle(t) {
    return '<h3 class="text-center text-lg font-extrabold uppercase tracking-wide text-heading">' + t + '</h3>';
  }
  // key: { label (button text), duties (role sentence), focus (adaptive field label), title (optional certificate title) }
  var EXPERIENCE_TYPES = {
    general:      { label: 'General',               duties: 'the core duties and responsibilities of the role', focus: 'Key responsibilities' },
    software:     { label: 'Software Developer',     duties: 'software design, development, testing, and deployment', focus: 'Technologies / projects' },
    python:       { label: 'Python Developer',       duties: 'Python application development, scripting, API integration, and automated testing', focus: 'Frameworks / projects' },
    java:         { label: 'Java Developer',         duties: 'Java application development, backend services, and API integration', focus: 'Frameworks / projects' },
    fullstack:    { label: 'Full Stack Developer',   duties: 'end-to-end web application development across the front-end and back-end', focus: 'Stack / projects' },
    frontend:     { label: 'Frontend Developer',     duties: 'building responsive user interfaces, component development, and UI optimization', focus: 'Frameworks / projects' },
    webdev:       { label: 'Web Developer',          duties: 'front-end and back-end web development, website maintenance, and bug fixing', focus: 'Technologies / projects' },
    dataanalyst:  { label: 'Data Analyst',           duties: 'data analysis, reporting, dashboard creation, and business insights', focus: 'Tools / domains' },
    teacher:      { label: 'Teacher',                duties: 'classroom teaching, lesson planning, student assessment, and academic mentoring', focus: 'Subjects / classes taught', title: 'Teaching Experience Certificate' },
    nurse:        { label: 'Nurse',                  duties: 'patient care, clinical procedures, medication administration, and ward management', focus: 'Department / unit', title: 'Nursing Experience Certificate' },
    accountant:   { label: 'Accountant',             duties: 'accounting, bookkeeping, financial reporting, and statutory compliance', focus: 'Accounting areas' },
    sales:        { label: 'Sales Executive',        duties: 'sales, client acquisition, target achievement, and relationship management', focus: 'Products / regions' },
    marketing:    { label: 'Marketing Executive',    duties: 'marketing campaigns, brand promotion, and lead generation', focus: 'Channels / campaigns' },
    digital:      { label: 'Digital Marketing',      duties: 'digital marketing, SEO, social media management, and online campaigns', focus: 'Channels / tools' },
    hr:           { label: 'HR Executive',           duties: 'recruitment, onboarding, payroll coordination, and employee engagement', focus: 'HR areas' },
    support:      { label: 'Customer Support',        duties: 'customer support, query resolution, and service coordination', focus: 'Process / channels' },
    designer:     { label: 'Graphic Designer',       duties: 'graphic design, branding, and creative asset development', focus: 'Tools / projects' },
    civil:        { label: 'Civil Engineer',         duties: 'site supervision, project execution, quality control, and reporting', focus: 'Projects / sites' },
    mechanical:   { label: 'Mechanical Engineer',    duties: 'design, maintenance, and quality inspection of mechanical systems', focus: 'Projects / machinery' },
    electrician:  { label: 'Electrician',            duties: 'electrical installation, maintenance, and repair work', focus: 'Sites / systems' },
    driver:       { label: 'Driver',                 duties: 'safe driving, vehicle upkeep, and timely transportation', focus: 'Vehicle / routes' },
    receptionist: { label: 'Receptionist',           duties: 'front-desk management, visitor handling, and call coordination', focus: 'Front-desk duties' },
    admin:        { label: 'Office Administrator',    duties: 'office administration, record keeping, and operational coordination', focus: 'Admin areas' },
    ba:           { label: 'Business Analyst',        duties: 'requirement gathering, process analysis, and stakeholder coordination', focus: 'Domains / projects' },
    pm:           { label: 'Project Manager',         duties: 'project planning, team coordination, delivery management, and reporting', focus: 'Projects managed' },
    writer:       { label: 'Content Writer',          duties: 'content writing, editing, and SEO content creation', focus: 'Content types' },
    labtech:      { label: 'Lab Technician',          duties: 'laboratory testing, sample analysis, and equipment handling', focus: 'Lab / tests' },
    pharmacist:   { label: 'Pharmacist',             duties: 'dispensing medication, inventory management, and patient guidance', focus: 'Pharmacy duties' }
  };
  function initExperience(form, preview) {
    var current = 'general';
    var bodyEl = preview.querySelector('[data-exp-body]');
    var tabsWrap = form.querySelector('[data-exp-tabs]');
    var labelEl = form.querySelector('[data-exp-label]');
    var selectedEl = form.querySelector('[data-exp-selected]');
    var headerKeys = ['companyName', 'companyAddress', 'companyPhone', 'companyEmail', 'companyWebsite', 'signerName', 'companyContactName', 'companyContactTitle'];
    function val(n, fb) { return byName(form, n) || fb; }
    function render() {
      var t = EXPERIENCE_TYPES[current] || EXPERIENCE_TYPES.general;
      headerKeys.forEach(function (k) { fill(preview, k, byName(form, k)); });
      fill(preview, 'letterDate', readableDate(byName(form, 'letterDate')));
      var d = {
        employeeName: val('employeeName', '[Employee name]'),
        employeeCode: val('employeeCode', '[Employee code]'),
        companyName: val('companyName', '[Company name]'),
        designation: val('designation', '[Designation]'),
        startDate: readableDate(byName(form, 'startDate')) || '[Joining date]',
        endDate: readableDate(byName(form, 'endDate')) || '[Last working date]',
        conduct: val('conduct', '[conduct]'),
        responsibilities: byName(form, 'responsibilities')
      };
      if (bodyEl) {
        bodyEl.innerHTML = expTitle(t.title || 'Experience Certificate') + expP1(d)
          + '<p>During this tenure, the employee worked as <strong class="text-heading">' + d.designation + '</strong> and was responsible for ' + t.duties
          + (d.responsibilities ? ', including ' + d.responsibilities : '')
          + '. Their overall conduct was found to be <strong class="text-heading">' + d.conduct + '</strong>.</p>'
          + expClose();
      }
      if (labelEl) labelEl.textContent = (t.focus || 'Key responsibilities') + ' (optional)';
      if (selectedEl) selectedEl.textContent = t.label;
    }
    if (tabsWrap && !tabsWrap.children.length) {
      Object.keys(EXPERIENCE_TYPES).forEach(function (k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'exp-tile' + (k === current ? ' is-active' : '');
        b.setAttribute('data-exp-template', k);
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', k === current ? 'true' : 'false');
        b.textContent = EXPERIENCE_TYPES[k].label;
        b.addEventListener('click', function () {
          current = k;
          [].slice.call(tabsWrap.children).forEach(function (c) { var a = c === b; c.classList.toggle('is-active', a); c.setAttribute('aria-selected', a ? 'true' : 'false'); });
          render();
        });
        tabsWrap.appendChild(b);
      });
    }
    var searchEl = form.querySelector('[data-exp-search]');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        var q = searchEl.value.trim().toLowerCase();
        [].slice.call(tabsWrap.children).forEach(function (c) {
          c.style.display = (!q || c.textContent.toLowerCase().indexOf(q) > -1) ? '' : 'none';
        });
      });
    }
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    form.addEventListener('reset', function () { setTimeout(render, 0); });
    render();
  }

  document.querySelectorAll('[data-tool-form]').forEach(function (form) {
    var type = form.getAttribute('data-tool-form');
    var preview = document.querySelector('[data-tool-preview="' + type + '"]');
    if (!preview) return;

    if (type === 'offer') { initOffer(form, preview); return; }
    if (type === 'experience') { initExperience(form, preview); return; }

    function update() {
      if (type === 'payslip') updatePayslip(form, preview);
      else updateLetter(form, preview);
    }

    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('reset', function () { setTimeout(update, 0); });
    update();
  });

  document.querySelectorAll('[data-action="print"]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
  });

  try {
    document.querySelectorAll('[data-year]').forEach(function (node) {
      node.textContent = new Date().getFullYear();
    });
  } catch (e) {}
})();
