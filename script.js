// script.js
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // === FILTER DESTINATIONS ===
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('#destination-cards .destination-card');

  if (!filterBtns.length || !cards.length) {
    console.warn('Filter buttons or destination cards not found. Check class names and HTML structure.');
    return;
  }

  const applyFilter = (category) => {
    cards.forEach(card => {
      const match = category === 'all' || card.dataset.category === category;
      // Use Bootstrap utility to hide/show without breaking layout
      card.classList.toggle('d-none', !match);
    });
  };

  // Click handlers
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category || 'all';

      // Visual active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Apply filter
      applyFilter(category);
    });
  });

  // Apply initial filter from the button that has .active
  const initiallyActive = document.querySelector('.filter-btn.active');
  applyFilter(initiallyActive ? initiallyActive.dataset.category : 'all');


  // === CONTACT FORM VALIDATION ===
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();

      if (!name || !email || !message) {
        alert('Please fill all fields!');
        return;
      }

      // Better email check
      const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOK) {
        alert('Please enter a valid email!');
        return;
      }

      alert('Message sent successfully!');
      this.reset();
    });
  }
});

// Destination modal handler
const destinationModal = document.getElementById('destinationModal');
destinationModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget; // Button that triggered the modal

    // Get data from button attributes
    const title = button.getAttribute('data-title');
    const description = button.getAttribute('data-description');
    const price = button.getAttribute('data-price');
    const image = button.getAttribute('data-image');

    // Update modal content
    destinationModal.querySelector('.modal-title').textContent = title;
    destinationModal.querySelector('#modalDescription').textContent = description;
    destinationModal.querySelector('#modalPrice').textContent = price;
    destinationModal.querySelector('#modalImage').src = image;
});
