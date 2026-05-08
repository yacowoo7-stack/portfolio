$(document).ready(function () {
    // 1. T_gallery 안의 이미지를 클릭하면
    $('.T_gallery img').click(function () {
        var src = $(this).attr('src'); // 클릭한 이미지 경로 가져오기

        $('#popupImg').attr('src', src); // 팝업 이미지에 넣기
        $('#imagePopup').fadeIn(); // 팝업 나타나기 (CSS에서 display:none 상태여야 함)
        $('body').css('overflow', 'hidden'); // 스크롤 금지
    });

    // 2. 팝업창(배경 포함) 누르면 닫기
    $('#imagePopup').click(function () {
        $(this).fadeOut();
        $('body').css('overflow', 'auto'); // 스크롤 다시 허용
    });
    $('.gallery-collection li').each(function (index, el) {
        $(el).mouseenter(function () {
            $(this).find('video')[0].play()
        })
        $(el).mouseleave(function () {
            $(this).find('video')[0].pause()
            $(this).find('video')[0].currentTime = 0
        })
        $(el).click(function () {
            const title = $(this).find('h3').text()
            const text = $(this).find('p').text()
            const videolink = $(this).find('video').attr('src')
            $('.popup').find('h2').text(title)
            $('.popup').find('p').text(text)
            $('.popup').find('video').attr('src', videolink)

            $('.popup').addClass('on')
            $('.popup').find('video')[0].play()
        })
    })
    $('.popup button').click(function () {
        $('.popup').removeClass('on')
    })
    // 1. T_gallery 팝업 기능
    $('.T_gallery img').click(function () {
        var src = $(this).attr('src');
        $('#popupImg').attr('src', src);
        $('#imagePopup').fadeIn();
        $('body').css('overflow', 'hidden');
    });

    $('#imagePopup').click(function () {
        $(this).fadeOut();
        $('body').css('overflow', 'auto');
    });

    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
        }
    });
    //  header ul li를 클릭했을 때 할 일
    $('header ul li').click(function () {
        $(this).addClass('on').siblings().removeClass('on')
        let idx = $(this).index()
        let sd = $('.main section').eq(idx).offset().top - 87
        $('html, body').animate({
            scrollTop: sd
        })
    })

    //  WINDOW 스크롤 했을 때
    $(window).scroll(function () {
        $('.main section').each(function () {
            if ($(this).offset().top - 114 <= $(window).scrollTop() + 114) {
                let idx = $(this).index()
                $('header ul li').removeClass('on')
                $('header ul li').eq(idx).addClass('on')

            }
        })
    })
});