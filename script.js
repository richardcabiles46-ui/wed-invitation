const weddingDate = new Date("March 18, 2027 15:00:00").getTime();

const timer = setInterval(function() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  if (document.getElementById("days")) {
    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
  }

  if (distance < 0) {
    clearInterval(timer);
    if (document.getElementById("countdown")) {
      document.getElementById("countdown").innerHTML = "<h3 class='text-burgundy font-serif text-xl font-bold col-span-4'>It's Our Wedding Day!</h3>";
    }
  }
}, 1000);

// Scroll Reveal Animation Observer
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// RSVP Form Submission Handler
const rsvpForm = document.getElementById('rsvp-form');
const rsvpSuccess = document.getElementById('rsvp-success');

if (rsvpForm && rsvpSuccess) {
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpForm.classList.add('hidden');
    rsvpSuccess.classList.remove('hidden');
  });
}

// Wedding Envelope + Ribbon Opening Sequence
function openInvitation() {
  const envelopeOverlay = document.getElementById("envelope-overlay");
  const openingVideo = document.getElementById("opening-video");
  if (!envelopeOverlay) return;

  envelopeOverlay.classList.add("envelope-exit");
  document.body.classList.remove("envelope-locked");
  document.body.style.overflow = "auto";

  if (openingVideo) {
    setTimeout(() => {
      openingVideo.pause();
    }, 500);
  }

  setTimeout(() => {
    envelopeOverlay.style.display = "none";
  }, 800);
}

// Awtomatikong pumasok sa website kapag natapos ang MP4
window.addEventListener("DOMContentLoaded", () => {
  const openingVideo = document.getElementById("opening-video");
  if (openingVideo) {
    openingVideo.addEventListener("ended", () => {
      openInvitation();
    });
  }
});
