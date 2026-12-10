// UI interactions for Clinic Tokens
// Works with logic.js - does not touch page or localStorage directly

function setupClinic(clinic, displayFn) {
  // Display function receives token list and renders it
  displayFn(clinic.getTokens());

  // Book form handling
  const bookForm = document.getElementById('bookForm');
  if (bookForm) {
    bookForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('patientName').value.trim();
      const phone = document.getElementById('patientPhone').value.trim();
      const result = clinic.book({ name, phone });

      if (result.ok) {
        displayFn(clinic.getTokens());
        document.getElementById('bookForm').reset();
        showMessage('Token ' + result.token + ' booked', 'success');
      } else {
        showMessage(result.error, 'error');
      }
    });
  }

  // Cancel all token buttons
  document.querySelectorAll('.cancel-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const token = parseInt(this.dataset.token, 10);
      const result = clinic.cancel(token);

      if (result.ok) {
        displayFn(clinic.getTokens());
        showMessage('Token ' + token + ' cancelled', 'success');
      } else {
        showMessage(result.error, 'error');
      }
    });
  });

  // Call next button
  const callBtn = document.getElementById('callNext');
  if (callBtn) {
    callBtn.addEventListener('click', function() {
      const result = clinic.callNext();

      if (result.ok) {
        displayFn(clinic.getTokens());
        showMessage('Patient token ' + result.token + ' called', 'success');
      } else {
        showMessage(result.error, 'error');
      }
      // Enable/disable call button based on remaining waiting tokens
      const waiting = clinic.getTokens().some(t => t.status === 'waiting');
      callBtn.disabled = !waiting;
    });
  }
}

// Show message on page
function showMessage(text, type) {
  const existing = document.querySelector('.clinic-message');
  if (existing) existing.remove();

  const msg = document.createElement('div');
  msg.className = 'clinic-message ' + type;
  msg.textContent = text;
  msg.style.cssText = 'padding:8px 12px;margin:8px 0;border-radius:5px;color:' + (type === 'success' ? '#1a7a2e' : '#c62828') + ';font-weight:bold;';
  const container = document.querySelector('.clinic-container') || document.body;
  container.insertBefore(msg, container.firstChild);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  const { createClinic } = require('./logic.js');

  // Restore from localStorage if available
  let savedTokens = [];
  try {
    savedTokens = JSON.parse(localStorage.getItem('clinicTokens') || '[]');
  } catch (e) {
    // ignore localStorage errors
  }

  const clinic = createClinic({ tokens: savedTokens });

  function display(tokens) {
    const listEl = document.getElementById('tokenList');
    if (!listEl) return;

    let html = '';
    tokens.forEach(function(t) {
      const statusClass = 'status-' + t.status;
      html += '<div style="display:flex;justify-content:space-between;padding:6px 12px;border-bottom:1px solid #eee;">';
      html += '<span>' + t.token + ' - ' + t.name + ' (' + t.phone + ') <span class="' + statusClass + '">' + t.status + '</span></span>';
      // Only show cancel button for waiting tokens (R4: only waiting tokens can be cancelled)
      if (t.status === 'waiting') {
        html += '<button class="cancel-btn" data-token="' + t.token + '" style="margin-left:8px;background:#ffcccc;color:#b71c1c;border:none;padding:4px 8px;border-radius:3px;font-size:12px;cursor:pointer;">Cancel</button>';
      }
      html += '</div>';
    });
    listEl.innerHTML = html || '<p>No tokens waiting</p>';

    // Re-attach cancel button listeners
    setupClinic(clinic, display);
  }

  display(clinic.getTokens());

  // Enable/disable call button initially based on waiting tokens
  const waiting = clinic.getTokens().some(t => t.status === 'waiting');
  const callBtn = document.getElementById('callNext');
  if (callBtn) {
    callBtn.disabled = !waiting;
  }

  // Save to localStorage whenever tokens change
  window.addEventListener('beforeunload', function() {
    try {
      localStorage.setItem('clinicTokens', JSON.stringify(clinic.getTokens()));
    } catch (e) {
      // ignore localStorage errors
    }
  });
});