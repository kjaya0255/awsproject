/**
 * ui.js
 * Presentation layer - handles all DOM manipulation and rendering
 * Responsible for creating and updating UI elements
 */

const UI = (() => {
    // DOM element references
    const elements = {
        eventsGrid: null,
        noResults: null,
        resultsCount: null,
        searchInput: null,
        categoryFilter: null
    };

    /**
     * Initialize DOM element references
     */
    const initElements = () => {
        elements.eventsGrid = document.getElementById('events-grid');
        elements.noResults = document.getElementById('no-results');
        elements.resultsCount = document.getElementById('results-count');
        elements.searchInput = document.getElementById('search-input');
        elements.categoryFilter = document.getElementById('category-filter');
    };

    /**
     * Create SVG icon for event metadata
     * @param {string} type - Icon type (calendar or location)
     * @returns {string} SVG markup
     */
    const createIcon = (type) => {
        const icons = {
            calendar: `
                <svg class="event-meta-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
            `,
            location: `
                <svg class="event-meta-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
            `
        };
        return icons[type] || '';
    };

    /**
     * Create an event card element
     * @param {Object} event - Event data object
     * @returns {HTMLElement} Event card DOM element
     */
    const createEventCard = (event) => {
        const card = document.createElement('article');
        card.className = 'event-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'article');
        card.setAttribute('aria-label', `Event: ${event.name}`);
        
        const categoryClass = EventService.getCategoryClass(event.category);
        const formattedDate = EventService.formatDate(event.date);

        card.innerHTML = `
            <div class="event-card-header">
                <span class="event-category ${categoryClass}">${event.category}</span>
                <h2 class="event-name">${escapeHtml(event.name)}</h2>
            </div>
            <div class="event-card-body">
                <div class="event-meta">
                    <div class="event-meta-item">
                        ${createIcon('calendar')}
                        <span>${formattedDate}</span>
                    </div>
                    <div class="event-meta-item">
                        ${createIcon('location')}
                        <span>${escapeHtml(event.venue)}</span>
                    </div>
                </div>
                <p class="event-description">${escapeHtml(event.description)}</p>
            </div>
        `;

        return card;
    };

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    /**
     * Render events to the grid
     * @param {Array} events - Array of event objects to render
     */
    const renderEvents = (events) => {
        // Clear existing content
        elements.eventsGrid.innerHTML = '';

        if (events.length === 0) {
            showNoResults();
            return;
        }

        hideNoResults();

        // Sort events by date before rendering
        const sortedEvents = EventService.sortByDate(events);

        // Create and append event cards
        const fragment = document.createDocumentFragment();
        sortedEvents.forEach(event => {
            const card = createEventCard(event);
            fragment.appendChild(card);
        });

        elements.eventsGrid.appendChild(fragment);
    };

    /**
     * Update results count display
     * @param {number} count - Number of results
     * @param {number} total - Total number of events
     */
    const updateResultsCount = (count, total) => {
        if (count === total) {
            elements.resultsCount.textContent = `Showing all ${total} events`;
        } else {
            elements.resultsCount.textContent = `Showing ${count} of ${total} events`;
        }
    };

    /**
     * Show no results message
     */
    const showNoResults = () => {
        elements.noResults.classList.remove('hidden');
        elements.resultsCount.textContent = 'No events found';
    };

    /**
     * Hide no results message
     */
    const hideNoResults = () => {
        elements.noResults.classList.add('hidden');
    };

    /**
     * Get current search term
     * @returns {string} Current search input value
     */
    const getSearchTerm = () => {
        return elements.searchInput.value;
    };

    /**
     * Get current category filter
     * @returns {string} Current category filter value
     */
    const getCategoryFilter = () => {
        return elements.categoryFilter.value;
    };

    /**
     * Add event listener to search input
     * @param {Function} handler - Event handler function
     */
    const onSearch = (handler) => {
        elements.searchInput.addEventListener('input', handler);
    };

    /**
     * Add event listener to category filter
     * @param {Function} handler - Event handler function
     */
    const onCategoryChange = (handler) => {
        elements.categoryFilter.addEventListener('change', handler);
    };

    /**
     * Setup keyboard navigation for event cards
     */
    const setupKeyboardNavigation = () => {
        elements.eventsGrid.addEventListener('keydown', (e) => {
            const cards = Array.from(elements.eventsGrid.querySelectorAll('.event-card'));
            const currentIndex = cards.indexOf(document.activeElement);

            if (currentIndex === -1) return;

            let nextIndex = currentIndex;

            switch(e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                    e.preventDefault();
                    nextIndex = Math.min(currentIndex + 1, cards.length - 1);
                    break;
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    nextIndex = Math.max(currentIndex - 1, 0);
                    break;
                case 'Home':
                    e.preventDefault();
                    nextIndex = 0;
                    break;
                case 'End':
                    e.preventDefault();
                    nextIndex = cards.length - 1;
                    break;
                default:
                    return;
            }

            if (cards[nextIndex]) {
                cards[nextIndex].focus();
            }
        });
    };

    // Public API
    return {
        initElements,
        renderEvents,
        updateResultsCount,
        getSearchTerm,
        getCategoryFilter,
        onSearch,
        onCategoryChange,
        setupKeyboardNavigation
    };
})();
