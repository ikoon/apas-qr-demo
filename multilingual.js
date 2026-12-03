(function () {
  'use strict';
  var languages = window.APAS_LANGUAGES;
  var params = new URLSearchParams(window.location.search);
  var language = params.get('lang') || (params.has('code') ? 'ko' : 'en');
  if (!Object.prototype.hasOwnProperty.call(languages, language)) language = 'en';
  var translation = languages[language];
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
  document.querySelectorAll('[data-i18n]').forEach(function (element) {
    var value = translation.content[element.dataset.i18n];
    if (typeof value === 'string') element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-attrs]').forEach(function (element) {
    var values = translation.attributes[element.dataset.i18nAttrs];
    if (!values) return;
    Object.keys(values).forEach(function (attribute) {
      if (values[attribute] === null) element.removeAttribute(attribute);
      else element.setAttribute(attribute, values[attribute]);
    });
  });
  document.querySelectorAll('[data-language]').forEach(function (link) {
    if (link.dataset.language === language) link.setAttribute('aria-current', 'page');
  });
  document.querySelectorAll('input[placeholder]').forEach(function (input) {
    input.setAttribute('aria-label', input.placeholder);
  });
  // Navigation reloads the same HTML with a language parameter. This ensures
  // the original popup and order handlers initialize with the correct locale.
})();
