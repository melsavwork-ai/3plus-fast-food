// قیمت را فقط عدد و به تومان وارد کنید؛ نمونه: 185000
// برای هر محصول name، price و image را تغییر دهید. برای افزودن محصول، یک خط مشابه کپی کنید.
const menu = [
    {
        id: "burger", title: "برگر", icon: "🍔", products: [
            {
                name: "برگر مخصوص سه سوت",
                description: " برگر۱۸۰گرمی -گوشت پولد بیف -بیکن-سس آلفردو-پنیر گودا -پنیر چدار -سس مخصوص-سیب زمینی",
                price: 0,
                image: "assets/products/1.jpg"
            },
            {
                name: "ماشروم برگر",
                description: "برگر۱۸۰گرمی-قارچ بلانچ شده  -پنیر گودا -پنیر چدار -سس مخصوص-سیب زمینی سرخ شده",
                price: 0,
                image: "assets/products/2.jpg"
            },
            {
                name: "آلفردو برگر",
                description: "برگر۱۸۰گرمی-سس آلفردو -پنیر گودا-پنیر چدار-سس مخصوص -سیب زمینی",
                price: 0,
                image: "assets/products/3.jpg"
            },
            {
                name: "چیز برگر",
                description: "برگر ۱۸۰گرمی-پنیر ورقه ای گودا پنیر ورقه ای چدار -سس مخصوص-سیب زمینی",
                price: 0,
                image: "assets/products/4.jpg"
            },
            {
                name: "چیزبرگر فرانسوی",
                description: "برگر۱۸۰گرمی-پنیر پیتزا -سالاد کاهو-سس مخصوص -سیب زمینی",
                price: 0,
                image: "assets/products/5.jpg"
            },
            {
                name: "برگر کلاسیک",
                description: "برگر ۱۸۰گرمی-سس مخصوص-سیب زمینی",
                price: 0,
                image: "assets/products/6.jpg"
            },

        ]
    },

    {
        id: "pizza", title: "پیتزا ایتالیایی", icon: "🍕", products: [
            {
                name: "ماشروم بیف",
                description: "سس آلفردو-گوشت پخته شده  -پنیر پیتزا  -زیتون سیاه-قارچ بلانچ-فلفل دلمه رنگی مزه دار شده",
                price: 0,
                image: "assets/products/7.jpg"
            },
            {
                name: "چیکو بیکن آلفردو",
                description: "سس آلفردو۱۰۰گرم-سینه مرغ گریل شده -بیکن _پنیر پیتزا-قارچ-فلفل دلمه مزه دار شده-زیتون سیاه",
                price: 0,
                image: "assets/products/8.jpg"
            },
            {
                name: "سیر واستیک",
                description: "سس سیر وکره-پنیر پیتزا-فیله گوساله مزه دار شده -قارچ طعم دار شده-زیتون سیاه",
                price: 0,
                image: "assets/products/9.jpg"
            },
            {
                name: "پپرونی",
                description: "سس مارینارا-ژامبون پپرونی -پنیر پیتزا  -زیتون سیاه",
                price: 0,
                image: "assets/products/10.jpg"
            },
            {
                name: "مارگاریتا",
                description: "سس مارینارا-پنیر پیتزا -گوجه گیلاسی -پارمیسان",
                price: 0,
                image: "assets/products/11.jpg"
            },
            {
                name: "پیتزا مخصوص سه سوت",
                description: "سس مارینارا -پنیر پیتزا-رول سوخاری-زیتون سیاه",
                price: 0,
                image: "assets/products/12.jpg"
            },

        ]
    },


    {
        id: "pizza d", title: "پیتزا  دیترویت", icon: "🍕", products: [
            {
                name: "پیتزا دیترویت استیک",
                description: "خمیر دیترویت-سس گوجه فرنگی-فیله گوساله-قارچ سوته شده-پنیر پروسس-زیتون سیاه -روکولا-سس پستو",
                price: 0,
                image: "assets/products/13.jpg"
            },
            {
                name: "پیتزا دیترویت پولد بیف",
                description: "خمیر دیترویت-گوشت پولد بیف-پنیر پروسس-قارچ سوته شده -سس پاپریکا-پیاز کاراملی-پنیر پارمسان-روکولا",
                price: 0,
                image: "assets/products/14.jpg"
            },
            {
                name: "پیتزا دیترویت چیکن ماشروم",
                description: "خمیر دیترویت-سس گوجه فرنگی -سینه مرغ مزه دار شده-پنیر پروسس-سس پاپریکا-قارچ سوته شده-پارمسان-روکولا",
                price: 0,
                image: "assets/products/15.jpg"
            },
        ]
    },


    {
        id: "pasta", title: "پاستا", icon: "🍝", products: [
            {
                name: "پاستا چیکن آلفردو",
                description: "پنه -سس آلفردو- مرغ مزه دار شده-سس مخصوص-پارمسان",
                price: 0,
                image: "assets/products/16.jpg"
            },
            {
                name: "پاستا پستو",
                description: "پنه-سس پستو-مرغ مزه دار شده-قارچ-سس مخصوص-پارمسان",
                price: 0,
                image: "assets/products/17.jpg"
            },
            {
                name: "پاستا فتو چینی",
                description: "فتوچینی-سس آلفردو-مرغ مزه دارشده-پارمسان-سس مخصوص",
                price: 0,
                image: "assets/products/18.jpg"
            },
        ]
    },



    {
        id: "frise", title: " فرایز ها", icon: "🍟", products: [
            {
                name: "سیب زمینی مخصوص سه سوت",
                description: "سیب زمینی سرخ شده-دیپ چدار-سس آلفردو-پارمسان",
                price: 0,
                image: "assets/products/19.jpg"
            },
            {
                name: "سیب زمینی مخصوص سه سوت",
                description: "سیب زمینی سرخ شده-دیپ چدار-سس آلفردو-پارمسان",
                price: 0,
                image: "assets/products/20.jpg"
            },
            {
                name: "فرایز آلفردو",
                description: "سیب زمینی سرخ شده-سس آلفردو",
                price: 0,
                image: "assets/products/21.jpg"
            },
            {
                name: "سیب زمینی ساده",
                description: "-",
                price: 0,
                image: "assets/products/22.jpg"
            },
        ]
    },



    {
        id: "sokhari", title: "سوخاری ها", icon: "🍗", products: [
            {
                name: "فیله استریپس ۵تیکه",
                description: "-",
                price: 0,
                image: "assets/products/23.jpg"
            },
            {
                name: "فیله استریپس ۸تیکه",
                description: "-",
                price: 0,
                image: "assets/products/24.jpg"
            },

        ]
    },

    {
        id: "salad", title: "سالاد ها", icon: "🥗", products: [
            {
                name: "سزار سوخاری",
                description: "-",
                price: 0,
                image: "assets/products/25.jpg"
            },
            {
                name: "سزار گریل",
                description: "-",
                price: 0,
                image: "assets/products/26.jpg"
            },
        ]
    },



    {
        id: "drinks", title: "نوشیدنی ها", icon: "🥤", products: [
            {
                name: "دلستر",
                description: "-",
                price: 0,
                image: "assets/products/27.jpg"
            },
            {
                name: "نوشابه",
                description: "-",
                price: 0,
                image: "assets/products/28.jpg"
            },

        ]
    },




];
const formatToman = n => `${Number(n).toLocaleString("fa-IR")} <span class="currency">تومان</span>`;
const root = document.getElementById("menu-sections");
menu.forEach(section => {
    const sec = document.createElement("section"); sec.className = "menu-section"; sec.id = section.id;
    const head = document.createElement("div"); head.className = "section-heading";
    const h = document.createElement("h2"); h.textContent = section.title; head.append(h);
    const grid = document.createElement("div"); grid.className = "product-grid";
    section.products.forEach(product => {
        const card = document.createElement("article"); card.className = "product-card";
        const wrap = document.createElement("div"); wrap.className = "photo-wrap";
        const img = document.createElement("img"); img.className = "product-photo"; img.src = product.image; img.alt = product.name; img.loading = "lazy";
        img.onerror = () => { img.remove(); const fb = document.createElement("div"); fb.className = "photo-fallback"; fb.innerHTML = `<span class="fallback-icon">${section.icon}</span><small>تصویر محصول</small>`; wrap.append(fb) };
        wrap.append(img);
        const info = document.createElement("div"); info.className = "product-info";
        const name = document.createElement("p"); name.className = "product-name"; name.textContent = product.name;
        const desc = document.createElement("p");
        desc.className = "product-description";
        desc.textContent = p.description || "";
        const price = document.createElement("p"); price.className = "product-price";
        if (Number(product.price) > 0) price.innerHTML = formatToman(product.price); else { price.classList.add("empty"); price.textContent = "قیمت درج نشده" }
        if (p.description) {
            info.append(name, desc, price);
        } else {
            info.append(name, price);
        } card.append(wrap, info); grid.append(card);
    });
    sec.append(head, grid); root.append(sec);
});
const links = [...document.querySelectorAll(".category-link")];
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
}), { rootMargin: "-25% 0px -60% 0px" });
document.querySelectorAll(".menu-section").forEach(s => observer.observe(s));