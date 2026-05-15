document.addEventListener('DOMContentLoaded', () => {
  // Mock existing accounts (server would check these in real app)
  const ACCOUNTS = ['user@example.com', 'alice@example.com', 'bob@site.test'];

  const form = document.getElementById('forgotForm');
  const emailInput = document.getElementById('email');
  const feedback = document.getElementById('feedback');
  const clearBtn = document.getElementById('clearBtn');

  function isValidEmail(value) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value);
  }

  function showFeedback(text, type) {
    feedback.textContent = text;
    feedback.className = 'msg ' + (type === 'error' ? 'error' : 'ok');
  }

  clearBtn.addEventListener('click', () => {
    emailInput.value = '';
    feedback.textContent = '';
    emailInput.focus();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    feedback.textContent = '';
    const email = (emailInput.value || '').trim().toLowerCase();

    if (!email) {
      showFeedback('Please enter your email address.', 'error');
      emailInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      emailInput.focus();
      return;
    }

    const found = ACCOUNTS.indexOf(email) !== -1;
    if (!found) {
      showFeedback('That email address is not associated with any account.', 'error');
      return;
    }

    // Simulate sending reset link
    showFeedback('A reset link has been sent to ' + email + '. Check your inbox.', 'ok');
    // In a real app you'd call fetch() to POST to your backend here
  });
});
