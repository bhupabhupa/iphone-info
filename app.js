// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    const iphoneList = document.getElementById('iphoneList');
    const searchInput = document.getElementById('searchInput');
    const seriesFilter = document.getElementById('seriesFilter');
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.querySelector('.close');

    let filteredData = [...iPhoneData];

    // Initialize the app
    function init() {
        displayiPhones(filteredData);
        setupEventListeners();
    }

    // Display iPhone cards
    function displayiPhones(data) {
        if (data.length === 0) {
            iphoneList.innerHTML = '<div class="no-results">No iPhone models found matching your criteria.</div>';
            return;
        }

        iphoneList.innerHTML = data.map(iphone => `
            <div class="iphone-card" data-id="${iphone.id}">
                <h2>${iphone.name}</h2>
                <span class="release-year">${iphone.releaseYear}</span>
                <ul class="specs-preview">
                    <li>📱 Display: ${iphone.display.size}</li>
                    <li>⚡ Chip: ${iphone.chip.processor}</li>
                    <li>📷 Camera: ${iphone.camera.rear}</li>
                    <li>💾 Storage: ${iphone.storage.join(', ')}</li>
                </ul>
                <button class="view-details" data-id="${iphone.id}">View Details</button>
            </div>
        `).join('');

        // Add click event to view details buttons
        document.querySelectorAll('.view-details').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.target.getAttribute('data-id');
                showDetails(id);
            });
        });

        // Add click event to cards
        document.querySelectorAll('.iphone-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                showDetails(id);
            });
        });
    }

    // Show detailed information in modal
    function showDetails(id) {
        const iphone = iPhoneData.find(item => item.id === id);
        if (!iphone) return;

        modalBody.innerHTML = `
            <div class="modal-header">
                <h2>${iphone.name}</h2>
                <p style="color: #666; font-size: 1.1rem;">${iphone.releaseYear}</p>
            </div>

            <div class="detail-section">
                <h3>📱 Display</h3>
                <div class="spec-grid">
                    <div class="spec-item">
                        <strong>Size</strong>
                        <span>${iphone.display.size}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Type</strong>
                        <span>${iphone.display.type}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Resolution</strong>
                        <span>${iphone.display.resolution}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Pixel Density</strong>
                        <span>${iphone.display.ppi}</span>
                    </div>
                    <div class="spec-item" style="grid-column: 1 / -1;">
                        <strong>Features</strong>
                        <span>${iphone.display.features}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>⚡ Chip & Performance</h3>
                <div class="spec-grid">
                    <div class="spec-item">
                        <strong>Processor</strong>
                        <span>${iphone.chip.processor}</span>
                    </div>
                    <div class="spec-item">
                        <strong>CPU</strong>
                        <span>${iphone.chip.cpu}</span>
                    </div>
                    <div class="spec-item">
                        <strong>GPU</strong>
                        <span>${iphone.chip.gpu}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Neural Engine</strong>
                        <span>${iphone.chip.neuralEngine}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>📷 Camera System</h3>
                <div class="spec-grid">
                    <div class="spec-item">
                        <strong>Rear Camera</strong>
                        <span>${iphone.camera.rear}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Front Camera</strong>
                        <span>${iphone.camera.front}</span>
                    </div>
                    <div class="spec-item" style="grid-column: 1 / -1;">
                        <strong>Camera Features</strong>
                        <span>${iphone.camera.features}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>💾 Storage & Battery</h3>
                <div class="spec-grid">
                    <div class="spec-item">
                        <strong>Storage Options</strong>
                        <span>${iphone.storage.join(', ')}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Battery Life</strong>
                        <span>${iphone.battery}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>📡 Connectivity</h3>
                <div class="spec-grid">
                    <div class="spec-item" style="grid-column: 1 / -1;">
                        <strong>Connectivity Features</strong>
                        <span>${iphone.connectivity}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>📐 Physical Specifications</h3>
                <div class="spec-grid">
                    <div class="spec-item">
                        <strong>Dimensions</strong>
                        <span>${iphone.dimensions}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Weight</strong>
                        <span>${iphone.weight}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Water Resistance</strong>
                        <span>${iphone.waterResistance}</span>
                    </div>
                    <div class="spec-item">
                        <strong>Available Colors</strong>
                        <span>${iphone.colors.join(', ')}</span>
                    </div>
                </div>
            </div>

            ${iphone.specialFeatures ? `
                <div class="detail-section">
                    <h3>✨ Special Features</h3>
                    <div class="spec-grid">
                        <div class="spec-item" style="grid-column: 1 / -1;">
                            <span>${iphone.specialFeatures}</span>
                        </div>
                    </div>
                </div>
            ` : ''}

            <div class="detail-section">
                <h3>📱 Inbuilt iOS Apps</h3>
                <p style="color: #666; margin-bottom: 15px; font-size: 0.95rem;">
                    All iPhone models come with these essential pre-installed apps:
                </p>
                <div class="apps-grid">
                    ${inbuiltApps.map(app => `<div class="app-badge">${app}</div>`).join('')}
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    // Filter iPhones based on search and series
    function filterPhones() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedSeries = seriesFilter.value;

        filteredData = iPhoneData.filter(iphone => {
            const matchesSearch = iphone.name.toLowerCase().includes(searchTerm) ||
                                 iphone.chip.processor.toLowerCase().includes(searchTerm) ||
                                 iphone.releaseYear.toLowerCase().includes(searchTerm);
            
            const matchesSeries = selectedSeries === 'all' || iphone.series === selectedSeries;

            return matchesSearch && matchesSeries;
        });

        displayiPhones(filteredData);
    }

    // Setup event listeners
    function setupEventListeners() {
        // Search input
        searchInput.addEventListener('input', filterPhones);

        // Series filter
        seriesFilter.addEventListener('change', filterPhones);

        // Modal close button
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }

    // Initialize the application
    init();
});
