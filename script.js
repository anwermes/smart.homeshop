
// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // زر العودة للأعلى
    const backToTopButton = document.createElement('div');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTopButton);

    // إظهار/إخفاء زر العودة للأعلى عند التمرير
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    // التمرير للأعلى عند النقر على الزر
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // تسليط الضوء على القسم الحالي في شريط التنقل
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // التمرير السلس عند النقر على روابط التنقل
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // التحقق إذا كان الرابط يؤدي إلى صفحة خارجية
            const href = this.getAttribute('href');
            if (href.includes('.html')) {
                // السماح بالانتقال إلى الصفحة الخارجية
                return;
            }
            
            e.preventDefault();
            const targetId = this.getAttribute('href').slice(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: 'smooth'
                });

                // إغلاق القائمة في الشاشات الصغيرة
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');

                if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    });

    // إضافة تأثير عند المرور على بطاقات المنتجات
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // معالجة أزرار "أضف للسلة"
    const addToCartButtons = document.querySelectorAll('.product-card .btn-primary');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // حفظ النص الأصلي للزر
            const originalText = this.innerHTML;

            // تغيير نص الزر وإضافة تأثير
            this.innerHTML = '<i class="fas fa-check"></i> تمت الإضافة';
            this.classList.remove('btn-primary');
            this.classList.add('btn-success');

            // إرجاع الزر إلى حالته الأصلية بعد ثانيتين
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('btn-success');
                this.classList.add('btn-primary');
            }, 2000);

            // إظهار إشعار بسيط
            showNotification('تمت إضافة المنتج إلى السلة بنجاح!');
        });
    });

    // دالة لعرض الإشعارات
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;

        // إضافة الإشعار للصفحة
        document.body.appendChild(notification);

        // إظهار الإشعار
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        // إخفاء الإشعار بعد 3 ثوانٍ
        setTimeout(() => {
            notification.classList.remove('show');

            // إزالة الإشعار من الصفحة بعد انتهاء التأثير
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // إضافة تنسيقات الإشعارات ديناميكياً
    const notificationStyles = document.createElement('style');
    notificationStyles.innerHTML = `
        .notification {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(-100px);
            background-color: var(--success-color);
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            opacity: 0;
            transition: all 0.3s ease;
        }

        .notification.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
    `;
    document.head.appendChild(notificationStyles);
});
