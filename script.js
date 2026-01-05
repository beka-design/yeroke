/* ============================================
   Yeroke Cafe and Restaurant Website
   JavaScript Functionality
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all functionality
    initNavigation();
    initHeroSlider();
    initMenuCategory();
    initLanguageSystem();
    initCurrencySystem();
    initOrderForm();
    initSmoothScrolling();
    initStatusIndicator();

    // Add scroll animations
    initScrollAnimations();

    console.log('Yeroke Cafe and Restaurant website initialized');
});

/* ========== NAVIGATION ========== */
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');

            // Animate hamburger to X
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Update active nav link on scroll
    window.addEventListener('scroll', function () {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');

                // Reset hamburger icon
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
}

/* ========== HERO SLIDER ========== */
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;
    let slideInterval;

    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Show the selected slide
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    // Next slide function
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Previous slide function
    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Set up automatic sliding
    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // Stop automatic sliding
    function stopSlider() {
        clearInterval(slideInterval);
    }

    // Initialize slider
    if (slides.length > 0) {
        // Show first slide
        showSlide(0);

        // Start automatic sliding
        startSlider();

        // Add event listeners for manual controls
        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                prevSlide();
                stopSlider();
                startSlider(); // Restart timer
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                nextSlide();
                stopSlider();
                startSlider(); // Restart timer
            });
        }

        // Pause slider on hover
        const heroSlider = document.querySelector('.hero-slider');
        if (heroSlider) {
            heroSlider.addEventListener('mouseenter', stopSlider);
            heroSlider.addEventListener('mouseleave', startSlider);
        }
    }
}

/* ========== MENU CATEGORY TOGGLE ========== */
function initMenuCategory() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons and categories
            categoryBtns.forEach(b => b.classList.remove('active'));
            menuCategories.forEach(cat => cat.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Show corresponding category
            const category = this.getAttribute('data-category');
            const targetCategory = document.getElementById(`category-${category}`);

            if (targetCategory) {
                targetCategory.classList.add('active');
            }
        });
    });
}

