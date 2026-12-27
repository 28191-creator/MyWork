// ข้อมูลโปรเจกต์จริงทั้ง 3 งาน จับคู่รูปภาพให้ตรงตามที่ระบุ
const projects = [
    {
        tag: "WEB APP / DATABASE",
        title: "Triam-Jong",
        desc: "เว็บแอปพลิเคชันในรายวิชา การพัฒนาเว็บแอปพลิเคชัน (ว30262) ชั้น ม.4/11 พัฒนาด้วยภาษา PHP และเชื่อมต่อระบบฐานข้อมูล (Database)",
        tech: ["PHP", "Database", "ว30262 • ม.4/11"],
        link: "https://triam-jong.28191.workers.dev/home",
        buttonText: "เข้าชมเว็บไซต์ →",
        isComingSoon: false,
        images: ["web1.png"],
        gradient: "radial-gradient(circle at center, rgba(139, 92, 246, 0.35), transparent 70%)"
    },
    {
        tag: "EVENT / CONCERT UI",
        title: "triamdod11-test",
        desc: "เว็บไซต์คอนเสิร์ตของโรงเรียนเตรียมอุดมศึกษาน้อมเกล้า (เวอร์ชันทดลอง) สำหรับประชาสัมพันธ์ข้อมูลข่าวสารและระบบซื้อบัตรคอนเสิร์ต",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://triamdod11-test.28191.workers.dev/",
        buttonText: "เข้าชมเว็บไซต์ →",
        isComingSoon: false,
        images: ["web2.png"],
        gradient: "radial-gradient(circle at center, rgba(192, 38, 211, 0.35), transparent 70%)"
    },
    {
        tag: "COMING SOON",
        title: "เร็วๆ นี้<br>(Project 03)",
        desc: "โปรเจกต์ใหม่ที่กำลังพัฒนาอยู่ อดใจรอติดตามกันได้เลย... คำใบ้ : Y2K",
        tech: ["Y2K", "Coming Soon", "???"],
        link: "#",
        buttonText: "เร็วๆ นี้ • Y2K",
        isComingSoon: true,
        images: ["web3.png"],
        gradient: "radial-gradient(circle at center, rgba(236, 72, 153, 0.3), transparent 70%)"
    }
];

let currentIndex = 0;
let currentSlideIndex = 0;
let carouselTimer = null;

// อ้างอิง Element
const tagEl = document.getElementById("projectTag");
const titleEl = document.getElementById("projectTitle");
const descEl = document.getElementById("projectDesc");
const techEl = document.getElementById("projectTech");
const linkEl = document.getElementById("projectLink");
const previewEl = document.getElementById("projectPreview");
const dots = document.querySelectorAll(".dot");

function stopCarousel() {
    if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null;
    }
}

function renderCarousel(item) {
    stopCarousel();
    currentSlideIndex = 0;

    if (!item.images || item.images.length === 0) {
        previewEl.innerHTML = `
            <div class="preview-placeholder">
                <h3 id="previewText">${item.previewText || "PREVIEW"}</h3>
                <p>${item.previewSub || "Coming Soon"}</p>
            </div>
        `;
        return;
    }

    const slidesHTML = item.images
        .map((src, i) => `
            <img src="${src}" alt="${item.title} preview ${i + 1}" class="carousel-slide ${i === 0 ? "active" : ""}">
        `)
        .join("");

    const dotsHTML = item.images.length > 1
        ? `<div class="carousel-dots">
            ${item.images.map((_, i) => `<button class="c-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
           </div>`
        : "";

    previewEl.innerHTML = `
        <div class="carousel-wrapper">
            ${slidesHTML}
            ${dotsHTML}
        </div>
    `;

    const slides = previewEl.querySelectorAll(".carousel-slide");
    const cDots = previewEl.querySelectorAll(".c-dot");

    function goToSlide(slideIdx) {
        slides.forEach((s, i) => s.classList.toggle("active", i === slideIdx));
        cDots.forEach((d, i) => d.classList.toggle("active", i === slideIdx));
        currentSlideIndex = slideIdx;
    }

    cDots.forEach(dot => {
        dot.addEventListener("click", () => {
            goToSlide(Number(dot.dataset.slide));
            resetTimer();
        });
    });

    function startTimer() {
        if (slides.length > 1) {
            carouselTimer = setInterval(() => {
                const next = (currentSlideIndex + 1) % slides.length;
                goToSlide(next);
            }, 1500);
        }
    }

    function resetTimer() {
        stopCarousel();
        startTimer();
    }

    const wrapper = previewEl.querySelector(".carousel-wrapper");
    wrapper.addEventListener("mouseenter", stopCarousel);
    wrapper.addEventListener("mouseleave", startTimer);

    startTimer();
}

function updateShowcase(index) {
    const item = projects[index];

    tagEl.textContent = item.tag;
    titleEl.innerHTML = item.title;
    descEl.textContent = item.desc;
    previewEl.style.background = item.gradient;

    linkEl.textContent = item.buttonText;
    if (item.isComingSoon) {
        linkEl.href = "javascript:void(0)";
        linkEl.removeAttribute("target");
        linkEl.classList.add("btn-disabled");
    } else {
        linkEl.href = item.link;
        linkEl.setAttribute("target", "_blank");
        linkEl.classList.remove("btn-disabled");
    }

    techEl.innerHTML = item.tech.map(t => `<span>${t}</span>`).join("");

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });

    renderCarousel(item);
}

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        currentIndex = Number(dot.dataset.index);
        updateShowcase(currentIndex);
    });
});

document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % projects.length;
    updateShowcase(currentIndex);
});

document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
    updateShowcase(currentIndex);
});

updateShowcase(0);

// ป้องกันเบราว์เซอร์จำหน้าเก่าค้างไว้ (bfcache) เมื่อกดย้อนกลับหรือเปิดใหม่
window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
        window.location.reload();
    }
});

// ในฟังก์ชัน updateShowcase(index) ตรงบรรทัด else ให้เพิ่ม rel="noopener noreferrer"
// linkEl.setAttribute("rel", "noopener noreferrer");

// ป้องกันมือถือ/In-App Browser จำหน้าเก่าค้างไว้ (bfcache)
window.addEventListener("pageshow", function (event) {
    if (event.persisted || (performance.getEntriesByType("navigation")[0]?.type === "back_forward")) {
        window.location.reload();
    }
});