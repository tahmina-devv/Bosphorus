const categoriesData = {
    tours: {
        items: [
            { title: "Great Wall & Beijing Heritage Tour", image: "https://images.goway.com/production/styles/visual_media_content_3xl/s3/media/Great%20Wall_AdobeStock_291463645.jpeg.webp?VersionId=XvnfCLxU0HYlLCNKjFUTWOeTz_k7rRUC&h=3ddda4e1&itok=Ut0-8Lb3" },
            { title: "Shanghai Bund & Pudong Skyline", image: "https://images.pexels.com/photos/32061869/pexels-photo-32061869/free-photo-of-shanghai-skyline-at-night-with-oriental-pearl-tower.jpeg?auto=compress&dpr=1&h=750&w=1260" },
            { title: "Chengdu Panda Discovery", image: "https://res.klook.com/images/fl_lossy.progressive%2Cq_65/c_fill%2Cw_1200%2Ch_630/w_80%2Cx_15%2Cy_15%2Cg_south_west%2Cl_Klook_water_br_trans_yhcmh3/activities/hawusodysgghlbcxgfui/%E6%88%90%E9%83%BD%E7%86%8A%E7%8C%AB%E7%B9%81%E8%82%B2%E5%9F%BA%E5%9C%B0%E7%BA%AF%E7%8E%A9%E5%8D%8A%E6%97%A5%E8%8B%B1%E6%96%87%E6%8B%BC%E5%9B%A2%E6%B8%B8%20.jpg" },
            { title: "Guilin Li River & Karst Mountains", image: "https://cdn.realisticasia.com/1863/4.jpg" }
        ],
        descriptions: [
            "Walk along the restored Great Wall and explore Beijing's historic landmarks",
            "Experience Shanghai's waterfront, landmark towers, and illuminated skyline",
            "Visit the Chengdu panda base and explore Sichuan's culture",
            "Cruise the Li River among Guilin's signature limestone peaks"
        ]
    },
    medical: {
        items: [
            { title: "Moxibustion at a Beijing TCM Clinic", image: "https://p4.ssl.cdn.btime.com/t019e2ae0f4da0bf8ed.jpg?size=1080x810" },
            { title: "Acupuncture Treatment in Shenzhen", image: "https://p2.itc.cn/q_70/images03/20221219/9333b1fd33fb4f3a9301ad8f14636af5.jpeg" },
            { title: "Traditional Herbal Preparation", image: "https://www.sz.gov.cn/img/4/4189/4189435/11491594.png" },
            { title: "Chinese Medicine Herb Pharmacy", image: "https://live.staticflickr.com/65535/34326619184_e74cde12f6_o.jpg" }
        ],
        descriptions: [
            "A real treatment-room scene from a traditional Chinese medicine clinic in Beijing",
            "Acupuncture care photographed at a district hospital in Shenzhen",
            "Chinese medicine practitioners sorting and preparing traditional herbal ingredients",
            "A practitioner selecting medicinal herbs in an organized Chinese pharmacy"
        ]
    },
    hotels: {
        items: [
            { title: "Shanghai Hongqiao State Guest House", image: "https://hongqiao-state-guest.shanghaicityhotels.com/data/Pics/OriginalPhoto/16272/1627240/1627240525/hong-qiao-state-guest-house-shanghai-pic-48.JPEG" },
            { title: "Huhua International Hotel Shanghai", image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/646402323.jpg?k=e4f4b13709436b3f96e612b4f7bd54c5789ac1f108155bf38366004b92fae157&o=" },
            { title: "The St. Regis Beijing", image: "https://www.travoh.com/wp-content/uploads/2021/11/003-The-St.-Regis-Beijing-Hotel-Beijing-China-Lobby-Foyer.jpg" },
            { title: "Merlinhod Hotel Shanghai", image: "https://pix10.agoda.net/hotelImages/72422443/0/927f497095fd30f05a1852349f91fdf8.jpg?ce=2&s=1024x768" }
        ],
        descriptions: [
            "Elegant reception spaces at a Shanghai landmark hotel",
            "A guest room at Huhua International Hotel in Shanghai",
            "A refined lobby at The St. Regis in Beijing",
            "Contemporary guest reception at a Shanghai city hotel"
        ]
    },
    apartments: {
        items: [
            { title: "Oakwood Residence Damei Beijing", image: "https://www.discoverasr.com/assets/tal/media/images/properties/china/beijing/oakwood-residence-damei-beijing/gallery/rooms/residence-damei-beijing-gallery-20.jpg.transform/ascott-lowres/image.jpg" },
            { title: "Citadines Changshou Road Shanghai", image: "https://www.discoverasr.com/assets/tal/media/images/properties/china/shanghai/citadines-changshou-road-shanghai/gallery/rooms/CN-Shanghai-CCRS-2BRMPre-LivingRm-2024-LR-2.jpg.transform/ascott-lowres/image.jpg" },
            { title: "Orientino Serviced Residence Beijing", image: "https://www.orientinobeijing.com/upload/images/2023/06/17/1348153418.jpg" },
            { title: "Fraser Residence Chengdu", image: "https://www.frasershospitality.cn/content/dam/frasers-hospitality/english/properties/china/fraser-residence-chengdu/images/hero-images/FRCD_2%20Bedroom%20Deluxe_Living%20Room%2001%20%28Day%29.jpg" }
        ],
        descriptions: [
            "A furnished residence with a dining and lounge area in Beijing",
            "A modern serviced-apartment living room in Shanghai",
            "A spacious serviced residence in Beijing's Guomao district",
            "A two-bedroom serviced residence with city views in Chengdu"
        ]
    },
    cottages: {
        items: [
            { title: "Li-An Lodge at Longji Rice Terraces", image: "https://cdn.adventure-life.com/10/79/56/Li-An_Lodge-5/663x400.webp" },
            { title: "Longji B&B in the Clouds", image: "https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/646393305.jpg?a=2237691&k=0762c34de89ce4356185c059fda11d2efe3e6833690bcf8d65371f98c026fa1f&o=" },
            { title: "Yuelai Courtyard Hotel, Longsheng", image: "https://aw-d.tripcdn.com/images/1mc3312000mp0sxtyF21A.jpg" },
            { title: "Seven Villas, Hangzhou", image: "https://www.relaischateaux.com/_next/image/?h=485&q=75&url=https%3A%2F%2Fstorage.googleapis.com%2Fwebimages-p1nishrd%2Fhotel%2F76315%2Fimages%2Froom%2Fls2b.jpg%3Fw%3D215%26h%3D163&w=640" }
        ],
        descriptions: [
            "A timber lodge overlooking the terraced hillsides of Guangxi",
            "A hillside guesthouse surrounded by the Longji rice terraces",
            "A quiet courtyard stay looking out over Longsheng's mountain landscape",
            "A traditional-style villa stay in Hangzhou"
        ]
    },
    flights: {
        items: [
            { title: "China Flight Connections & Airport Transfers", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Interior_of_Beijing_Daxing_International_Airport_1.jpg" }
        ],
        descriptions: [
            "Plan arrivals and connections through Beijing Daxing and China's major travel hubs"
        ]
    },
    cars: {
        items: [
            { title: "Chinese Electric SUV (EV)", image: "https://images.pexels.com/photos/40541440/pexels-photo-40541440.jpeg?auto=compress&cs=tinysrgb&w=1000" },
            { title: "Smart Electric Sedan", image: "https://images.pexels.com/photos/31598900/pexels-photo-31598900.jpeg?auto=compress&cs=tinysrgb&w=1000" },
            { title: "Family Crossover & City Car", image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1000" }
        ],
        descriptions: [
            "Modern Chinese SUV with cabin space for city and highway trips",
            "Smooth electric sedan for daily city commuting",
            "Practical vehicle option for families and airport transfers"
        ]
    }
};

function buildCard(itemObj, categoryKey, idx) {
    const descArray = categoriesData[categoryKey]?.descriptions;
    const descText = (descArray && descArray[idx]) ? descArray[idx] : "Practical service tailored to your trip";
    const imgSrc = itemObj.image;
    const displayTitle = itemObj.title;

    return `
        <div class="premium-card w-full h-full flex flex-col">
            <div class="relative h-56 overflow-hidden bg-gray-100">
                <img src="${imgSrc}" alt="${displayTitle}" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-full h-full object-cover transition duration-500 hover:scale-105" onerror="this.src='https://placehold.co/600x400/f8f9fa/674621?text=${encodeURIComponent(displayTitle)}'">
            </div>
            <div class="p-5 text-left flex-grow">
                <h4 class="text-xl font-bold mb-2" style="color: var(--text);">${displayTitle}</h4>
                <p class="text-sm mb-3" style="color: var(--text-secondary);">${descText}</p>
                <a href="#booking-section" class="inline-block font-semibold text-sm hover:underline" style="color: var(--primary);">Request Booking <i class="fas fa-chevron-right ml-1 text-xs"></i></a>
            </div>
        </div>
    `;
}

function renderCategory(containerId, data, categoryId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const desktopGrid = document.createElement('div');
    desktopGrid.className = 'desktop-grid-custom';

    const mobileSliderDiv = document.createElement('div');
    mobileSliderDiv.className = 'mobile-swiper-only';
    mobileSliderDiv.innerHTML =
        `<div class="swiper swiper-${categoryId}"><div class="swiper-wrapper"></div><div class="swiper-pagination swiper-pagination-${categoryId} mt-6"></div></div>`;
    const swiperWrapperInner = mobileSliderDiv.querySelector('.swiper-wrapper');

    data.items.forEach((item, idx) => {
        const cardHtml = buildCard(item, categoryId, idx);
        const cardWrapper = document.createElement('div');
        cardWrapper.innerHTML = cardHtml;
        desktopGrid.appendChild(cardWrapper.firstElementChild);

        const slideDiv = document.createElement('div');
        slideDiv.className = 'swiper-slide h-auto';
        slideDiv.innerHTML = cardHtml;
        swiperWrapperInner.appendChild(slideDiv);
    });

    container.innerHTML = '';
    container.appendChild(desktopGrid);
    container.appendChild(mobileSliderDiv);
}

let activeSwipers = {};

function initAllSwipers() {
    const categories = ['tours', 'medical', 'hotels', 'apartments', 'cottages', 'flights', 'cars'];
    categories.forEach(cat => {
        const el = document.querySelector(`.swiper-${cat}`);
        if (el && !activeSwipers[cat]) {
            const swiperInstance = new Swiper(el, {
                slidesPerView: 1,
                spaceBetween: 20,
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: `.swiper-pagination-${cat}`,
                    clickable: true,
                },
                breakpoints: {
                    480: { slidesPerView: 1.2 },
                    640: { slidesPerView: 2 },
                }
            });
            activeSwipers[cat] = swiperInstance;
        } else if (el && activeSwipers[cat]) {
            activeSwipers[cat].autoplay.start();
            activeSwipers[cat].update();
        }
    });
}

function destroySwipers() {
    Object.keys(activeSwipers).forEach(key => {
        if (activeSwipers[key]) {
            activeSwipers[key].destroy(true, true);
            delete activeSwipers[key];
        }
    });
}

function handleResponsiveSwipers() {
    if (window.innerWidth <= 767) {
        destroySwipers();
        initAllSwipers();
    } else {
        destroySwipers();
    }
}

function renderAllCategories() {
    renderCategory('tours-container', categoriesData.tours, 'tours');
    renderCategory('medical-container', categoriesData.medical, 'medical');
    renderCategory('hotels-container', categoriesData.hotels, 'hotels');
    renderCategory('apartments-container', categoriesData.apartments, 'apartments');
    renderCategory('cottages-container', categoriesData.cottages, 'cottages');
    renderCategory('flights-container', categoriesData.flights, 'flights');
    renderCategory('cars-container', categoriesData.cars, 'cars');
    handleResponsiveSwipers();
}

const countersStarted = { trips: false, clients: false, destinations: false, years: false };

function startCounterIfVisible() {
    const statsSection = document.getElementById('stats-section');
    if (!statsSection) return;
    const rect = statsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 100 && rect.bottom > 0;
    if (isVisible) {
        if (!countersStarted.trips) animateCounter('tripsCounter', 186, 1800);
        if (!countersStarted.clients) animateCounter('clientsCounter', 3540, 2000);
        if (!countersStarted.destinations) animateCounter('destinationsCounter', 42, 1500);
        if (!countersStarted.years) animateCounter('yearsCounter', 12, 1300);
        countersStarted.trips = countersStarted.clients = countersStarted.destinations = countersStarted.years = true;
    }
}

function animateCounter(elementId, targetValue, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;
    const increment = targetValue / (duration / 16);
    let current = 0;
    const update = () => {
        current += increment;
        if (current >= targetValue) {
            element.innerText = targetValue;
            return;
        }
        element.innerText = Math.floor(current);
        requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -30px 0px" };
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
            sectionObserver.unobserve(entry.target);
        }
    });
}, observerOptions);
document.querySelectorAll('.section-fade').forEach(section => sectionObserver.observe(section));

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounterIfVisible();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });
const statsSec = document.getElementById('stats-section');
if (statsSec) statsObserver.observe(statsSec);

