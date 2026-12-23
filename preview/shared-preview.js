/* Shared interactions for isolated Sahitya Batayan preview mockups only. */
(function(){
  'use strict';
  function init(){
    document.querySelectorAll('[data-brand-logo]').forEach(function(img){
      img.addEventListener('error',function(){img.setAttribute('data-logo-failed','true');});
      if(img.complete && img.naturalWidth===0) img.setAttribute('data-logo-failed','true');
    });
    var nav=document.querySelector('nav');
    var menu=document.querySelector('[data-menu-toggle]');
    if(nav && menu){
      nav.setAttribute('data-collapsed',window.matchMedia('(max-width: 760px)').matches?'true':'false');
      menu.addEventListener('click',function(){
        var collapsed=nav.getAttribute('data-collapsed')==='true';
        nav.setAttribute('data-collapsed',collapsed?'false':'true');
        menu.setAttribute('aria-expanded',collapsed?'true':'false');
      });
    }
    var searchToggle=document.querySelector('[data-search-toggle]');
    var searchForm=document.querySelector('[data-search-form]');
    var searchInput=document.querySelector('[data-search-input]');
    if(searchToggle && searchForm){
      searchToggle.addEventListener('click',function(){
        var open=searchForm.hidden;
        searchForm.hidden=!open;
        searchToggle.setAttribute('aria-expanded',open?'true':'false');
        if(open && searchInput) searchInput.focus();
      });
      searchForm.addEventListener('submit',function(event){
        event.preventDefault();
        var q=(searchInput.value||'').trim().toLocaleLowerCase('bn');
        var candidates=[].slice.call(document.querySelectorAll('main article,.poem,.feature,.card,.list article'));
        var matches=[];
        candidates.forEach(function(node){
          var match=!q || node.textContent.toLocaleLowerCase('bn').indexOf(q)!==-1;
          node.hidden=!match;
          if(match && q) matches.push(node);
        });
        var old=document.querySelector('[data-search-result]');
        if(old) old.remove();
        var status=document.createElement('p');
        status.setAttribute('data-search-result','');
        status.setAttribute('role','status');
        status.className='meta';
        status.textContent=q?(matches.length?'মিল পাওয়া গেছে: '+matches.length+'টি':'কোনো মিল পাওয়া যায়নি'):'সার্চের শব্দ লিখুন';
        searchForm.insertAdjacentElement('afterend',status);
        if(matches[0]) matches[0].scrollIntoView({behavior:'smooth',block:'center'});
      });
    }
    var theme=document.querySelector('[data-theme-toggle]');
    if(theme) theme.addEventListener('click',function(){
      var dark=document.body.classList.toggle('preview-dark');
      theme.setAttribute('aria-pressed',dark?'true':'false');
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();