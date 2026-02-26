<script>
  /**
   * Reusable Card component.
   * @param {string} title - Plan name
   * @param {string} price - Price string (e.g. "$9.99 /month")
   * @param {string[]} features - List of feature strings
   * @param {string} buttonLabel - Button text
   * @returns {string} HTML string for the card
   */
  function Card(title, price, features, buttonLabel) {
    const featureItems = features
      .map(f => `<li>${f}</li>`)
      .join('');
    return `
      <div class="pricing">
        <h2 class="title">${title}</h2>
        <p class="price">${price}</p>
        <ul class="features">
          ${featureItems}
        </ul>
        <button class="btn">${buttonLabel}</button>
      </div>
    `;
  }
  // Render one card — swap arguments to reuse for other plans
  document.getElementById('card-container').innerHTML = Card(
    'Basic Plan',
    '$9.99 /month',
    ['1 GB Storage', 'Basic Support', 'All Core Features'],
    'Start Trial'
  );
  // Example: render a second card for a Pro plan
  // document.getElementById('card-container').innerHTML += Card(
  //   'Pro Plan',
  //   '$29.99 /month',
  //   ['50 GB Storage', 'Priority Support', 'All Core Features', 'Analytics'],
  //   'Start Trial'
  // );
</script>
