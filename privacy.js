(() => {
  const key = 'arkaya-analytics-optout';
  const button = document.getElementById('visit-counting-toggle');
  const status = document.getElementById('visit-counting-status');
  let optedOut;

  function render() {
    button.textContent = optedOut
      ? 'Turn visit counting back on'
      : 'Turn off visit counting on this browser';
    status.textContent = optedOut ? 'Visit counting is off on this browser.' : '';
  }

  function showStorageError() {
    status.textContent = 'Your browser blocked this setting; visit counting stays off.';
  }

  try {
    optedOut = localStorage.getItem(key) === '1';
  } catch {
    showStorageError();
    return;
  }

  render();
  button.hidden = false;
  button.addEventListener('click', () => {
    try {
      if (optedOut) localStorage.removeItem(key);
      else localStorage.setItem(key, '1');
    } catch {
      showStorageError();
      return;
    }
    optedOut = !optedOut;
    render();
  });
})();
