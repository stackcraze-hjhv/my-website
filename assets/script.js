// GSAP Animation Timeline
document.addEventListener("DOMContentLoaded", (event) => {
	gsap.to(".pdiv", { opacity: 1, duration: 0.1 }); // Reveal wrapper immediately

	const tl = gsap.timeline();

	// Animate top section elements
	tl.fromTo(".gs-reveal", 
	  { y: -30, opacity: 0 }, 
	  { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
	)
	// Animate bottom navigation links
	.fromTo(".gs-nav",
	  { y: 20, opacity: 0 },
	  { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" },
	  "-=0.3"
	);
});

document.addEventListener('DOMContentLoaded', function () {
    const heroSwiper = new Swiper('.ap-hero-swiper', {
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      grabCursor: true,
      effect: 'fade', // Optional: change to 'slide' if you prefer sliding over fading
      fadeEffect: {
        crossFade: true
      }
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const productCards = document.querySelectorAll(".ap-product-card");
    const loadMoreBtn = document.getElementById("apLoadMoreBtn");

    let currentItems = 10;
    const initialItems = 10;
    const itemsPerLoad = 11;

    function updateProducts() {
        productCards.forEach((card, index) => {
            card.classList.toggle("ap-hidden-card", index >= currentItems);
        });

        if (currentItems >= productCards.length) {
            loadMoreBtn.textContent = "Show Less";
        } else {
            loadMoreBtn.textContent = "Load More";
        }
    }

    updateProducts();

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", function(e) {
            e.preventDefault();

            if (currentItems >= productCards.length) {
                // Show Less
                currentItems = initialItems;
            } else {
                // Load More
                currentItems += itemsPerLoad;
                currentItems = Math.min(currentItems, productCards.length);
            }

            updateProducts();
        });
    }
});

// Popup Modal

document.addEventListener("DOMContentLoaded", () => {
    const quoteModal = document.getElementById('quoteModal');

    if (!quoteModal) return;

    const modalBox = quoteModal.querySelector('.quote-modal-box');
    const closeBtn = document.getElementById('closeQuoteModal');

    // GSAP Timeline setup
    const modalTimeline = gsap.timeline({ paused: true })
        .to(quoteModal, {
            autoAlpha: 1,
            duration: 0.3,
            ease: "power2.out"
        })
        .to(modalBox, {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.5)"
        }, "-=0.15");

    // Common class - Open Modal
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.open-quote-modal');

        if (trigger) {
            e.preventDefault();
            document.body.classList.add('modal-open');
            modalTimeline.play();
        }
    });

    // Close Modal
    const closeModal = () => {
        modalTimeline.reverse().then(() => {
            document.body.classList.remove('modal-open');
        });
    };

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    quoteModal.addEventListener('click', (e) => {
        if (e.target === quoteModal) {
            closeModal();
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const bottomNav = document.querySelector(".bottom-nav");

    if (!menuBtn || !bottomNav) return;

    const menuIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = bottomNav.classList.toggle("is-open");

        document.body.classList.toggle("menu-open", isOpen);

        menuIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
    });
});