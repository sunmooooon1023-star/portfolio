window.addEventListener('DOMContentLoaded', () => {

    // 섹션 배열
  const sections = [
    document.querySelector('.about'),
    document.querySelector('.section01'),
    document.querySelector('.section02'),
    document.querySelector('.section03')
  ];

  let currentIndex = 0;
  let isScrolling = false;
  let scrambleStarted = false;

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
});


// 플러그인 등록
gsap.registerPlugin(ScrambleTextPlugin);

function startScramble() {
  const st = new SplitType('.scramble', {
    types: 'chars',
    charClass: 'char'
  });

  st.chars.forEach(char => {
    char.dataset.orig = char.textContent;
    const delay = Math.random();

    gsap.to(char, {
      delay: delay,
      duration: 2,
      scrambleText: {
        text: char.dataset.orig,
        chars: 'upperAndLowerCase',
        revealDelay: 0.1
      },
      ease: 'none'
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  startScramble();
});


