(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.nav-bar').addClass('sticky-top');
        } else {
            $('.nav-bar').removeClass('sticky-top');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 24,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            }
        }
    });
    
})(jQuery);
document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById('dynamicModal');
    const modalContent = document.getElementById('modal-content-area');
    const mainWrapper = document.getElementById('main-content');
    const closeBtn = document.querySelector('.close-btn');

    // 1. Tự động bắt sự kiện Click cho TẤT CẢ thẻ có class .property-item
    document.querySelectorAll('.property-item').forEach(item => {
        item.style.cursor = "pointer"; // Hiển thị ngón tay khi rê vào
        
        item.addEventListener('click', function() {
            // Lấy dữ liệu từ thẻ vừa click
            const imgSrc = this.querySelector('img').src;
            const price = this.querySelector('h5').innerText;
            const title = this.querySelector('a.h5').innerText;
            const address = this.querySelector('p').innerHTML;
            const features = this.querySelector('.border-top').innerHTML;

            // Đổ dữ liệu vào Modal
            modalContent.innerHTML = `
                <img src="${imgSrc}" class="img-fluid rounded mb-4" style="width:100%; max-height:350px; object-fit:cover;">
                <h2 class="text-primary mb-2">${price}</h2>
                <h3 class="mb-3">${title}</h3>
                <div class="mb-4">${address}</div>
                <div class="d-flex border-top border-bottom py-3 mb-4">
                    ${features}
                </div>
                <h5>Mô tả chi tiết</h5>
                <p>Thông tin này được lấy tự động cho tất cả các phân đoạn có cùng class. Bạn có thể bổ sung thêm mô tả dài ở đây để kiểm tra tính năng cuộn của bảng thông tin này.</p>
                <p>Vingroup luôn mang đến những không gian sống đẳng cấp nhất...</p>
                <div style="height: 200px; background: #f8f9fa; display: flex; align-items: center; justify-content: center;" class="rounded">
                    [Bản đồ vị trí giả lập]
                </div>
                <button class="btn btn-primary w-100 py-3 mt-4">GỬI YÊU CẦU TƯ VẤN</button>
            `;

            // Hiển thị và làm mờ
            modal.style.display = 'flex';
            mainWrapper.classList.add('is-blurred');
            document.body.classList.add('no-scroll');
        });
    });

    // 2. Đóng Modal
    function closeModal() {
        modal.style.display = 'none';
        mainWrapper.classList.remove('is-blurred');
        document.body.classList.remove('no-scroll');
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
});
let currentCategory = 'all';

function setCategory(cat, element) {
    // Đổi trạng thái Active của nút
    document.querySelectorAll('.nav-pills .btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    
    currentCategory = cat;
    filterProperties(); // Chạy lại bộ lọc khi đổi Tab
}

function filterProperties() {
    const keyword = document.getElementById('keywordInput').value.toLowerCase();
    const type = document.getElementById('typeSelect').value;
    const location = document.getElementById('locationSelect').value;
    const cards = document.querySelectorAll('.property-card');

    cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        const pType = card.getAttribute('data-type');
        const pLoc = card.getAttribute('data-location');
        const pCat = card.getAttribute('data-category');

        // Điều kiện 1: Theo Tab (All / Sell / Rent)
        const matchCategory = (currentCategory === 'all' || pCat === currentCategory);
        
        // Điều kiện 2: Theo Tên
        const matchKeyword = name.includes(keyword);
        
        // Điều kiện 3: Theo Kiểu nhà
        const matchType = (type === 'all' || pType === type);
        
        // Điều kiện 4: Theo Khu vực
        const matchLocation = (location === 'all' || pLoc === location);

        // Hiển thị nếu thỏa mãn TẤT CẢ điều kiện
        if (matchCategory && matchKeyword && matchType && matchLocation) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}