/* ========== MULTI-LANGUAGE SYSTEM ========== */
function initLanguageSystem() {
    const languageSelect = document.getElementById('languageSelect');
    const translationData = {
        // English (default)
        en: {
            nav_home: "Home",
            nav_about: "About",
            nav_services: "Services",
            nav_menu: "Menu",
            nav_reviews: "Reviews",
            nav_contact: "Contact",
            hero_title: "Yeroke Cafe and Restaurant",
            hero_tagline: "Authentic Taste · Local Warmth · Shared Moments",
            status_indicator: "Open · Closes 11:30 PM",
            btn_view_menu: "View Menu",
            btn_visit_us: "Visit Us",
            about_title: "About Yeroke",
            about_subtitle: "Experience the heart of Ethiopian hospitality",
            about_desc1: "Yeroke Cafe and Restaurant brings you the authentic flavors of Ethiopia in the heart of Ziway. We specialize in traditional Ethiopian foods, freshly brewed coffee, and warm hospitality that makes every guest feel at home.",
            about_desc2: "Our restaurant celebrates Ethiopia's rich coffee culture, serving traditional coffee ceremonies alongside modern espresso drinks. Whether you're a tourist exploring Ziway or a local resident, we offer a clean, spacious environment perfect for enjoying a meal or relaxing with coffee.",
            feature_food: "Traditional Ethiopian Foods",
            feature_food_desc: "Authentic recipes passed down through generations",
            feature_coffee: "Coffee & Breakfast Culture",
            feature_coffee_desc: "Experience traditional Ethiopian coffee ceremonies",
            feature_tourist: "Tourist-Friendly Service",
            feature_tourist_desc: "Multi-language menus and helpful staff for travelers",
            rating_text: "Based on 26 reviews",
            location_title: "Location",
            location_text: "Ziway, Ethiopia<br>Near Lake Ziway<br>Easy to find, tourist-friendly area",
            hours_title: "Opening Hours",
            hours_text: "Open daily<br>Closes at 11:30 PM",
            services_title: "Our Services",
            services_subtitle: "Multiple ways to enjoy our food",
            service_dinein: "Dine-in",
            service_dinein_desc: "Enjoy our cozy atmosphere with full table service in a clean, spacious restaurant.",
            service_drivethru: "Drive-through",
            service_drivethru_desc: "Quick and convenient service for meals on the go without leaving your car.",
            service_delivery: "Delivery",
            service_delivery_desc: "Fresh meals delivered to your home, hotel, or workplace in the Ziway area.",
            menu_title: "Our Menu",
            menu_subtitle: "Traditional Ethiopian cuisine & more",
            currency_notice: "Prices shown in <span id='current-currency'>ETB</span>. Use selector to change currency.",
            cat_traditional: "Traditional Ethiopian",
            cat_fish: "Fish & Lake Foods",
            cat_breakfast: "Breakfast",
            cat_coffee: "Cafe & Coffee",
            cat_grills: "Tibs & Grills",
            cat_vegetarian: "Vegetarian",
            item_tibs: "Tibs (Beef)",
            item_tibs_desc: "Sautéed beef with onions, peppers, and Ethiopian spices",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Minced beef seasoned with mitmita and served with ayib",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Chickpea stew cooked with berbere and spices",
            item_doro: "Doro Wat",
            item_doro_desc: "Spicy chicken stew with boiled eggs, served with injera",
            item_fish_gulash: "Fish Gulash",
            item_fish_gulash_desc: "Fresh fish from Lake Ziway in rich tomato stew",
            item_fish_fillet: "Fish Fillet",
            item_fish_fillet_desc: "Grilled fish fillet with lemon and herbs",
            item_fish_tibs: "Fish Tibs",
            item_fish_tibs_desc: "Sautéed fish with onions, peppers, and spices",
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Spiced fried bread with berbere and honey",
            item_foul: "Foul",
            item_foul_desc: "Fava bean stew served with bread",
            item_scrambled: "Scrambled Eggs with Tomato",
            item_scrambled_desc: "Eggs scrambled with fresh tomatoes and onions",
            times_title: "Popular Times",
            times_subtitle: "When guests typically visit (Sunday example)",
            sunday: "Sunday",
            peak_lunch: "Lunch Peak",
            peak_dinner: "Dinner Peak",
            legend_quiet: "Quiet",
            legend_busy: "Busy",
            legend_peak: "Peak",
            reviews_title: "Customer Reviews",
            reviews_count: "Based on 26 reviews",
            review_title1: "Authentic Ethiopian experience",
            review_text1: "The food here is incredible! I had the Doro Wat and it was perfectly spiced. The coffee ceremony was a highlight of our visit to Ziway.",
            review_title2: "Great fish dishes",
            review_text2: "The fish from Lake Ziway is fresh and delicious. The Fish Gulash is a must-try. Service was friendly but a bit slow during peak hours.",
            review_title3: "Good coffee, comfortable place",
            review_text3: "I come here often for coffee meetings. The traditional coffee is excellent and the atmosphere is relaxed. Perfect for both business and casual visits.",
            contact_title: "Find Us",
            contact_subtitle: "Visit us in Ziway, Ethiopia",
            contact_address_title: "Address",
            contact_address: "Yeroke Cafe and Restaurant<br>Ziway, Ethiopia<br>Near Lake Ziway",
            contact_hours_title: "Opening Hours",
            contact_hours: "Open daily<br>Closes at 11:30 PM",
            contact_phone_title: "Phone",
            contact_phone_note: "(Placeholder - to be updated)",
            contact_services_title: "Services",
            contact_services: "Dine-in · Drive-through · Delivery",
            contact_menu_qr: "Menu QR Code",
            contact_scan_note: "Scan to view menu on phone",
            btn_get_directions: "Get Directions",
            you_are_here: "You are here",
            map_note: "The red pin marks our location. Click 'Get Directions' for navigation.",
            footer_subtitle: "Cafe & Restaurant · Ziway, Ethiopia",
            footer_tagline: "Authentic Taste · Local Warmth · Shared Moments",
            footer_hours: "Opening Hours",
            footer_hours_text: "Open daily<br>Closes at 11:30 PM",
            footer_services: "Services",
            footer_contact: "Contact",
            footer_location: "Ziway, Ethiopia",
            footer_follow: "Follow Us",
            footer_rights: "All rights reserved.",
            footer_credits: "Designed for exceptional Ethiopian dining experiences.",
            cat_traditional: "Traditional Ethiopian",
            cat_fish: "Fish & Lake Foods",
            cat_breakfast: "Breakfast",
            cat_coffee: "Cafe & Coffee",
            cat_grills: "Tibs & Grills",
            cat_vegetarian: "Vegetarian",

            // Traditional Ethiopian items
            item_tibs: "Tibs (Beef)",
            item_tibs_desc: "Sautéed beef with onions, peppers, and Ethiopian spices",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Minced beef seasoned with mitmita and served with ayib",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Chickpea stew cooked with berbere and spices",
            item_doro: "Doro Wat",
            item_doro_desc: "Spicy chicken stew with boiled eggs, served with injera",
            item_beyaynetu: "Beyaynetu (Combo Platter)",
            item_beyaynetu_desc: "Assortment of vegetarian stews served on injera",
            item_gored_gored: "Gored Gored",
            item_gored_gored_desc: "Cubed raw beef seasoned with mitmita and spices",

            // Fish & Lake Foods
            item_fish_gulash: "Fish Gulash",
            item_fish_gulash_desc: "Fresh fish from Lake Ziway in rich tomato stew",
            item_fish_fillet: "Fish Fillet",
            item_fish_fillet_desc: "Grilled fish fillet with lemon and herbs",
            item_fish_tibs: "Fish Tibs",
            item_fish_tibs_desc: "Sautéed fish with onions, peppers, and spices",
            item_fried_fish: "Fried Whole Fish",
            item_fried_fish_desc: "Crispy fried whole fish with side sauces",
            item_fish_soup: "Fish Soup (Asa Shorba)",
            item_fish_soup_desc: "Hearty fish soup with vegetables and spices",

            // Breakfast items
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Spiced fried bread with berbere and honey",
            item_foul: "Foul",
            item_foul_desc: "Fava bean stew served with bread",
            item_scrambled: "Scrambled Eggs with Tomato",
            item_scrambled_desc: "Eggs scrambled with fresh tomatoes and onions",
            item_genfo: "Genfo (Porridge)",
            item_genfo_desc: "Traditional barley flour porridge with butter",
            item_french_toast: "French Toast",
            item_french_toast_desc: "Bread dipped in egg batter, fried and served with honey",
            item_breakfast_platter: "Breakfast Platter",
            item_breakfast_platter_desc: "Eggs, sausage, beans, tomato, mushrooms, toast",
            item_pancakes: "Pancakes",
            item_pancakes_desc: "Fluffy pancakes with maple syrup and butter",

            // Cafe & Coffee items
            item_traditional_coffee: "Traditional Coffee (Buna)",
            item_traditional_coffee_desc: "Authentic Ethiopian coffee ceremony style",
            item_espresso: "Espresso",
            item_espresso_desc: "Strong concentrated coffee shot",
            item_macchiato: "Macchiato",
            item_macchiato_desc: "Espresso with a small amount of steamed milk",
            item_cappuccino: "Cappuccino",
            item_cappuccino_desc: "Espresso with steamed milk and foam",
            item_latte: "Latte",
            item_latte_desc: "Espresso with lots of steamed milk",
            item_mocha: "Mocha",
            item_mocha_desc: "Chocolate-flavored coffee drink",
            item_tea_selection: "Tea Selection",
            item_tea_selection_desc: "Black, green, herbal, and Ethiopian spiced tea",
            item_fresh_juices: "Fresh Juices",
            item_fresh_juices_desc: "Orange, mango, avocado, mixed fruit juices",
            item_soft_drinks: "Soft Drinks",
            item_soft_drinks_desc: "Coca-Cola, Sprite, Fanta, Mirinda, water",

            // Tibs & Grills items
            item_lamb_tibs: "Lamb Tibs",
            item_lamb_tibs_desc: "Sautéed lamb with onions, peppers, and spices",
            item_chicken_tibs: "Chicken Tibs",
            item_chicken_tibs_desc: "Sautéed chicken with vegetables and spices",
            item_mixed_grill: "Mixed Grill Platter",
            item_mixed_grill_desc: "Assortment of grilled meats for sharing",
            item_beef_steak: "Grilled Beef Steak",
            item_beef_steak_desc: "Tender beef steak with pepper sauce",
            item_lamb_chops: "Grilled Lamb Chops",
            item_lamb_chops_desc: "Tender lamb chops with mint sauce",
            item_beef_ribs: "Spicy Beef Ribs",
            item_beef_ribs_desc: "Slow-cooked beef ribs in spicy sauce",
            item_chicken_skewers: "Grilled Chicken Skewers",
            item_chicken_skewers_desc: "Marinated chicken on skewers with vegetables",

            // Vegetarian items
            item_misir_wat: "Misir Wat",
            item_misir_wat_desc: "Spicy red lentil stew cooked with berbere",
            item_kik_alicha: "Kik Alicha",
            item_kik_alicha_desc: "Mild yellow split pea stew with turmeric",
            item_gomen_wat: "Gomen Wat",
            item_gomen_wat_desc: "Collard greens cooked with spices and onions",
            item_atkilt_wat: "Atkilt Wat",
            item_atkilt_wat_desc: "Cabbage, carrot, and potato stew",
            item_fasolia: "Fasolia",
            item_fasolia_desc: "Green beans and carrots in tomato sauce",
            item_timatim_fitfit: "Timatim Fitfit",
            item_timatim_fitfit_desc: "Tomato salad with torn injera pieces",
            item_veg_curry: "Vegetable Curry",
            item_veg_curry_desc: "Mixed vegetables in coconut curry sauce",
            item_veg_burger: "Vegetarian Burger",
            item_veg_burger_desc: "Bean or vegetable patty with fries",

            // Detailed descriptions
            details_tibs_title: "Tibs - Ethiopian Sautéed Beef",
            details_tibs_desc: "A classic Ethiopian dish featuring tender beef cubes sautéed with onions, green peppers, rosemary, and traditional spices. Served sizzling hot on a clay plate (metad) with injera on the side. Perfectly balanced with just the right amount of heat from berbere spice.",

            details_kitfo_title: "Kitfo - Ethiopian Minced Beef",
            details_kitfo_desc: "A delicacy of finely minced lean beef, seasoned with mitmita (a spicy chili powder blend) and niter kibbeh (spiced clarified butter). Traditionally served raw (tere) or lightly cooked (leb leb), accompanied by ayib (Ethiopian cottage cheese) and gomen (collard greens).",

            details_shiro_title: "Tegabino Shiro - Chickpea Stew",
            details_shiro_desc: "A thick, flavorful stew made from finely ground chickpea flour, berbere spice, garlic, and onions. Slow-cooked to perfection and served in a traditional clay pot. Often enjoyed during fasting periods and loved by vegetarians and meat-eaters alike.",

            details_doro_title: "Doro Wat - Spicy Chicken Stew",
            details_doro_desc: "Considered Ethiopia's national dish, Doro Wat is a rich, spicy chicken stew slow-cooked with berbere spice, onions, garlic, and ginger. Hard-boiled eggs are added to absorb the flavorful sauce. Traditionally served with injera for special occasions and holidays.",

            details_beyaynetu_title: "Beyaynetu - Ethiopian Veggie Platter",
            details_beyaynetu_desc: "A colorful platter featuring an assortment of vegetarian stews and salads arranged on a large piece of injera. Typically includes lentils, chickpeas, split peas, potatoes, cabbage, and greens. Perfect for sharing and experiencing multiple flavors in one meal.",

            details_gored_gored_title: "Gored Gored - Ethiopian Raw Beef",
            details_gored_gored_desc: "A traditional dish of cubed lean beef served raw and seasoned with mitmita (chili powder), awaze (spicy paste), and niter kibbeh. The beef is extremely fresh and high-quality, cut into bite-sized pieces. Served with injera and sometimes cottage cheese.",

            // ... (add ALL other details_*_title and details_*_desc for each item)

            // Tags
            tag_spicy: "Spicy",
            tag_meat: "Meat",
            tag_traditional: "Traditional",
            tag_raw_option: "Raw Option",
            tag_special: "Specialty",
            tag_vegetarian: "Vegetarian",
            tag_signature: "Signature Dish",
            tag_festive: "Festive",
            tag_share: "Share Plate",
            tag_raw: "Raw",
            tag_local: "Local",
            tag_fresh: "Fresh",
            tag_lake: "Lake Food",
            tag_grilled: "Grilled",
            tag_healthy: "Healthy",
            tag_breakfast: "Breakfast",
            tag_sweet_spicy: "Sweet & Spicy",
            tag_protein: "High Protein",
            tag_eggs: "Eggs",
            tag_light: "Light",
            tag_porridge: "Porridge",
            tag_sweet: "Sweet",
            tag_kid_friendly: "Kid Friendly",
            tag_hearty: "Hearty",
            tag_international: "International",
            tag_crispy: "Crispy",
            tag_whole: "Whole Fish",
            tag_soup: "Soup",
            tag_comfort: "Comfort Food",
            tag_coffee: "Coffee",
            tag_experience: "Experience",
            tag_strong: "Strong",
            tag_classic: "Classic",
            tag_creamy: "Creamy",
            tag_popular: "Popular",
            tag_foamy: "Foamy",
            tag_mild: "Mild",
            tag_chocolate: "Chocolate",
            tag_tea: "Tea",
            tag_variety: "Variety",
            tag_relaxing: "Relaxing",
            tag_juice: "Juice",
            tag_drinks: "Drinks",
            tag_cold: "Cold",
            tag_lamb: "Lamb",
            tag_premium: "Premium",
            tag_chicken: "Chicken",
            tag_lighter: "Lighter Option",
            tag_steak: "Steak",
            tag_special_occasion: "Special Occasion",
            tag_ribs: "Ribs",
            tag_slow_cooked: "Slow Cooked",
            tag_skewers: "Skewers",
            tag_lentils: "Lentils",
            tag_turmeric: "Turmeric",
            tag_greens: "Greens",
            tag_veggies: "Vegetables",
            tag_salad: "Salad",
            tag_refreshing: "Refreshing",
            tag_curry: "Curry",
            tag_burger: "Burger"
        },
        // Afaan Oromo
        om: {
            nav_home: "Mana",
            nav_about: "Waa'ee",
            nav_services: "Tajaajila",
            nav_menu: "Menyuu",
            nav_reviews: "Yaada",
            nav_contact: "Quunnamtii",
            hero_title: "Yeroke Cafe fi Restaurant",
            hero_tagline: "Dhandhamti Dhugaa · Qabiyyee Mannaa · Walqooda Yeroo",
            status_indicator: "Bane · 11:30 WB Cufa",
            btn_view_menu: "Menyuu Agarsiisi",
            btn_visit_us: "Nu Dhaqqabsi",
            about_title: "Waa'ee Yeroke",
            about_subtitle: "Garaa qabiyyee Itiyoophiyaa dhandhamaa",
            about_desc1: "Yeroke Cafe fi Restaurant dhandhamti dhugaa Itiyoophiyaa gara Ziway keessatti siif fidu. Nyaata Itiyoophiyaa dhaabaa, buna dhiqamaa fi qabiyyee manaa kan zeeraa hundaa mana keessatti ta'u gochuudhaan qophaa'udha.",
            about_desc2: "Restaurant keenya aadaa buna Itiyoophiyaa bal'aa kabaju, buna dhaabaa fi dhugaatii espresso ammayyaa waliin gargaaru. Yoo turistii Ziway daawwatu yookiin jiraattaa bakkaa tahuu, iddoo qulqulluu, bal'aa nyaata dhandhamuuf yookiin buna wajjin boqochuuf gaarii siif kennina.",
            feature_food: "Nyaata Itiyoophiyaa Dhaabaa",
            feature_food_desc: "Reshipii dhugaa dhaloota irraa darban",
            feature_coffee: "Buna fi Aadaa Iftaanaa",
            feature_coffee_desc: "Buna Itiyoophiyaa dhaabaa dhandhamaa",
            feature_tourist: "Tajaajila Imala Turistootaaf",
            feature_tourist_desc: "Menyuu afaanota hedduu qabu fi hojjettoota turistootaaf gargaaruu",
            rating_text: "Yaada 26 irratti hundaa'uun",
            location_title: "Bakka",
            location_text: "Ziway, Itiyoophiyaa<br>Ziway Haraa irra<br>Barbaachisaa argachuu, iddoo imala turistootaaf",
            hours_title: "Yeroo Bane",
            hours_text: "Guyyaa hunda bana<br>11:30 WB cufa",
            services_title: "Tajaajila Keenya",
            services_subtitle: "Karaalee hedduun nyaata keenya dhandhamuuf",
            service_dinein: "Mana Keessa Nyaachuu",
            service_dinein_desc: "Haala keenya mi'aa, tajaajila mesa guutuu restaurant qulqulluu, bal'aa keessatti dhandhamaa.",
            service_drivethru: "Konkolaata Waliin Nyaachuu",
            service_drivethru_desc: "Tajaajila saffisaan fi mijaa'a nyaata deemuuf konkolaata kee ala ba'uu dhabuun.",
            service_delivery: "Gidduu Galuu",
            service_delivery_desc: "Nyaata uumamaa mana kee, hoteela yookiin iddoo hojii Ziway naannoo keessatti gidduu galuun.",
            menu_title: "Menyuu Keenya",
            menu_subtitle: "Nyaata Itiyoophiyaa Dhaabaafi Dabalataa",
            currency_notice: "Gatii <span id='current-currency'>ETB</span> keessatti agarsiifama. Gatii jijjiirraachuuf filannoo fayyadami.",
            cat_traditional: "Itiyoophiyaa Dhaabaa",
            cat_fish: "Qurxummii fi Nyaata Haraa",
            cat_breakfast: "Iftaanaa",
            cat_coffee: "Cafe fi Buna",
            cat_grills: "Tibs fi Grills",
            cat_vegetarian: "Nyaata Alaa Foonii",
            item_tibs: "Tibs (Foon Loonti)",
            item_tibs_desc: "Foon loonti daakuu, qulaaroofi maqaaqaa Itiyoophiyaa waliin daakuu",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Foon loonti joraa mitmita waliin miliquu fi ayib waliin kennamu",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Shiroo berbere fi maqaaqaa waliin obaafamu",
            item_doro: "Doro Wat",
            item_doro_desc: "Foon dhuuchaa isiifi, hanqaaquu fi injera waliin kennamu",
            item_fish_gulash: "Qurxummii Gulash",
            item_fish_gulash_desc: "Qurxummii uumamaa Ziway Haraa irraa tomatoo guddina qabu keessatti",
            item_fish_fillet: "Qurxummii Fillet",
            item_fish_fillet_desc: "Qurxummii filletii lamaaniifi herbs waliin danfamu",
            item_fish_tibs: "Qurxummii Tibs",
            item_fish_tibs_desc: "Qurxummii daakuu, qulaaroofi maqaaqaa waliin daakuu",
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Daabboo berbere fi damee waliin daakuu",
            item_foul: "Foul",
            item_foul_desc: "Ful mashalaa daabboo wajjin kennamu",
            item_scrambled: "Hanqaaquu Tomatoo Waliin",
            item_scrambled_desc: "Hanqaaquu tomatoofi shunkurtii uumamaa waliin joraa",
            times_title: "Yeroo Barbaachisaa",
            times_subtitle: "Yeroo keessatti zeerinni akka dhufan (Fakkeenya Dilmii)",
            sunday: "Dilbata",
            peak_lunch: "Dihaata Irbaata",
            peak_dinner: "Dihaata Warraaqsa",
            legend_quiet: "Gadi aanaa",
            legend_busy: "Ho'aa",
            legend_peak: "Dihaata",
            reviews_title: "Yaada Zeerataa",
            reviews_count: "Yaada 26 irratti hundaa'uun",
            review_title1: "Dhandhama Itiyoophiyaa dhugaa",
            review_text1: "Nyaanni asii ajaa'ibaa! Doro Wat dhandhe. Buna kabajaa yeroo keenya Ziway daawwannuu keessatti gulaalaa ture.",
            review_title2: "Nyaata qurxummii gaarii",
            review_text2: "Qurxummii Ziway Haraa irraa uumamaafi dhandhamtuudha. Qurxummii Gulash dhandhachuun barbaachisaa. Tajaajila jaalalaa ture garuu yeroo dihaataa keessatti saffisaan.",
            review_title3: "Buna gaarii, iddoo boqonnaa",
            review_text3: "Waliigaltee bunaaf yeroo baay'ee asitti dhufa. Buna dhaabaa gaariidha fi haala boqonnaa. Hojii fi daawwannuuf kan gaarii.",
            contact_title: "Nu Argadhu",
            contact_subtitle: "Ziway, Itiyoophiyaa keessatti nu daawwadhu",
            contact_address_title: "Teessoo",
            contact_address: "Yeroke Cafe fi Restaurant<br>Ziway, Itiyoophiyaa<br>Ziway Haraa irra",
            contact_hours_title: "Yeroo Bane",
            contact_hours: "Guyyaa hunda bana<br>11:30 WB cufa",
            contact_phone_title: "Bilbila",
            contact_phone_note: "(Iddoo dhokataa - jalqaba galmaan ga'uuf)",
            contact_services_title: "Tajaajila",
            contact_services: "Mana Keessa Nyaachuu · Konkolaata Waliin Nyaachuu · Gidduu Galuu",
            contact_menu_qr: "QR Code Menyuu",
            contact_scan_note: "Menyuu bilbila irratti ilaaluuf scan godhaa",
            btn_get_directions: "Karaa Argadhu",
            you_are_here: "Asii jirta",
            map_note: "Pin diimaa iddoo keenya agarsiisa. Karaa barbaaduu 'Karaa Argadhu' cuqaasi.",
            footer_subtitle: "Cafe fi Restaurant · Ziway, Itiyoophiyaa",
            footer_tagline: "Dhandhamti Dhugaa · Qabiyyee Mannaa · Walqooda Yeroo",
            footer_hours: "Yeroo Bane",
            footer_hours_text: "Guyyaa hunda bana<br>11:30 WB cufa",
            footer_services: "Tajaajila",
            footer_contact: "Quunnamtii",
            footer_location: "Ziway, Itiyoophiyaa",
            footer_follow: "Nu Hordofaa",
            footer_rights: "Mirgi hundi kan isaani.",
            footer_credits: "Dhandhama Itiyoophiyaa gaarii irratti qophaa'e.",
            cat_traditional: "Itiyoophiyaa Dhaabaa",
            cat_fish: "Qurxummii fi Nyaata Haraa",
            cat_breakfast: "Iftaanaa",
            cat_coffee: "Cafe fi Buna",
            cat_grills: "Tibs fi Grills",
            cat_vegetarian: "Alaa Foonii",

            // Traditional Ethiopian items
            item_tibs: "Tibs (Foon Loonti)",
            item_tibs_desc: "Foon loonti daakuu, qulaaroofi maqaaqaa Itiyoophiyaa waliin daakuu",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Foon loonti joraa mitmita waliin miliquu fi ayib waliin kennamu",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Shiroo berbere fi maqaaqaa waliin obaafamu",
            item_doro: "Doro Wat",
            item_doro_desc: "Foon dhuuchaa isiinsa fi hanqaaquu injera wajjin kennamu",
            item_beyaynetu: "Beyaynetu (Mudaa Waliigala)",
            item_beyaynetu_desc: "Walitti qabamee nyaata alaa foonii injera irratti kennama",
            item_gored_gored: "Gored Gored",
            item_gored_gored_desc: "Foon loonti kubii mitmita fi maqaaqaa waliin miliquu",

            // Fish & Lake Foods
            item_fish_gulash: "Qurxummii Gulash",
            item_fish_gulash_desc: "Qurxummii uumamaa Ziway Haraa irraa tomatoo guddina qabu keessatti",
            item_fish_fillet: "Qurxummii Fillet",
            item_fish_fillet_desc: "Qurxummii filletii lamaaniifi herbs waliin danfamu",
            item_fish_tibs: "Qurxummii Tibs",
            item_fish_tibs_desc: "Qurxummii daakuu, qulaaroofi maqaaqaa waliin daakuu",
            item_fried_fish: "Qurxummii Guutuu Daakuu",
            item_fried_fish_desc: "Qurxummii guutuu crispy daakuu daakuu daakuu waliin",
            item_fish_soup: "Qurxummii Shorba (Asa Shorba)",
            item_fish_soup_desc: "Qurxummii guddina qabu raawwii, carrots, qulaaroofi maqaaqaa waliin",

            // Breakfast items
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Daabboo berbere fi damee waliin daakuu",
            item_foul: "Foul",
            item_foul_desc: "Ful mashalaa daabboo wajjin kennamu",
            item_scrambled: "Hanqaaquu Tomatoo Waliin",
            item_scrambled_desc: "Hanqaaquu tomatoofi shunkurtii uumamaa waliin joraa",
            item_genfo: "Genfo (Porridge)",
            item_genfo_desc: "Aadaa barley faarrii dhadhaa wajjin",
            item_french_toast: "French Toast",
            item_french_toast_desc: "Daabboo hanqaaquu keessatti dhangala'ee, daakuu fi damee wajjin kennama",
            item_breakfast_platter: "Mudaa Iftaanaa",
            item_breakfast_platter_desc: "Hanqaaquu, sausage, beans, tomato, mushrooms, toast",
            item_pancakes: "Pancakes",
            item_pancakes_desc: "Pancakes fluffy maple syrup fi dhadhaa wajjin",

            // Cafe & Coffee items
            item_traditional_coffee: "Buna Aadaa (Buna)",
            item_traditional_coffee_desc: "Buna Itiyoophiyaa aadaa dhuga",
            item_espresso: "Espresso",
            item_espresso_desc: "Buna cimaa concentrated",
            item_macchiato: "Macchiato",
            item_macchiato_desc: "Espresso aannan ho'aa xiqqaa wajjin",
            item_cappuccino: "Cappuccino",
            item_cappuccino_desc: "Espresso aannan ho'aa fi foam wajjin",
            item_latte: "Latte",
            item_latte_desc: "Espresso aannan ho'aa baay'ee wajjin",
            item_mocha: "Mocha",
            item_mocha_desc: "Dhugaatii buna chocolate qabu",
            item_tea_selection: "Filannoo Shaayii",
            item_tea_selection_desc: "Shaayii diimaa, magariisa, herbal, fi Itiyoophiyaa isiinsa",
            item_fresh_juices: "Juice Uumamaa",
            item_fresh_juices_desc: "Juice burtukaana, mango, avocado, walitti makamee",
            item_soft_drinks: "Dhugaatii Laafaa",
            item_soft_drinks_desc: "Coca-Cola, Sprite, Fanta, Mirinda, bishaan",

            // Tibs & Grills items
            item_lamb_tibs: "Tibs Hoolaa",
            item_lamb_tibs_desc: "Hoolaa daakuu, qulaaroofi maqaaqaa waliin daakuu",
            item_chicken_tibs: "Tibs Dhuuchaa",
            item_chicken_tibs_desc: "Dhuuchaa daakuu, raawwii fi maqaaqaa waliin daakuu",
            item_mixed_grill: "Mudaa Grill Walitti Makamee",
            item_mixed_grill_desc: "Walitti qabamee foon danfamu waliin qooduuf",
            item_beef_steak: "Steak Foon Loonti Danfamu",
            item_beef_steak_desc: "Steak foon loonti mi'aawaa daakuu qulaaro wajjin",
            item_lamb_chops: "Chops Hoolaa Danfamu",
            item_lamb_chops_desc: "Chops hoolaa mi'aawaa daakuu mintii wajjin",
            item_beef_ribs: "Ribs Foon Loonti Isiinsa",
            item_beef_ribs_desc: "Ribs foon loonti yeroo dheeraaf obaafame isiinsa keessatti",
            item_chicken_skewers: "Skewers Dhuuchaa Danfamu",
            item_chicken_skewers_desc: "Dhuuchaa marinated skewers irratti raawwii wajjin",

            // Vegetarian items
            item_misir_wat: "Misir Wat",
            item_misir_wat_desc: "Misir diimaa isiinsa berbere waliin obaafame",
            item_kik_alicha: "Kik Alicha",
            item_kik_alicha_desc: "Kik magariisa laafaa turmeric wajjin obaafame",
            item_gomen_wat: "Gomen Wat",
            item_gomen_wat_desc: "Gomen collard maqaaqaa fi qulaaro waliin obaafame",
            item_atkilt_wat: "Atkilt Wat",
            item_atkilt_wat_desc: "Atkilt, carrot, fi potato obaafame",
            item_fasolia: "Fasolia",
            item_fasolia_desc: "Fasolia magariisa fi carrots sauce tomatoo keessatti",
            item_timatim_fitfit: "Timatim Fitfit",
            item_timatim_fitfit_desc: "Salad tomatoo goggogaa injera wajjin",
            item_veg_curry: "Curry Alaa Foonii",
            item_veg_curry_desc: "Raawwii walitti makamee sauce curry coconut keessatti",
            item_veg_burger: "Burger Alaa Foonii",
            item_veg_burger_desc: "Patty beans yookiin raawwii fries wajjin",

            // Tags (translate similar to English)
            tag_spicy: "Isiinsa",
            tag_meat: "Foon",
            tag_traditional: "Aadaa",
            tag_raw_option: "Filannoo Dhiigaa",
            tag_special: "Qophaa'aa",
            tag_vegetarian: "Alaa Foonii",
            tag_signature: "Nyaata Mallattoo",
            tag_festive: "Gammachuu",
            tag_share: "Mudaa Qooduuf",
            tag_raw: "Dhiigaa",
            tag_local: "Bakkaa",
            tag_fresh: "Uumamaa",
            tag_lake: "Nyaata Haraa",
            tag_grilled: "Danfamu",
            tag_healthy: "Fayyaa",
            tag_breakfast: "Iftaanaa",
            tag_sweet_spicy: "Dammee & Isiinsa",
            tag_protein: "Protein Guddina",
            tag_eggs: "Hanqaaquu",
            tag_light: "Laafaa",
            tag_porridge: "Porridge",
            tag_sweet: "Dammee",
            tag_kid_friendly: "Ijoollee Jaallatama",
            tag_hearty: "Guddina Qabu",
            tag_international: "Addunyaa",
            tag_crispy: "Crispy",
            tag_whole: "Qurxummii Guutuu",
            tag_soup: "Shorba",
            tag_comfort: "Nyaata Nageenyaa",
            tag_coffee: "Buna",
            tag_experience: "Experience",
            tag_strong: "Cimaa",
            tag_classic: "Classic",
            tag_creamy: "Creamy",
            tag_popular: "Barbaachisaa",
            tag_foamy: "Foamy",
            tag_mild: "Laafaa",
            tag_chocolate: "Chocolate",
            tag_tea: "Shaayii",
            tag_variety: "Filannoo",
            tag_relaxing: "Boqonnaa",
            tag_juice: "Juice",
            tag_drinks: "Dhugaatii",
            tag_cold: "Qorraa",
            tag_lamb: "Hoolaa",
            tag_premium: "Premium",
            tag_chicken: "Dhuuchaa",
            tag_lighter: "Filannoo Laafaa",
            tag_steak: "Steak",
            tag_special_occasion: "Yeroo Gaarii",
            tag_ribs: "Ribs",
            tag_slow_cooked: "Yeroo Dheeraaf Obaafame",
            tag_skewers: "Skewers",
            tag_lentils: "Misir",
            tag_turmeric: "Turmeric",
            tag_greens: "Magariisa",
            tag_veggies: "Raawwii",
            tag_salad: "Salad",
            tag_refreshing: "Refresh",
            tag_curry: "Curry",
            tag_burger: "Burger"
        },
        // Amharic (አማርኛ)
        am: {
            nav_home: "መነሻ",
            nav_about: "ስለ እኛ",
            nav_services: "አገልግሎቶች",
            nav_menu: "ምግብ ዝርዝር",
            nav_reviews: "ግምገማዎች",
            nav_contact: "አግኙን",
            hero_title: "የሮኬ ካፌ እና ሬስቶራንት",
            hero_tagline: "እውነተኛ ጣዕም · የአካባቢ ሞቅላላ · የተጋሩ ቅጽበቶች",
            status_indicator: "ክፍት · 11:30 ማታ ይዝጋል",
            btn_view_menu: "ምግብ ዝርዝር ይመልከቱ",
            btn_visit_us: "እንጎብኙን",
            about_title: "ስለ የሮኬ",
            about_subtitle: "የኢትዮጵያ እንግዶችን አማካኝነት ይንሰራፉ",
            about_desc1: "የሮኬ ካፌ እና ሬስቶራንት በዚዋይ ልብ ውስጥ የኢትዮጵያን እውነተኛ ጣዕም ያስገኛል። ባህላዊ የኢትዮጵያ ምግቦች፣ በቅርብ ጊዜ የተጠበሰ ቡና እና እያንዳንዱን እንግዳ ቤት እንደሚሰማው ሞቅ ያለ እንግዶችን አማካኝነት እንሰጣለን።",
            about_desc2: "ሬስቶራንታችን የኢትዮጵያን ባለሀብት የቡና ባህል ያከብራል፣ ባህላዊ የቡና ሥነ ሥርዐት ከዘመናዊ ኤስፕሬሶ መጠጦች ጋር በመስጠት። ወደ ዚዋይ እየጎበኙ ያሉ ቱሪስቶች ወይም አካባቢው ነዋሪዎች ይሁኑ፣ ምግብ ለመመገብ ወይም ከቡና ጋር ለማረፍ ፍጹም የሆነ ንጹህ፣ ሰፋ ያለ አካባቢ እናቀርባለን።",
            feature_food: "ባህላዊ የኢትዮጵያ ምግቦች",
            feature_food_desc: "ከትውልድ ወደ ትውልድ የተላለፉ እውነተኛ የምግብ አዘገጃጀቶች",
            feature_coffee: "ቡና እና የጥዋት ምግብ ባህል",
            feature_coffee_desc: "ባህላዊ የኢትዮጵያ ቡና ሥነ ሥርዐት ይለማመዱ",
            feature_tourist: "ለቱሪስቶች የሚመች አገልግሎት",
            feature_tourist_desc: "በብዙ ቋንቋዎች የተዘጋጁ የምግብ ዝርዝሮች እና ለተጓዦች ረዳት የሆኑ ሰራተኞች",
            rating_text: "በ26 ግምገማዎች ላይ የተመሰረተ",
            location_title: "አድራሻ",
            location_text: "ዚዋይ፣ ኢትዮጵያ<br>ከዚዋይ ሐይቅ አጠገብ<br>ለመፈለግ ቀላል፣ ለቱሪስቶች የሚመች አካባቢ",
            hours_title: "የስራ ሰዓት",
            hours_text: "ዕለት ሁሉ ክፍት<br>ማታ 11:30 ይዘጋል",
            services_title: "አገልግሎቶቻችን",
            services_subtitle: "ምግባችንን ለመጠቀም በርካታ መንገዶች",
            service_dinein: "በቦታው መመገብ",
            service_dinein_desc: "በንጹህ፣ ሰፋ ያለ ሬስቶራንት ውስጥ ሙሉ የጠረጴዛ አገልግሎት በሚያገኙበት ሞቅ ያለ ቦታችን ይደሰቱ።",
            service_drivethru: "ከመኪና መመገብ",
            service_drivethru_desc: "መኪናዎን ሳይተዉ ለጉዞ ምግብ ፈጣን እና ምቹ አገልግሎት።",
            service_delivery: "የድህረ ገቢ አገልግሎት",
            service_delivery_desc: "አዲስ የተጠበሰ ምግብ ወደ ቤትዎ፣ ሆቴልዎ ወይም የስራ ቦታዎ በዚዋይ አካባቢ የሚያስገባ።",
            menu_title: "የምግብ ዝርዝራችን",
            menu_subtitle: "ባህላዊ የኢትዮጵያ ምግብ እና ሌሎች",
            currency_notice: "ዋጋዎች በ <span id='current-currency'>ብር</span> ይታያሉ። ምንዛሬ ለመቀየር አማራጩን ይጠቀሙ።",
            cat_traditional: "ባህላዊ ኢትዮጵያዊ",
            cat_fish: "ዓሣ እና የሐይቅ ምግቦች",
            cat_breakfast: "ጥዋት ምግብ",
            cat_coffee: "ካፌ እና ቡና",
            cat_grills: "ጥብስ እና ግሪል",
            cat_vegetarian: "አትክልት ምግብ",
            item_tibs: "ጥብስ (የበሬ ሥጋ)",
            item_tibs_desc: "ከሽንኩርት፣ ቃሪያ እና የኢትዮጵያ ቅመሞች ጋር የተለወሰ የበሬ ሥጋ",
            item_kitfo: "ክትፎ",
            item_kitfo_desc: "ከሚትሚታ እና አይብ ጋር የተቀላቀለ የተፈጨ የበሬ ሥጋ",
            item_shiro: "ጠጋቢኖ ሽሮ",
            item_shiro_desc: "ከበርበሬ እና ቅመሞች ጋር የተጠበሰ የሽሮ ምግብ",
            item_doro: "ዶሮ ወጥ",
            item_doro_desc: "ከበሰለ እንቁላል ጋር የተሰራ ሙጫ የዶሮ ምግብ፣ ከእንጀራ ጋር ይቀርባል",
            item_fish_gulash: "ዓሣ ጉላሽ",
            item_fish_gulash_desc: "ከዚዋይ ሐይቅ አዲስ ዓሣ በሙጫ የቲማቲም ምግብ ውስጥ",
            item_fish_fillet: "ዓሣ ፊሌ",
            item_fish_fillet_desc: "ከሎሚ እና ሐረጎች ጋር የተጠበሰ ዓሣ ፊሌ",
            item_fish_tibs: "ዓሣ ጥብስ",
            item_fish_tibs_desc: "ከሽንኩርት፣ ቃሪያ እና ቅመሞች ጋር የተለወሰ ዓሣ",
            item_chechebsa: "ጨጨብሳ / ቻቻብሳ",
            item_chechebsa_desc: "ከበርበሬ እና ማር ጋር የተለወሰ ዳቦ",
            item_foul: "ፉል",
            item_foul_desc: "ከዳቦ ጋር የሚቀርብ የባቄላ ምግብ",
            item_scrambled: "ከቲማቲም ጋር የተለወሰ እንቁላል",
            item_scrambled_desc: "ከአዲስ ቲማቲም እና ሽንኩርት ጋር የተለወሰ እንቁላል",
            times_title: "የተወደዱ ጊዜያት",
            times_subtitle: "እንግዶች በተለምዶ የሚጎብኙበት ጊዜ (የእሁድ ምሳሌ)",
            sunday: "እሁድ",
            peak_lunch: "የምሳ ጫፍ",
            peak_dinner: "የምሽት ምግብ ጫፍ",
            legend_quiet: "ርህራሄ",
            legend_busy: "በዝብዝ",
            legend_peak: "ጫፍ",
            reviews_title: "የደንበኞች ግምገማዎች",
            reviews_count: "በ26 ግምገማዎች ላይ የተመሰረተ",
            review_title1: "እውነተኛ የኢትዮጵያ ተሞክሮ",
            review_text1: "እዚህ ምግብ አስደናቂ ነው! ዶሮ ወጥ በትክክል ተቀመጥኩ። የቡና ሥነ ሥርዐቱ ወደ ዚዋይ ጉብኝታችን ውስጥ ከፍተኛ ጊዜ ነበር።",
            review_title2: "ጥሩ የዓሣ ምግቦች",
            review_text2: "ከዚዋይ ሐይቅ ዓሣ አዲስ እና ጣፋጭ ነው። ዓሣ ጉላሽ መቅለብ አለበት። አገልግሎቱ ደግ ነበር ነገር ግን በጫፍ ሰዓታት ትንሽ ቀርፋፋ ነበር።",
            review_title3: "ጥሩ ቡና፣ አስተማማኝ ቦታ",
            review_text3: "ለቡና ስብሰባ ብዙ ጊዜ እዚህ እመጣለሁ። ባህላዊው ቡና እጅግ ጥሩ ነው እና አቀባበልም ነፃነት ያለው ነው። ለንግድ እና ለመደሰት ፍጹም ተስማሚ ነው።",
            contact_title: "አግኙን",
            contact_subtitle: "በዚዋይ፣ ኢትዮጵያ ውስጥ እንጎብኙን",
            contact_address_title: "አድራሻ",
            contact_address: "የሮኬ ካፌ እና ሬስቶራንት<br>ዚዋይ፣ ኢትዮጵያ<br>ከዚዋይ ሐይቅ አጠገብ",
            contact_hours_title: "የስራ ሰዓት",
            contact_hours: "ዕለት ሁሉ ክፍት<br>ማታ 11:30 ይዘጋል",
            contact_phone_title: "ስልክ",
            contact_phone_note: "(የቦታ ማስቀመጫ - ለማዘመን የሚጠበቅ)",
            contact_services_title: "አገልግሎቶች",
            contact_services: "በቦታው መመገብ · ከመኪና መመገብ · የድህረ ገቢ አገልግሎት",
            contact_menu_qr: "የምግብ ዝርዝር QR ኮድ",
            contact_scan_note: "በስልክዎ የምግብ ዝርዝሩን ለመመልከት ይቃኙ",
            btn_get_directions: "አቅጣጫ ያግኙ",
            you_are_here: "እዚህ ነዎት",
            map_note: "ቀይው ሹል ነጥብ አድራሻችንን ያሳያል። ለአቅጣጫ 'አቅጣጫ ያግኙ' የሚለውን ይጫኑ።",
            footer_subtitle: "ካፌ እና ሬስቶራንት · ዚዋይ፣ ኢትዮጵያ",
            footer_tagline: "እውነተኛ ጣዕም · የአካባቢ ሞቅላላ · የተጋሩ ቅጽበቶች",
            footer_hours: "የስራ ሰዓት",
            footer_hours_text: "ዕለት ሁሉ ክፍት<br>ማታ 11:30 ይዘጋል",
            footer_services: "አገልግሎቶች",
            footer_contact: "አግኙን",
            footer_location: "ዚዋይ፣ ኢትዮጵያ",
            footer_follow: "ይከተሉን",
            footer_rights: "ሁሉም መብቶች የተጠበቁ ናቸው።",
            footer_credits: "ለልዩ የኢትዮጵያ የምግብ ተሞክሮዎች የተዘጋጀ።",
            cat_traditional: "ባህላዊ ኢትዮጵያዊ",
            cat_fish: "ዓሣ እና የሐይቅ ምግቦች",
            cat_breakfast: "ጥዋት ምግብ",
            cat_coffee: "ካፌ እና ቡና",
            cat_grills: "ጥብስ እና ግሪል",
            cat_vegetarian: "አትክልት ምግብ",

            // Traditional Ethiopian items
            item_tibs: "ጥብስ (የበሬ ሥጋ)",
            item_tibs_desc: "ከሽንኩርት፣ ቃሪያ እና የኢትዮጵያ ቅመሞች ጋር የተለወሰ የበሬ ሥጋ",
            item_kitfo: "ክትፎ",
            item_kitfo_desc: "ከሚትሚታ እና አይብ ጋር የተቀላቀለ የተፈጨ የበሬ ሥጋ",
            item_shiro: "ጠጋቢኖ ሽሮ",
            item_shiro_desc: "ከበርበሬ እና ቅመሞች ጋር የተጠበሰ የሽሮ ምግብ",
            item_doro: "ዶሮ ወጥ",
            item_doro_desc: "ከበሰለ እንቁላል ጋር የተሰራ ሙጫ የዶሮ ምግብ፣ ከእንጀራ ጋር ይቀርባል",
            item_beyaynetu: "በያይነቱ (የተለያዩ ምግቦች)",
            item_beyaynetu_desc: "በእንጀራ ላይ የተዘጋጁ የተለያዩ አትክልት ምግቦች",
            item_gored_gored: "ጎረድ ጎረድ",
            item_gored_gored_desc: "ከሚትሚታ እና ቅመሞች ጋር የተቀላቀለ የተቆራረጠ የበሬ ሥጋ",

            // Fish & Lake Foods
            item_fish_gulash: "ዓሣ ጉላሽ",
            item_fish_gulash_desc: "ከዚዋይ ሐይቅ አዲስ ዓሣ በሙጫ የቲማቲም ምግብ ውስጥ",
            item_fish_fillet: "ዓሣ ፊሌ",
            item_fish_fillet_desc: "ከሎሚ እና ሐረጎች ጋር የተጠበሰ ዓሣ ፊሌ",
            item_fish_tibs: "ዓሣ ጥብስ",
            item_fish_tibs_desc: "ከሽንኩርት፣ ቃሪያ እና ቅመሞች ጋር የተለወሰ ዓሣ",
            item_fried_fish: "የተትረየረ ሙሉ ዓሣ",
            item_fried_fish_desc: "ክሪስፒ የተትረየረ ሙሉ ዓሣ ከጎን ሶስ ጋር",
            item_fish_soup: "ዓሣ ሾርባ (አሳ ሾርባ)",
            item_fish_soup_desc: "ማራኪ ዓሣ ሾርባ ከአትክልቶች እና ቅመሞች ጋር",

            // Breakfast items
            item_chechebsa: "ጨጨብሳ / ቻቻብሳ",
            item_chechebsa_desc: "ከበርበሬ እና ማር ጋር የተለወሰ ዳቦ",
            item_foul: "ፉል",
            item_foul_desc: "ከዳቦ ጋር የሚቀርብ የባቄላ ምግብ",
            item_scrambled: "ከቲማቲም ጋር የተለወሰ እንቁላል",
            item_scrambled_desc: "ከአዲስ ቲማቲም እና ሽንኩርት ጋር የተለወሰ እንቁላል",
            item_genfo: "ገንፎ (ገብስ)",
            item_genfo_desc: "ባህላዊ የገብስ እህል ከቅቤ ጋር",
            item_french_toast: "ፈረንጅ ቶስት",
            item_french_toast_desc: "በእንቁላል ውስጥ የተጠጋ ዳቦ፣ የተትረየረ እና ከማር ጋር የሚቀርብ",
            item_breakfast_platter: "የጥዋት ምግብ ሳህን",
            item_breakfast_platter_desc: "እንቁላል፣ ሳሙና፣ ባቄላ፣ ቲማቲም፣ አፕሊሽ፣ ቶስት",
            item_pancakes: "ፓንኬክስ",
            item_pancakes_desc: "ከመፕል ሲሮፕ እና ቅቤ ጋር ሸፋን ያለ ፓንኬክስ",

            // Cafe & Coffee items
            item_traditional_coffee: "ባህላዊ ቡና (ቡና)",
            item_traditional_coffee_desc: "እውነተኛ የኢትዮጵያ ቡና ሥነ ሥርዐት ዘይቤ",
            item_espresso: "ኤስፕሬሶ",
            item_espresso_desc: "ጠንካራ የተጠናከረ ቡና ሾት",
            item_macchiato: "ማኪያቶ",
            item_macchiato_desc: "ከትንሽ የተጋጠመ ወተት ጋር ኤስፕሬሶ",
            item_cappuccino: "ካፑቺኖ",
            item_cappuccino_desc: "ከተጋጠመ ወተት እና አፍሣ ጋር ኤስፕሬሶ",
            item_latte: "ላቴ",
            item_latte_desc: "ከብዙ የተጋጠመ ወተት ጋር ኤስፕሬሶ",
            item_mocha: "ሞካ",
            item_mocha_desc: "ቺኮሌት የተጣመረ የቡና መጠጥ",
            item_tea_selection: "የሻይ ምርጫ",
            item_tea_selection_desc: "ጥቁር ሻይ፣ አረንጓዴ ሻይ፣ ሐረግ፣ እና የኢትዮጵያ ሙጫ ሻይ",
            item_fresh_juices: "አዲስ ጡስ",
            item_fresh_juices_desc: "ብርቱካን፣ ማንጎ፣ አቮካዶ፣ የተቀላቀሉ ፍራፍሬ ጡሶች",
            item_soft_drinks: "ሶፍት ድሪንኮች",
            item_soft_drinks_desc: "ኮካ-ኮላ፣ ስፕራይት፣ ፋንታ፣ ሚሪንዳ፣ ውሃ",

            // Tibs & Grills items
            item_lamb_tibs: "የበግ ሥጋ ጥብስ",
            item_lamb_tibs_desc: "ከሽንኩርት፣ ቃሪያ እና ቅመሞች ጋር የተለወሰ የበግ ሥጋ",
            item_chicken_tibs: "የዶሮ ሥጋ ጥብስ",
            item_chicken_tibs_desc: "ከአትክልቶች እና ቅመሞች ጋር የተለወሰ የዶሮ ሥጋ",
            item_mixed_grill: "የተቀላቀለ ግሪል ሳህን",
            item_mixed_grill_desc: "ለማጋራት የተለያዩ የተጠበሱ ሥጋዎች ስብስብ",
            item_beef_steak: "የተጠበሰ የበሬ ሥጋ ስቴክ",
            item_beef_steak_desc: "ከቃሪያ ሶስ ጋር ለስላሳ የበሬ ሥጋ ስቴክ",
            item_lamb_chops: "የተጠበሱ የበግ ሥጋ ቾፖች",
            item_lamb_chops_desc: "ከሚንት ሶስ ጋር ለስላሳ የበግ ሥጋ ቾፖች",
            item_beef_ribs: "ሙጫ የበሬ ሥጋ ሬብስ",
            item_beef_ribs_desc: "በሙጫ ሶስ ውስጥ ለረጅም ጊዜ የተበሰለ የበሬ ሥጋ ሬብስ",
            item_chicken_skewers: "የተጠበሱ የዶሮ ሥጋ ስኩዌርስ",
            item_chicken_skewers_desc: "ከአትክልቶች ጋር በስኩዌርስ ላይ የተጠበሰ ዶሮ",

            // Vegetarian items
            item_misir_wat: "ምስር ወጥ",
            item_misir_wat_desc: "ከበርበሬ ጋር የተጠበሰ ሙጫ ቀይ ምስር",
            item_kik_alicha: "ክክ አልጫ",
            item_kik_alicha_desc: "ከኩርኩም ጋር የተጠበሰ ለስላሳ ዛጎል ምስር",
            item_gomen_wat: "ጎመን ወጥ",
            item_gomen_wat_desc: "ከቅመሞች እና ሽንኩርት ጋር የተጠበሰ ኮላርድ አረንጓዴ",
            item_atkilt_wat: "አትክልት ወጥ",
            item_atkilt_wat_desc: "ጎመን፣ ካሮት፣ እና ድንች ምግብ",
            item_fasolia: "ፋሶሊያ",
            item_fasolia_desc: "አረንጓዴ ባቄላ እና ካሮት በቲማቲም ሶስ ውስጥ",
            item_timatim_fitfit: "ቲማቲም ፍጥፌት",
            item_timatim_fitfit_desc: "ከተቀደዱ እንጀራ ቁራጮች ጋር የቲማቲም ሰላጣ",
            item_veg_curry: "አትክልት ካሪ",
            item_veg_curry_desc: "በኮኮንት ካሪ ሶስ ውስጥ የተቀላቀሉ አትክልቶች",
            item_veg_burger: "አትክልት በርገር",
            item_veg_burger_desc: "ከባቄላ ወይም አትክልት ፓቲ ከፍራይ ጋር",

            // Tags (translate similar to English)
            tag_spicy: "ሙጫ",
            tag_meat: "ሥጋ",
            tag_traditional: "ባህላዊ",
            tag_raw_option: "የሻይ አማራጭ",
            tag_special: "ልዩ ምግብ",
            tag_vegetarian: "አትክልት ምግብ",
            tag_signature: "ምልክት ምግብ",
            tag_festive: "የውዳሴ",
            tag_share: "ለማጋራት ሳህን",
            tag_raw: "ሻይ",
            tag_local: "አካባቢያዊ",
            tag_fresh: "አዲስ",
            tag_lake: "የሐይቅ ምግብ",
            tag_grilled: "የተጠበሰ",
            tag_healthy: "ጤናማ",
            tag_breakfast: "ጥዋት ምግብ",
            tag_sweet_spicy: "ጣፋጭ & ሙጫ",
            tag_protein: "ፕሮቲን ሀብት",
            tag_eggs: "እንቁላል",
            tag_light: "ቀላል",
            tag_porridge: "ገብስ",
            tag_sweet: "ጣፋጭ",
            tag_kid_friendly: "ለልጆች ተስማሚ",
            tag_hearty: "ማራኪ",
            tag_international: "ዓለም አቀፍ",
            tag_crispy: "ክሪስፒ",
            tag_whole: "ሙሉ ዓሣ",
            tag_soup: "ሾርባ",
            tag_comfort: "ማረፊያ ምግብ",
            tag_coffee: "ቡና",
            tag_experience: "ተሞክሮ",
            tag_strong: "ጠንካራ",
            tag_classic: "ክላሲክ",
            tag_creamy: "ክሪሚ",
            tag_popular: "ታዋቂ",
            tag_foamy: "አፍሣ ያለው",
            tag_mild: "ለስላሳ",
            tag_chocolate: "ቺኮሌት",
            tag_tea: "ሻይ",
            tag_variety: "ምርጫ",
            tag_relaxing: "ማረፊያ",
            tag_juice: "ጡስ",
            tag_drinks: "መጠጦች",
            tag_cold: "ቀዝቃዛ",
            tag_lamb: "በግ",
            tag_premium: "ፕሪሚየም",
            tag_chicken: "ዶሮ",
            tag_lighter: "ቀላል አማራጭ",
            tag_steak: "ስቴክ",
            tag_special_occasion: "ልዩ አጋጣሚ",
            tag_ribs: "ሬብስ",
            tag_slow_cooked: "ለረጅም ጊዜ የተበሰለ",
            tag_skewers: "ስኩዌርስ",
            tag_lentils: "ምስር",
            tag_turmeric: "ኩርኩም",
            tag_greens: "አረንጓዴ",
            tag_veggies: "አትክልቶች",
            tag_salad: "ሰላጣ",
            tag_refreshing: "ነፃነት",
            tag_curry: "ካሪ",
            tag_burger: "በርገር"
        },
        // Italian
        it: {
            nav_home: "Home",
            nav_about: "Chi Siamo",
            nav_services: "Servizi",
            nav_menu: "Menù",
            nav_reviews: "Recensioni",
            nav_contact: "Contatti",
            hero_title: "Yeroke Cafe e Ristorante",
            hero_tagline: "Gusto Autentico · Calore Locale · Momenti Condivisi",
            status_indicator: "Aperto · Chiude alle 23:30",
            btn_view_menu: "Vedi Menù",
            btn_visit_us: "Visita",
            about_title: "Chi Siamo",
            about_subtitle: "Vivi il cuore dell'ospitalità etiope",
            about_desc1: "Yeroke Cafe e Ristorante ti porta i sapori autentici dell'Etiopia nel cuore di Ziway. Ci specializziamo in cibi etiopi tradizionali, caffè appena preparato e calda ospitalità che fa sentire ogni ospite a casa.",
            about_desc2: "Il nostro ristorante celebra la ricca cultura del caffè etiope, servendo cerimonie tradizionali del caffè insieme a bevande espresso moderne. Che tu sia un turista che esplora Ziway o un residente locale, offriamo un ambiente pulito e spazioso perfetto per gustare un pasto o rilassarsi con il caffè.",
            feature_food: "Cibi Tradizionali Etiopi",
            feature_food_desc: "Ricette autentiche tramandate di generazione in generazione",
            feature_coffee: "Caffè e Cultura della Colazione",
            feature_coffee_desc: "Vivi le tradizionali cerimonie del caffè etiope",
            feature_tourist: "Servizio a Misura di Turista",
            feature_tourist_desc: "Menù multilingue e personale disponibile per i viaggiatori",
            rating_text: "Basato su 26 recensioni",
            location_title: "Posizione",
            location_text: "Ziway, Etiopia<br>Vicino al Lago Ziway<br>Facile da trovare, area turistica",
            hours_title: "Orari di Apertura",
            hours_text: "Aperto tutti i giorni<br>Chiude alle 23:30",
            services_title: "I Nostri Servizi",
            services_subtitle: "Diversi modi per gustare il nostro cibo",
            service_dinein: "Pranzo in Locale",
            service_dinein_desc: "Goditi la nostra atmosfera accogliente con servizio completo in un ristorante pulito e spazioso.",
            service_drivethru: "Drive-through",
            service_drivethru_desc: "Servizio rapido e conveniente per pasti da asporto senza lasciare l'auto.",
            service_delivery: "Consegna a Domicilio",
            service_delivery_desc: "Pasti freschi consegnati a casa tua, in hotel o sul posto di lavoro nell'area di Ziway.",
            menu_title: "Il Nostro Menù",
            menu_subtitle: "Cucina tradizionale etiope e altro",
            currency_notice: "Prezzi in <span id='current-currency'>ETB</span>. Usa il selettore per cambiare valuta.",
            cat_traditional: "Tradizionale Etiope",
            cat_fish: "Pesce e Cibi del Lago",
            cat_breakfast: "Colazione",
            cat_coffee: "Caffè e Bar",
            cat_grills: "Tibs e Grigliate",
            cat_vegetarian: "Vegetariano",
            item_tibs: "Tibs (Manzo)",
            item_tibs_desc: "Manzo saltato con cipolle, peperoni e spezie etiopi",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Manzo tritato condito con mitmita e servito con ayib",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Stufato di ceci cotto con berbere e spezie",
            item_doro: "Doro Wat",
            item_doro_desc: "Stufato piccante di pollo con uova sode, servito con injera",
            item_fish_gulash: "Gulasch di Pesce",
            item_fish_gulash_desc: "Pesce fresco del Lago Ziway in ricco stufato di pomodoro",
            item_fish_fillet: "Filetto di Pesce",
            item_fish_fillet_desc: "Filetto di pesce grigliato con limone ed erbe",
            item_fish_tibs: "Tibs di Pesce",
            item_fish_tibs_desc: "Pesce saltato con cipolle, peperoni e spezie",
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Pane fritto speziato con berbere e miele",
            item_foul: "Foul",
            item_foul_desc: "Stufato di fave servito con pane",
            item_scrambled: "Uova Strapazzate con Pomodoro",
            item_scrambled_desc: "Uova strapazzate con pomodori freschi e cipolle",
            times_title: "Orari di Affluenza",
            times_subtitle: "Quando i clienti ci visitano di solito (esempio domenica)",
            sunday: "Domenica",
            peak_lunch: "Picco Pranzo",
            peak_dinner: "Picco Cena",
            legend_quiet: "Poco Affollato",
            legend_busy: "Affollato",
            legend_peak: "Picco",
            reviews_title: "Recensioni dei Clienti",
            reviews_count: "Basato su 26 recensioni",
            review_title1: "Esperienza etiope autentica",
            review_text1: "Il cibo qui è incredibile! Ho provato il Doro Wat ed era perfettamente speziato. La cerimonia del caffè è stata il momento clou della nostra visita a Ziway.",
            review_title2: "Ottimi piatti di pesce",
            review_text2: "Il pesce del Lago Ziway è fresco e delizioso. Il Gulasch di Pesce è da provare. Il servizio era amichevole ma un po' lento durante le ore di punta.",
            review_title3: "Buon caffè, ambiente confortevole",
            review_text3: "Vengo qui spesso per incontri con il caffè. Il caffè tradizionale è eccellente e l'atmosfera è rilassata. Perfetto sia per incontri di lavoro che per visite casuali.",
            contact_title: "Trovarci",
            contact_subtitle: "Visitateci a Ziway, Etiopia",
            contact_address_title: "Indirizzo",
            contact_address: "Yeroke Cafe e Ristorante<br>Ziway, Etiopia<br>Vicino al Lago Ziway",
            contact_hours_title: "Orari di Apertura",
            contact_hours: "Aperto tutti i giorni<br>Chiude alle 23:30",
            contact_phone_title: "Telefono",
            contact_phone_note: "(Segnaposto - da aggiornare)",
            contact_services_title: "Servizi",
            contact_services: "Pranzo in Locale · Drive-through · Consegna a Domicilio",
            contact_menu_qr: "Codice QR Menù",
            contact_scan_note: "Sansiona per vedere il menù",
            btn_get_directions: "Ottieni Indicazioni",
            you_are_here: "Sei qui",
            map_note: "Il segnaposto rosso indica la nostra posizione. Clicca 'Ottieni Indicazioni' per la navigazione.",
            footer_subtitle: "Caffè e Ristorante · Ziway, Etiopia",
            footer_tagline: "Gusto Autentico · Calore Locale · Momenti Condivisi",
            footer_hours: "Orari di Apertura",
            footer_hours_text: "Aperto tutti i giorni<br>Chiude alle 23:30",
            footer_services: "Servizi",
            footer_contact: "Contatti",
            footer_location: "Ziway, Etiopia",
            footer_follow: "Seguici",
            footer_rights: "Tutti i diritti riservati.",
            footer_credits: "Progettato per esperienze culinarie etiopi eccezionali.",
            cat_traditional: "Etiope Tradizionale",
            cat_fish: "Pesce e Cibi del Lago",
            cat_breakfast: "Colazione",
            cat_coffee: "Caffè e Bar",
            cat_grills: "Tibs e Grigliate",
            cat_vegetarian: "Vegetariano",

            // Traditional Ethiopian items
            item_tibs: "Tibs (Manzo)",
            item_tibs_desc: "Manzo saltato con cipolle, peperoni e spezie etiopi",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Manzo tritato condito con mitmita e servito con ayib",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Stufato di ceci cotto con berbere e spezie",
            item_doro: "Doro Wat",
            item_doro_desc: "Stufato piccante di pollo con uova sode, servito con injera",
            item_beyaynetu: "Beyaynetu (Piatto Misto)",
            item_beyaynetu_desc: "Assortimento di stufati vegetariani serviti su injera",
            item_gored_gored: "Gored Gored",
            item_gored_gored_desc: "Cubetti di manzo crudo conditi con mitmita e spezie",

            // Fish & Lake Foods
            item_fish_gulash: "Gulasch di Pesce",
            item_fish_gulash_desc: "Pesce fresco del Lago Ziway in ricco stufato di pomodoro",
            item_fish_fillet: "Filetto di Pesce",
            item_fish_fillet_desc: "Filetto di pesce grigliato con limone ed erbe",
            item_fish_tibs: "Tibs di Pesce",
            item_fish_tibs_desc: "Pesce saltato con cipolle, peperoni e spezie",
            item_fried_fish: "Pesce Fritto Intero",
            item_fried_fish_desc: "Pesce intero fritto croccante con salse laterali",
            item_fish_soup: "Zuppa di Pesce (Asa Shorba)",
            item_fish_soup_desc: "Zuppa di pesce sostanziosa con verdure e spezie",

            // Breakfast items
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Pane fritto speziato con berbere e miele",
            item_foul: "Foul",
            item_foul_desc: "Stufato di fave servito con pane",
            item_scrambled: "Uova Strapazzate con Pomodoro",
            item_scrambled_desc: "Uova strapazzate con pomodori freschi e cipolle",
            item_genfo: "Genfo (Porridge)",
            item_genfo_desc: "Porridge tradizionale di farina d'orzo con burro",
            item_french_toast: "French Toast",
            item_french_toast_desc: "Pane immerso in pastella d'uovo, fritto e servito con miele",
            item_breakfast_platter: "Piatto di Colazione",
            item_breakfast_platter_desc: "Uova, salsiccia, fagioli, pomodoro, funghi, toast",
            item_pancakes: "Pancakes",
            item_pancakes_desc: "Pancakes soffici con sciroppo d'acero e burro",

            // Cafe & Coffee items
            item_traditional_coffee: "Caffè Tradizionale (Buna)",
            item_traditional_coffee_desc: "Stile autentico della cerimonia del caffè etiope",
            item_espresso: "Espresso",
            item_espresso_desc: "Shot di caffè concentrato forte",
            item_macchiato: "Macchiato",
            item_macchiato_desc: "Espresso con una piccola quantità di latte vaporizzato",
            item_cappuccino: "Cappuccino",
            item_cappuccino_desc: "Espresso con latte vaporizzato e schiuma",
            item_latte: "Latte",
            item_latte_desc: "Espresso con molto latte vaporizzato",
            item_mocha: "Mocha",
            item_mocha_desc: "Bevanda al caffè al gusto di cioccolato",
            item_tea_selection: "Selezione di Tè",
            item_tea_selection_desc: "Tè nero, verde, alle erbe e tè speziato etiope",
            item_fresh_juices: "Succhi Freschi",
            item_fresh_juices_desc: "Succhi d'arancia, mango, avocado, frutta mista",
            item_soft_drinks: "Bibite",
            item_soft_drinks_desc: "Coca-Cola, Sprite, Fanta, Mirinda, acqua",

            // Tibs & Grills items
            item_lamb_tibs: "Tibs di Agnello",
            item_lamb_tibs_desc: "Agnello saltato con cipolle, peperoni e spezie",
            item_chicken_tibs: "Tibs di Pollo",
            item_chicken_tibs_desc: "Pollo saltato con verdure e spezie",
            item_mixed_grill: "Piatto Misto alla Griglia",
            item_mixed_grill_desc: "Assortimento di carni grigliate per condividere",
            item_beef_steak: "Bistecca di Manzo alla Griglia",
            item_beef_steak_desc: "Bistecca di manzo tenera con salsa al pepe",
            item_lamb_chops: "Costolette di Agnello alla Griglia",
            item_lamb_chops_desc: "Costolette di agnello tenere con salsa alla menta",
            item_beef_ribs: "Costine di Manzo Piccanti",
            item_beef_ribs_desc: "Costine di manzo cotte lentamente in salsa piccante",
            item_chicken_skewers: "Spiedini di Pollo alla Griglia",
            item_chicken_skewers_desc: "Pollo marinato su spiedini con verdure",

            // Vegetarian items
            item_misir_wat: "Misir Wat",
            item_misir_wat_desc: "Stufato piccante di lenticchie rosse cotto con berbere",
            item_kik_alicha: "Kik Alicha",
            item_kik_alicha_desc: "Stufato mite di piselli spezzati gialli con curcuma",
            item_gomen_wat: "Gomen Wat",
            item_gomen_wat_desc: "Cavolo riccio cotto con spezie e cipolle",
            item_atkilt_wat: "Atkilt Wat",
            item_atkilt_wat_desc: "Stufato di cavolo, carote e patate",
            item_fasolia: "Fasolia",
            item_fasolia_desc: "Fagiolini e carote in salsa di pomodoro",
            item_timatim_fitfit: "Timatim Fitfit",
            item_timatim_fitfit_desc: "Insalata di pomodoro con pezzi strappati di injera",
            item_veg_curry: "Curry di Verdure",
            item_veg_curry_desc: "Verdure miste in salsa curry al cocco",
            item_veg_burger: "Burger Vegetariano",
            item_veg_burger_desc: "Polpetta di fagioli o verdure con patatine fritte",

            // Tags (translate similar to English)
            tag_spicy: "Piccante",
            tag_meat: "Carne",
            tag_traditional: "Tradizionale",
            tag_raw_option: "Opzione Cruda",
            tag_special: "Specialità",
            tag_vegetarian: "Vegetariano",
            tag_signature: "Piatto Signature",
            tag_festive: "Festivo",
            tag_share: "Piatto da Condividere",
            tag_raw: "Crudo",
            tag_local: "Locale",
            tag_fresh: "Fresco",
            tag_lake: "Cibo del Lago",
            tag_grilled: "Grigliato",
            tag_healthy: "Sano",
            tag_breakfast: "Colazione",
            tag_sweet_spicy: "Dolce & Piccante",
            tag_protein: "Alto Proteine",
            tag_eggs: "Uova",
            tag_light: "Leggero",
            tag_porridge: "Porridge",
            tag_sweet: "Dolce",
            tag_kid_friendly: "Adatto ai Bambini",
            tag_hearty: "Sostanzioso",
            tag_international: "Internazionale",
            tag_crispy: "Croccante",
            tag_whole: "Pesce Intero",
            tag_soup: "Zuppa",
            tag_comfort: "Cibo Confortevole",
            tag_coffee: "Caffè",
            tag_experience: "Esperienza",
            tag_strong: "Forte",
            tag_classic: "Classico",
            tag_creamy: "Cremoso",
            tag_popular: "Popolare",
            tag_foamy: "Spumoso",
            tag_mild: "Leggero",
            tag_chocolate: "Cioccolato",
            tag_tea: "Tè",
            tag_variety: "Varietà",
            tag_relaxing: "Rilassante",
            tag_juice: "Succo",
            tag_drinks: "Bevande",
            tag_cold: "Freddo",
            tag_lamb: "Agnello",
            tag_premium: "Premium",
            tag_chicken: "Pollo",
            tag_lighter: "Opzione Leggera",
            tag_steak: "Bistecca",
            tag_special_occasion: "Occasione Speciale",
            tag_ribs: "Costine",
            tag_slow_cooked: "Cotto Lentamente",
            tag_skewers: "Spiedini",
            tag_lentils: "Lenticchie",
            tag_turmeric: "Curcuma",
            tag_greens: "Verdure",
            tag_veggies: "Verdure",
            tag_salad: "Insalata",
            tag_refreshing: "Rinfrescante",
            tag_curry: "Curry",
            tag_burger: "Burger"
        },
        // French
        fr: {
            nav_home: "Accueil",
            nav_about: "À Propos",
            nav_services: "Services",
            nav_menu: "Menu",
            nav_reviews: "Avis",
            nav_contact: "Contact",
            hero_title: "Café et Restaurant Yeroke",
            hero_tagline: "Goût Authentique · Chaleur Locale · Moments Partagés",
            status_indicator: "Ouvert · Ferme à 23h30",
            btn_view_menu: "Voir le Menu",
            btn_visit_us: "Nous Rendre Visite",
            about_title: "À Propos",
            about_subtitle: "Découvrez le cœur de l'hospitalité éthiopienne",
            about_desc1: "Yeroke Café et Restaurant vous apporte les saveurs authentiques de l'Éthiopie au cœur de Ziway. Nous nous spécialisons dans les plats éthiopiens traditionnels, le café fraîchement préparé et l'hospitalité chaleureuse qui fait que chaque invité se sent comme chez lui.",
            about_desc2: "Notre restaurant célèbre la riche culture du café éthiopien, servant des cérémonies traditionnelles du café aux côtés de boissons espresso modernes. Que vous soyez un touriste explorant Ziway ou un résident local, nous offrons un environnement propre et spacieux parfait pour profiter d'un repas ou se détendre avec du café.",
            feature_food: "Plats Éthiopiens Traditionnels",
            feature_food_desc: "Recettes authentiques transmises de génération en génération",
            feature_coffee: "Café et Culture du Petit-déjeuner",
            feature_coffee_desc: "Vivez les cérémonies traditionnelles du café éthiopien",
            feature_tourist: "Service Adapté aux Touristes",
            feature_tourist_desc: "Menus multilingues et personnel serviable pour les voyageurs",
            rating_text: "Basé sur 26 avis",
            location_title: "Emplacement",
            location_text: "Ziway, Éthiopie<br>Près du Lac Ziway<br>Facile à trouver, zone touristique",
            hours_title: "Heures d'Ouverture",
            hours_text: "Ouvert tous les jours<br>Ferme à 23h30",
            services_title: "Nos Services",
            services_subtitle: "Plusieurs façons de profiter de notre nourriture",
            service_dinein: "Sur Place",
            service_dinein_desc: "Profitez de notre atmosphère chaleureuse avec service complet dans un restaurant propre et spacieux.",
            service_drivethru: "Drive-through",
            service_drivethru_desc: "Service rapide et pratique pour les repas à emporter sans quitter votre voiture.",
            service_delivery: "Livraison",
            service_delivery_desc: "Repas frais livrés à votre domicile, hôtel ou lieu de travail dans la région de Ziway.",
            menu_title: "Notre Menu",
            menu_subtitle: "Cuisine éthiopienne traditionnelle et plus",
            currency_notice: "Prix affichés en <span id='current-currency'>ETB</span>. Utilisez le sélecteur pour changer de devise.",
            cat_traditional: "Traditionnel Éthiopien",
            cat_fish: "Poisson et Plats du Lac",
            cat_breakfast: "Petit-déjeuner",
            cat_coffee: "Café et Bar",
            cat_grills: "Tibs et Grillades",
            cat_vegetarian: "Végétarien",
            item_tibs: "Tibs (Bœuf)",
            item_tibs_desc: "Bœuf sauté avec oignons, poivrons et épices éthiopiennes",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Bœuf haché assaisonné avec mitmita et servi avec ayib",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Ragoût de pois chiches cuit avec berbere et épices",
            item_doro: "Doro Wat",
            item_doro_desc: "Ragoût épicé de poulet avec œufs durs, servi avec injera",
            item_fish_gulash: "Goulash de Poisson",
            item_fish_gulash_desc: "Poisson frais du Lac Ziway dans un riche ragoût de tomates",
            item_fish_fillet: "Filet de Poisson",
            item_fish_fillet_desc: "Filet de poisson grillé avec citron et herbes",
            item_fish_tibs: "Tibs de Poisson",
            item_fish_tibs_desc: "Poisson sauté avec oignons, poivrons et épices",
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Pain frit épicé avec berbere et miel",
            item_foul: "Foul",
            item_foul_desc: "Ragoût de fèves servi avec du pain",
            item_scrambled: "Œufs Brouillés à la Tomate",
            item_scrambled_desc: "Œufs brouillés avec tomates fraîches et oignons",
            times_title: "Heures d'Affluence",
            times_subtitle: "Quand les clients nous visitent généralement (exemple dimanche)",
            sunday: "Dimanche",
            peak_lunch: "Pic Déjeuner",
            peak_dinner: "Pic Dîner",
            legend_quiet: "Calme",
            legend_busy: "Occupé",
            legend_peak: "Pic",
            reviews_title: "Avis des Clients",
            reviews_count: "Basé sur 26 avis",
            review_title1: "Expérience éthiopienne authentique",
            review_text1: "La nourriture ici est incroyable ! J'ai pris le Doro Wat et il était parfaitement épicé. La cérémonie du café a été le point fort de notre visite à Ziway.",
            review_title2: "Excellents plats de poisson",
            review_text2: "Le poisson du Lac Ziway est frais et délicieux. Le Goulash de Poisson est à essayer absolument. Le service était sympathique mais un peu lent pendant les heures de pointe.",
            review_title3: "Bon café, endroit confortable",
            review_text3: "Je viens souvent ici pour des réunions autour d'un café. Le café traditionnel est excellent et l'atmosphère est détendue. Parfait pour les réunions d'affaires et les visites informelles.",
            contact_title: "Nous Trouver",
            contact_subtitle: "Visitez-nous à Ziway, Éthiopie",
            contact_address_title: "Adresse",
            contact_address: "Yeroke Café et Restaurant<br>Ziway, Éthiopie<br>Près du Lac Ziway",
            contact_hours_title: "Heures d'Ouverture",
            contact_hours: "Ouvert tous les jours<br>Ferme à 23h30",
            contact_phone_title: "Téléphone",
            contact_phone_note: "(Exemple - à mettre à jour)",
            contact_services_title: "Services",
            contact_services: "Sur Place · Drive-through · Livraison",
            contact_menu_qr: "Code QR Menu",
            contact_scan_note: "Scannez pour voir le menu",
            btn_get_directions: "Obtenir l'Itinéraire",
            you_are_here: "Vous êtes ici",
            map_note: "L'épingle rouge marque notre emplacement. Cliquez sur 'Obtenir l'Itinéraire' pour la navigation.",
            footer_subtitle: "Café et Restaurant · Ziway, Éthiopie",
            footer_tagline: "Goût Authentique · Chaleur Locale · Moments Partagés",
            footer_hours: "Heures d'Ouverture",
            footer_hours_text: "Ouvert tous les jours<br>Ferme à 23h30",
            footer_services: "Services",
            footer_contact: "Contact",
            footer_location: "Ziway, Éthiopie",
            footer_follow: "Suivez-nous",
            footer_rights: "Tous droits réservés.",
            footer_credits: "Conçu pour des expériences culinaires éthiopiennes exceptionnelles.",
            cat_traditional: "Éthiopien Traditionnel",
            cat_fish: "Poisson et Plats du Lac",
            cat_breakfast: "Petit-déjeuner",
            cat_coffee: "Café et Bar",
            cat_grills: "Tibs et Grillades",
            cat_vegetarian: "Végétarien",

            // Traditional Ethiopian items
            item_tibs: "Tibs (Bœuf)",
            item_tibs_desc: "Bœuf sauté avec oignons, poivrons et épices éthiopiennes",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Bœuf haché assaisonné avec mitmita et servi avec ayib",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Ragoût de pois chiches cuit avec berbere et épices",
            item_doro: "Doro Wat",
            item_doro_desc: "Ragoût épicé de poulet avec œufs durs, servi avec injera",
            item_beyaynetu: "Beyaynetu (Assortiment)",
            item_beyaynetu_desc: "Assortiment de ragoûts végétariens servis sur injera",
            item_gored_gored: "Gored Gored",
            item_gored_gored_desc: "Cubes de bœuf cru assaisonné avec mitmita et épices",

            // Fish & Lake Foods
            item_fish_gulash: "Goulash de Poisson",
            item_fish_gulash_desc: "Poisson frais du Lac Ziway en riche ragoût de tomates",
            item_fish_fillet: "Filet de Poisson",
            item_fish_fillet_desc: "Filet de poisson grillé avec citron et herbes",
            item_fish_tibs: "Tibs de Poisson",
            item_fish_tibs_desc: "Poisson sauté avec oignons, poivrons et épices",
            item_fried_fish: "Poisson Entier Frit",
            item_fried_fish_desc: "Poisson entier frit croustillant avec sauces d'accompagnement",
            item_fish_soup: "Soupe de Poisson (Asa Shorba)",
            item_fish_soup_desc: "Soupe de poisson copieuse avec légumes et épices",

            // Breakfast items
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Pain frit épicé avec berbere et miel",
            item_foul: "Foul",
            item_foul_desc: "Ragoût de fèves servi avec du pain",
            item_scrambled: "Œufs Brouillés à la Tomate",
            item_scrambled_desc: "Œufs brouillés avec tomates fraîches et oignons",
            item_genfo: "Genfo (Porridge)",
            item_genfo_desc: "Porridge traditionnel de farine d'orge avec beurre",
            item_french_toast: "French Toast",
            item_french_toast_desc: "Pain trempé dans de la pâte à œufs, frit et servi avec du miel",
            item_breakfast_platter: "Assiette de Petit-déjeuner",
            item_breakfast_platter_desc: "Œufs, saucisse, haricots, tomate, champignons, toast",
            item_pancakes: "Pancakes",
            item_pancakes_desc: "Pancakes moelleux avec sirop d'érable et beurre",

            // Cafe & Coffee items
            item_traditional_coffee: "Café Traditionnel (Buna)",
            item_traditional_coffee_desc: "Style authentique de la cérémonie du café éthiopien",
            item_espresso: "Espresso",
            item_espresso_desc: "Shot de café concentré fort",
            item_macchiato: "Macchiato",
            item_macchiato_desc: "Espresso avec une petite quantité de lait vapeur",
            item_cappuccino: "Cappuccino",
            item_cappuccino_desc: "Espresso avec lait vapeur et mousse",
            item_latte: "Latte",
            item_latte_desc: "Espresso avec beaucoup de lait vapeur",
            item_mocha: "Mocha",
            item_mocha_desc: "Boisson au café aromatisée au chocolat",
            item_tea_selection: "Sélection de Thés",
            item_tea_selection_desc: "Thé noir, vert, aux herbes et thé épicé éthiopien",
            item_fresh_juices: "Jus Frais",
            item_fresh_juices_desc: "Jus d'orange, mangue, avocat, fruits mélangés",
            item_soft_drinks: "Boissons Gazeuses",
            item_soft_drinks_desc: "Coca-Cola, Sprite, Fanta, Mirinda, eau",

            // Tibs & Grills items
            item_lamb_tibs: "Tibs d'Agneau",
            item_lamb_tibs_desc: "Agneau sauté avec oignons, poivrons et épices",
            item_chicken_tibs: "Tibs de Poulet",
            item_chicken_tibs_desc: "Poulet sauté avec légumes et épices",
            item_mixed_grill: "Plateau de Grillades Mélangées",
            item_mixed_grill_desc: "Assortiment de viandes grillées à partager",
            item_beef_steak: "Steak de Bœuf Grillée",
            item_beef_steak_desc: "Steak de bœuf tendre avec sauce au poivre",
            item_lamb_chops: "Côtelettes d'Agneau Grillées",
            item_lamb_chops_desc: "Côtelettes d'agneau tendres avec sauce à la menthe",
            item_beef_ribs: "Côtes de Bœuf Épicées",
            item_beef_ribs_desc: "Côtes de bœuf cuites lentement dans une sauce épicée",
            item_chicken_skewers: "Brochettes de Poulet Grillées",
            item_chicken_skewers_desc: "Poulet mariné sur des brochettes avec légumes",

            // Vegetarian items
            item_misir_wat: "Misir Wat",
            item_misir_wat_desc: "Ragoût épicé de lentilles rouges cuit avec berbere",
            item_kik_alicha: "Kik Alicha",
            item_kik_alicha_desc: "Ragoût doux de pois cassés jaunes avec curcuma",
            item_gomen_wat: "Gomen Wat",
            item_gomen_wat_desc: "Chou vert cuit avec épices et oignons",
            item_atkilt_wat: "Atkilt Wat",
            item_atkilt_wat_desc: "Ragoût de chou, carottes et pommes de terre",
            item_fasolia: "Fasolia",
            item_fasolia_desc: "Haricots verts et carottes en sauce tomate",
            item_timatim_fitfit: "Timatim Fitfit",
            item_timatim_fitfit_desc: "Salade de tomate avec morceaux déchirés d'injera",
            item_veg_curry: "Curry de Légumes",
            item_veg_curry_desc: "Légumes mélangés dans une sauce curry à la noix de coco",
            item_veg_burger: "Burger Végétarien",
            item_veg_burger_desc: "Galette de haricots ou légumes avec frites",

            // Tags (translate similar to English)
            tag_spicy: "Épicé",
            tag_meat: "Viande",
            tag_traditional: "Traditionnel",
            tag_raw_option: "Option Crue",
            tag_special: "Spécialité",
            tag_vegetarian: "Végétarien",
            tag_signature: "Plat Signature",
            tag_festive: "Festif",
            tag_share: "Plat à Partager",
            tag_raw: "Cru",
            tag_local: "Local",
            tag_fresh: "Frais",
            tag_lake: "Nourriture du Lac",
            tag_grilled: "Grillé",
            tag_healthy: "Sain",
            tag_breakfast: "Petit-déjeuner",
            tag_sweet_spicy: "Doux & Épicé",
            tag_protein: "Riche en Protéines",
            tag_eggs: "Œufs",
            tag_light: "Léger",
            tag_porridge: "Porridge",
            tag_sweet: "Doux",
            tag_kid_friendly: "Adapté aux Enfants",
            tag_hearty: "Copieux",
            tag_international: "International",
            tag_crispy: "Croustillant",
            tag_whole: "Poisson Entier",
            tag_soup: "Soupe",
            tag_comfort: "Plat Réconfortant",
            tag_coffee: "Café",
            tag_experience: "Expérience",
            tag_strong: "Fort",
            tag_classic: "Classique",
            tag_creamy: "Crémeux",
            tag_popular: "Populaire",
            tag_foamy: "Mousseux",
            tag_mild: "Doux",
            tag_chocolate: "Chocolat",
            tag_tea: "Thé",
            tag_variety: "Variété",
            tag_relaxing: "Détendant",
            tag_juice: "Jus",
            tag_drinks: "Boissons",
            tag_cold: "Froid",
            tag_lamb: "Agneau",
            tag_premium: "Premium",
            tag_chicken: "Poulet",
            tag_lighter: "Option Plus Légère",
            tag_steak: "Steak",
            tag_special_occasion: "Occasion Spéciale",
            tag_ribs: "Côtes",
            tag_slow_cooked: "Cuit Lentement",
            tag_skewers: "Brochettes",
            tag_lentils: "Lentilles",
            tag_turmeric: "Curcuma",
            tag_greens: "Verts",
            tag_veggies: "Légumes",
            tag_salad: "Salade",
            tag_refreshing: "Rafraîchissant",
            tag_curry: "Curry",
            tag_burger: "Burger"
        },

        // German
        de: {
            nav_home: "Startseite",
            nav_about: "Über Uns",
            nav_services: "Dienstleistungen",
            nav_menu: "Speisekarte",
            nav_reviews: "Bewertungen",
            nav_contact: "Kontakt",
            hero_title: "Yeroke Café und Restaurant",
            hero_tagline: "Authentischer Geschmack · Lokale Wärme · Geteilte Momente",
            status_indicator: "Geöffnet · Schließt um 23:30 Uhr",
            btn_view_menu: "Speisekarte Ansehen",
            btn_visit_us: "Besuchen Sie Uns",
            about_title: "Über Uns",
            about_subtitle: "Erleben Sie das Herz der äthiopischen Gastfreundschaft",
            about_desc1: "Yeroke Café und Restaurant bringt Ihnen die authentischen Aromen Äthiopiens mitten in Ziway. Wir sind spezialisiert auf traditionelle äthiopische Speisen, frisch gebrühten Kaffee und warme Gastfreundschaft, die jeden Gast wie zu Hause fühlen lässt.",
            about_desc2: "Unser Restaurant feiert die reiche äthiopische Kaffeekultur mit traditionellen Kaffeezeremonien neben modernen Espressogetränken. Ob Sie als Tourist Ziway erkunden oder ein Einheimischer sind, wir bieten eine saubere, geräumige Umgebung, perfekt zum Genießen einer Mahlzeit oder Entspannen bei Kaffee.",
            feature_food: "Traditionelle Äthiopische Speisen",
            feature_food_desc: "Authentische Rezepte, die von Generation zu Generation weitergegeben wurden",
            feature_coffee: "Kaffee & Frühstückskultur",
            feature_coffee_desc: "Erleben Sie traditionelle äthiopische Kaffeezeremonien",
            feature_tourist: "Touristenfreundlicher Service",
            feature_tourist_desc: "Mehrsprachige Speisekarten und hilfsbereites Personal für Reisende",
            rating_text: "Basierend auf 26 Bewertungen",
            location_title: "Standort",
            location_text: "Ziway, Äthiopien<br>In der Nähe des Ziway-Sees<br>Einfach zu finden, tourismusfreundliches Gebiet",
            hours_title: "Öffnungszeiten",
            hours_text: "Täglich geöffnet<br>Schließt um 23:30 Uhr",
            services_title: "Unsere Dienstleistungen",
            services_subtitle: "Verschiedene Möglichkeiten, unser Essen zu genießen",
            service_dinein: "Vor Ort Essen",
            service_dinein_desc: "Genießen Sie unsere gemütliche Atmosphäre mit vollständigem Tischservice in einem sauberen, geräumigen Restaurant.",
            service_drivethru: "Drive-through",
            service_drivethru_desc: "Schneller und bequemer Service für Mahlzeiten zum Mitnehmen, ohne Ihr Auto zu verlassen.",
            service_delivery: "Lieferung",
            service_delivery_desc: "Frische Mahlzeiten zu Ihrem Zuhause, Hotel oder Arbeitsplatz im Ziway-Gebiet geliefert.",
            menu_title: "Unsere Speisekarte",
            menu_subtitle: "Traditionelle äthiopische Küche und mehr",
            currency_notice: "Preise in <span id='current-currency'>ETB</span> angezeigt. Verwenden Sie den Wähler, um die Währung zu ändern.",
            cat_traditional: "Traditionell Äthiopisch",
            cat_fish: "Fisch & Seegerichte",
            cat_breakfast: "Frühstück",
            cat_coffee: "Café & Kaffee",
            cat_grills: "Tibs & Grillgerichte",
            cat_vegetarian: "Vegetarisch",
            item_tibs: "Tibs (Rind)",
            item_tibs_desc: "Gebratenes Rindfleisch mit Zwiebeln, Paprika und äthiopischen Gewürzen",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Hackfleisch mit Mitmita gewürzt und mit Ayib serviert",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Kichererbseneintopf mit Berbere und Gewürzen gekocht",
            item_doro: "Doro Wat",
            item_doro_desc: "Würziges Hühnchenragout mit gekochten Eiern, serviert mit Injera",
            item_fish_gulash: "Fischgulasch",
            item_fish_gulash_desc: "Frischer Fisch vom Ziway-See in reichhaltigem Tomateneintopf",
            item_fish_fillet: "Fischfilet",
            item_fish_fillet_desc: "Gegrilltes Fischfilet mit Zitrone und Kräutern",
            item_fish_tibs: "Fischtibs",
            item_fish_tibs_desc: "Gebratener Fisch mit Zwiebeln, Paprika und Gewürzen",
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Gewürztes Bratbrot mit Berbere und Honig",
            item_foul: "Foul",
            item_foul_desc: "Bohneneintopf mit Brot serviert",
            item_scrambled: "Rührei mit Tomate",
            item_scrambled_desc: "Eier mit frischen Tomaten und Zwiebeln verrührt",
            times_title: "Beliebte Zeiten",
            times_subtitle: "Wann Gäste uns typischerweise besuchen (Sonntagsbeispiel)",
            sunday: "Sonntag",
            peak_lunch: "Mittagsspitze",
            peak_dinner: "Abendspitze",
            legend_quiet: "Ruhig",
            legend_busy: "Beschäftigt",
            legend_peak: "Spitze",
            reviews_title: "Kundenbewertungen",
            reviews_count: "Basierend auf 26 Bewertungen",
            review_title1: "Authentische äthiopische Erfahrung",
            review_text1: "Das Essen hier ist unglaublich! Ich hatte Doro Wat und es war perfekt gewürzt. Die Kaffeezeremonie war ein Highlight unseres Besuchs in Ziway.",
            review_title2: "Großartige Fischgerichte",
            review_text2: "Der Fisch vom Ziway-See ist frisch und lecker. Fischgulasch ist ein Muss. Der Service war freundlich, aber zu Stoßzeiten etwas langsam.",
            review_title3: "Guter Kaffee, komfortabler Ort",
            review_text3: "Ich komme oft zu Kaffeetreffen hierher. Der traditionelle Kaffee ist ausgezeichnet und die Atmosphäre entspannt. Perfekt für Geschäftstreffen und lockere Besuche.",
            contact_title: "Finden Sie Uns",
            contact_subtitle: "Besuchen Sie uns in Ziway, Äthiopien",
            contact_address_title: "Adresse",
            contact_address: "Yeroke Café und Restaurant<br>Ziway, Äthiopien<br>In der Nähe des Ziway-Sees",
            contact_hours_title: "Öffnungszeiten",
            contact_hours: "Täglich geöffnet<br>Schließt um 23:30 Uhr",
            contact_phone_title: "Telefon",
            contact_phone_note: "(Platzhalter - wird aktualisiert)",
            contact_services_title: "Dienstleistungen",
            contact_services: "Vor Ort Essen · Drive-through · Lieferung",
            contact_menu_qr: "Menü QR-Code",
            contact_scan_note: "Scannen, um das Menü zu sehen",
            btn_get_directions: "Wegbeschreibung Abrufen",
            you_are_here: "Sie sind hier",
            map_note: "Der rote Pin markiert unseren Standort. Klicken Sie auf 'Wegbeschreibung Abrufen' für die Navigation.",
            footer_subtitle: "Café und Restaurant · Ziway, Äthiopien",
            footer_tagline: "Authentischer Geschmack · Lokale Wärme · Geteilte Momente",
            footer_hours: "Öffnungszeiten",
            footer_hours_text: "Täglich geöffnet<br>Schließt um 23:30 Uhr",
            footer_services: "Dienstleistungen",
            footer_contact: "Kontakt",
            footer_location: "Ziway, Äthiopien",
            footer_follow: "Folgen Sie Uns",
            footer_rights: "Alle Rechte vorbehalten.",
            footer_credits: "Entworfen für außergewöhnliche äthiopische Küchenerlebnisse.",
            cat_traditional: "Traditionell Äthiopisch",
            cat_fish: "Fisch & Seegerichte",
            cat_breakfast: "Frühstück",
            cat_coffee: "Café & Kaffee",
            cat_grills: "Tibs & Grillgerichte",
            cat_vegetarian: "Vegetarisch",

            // Traditional Ethiopian items
            item_tibs: "Tibs (Rind)",
            item_tibs_desc: "Gebratenes Rindfleisch mit Zwiebeln, Paprika und äthiopischen Gewürzen",
            item_kitfo: "Kitfo",
            item_kitfo_desc: "Hackfleisch mit Mitmita gewürzt und mit Ayib serviert",
            item_shiro: "Tegabino Shiro",
            item_shiro_desc: "Kichererbseneintopf mit Berbere und Gewürzen gekocht",
            item_doro: "Doro Wat",
            item_doro_desc: "Würziges Hühnchenragout mit gekochten Eiern, serviert mit Injera",
            item_beyaynetu: "Beyaynetu (Gemischte Platte)",
            item_beyaynetu_desc: "Auswahl an vegetarischen Eintöpfen auf Injera serviert",
            item_gored_gored: "Gored Gored",
            item_gored_gored_desc: "Gewürfelte rohes Rindfleisch mit Mitmita und Gewürzen gewürzt",

            // Fish & Lake Foods
            item_fish_gulash: "Fischgulasch",
            item_fish_gulash_desc: "Frischer Fisch vom Ziway-See in reichhaltigem Tomateneintopf",
            item_fish_fillet: "Fischfilet",
            item_fish_fillet_desc: "Gegrilltes Fischfilet mit Zitrone und Kräutern",
            item_fish_tibs: "Fischtibs",
            item_fish_tibs_desc: "Gebratener Fisch mit Zwiebeln, Paprika und Gewürzen",
            item_fried_fish: "Ganzes Gebratener Fisch",
            item_fried_fish_desc: "Knuspriger ganzer gebratener Fisch mit Beilagensaucen",
            item_fish_soup: "Fischsuppe (Asa Shorba)",
            item_fish_soup_desc: "Herzhafte Fischsuppe mit Gemüse und Gewürzen",

            // Breakfast items
            item_chechebsa: "Chechebsa / Chachabsa",
            item_chechebsa_desc: "Gewürztes Bratbrot mit Berbere und Honig",
            item_foul: "Foul",
            item_foul_desc: "Bohneneintopf mit Brot serviert",
            item_scrambled: "Rührei mit Tomate",
            item_scrambled_desc: "Eier mit frischen Tomaten und Zwiebeln verrührt",
            item_genfo: "Genfo (Porridge)",
            item_genfo_desc: "Traditioneller Gerstenmehlporridge mit Butter",
            item_french_toast: "French Toast",
            item_french_toast_desc: "Brot in Eierteig getaucht, gebraten und mit Honig serviert",
            item_breakfast_platter: "Frühstücksplatte",
            item_breakfast_platter_desc: "Eier, Wurst, Bohnen, Tomate, Pilze, Toast",
            item_pancakes: "Pfannkuchen",
            item_pancakes_desc: "Fluffige Pfannkuchen mit Ahornsirup und Butter",

            // Cafe & Coffee items
            item_traditional_coffee: "Traditioneller Kaffee (Buna)",
            item_traditional_coffee_desc: "Authentischer äthiopischer Kaffeezeremonie-Stil",
            item_espresso: "Espresso",
            item_espresso_desc: "Starker konzentrierter Kaffeeschuss",
            item_macchiato: "Macchiato",
            item_macchiato_desc: "Espresso mit einer kleinen Menge gedämpfter Milch",
            item_cappuccino: "Cappuccino",
            item_cappuccino_desc: "Espresso mit gedämpfter Milch und Schaum",
            item_latte: "Latte",
            item_latte_desc: "Espresso mit viel gedämpfter Milch",
            item_mocha: "Mocha",
            item_mocha_desc: "Schokoladengeschmacke Kaffeegetränk",
            item_tea_selection: "Teeauswahl",
            item_tea_selection_desc: "Schwarzer, grüner, Kräuter- und äthiopischer Gewürztee",
            item_fresh_juices: "Frische Säfte",
            item_fresh_juices_desc: "Orangen-, Mango-, Avocado-, gemischte Fruchtsäfte",
            item_soft_drinks: "Erfrischungsgetränke",
            item_soft_drinks_desc: "Coca-Cola, Sprite, Fanta, Mirinda, Wasser",

            // Tibs & Grills items
            item_lamb_tibs: "Lammtibs",
            item_lamb_tibs_desc: "Gebratenes Lamm mit Zwiebeln, Paprika und Gewürzen",
            item_chicken_tibs: "Hühnertibs",
            item_chicken_tibs_desc: "Gebratenes Hühnchen mit Gemüse und Gewürzen",
            item_mixed_grill: "Gemischte Grillplatte",
            item_mixed_grill_desc: "Auswahl an Grillfleisch zum Teilen",
            item_beef_steak: "Gegrilltes Rindersteak",
            item_beef_steak_desc: "Zartes Rindersteak mit Pfeffersauce",
            item_lamb_chops: "Gegrillte Lammkoteletts",
            item_lamb_chops_desc: "Zarte Lammkoteletts mit Minzsauce",
            item_beef_ribs: "Würzige Rinderrippen",
            item_beef_ribs_desc: "Langsam gegarte Rinderrippen in würziger Sauce",
            item_chicken_skewers: "Gegrillte Hühnchenspieße",
            item_chicken_skewers_desc: "Mariniertes Hühnchen auf Spießen mit Gemüse",

            // Vegetarian items
            item_misir_wat: "Misir Wat",
            item_misir_wat_desc: "Würziger Linseneintopf mit Berbere gekocht",
            item_kik_alicha: "Kik Alicha",
            item_kik_alicha_desc: "Milder gelber Erbseneintopf mit Kurkuma",
            item_gomen_wat: "Gomen Wat",
            item_gomen_wat_desc: "Grünkohl mit Gewürzen und Zwiebeln gekocht",
            item_atkilt_wat: "Atkilt Wat",
            item_atkilt_wat_desc: "Kohl-, Karotten- und Kartoffeleintopf",
            item_fasolia: "Fasolia",
            item_fasolia_desc: "Grüne Bohnen und Karotten in Tomatensauce",
            item_timatim_fitfit: "Timatim Fitfit",
            item_timatim_fitfit_desc: "Tomaten-Salat mit zerrissenen Injera-Stücken",
            item_veg_curry: "Gemüse-Curry",
            item_veg_curry_desc: "Gemischtes Gemüse in Kokos-Curry-Sauce",
            item_veg_burger: "Vegetarischer Burger",
            item_veg_burger_desc: "Bohnen- oder Gemüse-Patty mit Pommes",

            // Tags (translate similar to English)
            tag_spicy: "Scharf",
            tag_meat: "Fleisch",
            tag_traditional: "Traditionell",
            tag_raw_option: "Roh-Option",
            tag_special: "Spezialität",
            tag_vegetarian: "Vegetarisch",
            tag_signature: "Signature-Gericht",
            tag_festive: "Festlich",
            tag_share: "Teile-Teller",
            tag_raw: "Rohe",
            tag_local: "Lokal",
            tag_fresh: "Frisch",
            tag_lake: "Seefisch",
            tag_grilled: "Gegrillt",
            tag_healthy: "Gesund",
            tag_breakfast: "Frühstück",
            tag_sweet_spicy: "Süß & Scharf",
            tag_protein: "Hoher Proteingehalt",
            tag_eggs: "Eier",
            tag_light: "Leicht",
            tag_porridge: "Porridge",
            tag_sweet: "Süß",
            tag_kid_friendly: "Kinderfreundlich",
            tag_hearty: "Herzhaft",
            tag_international: "International",
            tag_crispy: "Knusprig",
            tag_whole: "Ganzer Fisch",
            tag_soup: "Suppe",
            tag_comfort: "Wohlfühlessen",
            tag_coffee: "Kaffee",
            tag_experience: "Erlebnis",
            tag_strong: "Stark",
            tag_classic: "Klassisch",
            tag_creamy: "Cremig",
            tag_popular: "Beliebt",
            tag_foamy: "Schaumig",
            tag_mild: "Mild",
            tag_chocolate: "Schokolade",
            tag_tea: "Tee",
            tag_variety: "Vielfalt",
            tag_relaxing: "Entspannend",
            tag_juice: "Saft",
            tag_drinks: "Getränke",
            tag_cold: "Kalt",
            tag_lamb: "Lamm",
            tag_premium: "Premium",
            tag_chicken: "Huhn",
            tag_lighter: "Leichtere Option",
            tag_steak: "Steak",
            tag_special_occasion: "Besondere Gelegenheit",
            tag_ribs: "Rippen",
            tag_slow_cooked: "Langsam Gekocht",
            tag_skewers: "Spieße",
            tag_lentils: "Linsen",
            tag_turmeric: "Kurkuma",
            tag_greens: "Grünzeug",
            tag_veggies: "Gemüse",
            tag_salad: "Salat",
            tag_refreshing: "Erfrischend",
            tag_curry: "Curry",
            tag_burger: "Burger"
        },

        // Chinese (中文)
        zh: {
            nav_home: "首页",
            nav_about: "关于我们",
            nav_services: "服务",
            nav_menu: "菜单",
            nav_reviews: "评价",
            nav_contact: "联系方式",
            hero_title: "Yeroke 咖啡厅和餐厅",
            hero_tagline: "正宗风味 · 当地热情 · 共享时刻",
            status_indicator: "营业中 · 晚上11:30关门",
            btn_view_menu: "查看菜单",
            btn_visit_us: "访问我们",
            about_title: "关于 Yeroke",
            about_subtitle: "体验埃塞俄比亚热情好客的核心",
            about_desc1: "Yeroke 咖啡厅和餐厅将埃塞俄比亚的正宗风味带到齐瓦伊市中心。我们专注于传统埃塞俄比亚美食、新鲜冲泡的咖啡和热情的款待，让每位客人都有宾至如归的感觉。",
            about_desc2: "我们的餐厅庆祝埃塞俄比亚丰富的咖啡文化，在提供现代浓缩咖啡饮品的同时提供传统咖啡仪式。无论您是探索齐瓦伊的游客还是当地居民，我们都提供干净、宽敞的环境，非常适合享用美食或放松身心喝咖啡。",
            feature_food: "传统埃塞俄比亚美食",
            feature_food_desc: "代代相传的正宗食谱",
            feature_coffee: "咖啡与早餐文化",
            feature_coffee_desc: "体验传统埃塞俄比亚咖啡仪式",
            feature_tourist: "适合游客的服务",
            feature_tourist_desc: "多语言菜单和乐于助人的员工为旅客服务",
            rating_text: "基于26条评价",
            location_title: "位置",
            location_text: "埃塞俄比亚齐瓦伊<br>靠近齐瓦伊湖<br>易于找到，适合游客的区域",
            hours_title: "营业时间",
            hours_text: "每日营业<br>晚上11:30关门",
            services_title: "我们的服务",
            services_subtitle: "多种享用美食的方式",
            service_dinein: "堂食",
            service_dinein_desc: "在我们干净、宽敞的餐厅中享受温馨的氛围和完整的餐桌服务。",
            service_drivethru: "驾车取餐",
            service_drivethru_desc: "无需下车即可享用快捷方便的餐点服务。",
            service_delivery: "送餐服务",
            service_delivery_desc: "新鲜餐点可送到您在齐瓦伊地区的家中、酒店或工作场所。",
            menu_title: "我们的菜单",
            menu_subtitle: "传统埃塞俄比亚美食及更多",
            currency_notice: "价格以 <span id='current-currency'>埃塞俄比亚比尔</span> 显示。使用选择器更改货币。",
            cat_traditional: "传统埃塞俄比亚",
            cat_fish: "鱼类和湖鲜",
            cat_breakfast: "早餐",
            cat_coffee: "咖啡厅和咖啡",
            cat_grills: "提布斯和烧烤",
            cat_vegetarian: "素食",
            item_tibs: "提布斯（牛肉）",
            item_tibs_desc: "用洋葱、辣椒和埃塞俄比亚香料炒制的牛肉",
            item_kitfo: "基特福",
            item_kitfo_desc: "用米特米塔调味并与阿伊布一起供应的碎牛肉",
            item_shiro: "特加比诺希罗",
            item_shiro_desc: "用贝尔贝尔和香料烹制的鹰嘴豆炖菜",
            item_doro: "多罗瓦特",
            item_doro_desc: "配煮鸡蛋的辣味鸡肉炖菜，与英杰拉一起供应",
            item_fish_gulash: "鱼古拉什",
            item_fish_gulash_desc: "来自齐瓦伊湖的新鲜鱼肉，配以浓郁的番茄炖菜",
            item_fish_fillet: "鱼排",
            item_fish_fillet_desc: "配柠檬和香草的烤鱼排",
            item_fish_tibs: "鱼提布斯",
            item_fish_tibs_desc: "用洋葱、辣椒和香料炒制的鱼",
            item_chechebsa: "切切布萨/查查布萨",
            item_chechebsa_desc: "配贝尔贝尔和蜂蜜的香料炸面包",
            item_foul: "富尔",
            item_foul_desc: "配面包供应的蚕豆炖菜",
            item_scrambled: "番茄炒蛋",
            item_scrambled_desc: "用新鲜番茄和洋葱炒制的鸡蛋",
            times_title: "热门时段",
            times_subtitle: "客人通常访问的时间（星期日示例）",
            sunday: "星期日",
            peak_lunch: "午餐高峰",
            peak_dinner: "晚餐高峰",
            legend_quiet: "安静",
            legend_busy: "繁忙",
            legend_peak: "高峰",
            reviews_title: "顾客评价",
            reviews_count: "基于26条评价",
            review_title1: "正宗的埃塞俄比亚体验",
            review_text1: "这里的食物很棒！我吃了多罗瓦特，调味恰到好处。咖啡仪式是我们访问齐瓦伊的亮点。",
            review_title2: "美味的鱼类菜肴",
            review_text2: "来自齐瓦伊湖的鱼新鲜美味。鱼古拉什是必尝之选。服务友好，但在高峰时段有点慢。",
            review_title3: "好咖啡，舒适的地方",
            review_text3: "我经常来这里参加咖啡会议。传统咖啡非常好，氛围轻松。非常适合商务和休闲访问。",
            contact_title: "找到我们",
            contact_subtitle: "访问我们在埃塞俄比亚齐瓦伊的餐厅",
            contact_address_title: "地址",
            contact_address: "Yeroke 咖啡厅和餐厅<br>埃塞俄比亚齐瓦伊<br>靠近齐瓦伊湖",
            contact_hours_title: "营业时间",
            contact_hours: "每日营业<br>晚上11:30关门",
            contact_phone_title: "电话",
            contact_phone_note: "(占位符 - 待更新)",
            contact_services_title: "服务",
            contact_services: "堂食 · 驾车取餐 · 送餐服务",
            contact_menu_qr: "菜单二维码",
            contact_scan_note: "扫描二维码查看菜单",
            btn_get_directions: "获取路线",
            you_are_here: "您在这里",
            map_note: "红色图钉标记我们的位置。点击'获取路线'进行导航。",
            footer_subtitle: "咖啡厅和餐厅 · 埃塞俄比亚齐瓦伊",
            footer_tagline: "正宗风味 · 当地热情 · 共享时刻",
            footer_hours: "营业时间",
            footer_hours_text: "每日营业<br>晚上11:30关门",
            footer_services: "服务",
            footer_contact: "联系方式",
            footer_location: "埃塞俄比亚齐瓦伊",
            footer_follow: "关注我们",
            footer_rights: "保留所有权利。",
            footer_credits: "为卓越的埃塞俄比亚餐饮体验而设计。",
            cat_traditional: "传统埃塞俄比亚",
            cat_fish: "鱼类和湖鲜",
            cat_breakfast: "早餐",
            cat_coffee: "咖啡厅和咖啡",
            cat_grills: "提布斯和烧烤",
            cat_vegetarian: "素食",

            // Traditional Ethiopian items
            item_tibs: "提布斯（牛肉）",
            item_tibs_desc: "用洋葱、辣椒和埃塞俄比亚香料炒制的牛肉",
            item_kitfo: "基特福",
            item_kitfo_desc: "用米特米塔调味并与阿伊布一起供应的碎牛肉",
            item_shiro: "特加比诺希罗",
            item_shiro_desc: "用贝尔贝尔和香料烹制的鹰嘴豆炖菜",
            item_doro: "多罗瓦特",
            item_doro_desc: "配煮鸡蛋的辣味鸡肉炖菜，与英杰拉一起供应",
            item_beyaynetu: "贝亚伊内图（混合拼盘）",
            item_beyaynetu_desc: "英杰拉上的各种素食炖菜",
            item_gored_gored: "戈雷德戈雷德",
            item_gored_gored_desc: "用米特米塔和香料调味的生牛肉块",

            // Fish & Lake Foods
            item_fish_gulash: "鱼古拉什",
            item_fish_gulash_desc: "来自齐瓦伊湖的新鲜鱼肉，配以浓郁的番茄炖菜",
            item_fish_fillet: "鱼排",
            item_fish_fillet_desc: "配柠檬和香草的烤鱼排",
            item_fish_tibs: "鱼提布斯",
            item_fish_tibs_desc: "用洋葱、辣椒和香料炒制的鱼",
            item_fried_fish: "炸全鱼",
            item_fried_fish_desc: "酥脆炸全鱼配侧酱",
            item_fish_soup: "鱼汤（阿萨肖尔巴）",
            item_fish_soup_desc: "丰盛的鱼汤配蔬菜和香料",

            // Breakfast items
            item_chechebsa: "切切布萨/查查布萨",
            item_chechebsa_desc: "配贝尔贝尔和蜂蜜的香料炸面包",
            item_foul: "富尔",
            item_foul_desc: "配面包供应的蚕豆炖菜",
            item_scrambled: "番茄炒蛋",
            item_scrambled_desc: "用新鲜番茄和洋葱炒制的鸡蛋",
            item_genfo: "根福（粥）",
            item_genfo_desc: "传统大麦粉粥配黄油",
            item_french_toast: "法式吐司",
            item_french_toast_desc: "面包蘸蛋液，油炸后配蜂蜜供应",
            item_breakfast_platter: "早餐拼盘",
            item_breakfast_platter_desc: "鸡蛋、香肠、豆类、番茄、蘑菇、吐司",
            item_pancakes: "煎饼",
            item_pancakes_desc: "蓬松煎饼配枫糖浆和黄油",

            // Cafe & Coffee items
            item_traditional_coffee: "传统咖啡（布纳）",
            item_traditional_coffee_desc: "正宗埃塞俄比亚咖啡仪式风格",
            item_espresso: "浓缩咖啡",
            item_espresso_desc: "浓烈浓缩咖啡",
            item_macchiato: "玛奇朵",
            item_macchiato_desc: "浓缩咖啡加少量蒸牛奶",
            item_cappuccino: "卡布奇诺",
            item_cappuccino_desc: "浓缩咖啡配蒸牛奶和奶泡",
            item_latte: "拿铁",
            item_latte_desc: "浓缩咖啡配大量蒸牛奶",
            item_mocha: "摩卡",
            item_mocha_desc: "巧克力味咖啡饮品",
            item_tea_selection: "茶选择",
            item_tea_selection_desc: "红茶、绿茶、草药茶和埃塞俄比亚香料茶",
            item_fresh_juices: "新鲜果汁",
            item_fresh_juices_desc: "橙汁、芒果、鳄梨、混合果汁",
            item_soft_drinks: "软饮料",
            item_soft_drinks_desc: "可口可乐、雪碧、芬达、美年达、水",

            // Tibs & Grills items
            item_lamb_tibs: "羊肉提布斯",
            item_lamb_tibs_desc: "用洋葱、辣椒和香料炒制的羊肉",
            item_chicken_tibs: "鸡肉提布斯",
            item_chicken_tibs_desc: "用蔬菜和香料炒制的鸡肉",
            item_mixed_grill: "混合烧烤拼盘",
            item_mixed_grill_desc: "供分享的各种烤肉",
            item_beef_steak: "烤牛排",
            item_beef_steak_desc: "嫩牛排配胡椒酱",
            item_lamb_chops: "烤羊排",
            item_lamb_chops_desc: "嫩羊排配薄荷酱",
            item_beef_ribs: "辣味牛肋骨",
            item_beef_ribs_desc: "慢炖辣味牛肋骨",
            item_chicken_skewers: "烤鸡肉串",
            item_chicken_skewers_desc: "腌鸡肉配蔬菜串",

            // Vegetarian items
            item_misir_wat: "米西尔瓦特",
            item_misir_wat_desc: "用贝尔贝尔烹制的辣味红扁豆炖菜",
            item_kik_alicha: "基克阿里查",
            item_kik_alicha_desc: "温和的黄豌豆炖菜配姜黄",
            item_gomen_wat: "戈门瓦特",
            item_gomen_wat_desc: "用香料和洋葱烹制的羽衣甘蓝",
            item_atkilt_wat: "阿特基尔特瓦特",
            item_atkilt_wat_desc: "卷心菜、胡萝卜和土豆炖菜",
            item_fasolia: "法索利亚",
            item_fasolia_desc: "番茄酱中的青豆和胡萝卜",
            item_timatim_fitfit: "蒂马蒂姆菲特菲特",
            item_timatim_fitfit_desc: "番茄沙拉配撕碎的英杰拉片",
            item_veg_curry: "蔬菜咖喱",
            item_veg_curry_desc: "混合蔬菜配椰子咖喱酱",
            item_veg_burger: "素食汉堡",
            item_veg_burger_desc: "豆类或蔬菜肉饼配薯条",

            // Tags (translate similar to English)
            tag_spicy: "辣",
            tag_meat: "肉类",
            tag_traditional: "传统",
            tag_raw_option: "生食选项",
            tag_special: "特色菜",
            tag_vegetarian: "素食",
            tag_signature: "招牌菜",
            tag_festive: "节日",
            tag_share: "分享盘",
            tag_raw: "生食",
            tag_local: "当地",
            tag_fresh: "新鲜",
            tag_lake: "湖鲜",
            tag_grilled: "烤制",
            tag_healthy: "健康",
            tag_breakfast: "早餐",
            tag_sweet_spicy: "甜辣",
            tag_protein: "高蛋白",
            tag_eggs: "鸡蛋",
            tag_light: "清淡",
            tag_porridge: "粥",
            tag_sweet: "甜",
            tag_kid_friendly: "适合儿童",
            tag_hearty: "丰盛",
            tag_international: "国际",
            tag_crispy: "酥脆",
            tag_whole: "整鱼",
            tag_soup: "汤",
            tag_comfort: "舒适食品",
            tag_coffee: "咖啡",
            tag_experience: "体验",
            tag_strong: "浓烈",
            tag_classic: "经典",
            tag_creamy: "奶油",
            tag_popular: "受欢迎",
            tag_foamy: "泡沫",
            tag_mild: "温和",
            tag_chocolate: "巧克力",
            tag_tea: "茶",
            tag_variety: "多样",
            tag_relaxing: "放松",
            tag_juice: "果汁",
            tag_drinks: "饮品",
            tag_cold: "冷",
            tag_lamb: "羊肉",
            tag_premium: "优质",
            tag_chicken: "鸡肉",
            tag_lighter: "清淡选项",
            tag_steak: "牛排",
            tag_special_occasion: "特殊场合",
            tag_ribs: "肋骨",
            tag_slow_cooked: "慢煮",
            tag_skewers: "串烧",
            tag_lentils: "扁豆",
            tag_turmeric: "姜黄",
            tag_greens: "青菜",
            tag_veggies: "蔬菜",
            tag_salad: "沙拉",
            tag_refreshing: "清爽",
            tag_curry: "咖喱",
            tag_burger: "汉堡"
        }

    };

    // Function to apply translations
    function applyTranslations(lang) {
        const elements = document.querySelectorAll('[data-translate]');

        elements.forEach(element => {
            const key = element.getAttribute('data-translate');

            if (translationData[lang] && translationData[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.value = translationData[lang][key];
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translationData[lang][key];
                } else {
                    // Check if translation contains HTML
                    if (translationData[lang][key].includes('<br>')) {
                        element.innerHTML = translationData[lang][key];
                    } else {
                        element.textContent = translationData[lang][key];
                    }
                }
            }
        });

        // Update current language in UI
        document.documentElement.setAttribute('lang', lang);

        // Store selected language in localStorage
        localStorage.setItem('yeroke-language', lang);
    }

    // Load saved language or default to English
    const savedLanguage = localStorage.getItem('yeroke-language') || 'en';

    // Set the select value
    if (languageSelect) {
        languageSelect.value = savedLanguage;
        applyTranslations(savedLanguage);

        // Add event listener for language change
        languageSelect.addEventListener('change', function () {
            const selectedLang = this.value;
            applyTranslations(selectedLang);
        });
    }
}

