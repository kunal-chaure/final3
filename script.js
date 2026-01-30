const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

const products = [
  {
    id: 1,
    title: "Noise Cancelling Headphones",
    price: 1599,
    old: 1999,
    rating: 4.6,
    img: "https://resources.sevenoakssoundandvision.co.uk/images/Product/large/BW-PX8-BLK_2_.jpg",
    cat: "Electronics",
    desc: "Premium over-ear headphones with active noise cancellation and 40-hour battery life.",
  },
  {
    id: 2,
    title: "Smart Watch Pro X",
    price: 899,
    old: 1299,
    rating: 4.4,
    img: "https://images.priceoye.pk/x8-ultra-max-bluetooth-calling-watch-pakistan-priceoye-8tuv2.jpg",
    cat: "Electronics",
    desc: "AMOLED display, GPS, heart-rate, and sleep tracking with 7-day battery.",
  },
  {
    id: 3,
    title: "Minimal Sneakers",
    price: 2499,
    old: 3299,
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop",
    cat: "Fashion",
    desc: "Lightweight everyday sneakers with breathable knit upper and cushioned sole.",
  },
  {
    id: 4,
    title: " Apple Wireless Headphones",
    price: 6899,
    old: 7499,
    rating: 4.5,
    img: "https://m.media-amazon.com/images/I/7120GgUKj3L.jpg",
    cat: "Electronics",
    desc: "24MP sensor, 18–55mm lens, Wi-Fi, and 4K video—perfect for creators.",
  },
  {
    id: 5,
    title: "Ergo Office Chair",
    price: 4499,
    old: 5299,
    rating: 4.2,
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop",
    cat: "Home",
    desc: "Adjustable lumbar support, breathable mesh, and 135° recline for long sessions.",
  },
  {
    id: 6,
    title: "Gaming Keyboard RGB",
    price: 2199,
    old: 2699,
    rating: 4.3,
    img: "https://i.pinimg.com/originals/34/b4/b8/34b4b82790162a7770a76fcca4cedb64.png",
    cat: "Electronics",
    desc: "Hot-swappable switches, full N-key rollover, and per-key RGB lighting.",
  },
  {
    id: 7,
    title: "Leather Backpack",
    price: 1899,
    old: 2399,
    rating: 4.1,
    img: "https://cdnd.lystit.com/photos/toddsnyder/88f8ac16/lotuff-leather-Black-Black-Leather-Backpack.jpeg",
    cat: "Fashion",
    desc: 'Premium full-grain leather with 15" laptop sleeve and hidden pocket.',
  },
  {
    id: 8,
    title: "Ceramic Coffee Mug",
    price: 299,
    old: 499,
    rating: 4.8,
    img: "https://i.etsystatic.com/22104454/r/il/5adbd4/3055963961/il_fullxfull.3055963961_nipk.jpg",
    cat: "Home",
    desc: "Hand-finished 350ml mug, microwave safe, perfect for everyday use.",
  },
  {
    id: 9,
    title: '4K Smart TV 50"',
    price: 21999,
    old: 25999,
    rating: 4.6,
    img: "https://i5.walmartimages.com/seo/VIZIO-50-Class-4K-UHD-LED-HDR-Smart-TV-New-V4K50M-08_4ee39d11-1221-4565-a907-26e7a47d6ed8.20766af67ece593d4adaefd5fc6586b9.jpeg",
    cat: "Electronics",
    desc: "4K HDR, Dolby Atmos, and built-in streaming apps for cinematic viewing.",
  },
  {
    id: 10,
    title: "Yoga Mat Pro",
    price: 1299,
    old: 1699,
    rating: 4.4,
    img: "https://images-na.ssl-images-amazon.com/images/I/813iiNj+6mL._AC_SL1500_.jpg",
    cat: "Fitness",
    desc: "Non-slip, eco-friendly material with 6mm cushioning for comfort.",
  },
  {
    id: 11,
    title: "Mira Stainless Water Bottle",
    price: 799,
    old: 999,
    rating: 4.9,
    img: "https://i5.walmartimages.com/asr/86c45a51-1bac-4d40-9c81-f91486fe310f_3.4272083f57985ca636acf93138bdeba1.jpeg",
    cat: "Outdoors",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 12,
    title: "Table Lamp Aura",
    price: 999,
    old: 1399,
    rating: 4.2,
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop",
    cat: "Home",
    desc: "Dimmable warm LED with touch controls and matte finish.",
  },
  {
    id: 13,
    title: "Puma Sneakers",
    price: 7999,
    old: 9999,
    rating: 4.4,
    img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/395205/02/sv01/fnd/EEA/fmt/png/Suede-XL-Sneakers-Unisex",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 14,
    title: "Puma Track pants",
    price: 3999,
    old: 5999,
    rating: 4.4,
    img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_550,h_550/global/688737/01/mod01/fnd/EEA/fmt/png/Around-The-Block-Sweatpants-Women",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 15,
    title: "Puma Sneakers white",
    price: 3999,
    old: 4999,
    rating: 4.7,
    img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/400693/01/sv01/fnd/EEA/fmt/png/Cassia-Snake-Chic-Sneakers-Women",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 16,
    title: "Men Track pant Aroow",
    price: 4999,
    old: 5999,
    rating: 4.9,
    img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/632995/87/mod01/fnd/EEA/fmt/png/T7-Relaxed-Jacquard-Track-Pants-Unisex",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 17,
    title: "Track Combo",
    price: 8999,
    old: 9999,
    rating: 4.9,
    img: "https://images.puma.com/image/upload/q_auto,f_auto,w_1900/regional/%7Eregional%7EEEA%7Eothers%7EKOPs%7EAW25%7ESPORTSTYLE%7ESUEDE+NEVERWORN%7E403690_01_mod02_1536x1536px.jpg/fmt/jpg/fmt/png",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 18,
    title: "Iphone 16 Purple",
    price: 189999,
    old: 199999,
    rating: 4.9,
    img: "https://www.apple.com/newsroom/images/2024/09/apple-introduces-iphone-16-and-iphone-16-plus/article/geo/Apple-iPhone-16-hero-geo-240909_inline.jpg.large_2x.jpg",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 19,
    title: "Cycle",
    price: 15999,
    old: 17999,
    rating: 4.9,
    img: "http://leaderbicycles.com/cdn/shop/products/Spyder27.5TMultispeed02_1200x1200.jpg?v=1665060618",
    cat: "Outdoors",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 20,
    title: "Sofa",
    price: 17399,
    old: 20999,
    rating: 4.2,
    img: "https://secure.img1-fg.wfcdn.com/im/54791779/compr-r85/2190/219076431/annexie-89-boucle-curved-round-arm-sofa.jpg",
    cat: "Home",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 21,
    title: "Smart Watch Apple",
    price: 19999,
    old: 99999,
    rating: 4.9,
    img: "https://www.apple.com/newsroom/images/2023/09/apple-unveils-apple-watch-ultra-2/article/Apple-Watch-Ultra-2-Ocean-Band-Orange-230912_inline.jpg.large_2x.jpg",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 22,
    title: "Samsung s24 ultra",
    price: 17799,
    old: 199999,
    rating: 4.2,
    img: "https://img.tuttoandroid.net/wp-content/uploads/2023/12/Samsung-Galaxy-S24-Ultra-render-cop.png",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 23,
    title: "Collage Bag",
    price: 2999,
    old: 3999,
    rating: 4.9,
    img: "https://i.pinimg.com/originals/4e/55/e1/4e55e1b42443a029cee7da8e246c35b1.jpg",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 24,
    title: "Still Water Bottle ",
    price: 799,
    old: 999,
    rating: 4.9,
    img: "https://png.pngtree.com/png-vector/20220517/ourlarge/pngtree-metal-water-bottle-steel-aluminum-png-image_4630295.png",
    cat: "Outdoors",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 25,
    title: " Classmates NoteBook",
    price: 399,
    old: 499,
    rating: 4.1,
    img: "https://m.media-amazon.com/images/I/71ulyHAa-hL._SL1100_.jpg",
    cat: "Outdoors",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 26,
    title: "Ipad",
    price: 15799,
    old: 19999,
    rating: 4.4,
    img: "https://www.bhphotovideo.com/images/images2500x2500/apple_mq6w3ll_a_10_9_ipad_10th_gen_1731160.jpg",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 27,
    title: "Macbook m1",
    price: 29999,
    old: 49999,
    rating: 4.2,
    img: "https://mundomac.com.ec/wp-content/uploads/2021/11/Macbook_Air_M1_Apple_Silver.jpg",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 28,
    title: "Fridge",
    price: 11899,
    old: 29999,
    rating: 4.9,
    img: "https://www.bargainsonline.co.za/wp-content/uploads/2021/06/RF49A5202SL.png",
    cat: "Home",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 29,
    title: "Mouse",
    price: 1799,
    old: 2999,
    rating: 4.9,
    img: "https://m.media-amazon.com/images/I/61yZelWIFhL._AC_SL1500_.jpg",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 30,
    title: "Apple headphones",
    price: 13999,
    old: 15999,
    rating: 4.9,
    img: "https://media.extra.com/s/aurora/100224355_800/Apple-Airpods-Max-Over-Ear-Headphone-Green?locale=en-GB,en-*,*",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 31,
    title: "Smart TV 4k",
    price: 25999,
    old: 39999,
    rating: 4.9,
    img: "https://image-us.samsung.com/SamsungUS/home/televisions-and-home-theater/tvs/uhd-tv/ru7300/gallery/01_RU7300-L-Perspective-Black-031519.jpg?$product-details-jpg$",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 32,
    title: "Keyboard",
    price: 2799,
    old: 3999,
    rating: 4.9,
    img: "https://cdn.shopify.com/s/files/1/0059/0630/1017/t/5/assets/keychron-v2-custom-mechanical-keyboard-with-qmk-via-1663401102043.jpg?v=1663401106",
    cat: "Electronics",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 33,
    title: "Women handbag gucci",
    price: 5999,
    old: 6999,
    rating: 4.5,
    img: "https://media.gucci.com/style/DarkGray_Center_0_0_2400x2400/1442571330/408825_A7M0G_2754_001_092_0000_Light-Soho-leather-hobo.jpg",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 34,
    title: "Dumbells",
    price: 1999,
    old: 2999,
    rating: 4.4,
    img: "https://i5.walmartimages.com/asr/e82b1965-46ee-4871-9f7c-0aea40d9e823.4cc1c109ef8cff89f0f4e9699f883feb.jpeg",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 35,
    title: "Boxing gloves",
    price: 2999,
    old: 3599,
    rating: 4.5,
    img: "https://art.newcity.com/wp-content/uploads/2023/06/Simmons-2001.156.1-.2-796x1024.jpg",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 36,
    title: "Treadmill",
    price: 25999,
    old: 36999,
    rating: 4.5,
    img: "https://res.cloudinary.com/trackon/image/upload/f_auto/q_auto/v1689004865/a9vdrku9ecaq94c0yqqg.jpg",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 37,
    title: "Gym Bag",
    price: 1999,
    old: 2599,
    rating: 4.5,
    img: "https://imagescdn.simons.ca/images/8012-1376453-23-A1_3/undeniable-gym-bag.jpg?__=6",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 38,
    title: "Exercise cycle",
    price: 29999,
    old: 33999,
    rating: 4.7,
    img: "https://i5.walmartimages.com/asr/27fb421e-c133-45e8-997c-7fdd7c4e0fdb.e4b0b9c58137e44a619fa2b20e9e0a98.jpeg",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 39,
    title: "Exercise ball",
    price: 1999,
    old: 1299,
    rating: 4.5,
    img: "https://assetscdn1.paytm.com/images/catalog/product/S/SP/SPO75-CM-EXERCILAXM622713905D42D0/1562051848940_0..jpg",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 40,
    title: "Punching Bag",
    price: 5999,
    old: 6999,
    rating: 4.5,
    img: "https://i5.walmartimages.com/seo/Venum-Classic-Punching-Bag-70-lb-Black-White-Heavy-Bag-Kit-48-Inches-Assembled-Length_e865f9a2-dd64-4f84-9f78-22660eb759f6.fefc267a746a7c1e368b521d95b2ab2c.jpeg",
    cat: "Fitness",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 41,
    title: "Washing machine",
    price: 15999,
    old: 16999,
    rating: 4.5,
    img: "https://images.herzindagi.info/image/2023/Oct/Godrej-6-kg-Washing-Machine.jpg",
    cat: "Home",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 42,
    title: "Dining Table",
    price: 25999,
    old: 29999,
    rating: 4.8,
    img: "https://media1.popsugar-assets.com/files/thumbor/1prAwlAk0vZPOyYQZvpM1F6EZ_A/fit-in/2048xorig/filters:format_auto-!!-:strip_icc-!!-/2022/04/06/909/n/1922794/4d6cac30624dfd083703a4.59723716_/i/best-dining-tables-with-chairs.jpg",
    cat: "Home",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 43,
    title: "Single Bed",
    price: 5999,
    old: 6999,
    rating: 4.6,
    img: "https://i5.walmartimages.com/asr/16226b92-7023-43e1-9006-e9c52a282398.b4be772b826c6a6ac210ce57ece25052.jpeg",
    cat: "Home",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 44,
    title: "Monster Cycle",
    price: 25999,
    old: 36999,
    rating: 4.5,
    img: "https://www.walkontek.com/image/cache/catalog/COOLKI%20BLACKRED/2-compressed-1000x1000.jpg",
    cat: "Outdoors",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
  {
    id: 45,
    title: "Women Kurti",
    price: 1999,
    old: 1399,
    rating: 4.7,
    img: "https://i.etsystatic.com/36936935/r/il/386f3a/4257482881/il_1080xN.4257482881_77gh.jpg",
    cat: "Fashion",
    desc: "Insulated, keeps drinks cold 24h/hot 12h, leak-proof cap.",
  },
];

const categories = ["All", ...new Set(products.map((p) => p.cat))];

const state = {
  cat: "All",
  q: "",
  max: 30000,
  sort: "pop",
  cart: JSON.parse(localStorage.getItem("cart") || "[]"),
};

const money = (v) => `₹${v.toLocaleString("en-IN")}`;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1400);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(state.cart));
}
function cartCount() {
  return state.cart.reduce((a, i) => a + i.qty, 0);
}
function cartTotal() {
  return state.cart.reduce((a, i) => a + i.qty * i.price, 0);
}

