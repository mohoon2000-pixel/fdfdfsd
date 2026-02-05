document.addEventListener("DOMContentLoaded", () => {
  // ================= Swiper =================
  const swiper = new Swiper(".main_visual .swiper", {
    loop: true,
    speed: 700,
    grabCursor: true,
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: ".main_visual .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".main_visual .swiper-button-next",
      prevEl: ".main_visual .swiper-button-prev",
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
  });

  // ================= TOP 버튼 =================
  const btnTop = document.querySelector(".btn_top");
  if (btnTop) {
    const toggleTopBtn = () => {
      if (window.scrollY > 200) btnTop.classList.remove("hide");
      else btnTop.classList.add("hide");
    };
    toggleTopBtn();
    window.addEventListener("scroll", toggleTopBtn);

    btnTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ================= 모바일 메뉴 =================
  const gnb = document.querySelector(".gnb");
  const dim = document.querySelector(".nav_dim");
  const openBtn = document.querySelector(".btn_trigger.mo");
  const closeBtn = document.querySelector(".btn_close.mo");

  const openNav = () => {
    if (!gnb || !dim) return;
    gnb.classList.add("on");
    dim.classList.add("on");
    document.body.style.overflow = "hidden";

    // ✅ 메뉴 열리면 body에 클래스 추가
    document.body.classList.add("nav_open");
  };

  const closeNav = () => {
    if (!gnb || !dim) return;
    gnb.classList.remove("on");
    dim.classList.remove("on");
    document.body.style.overflow = "";

    // ✅ 메뉴 닫히면 body 클래스 제거
    document.body.classList.remove("nav_open");
  };

  if (openBtn) openBtn.addEventListener("click", (e) => { e.preventDefault(); openNav(); });
  if (closeBtn) closeBtn.addEventListener("click", (e) => { e.preventDefault(); closeNav(); });
  if (dim) dim.addEventListener("click", closeNav);
});