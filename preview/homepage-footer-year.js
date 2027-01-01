/* Keep the homepage footer copyright year current in Bangladesh time. */
(function(){
  'use strict';
  function updateYear(){
    var year=new Intl.DateTimeFormat('en-US',{year:'numeric',timeZone:'Asia/Dhaka'}).format(new Date());
    var bnYear=year.replace(/[0-9]/g,function(d){return '০১২৩৪৫৬৭৮৯'[Number(d)];});
    document.querySelectorAll('[data-copyright-year]').forEach(function(node){node.textContent=bnYear;});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',updateYear);else updateYear();
})();
