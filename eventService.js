/**
 * eventService.js
 * Business logic layer for event operations
 * Handles filtering, searching, and data processing
 */

const EventService = (() => {
    /**
     * Search events by name (case-insensitive)
     * @param {Array} events - Array of event objects
     * @param {string} searchTerm - Search query
     * @returns {Array} Filtered events matching search term
     */
    const searchByName = (events, searchTerm) => {
        if (!searchTerm || searchTerm.trim() === '') {
            return events;
        }

        const normalizedSearch = searchTerm.toLowerCase().trim();
        return events.filter(event => 
            event.name.toLowerCase().includes(normalizedSearch)
        );
    };

    /**
     * Filter events by category
     * @param {Array} events - Array of event objects
     * @param {string} category - Category name
     * @returns {Array} Filtered events matching category
     */
    const filterByCategory = (events, category) => {
        if (!category || category === 'all') {
            return events;
        }

        return events.filter(event => event.category === category);
    };

    /**
     * Apply both search and filter to events
     * @param {Array} events - Array of event objects
     * @param {string} searchTerm - Search query
     * @param {string} category - Category name
     * @returns {Array} Filtered and searched events
     */
    const getFilteredEvents = (events, searchTerm, category) => {
        let result = events;
        
        // Apply category filter first
        result = filterByCategory(result, category);
        
        // Then apply search
        result = searchByName(result, searchTerm);
        
        return result;
    };

    /**
     * Format date to readable string
     * @param {string} dateString - Date in YYYY-MM-DD format
     * @returns {string} Formatted date string
     */
    const formatDate = (dateString) => {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const date = new Date(dateString + 'T00:00:00');
        return date.toLocaleDateString('en-US', options);
    };

    /**
     * Get category CSS class
     * @param {string} category - Category name
     * @returns {string} CSS class name
     */
    const getCategoryClass = (category) => {
        return `category-${category.toLowerCase()}`;
    };

    /**
     * Sort events by date (ascending)
     * @param {Array} events - Array of event objects
     * @returns {Array} Sorted events
     */
    const sortByDate = (events) => {
        return [...events].sort((a, b) => 
            new Date(a.date) - new Date(b.date)
        );
    };

    // Public API
    return {
        searchByName,
        filterByCategory,
        getFilteredEvents,
        formatDate,
        getCategoryClass,
        sortByDate
    };
})();
