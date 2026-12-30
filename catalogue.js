const $ = id => document.getElementById(id);
const money = n => '₹' + n.toLocaleString('en-IN');
const quantities = new Map();
const jump = document.querySelector('.jump');
const title = p => [p.brand,p.name].filter(Boolean).join(' ');
const node = (tag,text) => {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
};
for (const category of [...new Set(products.map(p=>p.category))].sort()) {
  $('category').add(new Option(category,category));
}
const cards = products.map(p => {
  const row = node('article','');
  const label = node('div','');
  label.append(node('small',p.id + (p.limit ? '   /   '+p.limit+' in stock' : '')),node('h3',title(p)));
  const control = node('div','');
  control.className = 'stepper';
  const quantity = node('span',0);
  const minus = node('button','−'), plus = node('button','+');
  function change(delta) {
    const next = (quantities.get(p.id)||0)+delta;
    if(next<0 || next>(p.limit??999)) return;
    quantities.set(p.id,next);
    update();
  }
  minus.setAttribute('aria-label','Remove one '+title(p));
  plus.setAttribute('aria-label','Add one '+title(p));
  minus.onclick = ()=>change(-1);
  plus.onclick = ()=>change(1);
  control.append(minus,quantity,plus);
  row.append(label,node('strong',money(p.price)),control);
  $('items').append(row);
  return {p,row,minus,plus,quantity};
});
function filter() {
  const words = $('search').value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for(const {p,row} of cards) {
    const match = [title(p),p.id,p.category].join(' ').toLowerCase();
    row.hidden = Boolean($('category').value && $('category').value!==p.category) || !words.every(w=>match.includes(w));
    if(!row.hidden) count++;
  }
  $('count').textContent = count ? count+' of '+products.length+' products' : 'No matches. Try another name or category.';
}
function update() {
  let units=0,total=0;
  $('selected').replaceChildren();
  for(const {p,minus,plus,quantity} of cards) {
    const n=quantities.get(p.id)||0;
    quantity.textContent=n;
    minus.disabled=!n;
    plus.disabled=n>=(p.limit??999);
    if(!n) continue;
    const line=node('div','');
    line.className='line';
    const remove=node('button','×');
    remove.setAttribute('aria-label','Remove all '+title(p));
    remove.onclick=()=>{ quantities.delete(p.id); update(); };
    line.append(node('span',n+' × '+title(p)),node('b',money(n*p.price)),remove);
    $('selected').append(line);
    units+=n;
    total+=n*p.price;
  }
  if(!units) $('selected').append(node('p','Tap + beside a product to add it here.'));
  $('clear').disabled=!units;
  $('amount').textContent=money(total);
  $('units').textContent='Total ('+units+')';
  jump.hidden=!units;
  jump.textContent='View selection ('+units+')   ·   '+money(total);
}
$('clear').onclick=()=>{quantities.clear();update()};
$('category').onchange=filter;
$('search').oninput=filter;
filter();
update();
new IntersectionObserver(([entry]) => {
  jump.style.visibility = entry.isIntersecting ? 'hidden' : 'visible';
}).observe($('summary'));
