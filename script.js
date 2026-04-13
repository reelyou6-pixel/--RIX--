let defaultProducts = [
  {id:1,name:"احمر شفاه",price:45,stock:5,img:"R5.jpg"},
  {id:2,name:"فاونديشن",price:120,stock:3,img:"R2.jpg"},
  {id:3,name:"ظلال عيون",price:50,stock:0,img:"R4.jpg"},
  {id:4,name:"بلاشر",price:60,stock:6,img:"R3.jpg"},
  {id:5,name:"كونسلر",price:35,stock:0,img:"R1.jpg"}
];

// جلب من التخزين أو بيانات افتراضية
let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

// حفظ التغييرات
function saveProducts(){
  localStorage.setItem("products", JSON.stringify(products));
}

// عرض المنتجات + التنبيهات
function renderProducts(){
  const container = document.getElementById("products");
  const alertBox = document.getElementById("globalAlert");

  // تنبيه المنتجات النافدة
  const outProducts = products.filter(p=>p.stock===0);
  if(outProducts.length > 0){
    alertBox.style.display = "block";
    alertBox.innerHTML = "⚠️ المنتجات التي نفدت: " + outProducts.map(p=>p.name).join(" ، ");
  } else {
    alertBox.style.display = "none";
    alertBox.innerHTML = "";
  }

  container.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.img}" style="width:100%">
      <h3>${p.name}</h3>
      <p>${p.price} ريال</p>
      <p>${p.stock>0 ? `✅ متوفر (${p.stock})` : "❌ نفدت الكمية"}</p>
      <button onclick="addToCart(${p.id})" ${p.stock===0?"disabled":""}>
        ${p.stock===0?"غير متوفر":"أضف للسلة"}
      </button>
      ${p.stock===0 ? '<div style="color:red;font-weight:bold;margin-top:5px;">⚠️ المنتج نفدت كميته</div>' : ''}
    </div>
  `).join("");
}

// إضافة للسلة
function addToCart(id){
  const product = products.find(p=>p.id===id);
  if(!product || product.stock===0) return;

  product.stock--;
  saveProducts();       
  renderProducts();     
}

// دالة للتنقل بين الصور
function autoSlider() {
    // إزالة الكلاس النشط من الصورة الحالية
    slides[currentIndex].classList.remove("active");

    // زيادة الفهرس (أو العودة للصورة الأولى)
    currentIndex = (currentIndex + 1) % slides.length;

    // إضافة الكلاس النشط للصورة الجديدة
    slides[currentIndex].classList.add("active");
}

// تشغيل التنقل كل 3 ثواني

  function autoSlider() {
    slides.forEach(s => s.classList.remove("active")); // إزالة الكلاس النشط
    index = (index + 1) % slides.length;              // الانتقال للصورة التالية
    slides[index].classList.add("active");           // تفعيل الصورة الجديدة
  }
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let current = 0;

function showSlide(index){
  slides.forEach(s => s.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");

  current = index;
}

// التالي
document.querySelector(".next").onclick = () => {
  let next = (current + 1) % slides.length;
  showSlide(next);
};

// السابق
document.querySelector(".prev").onclick = () => {
  let prev = (current - 1 + slides.length) % slides.length;
  showSlide(prev);
};

// الضغط على النقاط
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

// حركة تلقائية
setInterval(() => {
  let next = (current + 1) % slides.length;
  showSlide(next);
}, 4000); // كل 4 ثواني
  // تشغيل السلايدر كل 3 ثواني
  setInterval(autoSlider, 3000);
;
container.innerHTML = filtered.map(p => `
  <div class="card">

    <img src="${p.img}" alt="${p.name}">

    <h3>${p.name}</h3>

    <p class="brand" onclick="filterByBrand('${p.brand}')">
      ${p.brand}
    </p>

    <p>${p.price} ريال</p>

    <p>
    ${p.stock>0 ? `✅ متوفر (${p.stock})` : "❌ نفدت الكمية"}
    </p>

    <div class="alert-box" style="display:${p.stock===0?'block':'none'};">
    ⚠️ المنتج غير متوفر
    </div>

    <button onclick="addToCart(${p.id})"
    ${p.stock===0?'disabled':''}>

    ${p.stock===0?'غير متوفر':'أضف للسلة'}

    </button>

  </div>
`).join("");