window.addEventListener('DOMContentLoaded', () => {

const swiper = new Swiper('.image-swiper', {
    direction: 'vertical', // 또는 'horizontal'
    slidesPerView: 3,
    centeredSlides: true,
    initialSlide: 1,
    loop: false,
    spaceBetween: 20,
    mousewheel: true,
    speed: 600,
  });


  // 섹션 배열
  const sections = [
    document.querySelector('.about'),
    document.querySelector('.section01'),
    document.querySelector('.section02'),
    document.querySelector('.section03')
  ];

  let currentIndex = 0;
  let isScrolling = false;

  // 섹션 이동 함수
  function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    isScrolling = true;
    sections[index].scrollIntoView({ behavior: 'smooth' });
    currentIndex = index;
    setTimeout(() => {
      isScrolling = false;
    }, 1500);
  }

  // 휠 스크롤 제어
  window.addEventListener('wheel', (e) => {
    if (document.documentElement.classList.contains('scroll-block')) {
      e.preventDefault();
      return;
    }
    if (isScrolling) {
      e.preventDefault();
      return;
    }

    if (e.deltaY > 0 && currentIndex < sections.length - 1) {
      e.preventDefault();
      scrollToSection(currentIndex + 1);
    } else if (e.deltaY < 0 && currentIndex > 0) {
      e.preventDefault();
      scrollToSection(currentIndex - 1);
    }
  }, { passive: false });

  // 플러그인 등록 (GSAP)
  gsap.registerPlugin(ScrambleTextPlugin);

  // 스크램블 애니메이션 시작 함수
function startScramble() {
  const st = new SplitType('.scramble', {
    types: 'chars',
    charClass: 'char'
  });

  const totalChars = st.chars.length;

  st.chars.forEach((char, i) => {
    char.dataset.orig = char.textContent;

    const startDelay = 0;  // 동시에 시작
    // revealDelay 글자 인덱스에 따라 다르게 줘서 각각 따로 끝나도록
    const revealDelay = 0.2 + (i / totalChars) * 1.5; 

    gsap.to(char, {
      delay: startDelay,
      duration: 3.5,
      scrambleText: {
        text: char.dataset.orig,
        chars: 'upperAndLowerCase',
        revealDelay: revealDelay,
      },
      ease: 'power2.out'
    });
  });
}


 
  // 스크램블 애니메이션 실행
  startScramble();

});