/* ========== CURRENCY CONVERSION SYSTEM ========== */
function initCurrencySystem() {
    const currencySelect = document.getElementById('currencySelect');

    // Exchange rates (as of example date - would be updated regularly in production)
    const exchangeRates = {
        ETB: 1,        // Ethiopian Birr (base)
        USD: 0.018,    // US Dollar
        EUR: 0.016,    // Euro
        GBP: 0.014,    // British Pound
        CNY: 0.13,     // Chinese Yuan
        SAR: 0.067,    // Saudi Riyal
        AED: 0.066     // UAE Dirham
    };

    // Currency symbols
    const currencySymbols = {
        ETB: 'ETB',
        USD: '$',
        EUR: '€',
        GBP: '£',
        CNY: '¥',
        SAR: 'SAR',
        AED: 'AED'
    };

    // Currency names for display
    const currencyNames = {
        ETB: 'Ethiopian Birr',
        USD: 'US Dollar',
        EUR: 'Euro',
        GBP: 'British Pound',
        CNY: 'Chinese Yuan',
        SAR: 'Saudi Riyal',
        AED: 'UAE Dirham'
    };

    // Function to convert and display prices
    function convertCurrency(targetCurrency) {
        const rate = exchangeRates[targetCurrency];
        const symbol = currencySymbols[targetCurrency];
        const name = currencyNames[targetCurrency];

        // Update all price elements
        const priceElements = document.querySelectorAll('.price');

        priceElements.forEach(element => {
            const basePrice = parseFloat(element.getAttribute('data-price'));
            if (!isNaN(basePrice) && rate) {
                const convertedPrice = basePrice * rate;

                // Format the price based on currency
                let formattedPrice;
                if (targetCurrency === 'ETB') {
                    formattedPrice = Math.round(convertedPrice);
                } else {
                    formattedPrice = convertedPrice.toFixed(2);
                }

                element.textContent = formattedPrice;
            }
        });

        // Update currency symbols
        const symbolElements = document.querySelectorAll('.currency-symbol');
        symbolElements.forEach(element => {
            element.textContent = symbol;
        });

        // Update current currency display
        const currentCurrencyElement = document.getElementById('current-currency');
        if (currentCurrencyElement) {
            currentCurrencyElement.textContent = targetCurrency;
        }

        // Store selected currency in localStorage
        localStorage.setItem('yeroke-currency', targetCurrency);
    }

    // Load saved currency or default to ETB
    const savedCurrency = localStorage.getItem('yeroke-currency') || 'ETB';

    // Set the select value
    if (currencySelect) {
        currencySelect.value = savedCurrency;
        convertCurrency(savedCurrency);

        // Add event listener for currency change
        currencySelect.addEventListener('change', function () {
            const selectedCurrency = this.value;
            convertCurrency(selectedCurrency);
        });
    }
}

