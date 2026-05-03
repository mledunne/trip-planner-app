/**
 * Trip Planner App Initialization
 */

// Mock Geocoding Database
const MOCK_DESTINATIONS = [
    { id: 'tokyo-jp', name: 'Tokyo', country: 'Japan', emoji: '🇯🇵' },
    { id: 'paris-fr', name: 'Paris', country: 'France', emoji: '🇫🇷' },
    { id: 'new-york-us', name: 'New York', country: 'United States', emoji: '🇺🇸' },
    { id: 'london-uk', name: 'London', country: 'United Kingdom', emoji: '🇬🇧' },
    { id: 'rome-it', name: 'Rome', country: 'Italy', emoji: '🇮🇹' },
    { id: 'bali-id', name: 'Bali', country: 'Indonesia', emoji: '🇮🇩' },
    { id: 'cancun-mx', name: 'Cancún', country: 'Mexico', emoji: '🇲🇽' },
    { id: 'cape-town-za', name: 'Cape Town', country: 'South Africa', emoji: '🇿🇦' },
    { id: 'sydney-au', name: 'Sydney', country: 'Australia', emoji: '🇦🇺' },
    { id: 'banff-ca', name: 'Banff', country: 'Canada', emoji: '🇨🇦' },
    { id: 'lisbon-pt', name: 'Lisbon', country: 'Portugal', emoji: '🇵🇹' },
    { id: 'kyoto-jp', name: 'Kyoto', country: 'Japan', emoji: '🇯🇵' },
    { id: 'reykjavik-is', name: 'Reykjavík', country: 'Iceland', emoji: '🇮🇸' }
];

let selectedDestinations = [];

document.addEventListener('DOMContentLoaded', () => {
    const destinationInput = document.getElementById('destination-input');
    const autocompleteResults = document.getElementById('autocomplete-results');
    const selectedContainer = document.getElementById('selected-destinations');
    const btnNext = document.getElementById('btn-next-activities');

    let debounceTimeout;

    // Handle Input Events for Autocomplete
    destinationInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimeout);
        const query = e.target.value.trim().toLowerCase();

        if (query.length < 2) {
            hideAutocomplete();
            return;
        }

        // Simulate network delay
        debounceTimeout = setTimeout(() => {
            const results = MOCK_DESTINATIONS.filter(dest => 
                dest.name.toLowerCase().includes(query) || 
                dest.country.toLowerCase().includes(query)
            );
            renderAutocomplete(results);
        }, 300);
    });

    // Handle Focus and Blur
    destinationInput.addEventListener('focus', () => {
        document.querySelector('.planner-card').style.borderColor = 'var(--border-focus)';
        if (destinationInput.value.trim().length >= 2) {
            destinationInput.dispatchEvent(new Event('input'));
        }
    });

    // Close autocomplete when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.input-group')) {
            hideAutocomplete();
            document.querySelector('.planner-card').style.borderColor = 'var(--border-light)';
        }
    });

    function renderAutocomplete(results) {
        autocompleteResults.innerHTML = '';
        
        if (results.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'autocomplete-empty';
            emptyState.textContent = 'No destinations found. Try another search.';
            autocompleteResults.appendChild(emptyState);
        } else {
            results.forEach(dest => {
                const item = document.createElement('div');
                item.className = 'autocomplete-item';
                item.innerHTML = `
                    <span class="emoji">${dest.emoji}</span>
                    <div class="dest-info">
                        <span class="dest-name">${dest.name}</span>
                        <span class="dest-country">${dest.country}</span>
                    </div>
                `;
                item.addEventListener('click', () => selectDestination(dest));
                autocompleteResults.appendChild(item);
            });
        }
        
        autocompleteResults.classList.remove('hidden');
    }

    function hideAutocomplete() {
        autocompleteResults.classList.add('hidden');
    }

    function selectDestination(dest) {
        if (!selectedDestinations.find(d => d.id === dest.id)) {
            selectedDestinations.push(dest);
            renderSelectedDestinations();
        }
        
        destinationInput.value = '';
        hideAutocomplete();
        destinationInput.focus();
    }

    function renderSelectedDestinations() {
        selectedContainer.innerHTML = '';
        selectedDestinations.forEach(dest => {
            const chip = document.createElement('div');
            chip.className = 'destination-chip';
            chip.innerHTML = `
                <span class="emoji">${dest.emoji}</span>
                <span class="name">${dest.name}</span>
                <button class="remove-btn" aria-label="Remove ${dest.name}">×</button>
            `;
            
            chip.querySelector('.remove-btn').addEventListener('click', () => {
                selectedDestinations = selectedDestinations.filter(d => d.id !== dest.id);
                renderSelectedDestinations();
            });
            
            selectedContainer.appendChild(chip);
        });
    }

    // Proceed to Next Step
    btnNext.addEventListener('click', () => {
        if (selectedDestinations.length === 0) {
            destinationInput.style.transform = 'translateX(5px)';
            setTimeout(() => destinationInput.style.transform = 'translateX(-5px)', 100);
            setTimeout(() => destinationInput.style.transform = 'translateX(0)', 200);
            return;
        }
        
        console.log('Proceeding with destinations:', selectedDestinations.map(d => d.name));
        // Logic to transition to Activity step goes here
    });
});
