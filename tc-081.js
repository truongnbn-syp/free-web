(function () {
  const cases = [
    ['consent-step1', 'consent/step1', 'Fixture chung; consent match'],
    ['consent2', 'consent2', 'Fixture chung; consent không match'],
    ['wide-path', 'wide/path', 'Fixture chung; wildcard prefix'],
    ['exact-child', 'exact/child', 'Fixture chung; exact có child'],
    ['exact-trailing-slash', 'exact/', 'Fixture chung; exact có slash cuối'],
    ['casepath', 'casepath', 'Fixture chung; khác hoa thường'],
    ['hostcase', 'hostCase', 'Fixture chung; pattern host viết hoa'],
    ['origin-http', 'origin-http/step1', 'Biến thể http (giữ origin hiện tại)'],
    ['origin-port-8443', 'origin-port-8443/step1', 'Biến thể port 8443 (giữ origin hiện tại)'],
    ['origin-www', 'origin-www/step1', 'Biến thể www (giữ origin hiện tại)'],
    ['consent-query', 'consent/step1?A=1', 'Fixture chung; consent có query'],
    ['page-query', 'page?A=1', 'Fixture chung; query khớp chính xác'],
    ['page-query-extra', 'page?A=1&B=2', 'Fixture chung; query thêm tham số'],
    ['page-query-reversed', 'page?B=2&A=1', 'Fixture chung; query đổi thứ tự'],
    ['app-hash', 'app#/consent', 'Fixture chung; hash trên URL'],
    ['app-query-hash', 'app?A=1#/consent', 'Fixture chung; query và hash'],
    ['page-query-hash', 'page?A=1#top', 'Fixture chung; query và hash không khớp'],
    ['middle', 'x/middle', 'Fixture chung; wildcard giữa không có wildcard cuối'],
    ['multi-wild', 'multi123wild', 'Fixture chung; wildcard giữa pattern'],
    ['unicode-encoded', '%E5%90%8C%E6%84%8F/step1', 'Fixture chung; path Unicode percent-encoded'],
    ['consent-whitelist-any', 'consent/step1', 'Độc lập: white_list=["*"]'],
    ['mask-both', 'mask-both', 'Fixture chung; transparent và mask cùng match'],
    ['invalid-patterns', 'invalid/step1', 'Fixture chung; pattern không hợp lệ cạnh pattern hợp lệ'],
    ['duplicate', 'duplicate', 'Fixture chung; pattern trùng'],
    ['blue-only-no-transparent', 'blue-only', 'Độc lập: transparent_list không đặt / []'],
    ['large-list', 'large/target', 'Độc lập: transparent_list lớn có large/*'],
    ['not-whitelisted', 'consent/step1', 'Độc lập: white_list chỉ cho b.jp (case từ chối)']
  ];

  const list = document.getElementById('tc081-list');
  const toggle = document.getElementById('tc081-toggle');
  const current = new URL(window.location.href);
  const basePath = current.pathname.replace(/(?:index\.html)?$/, '');

  cases.forEach(function (testCase) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const target = new URL(basePath + 'input-attributes-form/' + testCase[1], current.origin);
    link.href = target.href;
    link.textContent = testCase[2];
    const code = document.createElement('code');
    code.textContent = target.href;
    link.appendChild(code);
    item.appendChild(link);
    list.appendChild(item);
  });

  toggle.addEventListener('click', function () {
    const expanded = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Ẩn danh sách URL' : 'Hiện danh sách URL';
    list.hidden = !expanded;
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.tc081-menu')) {
      list.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Hiện danh sách URL';
    }
  });
})();