/* ========== SMOOTH SCROLLING ========== */
function initSmoothScrolling() {
    // Select all links with hashes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate position
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;

                // Scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ========== STATUS INDICATOR ========== */
function initStatusIndicator() {
    const statusElement = document.querySelector('.status-indicator');

    if (statusElement) {
        // Simple implementation - in a real app, you would check actual opening hours
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        // Restaurant closes at 11:30 PM (23:30)
        const isOpen = currentHour < 23 || (currentHour === 23 && currentMinute <= 30);

        if (isOpen) {
            statusElement.classList.add('open');
            statusElement.classList.remove('closed');
        } else {
            statusElement.classList.remove('open');
            statusElement.classList.add('closed');
            statusElement.innerHTML = '<i class="fas fa-circle"></i> Closed · Opens 6:00 AM';
        }
    }
}

/* ========== SCROLL ANIMATIONS ========== */
function initScrollAnimations() {
    // Simple fade-in animation for elements
    const animatedElements = document.querySelectorAll('.service-card, .feature, .review-card, .menu-item');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* ========== MENU ITEM DROPDOWN SYSTEM ========== */
function initMenuDropdown() {
    const menuItems = document.querySelectorAll('.menu-item');
    const itemToggles = document.querySelectorAll('.item-toggle');

    // Close all details except the one with the given ID
    function closeAllDetails(exceptId = null) {
        const allDetails = document.querySelectorAll('.item-details');
        const allMenuItems = document.querySelectorAll('.menu-item');
        const allToggles = document.querySelectorAll('.item-toggle');

        allDetails.forEach(detail => {
            if (exceptId && detail.id === exceptId) return;
            detail.classList.remove('active');
            detail.style.maxHeight = '0';
        });

        allMenuItems.forEach(item => {
            item.classList.remove('active-item');
        });

        allToggles.forEach(toggle => {
            toggle.classList.remove('active');
            toggle.innerHTML = '<i class="fas fa-chevron-down"></i>';
        });
    }

    // Open specific details
    function openDetails(detailsId, menuItem, toggleBtn) {
        const detailsElement = document.getElementById(detailsId);
        if (!detailsElement) return;

        // Close all other details first
        closeAllDetails(detailsId);

        // Open this one
        detailsElement.classList.add('active');
        menuItem.classList.add('active-item');
        toggleBtn.classList.add('active');
        toggleBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';

        // Set max-height for smooth animation
        const content = detailsElement.querySelector('.item-details-content');
        if (content) {
            detailsElement.style.maxHeight = content.scrollHeight + 100 + 'px';
        } else {
            detailsElement.style.maxHeight = '500px';
        }

        // Scroll to the item if it's not fully visible
        setTimeout(() => {
            const itemRect = menuItem.getBoundingClientRect();
            const isVisible = (
                itemRect.top >= 0 &&
                itemRect.left >= 0 &&
                itemRect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                itemRect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );

            if (!isVisible) {
                menuItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    }

    // Add click event to each menu item
    menuItems.forEach(item => {
        const itemName = item.getAttribute('data-item');
        const toggleBtn = item.querySelector('.item-toggle');
        const detailsId = `details-${itemName}`;

        // Click on the entire menu item
        item.addEventListener('click', function (e) {
            // Don't trigger if clicking on price or toggle button
            if (e.target.closest('.item-price') || e.target.closest('.item-toggle')) {
                return;
            }

            const detailsElement = document.getElementById(detailsId);
            if (detailsElement && detailsElement.classList.contains('active')) {
                closeAllDetails();
            } else {
                openDetails(detailsId, item, toggleBtn);
            }
        });

        // Click on the toggle button
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function (e) {
                e.stopPropagation(); // Prevent triggering the item click

                const detailsElement = document.getElementById(detailsId);
                if (detailsElement && detailsElement.classList.contains('active')) {
                    closeAllDetails();
                } else {
                    openDetails(detailsId, item, toggleBtn);
                }
            });
        }
    });

    // Close details when clicking elsewhere
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.menu-item') && !e.target.closest('.item-details')) {
            closeAllDetails();
        }
    });

    // Close details when switching categories
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            setTimeout(() => {
                closeAllDetails();
            }, 300);
        });
    });
}