function renderPills() {
  const wrap = $("#categoryPills");
  wrap.innerHTML = "";
  categories.forEach((c) => {
    const el = document.createElement("button");
    el.className = "pill" + (state.cat === c ? " active" : "");
    el.textContent = c;
    el.onclick = () => {
      state.cat = c;
      renderAll();
    };
    wrap.appendChild(el);
  });
}

function productCard(p) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
      <div class="thumb"><img src="${p.img}" alt="${
    p.title
  }"></div>
      <div class="body">
        <div class="title">${
    p.title
  }</div>
        <div class="price"><span class="now">${money(
    p.price
  )}</span> <span class="old">${money(
    p.old
  )}</span></div>
        <div class="rating">⭐ ${
    p.rating
  }</div>
        <div class="actions">
          <button class="btn" data-id="${
    p.id
  }"><i class="fa-solid fa-plus"></i> Add</button>
          <button class="btn btn-primary" data-buy="${
    p.id
  }">Buy</button>
        </div>
      </div>`;
  card
    .querySelector("[data-id]")
    ?.addEventListener("click", () => addToCart(p));
  card.querySelector("[data-buy]")?.addEventListener("click", () => {
    addToCart(p);
    openCart();
  });
  card.querySelector(".thumb").onclick = () => openQV(p);
  return card;
}

function renderGrids() {
  const trend = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const tg = $("#trendingGrid");
  tg.innerHTML = "";
  trend.forEach((p) => tg.appendChild(productCard(p)));

  const grid = $("#productGrid");
  grid.innerHTML = "";
  let list = [...products];
  if (state.cat !== "All") list = list.filter((p) => p.cat === state.cat);
  if (state.q)
    list = list.filter((p) =>
      p.title.toLowerCase().includes(state.q.toLowerCase())
    );
  list = list.filter((p) => p.price <= state.max);
  switch (state.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "new":
      list.sort((a, b) => b.id - a.id);
      break;
    default:
      list.sort(
        (a, b) => b.rating * 100 - a.rating * 100 + (a.price - b.price)
      );
  }
  list.forEach((p) => grid.appendChild(productCard(p)));
}

function renderCart() {
  $("#cartCount").textContent = cartCount();
  $("#cartItems").innerHTML = "";
  state.cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
        <img src="${item.img}" alt="${
      item.title
    }">
        <div>
          <div style="font-weight:700">${
      item.title
    }</div>
          <div class="muted">${money(
      item.price
    )}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <div style="display:flex;align-items:center;gap:6px">
            <button class="icon-btn" data-decrease>−</button>
            <span>${
      item.qty
    }</span>
            <button class="icon-btn" data-increase>+</button>
          </div>
          <button class="icon-btn" data-remove title="Remove"><i class="fa-regular fa-trash-can"></i></button>
        </div>`;
    const dec = row.querySelector("[data-decrease]");
    const inc = row.querySelector("[data-increase]");
    const rem = row.querySelector("[data-remove]");
    dec.onclick = () => {
      item.qty = Math.max(1, item.qty - 1);
      saveCart();
      renderCart();
    };
    inc.onclick = () => {
      item.qty += 1;
      saveCart();
      renderCart();
    };
    rem.onclick = () => {
      state.cart = state.cart.filter((x) => x.id !== item.id);
      saveCart();
      renderCart();
    };
    $("#cartItems").appendChild(row);
  });
  $("#cartTotal").textContent = money(cartTotal());
}

