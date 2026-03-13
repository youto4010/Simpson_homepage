document.addEventListener('DOMContentLoaded', () => {
    const navOverlay = document.getElementById('navOverlay');
    const openMenuBtn = document.getElementById('openMenu');
    const closeMenuBtn = document.getElementById('closeMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // メニューを開く
    openMenuBtn.addEventListener('click', () => {
        navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // 背景スクロール禁止
    });

    // メニューを閉じる
    const closeMenu = () => {
        navOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // スクロール再開
    };

    closeMenuBtn.addEventListener('click', closeMenu);

    // リンククリック時にメニューを閉じ、スムーズにスクロール
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // ページ内リンクの場合のみスムーススクロールを実行
            if (href.startsWith('#')) {
                e.preventDefault();
                closeMenu();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });


    /* --- お問い合わせフォーム・バリデーション（追加） --- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            let hasError = false;
            const requiredGroups = document.querySelectorAll('[data-required]');

            requiredGroups.forEach(group => {
                const input = group.querySelector('input, textarea');
                if (!input.value.trim()) {
                    group.classList.add('error');
                    hasError = true;
                } else {
                    group.classList.remove('error');
                    // メール形式の簡易チェック
                    if (input.type === 'email' && !input.value.includes('@')) {
                        group.classList.add('error');
                        hasError = true;
                    }
                }
            });

            if (hasError) {
                e.preventDefault();
                // 最初のエラー箇所までスクロール
                const firstError = document.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }
});
