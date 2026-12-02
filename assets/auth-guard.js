(function(){
  const SESSION_KEY='pariArtsAdminSession';
  const session=(()=>{try{return JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch(e){return null}})();
  if(!session || session.authenticated!==true || !session.expiresAt || Date.now()>session.expiresAt){
    localStorage.removeItem(SESSION_KEY);
    const next=encodeURIComponent(location.pathname.split('/').pop()||'dashboard.html');
    location.replace('login.html?next='+next);
  }
})();
