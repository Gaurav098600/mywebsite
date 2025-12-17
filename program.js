// Mobile Menu Toggle
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('show');
});

// Program Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const programCards = document.querySelectorAll('.program-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        programCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category').includes(filterValue)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Modal Functionality
const modal = document.getElementById('book-session-modal');
const bookSessionBtn = document.getElementById('book-session-btn');
const bookConsultationBtn = document.getElementById('book-consultation-btn');
const closeModal = document.querySelector('.close-modal');
const sessionForm = document.getElementById('session-form');

// Open modal when clicking book buttons
bookSessionBtn.addEventListener('click', function(e) {
    e.preventDefault();
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
});

bookConsultationBtn.addEventListener('click', function(e) {
    e.preventDefault();
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
});

// Close modal when clicking X
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
});

// Form submission
sessionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for booking your free session! We will contact you shortly to confirm your appointment.');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
    sessionForm.reset();
});

// Program buttons - redirect to booking modal
const programButtons = document.querySelectorAll('.program-btn');
programButtons.forEach(button => {
    button.addEventListener('click', function() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);