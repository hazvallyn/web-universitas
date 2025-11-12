// Dropdown klik di mobile
document.querySelectorAll('.dropdown > a').forEach(menu => {
  menu.addEventListener('click', function(e) {
    e.preventDefault(); // Biar link gak langsung pindah
    let parent = this.parentElement;
    
    // Tutup dropdown lain
    document.querySelectorAll('.dropdown').forEach(d => {
      if (d !== parent) d.classList.remove('open');
    });
    
    // Toggle dropdown yang diklik
    parent.classList.toggle('open');
  });
});

// Klik di luar dropdown untuk menutup
document.addEventListener('click', function(e) {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
  }
});

// Animate number counting function
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const plus = counter.getAttribute('data-plus') || "";
      let count = 0;
      const speed = target / 100; 

      const updateCount = () => {
        if (count < target) {
          count += speed;
          counter.textContent = Math.floor(count).toLocaleString() + plus;
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target.toLocaleString() + plus;
        }
      };

      updateCount();
    });