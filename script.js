$(function () {
    $('.carousel').slick({
        dots: true,
        infinite: true,
        speed: 500,
        fade: true,
        cssEase: 'linear'
    });
    $('#nav-about').on('mouseover', function () {
        $(this).animate({
            opacity: 0.5,
        });
    });
    $('#nav-works').on('mouseover', function () {
        $(this).animate({
            opacity: 0.5,
        });
    });
    $('#nav-about').on('mouseout', function () {
        $(this).animate({
            opacity: 1.0,
        });
    });
    $('#nav-works').on('mouseout', function () {
        $(this).animate({
            opacity: 1.0,
        });
    });
    // TOPへ戻るボタン
    window.onscroll = function () { scrollFunction() };

    function scrollFunction() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            $('#scrollToTopBtn').fadeIn();
        } else {
            $('#scrollToTopBtn').fadeOut();
        }
    }

    window.scrollToTop = function () {
        $('html, body').animate({ scrollTop: 0 }, 'fast');
    }
    $('a[href^="#"]').click(function (e) {
        e.preventDefault(); // デフォルトのジャンプ動作を無効化
        var target = $(this.hash === "#" || this.hash === "" ? 'html' : this.hash);
        $('html, body').animate(
            { scrollTop: target.offset().top },
            600, // ← 600ミリ秒（0.6秒）でスクロール
            'swing' // ← イージング
        );
    });
    $(window).on('scroll', function () {
        $(window).scrollTop(); {
            var scroll = $(window).scrollTop();
            console.log('現在のスクロール量: ' + scroll + 'px');
        }

        // 画面の高さ
        var windowHeight = $(window).height();
        console.log('画面の高さ: ' + windowHeight + 'px');

        $('section.fade-in').each(function () {
            // この要素のページ先頭からの距離
            var sectionTop = $(this).offset().top;

            // 条件: スクロール量がこの要素の位置 - 画面高さ + 100px を超えたら
            if (scroll > sectionTop - windowHeight + 100) {
                $(this).addClass('active');
            }
        });
    });
    $('.inview_re').on('inview', function (event, isInView) {
        if (isInView) {
            $(this).addClass('is-show');
        } else {
            $(this).removeClass('is-show');
        }
    });
    // 画像をクリックしたらモーダルを表示
    $('.item img').on('click', function () {
        var imgSrc = $(this).attr('src');
        $('.big-img').attr('src', imgSrc);
        $('.modal').fadeIn();
    });

    // ×ボタンで閉じる
    $('.close-btn').on('click', function () {
        $('.modal').fadeOut();
    });

    // 背景クリックでも閉じる
    $('.modal').on('click', function (e) {
        if (!$(e.target).closest('.big-img').length) {
            $('.modal').fadeOut();
        }
    });
});
