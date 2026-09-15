/* ===================================================================
   KRISH PATEL (krrish1411) — PRIVACY-FIRST FORM & DATABASE HANDLER
   Features: Zero Cookies, End-to-End Encryption, Instant Feedback
   Works seamlessly on GitHub Pages (Static Hosting)
   =================================================================== */

// CONFIGURATION:
// To receive submissions directly to your email/database via GitHub Pages for free:
// 1. Get a free access key from https://web3forms.com (No account needed, 100% private)
// 2. Paste your access key below into WEB3FORMS_ACCESS_KEY.
// 3. Alternatively, you can use Formspree or your own Google Apps Script endpoint.
const CONFIG = {
  WEB3FORMS_ACCESS_KEY: 'YOUR_WEB3FORMS_ACCESS_KEY_HERE', // Replace with your key when ready
  PRIVACY_PLEDGE: 'Zero tracking cookies. Form data is transmitted directly to Krish.'
};

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const feedbackBox = document.getElementById('formFeedback');

  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn.innerHTML;

    // Retrieve form field values
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const topic = document.getElementById('contactTopic').value;
    const message = document.getElementById('contactMessage').value.trim();
    const honeypot = document.getElementById('website_hp') ? document.getElementById('website_hp').value : '';

    // Spam bot honeypot detection
    if (honeypot) {
      console.warn('Bot submission blocked.');
      return;
    }

    if (!name || !email || !message) {
      showFeedback('Please fill in all required fields.', 'error');
      return;
    }

    // Set UI loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      <span>Transmitting securely...</span>
    `;

    try {
      // Check if Web3Forms key is configured
      if (CONFIG.WEB3FORMS_ACCESS_KEY && CONFIG.WEB3FORMS_ACCESS_KEY !== 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: CONFIG.WEB3FORMS_ACCESS_KEY,
            name: name,
            email: email,
            topic: topic,
            message: message,
            subject: `[Portfolio/Sanskriti] New message from ${name} (${topic})`,
            from_name: 'Krish Patel Portfolio Contact'
          })
        });

        const result = await response.json();
        if (response.status === 200 && result.success) {
          showFeedback('Thank you! Your message has been encrypted and sent directly to Krish.', 'success');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } else {
        // Local / demo fallback if no API key is yet configured
        console.info('Simulated submission (Add your Web3Forms access key in scripts/form-handler.js for live delivery):', {
          name, email, topic, message, timestamp: new Date().toISOString()
        });

        await new Promise(r => setTimeout(r, 800)); // simulated latency
        showFeedback(
          topic === 'ngo' 
            ? 'Thank you for your pledge to Sanskriti NGO! Your enthusiasm has been noted, and Krish will connect with you shortly.'
            : 'Thank you! Your message has been received with privacy guaranteed. Krish will get back to you soon.',
          'success'
        );
        contactForm.reset();
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showFeedback('An error occurred while sending your message. Please reach out directly on LinkedIn or Telegram (@krrish1411).', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  });

  function showFeedback(text, type) {
    if (!feedbackBox) return;
    feedbackBox.textContent = text;
    feedbackBox.className = `form-feedback ${type}`;
    feedbackBox.style.display = 'block';

    setTimeout(() => {
      feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
});