// Add this function call to the DOMContentLoaded event
// Update the init function in script.js to include:
function initMenuCategory() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons and categories
            categoryBtns.forEach(b => b.classList.remove('active'));
            menuCategories.forEach(cat => cat.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Show corresponding category
            const category = this.getAttribute('data-category');
            const targetCategory = document.getElementById(`category-${category}`);

            if (targetCategory) {
                targetCategory.classList.add('active');
            }
        });
    });

    // Initialize the dropdown system
    initMenuDropdown();
}

// Function to apply translations
function applyTranslations(lang) {
    const elements = document.querySelectorAll('[data-translate]');

    elements.forEach(element => {
        const key = element.getAttribute('data-translate');

        if (translationData[lang] && translationData[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = translationData[lang][key];
            } else if (element.tagName === 'OPTION') {
                element.textContent = translationData[lang][key];
            } else {
                // Check if translation contains HTML
                if (translationData[lang][key].includes('<br>')) {
                    element.innerHTML = translationData[lang][key];
                } else {
                    element.textContent = translationData[lang][key];
                }
            }
        }
    });

    // Also translate alt attributes
    const altElements = document.querySelectorAll('[data-translate-alt]');
    altElements.forEach(element => {
        const key = element.getAttribute('data-translate-alt');
        if (translationData[lang] && translationData[lang][key]) {
            element.setAttribute('alt', translationData[lang][key]);
        }
    });

    // Update current language in UI
    document.documentElement.setAttribute('lang', lang);

    // Store selected language in localStorage
    localStorage.setItem('yeroke-language', lang);
}

