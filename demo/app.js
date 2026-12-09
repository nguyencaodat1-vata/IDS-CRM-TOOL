// A previously cached login document still loads this module.
const page = new URL(location.href);
if (page.searchParams.get('demoVersion') !== '12') {
  page.searchParams.set('demoVersion', '12');
  location.replace(page.href);
} else {
  import('./assets/login.js').catch(() => {
    const error = document.getElementById('login-error');
    error.hidden = false;
    error.textContent = 'Vui lòng tải lại trang để mở bản demo mới.';
  });
}
