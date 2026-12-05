(function () {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const yen = n => `¥${Number(n || 0).toLocaleString('ja-JP')}`;
  const PAGE_SIZE = 10;
  const JUICE_PAGE_SIZE = 15;
  const RECENT_LOCATION_LIMIT = 3;
  const AUTO_OPEN_CUSTOM_ITEM_IDS = new Set(['item-1783049570152']);
  const TARGETS = {ring:'リング',tournament:'トナメ',casino:'カジノ',bar:'バー'};
  const isBackdropTap = (dialog,event) => {
    if(event.target!==dialog)return false;
    const rect=dialog.getBoundingClientRect();
    return event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom;
  };
  class FixedOrder {
    constructor(form, api) {
      this.form = form; this.api = api; this.active = 'popular'; this.page = 0;
      this.categoryPage = 0; this.cartPage = 0; this.popular = []; this.loading = false;
      this.status = ''; this.busy = false; this.batch = null; this.undo = [];
      this.deliveryExpanded = false; this.validationError = '';
      this.recentKey = `fixed-order-recent-locations:${api.store || 'default'}`;
      this.recentLocations = this.loadRecentLocations();
      form.classList.add('fixed-order-form');
      const destination = form.querySelector('.first-group');
      const oldActions = form.querySelector('.form-actions'); oldActions.hidden = true;
      this.panel = document.createElement('aside'); this.panel.className = 'fixed-cart';
      this.panel.setAttribute('aria-label', '現在の注文内容');
      this.panel.innerHTML = `<h2>現在の注文 <span data-fixed-count aria-live="polite">0杯</span></h2>
        <div data-fixed-cart class="fixed-cart-items"></div><div data-fixed-cart-pages class="fixed-pages"></div>
        <section class="fixed-delivery" aria-label="次に追加する杯の届け先">
          <input name="fixedTarget" type="hidden"><input name="fixedTable" type="hidden"><input name="fixedSeat" type="hidden">
          <div data-fixed-delivery></div>
        </section>
        <div class="fixed-cart-footer">
          <div class="fixed-total" data-fixed-total>合計 ${yen(0)}</div>
          <p data-fixed-status role="status" aria-live="polite"></p>
          <div class="fixed-footer-actions"><button type="button" data-fixed-undo>直前の商品を取り消す</button>
          <button type="submit" data-fixed-send>注文送信</button></div>
        </div>`;
      form.append(this.panel);
      this.mobileNav = document.createElement('nav');
      this.mobileNav.className = 'fixed-mobile-nav';
      this.mobileNav.setAttribute('aria-label', 'ハンディ注文操作');
      this.mobileNav.innerHTML = '<button type="button" data-fixed-screen="menu" aria-pressed="true">商品を選ぶ</button><button type="button" data-fixed-screen="cart" aria-pressed="false"><span data-mobile-summary>0杯 · ¥0</span><strong>注文内容を確認</strong></button>';
      form.append(this.mobileNav);
      this.form.dataset.mobileScreen = 'menu';
      this.panel.id = 'fixedOrderCart';
      this.mobileNav.querySelector('[data-fixed-screen="cart"]').setAttribute('aria-controls', this.panel.id);
      destination.classList.add('fixed-legacy-destination');
      this.panel.append(destination);
      this.form.elements.fixedTarget.value=TARGETS[this.form.elements.target.value]?this.form.elements.target.value:'ring';
      const toggle = document.getElementById('fixedActivationToggle');
      if (toggle && !toggle.dataset.bound) {
        toggle.dataset.bound = 'true'; toggle.addEventListener('click', () => {
          const open = toggle.getAttribute('aria-expanded') !== 'true';
          toggle.setAttribute('aria-expanded',String(open));
          document.getElementById('view-reception').classList.toggle('fixed-management-open',open);
          document.dispatchEvent(new CustomEvent('drink-management-changed'));
          toggle.textContent = open ? '注文入力へ戻る' : '飲み放題・Warmup・QR管理を開く';
        });
      }
      form.addEventListener('click', e => this.click(e));
      window.addEventListener('focus',()=>this.refreshPopular());
      window.addEventListener('resize',()=>this.render());
      this.timer = window.setInterval(()=>this.refreshPopular(),60000);
      this.render(); this.refreshPopular();
    }
    categories() {
      const menu = this.api.menu(); const list = [{id:'popular',label:'よく出る',items:[]}];
      for (const c of menu) {
        if (c.id === 'alcohol') {
          for (const s of c.subcategories || []) if(c.items.some(i=>i.subcategory_id===s.id)) list.push({id:`${c.id}::${s.id}`,label:s.label,
            items:c.items.filter(i=>i.subcategory_id===s.id).map(item=>({item,category:c.id}))});
          const known = new Set((c.subcategories || []).map(s=>s.id));
          const extra = c.items.filter(i=>!known.has(i.subcategory_id));
          if (extra.length) list.push({id:c.id,label:c.label,items:extra.map(item=>({item,category:c.id}))});
        } else list.push({id:c.id,label:c.label,items:c.items.map(item=>({item,category:c.id}))});
      }
      const priority=['popular','alcohol::beer','alcohol::highball','alcohol::sour','alcohol::cocktail','water-tea','juice','red-bull'];
      const groups=list.sort((a,b)=>(priority.includes(a.id)?priority.indexOf(a.id):100)-(priority.includes(b.id)?priority.indexOf(b.id):100));
      return this.api.orderGroups ? this.api.orderGroups(groups) : groups;
    }
    find(id) {
      const matches=this.api.menu().flatMap(c=>c.items.filter(i=>i.id===id).map(item=>({item,category:c.id})));
      return matches.length===1 ? matches[0] : null;
    }
    async refreshPopular() {
      const client=this.api.client(); if (!client || this.loading) return;
      this.loading=true;
      try {
        const {data,error}=await client.rpc('drink_popular_items',{p_store:this.api.store,p_limit:10});
        if(error) throw error;
        this.popular=(data.items || []).map(x=>x.itemId);
        this.popularError=false; this.popularReady=true;
      } catch(error) { console.error('人気商品の取得失敗',error); this.popularError=true; }
      finally {this.loading=false; this.render();}
    }
    pages(kind,page,total) {
      return `<button type="button" data-fixed-page="${kind}" data-step="-1" ${page<=0?'disabled':''}>前へ</button>
        <span>${page+1} / ${Math.max(1,total)}</span><button type="button" data-fixed-page="${kind}" data-step="1" ${page>=total-1?'disabled':''}>次へ</button>`;
    }
    render() {
      const categories=this.categories(); if(!categories.some(c=>c.id===this.active)) this.active='popular';
      const category=categories.find(c=>c.id===this.active);
      const picker=this.form.querySelector('[data-drink-picker]'); picker.className='control-group drink-choice-panel fixed-picker';
      picker.dataset.fixedCategory=this.active;
      const categoryNav=picker.querySelector('[data-menu-categories]'),scrollTop=categoryNav.scrollTop;
      categoryNav.innerHTML=categories.map(c=>
        `<button type="button" data-fixed-category="${esc(c.id)}" aria-pressed="${c.id===this.active}" class="${c.id===this.active?'active':''}">${esc(c.label)}</button>`).join('');
      categoryNav.scrollTop=scrollTop;
      const items=this.active==='popular'?this.popular.map(id=>this.find(id)).filter(Boolean):category.items;
      const pageSize=this.active==='juice'?JUICE_PAGE_SIZE:PAGE_SIZE;
      const total=Math.ceil(items.length/pageSize); this.page=Math.min(this.page,Math.max(0,total-1));
      picker.querySelector('[data-drink-buttons]').innerHTML=`<div class="fixed-product-heading"><h2>${esc(category.label)}</h2>
        ${this.active==='popular'?'<span>直近30日を優先・最大10商品</span>':''}</div>
        <div class="fixed-products">${items.slice(this.page*pageSize,(this.page+1)*pageSize).map(({item,category})=>{
          const count=this.api.cart().filter(x=>x.menu_item_id===item.id).reduce((n,x)=>n+x.quantity,0);
          return `<button type="button" data-fixed-item="${esc(item.id)}" data-menu-item-id="${esc(item.id)}" data-menu-category-id="${esc(category)}" class="${count?'in-cart':''}">
            <span class="fixed-product-name">${esc(item.name)}</span><span>${yen(item.price)}${count?` · ${count}杯`:''}</span>
            ${item.optionGroups.some(g=>g.required)?'<small>必須カスタムあり</small>':''}</button>`;
        }).join('') || `<p>${this.popularError?'人気商品を取得できません。下の再読込、または別カテゴリーを選んでください。':this.active==='popular'?'人気商品を読み込み中…':'商品未設定'}</p>`}</div>
        <div class="fixed-pages">${total>1?this.pages('product',this.page,total):''}${this.active==='popular'?'<button type="button" data-fixed-refresh>再読込</button>':''}</div>`;
      this.renderCart();
      if (!this.popularReady && !this.popularError && !this.loading && this.api.client()) this.refreshPopular();
    }
    renderCart() {
      const cart=this.api.cart(); const total=Math.ceil(cart.length/2); this.cartPage=Math.min(this.cartPage,Math.max(0,total-1));
      this.panel.querySelector('[data-fixed-cart]').innerHTML=cart.slice(this.cartPage*2,this.cartPage*2+2).map(x=>{
        const product=this.find(x.menu_item_id)?.item;
        const missing=(product?.optionGroups || []).filter(g=>g.required && !g.choices.includes(x.fixedOptions?.[g.id]));
        const locations=Array.from({length:x.quantity},(_,index)=>x.locations?.[index] || {target:x.target,tableNo:'',seatNo:''});
        const sameLocation=locations.every(location=>this.locationLabel(location)===this.locationLabel(locations[0]));
        const visibleLocations=sameLocation?[locations[0]]:locations;
        return `<section class="fixed-cart-row"><div><strong>${esc(x.drink_name)}</strong><span>${x.quantity}杯 · ${yen(x.price*x.quantity)}</span></div>
          <div class="fixed-cup-summaries">${visibleLocations.map((loc,index)=>{
            return `<button type="button" data-fixed-location-entry="${esc(x.id)}" data-cup="${index}" aria-label="${esc(x.drink_name)} ${sameLocation&&x.quantity>1?'各杯':`${index+1}杯目`}の届け先変更" ${this.batch?'disabled':''}>
              <span>${!sameLocation?`${index+1}杯目 · `:''}${esc(this.locationLabel(loc))}</span><strong>届け先変更</strong></button>`;
          }).join('')}</div>
          ${missing.length?`<p class="fixed-required-warning">必須：${esc(missing.map(g=>g.label).join('・'))}を選択してください</p>`:''}
          <div class="fixed-row-actions"><button type="button" data-fixed-qty="${esc(x.id)}" data-step="-1" aria-label="${esc(x.drink_name)}を減らす" ${this.batch?'disabled':''}>−</button>
          <button type="button" data-fixed-qty="${esc(x.id)}" data-step="1" aria-label="${esc(x.drink_name)}を増やす" ${x.quantity>=20||this.batch?'disabled':''}>＋</button>
          <button type="button" data-fixed-custom="${esc(x.id)}" ${this.batch?'disabled':''}>${missing.length?'必須を選択':'カスタム'}</button></div>
          <small>${esc(x.selected_options.join(' / ') || '通常')}</small></section>`;
      }).join('') || '<p class="fixed-empty">中央の商品をタップして追加</p>';
      this.panel.querySelector('[data-fixed-cart-pages]').innerHTML=total>1?this.pages('cart',this.cartPage,total):'';
      this.panel.querySelector('[data-fixed-count]').textContent=`${cart.reduce((n,x)=>n+x.quantity,0)}杯`;
      this.panel.querySelector('[data-fixed-total]').textContent=`合計 ${yen(cart.reduce((n,x)=>n+x.quantity*x.price,0))}`;
      this.mobileNav.querySelector('[data-mobile-summary]').textContent = `${cart.reduce((n,x)=>n+x.quantity,0)}杯 · ${yen(cart.reduce((n,x)=>n+x.quantity*x.price,0))}`;
      this.panel.querySelector('[data-fixed-send]').disabled=!cart.length || this.busy || this.status==='complete';
      this.panel.querySelector('[data-fixed-send]').textContent=this.busy?'送信中…':this.status==='complete'?'送信しました':this.batch?'同じ注文を再送信':'注文送信';
      this.panel.querySelector('[data-fixed-undo]').disabled=!this.undo.length || !!this.batch;
      this.panel.dataset.state=this.status;
      this.panel.querySelector('[data-fixed-status]').textContent=this.status==='failed'?'送信結果を確認できません。同じ注文を再送信できます（重複しません）。':this.status==='complete'?'送信しました':this.busy?'送信中…':this.validationError;
      this.renderDelivery();
    }
    locationLabel(location) {
      const target=TARGETS[location.target] || TARGETS.ring;
      return location.target==='bar' ? target : `${target} ${location.tableNo?`${location.tableNo}卓`:'卓指定なし'} ${location.seatNo?`${location.seatNo}番席`:'席指定なし'}`;
    }
    recentLabel(location) {
      return `${TARGETS[location.target]} ${location.tableNo}卓${location.seatNo?` ${location.seatNo}番`:''}`;
    }
    currentDelivery() {
      return {target:this.form.elements.fixedTarget.value,tableNo:this.form.elements.fixedTable.value,seatNo:this.form.elements.fixedSeat.value};
    }
    validRecentLocation(location) {
      return location && Object.prototype.hasOwnProperty.call(TARGETS,location.target) &&
        typeof location.tableNo==='string' && this.api.tables(location.target).includes(location.tableNo) &&
        typeof location.seatNo==='string' && location.seatNo.length<=12;
    }
    loadRecentLocations() {
      try {
        const saved=JSON.parse(localStorage.getItem(this.recentKey) || '[]');
        return Array.isArray(saved) ? saved.filter(location=>this.validRecentLocation(location)).slice(0,RECENT_LOCATION_LIMIT) : [];
      } catch {return [];}
    }
    rememberLocations(orders) {
      const added=orders.slice().reverse().map(order=>({target:order.target,tableNo:order.table_no || '',seatNo:order.seat_no || ''}))
        .filter(location=>this.validRecentLocation(location));
      const combined=[...added,...this.recentLocations];
      this.recentLocations=combined.filter((location,index)=>combined.findIndex(other=>
        other.target===location.target && other.tableNo===location.tableNo && other.seatNo===location.seatNo)===index)
        .slice(0,RECENT_LOCATION_LIMIT);
      try {localStorage.setItem(this.recentKey,JSON.stringify(this.recentLocations));} catch {}
    }
    setDelivery(location) {
      this.form.elements.fixedTarget.value=location.target;
      this.form.elements.fixedTable.value=location.target==='bar'?'':location.tableNo || '';
      this.form.elements.fixedSeat.value=location.target==='bar'||!location.tableNo?'':location.seatNo || '';
      this.renderDelivery();
    }
    choiceButtons(attribute, choices, selected, locked=false) {
      return choices.map(([value,label])=>{
        const active=String(value)===String(selected);
        return `<button type="button" class="fixed-choice${active?' selected':''}" data-${attribute}="${esc(value)}" aria-pressed="${active}" ${locked?'disabled':''}><span class="fixed-choice-check" aria-hidden="true">${active?'✓':''}</span>${esc(label)}</button>`;
      }).join('');
    }
    renderDelivery() {
      const location=this.currentDelivery(),target=location.target,locked=!!this.batch;
      const recentIndex=this.recentLocations.findIndex(recent=>recent.target===location.target && recent.tableNo===location.tableNo && recent.seatNo===location.seatNo);
      const tables=this.api.tables(target);
      const tableChoices=[['','指定なし'],...tables.map(value=>[value,`${value}卓`])];
      const seatChoices=[['','指定なし'],...this.api.seats.map(value=>[value,`${value}番`])];
      this.panel.querySelector('[data-fixed-delivery]').innerHTML=`<div class="fixed-delivery-summary"><span>次に追加する杯の届け先</span><strong>${esc(this.locationLabel(location))}</strong></div>
        <div class="fixed-choice-grid fixed-target-grid" role="group" aria-label="届け先">${this.choiceButtons('fixed-target',Object.entries(TARGETS),target,locked)}</div>
        ${this.recentLocations.length?`<span class="fixed-choice-label">最近の届け先</span><div class="fixed-choice-grid fixed-recent-grid" role="group" aria-label="最近の届け先">${this.choiceButtons('fixed-recent',this.recentLocations.map((recent,index)=>[String(index),this.recentLabel(recent)]),String(recentIndex),locked)}</div>`:''}
        ${target==='bar'?'':`<button type="button" class="fixed-location-toggle" data-fixed-location-toggle aria-expanded="${this.deliveryExpanded}" ${locked?'disabled':''}>${this.deliveryExpanded?'卓・席の候補を閉じる':'卓・席を変更'}</button>
          ${this.deliveryExpanded?`<div class="fixed-delivery-choices"><span class="fixed-choice-label">卓 <small>任意</small></span>
            <div class="fixed-choice-grid fixed-table-grid" role="group" aria-label="卓">${this.choiceButtons('fixed-table',tableChoices,location.tableNo,locked)}</div>
            ${location.tableNo?`<span class="fixed-choice-label">席 <small>任意</small></span>
              <div class="fixed-choice-grid fixed-seat-grid" role="group" aria-label="席">${this.choiceButtons('fixed-seat',seatChoices,location.seatNo,locked)}</div>`:''}</div>`:''}`}`;
    }
    click(e) {
      const b=e.target.closest('button'); if(!b || b.disabled) return;
      if(b.dataset.fixedScreen) {
        this.form.dataset.mobileScreen = b.dataset.fixedScreen;
        this.mobileNav.querySelectorAll('[data-fixed-screen]').forEach(button => button.setAttribute('aria-pressed', String(button === b)));
        const main = this.form.closest('main');
        if(main) main.scrollTop = 0;
        return;
      }
      if(b.hasAttribute('data-fixed-refresh')) {this.refreshPopular();return;}
      if(b.dataset.fixedCategory) {this.active=b.dataset.fixedCategory;this.page=0;this.render();this.form.querySelector('[data-drink-buttons]').scrollTop=0;return;}
      if(b.dataset.fixedPage) {const key={category:'categoryPage',product:'page',cart:'cartPage'}[b.dataset.fixedPage];this[key]+=Number(b.dataset.step);this.render();if(key==='page')this.form.querySelector('[data-drink-buttons]').scrollTop=0;return;}
      if(this.batch || this.status==='complete') return;
      if(b.hasAttribute('data-fixed-recent')) {
        const recent=this.recentLocations[Number(b.dataset.fixedRecent)];
        if(recent){this.deliveryExpanded=false;this.setDelivery(recent);}return;
      }
      if(b.hasAttribute('data-fixed-target')) {
        const target=b.dataset.fixedTarget;
        if(target===this.currentDelivery().target) return;
        this.deliveryExpanded=false;
        this.setDelivery({target,tableNo:'',seatNo:''});return;
      }
      if(b.hasAttribute('data-fixed-table')) {
        const current=this.currentDelivery(),tableNo=b.dataset.fixedTable;
        this.deliveryExpanded=!!tableNo;
        this.setDelivery({target:current.target,tableNo,seatNo:tableNo===current.tableNo?current.seatNo:''});return;
      }
      if(b.hasAttribute('data-fixed-seat')) {
        this.setDelivery({...this.currentDelivery(),seatNo:b.dataset.fixedSeat});
        this.deliveryExpanded=false;this.renderDelivery();return;
      }
      if(b.hasAttribute('data-fixed-location-toggle')) {this.deliveryExpanded=!this.deliveryExpanded;this.renderDelivery();return;}
      if(b.dataset.fixedLocationEntry) {this.openLocation(b.dataset.fixedLocationEntry,Number(b.dataset.cup));return;}
      const cart=this.api.cart();
      if(b.dataset.fixedItem) {
        const found=this.find(b.dataset.fixedItem); if(!found)return;
        const {item,category}=found;
        const location=this.currentDelivery();
        const entry={id:crypto.randomUUID(),source:this.form.dataset.source,target:location.target,
          drink_name:item.name,price:item.price,quantity:1,selected_options:[],fixedOptions:{},locations:[],menu_item_id:item.id,menu_category_id:category};
        // Highball taps use the explicit, existing soda option; other choices stay editable.
        if(item.subcategory_id==='highball') {const g=item.optionGroups.find(g=>g.id==='whiskey-mix'&&g.choices.includes('炭酸'));if(g){entry.fixedOptions[g.id]='炭酸';entry.selected_options=[`${g.label}: 炭酸`];}}
        const existing=cart.find(x=>x.menu_item_id===entry.menu_item_id && x.target===entry.target && x.quantity<20 && JSON.stringify(x.selected_options)===JSON.stringify(entry.selected_options));
        if(existing) {existing.quantity++;existing.locations.push({...location});} else {entry.locations.push({...location});cart.push(entry);}
        const added=existing || entry;
        this.validationError='';
        this.undo.push(added.id);this.cartPage=Math.floor(cart.indexOf(added)/2);this.render();
        const fresh=this.form.querySelector(`[data-fixed-item="${CSS.escape(item.id)}"]`);
        fresh?.classList.add('just-added');setTimeout(()=>fresh?.classList.remove('just-added'),450);
        if(AUTO_OPEN_CUSTOM_ITEM_IDS.has(item.id))this.openCustom(added.id);
      } else if(b.hasAttribute('data-fixed-undo')) {
        const id=this.undo.pop(),index=cart.findIndex(x=>x.id===id);if(index>=0){if(cart[index].quantity>1){cart[index].quantity--;cart[index].locations.pop();}else cart.splice(index,1);}this.render();
      } else if(b.dataset.fixedQty) {
        const index=cart.findIndex(x=>x.id===b.dataset.fixedQty);if(index<0)return;
        const delta=Number(b.dataset.step);cart[index].quantity+=delta;
        if(delta>0)cart[index].locations.push({...cart[index].locations.at(-1)});else cart[index].locations.pop();
        if(delta>0)this.undo.push(cart[index].id);else {const i=this.undo.lastIndexOf(cart[index].id);if(i>=0)this.undo.splice(i,1);}
        if(cart[index].quantity<=0)cart.splice(index,1);this.render();
      } else if(b.dataset.fixedCustom) this.openCustom(b.dataset.fixedCustom);
    }
    openCustom(id) {
      const entry=this.api.cart().find(x=>x.id===id),item=this.find(entry?.menu_item_id)?.item;if(!item)return;
      this.customEntryId=id;
      let dialog=document.getElementById('fixedCustomDialog');
      if(!dialog) {
        dialog=document.createElement('dialog');dialog.id='fixedCustomDialog';dialog.className='fixed-custom-dialog';document.body.append(dialog);
        dialog.addEventListener('click',event=>{
          if(isBackdropTap(dialog,event)) {dialog.close();this.renderCart();return;}
          const button=event.target.closest('button');if(!button)return;
          if(button.hasAttribute('data-fixed-custom-close')) {dialog.close();this.renderCart();return;}
          if(!button.hasAttribute('data-fixed-option-choice'))return;
          const current=this.api.cart().find(x=>x.id===this.customEntryId);
          const product=this.find(current?.menu_item_id)?.item;
          const group=product?.optionGroups.find(g=>g.id===button.dataset.fixedOptionGroup);
          if(!current||!group)return;
          const choice=button.dataset.fixedOptionChoice;
          if(choice)current.fixedOptions[group.id]=choice;else delete current.fixedOptions[group.id];
          current.selected_options=product.optionGroups.filter(g=>current.fixedOptions[g.id]).map(g=>`${g.label}: ${current.fixedOptions[g.id]}`);
          this.validationError='';this.renderCart();this.renderCustomDialog();
        });
      }
      this.renderCustomDialog();if(!dialog.open)dialog.showModal();
    }
    renderCustomDialog() {
      const dialog=document.getElementById('fixedCustomDialog');
      const entry=this.api.cart().find(x=>x.id===this.customEntryId);
      const item=this.find(entry?.menu_item_id)?.item;if(!dialog||!entry||!item)return;
      const scrollTop=dialog.scrollTop;
      const missing=item.optionGroups.filter(g=>g.required&&!g.choices.includes(entry.fixedOptions[g.id]));
      dialog.innerHTML=`<h2>${esc(item.name)}のカスタム</h2>
        ${missing.length?`<p class="fixed-custom-missing" role="alert">必須：${esc(missing.map(g=>g.label).join('・'))}を選択してください</p>`:''}
        ${item.optionGroups.map(group=>`<fieldset class="fixed-option-group${group.required&&!group.choices.includes(entry.fixedOptions[group.id])?' is-missing':''}">
          <legend>${esc(group.label)} <span class="fixed-option-badge">${group.required?'必須':'任意'}</span></legend>
          <div class="fixed-choice-grid fixed-option-grid" role="group" aria-label="${esc(group.label)}">
            ${[...(group.required?[]:[['','通常']]),...group.choices.map(choice=>[choice,choice])].map(([value,label])=>{
              const active=(entry.fixedOptions[group.id]||'')===value;
              return `<button type="button" class="fixed-choice${active?' selected':''}" data-fixed-option-group="${esc(group.id)}" data-fixed-option-choice="${esc(value)}" aria-pressed="${active}"><span class="fixed-choice-check" aria-hidden="true">${active?'✓':''}</span>${esc(label)}</button>`;
            }).join('')}
          </div></fieldset>`).join('') || '<p>カスタム項目なし</p>'}
        <button class="fixed-dialog-close" type="button" data-fixed-custom-close>注文内容へ戻る</button>`;
      dialog.scrollTop=scrollTop;
    }
    openLocation(id,index) {
      const entry=this.api.cart().find(x=>x.id===id);if(!entry||!entry.locations?.[index])return;
      this.locationEdit={id,index};
      let dialog=document.getElementById('fixedLocationDialog');
      if(!dialog) {
        dialog=document.createElement('dialog');dialog.id='fixedLocationDialog';dialog.className='fixed-location-dialog';document.body.append(dialog);
        dialog.addEventListener('click',event=>{
          if(isBackdropTap(dialog,event)) {dialog.close();return;}
          const button=event.target.closest('button');if(!button)return;
          if(button.hasAttribute('data-location-close')) {dialog.close();return;}
          const entry=this.api.cart().find(x=>x.id===this.locationEdit?.id);
          if(!entry)return;
          const current=entry.locations[this.locationEdit.index];if(!current)return;
          if(button.hasAttribute('data-location-cup')) {this.locationEdit.index=Number(button.dataset.locationCup);this.renderLocationDialog();return;}
          if(button.hasAttribute('data-location-target')) {
            const target=button.dataset.locationTarget;
            if(target!==current.target)this.setCupLocation(entry,this.locationEdit.index,{target,tableNo:'',seatNo:''});
          }
          else if(button.hasAttribute('data-location-table')) {
            const tableNo=button.dataset.locationTable;
            if(tableNo!==current.tableNo)this.setCupLocation(entry,this.locationEdit.index,{...current,tableNo,seatNo:''});
          }
          else if(button.hasAttribute('data-location-seat')) this.setCupLocation(entry,this.locationEdit.index,{...current,seatNo:button.dataset.locationSeat});
          else return;
          this.renderCart();this.renderLocationDialog();
        });
        dialog.addEventListener('change',event=>{
          if(!event.target.hasAttribute('data-location-seat-input'))return;
          const entry=this.api.cart().find(x=>x.id===this.locationEdit?.id);
          if(!entry)return;
          this.setCupLocation(entry,this.locationEdit.index,{...entry.locations[this.locationEdit.index],seatNo:event.target.value});
          this.renderCart();this.renderLocationDialog();
        });
      }
      this.renderLocationDialog();if(!dialog.open)dialog.showModal();
    }
    setCupLocation(entry,index,location) {
      const target=TARGETS[location.target]?location.target:'ring';
      const tableNo=target==='bar'?'':location.tableNo||'';
      entry.locations[index]={target,tableNo,seatNo:tableNo?String(location.seatNo||'').slice(0,12):''};
      entry.target=entry.locations[0].target;
    }
    renderLocationDialog() {
      const dialog=document.getElementById('fixedLocationDialog');
      const entry=this.api.cart().find(x=>x.id===this.locationEdit?.id);
      const index=this.locationEdit?.index,location=entry?.locations?.[index];if(!dialog||!location)return;
      const scrollTop=dialog.scrollTop;
      const tables=[['','指定なし'],...this.api.tables(location.target).map(value=>[value,`${value}卓`])];
      const seats=[['','指定なし'],...this.api.seats.map(value=>[value,`${value}番`])];
      dialog.innerHTML=`<h2>${esc(entry.drink_name)}の届け先</h2>
        ${entry.quantity>1?`<div class="fixed-choice-grid fixed-cup-grid" role="group" aria-label="変更する杯">${Array.from({length:entry.quantity},(_,cup)=>`<button type="button" class="fixed-choice${cup===index?' selected':''}" data-location-cup="${cup}" aria-pressed="${cup===index}"><span class="fixed-choice-check" aria-hidden="true">${cup===index?'✓':''}</span>${cup+1}杯目</button>`).join('')}</div>`:''}
        <p class="fixed-location-current">${esc(this.locationLabel(location))}</p>
        <span class="fixed-choice-label">届け先</span><div class="fixed-choice-grid fixed-target-grid" role="group" aria-label="届け先">${this.choiceButtons('location-target',Object.entries(TARGETS),location.target)}</div>
        ${location.target==='bar'?'':`<span class="fixed-choice-label">卓 <small>任意</small></span><div class="fixed-choice-grid fixed-table-grid" role="group" aria-label="卓">${this.choiceButtons('location-table',tables,location.tableNo)}</div>
          ${location.tableNo?`<span class="fixed-choice-label">席 <small>任意</small></span><div class="fixed-choice-grid fixed-seat-grid" role="group" aria-label="席">${this.choiceButtons('location-seat',seats,location.seatNo)}</div>
            <label class="fixed-free-seat">席番号を入力<input data-location-seat-input type="text" inputmode="numeric" maxlength="12" value="${esc(location.seatNo)}" placeholder="候補にない席番号"></label>`:''}`}
        <button class="fixed-dialog-close" type="button" data-location-close>注文内容へ戻る</button>`;
      dialog.scrollTop=scrollTop;
    }
    async send() {
      if(this.busy || this.status==='complete' || !this.api.cart().length)return;
      if(!this.batch) {
        for(const entry of this.api.cart()) {
          const item=this.find(entry.menu_item_id)?.item;
          if(!item){this.api.notice('商品が変更されました。メニューを確認してください');return;}
          const missing=item.optionGroups.find(g=>g.required && !g.choices.includes(entry.fixedOptions?.[g.id]));
          if(missing) {
            this.validationError=`${entry.drink_name}の「${missing.label}」を選択してください`;
            this.api.notice(this.validationError);this.renderCart();this.openCustom(entry.id);return;
          }
        }
        this.batch=this.api.cart().flatMap(x=>Array.from({length:x.quantity},(_,index)=>{const event=this.api.event(),location=x.locations[index],target=location.target;
          const normalized=this.api.location ? this.api.location(target,location) : location;return {
          id:crypto.randomUUID(),created_at:event.at,updated_at:event.at,source:this.form.dataset.source,drink_name:x.drink_name,quantity:1,target,
          table_no:normalized.tableNo,seat_no:normalized.seatNo,payment_status:'paid',payment_method:'cash',
          notes:x.selected_options.length?`オプション: ${x.selected_options.join(' / ')}`:'',status:'ordered',
          events:[{...event,itemId:x.menu_item_id,categoryId:x.menu_category_id}],
        };}));
      }
      this.busy=true;this.status='sending';this.render();
      try {
        await this.api.send(this.batch);this.rememberLocations(this.batch);this.api.clear();this.undo=[];this.batch=null;this.status='complete';this.refreshPopular();
        setTimeout(()=>{this.status='';this.render();},1800);
      } catch(error) {console.error(error);this.status='failed';}
      finally {this.busy=false;this.render();}
    }
  }
  window.DrinkFixedOrder=FixedOrder;
})();
