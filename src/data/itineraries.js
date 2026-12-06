export const ITINERARIES = {
    lahore: {
        1: [
            { id: 'fort', name: 'Lahore Fort', time: '09:15 – 10:45', fee: 50 },
            { id: 'mosque', name: 'Badshahi Mosque', time: '10:55 – 11:55', fee: 0, legFromPrev: { distance: '1.2 km', time: '6 min', via: 'Circular Rd', fuel: 35 } },
            {
                id: 'shalimar',
                name: 'Shalimar Gardens',
                time: '16:45 – 18:00',
                fee: 100,
                warning: 'Clash: arrives 15 min before assumed 17:00 closing',
                legFromPrev: { distance: '8.6 km', time: '22 min', via: 'GT Road', fuel: 248 },
            },
        ],
        2: [{ id: 'museum', name: 'Lahore Museum', time: '09:20 – 10:50', fee: 100 }],
        3: [{ id: 'jinnah', name: 'Bagh-e-Jinnah', time: '09:10 – 10:10', fee: 0 }],
    },
    hunza: {
        1: [
            { id: 'baltit', name: 'Baltit Fort', time: '10:00 – 11:30', fee: 500 },
            { id: 'altit', name: 'Altit Fort', time: '12:10 – 13:25', fee: 500, legFromPrev: { distance: '4.8 km', time: '12 min', via: 'KKH', fuel: 160 } },
        ],
        2: [{ id: 'eagle', name: "Eagle's Nest", time: '15:30 – 16:30', fee: 0 }],
        3: [{ id: 'attabad', name: 'Attabad Lake', time: '10:00 – 12:00', fee: 0 }],
        4: [],
        5: [],
    },
    murree: {
        1: [
            { id: 'mall', name: 'Mall Road', time: '10:00 – 11:30', fee: 0 },
            { id: 'pindi', name: 'Pindi Point', time: '12:00 – 12:45', fee: 0, legFromPrev: { distance: '2.1 km', time: '9 min', via: 'Jhika Gali Rd', fuel: 25 } },
        ],
        2: [{ id: 'patriata', name: 'Patriata (New Murree)', time: '10:30 – 12:30', fee: 500 }],
    },
};

export const getItinerary = (tripId) => ITINERARIES[tripId] ?? ITINERARIES.lahore;
