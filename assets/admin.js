const demoBookings=[{id:'HN-1048',name:'Priya Sharma',phone:'9876543210',service:'Bridal Mehndi',date:'02 Dec 2026',time:'10:00 AM',amount:8000,paid:8000,status:'Completed'},{id:'HN-1049',name:'Meera Patel',phone:'9876543211',service:'Arabic Design',date:'02 Dec 2026',time:'01:30 PM',amount:4500,paid:3000,status:'Confirmed'},{id:'HN-1050',name:'Ananya Verma',phone:'9876543212',service:'Party / Festive',date:'02 Dec 2026',time:'04:00 PM',amount:2000,paid:2000,status:'Confirmed'},{id:'HN-1051',name:'Ritika Jain',phone:'9876543213',service:'Bridal Mehndi',date:'05 Dec 2026',time:'11:00 AM',amount:12000,paid:3000,status:'Pending'},{id:'HN-1052',name:'Simran Kaur',phone:'9876543214',service:'Engagement',date:'06 Dec 2026',time:'02:00 PM',amount:6500,paid:2500,status:'Confirmed'},{id:'HN-1053',name:'Kavya Shah',phone:'9876543215',service:'Full Hands',date:'08 Dec 2026',time:'10:00 AM',amount:3500,paid:3500,status:'Completed'},{id:'HN-1054',name:'Neha Joshi',phone:'9876543216',service:'Arabic Design',date:'10 Dec 2026',time:'04:00 PM',amount:2500,paid:1000,status:'Pending'},{id:'HN-1055',name:'Aarohi Singh',phone:'9876543217',service:'Bridal Mehndi',date:'12 Dec 2026',time:'12:00 PM',amount:9500,paid:5000,status:'Confirmed'}];let payments=[{name:'Priya Sharma',id:'HN-1048',date:'02 Dec 2026',method:'UPI',amount:8000,type:'Full'},{name:'Meera Patel',id:'HN-1049',date:'01 Dec 2026',method:'UPI',amount:3000,type:'Advance'},{name:'Ananya Verma',id:'HN-1050',date:'30 Nov 2026',method:'Cash',amount:2000,type:'Full'},{name:'Ritika Jain',id:'HN-1051',date:'29 Nov 2026',method:'Bank transfer',amount:3000,type:'Advance'},{name:'Simran Kaur',id:'HN-1052',date:'28 Nov 2026',method:'UPI',amount:2500,type:'Partial'}];const fmt=n=>'₹'+Number(n).toLocaleString('en-IN');const ini=n=>n.split(' ').map(v=>v[0]).slice(0,2).join('').toUpperCase();function toast(t){let el=document.getElementById('toastBox');if(!el)return;el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)}function state(s){return s.toLowerCase()}function bookingCard(b){let due=b.amount-b.paid;return `<article class="booking-card"><div class="client-avatar">${ini(b.name)}</div><div class="booking-main"><b>${b.name}</b><small>${b.service} • ${b.date} • ${b.time}</small><div class="booking-extra"><span class="pill ${state(b.status)}">${b.status}</span><small>${b.phone}</small></div></div><strong>${fmt(b.amount)}<small class="d-block muted">${due>0?fmt(due)+' due':'Paid'}</small></strong><div class="booking-actions"><button class="mini-action" onclick="payFor('${b.id}')"><i class="bi bi-wallet2"></i></button></div></article>`}function renderBookings(){let root=document.getElementById('bookingCards');if(!root)return;let q=(document.getElementById('bookingSearch')?.value||'').toLowerCase(),f=document.getElementById('bookingFilter')?.value||'all';root.innerHTML=demoBookings.filter(b=>(b.name+' '+b.phone+' '+b.service).toLowerCase().includes(q)&&(f==='all'||b.status===f)).map(bookingCard).join('')||'<p class="muted p-3">No bookings found.</p>'}function renderPayments(){let root=document.getElementById('paymentCards');if(!root)return;let q=(document.getElementById('paymentSearch')?.value||'').toLowerCase();root.innerHTML=payments.filter(p=>(p.name+p.id+p.method).toLowerCase().includes(q)).map(p=>`<div class="payment-item"><div class="payment-icon"><i class="bi bi-wallet2"></i></div><div class="payment-info"><b>${p.name}</b><small>${p.id} • ${p.date} • ${p.method} • ${p.type}</small></div><strong>${fmt(p.amount)}</strong></div>`).join('')}function fillClients(){let s=document.getElementById('paymentClient');if(s)s.innerHTML=demoBookings.map(b=>`<option value="${b.id}">${b.name} • Due ${fmt(b.amount-b.paid)}</option>`).join('')}function payFor(id){fillClients();let s=document.getElementById('paymentClient');if(s)s.value=id;bootstrap.Modal.getOrCreateInstance(document.getElementById('paymentModal')).show()}function initSlots(){let root=document.getElementById('slotWeek');if(!root)return;let days=[['MON','01'],['TUE','02'],['WED','03'],['THU','04'],['FRI','05'],['SAT','06'],['SUN','07']],times=['09:00','11:00','13:00','15:00','17:00'];root.innerHTML=days.map((d,i)=>`<div class="day-slot"><h4>${d[0]}</h4><small>DEC ${d[1]}</small>${times.map((t,j)=>{let st=(i===1&&j<3)||(i===4&&j===1)?'booked':(i===6||i===0&&j===4)?'closed':'open';return `<button class="slot-chip ${st==='booked'?'booked':st==='closed'?'closed':''}" data-state="${st}" onclick="toggleSlot(this)">${t}<br>${st==='booked'?'Booked':st==='closed'?'Closed':'Available'}</button>`}).join('')}</div>`).join('')}function toggleSlot(el){if(el.dataset.state==='booked'){toast('This slot already has a booking');return}let close=el.dataset.state==='open';el.dataset.state=close?'closed':'open';el.classList.toggle('closed',close);el.textContent=el.textContent.split('\n')[0]+'\n'+(close?'Closed':'Available')}let gallery=[['Bridal details','https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=700&q=80'],['Intricate patterns','https://images.unsplash.com/photo-1610173826608-bd1c6b6c5c2c?auto=format&fit=crop&w=700&q=80'],['Celebration moments','https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80'],['Traditional artistry','https://images.unsplash.com/photo-1594736797933-d0c5c6d4c7d5?auto=format&fit=crop&w=700&q=80'],['Elegant details','https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80'],['Special occasions','https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80']];function renderGallery(){let root=document.getElementById('galleryAdminGrid');if(root)root.innerHTML=gallery.map(g=>`<div class="gallery-tile"><img src="${g[1]}" alt="${g[0]}"><span>${g[0]}</span></div>`).join('')}document.addEventListener('DOMContentLoaded',()=>{let p=location.pathname.split('/').pop().replace('.html','');document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===p)a.classList.add('active')});let date=document.getElementById('topDate');if(date)date.textContent=new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});const sidebar=document.getElementById('sidebar'),scrim=document.getElementById('scrim');function closeSidebar(){sidebar?.classList.remove('open');scrim?.classList.remove('show');document.body.classList.remove('sidebar-open')}function openSidebar(){sidebar?.classList.add('open');scrim?.classList.add('show');document.body.classList.add('sidebar-open')}document.getElementById('menuToggle')?.addEventListener('click',()=>{sidebar?.classList.contains('open')?closeSidebar():openSidebar()});document.getElementById('sidebarClose')?.addEventListener('click',closeSidebar);scrim?.addEventListener('click',closeSidebar);sidebar?.querySelectorAll('.side-links a').forEach(a=>a.addEventListener('click',closeSidebar));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar()});document.getElementById('alertBtn')?.addEventListener('click',()=>toast('3 appointments today • 7 pending balances'));document.getElementById('bookingSearch')?.addEventListener('input',renderBookings);document.getElementById('bookingFilter')?.addEventListener('change',renderBookings);document.getElementById('paymentSearch')?.addEventListener('input',renderPayments);document.getElementById('bookingForm')?.addEventListener('submit',e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),dt=new Date(d.date+'T12:00:00'),id='HN-'+(1056+demoBookings.length-8);demoBookings.unshift({id,name:d.name,phone:d.phone,service:d.service,date:dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}),time:d.time,amount:+d.amount,paid:+d.paid||0,status:d.status});if(+d.paid>0)payments.unshift({name:d.name,id,date:'02 Dec 2026',method:'UPI',amount:+d.paid,type:'Advance'});renderBookings();bootstrap.Modal.getInstance(document.getElementById('bookingModal')).hide();e.target.reset();toast('Booking added successfully')});document.getElementById('paymentForm')?.addEventListener('submit',e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),b=demoBookings.find(x=>x.id===d.client),amt=+d.amount;if(!b)return;if(amt>b.amount-b.paid){toast('Amount exceeds pending balance');return}b.paid+=amt;if(b.paid===b.amount)b.status='Completed';payments.unshift({name:b.name,id:b.id,date:new Date(d.date+'T12:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}),method:d.method,amount:amt,type:d.type});renderPayments();renderBookings();bootstrap.Modal.getInstance(document.getElementById('paymentModal')).hide();e.target.reset();toast('Payment recorded successfully')});document.getElementById('saveSlots')?.addEventListener('click',()=>toast('Availability saved in this demo'));document.getElementById('saveSettings')?.addEventListener('click',()=>toast('Studio profile saved in this demo'));document.getElementById('galleryUpload')?.addEventListener('change',e=>{[...e.target.files].forEach(f=>gallery.unshift([f.name,URL.createObjectURL(f)]));renderGallery();toast('Gallery preview updated')});renderBookings();renderPayments();fillClients();initSlots();renderGallery()});

// Shared dark/light theme switcher (preference is shared with the public website).
(function initThemeSwitcher(){
  const key = 'hennaNoirTheme';
  const saved = localStorage.getItem(key) || 'light';
  document.documentElement.dataset.theme = saved;
  document.body.classList.toggle('light-theme', saved === 'light');
  function addControl(){
    const tools = document.querySelector('.top-tools');
    if (!tools || document.getElementById('themeToggle')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'themeToggle';
    btn.className = 'top-icon theme-toggle';
    btn.title = 'Switch dark / light theme';
    btn.setAttribute('aria-label', 'Switch dark / light theme');
    btn.innerHTML = saved === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
    btn.addEventListener('click', () => {
      const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
      localStorage.setItem(key, next);
      document.documentElement.dataset.theme = next;
      document.body.classList.toggle('light-theme', next === 'light');
      btn.innerHTML = next === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
      toast(next === 'light' ? 'Light theme enabled' : 'Dark theme enabled');
    });
    tools.insertBefore(btn, tools.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addControl);
  else addControl();
})();

// Local demo authentication: logout with SweetAlert2 confirmation.
(function(){
 const addLogout=()=>{
   const nav=document.querySelector('.side-links');
   if(!nav || document.getElementById('adminLogout')) return;
   const a=document.createElement('a');
   a.href='#logout';
   a.id='adminLogout';
   a.className='admin-logout-link';
   a.innerHTML='<i class="bi bi-box-arrow-right"></i><span>Logout</span>';
   a.addEventListener('click',e=>{
     e.preventDefault();
     const logout=()=>{
       localStorage.removeItem('pariArtsAdminSession');
       sessionStorage.removeItem('pariArtsAdminSession');
       location.replace('login.html');
     };
     if(window.Swal){
       Swal.fire({
         title:'Logout from Admin?',
         text:'Are you sure you want to end your admin session?',
         icon:'question',
         showCancelButton:true,
         confirmButtonText:'Yes, logout',
         cancelButtonText:'Stay logged in',
         reverseButtons:true,
         focusCancel:true,
         background:document.body.classList.contains('light-theme')?'#ffffff':'#211d18',
         color:document.body.classList.contains('light-theme')?'#29231c':'#f5ead8',
         confirmButtonColor:'#b84b00',
         cancelButtonColor:'#81766b'
       }).then(result=>{if(result.isConfirmed) logout();});
     } else if(window.confirm('Are you sure you want to logout?')) {
       logout();
     }
   });
   nav.appendChild(a);
 };
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',addLogout);
 else addLogout();
})();