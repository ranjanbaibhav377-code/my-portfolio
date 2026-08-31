/**
 * Accessible Contact Form Validation
 * WCAG Compliant - Dynamic ARIA Live Announcements, Focus Management & Inline Errors
 */
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const statusContainer = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous status
    statusContainer.innerHTML = '';
    
    let isValid = true;
    let firstInvalidField = null;

    // 1. Validate Name
    const nameInput = document.getElementById('name');
    if (nameInput) {
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showError(nameInput, 'Please enter your full name (at least 2 characters).');
        isValid = false;
        if (!firstInvalidField) firstInvalidField = nameInput;
      } else {
        clearError(nameInput);
      }
    }

    // 2. Validate Email
    const emailInput = document.getElementById('email');
    if (emailInput) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, 'Please enter a valid email address (e.g. alex@example.com).');
        isValid = false;
        if (!firstInvalidField) firstInvalidField = emailInput;
      } else {
        clearError(emailInput);
      }
    }

    // 3. Validate Subject
    const subjectSelect = document.getElementById('subject');
    if (subjectSelect) {
      if (!subjectSelect.value) {
        showError(subjectSelect, 'Please select a reason for contacting.');
        isValid = false;
        if (!firstInvalidField) firstInvalidField = subjectSelect;
      } else {
        clearError(subjectSelect);
      }
    }

    // 4. Validate Message
    const messageInput = document.getElementById('message');
    if (messageInput) {
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message must be at least 10 characters long.');
        isValid = false;
        if (!firstInvalidField) firstInvalidField = messageInput;
      } else {
        clearError(messageInput);
      }
    }

    if (!isValid) {
      // Announce error to screen readers & focus first invalid input
      if (statusContainer) {
        statusContainer.className = 'error-message';
        statusContainer.textContent = 'Form submission failed. Please fix the highlighted errors above.';
      }
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
    } else {
      // Successful submission demo state
      if (statusContainer) {
        statusContainer.className = 'success-message';
        statusContainer.setAttribute('role', 'status');
        statusContainer.innerHTML = '<strong>Success!</strong> Thank you for reaching out. Your message has been sent successfully.';
      }
      contactForm.reset();
      
      // Reset aria attributes
      const inputs = contactForm.querySelectorAll('input, select, textarea');
      inputs.forEach(input => clearError(input));
    }
  });

  // Real-time error clearing on blur/input
  const formFields = contactForm.querySelectorAll('input, select, textarea');
  formFields.forEach(field => {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        clearError(field);
      }
    });
  });
});

/**
 * Utility to display accessible field errors
 */
function showError(element, message) {
  element.setAttribute('aria-invalid', 'true');
  const errorId = `error-${element.id}`;
  let errorElement = document.getElementById(errorId);

  if (!errorElement) {
    errorElement = document.createElement('span');
    errorElement.id = errorId;
    errorElement.className = 'error-message';
    errorElement.setAttribute('role', 'alert');
    element.parentNode.appendChild(errorElement);
  }

  errorElement.textContent = message;

  // Ensure aria-describedby links both help text and error message
  const helpId = `${element.id}-help`;
  const hasHelp = document.getElementById(helpId);
  const describedBy = hasHelp ? `${helpId} ${errorId}` : errorId;
  element.setAttribute('aria-describedby', describedBy);
}

/**
 * Utility to clear field errors
 */
function clearError(element) {
  element.removeAttribute('aria-invalid');
  const errorId = `error-${element.id}`;
  const errorElement = document.getElementById(errorId);
  if (errorElement) {
    errorElement.remove();
  }

  const helpId = `${element.id}-help`;
  if (document.getElementById(helpId)) {
    element.setAttribute('aria-describedby', helpId);
  } else {
    element.removeAttribute('aria-describedby');
  }
}
