/**
 * app.js
 * Application controller - coordinates between business logic and presentation
 * Initializes the application and handles user interactions
 */

const App = (() => {
    let allEvents = [];

    /**
     * Update the display based on current filters
     */
    const updateDisplay = () => {
        const searchTerm = UI.getSearchTerm();
        const category = UI.getCategoryFilter();

        // Get filtered events using business logic
        const filteredEvents = EventService.getFilteredEvents(
            allEvents,
            searchTerm,
            category
        );

        // Update UI
        UI.renderEvents(filteredEvents);
        UI.updateResultsCount(filteredEvents.length, allEvents.length);
    };

    /**
     * Handle search input changes
     */
    const handleSearch = () => {
        updateDisplay();
    };

    /**
     * Handle category filter changes
     */
    const handleCategoryChange = () => {
        updateDisplay();
    };

    /**
     * Initialize the application
     */
    const init = () => {
        // Initialize UI elements
        UI.initElements();

        // Load event data
        allEvents = EventData.getAllEvents();

        // Setup event listeners
        UI.onSearch(handleSearch);
        UI.onCategoryChange(handleCategoryChange);

        // Setup keyboard navigation
        UI.setupKeyboardNavigation();

        // Initial render
        updateDisplay();

        console.log('CampusConnect initialized successfully');
        console.log(`Loaded ${allEvents.length} events`);
    };

    /**
     * Start the application when DOM is ready
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Public API
    return {
        init,
        updateDisplay
    };
})();
