document.addEventListener('DOMContentLoaded', () => {
  /* ===== Sidebar logic ===== */
  const sidebar = document.getElementById('sidebar');
  const burgerBtn = document.getElementById('burger-btn');
  const searchInput = document.getElementById('sidebar-search');
  const navLinks = sidebar.querySelectorAll('nav ul li a');
  const nav = sidebar.querySelector('nav');

  const isBigScreen = () => window.innerWidth > 900;

  function openSidebar() {
    sidebar.classList.add('expanded');
    burgerBtn.classList.add('open');
    burgerBtn.setAttribute('aria-expanded', true);
  }

  function closeSidebar() {
    sidebar.classList.remove('expanded');
    burgerBtn.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', false);
  }

  function toggleSidebar() {
    if (sidebar.classList.contains('expanded')) closeSidebar();
    else openSidebar();
  }

  // Initialize sidebar based on screen size
  if (isBigScreen()) openSidebar();
  else closeSidebar();

  burgerBtn.addEventListener('click', toggleSidebar);

  window.addEventListener('resize', () => {
    if (isBigScreen()) openSidebar();
    else closeSidebar();
  });

  // ===== Search filter logic =====
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    navLinks.forEach(link => {
      const text = link.textContent.toLowerCase();
      link.style.display = text.includes(query) ? '' : 'none';
    });
  });

  // ===== Section scroll & color change logic =====
  const snapSections = [
    document.querySelector('.section-one'),
    document.querySelector('.section-two'),
    document.querySelector('.section-three')
  ];

  const colors = [
    { primary: '#000000ff', bgStart: '#56e66e', bgEnd: '#ffffffff' },
    { primary: '#000000ff', bgStart: '#f2ff00a2', bgEnd: '#ffffffff' },
    { primary: '#000000ff', bgStart: '#05d1f9aa', bgEnd: '#ffffffff' }
  ];

  const root = document.documentElement;

  function updateOnScroll() {
    const scrollY = window.scrollY;
    const sectionIndex = Math.min(Math.floor(scrollY / window.innerHeight), snapSections.length - 1);

    // Highlight active section
    snapSections.forEach((sec, i) => {
      sec.style.opacity = i === sectionIndex ? '1' : '0';
      sec.classList.toggle('active', i === sectionIndex);
    });

    // Update colors and background
    if (sectionIndex < colors.length) {
      const c = colors[sectionIndex];
      root.style.setProperty('--color-primary', c.primary);
      root.style.setProperty('--color-secondary', c.primary);
      document.body.style.background = `linear-gradient(to left, ${c.bgStart} 0%, ${c.bgEnd} 100%)`;
    }
  }

  window.addEventListener('scroll', () => requestAnimationFrame(updateOnScroll), { passive: true });
  updateOnScroll();

  // ===== Rotating images =====
  const rotatingImgs = document.querySelectorAll('.rotating-img');

  function animateImages() {
    rotatingImgs.forEach(img => {
      img.style.transform = `rotate(${Date.now() / 1000 * 10}deg)`;
    });
    requestAnimationFrame(animateImages);
  }
  animateImages();
});
