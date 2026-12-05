const path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(path.join(process.env.TEMP,'clt-fixed-order-test/node_modules/playwright-core'));
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1024,height:650},deviceScaleFactor:1});
 const pageErrors=[];page.on('pageerror',error=>pageErrors.push(error.message));
 await page.setContent(`<!doctype html><html lang="ja"><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>
  <div class="app-shell"><header class="app-menu-bar"><button class="header-view-button">受付（通常）</button></header>
  <aside class="sales-sidebar"><button>売上</button></aside><main><section id="view-reception" class="view active">
  <button id="fixedActivationToggle" type="button">飲み放題・Warmup・QR管理を開く</button>
  <div class="workbench sender-workbench solo-workbench"><form class="order-form" data-source="reception">
  <fieldset class="first-group"><input name="target" value="tournament" type="radio" checked></fieldset>
  <fieldset data-drink-picker><div class="menu-picker"><div data-menu-categories></div><div data-drink-buttons></div></div></fieldset>
  <div class="form-actions"></div></form></div></section></main></div></body></html>`);
 await page.addStyleTag({path:path.resolve('styles.css')});
 await page.addStyleTag({path:path.resolve('fixed-order.css')});
 await page.addScriptTag({path:path.resolve('fixed-order.js')});
 await page.evaluate(()=>{
  if(!crypto.randomUUID) crypto.randomUUID=()=>String(Math.random());
  const menu=[{id:'alcohol',label:'アルコール',subcategories:[{id:'beer',label:'ビール'}],items:[
   {id:'beer',name:'生ビール',price:800,subcategory_id:'beer',optionGroups:[]},
   {id:'beer2',name:'コロナビール',price:800,subcategory_id:'beer',optionGroups:[]}]}];
  const cart=[];
  window.layoutCart=cart;
  window.layoutUi=new window.DrinkFixedOrder(document.querySelector('form'),{
   menu:()=>menu,cart:()=>cart,clear:()=>cart.splice(0),client:()=>null,store:'demo',
   tables:()=>['A','B','C','D','E','F','G'],seats:['1','2','3','4','5','6','7','8','9'],
   location:(target,location)=>target==='bar'?{tableNo:'',seatNo:''}:location,
   paymentLabels:{cash:'現金',card:'カード端末',paypay:'PayPay',coin:'コイン',unknown:'不明'},
   notice:()=>{},event:()=>({type:'ordered',at:new Date().toISOString()}),send:async()=>true
  });
 });
 assert.equal(await page.locator('.fixed-payment').count(),0,'payment controls are removed');
 const click=selector=>page.locator(selector).first().click();
 assert.equal(await page.locator('[data-fixed-table]').count(),0,'table choices start closed');
 await click('[data-fixed-target="ring"]');
 assert.equal(await page.locator('[data-fixed-table]').count(),0,'target change leaves choices closed');
 await click('[data-fixed-location-toggle]');await click('[data-fixed-table="A"]');
 const expanded=await page.evaluate(()=>({mainOverflow:document.querySelector('main').scrollHeight>document.querySelector('main').clientHeight,
  sendVisible:document.querySelector('[data-fixed-send]').getBoundingClientRect().bottom<=innerHeight}));
 assert.ok(!expanded.mainOverflow&&expanded.sendVisible,JSON.stringify(expanded));
 await click('[data-fixed-seat="3"]');
 assert.equal(await page.locator('[data-fixed-seat]').count(),0,'seat choices close after selection');
 await page.evaluate(()=>{
  window.layoutUi.rememberLocations([
   {target:'ring',table_no:'A',seat_no:'3'},
   {target:'casino',table_no:'B',seat_no:'2'},
   {target:'tournament',table_no:'C',seat_no:'1'}
  ]);
  window.layoutUi.renderDelivery();
 });
 assert.equal(await page.locator('[data-fixed-recent]').count(),3);
 await click('[data-fixed-location-toggle]');
 const expandedWithRecent=await page.evaluate(()=>({
  mainOverflow:document.querySelector('main').scrollHeight>document.querySelector('main').clientHeight,
  sendVisible:document.querySelector('[data-fixed-send]').getBoundingClientRect().bottom<=innerHeight
 }));
 assert.ok(!expandedWithRecent.mainOverflow&&expandedWithRecent.sendVisible,JSON.stringify(expandedWithRecent));
 await click('[data-fixed-location-toggle]');
 await click('[data-fixed-category="alcohol::beer"]');await click('[data-fixed-item="beer"]');await click('[data-fixed-item="beer2"]');
 assert.equal(await page.evaluate(()=>window.layoutCart.length),2,JSON.stringify(pageErrors));
 const measure=async(height)=>{
  await page.setViewportSize({width:1024,height});
  return page.evaluate(()=>{
   const main=document.querySelector('main'),send=document.querySelector('[data-fixed-send]'),cart=document.querySelector('.fixed-cart');
   const rect=send.getBoundingClientRect(),cartRect=cart.getBoundingClientRect();
   const cartItems=document.querySelector('.fixed-cart-items'),firstLocation=cartItems.querySelector('[data-fixed-location-entry]');
   return {viewport:[innerWidth,innerHeight],pageOverflow:document.documentElement.scrollHeight>innerHeight,
    mainOverflow:main.scrollHeight>main.clientHeight,sendVisible:rect.top>=0&&rect.bottom<=innerHeight,
    cartVisible:cartRect.top>=0&&cartRect.bottom<=innerHeight,sendHeight:rect.height,
    orderAboveDelivery:cartItems.getBoundingClientRect().top<document.querySelector('.fixed-delivery').getBoundingClientRect().top,
    firstLocationVisible:firstLocation.getBoundingClientRect().bottom<=cartItems.getBoundingClientRect().bottom,
    heights:Object.fromEntries(['.fixed-cart','.fixed-delivery','.fixed-cart-items','.fixed-cart-footer'].map(selector=>[selector,Math.round(document.querySelector(selector).getBoundingClientRect().height)])),
    delivery:document.querySelector('.fixed-delivery-summary').textContent.trim()};
  });
 };
 const full=await measure(768),short=await measure(650);
 assert.ok(!full.pageOverflow&&!full.mainOverflow&&full.sendVisible&&full.cartVisible,JSON.stringify(full));
 assert.ok(full.orderAboveDelivery,JSON.stringify(full));
 assert.ok(!short.pageOverflow&&!short.mainOverflow&&short.sendVisible&&short.cartVisible,JSON.stringify(short));
 assert.ok(short.firstLocationVisible,JSON.stringify(short));
 assert.match(full.delivery,/リング A卓 3番席/);
 await page.screenshot({path:path.join(process.env.TEMP,'clt-fixed-order-landscape.png')});
 await click('.fixed-cart-row [data-fixed-custom]');
 assert.equal(await page.locator('#fixedCustomDialog').evaluate(dialog=>dialog.open),true);
 await page.mouse.click(2,2);
 assert.equal(await page.locator('#fixedCustomDialog').evaluate(dialog=>dialog.open),false,'backdrop closes custom window');
 await click('.fixed-cart-row [data-fixed-location-entry]');
 assert.equal(await page.locator('#fixedLocationDialog').evaluate(dialog=>dialog.open),true);
 await page.mouse.click(2,2);
 assert.equal(await page.locator('#fixedLocationDialog').evaluate(dialog=>dialog.open),false,'backdrop closes location window');
 await page.setViewportSize({width:390,height:844});
 const mobile=await page.evaluate(()=>({
  nav:getComputedStyle(document.querySelector('.fixed-mobile-nav')).display,
  cart:getComputedStyle(document.querySelector('.fixed-cart')).display,
  picker:getComputedStyle(document.querySelector('.fixed-picker')).display
 }));
 assert.notEqual(mobile.nav,'none');assert.equal(mobile.cart,'none');
 await click('[data-fixed-screen="cart"]');
 const mobileCart=await page.evaluate(()=>({cart:getComputedStyle(document.querySelector('.fixed-cart')).display,picker:getComputedStyle(document.querySelector('.fixed-picker')).display}));
 assert.notEqual(mobileCart.cart,'none');assert.equal(mobileCart.picker,'none');
 await browser.close();
 console.log('PASS layout',JSON.stringify({expanded,expandedWithRecent,full,short,mobile,mobileCart}));
})().catch(error=>{console.error(error);process.exitCode=1});
