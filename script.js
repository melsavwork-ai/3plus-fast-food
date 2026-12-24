
// قیمت را فقط عدد و به تومان وارد کنید
// برای افزودن محصول، یک محصول مشابه کپی کنید

const menu = [
    {
        id: "burger",
        title: "برگر",
        icon: "🍔",
        products: [
            {
                name: "برگر مخصوص سه پلاس",
                description: "برگر ۱۸۰ گرمی - گوشت پولد بیف - بیکن - سس آلفردو - پنیر گودا - پنیر چدار - سس مخصوص - سیب زمینی",
                price: 1370000,
                image: "assets/products/1.jpg"
            },
            {
                name: "ماشروم برگر",
                description: "برگر ۱۸۰ گرمی - قارچ بلانچ شده - پنیر گودا - پنیر چدار - سس مخصوص - سیب زمینی سرخ شده",
                price: 980000,
                image: "assets/products/2.jpg"
            },
            {
                name: "چوریتسو برگر",
                description: "برگر ۱۸۰ گرمی - چوریتسو۲۰۰گرمی-سس مخصوص- سیب زمینی سرخ شده ",
                price: 1230000,
                image: "assets/products/29.jpg"
            },
            {
                name: "زینکر برگر",
                description: "فیله سوخاری۲۵۰گرم-سس مخصوص-سیب زمینی سزخ کرده",
                price: 860000,
                image: "assets/products/30.jpg"
            },
            {
                name: "آلفردو برگر",
                description: "برگر ۱۸۰ گرمی - سس آلفردو - پنیر گودا - پنیر چدار - سس مخصوص - سیب زمینی",
                price: 1030000,
                image: "assets/products/3.jpg"
            },
            {
                name: "چیز برگر",
                description: "برگر ۱۸۰ گرمی - پنیر ورقه ای گودا - پنیر ورقه ای چدار - سس مخصوص - سیب زمینی",
                price: 930000,
                image: "assets/products/4.jpg"
            },
            {
                name: "چیزبرگر فرانسوی",
                description: "برگر ۱۸۰ گرمی - پنیر پیتزا - سالاد کاهو - سس مخصوص - سیب زمینی",
                price: 1130000,
                image: "assets/products/5.jpg"
            },
            {
                name: "برگر کلاسیک",
                description: "برگر ۱۸۰ گرمی - سس مخصوص - سیب زمینی",
                price: 740000,
                image: "assets/products/6.jpg"
            }
        ]
    },

    {
        id: "pizza",
        title: "پیتزا ایتالیایی ۳۰ سانتی",
        icon: "🍕",
        products: [
            {
                name: "ماشروم بیف آلفردو",
                description: "سس آلفردو - گوشت پخته شده - پنیر پیتزا - زیتون سیاه - قارچ بلانچ - فلفل دلمه رنگی مزه دار شده",
                price: 1420000,
                image: "assets/products/7.jpg"
            },
            {
                name: "چیکو بیکن آلفردو",
                description: "سس آلفردو ۱۰۰ گرم - سینه مرغ گریل شده - بیکن - پنیر پیتزا - قارچ - فلفل دلمه مزه دار شده - زیتون سیاه",
                price: 1170000,
                image: "assets/products/8.jpg"
            },
            {
                name: "سیر و استیک",
                description: "سس سیر و کره - پنیر پیتزا - فیله گوساله مزه دار شده - قارچ طعم دار شده - زیتون سیاه",
                price: 1320000,
                image: "assets/products/9.jpg"
            },
            {
                name: "پپرونی",
                description: "سس مارینارا - ژامبون پپرونی - پنیر پیتزا - زیتون سیاه",
                price: 960000,
                image: "assets/products/10.jpg"
            },
            {
                name: "مارگاریتا",
                description: "سس مارینارا - پنیر پیتزا - گوجه گیلاسی - پارمسان",
                price: 670000,
                image: "assets/products/11.jpg"
            },
            {
                name: "پیتزا مخصوص سه پلاس",
                description: "سس مارینارا - پنیر پیتزا - رول سوخاری - زیتون سیاه",
                price: 1210000,
                image: "assets/products/12.jpg"
            }
        ]
    },

    {
        id: "pizza-d",
        title: "پیتزا دیترویت ۳۰ سانتی",
        icon: "🍕",
        products: [
            {
                name: "پیتزا دیترویت استیک پارمسان",
                description: "خمیر دیترویت - سس گوجه فرنگی - فیله گوساله - قارچ سوته شده - پنیر پروسس - زیتون سیاه - روکولا - سس پستو",
                price: 1340000,
                image: "assets/products/13.jpg"
            },
            {
                name: "پیتزا دیترویت پولد بیف",
                description: "خمیر دیترویت - گوشت پولد بیف - پنیر پروسس - قارچ سوته شده - سس پاپریکا - پیاز کاراملی - پنیر پارمسان - روکولا",
                price: 1460000,
                image: "assets/products/14.jpg"
            },
            {
                name: "پیتزا دیترویت چیکن ماشروم",
                description: "خمیر دیترویت - سس گوجه فرنگی - سینه مرغ مزه دار شده - پنیر پروسس - سس پاپریکا - قارچ سوته شده - پارمسان - روکولا",
                price: 1100000,
                image: "assets/products/15.jpg"
            }
        ]
    },

    {
        id: "pasta",
        title: "پاستا",
        icon: "🍝",
        products: [
            {
                name: "پاستا چیکن آلفردو",
                description: "پنه - سس آلفردو - مرغ مزه دار شده - سس مخصوص - پارمسان",
                price: 740000,
                image: "assets/products/16.jpg"
            },
            {
                name: "پاستا پستو",
                description: "پنه - سس پستو - مرغ مزه دار شده - قارچ - سس مخصوص - پارمسان",
                price: 790000,
                image: "assets/products/17.jpg"
            },
            {
                name: "پاستا فتوچینی",
                description: "فتوچینی - سس آلفردو - مرغ مزه دار شده - پارمسان - سس مخصوص",
                price: 780000,
                image: "assets/products/18.jpg"
            }
        ]
    },

    {
        id: "frise",
        title: "فرایزها",
        icon: "🍟",
        products: [
            {
                name: "سیب زمینی مخصوص سه پلاس",
                description: "سیب زمینی سرخ شده - دیپ چدار - سس آلفردو - پارمسان",
                price: 680000,
                image: "assets/products/19.jpg"
            },
            {
                name: "فرایز آلفردو",
                description: "سیب زمینی سرخ شده - سس آلفردو",
                price: 620000,
                image: "assets/products/21.jpg"
            },
            {
                name: "سیب زمینی ساده",
                description: "",
                price: 480000,
                image: "assets/products/22.jpg"
            }
        ]
    },

    {
        id: "sokhari",
        title: "سوخاری ها",
        icon: "🍗",
        products: [
            {
                name: "فیله استریپس 3 تیکه",
                description: "فیله مرغ-سالاد کلم-سیب زمینی-نون مک",
                price: 980000,
                image: "assets/products/23.jpg"
            },
            {
                name: "فیله استریپس 5 تیکه",
                description: "فیله مرغ-سالاد کلم-سیب زمینی-نون مک",
                price: 1450000,
                image: "assets/products/24.jpg"
            },
            {
                name: "قارچ سوخاری",
                description: "-",
                price: 530000,
                image: "assets/products/31.jpg"
            }
        ]
    },

    {
        id: "salad",
        title: "سالادها",
        icon: "🥗",
        products: [
            {
                name: "سزار سوخاری",
                description: "",
                price: 780000,
                image: "assets/products/25.jpg"
            },
            {
                name: "سزار گریل",
                description: "",
                price: 750000,
                image: "assets/products/26.jpg"
            }
        ]
    },

    {
        id: "drinks",
        title: "نوشیدنی ها",
        icon: "🥤",
        products: [
            {
                name: "دلستر",
                description: "",
                price: 0,
                image: "assets/products/27.jpg"
            },
            {
                name: "نوشابه",
                description: "",
                price: 0,
                image: "assets/products/28.jpg"
            }
        ]
    }
];


