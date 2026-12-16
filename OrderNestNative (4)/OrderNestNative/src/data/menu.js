export const CATEGORIES = ['All', 'Main Course', 'Pasta', 'Drinks', 'Dessert'];
export const MENU = [
  {id:'m1',name:'Truffle Pasta',category:'Pasta',price:68000,description:'Creamy pasta dengan aroma truffle, jamur, dan taburan parmesan.',emoji:'🍝',tag:'Popular'},
  {id:'m2',name:'Miso Salmon Bowl',category:'Main Course',price:72000,description:'Salmon panggang dengan nasi hangat, sayuran, dan saus miso.',emoji:'🍱',tag:'Chef choice'},
  {id:'m3',name:'Caramel Oat Latte',category:'Drinks',price:32000,description:'Espresso dengan susu oat dan sentuhan karamel.',emoji:'☕',tag:'Popular'},
  {id:'m4',name:'Classic Tiramisu',category:'Dessert',price:38000,description:'Dessert lembut dengan kopi, krim mascarpone, dan cokelat.',emoji:'🍰',tag:''},
  {id:'m5',name:'Chicken Rice Bowl',category:'Main Course',price:49000,description:'Ayam panggang berbumbu disajikan bersama nasi dan sayuran.',emoji:'🍛',tag:''},
  {id:'m6',name:'Strawberry Smoothie',category:'Drinks',price:28000,description:'Minuman stroberi segar dengan yogurt.',emoji:'🍓',tag:''}
];
export const money = n => 'Rp' + Number(n).toLocaleString('id-ID');
