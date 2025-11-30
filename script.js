const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const body = document.body;
const closeBtn = document.querySelector(".close-btn"); 

function closeMobileMenu() {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
    body.classList.remove("menu-open");
}

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        hamburger.classList.toggle("active"); 

        body.classList.toggle("menu-open"); 

    });
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeMobileMenu);
}

document.querySelectorAll(".nav-menu a").forEach(n => {
    n.addEventListener("click", closeMobileMenu);
});


window.addEventListener("scroll", function () {
  const box = document.querySelector(".box");

  if (box) {
      if (window.scrollY < 50) {
          box.setAttribute("data-aos", "fade-down"); 
          box.setAttribute("data-aos", "fade-in"); 
          box.setAttribute("data-aos", "fade-right");  
      } else {
          box.setAttribute("data-aos", "fade-up"); 
          box.setAttribute("data-aos", "fade-out"); 
          box.setAttribute("data-aos", "fade-left");  
      }
  }
  AOS.refresh(); 
});

document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim.');
});

const icons = document.querySelectorAll(".acc-icon");

icons.forEach(icon => {
    icon.addEventListener("click", () => {
        const content = icon.parentElement.nextElementSibling;

        document.querySelectorAll(".acc-content").forEach(c => {
            if (c !== content) c.style.maxHeight = null;
        });
        document.querySelectorAll(".acc-icon").forEach(i => {
            if (i !== icon) i.textContent = "+";
        });

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            icon.textContent = "+";
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            icon.textContent = "–";
        }
    });
});

window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (!nav) return;
    if (window.scrollY > 10) nav.classList.add('scrolled'); 
    else nav.classList.remove('scrolled');
  });

const swiper = new Swiper(".swiper", {
  loop: true,
  slidesPerView: 3,
  spaceBetween: 25,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".next-btn",
    prevEl: ".prev-btn",
  },
  speed: 700,
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});

const testimonial = document.querySelector ('.testimonial')
const userImage = document.querySelector ('.user-image')
const username = document.querySelector ('.username')
const role = document.querySelector ('.role')
const starsEl = document.querySelector('.stars')

const testimonials = [
    {
        name: 'Seisha Rahma Gumelar',
        position: 'Bisnis Digital',
        photo:'seii.jpg',
        text: 'Pelayanan sangat memuaskan! Respon timnya cepat dan hasilnya jauh di atas ekspektasi. Sangat recommended.',
        rating: 5
    },
    {
        name: 'Gerald Starboy Pratama',
        position: 'Calon Bos Muda',
        photo:'KING.jpg',
        text: 'Website yang dibuat terlihat profesional dan membantu bisnis saya meningkat. Terima kasih atas kerjanya yang luar biasa!',
        rating: 4
    }, 
    {
        name: 'King Nandika Paryana',
        position: 'Bisnis UMKM',
        photo:'HERI.jpg',
        text: 'Setelah pakai jasa ini, engagement sosial media saya naik drastis. Bener-bener membantu usaha lokal seperti saya.',
        rating: 5
    },
    {
        name: 'Ayu Calya Sita Visvapavani',
        position: 'Anak Magang PT. Gramedia',
        photo:'yoyo.jpg',
        text: 'Timnya sangat komunikatif dan memahami apa yang saya butuhkan. Hasil akhirnya super rapih!',
        rating: 4
    },
    {
        name: 'Gusti Ngurah Nararya',
        position: 'Bisnis Kecil-Kecilan',
        photo:'Manon.jpg',
        text: 'Awalnya ragu, tapi setelah mencoba saya benar-benar puas. Proses benar benar sangat mudah, hasil maksimal!',
        rating: 4
    },
    {
        name: 'Satria Raja Kripto',
        position: 'Pengusaha Crypto',
        photo:'RARA.jpg',
        text: 'Desainnya keren, modern, dan fungsional. Saya yakin pelanggan akan semakin percaya dengan bisnis saya. ',
        rating: 5
    },
]

let idx = 1
function updateTestimonial() {

    if (!testimonial || !userImage || !username || !role || !starsEl) return;

    const { name, position, photo, text, rating } = testimonials[idx]

    testimonial.innerHTML = text 
    userImage.src = photo
    username.innerHTML = name 
    role.innerHTML = position

    starsEl.innerHTML = ''
    for (let i = 0; i < rating; i++) {
        starsEl.innerHTML += `<i class="fas fa-star"></i>`
    }

    idx++

    if (idx > testimonials.length - 1) {
        idx = 0
    }
}

if (testimonial) {
    setInterval(updateTestimonial, 5000)
    updateTestimonial()
}

const overlay = document.getElementById("overlay");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
const popupCloseBtn = document.getElementById("closeBtn"); 
const buttons = document.querySelectorAll("[data-popup]");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    
    if (!overlay || !popupTitle || !popupDesc) return;

    const title = btn.getAttribute("data-title");
    const desc = btn.getAttribute("data-desc");

    popupTitle.innerText = title;
    popupDesc.innerText = des;

    overlay.style.display = "flex";
  });
});

if (popupCloseBtn) {
    popupCloseBtn.addEventListener("click", () => {
      overlay.style.display = "none";
    });
}

if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.style.display = "none";
      }
    });
}