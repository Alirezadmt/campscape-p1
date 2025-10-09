// destination_advanced.js - نسخه حرفه‌ای با انیمیشن و پارالکس

document.addEventListener('DOMContentLoaded', () => {
    const destinations = [
        {title: 'The Stuga', price: 36, category: 'cabin', img: '/images/image1.jpg'},
        {title: 'Tiny Cabin in the mountains', price: 39, category: 'cabin', img: '/images/image2.jpg'},
        {title: 'Dragonfly Tiny Cabin', price: 42, category: 'cabin', img: '/images/image3.jpg'},
        {title: 'Luxury Tiny Beach Cabin', price: 62, category: 'luxury', img: '/images/image8.jpg'},
        {title: 'Trickle Creek Ranch', price: 50, category: 'luxury', img: '/images/image4.jpg'},
        {title: 'Barrier island elevated tent', price: 40, category: 'tent', img: '/images/image10.jpg'},
        {title: 'The Tree House', price: 33, category: 'cabin', img: '/images/image11.jpg'},
        {title: 'Red Lifeguard Stand', price: 61, category: 'tent', img: '/images/image12.jpg'}
    ];

    const destinationGrid = document.getElementById('destinationGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let currentItems = 4;

    function renderDestinations(filter = 'all') {
        destinationGrid.innerHTML = '';
        const filtered = filter === 'all' ? destinations : destinations.filter(d => d.category === filter);
        const itemsToShow = filtered.slice(0, currentItems);

        itemsToShow.forEach(dest => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <img src="${dest.img}" alt="${dest.title}">
                <div class="card-price">$${dest.price}/night</div>
                <div class="card-like">&#10084;</div>
                <div class="card-content">
                    <h3>${dest.title}</h3>
                    <a href="#" class="btn-card">Read More</a>
                </div>
            `;
            destinationGrid.appendChild(card);
            setTimeout(() => card.classList.add('show'), 100); // fade in animation
        });

        if (itemsToShow.length >= filtered.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-block';
        }

        addLikeEvents();
        addScrollAnimation();
    }

    function addLikeEvents() {
        const likes = document.querySelectorAll('.card-like');
        likes.forEach(like => {
            like.addEventListener('click', () => {
                like.classList.toggle('liked');
            });
        });
    }

    function addScrollAnimation() {
        const cards = document.querySelectorAll('.card');
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, {threshold: 0.1});

        cards.forEach(card => observer.observe(card));
    }

    loadMoreBtn.addEventListener('click', () => {
        currentItems += 4;
        const activeFilter = document.querySelector('.filter-btn.active').dataset.category;
        renderDestinations(activeFilter);
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentItems = 4;
            renderDestinations(btn.dataset.category);
        });
    });

    // پارالکس ساده برای هِرو
    const hero = document.querySelector('header');
    window.addEventListener('scroll', () => {
        let offset = window.pageYOffset;
        hero.style.backgroundPositionY = offset * 0.5 + 'px';
    });

    renderDestinations();
});