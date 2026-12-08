document.getElementById('buscar')?.addEventListener('click', e => {
  e.preventDefault();
  document.getElementById('barra-de-busca').style.display = 'block';
  document.querySelector('#barra-de-busca input')?.focus();
});

document.getElementById('fechar-busca')?.addEventListener('click', () => {
  document.getElementById('barra-de-busca').style.display = 'none';
});

// ========== Login ==========
document.getElementById('login')?.addEventListener('click', e => {
  e.stopPropagation();
  document.getElementById('login-popup').style.display = 'block';
});

window.addEventListener('click', e => {
  const loginPopup = document.getElementById('login-popup');
  const loginIcon = document.getElementById('login');
  if (!loginPopup.contains(e.target) && e.target !== loginIcon) {
    loginPopup.style.display = 'none';
  }
});
// ========== Carrinho ==========
document.getElementById('carrinho')?.addEventListener('click', () => {
  document.getElementById('carrinho-popup').style.display = 'block';
  document.body.classList.add('no-scroll');
});

document.querySelector('#carrinho-popup .close')?.addEventListener('click', () => {
  document.getElementById('carrinho-popup').style.display = 'none';
  document.body.classList.remove('no-scroll');
});

document.addEventListener('click', e => {
  const carrinho = document.getElementById('carrinho');
  const carrinhoPopup = document.getElementById('carrinho-popup');
  if (!carrinho.contains(e.target) && !carrinhoPopup.contains(e.target)) {
    carrinhoPopup.style.display = 'none';
    document.body.classList.remove('no-scroll');
  }
});