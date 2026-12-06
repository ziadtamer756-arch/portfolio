(function(){
  var btn = document.getElementById('lang');
  var root = document.documentElement;
  function apply(lang){
    var isEn = lang === 'en';
    root.lang = isEn ? 'en' : 'ar';
    root.dir = isEn ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function(el){
      if(!el.hasAttribute('data-ar')) el.setAttribute('data-ar', el.textContent);
      el.textContent = isEn ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });
    document.querySelectorAll('[data-lang-block]').forEach(function(el){
      el.hidden = el.getAttribute('data-lang-block') !== lang;
    });
    btn.textContent = isEn ? 'ع' : 'EN';
    btn.setAttribute('aria-label', isEn ? 'التبديل للعربية' : 'Switch to English');
    try { localStorage.setItem('lang', lang); } catch(e){}
  }
  btn.addEventListener('click', function(){
    apply(root.lang === 'en' ? 'ar' : 'en');
  });
  var saved = 'ar';
  try { saved = localStorage.getItem('lang') || 'ar'; } catch(e){}
  if(saved === 'en') apply('en');
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
