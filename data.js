/**
 * data.js
 * Contains all event data for the application
 * This module is responsible for storing and providing access to event information
 */

const EventData = (() => {
    const events = [
        {
            id: 1,
            name: "Annual Tech Symposium 2024",
            date: "2024-03-15",
            venue: "Engineering Auditorium, Block A",
            category: "Technical",
            description: "Join us for an inspiring day of technology talks, workshops, and networking. Industry leaders will share insights on AI, cloud computing, and emerging technologies. Perfect for tech enthusiasts and future innovators."
        },
        {
            id: 2,
            name: "Spring Cultural Festival",
            date: "2024-03-22",
            venue: "Main Campus Grounds",
            category: "Cultural",
            description: "Celebrate diversity and creativity at our annual cultural festival. Experience traditional dances, music performances, art exhibitions, and global cuisine. A vibrant showcase of our multicultural campus community."
        },
        {
            id: 3,
            name: "Inter-College Basketball Championship",
            date: "2024-03-18",
            venue: "Sports Complex Arena",
            category: "Sports",
            description: "Cheer for your team at the most anticipated basketball event of the year. Top college teams compete for the championship trophy. Exciting matches, intense competition, and unforgettable moments await."
        },
        {
            id: 4,
            name: "Career Development Workshop Series",
            date: "2024-03-25",
            venue: "Business School, Room 301",
            category: "Academic",
            description: "Enhance your professional skills with our comprehensive workshop series. Topics include resume building, interview techniques, networking strategies, and personal branding. Industry experts guide you toward career success."
        },
        {
            id: 5,
            name: "Hackathon 2024: Code for Change",
            date: "2024-04-05",
            venue: "Computer Science Building, Labs 1-5",
            category: "Technical",
            description: "48-hour coding marathon to solve real-world problems. Form teams, build innovative solutions, and compete for exciting prizes. Mentorship from industry professionals and endless pizza included."
        },
        {
            id: 6,
            name: "Spring Mixer: Welcome Week Social",
            date: "2024-03-20",
            venue: "Student Union Hall",
            category: "Social",
            description: "Kick off the spring semester with games, music, and new friendships. Meet fellow students, join clubs, and discover campus opportunities. Refreshments provided, all students welcome to this inclusive gathering."
        }
    ];

    /**
     * Get all events
     * @returns {Array} Array of all event objects
     */
    const getAllEvents = () => {
        return [...events];
    };

    /**
     * Get event by ID
     * @param {number} id - Event ID
     * @returns {Object|null} Event object or null if not found
     */
    const getEventById = (id) => {
        return events.find(event => event.id === id) || null;
    };

    /**
     * Get all unique categories
     * @returns {Array} Array of unique category names
     */
    const getCategories = () => {
        const categories = events.map(event => event.category);
        return [...new Set(categories)].sort();
    };

    // Public API
    return {
        getAllEvents,
        getEventById,
        getCategories
    };
})();
