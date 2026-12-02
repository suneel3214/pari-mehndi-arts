(function(){
 const EMAIL='pariart@gmail.com', DEFAULT_PASSWORD='2024Aaisha@', SESSION_KEY='pariArtsAdminSession', PASS_KEY='pariArtsAdminPassword';
 const $=id=>document.getElementById(id);
 const params=new URLSearchParams(location.search); let next=params.get('next')||'dashboard.html';
 if(!/^(dashboard|bookings|payments|slots|gallery|contacts|settings|reviews)\.html$/.test(next)) next='dashboard.html';
 const show=(id,msg)=>{const el=$(id);el.textContent=msg;el.style.display='block'};
 const hide=id=>$(id).style.display='none';
 try{const s=JSON.parse(localStorage.getItem(SESSION_KEY)||'null');if(s&&s.authenticated&&s.expiresAt>Date.now())location.replace(next)}catch(e){}
 $('togglePass').addEventListener('click',()=>{const p=$('password'),is=p.type==='password';p.type=is?'text':'password';$('togglePass').innerHTML=is?'<i class="bi bi-eye-slash"></i>':'<i class="bi bi-eye"></i>'});
 $('loginForm').addEventListener('submit',e=>{e.preventDefault();hide('loginError');const email=$('email').value.trim().toLowerCase(),pass=$('password').value;let saved=localStorage.getItem(PASS_KEY)||DEFAULT_PASSWORD;if(email!==EMAIL||pass!==saved){show('loginError','Incorrect email or password. Please try again.');return}localStorage.setItem(SESSION_KEY,JSON.stringify({authenticated:true,email,loggedInAt:Date.now(),expiresAt:Date.now()+8*60*60*1000}));location.replace(next)});
 $('forgotToggle').addEventListener('click',e=>{e.preventDefault();$('forgotPanel').style.display='block';$('resetEmail').value=$('email').value;hide('loginSuccess')});$('cancelReset').addEventListener('click',()=>{$('forgotPanel').style.display='none'});
 $('resetPassword').addEventListener('click',()=>{const email=$('resetEmail').value.trim().toLowerCase(),pass=$('newPassword').value;if(email!==EMAIL){show('loginError','This email is not registered as the demo admin.');return}if(pass.length<8){show('loginError','Please use a password with at least 8 characters.');return}localStorage.setItem(PASS_KEY,pass);$('password').value='';$('forgotPanel').style.display='none';show('loginSuccess','Password updated in this browser. You can now sign in.');hide('loginError')});
})();