// Load saved language or default to English
const savedLanguage = localStorage.getItem('yeroke-language') || 'en';

// Set the select value
if (languageSelect) {
    languageSelect.value = savedLanguage;
    applyTranslations(savedLanguage);

    // Add event listener for language change
    languageSelect.addEventListener('change', function () {
        const selectedLang = this.value;
        applyTranslations(selectedLang);
    });
}

function orderBounce(btn) {
    btn.classList.remove("bounce");
    void btn.offsetWidth; // reset animation
    btn.classList.add("bounce");

    // Get the item name from the ancestor menu-item
    // The button is inside .item-tags which is inside .item-full-desc which is inside .item-details-content which is inside .item-details
    const itemDetails = btn.closest('.item-details');
    if (itemDetails) {
        const itemId = itemDetails.id.replace('details-', '');
        const foodSelect = document.getElementById('foodSelect');
        if (foodSelect) {
            // Find option with specific value
            const optionToSelect = Array.from(foodSelect.options).find(opt => opt.getAttribute('data-item-id') === itemId);
            if (optionToSelect) {
                foodSelect.value = optionToSelect.value;
            }
        }
    }

    // Scroll to order form
    const orderSection = document.getElementById('order');
    if (orderSection) {
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        window.scrollTo({
            top: orderSection.offsetTop - headerHeight,
            behavior: 'smooth'
        });
    }
}

