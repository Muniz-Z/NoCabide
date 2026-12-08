// ==============================
// SLIDESHOW - seção #SlideShow
// ==============================
let slideShowIndex = 0;

function showSlides(n) {
  const slides = document.querySelectorAll('.slides img');
  const dots = document.querySelectorAll('.dot');
  if (n >= slides.length) slideShowIndex = 0;
  if (n < 0) slideShowIndex = slides.length - 1;

  slides.forEach((slide, index) => {
    slide.style.display = index === slideShowIndex ? 'block' : 'none';
  });

  dots.forEach((dot, index) => {
    dot.className = index === slideShowIndex ? 'dot active' : 'dot';
  });
}

function moveSlide(n) {
  showSlides(slideShowIndex += n);
}

document.addEventListener('DOMContentLoaded', function () {
  showSlides(slideShowIndex);
});

// ==========================================
// SLIDER INFORMAÇÃO - seção #Informação
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
  const prev = document.querySelector('.antes');
  const next = document.querySelector('.depois');
  const titles = document.querySelector('.info-titles');
  const texts = document.querySelector('.info-texts');
  const itemWidth = document.querySelector('.info-titles h2')?.offsetWidth || 0;

  let infoIndex = 0;

  function updateInfoSlide() {
    const offset = -infoIndex * itemWidth;
    titles.style.transform = `translateX(${offset}px)`;
    texts.style.transform = `translateX(${offset}px)`;
  }

  prev?.addEventListener('click', () => {
    if (infoIndex > 0) {
      infoIndex--;
      updateInfoSlide();
    }
  });

  next?.addEventListener('click', () => {
    if (infoIndex < 2) { // ajuste conforme a quantidade de slides
      infoIndex++;
      updateInfoSlide();
    }
  });

  updateInfoSlide();
});

// ======================================
// SLIDER DESTAQUE - seção #Destaque
// ======================================
document.addEventListener('DOMContentLoaded', function () {
  const destaque = document.getElementById('Destaque');
  const slides = destaque.querySelectorAll('a');
  const btnEsquerda = destaque.querySelector('.Esquerda');
  const btnDireita = destaque.querySelector('.Direito');

  let destaqueIndex = 0;

  function getVisibleCount() {
    const width = window.innerWidth;
    if (width < 768) return 1;
    if (width < 1026) return 2;
    return 0;
  }

  function updateDestaqueSlides() {
    const slideWidth = slides[0].offsetWidth + 10; // inclui gap
    destaque.scrollTo({
      left: destaqueIndex * slideWidth,
      behavior: 'smooth'
    });
  }

  btnDireita?.addEventListener('click', () => {
    const visibleCount = getVisibleCount();
    if (destaqueIndex + visibleCount < slides.length) {
      destaqueIndex++;
      updateDestaqueSlides();
    }
  });

  btnEsquerda?.addEventListener('click', () => {
    if (destaqueIndex > 0) {
      destaqueIndex--;
      updateDestaqueSlides();
    }
  });

  function verificarSetasDestaque() {
    const nav = destaque.querySelector('.slider-navegação');
    if (getVisibleCount() > 0) {
      nav.style.display = 'flex';
    } else {
      nav.style.display = 'none';
      destaque.scrollLeft = 0;
      destaqueIndex = 0;
    }
  }

 window.addEventListener('resize', () => {
  verificarSetasDestaque();
  updateDestaqueSlides();
});
});