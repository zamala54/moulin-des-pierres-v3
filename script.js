// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Form handling
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Create success modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[9999] p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full text-center transform scale-0 transition-transform duration-300">
            <div class="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                </svg>
            </div>
            <h2 class="font-display text-3xl font-bold mb-4">Commande Reçue !</h2>
            <p class="text-gray-600 mb-2">Merci <strong>${data.name}</strong> pour votre commande.</p>
            <p class="text-gray-600 mb-8">Nous vous contacterons au <strong>${data.phone}</strong> pour confirmer.</p>
            <button onclick="this.closest('[class*=fixed]').remove()" class="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-semibold transition-all">
                Fermer
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.querySelector('div').classList.add('scale-100'), 10);
    setTimeout(() => modal.remove(), 8000);
    
    this.reset();
});

// Card buttons
document.querySelectorAll('.group button').forEach(btn => {
    btn.addEventListener('click', function() {
        this.textContent = '✓ Ajouté';
        this.classList.add('bg-primary', 'text-white');
        setTimeout(() => {
            this.textContent = 'Ajouter';
            this.classList.remove('bg-primary', 'text-white');
        }, 2000);
    });
});

console.log('✨ Tailwind V3 chargé!');