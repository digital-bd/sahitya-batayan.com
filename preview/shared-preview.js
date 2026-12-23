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
    var ticker=document.querySelector('.news-ticker');
    var tickerToggle=document.querySelector('[data-ticker-toggle]');
    if(ticker&&tickerToggle){
      tickerToggle.addEventListener('click',function(){
        var paused=ticker.classList.toggle('is-paused');
        tickerToggle.setAttribute('aria-pressed',paused?'true':'false');
        tickerToggle.textContent=paused?'চালু করুন':'বিরতি';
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
    // One local-only reaction can be selected at a time.
    document.querySelectorAll('[data-reaction]').forEach(function(button){
      var count=button.querySelector('.reaction-count');
      if(count) count.dataset.count=count.dataset.count||count.textContent.trim();
      button.addEventListener('click',function(){
        var wasSelected=button.getAttribute('aria-pressed')==='true';
        var selected=wasSelected?null:button.getAttribute('data-reaction');
        document.querySelectorAll('[data-reaction]').forEach(function(other){
          var active=other.getAttribute('data-reaction')===selected;
          other.setAttribute('aria-pressed',active?'true':'false');
          other.classList.toggle('is-selected',active);
          var n=other.querySelector('.reaction-count');
          if(n){var base=parseInt(n.dataset.count||n.textContent,10)||0;n.textContent=String(base+(active?1:0));}
        });
        var status=document.querySelector('[data-action-status]');
        if(status) status.textContent=selected?'আপনার নমুনা প্রতিক্রিয়া নির্বাচিত হয়েছে। এটি ডেটাবেজে সংরক্ষিত নয়।':'নমুনা প্রতিক্রিয়া নির্বাচন বাতিল হয়েছে।';
      });
    });
    var shareUrl=window.location.href;
    var shareTitle=document.querySelector('h1')?document.querySelector('h1').textContent.trim():document.title;
    document.querySelectorAll('[data-share]').forEach(function(link){
      var u=encodeURIComponent(shareUrl),t=encodeURIComponent(shareTitle),target=link.getAttribute('data-share');
      if(target==='facebook')link.href='https://www.facebook.com/sharer/sharer.php?u='+u;
      if(target==='whatsapp')link.href='https://wa.me/?text='+t+'%20'+u;
      if(target==='telegram')link.href='https://t.me/share/url?url='+u+'&text='+t;
      if(target==='email')link.href='mailto:?subject='+t+'&body='+t+'%0A'+u;
    });
    var copyButton=document.querySelector('[data-share-copy]');
    if(copyButton)copyButton.addEventListener('click',function(){
      var status=document.querySelector('[data-action-status]');
      var done=function(){if(status)status.textContent='এই মকআপ পেজের লিংক কপি হয়েছে।';};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(shareUrl).then(done,function(){if(status)status.textContent='কপি করা যায়নি; ব্রাউজারের ঠিকানা থেকে লিংক কপি করুন।';});
      else if(status)status.textContent='এই ব্রাউজারে স্বয়ংক্রিয় কপি সমর্থিত নয়; ঠিকানা থেকে লিংক কপি করুন।';
    });
    var printButton=document.querySelector('[data-print-article]');
    if(printButton) printButton.addEventListener('click',function(){window.print();});
    var bodyCopy=document.querySelector('.bodycopy');
    var baseTextSize=bodyCopy?parseFloat(getComputedStyle(bodyCopy).fontSize)||17:17;
    document.querySelectorAll('[data-text-size]').forEach(function(button){
      button.addEventListener('click',function(){
        if(!bodyCopy)return;
        var action=button.dataset.textSize,current=parseFloat(getComputedStyle(bodyCopy).fontSize)||baseTextSize;
        var next=action==='reset'?baseTextSize:current+(action==='plus'?1:-1);
        bodyCopy.style.fontSize=Math.max(13,Math.min(25,next))+'px';
      });
    });
    function showPendingSubmission(form,event){
      event.preventDefault();
      var data=new FormData(form),name=String(data.get('name')||'').trim(),comment=String(data.get('comment')||'').trim();
      if(!name||!comment)return;
      var status=document.querySelector('[data-comment-status]');
      if(status)status.textContent='আপনার নমুনা মন্তব্য/উত্তর অনুমোদনের অপেক্ষায় আছে। এটি প্রকাশিত মন্তব্যের তালিকায় যোগ হয়নি এবং সার্ভারে পাঠানো হয়নি।';
      var pending=document.querySelector('[data-pending-comments]');
      if(pending){
        var item=document.createElement('div');item.className='pending-note';
        var heading=document.createElement('b');heading.textContent='অনুমোদনের অপেক্ষায় — '+name;
        var body=document.createElement('p');body.textContent=comment;
        var note=document.createElement('small');note.textContent='শুধু এই মকআপে জমা দেওয়ার অবস্থা বোঝাতে দেখানো হচ্ছে।';
        item.append(heading,body,note);pending.prepend(item);
      }
      form.reset();
    }
    document.querySelectorAll('[data-reply-toggle]').forEach(function(button){
      button.addEventListener('click',function(){
        var form=button.parentElement.querySelector('[data-reply-form]');
        if(form){form.hidden=!form.hidden;button.setAttribute('aria-expanded',form.hidden?'false':'true');}
      });
    });
    document.querySelectorAll('[data-reply-form]').forEach(function(form){
      form.addEventListener('submit',function(event){showPendingSubmission(form,event);});
    });
    var commentForm=document.querySelector('[data-comment-form]');
    if(commentForm)commentForm.addEventListener('submit',function(event){showPendingSubmission(commentForm,event);});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();