// فرمت قیمت به تومان
const formatToman = n =>
    `${Number(n).toLocaleString("fa-IR")} <span class="currency">تومان</span>`;


// نمایش محصولات
const root = document.getElementById("menu-sections");

if (root) {
    root.innerHTML = "";

    menu.forEach(section => {
        const sec = document.createElement("section");
        sec.className = "menu-section";
        sec.id = section.id;

        const head = document.createElement("div");
        head.className = "section-heading";

        const h = document.createElement("h2");
        h.textContent = section.title;
        head.append(h);

        const grid = document.createElement("div");
        grid.className = "product-grid";

        section.products.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";

            const wrap = document.createElement("div");
            wrap.className = "photo-wrap";

            const img = document.createElement("img");
            img.className = "product-photo";
            img.src = product.image;
            img.alt = product.name;
            img.loading = "lazy";

            img.onerror = () => {
                img.remove();

                const fb = document.createElement("div");
                fb.className = "photo-fallback";
                fb.innerHTML = `
                    <span class="fallback-icon">${section.icon}</span>
                    <small>تصویر محصول</small>
                `;

                wrap.append(fb);
            };

            wrap.append(img);

            const info = document.createElement("div");
            info.className = "product-info";

            const name = document.createElement("p");
            name.className = "product-name";
            name.textContent = product.name;

            const price = document.createElement("p");
            price.className = "product-price";

            if (Number(product.price) > 0) {
                price.innerHTML = formatToman(product.price);
            } else {
                price.classList.add("empty");
                price.textContent = "قیمت درج نشده";
            }

            const hasDescription =
                product.description &&
                product.description.trim() !== "" &&
                product.description.trim() !== "-";

            if (hasDescription) {
                const desc = document.createElement("p");
                desc.className = "product-description";
                desc.textContent = product.description;

                info.append(name, desc, price);
            } else {
                info.append(name, price);
            }

            card.append(wrap, info);
            grid.append(card);
        });

        sec.append(head, grid);
        root.append(sec);
    });
}


// فعال شدن دسته بندی هنگام اسکرول
const links = [...document.querySelectorAll(".category-link")];

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        }
    });
}, {
    rootMargin: "-25% 0px -60% 0px"
});

document.querySelectorAll(".menu-section").forEach(section => {
    observer.observe(section);
});
