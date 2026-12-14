$(function () {
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Inject top scroll progress bar and ambient cursor glow layer.
  var $progress = $('<div class="scroll-progress no-print" aria-hidden="true"></div>');
  $('body').prepend($progress);

  if (!prefersReducedMotion) {
    $('body').prepend('<div class="cursor-glow no-print" aria-hidden="true"></div>');
  }

  // Mobile menu toggle.
  $('.nav-toggle').on('click', function () {
    var open = $('.site-nav').toggleClass('is-open').hasClass('is-open');
    $(this).toggleClass('is-open').attr('aria-expanded', open);
  });

  // Close mobile menu when a nav link is clicked.
  $('.site-nav a').on('click', function () {
    $('.site-nav').removeClass('is-open');
    $('.nav-toggle').removeClass('is-open').attr('aria-expanded', false);
  });

  // Print / Save PDF button on Resume page.
  $('#print-resume').on('click', function () {
    window.print();
  });

  // Project category filter on Projects page.
  $('.filter-btn').on('click', function () {
    var category = $(this).data('filter');
    $('.filter-btn').removeClass('is-active');
    $(this).addClass('is-active');

    if (category === 'all') {
      $('.project-section').fadeIn(180).addClass('is-visible');
    } else {
      $('.project-section').each(function () {
        var tags = $(this).data('category') || '';
        if (tags.indexOf(category) !== -1) {
          $(this).fadeIn(180).addClass('is-visible');
        } else {
          $(this).hide();
        }
      });
    }
  });

  // Scroll reveal for sections, cards, entries, and skill groups.
  var $revealTargets = $('.section, .card, .entry, .skill-group');
  $revealTargets.addClass('reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    $revealTargets.addClass('is-visible');
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    $revealTargets.each(function () {
      observer.observe(this);
    });
  }

  // Scroll progress bar, sticky header shadow, and back-to-top button.
  var $header = $('.site-header');
  var $backToTop = $('#back-to-top');

  function handleScroll() {
    var scrollTop = $(window).scrollTop();
    var docHeight = $(document).height() - $(window).height();
    var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    $progress.css('width', pct + '%');

    if (scrollTop > 12) {
      $header.addClass('is-scrolled');
    } else {
      $header.removeClass('is-scrolled');
    }

    if (scrollTop > 260) {
      $backToTop.fadeIn(150);
    } else {
      $backToTop.fadeOut(150);
    }
  }

  $(window).on('scroll', handleScroll);
  handleScroll();

  $backToTop.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, prefersReducedMotion ? 0 : 300);
  });

  // Lightweight, rAF-throttled mouse-following ambient glow & card spotlight.
  if (!prefersReducedMotion) {
    var rafPending = false;
    var mouseX = 0;
    var mouseY = 0;

    $(document).on('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(function () {
          document.documentElement.style.setProperty('--mx', mouseX + 'px');
          document.documentElement.style.setProperty('--my', mouseY + 'px');
          rafPending = false;
        });
      }
    });

    $('.card').on('mousemove', function (e) {
      var rect = this.getBoundingClientRect();
      this.style.setProperty('--card-x', e.clientX - rect.left + 'px');
      this.style.setProperty('--card-y', e.clientY - rect.top + 'px');
    });
  }
});
