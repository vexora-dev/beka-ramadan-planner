const config=window.BEKA_PAYMENT||{};
const details=document.querySelector('#merchantDetails');
const rows=[];
if(config.merchantName)rows.push(['Bénéficiaire',config.merchantName]);
if(config.ccp)rows.push(['Compte CCP',config.ccp]);
if(config.rip)rows.push(['RIP',config.rip]);
details.innerHTML=`<h3>Coordonnées du marchand</h3>${rows.length?rows.map(([k,v])=>`<div class="merchant-row"><span>${k}</span><b>${escapeHtml(v)}</b></div>`).join(''):`<p>Les coordonnées BaridiMob du marchand restent à configurer avant toute demande de paiement.</p>`}${config.instructions?`<p>${escapeHtml(config.instructions)}</p>`:''}${config.baridPayQr?`<img class="qr" src="${escapeHtml(config.baridPayQr)}" alt="QR BaridiPay marchand">`:''}`;
document.querySelector('#paymentForm').addEventListener('submit',e=>{
  e.preventDefault();const status=document.querySelector('#formStatus');
  if(!config.ccp&&!config.rip&&!config.baridPayQr){status.textContent='Le paiement n’est pas encore activé : configurez le compte marchand ou le QR BaridiPay.';status.className='error';return;}
  const record={email:document.querySelector('#payerEmail').value.trim(),reference:document.querySelector('#paymentRef').value.trim(),amount:2000,currency:'DZD',status:'pending_manual_review',createdAt:new Date().toISOString()};
  let requests=[];try{requests=JSON.parse(localStorage.getItem('beka-payment-requests')||'[]')}catch{}
  requests.push(record);localStorage.setItem('beka-payment-requests',JSON.stringify(requests));
  status.textContent='Demande enregistrée sur cet appareil, en attente de vérification. Elle n’a pas été transmise à un administrateur.';status.className='';e.target.reset();
});
function escapeHtml(value){return String(value||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
