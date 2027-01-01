/* Shared interactions for isolated Sahitya Batayan preview mockups only. */
(function(){
  'use strict';
  function init(){
    var dateNode=document.querySelector('[data-sb-date]');
    if(dateNode){dateNode.textContent=new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'}).format(new Date());}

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
        var q=(searchInput.value||'').trim();
        if(!q){searchInput.focus();return;}
        window.location.href='search-results-mockup.html?q='+encodeURIComponent(q);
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

/* Homepage masthead controls: isolated preview-only implementation. */
(function(){
  'use strict';
  function initLiveMasthead(){
    var dateNode=document.querySelector('[data-sb-date]');
    if(dateNode)dateNode.textContent=new Intl.DateTimeFormat('bn-BD',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'}).format(new Date());
    var menuButton=document.getElementById('menuBtn');
    var drawer=document.getElementById('drawer');
    var overlay=document.getElementById('dovl');
    var closeButton=document.getElementById('drawerClose');
    var groupsRoot=document.getElementById('drawerGroups');
    var searchButton=document.getElementById('searchBtn');
    var searchBox=document.getElementById('searchBox');
    var searchInput=document.getElementById('searchInput');
    var searchForm=document.getElementById('headerSearchForm');
    var drawerSearch=document.getElementById('drawerSearch');
    var themeButton=document.getElementById('themeBtn');
    if(!menuButton||!drawer||!overlay)return;

    function escapeHtml(value){
      return String(value).replace(/[&<>"']/g,function(ch){
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
      });
    }
    var groups=window.SB_CATEGORY_GROUPS||[];
    if(groupsRoot){
      groupsRoot.innerHTML=groups.map(function(group,index){
        var items=(group.items||[]).map(function(item){
          return '<a class="dgp-link" href="category-mockup.html?group='+index+'&category='+encodeURIComponent(item.value)+'">'+escapeHtml(item.label)+'</a>';
        }).join('');
        return '<section class="sb-drawer-group"><button class="dgb" type="button" aria-expanded="false" aria-controls="sb-dgp-'+index+'"><span>'+escapeHtml(group.name)+'</span><span class="pm" aria-hidden="true">+</span></button><div class="dgp" id="sb-dgp-'+index+'" hidden><a class="all" href="category-mockup.html?group='+index+'&category='+encodeURIComponent(group.name)+'">এই বিভাগের সব লেখা →</a>'+items+'</div></section>';
      }).join('');
    }

    var returnFocus=null;
    function openMenu(){
      if(!drawer.hidden)return;
      returnFocus=document.activeElement;
      drawer.hidden=false;overlay.hidden=false;
      requestAnimationFrame(function(){drawer.classList.add('open');});
      menuButton.setAttribute('aria-expanded','true');
      menuButton.setAttribute('aria-label','মেনু বন্ধ করুন');
      document.body.classList.add('noscroll');
      if(closeButton)closeButton.focus();
    }
    function closeMenu(restoreFocus){
      drawer.classList.remove('open');
      menuButton.setAttribute('aria-expanded','false');
      menuButton.setAttribute('aria-label','মেনু খুলুন');
      document.body.classList.remove('noscroll');
      window.setTimeout(function(){drawer.hidden=true;overlay.hidden=true;},210);
      if(restoreFocus!==false){
        if(returnFocus&&returnFocus.focus)returnFocus.focus();
        else menuButton.focus();
      }
    }
    menuButton.addEventListener('click',function(){if(drawer.hidden)openMenu();else closeMenu(true);});
    if(closeButton)closeButton.addEventListener('click',function(){closeMenu(true);});
    overlay.addEventListener('click',function(){closeMenu(true);});
    drawer.addEventListener('click',function(event){
      var groupButton=event.target.closest('.dgb');
      if(groupButton){
        var panel=document.getElementById(groupButton.getAttribute('aria-controls'));
        var expanded=groupButton.getAttribute('aria-expanded')==='true';
        groupButton.setAttribute('aria-expanded',expanded?'false':'true');
        if(panel)panel.hidden=expanded;
        var mark=groupButton.querySelector('.pm');
        if(mark)mark.textContent=expanded?'+':'−';
        return;
      }
      if(event.target.closest('a'))closeMenu(false);
    });
    if(drawerSearch)drawerSearch.addEventListener('click',function(){
      closeMenu(false);
      window.setTimeout(openSearch,220);
    });
    document.addEventListener('keydown',function(event){
      if(event.key==='Escape'&&!drawer.hidden){event.preventDefault();closeMenu(true);return;}
      if(event.key==='Tab'&&!drawer.hidden){
        var focusable=drawer.querySelectorAll('button:not([disabled]),a[href],input:not([disabled])');
        if(!focusable.length)return;
        var first=focusable[0],last=focusable[focusable.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      }
    });

    function openSearch(){
      if(!searchBox)return;
      searchBox.classList.add('open');
      if(searchButton)searchButton.setAttribute('aria-expanded','true');
      if(searchInput)searchInput.focus();
    }
    function closeSearch(){
      if(!searchBox)return;
      searchBox.classList.remove('open');
      if(searchButton)searchButton.setAttribute('aria-expanded','false');
    }
    if(searchButton)searchButton.addEventListener('click',function(){
      if(searchBox&&searchBox.classList.contains('open'))closeSearch();else openSearch();
    });
    if(searchForm)searchForm.addEventListener('submit',function(event){
      event.preventDefault();
      var query=searchInput?searchInput.value.trim():'';
      if(!query){if(searchInput)searchInput.focus();return;}
      window.location.href='search-results-mockup.html?q='+encodeURIComponent(query);
    });

    var themeButtons=['themeBtn','drawerTheme','topThemeBtn'].map(function(id){return document.getElementById(id);}).filter(Boolean);
    var savedTheme=null;
    try{savedTheme=window.localStorage.getItem('sb-preview-theme');}catch(ignore){}
    if(savedTheme==='dark')document.body.classList.add('preview-dark');
    themeButtons.forEach(function(button){
      button.setAttribute('aria-pressed',document.body.classList.contains('preview-dark')?'true':'false');
      button.addEventListener('click',function(){
        var dark=!document.body.classList.contains('preview-dark');
        document.body.classList.toggle('preview-dark',dark);
        themeButtons.forEach(function(control){control.setAttribute('aria-pressed',dark?'true':'false');});
        try{window.localStorage.setItem('sb-preview-theme',dark?'dark':'light');}catch(ignore){}
      });
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initLiveMasthead);
  else initLiveMasthead();
})();