window.addEventListener('load', () => {
    renderAllCategories();
    startCounterIfVisible();
    window.addEventListener('resize', () => {
        handleResponsiveSwipers();
    });
});

const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const tripDate = document.getElementById('tripDate').value;
    const message = document.getElementById('message').value.trim();
    if (!name || !phone || !tripDate) {
        alert('Please fill in all required fields.');
        return;
    }
    let fullMsg = `New Booking Request - Yunora\n\n`;
    fullMsg += `Name: ${name}\n`;
    fullMsg += `Phone: ${phone}\n`;
    fullMsg += `Date: ${tripDate}\n`;
    if (message) fullMsg += `Details: ${message}\n`;
    fullMsg += `\nWe will get back to you shortly.`;
    const waUrl = `https://wa.me/861000000000?text=${encodeURIComponent(fullMsg)}`;
    window.open(waUrl, '_blank');
    bookingForm.reset();
});

const menuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.getElementById('mobile-sidebar');
const overlay = document.getElementById('mobile-overlay');
const closeBtn = document.getElementById('mobile-close-btn');

function openMobileMenu() {
    sidebar.classList.add('active');
    overlay.classList.add('active');
}

function closeMobileMenu() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
}

menuBtn.addEventListener('click', openMobileMenu);
closeBtn.addEventListener('click', closeMobileMenu);
overlay.addEventListener('click', closeMobileMenu);

const navbarAnchorLinks = document.querySelectorAll('.glass-header a[href^="#"], #mobile-sidebar a[href^="#"]');
navbarAnchorLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        const target = targetId ? document.querySelector(targetId) : null;
        if (!target) return;

        event.preventDefault();
        closeMobileMenu();
        history.replaceState(null, '', targetId);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        target.classList.remove('nav-arrival');
        requestAnimationFrame(() => target.classList.add('nav-arrival'));
        window.setTimeout(() => target.classList.remove('nav-arrival'), 1100);
    });
});

window.addEventListener('scroll', () => {
    if (window.innerWidth <= 767 && activeSwipers) {
        Object.values(activeSwipers).forEach(sw => sw?.update());
    }
});

const navLinks = document.querySelectorAll('nav a, .mobile-sidebar a');
const sections = ['home', 'tours', 'medical', 'hotels', 'flights', 'cars', 'contact'];

function updateActiveNav() {
    let currentSection = 'home';
    for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
            currentSection = id;
        }
    }
    navLinks.forEach(link => {
        const href = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', href === currentSection);
    });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();