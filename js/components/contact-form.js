/**
 * Contact form submission handler (Web3Forms) and copy-email helper.
 * Preserves the exact Web3Forms integration used by the existing portfolio.
 */
export function initContactForms(profile) {
  const forms = document.querySelectorAll('.contact-form');

  forms.forEach((form) => {
    const accessKeyInput = form.querySelector('input[name="access_key"]');
    const subjectInput = form.querySelector('input[name="subject"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const feedback = form.querySelector('.contact-feedback');

    if (accessKeyInput && profile.contactForm?.accessKey) {
      accessKeyInput.value = profile.contactForm.accessKey;
    }
    if (subjectInput && profile.contactForm?.subject) {
      subjectInput.value = profile.contactForm.subject;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!submitBtn) return;

      const endpoint = profile.contactForm?.endpoint || 'https://api.web3forms.com/submit';
      const defaultBtnLabel = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      if (feedback) {
        feedback.textContent = '';
        feedback.className = 'contact-feedback';
      }

      const payload = Object.fromEntries(new FormData(form));

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          if (feedback) {
            feedback.textContent = 'Message sent successfully. I will get back to you soon.';
            feedback.classList.add('is-success');
          }
          form.reset();
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (error) {
        console.warn('Contact form submission failed:', error);
        if (feedback) {
          feedback.textContent = `Could not send message right now. Please try again or email ${profile.email} directly.`;
          feedback.classList.add('is-error');
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnLabel;
      }
    });
  });

  // Wire up one-click email copy buttons anywhere on the page.
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy-email]');
    if (!button) return;

    const email = button.dataset.copyEmail;
    const labelEl = button.querySelector('span');
    if (!email || !labelEl) return;

    try {
      await navigator.clipboard.writeText(email);
      labelEl.textContent = 'Copied';
    } catch {
      labelEl.textContent = 'Email ready';
    }

    setTimeout(() => {
      labelEl.textContent = 'Copy';
    }, 2000);
  });
}
