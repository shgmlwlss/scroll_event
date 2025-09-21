document.addEventListener("DOMContentLoaded", () => {
  gsap.to(".box_g", {
    x: 200,
    rotation: 1000,
    scale: 1.2,
    duration: 2.2,
    ease: "bounce.out",
  }); /* 응용 */
  gsap.to(".box_p", { rotation: -360, x: -200, duration: 1 }); /* 기본 */

  const box_b = document.querySelector(".box_b");
  box_b.addEventListener("mouseenter", () => {
    gsap.to(".box_b", {
      scale: 1.4,
      x: 200,
      rotation: 200,
      ease: "power3.in" /* power1.inOut => 속도의 곡선의 강도 / inOut => 처음과 끝이 모두 부드럽게 / 서서히 시작하고 중간에 빨라지고 다시 서서히 멈추는  */,
      /* easing 이름	설명
        linear	일정한 속도, 시작~끝까지 속도 동일
        power1.inOut	자연스러운 가감속, 부드러운 시작과 끝
        power4.out	빠르게 시작해서 천천히 멈춤 (쓱- 하고 멈춤)
        bounce.out	마지막에 튕기듯 멈춤
        elastic.out	스프링처럼 튀어오름
        back.inOut	약간 뒤로 갔다가 앞으로 감 */
      duration: 0.3,
    });
  });

  box_b.addEventListener("mouseleave", () => {
    gsap.to(".box_b", { scale: 1, duration: 0.3 });
  });

  gsap.to(".box_y", {
    y: -30,
    repeat: -1 /* 무한 반복 */,
    yoyo: true /* 반복할 때마다 애니메이션 돌림 */,
    duration: 0.2,
    ease: "power2.inOut",
  });

  const tl = gsap.timeline({ repeat: -1 });
  tl.to(".box_dark", { y: -30, duration: 0.3, ease: "power3.inOut" });
  tl.to(".box_dark", { y: 30, duration: 0.3, ease: "power3.inOut" });
  tl.to(".box_dark", { y: -30, duration: 0.3, ease: "power3.inOut" });
  /* timeline을 써서 y의 위치를 조절할 수 있다. */
}); // js end
