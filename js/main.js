// JavaScript Document
const swiper = new Swiper(".swiper",{
    loop: true,
    effect: "fade",
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },
    pagination: {
        type: "bullets"
    }
});


/*セクションフェードイン(繰り返し設定)*/
$(function() {
    $(".fadein").on("inview", function(event, isInView) {
        if (isInView) {
            $(this).stop().addClass("inview");
            } else {
            $(this).stop().removeClass("inview");
            }
    });
});

// NEWS
$(function () {

  const defaultNum = 3;
  const addNum = 3;

  $(".news-container").each(function () {

    const $container = $(this);
    const $items = $container.find(".news-item");
    const totalNum = $items.length;
    const $btn = $container.find(".btn-m-toggle");

    let currentNum = defaultNum;
    let isOpen = false;

    // 初期表示
    $items.hide();
    $items.slice(0, currentNum).show();

    // ボタンクリック
    $btn.on("click", function () {

      if (!isOpen) {

        currentNum = Math.min(currentNum + addNum, totalNum);
        $items.slice(0, currentNum).show();

        if (currentNum >= totalNum) {
          isOpen = true;
          $btn.text("とじる");
        }

      } else {

        currentNum = defaultNum;
        $items.hide();
        $items.slice(0, currentNum).show();

        isOpen = false;
        $btn.text("もっとみる");
      }

    });

    
  });

});