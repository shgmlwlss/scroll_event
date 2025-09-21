document.addEventListener("DOMContentLoaded", () => {
  gsap.to("#svg_1", {
    x: 100,
    rotation: 360,
    duration: 0.8,
    ease: "bounce.out",
  });

  gsap.to("#svg_2", {
    x: 500,
    rotation: 720,
    duration: 2,
    ease: "elastic.out",
  });

  gsap.to("#svg_3", {
    x: 800,
    y: 100,
    rotation: 720,
    duration: 2,
    ease: "elastic.out",
  });

  gsap.to("#svg_4", {
    x: 200,
    y: 20,
    rotation: 360,
    duration: 0.8,
    ease: "bounce.out",
  });

  gsap.to("#svg_5", {
    x: 600,
    y: -20,
    rotation: 720,
    duration: 2,
    ease: " power1.inOut",
  });

  gsap.to("#svg_6", {
    x: 1000,
    y: -50,
    rotation: 720,
    duration: 2,
    ease: "back.inOut",
  });

  /* 이미지 스크롤 */
  const scroll_img = document.querySelectorAll("#img_container img");
  const max_scroll = 350; /* 스크롤을 최대 350px 까지 계산하겠다 */

  window.addEventListener("scroll", () => {
    let scrollY = window.scrollY; /* 현재 스크롤한 높이를 가져와서 저장 */
    if (scrollY > max_scroll)
      scrollY = max_scroll; /* 350보다 작음녀 350으로 고정함 */
    if (scrollY < 0) scrollY = 0; /* 0보다 작아지면 0으로 고저앟고 */

    scroll_img.forEach((img, idx) => {
      const minsScale =
        0.1 +
        idx *
          0.06; /* 이미지마다 줄어드는 정도를 정함. 첫번째 이미지느 ㄴ0.1, 두번쨰는 0.16 */
      const scale =
        1 -
        (scrollY / max_scroll) *
          (1 -
            minsScale); /* 현재 스크롤에 따라서 이미지의 크기를 계산하는 공식. scale 1이 원래 크기, 스크롤이 최대 350이면 minscaledl ehldjqjfla  */
      /* 현재값 = 시작값 + (끝값 - 시작값) * 진행도 =>  현재 scale = 끝값(1) - 진행도 * 줄어드는 범위(1 - 최소값)*/
      img.style.transform = `scale(${scale})`;
    });
  });
}); //js end
