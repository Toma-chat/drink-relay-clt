const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM}=require(process.env.JSDOM_MODULE||path.join(process.env.TEMP,'clt-fixed-order-test/node_modules/jsdom'));
const tick=()=>new Promise(r=>setTimeout(r,30));
(async()=>{
 const dom=new JSDOM('<form class="order-form" data-source="reception"><fieldset class="first-group"><input type="radio" name="target" value="tournament" checked></fieldset><fieldset data-drink-picker><div class="menu-picker"><div data-menu-categories></div><div data-drink-buttons></div></div></fieldset><div class="form-actions"></div></form>',{runScripts:'outside-only',url:'http://localhost',pretendToBeVisual:true});
 const w=dom.window;w.CSS={escape:s=>s};w.setInterval=()=>1;
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
 const menu=JSON.parse(fs.readFileSync('tests/fixtures/fixed-menu.json','utf8'));
 const whiskey=menu.find(c=>c.id==='alcohol').items.find(i=>i.id==='item-1783052940322');whiskey.subcategory_id='highball';
 menu.find(c=>c.id==='alcohol').subcategories.push({id:'highball',label:'ハイボール'});
 const calpis=menu.flatMap(c=>c.items).find(i=>i.id==='item-1783049570152');
 calpis.optionGroups.find(g=>g.id==='calpis-mix').choices=['炭酸','水','牛乳','マンゴー','オレンジ'];
 w.eval(fs.readFileSync('fixed-order.js','utf8'));
 let cart=[],calls=0,fail=false,release;const batches=[];
 const api={menu:()=>menu,cart:()=>cart,clear:()=>{cart=[]},client:()=>({rpc:async()=>({data:{items:[{itemId:'beer'}]}})}),store:'demo',
  seats:['1','2','3','4','5','6','7','8','9'],tables:()=>['A','B','C','D','E','F','G'],
  location:(t,l)=>t==='bar'?{tableNo:'',seatNo:''}:l,
  paymentLabels:{cash:'現金',card:'カード端末',paypay:'PayPay',coin:'コイン',unknown:'不明'},
  notice:()=>{},event:()=>({type:'ordered',at:new Date().toISOString()}),
  send:async items=>{calls++;batches.push(structuredClone(items));await new Promise(r=>{release=r});if(fail)throw Error('offline');return true}};
 const form=w.document.querySelector('form'),ui=new w.DrinkFixedOrder(form,api);
 const plain=value=>JSON.parse(JSON.stringify(value));
 const click=s=>{const b=w.document.querySelector(s);assert.ok(b,s);b.click()},item=id=>click(`[data-fixed-item="${id}"]`);
 const tapDialog=(id,x,y)=>{
  const dialog=w.document.getElementById(id);
  dialog.getBoundingClientRect=()=>({left:100,right:300,top:100,bottom:300});
  dialog.dispatchEvent(new w.MouseEvent('click',{bubbles:true,clientX:x,clientY:y}));
  return dialog.open;
 };
 await tick();
 assert.ok(form.querySelector('[data-fixed-category="popular"]'));
 assert.equal(form.querySelector('[data-fixed-table]'),null,'table choices start closed');
 assert.ok(form.querySelector('[data-fixed-cart]').compareDocumentPosition(form.querySelector('.fixed-delivery')) & w.Node.DOCUMENT_POSITION_FOLLOWING,'order details precede seat choices');
 click('[data-fixed-target="ring"]');
 assert.equal(form.querySelector('[data-fixed-table]'),null,'changing target does not open table choices');
 click('[data-fixed-location-toggle]');click('[data-fixed-table="A"]');click('[data-fixed-seat="3"]');
 assert.equal(form.querySelector('[data-fixed-table]'),null,'seat choice closes the candidate list');
 assert.match(form.querySelector('.fixed-delivery-summary').textContent,/リング A卓 3番席/);
 click('[data-fixed-category="alcohol::beer"]');item('beer');
 click('[data-fixed-category="alcohol::highball"]');item(whiskey.id);
 assert.deepEqual(plain(cart.map(x=>x.locations[0])),[{target:'ring',tableNo:'A',seatNo:'3'},{target:'ring',tableNo:'A',seatNo:'3'}]);
 assert.equal(cart[1].fixedOptions['whiskey-mix'],'炭酸');
 click('[data-fixed-target="casino"]');assert.equal(form.querySelector('[data-fixed-table]'),null);
 click('[data-fixed-location-toggle]');click('[data-fixed-table="B"]');click('[data-fixed-seat="2"]');
 click('[data-fixed-category="alcohol::beer"]');item('beer');
 assert.equal(cart[2].locations[0].seatNo,'2');assert.equal(cart[0].locations[0].seatNo,'3');
 ui.openLocation(cart[0].id,0);
 click('#fixedLocationDialog [data-location-target="casino"]');click('#fixedLocationDialog [data-location-table="A"]');click('#fixedLocationDialog [data-location-seat="1"]');
 assert.deepEqual(plain(cart[0].locations[0]),{target:'casino',tableNo:'A',seatNo:'1'});
 assert.equal(cart[1].locations[0].seatNo,'3');
 assert.equal(tapDialog('fixedLocationDialog',150,150),true,'inside location window does not close');
 assert.equal(tapDialog('fixedLocationDialog',10,10),false,'outside location window closes it');
 const id=cart[0].id;ui.cartPage=0;ui.renderCart();
 click(`[data-fixed-qty="${id}"][data-step="1"]`);
 assert.equal(cart[0].quantity,2);assert.deepEqual(cart[0].locations[1],cart[0].locations[0]);
 click(`[data-fixed-qty="${id}"][data-step="-1"]`);
 assert.equal(cart[0].quantity,1);assert.equal(cart[0].locations.length,1);
 item('beer');click('[data-fixed-undo]');assert.equal(cart[0].locations[0].seatNo,'1');
 click('[data-fixed-target="ring"]');click('[data-fixed-location-toggle]');click('[data-fixed-table=""]');
 item('beer');assert.deepEqual(plain(cart.at(-1).locations.at(-1)),{target:'ring',tableNo:'',seatNo:''});
 const last=cart.at(-1);ui.openLocation(last.id,0);click('#fixedLocationDialog [data-location-table="A"]');
 const seat=w.document.querySelector('#fixedLocationDialog [data-location-seat-input]');
 seat.value='12';seat.dispatchEvent(new w.Event('change',{bubbles:true}));assert.equal(last.locations[0].seatNo,'12');
 click('#fixedLocationDialog [data-location-seat=""]');assert.equal(last.locations[0].seatNo,'');
 click('#fixedLocationDialog [data-location-close]');
 assert.equal(form.querySelector('.fixed-payment'),null,'payment controls are removed');
 click('[data-fixed-category="alcohol::beer"]');item('highball');
 await ui.send();assert.equal(calls,0);assert.match(form.querySelector('[data-fixed-status]').textContent,/レモンライム/);
 assert.match(w.document.querySelector('#fixedCustomDialog').textContent,/必須/);
 click('#fixedCustomDialog [data-fixed-option-choice="ライム"]');assert.equal(cart.at(-1).fixedOptions['lemon-lime'],'ライム');
 assert.equal(tapDialog('fixedCustomDialog',150,150),true,'inside custom window does not close');
 assert.equal(tapDialog('fixedCustomDialog',10,10),false,'outside custom window closes it');
 const sending=ui.send();await tick();await ui.send();assert.equal(calls,1);assert.ok(form.querySelector('[data-fixed-send]').disabled);
 assert.ok(batches[0].some(x=>x.target==='ring'&&x.table_no==='A'&&x.seat_no==='3'));
 assert.ok(batches[0].some(x=>x.target==='casino'&&x.table_no==='B'&&x.seat_no==='2'));
 assert.ok(batches[0].every(x=>x.payment_status==='paid'&&x.payment_method==='cash'));
 release();await sending;assert.equal(cart.length,0);
 assert.deepEqual(plain(ui.recentLocations),[
  {target:'ring',tableNo:'A',seatNo:''},
  {target:'casino',tableNo:'B',seatNo:'2'},
  {target:'ring',tableNo:'A',seatNo:'3'}
 ],'successful deliveries become recent shortcuts');
 assert.equal(form.querySelectorAll('[data-fixed-recent]').length,3);
 assert.deepEqual(JSON.parse(w.localStorage.getItem(ui.recentKey)),plain(ui.recentLocations),'recent seats persist on this terminal');
 ui.status='';ui.render();click('[data-fixed-recent="0"]');
 assert.deepEqual(plain(ui.currentDelivery()),{target:'ring',tableNo:'A',seatNo:''},'recent seat selects in one tap');
 item('beer');fail=true;
 const failed=ui.send();await tick();release();await failed;assert.equal(ui.status,'failed');
 const ids=ui.batch.map(x=>x.id);item('beer');assert.equal(cart.length,1);
 fail=false;const retry=ui.send();await tick();assert.deepEqual(ui.batch.map(x=>x.id),ids);
 release();await retry;assert.equal(cart.length,0);
 ui.status='';ui.render();click('[data-fixed-screen="cart"]');assert.equal(form.dataset.mobileScreen,'cart');
 click('[data-fixed-screen="menu"]');assert.equal(form.dataset.mobileScreen,'menu');
 click('[data-fixed-category="soft"]');click('[data-fixed-page="product"][data-step="1"]');item(calpis.id);
 assert.ok(w.document.querySelector('#fixedCustomDialog').open);
 assert.ok(w.document.querySelector('#fixedCustomDialog [data-fixed-option-choice="マンゴー"]'));
 click('#fixedCustomDialog [data-fixed-custom-close]');
 cart=[];ui.undo=[];ui.render();click('[data-fixed-target="ring"]');click('[data-fixed-location-toggle]');click('[data-fixed-table="A"]');click('[data-fixed-seat="3"]');
 click('[data-fixed-category="alcohol::beer"]');item('beer');item('beer');
 assert.equal(cart[0].quantity,2);
 click('[data-fixed-recent="0"]');
 assert.deepEqual(plain(cart[0].locations),[{target:'ring',tableNo:'A',seatNo:'3'},{target:'ring',tableNo:'A',seatNo:'3'}],'shortcut affects new cups only');
 assert.equal(form.querySelectorAll('[data-fixed-location-entry]').length,1,'same delivery has a compact summary');
 click('[data-fixed-location-entry]');click('#fixedLocationDialog [data-location-cup="1"]');
 click('#fixedLocationDialog [data-location-target="casino"]');click('#fixedLocationDialog [data-location-table="B"]');click('#fixedLocationDialog [data-location-seat="4"]');
 assert.deepEqual(plain(cart[0].locations),[{target:'ring',tableNo:'A',seatNo:'3'},{target:'casino',tableNo:'B',seatNo:'4'}]);
 assert.equal(form.querySelectorAll('[data-fixed-location-entry]').length,2,'different destinations show each cup');
 dom.window.close();
 console.log('PASS fixed UI: recent seat shortcuts, delivery, per-cup edit, quantity, undo, optional/free seat, no payment controls, custom, highball, mobile, duplicate guard, retry');
})().catch(e=>{console.error(e);process.exitCode=1});