// Order Form System
function initOrderForm() {
    const foodSelect = document.getElementById('foodSelect');
    const orderForm = document.getElementById('orderForm');

    function populateFoodDropdown() {
        if (!foodSelect) return;

        // Clear existing options except placeholder
        const placeholder = foodSelect.options[0];
        foodSelect.innerHTML = '';
        foodSelect.appendChild(placeholder);

        // Find all menu items
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            const name = item.querySelector('.item-name').textContent.trim();
            const price = item.querySelector('.price').textContent.trim();
            const currency = item.querySelector('.currency-symbol').textContent.trim();
            const itemId = item.getAttribute('data-item');

            const option = document.createElement('option');
            option.value = `${name} (${price} ${currency})`;
            option.textContent = `${name} - ${price} ${currency}`;
            option.setAttribute('data-item-id', itemId);
            foodSelect.appendChild(option);
        });
    }

    // Initial population
    populateFoodDropdown();

    // Re-populate on language or currency change (by listening to the selectors)
    const langSelect = document.getElementById('languageSelect');
    const currSelect = document.getElementById('currencySelect');

    if (langSelect) langSelect.addEventListener('change', () => setTimeout(populateFoodDropdown, 100));
    if (currSelect) currSelect.addEventListener('change', () => setTimeout(populateFoodDropdown, 100));

    // Handle form submission
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('orderName').value;
            const food = foodSelect.value;

            alert(`Thank you, ${name}! Your order for ${food} has been placed. We will contact you shortly for delivery. Payment will be collected on arrival.`);

            this.reset();
        });
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Existing initializations might be here, adding ours
    initOrderForm();
});
