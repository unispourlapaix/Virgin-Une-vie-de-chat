// The shared seven-language catalog also supplies the prologue.
function setIntroLanguage(lang){if(typeof I18n!=='undefined')I18n.setLanguage(lang)}
document.getElementById('intro-language').addEventListener('change',e=>setIntroLanguage(e.target.value));
