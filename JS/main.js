// ========== Menu Mobile ==========
document.addEventListener('DOMContentLoaded', () => {
  const mobileNav = document.querySelector('.mobile-nav');
  const toggleButton = document.querySelector('.menu-toggle');
  toggleButton?.addEventListener('click', () => {
    mobileNav?.classList.toggle('active');
  });
});


// ========== Dropdown (Desktop) ==========
document.querySelectorAll('.nav-item').forEach(item => {
  const dropdownId = item.getAttribute('data-dropdown');
  const dropdown = document.getElementById(dropdownId);

  const showDropdown = () => dropdown?.classList.add('show');
  const hideDropdown = () => {
    setTimeout(() => {
      if (!dropdown.matches(':hover') && !item.matches(':hover')) {
        dropdown.classList.remove('show');
      }
    }, 200);
  };

  item.addEventListener('mouseover', showDropdown);
  item.addEventListener('mouseout', hideDropdown);
  dropdown?.addEventListener('mouseout', hideDropdown);
});
// ========== Dropdown (Mobile) ==========
document.querySelectorAll('.mobile-nav > a').forEach(item => {
  item.addEventListener('click', () => {
    const dropdown = item.querySelector('.dropdown');
    if (dropdown) {
      dropdown.style.display = (dropdown.style.display === 'block' ? 'none' : 'block');
    }
  });
});

// ========== Validação de Formulário ==========
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const cadastrarBtn = document.getElementById('cadastrarBtn');

function validarCampos() {
  const nomeValido = nomeInput?.value.trim() !== '';
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput?.value.trim());

  document.getElementById('erroNome').style.display = nomeValido ? 'none' : 'block';
  document.getElementById('erroNome').textContent = nomeValido ? '' : '*Insira um nome válido';

  document.getElementById('erroEmail').style.display = emailValido ? 'none' : 'block';
  document.getElementById('erroEmail').textContent = emailValido ? '' : '*Insira um e-mail válido';

  if (cadastrarBtn) cadastrarBtn.disabled = !(nomeValido && emailValido);
}

nomeInput?.addEventListener('input', validarCampos);
emailInput?.addEventListener('input', validarCampos);

// Seleciona todos os itens de navegação com dropdown
document.querySelectorAll('.nav-item').forEach(item => {
    const dropdownId = item.getAttribute('data-dropdown');
    const dropdown = document.getElementById(dropdownId);

    // Adiciona o evento de mouseover para mostrar o dropdown
    item.addEventListener('mouseover', function() {
        dropdown.classList.add('show');
    });

    // Adiciona o evento de mouseout para esconder o dropdown
    item.addEventListener('mouseout', function() {
        setTimeout(() => {
            if (!dropdown.matches(':hover') && !item.matches(':hover')) {
                dropdown.classList.remove('show');
            }
        }, 200);
    });

    // Adiciona o evento de mouseout para esconder o dropdown ao sair do dropdown
    dropdown.addEventListener('mouseout', function() {
        setTimeout(() => {
            if (!dropdown.matches(':hover') && !item.matches(':hover')) {
                dropdown.classList.remove('show');
            }
        }, 200);
    });
});
// ========== Efeito "Ver mais" ==========
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('Botão');
  const paragrafoOculto = document.querySelector('.paragrafo.oculto');

  const updateVisibility = () => {
    if (window.innerWidth <= 950) {
      toggleBtn.style.display = 'block';
      paragrafoOculto.style.display = 'none';
    } else {
      toggleBtn.style.display = 'none';
      paragrafoOculto.style.display = 'block';
    }
  };

  toggleBtn?.addEventListener('click', () => {
    const visivel = paragrafoOculto.style.display === 'block';
    paragrafoOculto.style.display = visivel ? 'none' : 'block';
    toggleBtn.textContent = visivel ? 'Ver mais' : 'Ver menos';
  });

  window.addEventListener('resize', updateVisibility);
  updateVisibility();
});
document.addEventListener('DOMContentLoaded', function() {
    const titles = document.querySelectorAll('.Lista h1');

    titles.forEach(title => {
        title.addEventListener('click', function() {
            const parentList = this.parentElement;
            const currentlyActive = document.querySelector('.Lista.active');

            // Fecha o menu ativo anterior, se houver
            if (currentlyActive && currentlyActive !== parentList) {
                currentlyActive.classList.remove('active');
                currentlyActive.querySelector('ul').style.display = 'none';
            }

            // Alterna o menu atual
            parentList.classList.toggle('active');
            const relatedList = parentList.querySelector('ul');

            // Exibe ou oculta o menu baseado na classe 'active'
            if (parentList.classList.contains('active')) {
                relatedList.style.display = 'block';
            } else {
                relatedList.style.display = 'none';
            }
        });
    });
});
