/*
  راهنمای ویرایش:
  برای هر محصول یک شیء با name و price و image بسازید.
  price فقط عدد باشد؛ نمونه: 185000
  image مسیر عکس داخل پوشه assets/products است.
*/
const menu = [
  {
    id: "burger",
    title: "برگر",
    products: [
      { name: "نام برگر اول", price: 0, image: "assets/products/burger-1.jpg" },
      { name: "نام برگر دوم", price: 0, image: "assets/products/burger-2.jpg" },
      { name: "نام برگر سوم", price: 0, image: "assets/products/burger-3.jpg" },
      { name: "نام برگر چهارم", price: 0, image: "assets/products/burger-4.jpg" }
    ]
  },
  {
    id: "pizza",
    title: "پیتزا",
    products: [
      { name: "نام پیتزا اول", price: 0, image: "assets/products/pizza-1.jpg" },
      { name: "نام پیتزا دوم", price: 0, image: "assets/products/pizza-2.jpg" },
      { name: "نام پیتزا سوم", price: 0, image: "assets/products/pizza-3.jpg" },
      { name: "نام پیتزا چهارم", price: 0, image: "assets/products/pizza-4.jpg" }
    ]
  },
  {
    id: "pasta",
    title: "پاستا",
    products: [
      { name: "نام پاستا اول", price: 0, image: "assets/products/pasta-1.jpg" },
      { name: "نام پاستا دوم", price: 0, image: "assets/products/pasta-2.jpg" },
      { name: "نام پاستا سوم", price: 0, image: "assets/products/pasta-3.jpg" },
      { name: "نام پاستا چهارم", price: 0, image: "assets/products/pasta-4.jpg" }
    ]
  },
  {
    id: "appetizer",
    title: "پیش‌غذا",
    products: [
      { name: "نام پیش‌غذای اول", price: 0, image: "assets/products/appetizer-1.jpg" },
      { name: "نام پیش‌غذای دوم", price: 0, image: "assets/products/appetizer-2.jpg" },
      { name: "نام پیش‌غذای سوم", price: 0, image: "assets/products/appetizer-3.jpg" },
      { name: "نام پیش‌غذای چهارم", price: 0, image: "assets/products/appetizer-4.jpg" }
    ]
  }
];

const formatToman = value =>
  `${Number(value || 0).toLocaleString("fa-IR")} <span class="currency">تومان</span>`;

const sectionsRoot = document.getElementById("menu-sections");

menu.forEach(section => {
  const sectionEl = document.createElement("section");
  sectionEl.className = "menu-section";
  sectionEl.id = section.id;
  sectionEl.innerHTML = `
    <div class="section-heading"><h2>${section.title}</h2></div>
    <div class="product-grid"></div>
  `;
  const grid = sectionEl.querySelector(".product-grid");

  section.products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    const img = document.createElement("img");
    img.className = "product-photo";
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    img.onerror = () => { img.style.visibility = "hidden"; };
    const info = document.createElement("div");
    info.className = "product-info";
    const name = document.createElement("p");
    name.className = "product-name";
    name.textContent = product.name;
    const price = document.createElement("p");
    price.className = "product-price";
    price.innerHTML = formatToman(product.price);
    info.append(name, price);
    card.append(img, info);
    grid.append(card);
  });
  sectionsRoot.append(sectionEl);
});

// فعال شدن دسته‌ای که در محدوده دید قرار دارد
const navLinks = [...document.querySelectorAll(".category-link")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle(
        "active", link.getAttribute("href") === `#${entry.target.id}`
      ));
    }
  });
}, { rootMargin: "-25% 0px -60% 0px" });
document.querySelectorAll(".menu-section").forEach(section => observer.observe(section));