function addToCart(p) {
  const found = state.cart.find((i) => i.id === p.id);
  if (found) found.qty += 1;
  else
    state.cart.push({
      id: p.id,
      title: p.title,
      price: p.price,
      img: p.img,
      qty: 1,
    });
  saveCart();
  renderCart();
  toast("Added to cart");
}

function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
}
function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
}

function openQV(p) {
  $("#qvImg").src = p.img;
  $("#qvTitle").textContent = p.title;
  $("#qvDesc").textContent = p.desc;
  $("#qvNow").textContent = money(p.price);
  $("#qvOld").textContent = money(p.old);
  $("#qvRating").textContent = "⭐ " + p.rating;
  $("#qvAdd").onclick = () => addToCart(p);
  $("#quickView").style.display = "grid";
}
function closeQV() {
  $("#quickView").style.display = "none";
}

// Theme toggle
const root = document.documentElement;
function setLight(on) {
  if (on) root.classList.add("light"), document.body.classList.add("light");
  else root.classList.remove("light"), document.body.classList.remove("light");
}
const themeBtn = $("#themeToggle");
let light = false; // default dark
themeBtn.onclick = () => {
  light = !light;
  setLight(light);
  themeBtn.innerHTML = light
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-regular fa-moon"></i>';
};

// Search + filters
$("#searchInput").addEventListener("input", (e) => {
  state.q = e.target.value;
  renderGrids();
});
$("#sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderGrids();
});
$("#priceRange").addEventListener("input", (e) => {
  state.max = +e.target.value;
  $("#priceLabel").textContent = money(state.max);
  renderGrids();
});

