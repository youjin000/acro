//2차메뉴
$(".gnb > li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle();
});

//mgnb
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" }, 500);
});
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" }, 500);
});

//search
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});

//visual
const visual_list = new Swiper(".visual_list", {
    effect: "fade",
    loop: true,
    navigation: { //슬라이드 방향버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", // 이전 슬라이드
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction", //버튼 종류 설정 'bullets'/ 'fraction'/'progressbar'
        clickable: true, //버튼 클릭 여부
    },
});

//brand
const brand_txt_list = new Swiper(".brand_txt_list", {
    loop: true,
    effect: "fade",
    fadeEffect: { //배경이 투명할 경우 안겹치게하는 속성
        crossFade: true
    },
    autoplay: { // 자동슬라이드
        delay: 2500, // 2.5초 대기시간 시간변경가능
        disableOnInteraction: false,
    }, /* 슬라이드 연결되어있을 때는 오토플레이 한 곳에만 준다 */

});

const brand_img_list = new Swiper(".brand_img_list", {
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        type: "bullets", //버튼 종류 설정 'bullets'/ 'fraction'/'progressbar'
        clickable: true, //버튼 클릭 여부
    },
});

//슬라이드 연결
brand_txt_list.controller.control = brand_img_list
brand_img_list.controller.control = brand_txt_list

//info
const info_list = new Swiper(".info_list", {
    slidesPerView: 1, /* 기준점 모바일 */
    breakpoints: {
        750: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 3,
        },
    },
    loop: true,
    centeredSlides: true,
    navigation: {
        nextEl: ".info-next",
        prevEl: ".info-prev",
    },
});

/* gallery */
$(".gallery ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
});