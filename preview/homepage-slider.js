/* Accessible, preview-only homepage hero slider. */
(function(){
  'use strict';
  function init(){
    var hero=document.querySelector('[data-hero-slide]');
    if(!hero)return;
    var slides=[
      {category:'কবিতা',title:'শব্দের ভেতরেই লুকিয়ে থাকে জীবন',meta:'✦ মুহিতুল ইসলাম মুন্না　▣ ২২ Dec ২০২৬',image:'https://images.unsplash.com/photo-1455390582262-044c7196e8cd?w=1200&q=85',href:'article-mockup.html'},
      {category:'গল্প',title:'বৃষ্টির পরে নীরবতা',meta:'✦ নাসরিন আক্তার　▣ ২১ Dec ২০২৬',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85',href:'article-mockup.html'},
      {category:'প্রবন্ধ',title:'অপেক্ষার শহর ঢাকা',meta:'✦ রাফিউল করিম　▣ ২০ Dec ২০২৬',image:'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85',href:'article-mockup.html'},
      {category:'বিশেষ আয়োজন',title:'নতুন লেখকের কলমে সময়ের কথা',meta:'✦ সাহিত্য বাতায়ন　▣ বিশেষ আয়োজন',image:'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1200&q=85',href:'writer-corner-mockup.html'}
    ];
    var index=0,title=hero.querySelector('[data-hero-title]'),category=hero.querySelector('[data-hero-category]'),meta=hero.querySelector('[data-hero-meta]'),link=hero.querySelector('[data-hero-link]'),dots=Array.prototype.slice.call(hero.querySelectorAll('[data-hero-dot]'));
    function show(next){
      index=(next+slides.length)%slides.length;
      var slide=slides[index];
      category.textContent=slide.category;title.textContent=slide.title;meta.textContent=slide.meta;
      title.href=slide.href;link.href=slide.href;
      hero.style.backgroundImage='linear-gradient(90deg,rgba(8,22,35,.82),rgba(8,22,35,.05)),url("'+slide.image+'")';
      dots.forEach(function(dot,i){dot.setAttribute('aria-current',i===index?'true':'false');});
    }
    var prev=hero.querySelector('[data-hero-prev]'),next=hero.querySelector('[data-hero-next]');
    if(prev)prev.addEventListener('click',function(){show(index-1);});
    if(next)next.addEventListener('click',function(){show(index+1);});
    dots.forEach(function(dot){dot.addEventListener('click',function(){show(Number(dot.getAttribute('data-hero-dot'))||0);});});
    show(0);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