// cart drawer buttons
$("#openCart").onclick = openCart;
$("#closeCart").onclick = closeCart;

function renderAll() {
  renderPills();
  renderGrids();
  renderCart();
}

// init
document.getElementById("year").textContent = new Date().getFullYear();
renderAll();

// close QV & Drawer on ESC
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeQV();
    closeCart();
  }
});

/* ----------------------------------------------------
   NEW CODE ADDED BELOW FOR RENDER BACKEND CONNECTION 
   ---------------------------------------------------- */

async function processCheckout() {
    // 1. Check if cart is empty
    if (state.cart.length === 0) {
        toast("Your cart is empty!");
        return;
    }

    // 2. Get customer name
    const customerName = prompt("Confirm Order - Enter your Name:");
    if (!customerName) return;

    // 3. Prepare data
    const orderData = {
        customer_name: customerName,
        total: cartTotal(),
        items: JSON.stringify(state.cart)
    };

    // 4. Send to Render Backend
    try {
        const response = await fetch('/place-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (result.status === "success") {
            toast("Order Placed Successfully!");
            state.cart = [];
            saveCart();
            renderCart();
            closeCart();
        } else {
            alert("Order failed: " + result.message);
        }
    } catch (err) {
        console.error(err);
        alert("Backend server is not running or waking up. Please wait 30 seconds and try again.");
    }
}

// Attach this checkout logic to the "Checkout/Buy" button in the cart drawer
const checkoutBtn = $("#cartDrawer footer .btn-primary");
if (checkoutBtn) {
    checkoutBtn.onclick = processCheckout;
}