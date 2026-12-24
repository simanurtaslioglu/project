
/* ==========================================
   ATATÜRK'ÜN HAYATINDAN GAZETE KARTLARI
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const swiperContainer = document.querySelector(".myCardSwiper");
    const swiperWrapper = document.querySelector(".myCardSwiper .swiper-wrapper");

    if (!swiperContainer || !swiperWrapper) {
        console.error("Swiper alanı HTML içerisinde bulunamadı.");
        return;
    }

    if (typeof Swiper === "undefined") {
        console.error("Swiper yüklenemedi. CDN bağlantısını kontrol edin.");
        return;
    }

    /* Önceki kartları temizle */
    swiperWrapper.innerHTML = "";

    /* Kartları oluştur */
    ataturkTimelineData.forEach((item) => {

        // Swiper dış kartı
        const slide = document.createElement("article");
        slide.className = "swiper-slide";

        // Gazete tasarımının bulunduğu iç kart
        const card = document.createElement("div");
        card.className = "newspaper-card";

        // Kart başlığı
        const header = document.createElement("div");
        header.className = "card-header";

        const date = document.createElement("span");
        date.className = "date";
        date.textContent = `YIL: ${item.year}`;

        const source = document.createElement("span");
        source.className = "source";
        source.textContent = item.source;

        header.append(date, source);

        // Manşet
        const headline = document.createElement("h2");
        headline.className = "card-headline";
        headline.textContent = item.title;

        // Görsel
        const image = document.createElement("img");
        image.className = "card-image";
        image.src = item.image;
        image.alt = item.title;
        image.loading = "lazy";
        image.decoding = "async";

        // Görsel yüklenemezse hata mesajı
        image.addEventListener("error", function () {

            const message = document.createElement("div");
            message.className = "image-error";
            message.textContent = `Görsel bulunamadı: ${item.image}`;

            image.replaceWith(message);

            if (window.ataturkSwiper) {
                window.ataturkSwiper.update();
                window.ataturkSwiper.updateAutoHeight(300);
            }
        });

        // Haber metni
        const excerpt = document.createElement("p");
        excerpt.className = "card-excerpt";
        excerpt.textContent = item.excerpt;

        // İçeriği birleştir
        card.append(header, headline, image, excerpt);
        slide.appendChild(card);

        swiperWrapper.appendChild(slide);

    });

    /* ==========================================
       SWIPER BAŞLATMA
       ========================================== */

    window.ataturkSwiper = new Swiper(".myCardSwiper", {

        effect: "coverflow",

        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",

        spaceBetween: 18,

        // Aktif kartın yüksekliğini içeriğine göre ayarla
        autoHeight: true,

        // DOM değişikliklerini takip et
        observer: true,
        observeParents: true,
        observeSlideChildren: true,

        watchSlidesProgress: true,

        // Dikey sayfa kaydırmasını koru
        touchStartPreventDefault: false,
        touchMoveStopPropagation: false,

        threshold: 8,
        resistanceRatio: 0.85,

        coverflowEffect: {
            rotate: 35,
            stretch: 0,
            depth: 90,
            modifier: 1,
            slideShadows: false
        },

        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },

        loop: false,

        keyboard: {
            enabled: true,
            onlyInViewport: true
        },

        on: {

            init: function () {
                this.update();
                this.updateAutoHeight(0);
            },

            imagesReady: function () {
                this.update();
                this.updateAutoHeight(300);
            },

            slideChangeTransitionEnd: function () {
                this.update();
                this.updateAutoHeight(300);
            },

            resize: function () {
                this.update();
                this.updateAutoHeight(0);
            }
        }

    });

    /* ==========================================
       GÖRSEL YÜKLENİNCE YÜKSEKLİĞİ GÜNCELLE
       ========================================== */

    document.querySelectorAll(".card-image").forEach((img) => {

        const updateHeight = function () {

            if (window.ataturkSwiper) {
                window.ataturkSwiper.update();
                window.ataturkSwiper.updateAutoHeight(300);
            }

        };

        if (img.complete) {
            updateHeight();
        } else {
            img.addEventListener("load", updateHeight, { once: true });
        }

    });

    /* ==========================================
       EKRAN BOYUTU DEĞİŞİNCE GÜNCELLE
       ========================================== */

    let resizeTimeout;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(function () {

            if (window.ataturkSwiper) {
                window.ataturkSwiper.update();
                window.ataturkSwiper.updateAutoHeight(0);
            }

        }, 150);

    });

});
