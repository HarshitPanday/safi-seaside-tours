// script.js - simple interactions for booking modal & forms

document.addEventListener('DOMContentLoaded', function () {
  // When any button opens modal, fill details
  var bookingModal = document.getElementById('bookingModal');
  if (bookingModal) {
    bookingModal.addEventListener('show.bs.modal', function (event) {
      var button = event.relatedTarget;
      if (!button) return;
      var tour = button.getAttribute('data-tour') || 'Tour';
      var price = button.getAttribute('data-price') || '0';
      // multiple modal variants
      var label = bookingModal.querySelector('#selectedTourLabel') || bookingModal.querySelector('#selectedTourLabelTours');
      var priceEl = bookingModal.querySelector('#bookPrice') || bookingModal.querySelector('#bookPrice2');
      if (label) label.textContent = tour;
      if (priceEl) priceEl.textContent = '$' + price;
    });
  }

  // simple booking form handlers (just prevent default and show alert)
  var form = document.getElementById('bookingForm') || document.getElementById('bookingFormTours');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // collect minimal info
      var name = form.querySelector('input[id^="bookName"]')?.value || 'Guest';
      var tour = form.querySelector('#selectedTourLabel')?.textContent || form.querySelector('#selectedTourLabelTours')?.textContent || 'Tour';
      // Here you would normally send to server or email via backend
      var modalInstance = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
      if (modalInstance) modalInstance.hide();
      alert('Thanks ' + name + '! Your request for "' + tour + '" has been received. We will contact you via email.');
      form.reset();
    });
  }

  // contact form simple handler
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('contactName').value;
      alert('Thanks ' + name + '! We received your message and will reply soon.');
      contactForm.reset();
    });
  }
});


// Tour Details Modal Logic
document.addEventListener('DOMContentLoaded', function () {
  const detailsModal = document.getElementById('detailsModal');
  if (detailsModal) {
    detailsModal.addEventListener('show.bs.modal', function (event) {
      const button = event.relatedTarget;
      const tourName = button.getAttribute('data-tour');
      const detailsText = button.getAttribute('data-details');
      const modalTitle = detailsModal.querySelector('#detailsTitle');
      const modalBody = detailsModal.querySelector('#detailsBody');
      modalTitle.textContent = tourName;
      modalBody.textContent = detailsText;
    });
  }
});
