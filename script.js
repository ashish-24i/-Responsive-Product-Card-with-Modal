// Get modal and buttons
const modal = document.getElementById('modal');
const viewBtn = document.getElementById('viewBtn');
const closeBtn = document.getElementById('closeBtn');

// Open modal when "View Details" is clicked
viewBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
  modal.classList.add('flex');
});

// Close modal when "×" is clicked
closeBtn.addEventListener('click', () => {
  modal.classList.remove('flex');
  modal.classList.add('hidden');
});
