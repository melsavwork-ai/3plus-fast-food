// قیمت را فقط عدد و به تومان وارد کنید؛ نمونه: 185000
// برای هر محصول name، price و image را تغییر دهید. برای افزودن محصول، یک خط مشابه کپی کنید.
const menu = [
{id:"burger",title:"برگر",icon:"🍔",products:[
{name:"نام برگر اول",price:0,image:"assets/products/burger-1.jpg"},
{name:"نام برگر دوم",price:0,image:"assets/products/burger-2.jpg"},
{name:"نام برگر سوم",price:0,image:"assets/products/burger-3.jpg"},
{name:"نام برگر چهارم",price:0,image:"assets/products/burger-4.jpg"}]},
{id:"pizza",title:"پیتزا",icon:"🍕",products:[
{name:"نام پیتزا اول",price:0,image:"assets/products/pizza-1.jpg"},
{name:"نام پیتزا دوم",price:0,image:"assets/products/pizza-2.jpg"},
{name:"نام پیتزا سوم",price:0,image:"assets/products/pizza-3.jpg"},
{name:"نام پیتزا چهارم",price:0,image:"assets/products/pizza-4.jpg"}]},
{id:"pasta",title:"پاستا",icon:"🍝",products:[
{name:"نام پاستا اول",price:0,image:"assets/products/pasta-1.jpg"},
{name:"نام پاستا دوم",price:0,image:"assets/products/pasta-2.jpg"},
{name:"نام پاستا سوم",price:0,image:"assets/products/pasta-3.jpg"},
{name:"نام پاستا چهارم",price:0,image:"assets/products/pasta-4.jpg"}]},
{id:"appetizer",title:"پیش‌غذا",icon:"🍟",products:[
{name:"نام پیش‌غذای اول",price:0,image:"assets/products/appetizer-1.jpg"},
{name:"نام پیش‌غذای دوم",price:0,image:"assets/products/appetizer-2.jpg"},
{name:"نام پیش‌غذای سوم",price:0,image:"assets/products/appetizer-3.jpg"},
{name:"نام پیش‌غذای چهارم",price:0,image:"assets/products/appetizer-4.jpg"}]}
];
const formatToman = n => `${Number(n).toLocaleString("fa-IR")} <span class="currency">تومان</span>`;
const root=document.getElementById("menu-sections");
menu.forEach(section=>{
 const sec=document.createElement("section");sec.className="menu-section";sec.id=section.id;
 const head=document.createElement("div");head.className="section-heading";
 const h=document.createElement("h2");h.textContent=section.title;head.append(h);
 const grid=document.createElement("div");grid.className="product-grid";
 section.products.forEach(product=>{
  const card=document.createElement("article");card.className="product-card";
  const wrap=document.createElement("div");wrap.className="photo-wrap";
  const img=document.createElement("img");img.className="product-photo";img.src=product.image;img.alt=product.name;img.loading="lazy";
  img.onerror=()=>{img.remove();const fb=document.createElement("div");fb.className="photo-fallback";fb.innerHTML=`<span class="fallback-icon">${section.icon}</span><small>تصویر محصول</small>`;wrap.append(fb)};
  wrap.append(img);
  const info=document.createElement("div");info.className="product-info";
  const name=document.createElement("p");name.className="product-name";name.textContent=product.name;
  const price=document.createElement("p");price.className="product-price";
  if(Number(product.price)>0)price.innerHTML=formatToman(product.price);else{price.classList.add("empty");price.textContent="قیمت درج نشده"}
  info.append(name,price);card.append(wrap,info);grid.append(card);
 });
 sec.append(head,grid);root.append(sec);
});
const links=[...document.querySelectorAll(".category-link")];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting)links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${entry.target.id}`));
}),{rootMargin:"-25% 0px -60% 0px"});
document.querySelectorAll(".menu-section").forEach(s=>observer.observe(s));