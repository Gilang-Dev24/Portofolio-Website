const skillBars = document.querySelectorAll('.skill-progress');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;

      // simpan width asli sekali saja
      if (!bar.dataset.originalWidth) {
        bar.dataset.originalWidth = bar.style.width;
      }

      // reset ke 0 TANPA animasi
      bar.style.transition = 'none';
      bar.style.width = '0';

      // paksa browser nge-render
      bar.offsetHeight;

      // aktifkan animasi & jalan ke target
      bar.style.transition = 'width 1.5s ease';
      bar.style.width = bar.dataset.originalWidth;

      observer.unobserve(bar);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => observer.observe(bar));
