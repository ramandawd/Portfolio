document.addEventListener('DOMContentLoaded', function () {
  /* ---------- ELEMEN ---------- */
  const siteHeader = document.querySelector('.site-header');
  const navMenu = document.querySelector('.nav-menu');
  const openBtn = document.querySelector('.open-btn');
  const closeBtn = document.querySelector('.close-btn');
  const navLinks = document.querySelectorAll('.nav a, .nav-menu .contact-btn');

  const WA_NUMBER = '6289627720909';
  const modal = document.getElementById('productModal');
  const modalImg = document.getElementById('modalImg');
  const modalCat = document.getElementById('modalCat');
  const modalName = document.getElementById('modalName');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const optionGroup = document.getElementById('optionGroup');
  const optionList = document.getElementById('optionList');
  const qtyValue = document.getElementById('qtyValue');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const modalWa = document.getElementById('modalWa');
  const modalClose = modal.querySelector('.modal-close');


  
  if (openBtn) {
    openBtn.addEventListener('click', function (e) {
      e.preventDefault();
      navMenu.classList.add('active');
      siteHeader.classList.add('menu-open');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      navMenu.classList.remove('active');
      siteHeader.classList.remove('menu-open');
    });
  }

  document.addEventListener('click', function (event) {
    if (navMenu.classList.contains('active') && !navMenu.contains(event.target) && !openBtn.contains(event.target)) {
      navMenu.classList.remove('active');
      siteHeader.classList.remove('menu-open');
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navMenu.classList.remove('active');
      siteHeader.classList.remove('menu-open');
    });
  });


  
  let current = { name: '', option: '', qty: 1, price: 0 };
  let lastFocused = null;

  function formatRupiah(n) {
    return 'Rp ' + Number(n).toLocaleString('id-ID');
  }

  function updateWaLink() {
    const lines = [
      'Halo Cebol, saya mau pesan:',
      current.name + (current.option ? ' (' + current.option + ')' : ''),
      'Jumlah: ' + current.qty
    ];
    modalWa.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    modalPrice.textContent = formatRupiah(current.price);
    qtyValue.textContent = current.qty;
  }

  function openModal(card) {
    const data = card.dataset;
    const img = card.querySelector('.product-image img');

    current = {
      name: data.name || card.querySelector('.product-name').textContent,
      option: '',
      qty: 1,
      price: Number(data.price) || 0
    };

    modalImg.src = img.getAttribute('src');
    modalImg.alt = img.alt;
    modalCat.textContent = data.cat || '';
    modalCat.style.display = data.cat ? '' : 'none';
    modalName.textContent = current.name;
    modalDesc.textContent = data.desc || '';


    
    optionList.innerHTML = '';
    const options = (data.options || '').split(',').map(s => s.trim()).filter(Boolean);
    if (options.length) {
      optionGroup.hidden = false;
      current.option = options[0];
      options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option-btn' + (i === 0 ? ' active' : '');
        b.textContent = opt;
        b.addEventListener('click', function () {
          optionList.querySelectorAll('.option-btn').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          current.option = opt;
          updateWaLink();
        });
        optionList.appendChild(b);
      });
    } else {
      optionGroup.hidden = true;
    }

    updateWaLink();

    lastFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      openModal(btn.closest('.product-card'));
    });
  });

  qtyMinus.addEventListener('click', function () {
    if (current.qty > 1) { current.qty--; updateWaLink(); }
  });

  qtyPlus.addEventListener('click', function () {
    if (current.qty < 99) { current.qty++; updateWaLink(); }
  });

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
});