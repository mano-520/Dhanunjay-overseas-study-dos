/* ==========================================
   FORM CONTROLLER & MODAL NOTIFIER
   ========================================== */
const formsToIntercept = [
  'consultation-form',
  'mbbs-inquiry-form',
  'contact-query-form'
];

const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

// Close modal event
if (successModal && closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
  });

  // Close modal when clicking outside the box
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
    }
  });
}

// Attach interceptors to forms
formsToIntercept.forEach(formId => {
  const formElement = document.getElementById(formId);
  if (formElement) {
    formElement.addEventListener('submit', (event) => {
      event.preventDefault(); // Stop page reload

      // Form validation check
      if (formElement.checkValidity()) {
        // Collect form data for logging/integration
        const formData = {};
        const inputs = formElement.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
          if (input.id) {
            formData[input.id] = input.value;
          }
        });

        console.log(`[Form Submission - ${formId}]:`, formData);

        // Show Success Feedback modal
        if (successModal) {
          successModal.classList.add('active');
        }

        // Reset the form
        formElement.reset();
      }
    });
  }
});
