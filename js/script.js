//메뉴 스와이퍼

let nav_swiper = new Swiper("#gnb",{
    wrapperClass:"menu",
    slideClass:"li",
    slidesPerView:4,
});
    



//전체영역 스와이퍼 적용
let main_swiper = new Swiper("#wrap",{
    wrapperClass : "container",
    slideClass : "sec",
    direction: "vertical",
    mousewheel: true,
    speed: 800,
    thumbs:{
        swiper:nav_swiper,
        slideThumbActiveClass:"active",
    },
    pagination:{
        el:".pager",
        bulletActiveClass:"active",
        clickable:true
    },
    navigation:{
        prevEl:".up",
        nextEl:".down",
        disabledClass:"hide"
    }

});