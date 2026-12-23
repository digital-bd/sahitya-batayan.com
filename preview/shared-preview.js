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

    // Mockup-only category and author filters; no backend calls.
    document.querySelectorAll('[data-category-filter]').forEach(function(button){
      button.addEventListener('click',function(){
        var value=button.getAttribute('data-category-filter');
        var cards=[].slice.call(document.querySelectorAll('main .cards .card'));
        cards.forEach(function(card){
          var label=card.querySelector('.label');
          var match=value==='all'||(label&&label.textContent.trim()===value);
          card.hidden=!match;
        });
        document.querySelectorAll('[data-category-filter]').forEach(function(b){b.setAttribute('aria-pressed',b===button?'true':'false');});
        var status=document.querySelector('[data-filter-status]');
        if(status) status.textContent=value==='all'?'সব নমুনা লেখা দেখানো হচ্ছে।':'“'+value+'” বিভাগের নমুনা লেখা দেখানো হচ্ছে।';
      });
    });
    // Local reaction counters are illustrative and reset on reload.
    document.querySelectorAll('[data-reaction]').forEach(function(button){
      button.addEventListener('click',function(){
        var active=button.getAttribute('aria-pressed')==='true';
        button.setAttribute('aria-pressed',active?'false':'true');
        button.classList.toggle('is-selected',!active);
        var count=button.querySelector('span');
        if(count){var n=parseInt(count.textContent,10)||0;count.textContent=String(n+(active?-1:1));}
        var status=document.querySelector('[data-action-status]');
        if(status) status.textContent='নমুনা প্রতিক্রিয়া '+(active?'সরানো হয়েছে।':'যোগ করা হয়েছে।')+' এটি ডেটাবেজে সংরক্ষিত নয়।';
      });
    });
    var copyButton=document.querySelector('[data-share-copy]');
    if(copyButton) copyButton.addEventListener('click',function(){
      var status=document.querySelector('[data-action-status]');
      var done=function(){if(status)status.textContent='এই মকআপ পেজের লিংক কপি হয়েছে।';};
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done,function(){if(status)status.textContent='কপি করা যায়নি; ব্রাউজারের ঠিকানা থেকে লিংক কপি করুন।';});
      else if(status) status.textContent='এই ব্রাউজারে স্বয়ংক্রিয় কপি সমর্থিত নয়; ঠিকানা থেকে লিংক কপি করুন।';
    });
    var printButton=document.querySelector('[data-print-article]');
    if(printButton) printButton.addEventListener('click',function(){window.print();});
    var bodyCopy=document.querySelector('.bodycopy');
    document.querySelectorAll('[data-text-size]').forEach(function(button){
      button.addEventListener('click',function(){
        if(!bodyCopy)return;
        var current=parseFloat(getComputedStyle(bodyCopy).fontSize)||17;
        bodyCopy.style.fontSize=Math.max(13,Math.min(25,current+(button.dataset.textSize==='plus'?1:-1)))+'px';
      });
    });
    var commentForm=document.querySelector('[data-comment-form]');
    if(commentForm) commentForm.addEventListener('submit',function(event){
      event.preventDefault();
      var data=new FormData(commentForm),name=String(data.get('name')||'').trim(),comment=String(data.get('comment')||'').trim();
      if(!name||!comment)return;
      var preview=document.querySelector('[data-comment-preview]');
      var entry=document.createElement('div');entry.className='preview-comment-entry';
      var author=document.createElement('b');author.textContent=name;
      var body=document.createElement('p');body.textContent=comment;
      var note=document.createElement('small');note.className='meta';note.textContent='শুধু এই মকআপে দেখা যাচ্ছে; লাইভ সাইটে জমা হয়নি।';
      entry.append(author,body,note);preview.prepend(entry);
      var status=document.querySelector('[data-comment-status]');
      if(status)status.textContent='নমুনা মন্তব্য যোগ হয়েছে। এটি কোনো সার্ভার বা ডেটাবেজে পাঠানো হয়নি।';
      commentForm.reset();
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();