import { IMAGES } from './images';
export const USER = { email: 'aleeze.malik@pucit.edu.pk', petrolNote: 'Petrol Rs 346/L (7 Nov)' };
export const CITIES = [
    'Lahore (Punjab)',
    'Islamabad (ICT)',
    'Murree (Galliyat)',
    'Hunza (Gilgit-Baltistan)',
    'Skardu (Gilgit-Baltistan)',
    'Swat (KP)',
    'Karachi (Sindh)',
];
export const cityKey = (label) => label.split(' ')[0].toLowerCase();
export const cityName = (label) => label.split(' ')[0];
export const TRIPS = [
    {
        id: 'lahore', city: 'Lahore', dates: '14–16 Nov', days: 3, vehicle: 'Car', mileage: 12,
        spent: 14250, budget: 18500, image: IMAGES.lahore,
        summary: { fuel: 2180, fees: 650, food: 4500, highway: 6920, km: '68.4 km', drive: '2h 15m', saved: '14.2 km saved' },
    },
    {
        id: 'hunza', city: 'Hunza', dates: '22–26 Nov', days: 5, vehicle: 'Large Car', mileage: 8,
        spent: 48900, budget: 45000, image: IMAGES.hunza,
        summary: { fuel: 21400, fees: 1200, food: 12500, highway: 9800, km: '212.0 km', drive: '6h 40m', saved: '9.5 km saved' },
    },
    {
        id: 'murree', city: 'Murree', dates: '5–6 Dec', days: 2, vehicle: 'Motorbike', mileage: 45,
        spent: 5800, budget: 10000, image: IMAGES.murree,
        summary: { fuel: 1100, fees: 300, food: 3000, highway: 1400, km: '41.6 km', drive: '1h 30m', saved: '6.1 km saved' },
    },
];
export const rs = (n) => 'Rs ' + n.toLocaleString('en-US');
export const PLACES = {
    lahore: [
        { id: 'fort', name: 'Lahore Fort (Shahi Qila)', category: 'Fort', fee: 50, mins: 90, hours: 'Open 08:30 – 17:00', picked: true },
        { id: 'mosque', name: 'Badshahi Mosque', category: 'Shrine', fee: 0, mins: 60, hours: 'Open 08:00 – 20:00', picked: true },
        { id: 'shalimar', name: 'Shalimar Gardens', category: 'Park', fee: 100, est: true, mins: 75, hours: 'Hours unknown (09:00 – 18:00)', picked: true },
        { id: 'museum', name: 'Lahore Museum', category: 'Museum', fee: 100, mins: 90, hours: 'Open 09:00 – 17:00', picked: true },
        { id: 'jinnah', name: 'Bagh-e-Jinnah', category: 'Park', fee: 0, est: true, mins: 60, hours: 'Open 06:00 – 22:00', picked: false },
    ],
    islamabad: [
        { id: 'faisal', name: 'Faisal Mosque', category: 'Shrine', fee: 0, mins: 60, hours: 'Open 06:00 – 22:00', picked: true },
        { id: 'monument', name: 'Pakistan Monument', category: 'Museum', fee: 50, mins: 60, hours: 'Open 09:00 – 18:00', picked: true },
        { id: 'daman', name: 'Daman-e-Koh', category: 'Viewpoint', fee: 0, est: true, mins: 45, hours: 'Open all day', picked: true },
        { id: 'lake', name: 'Rawal Lake View Point', category: 'Park', fee: 0, mins: 60, hours: 'Open 08:00 – 19:00', picked: false },
    ],
    murree: [
        { id: 'mall', name: 'Mall Road', category: 'Park', fee: 0, mins: 90, hours: 'Open all day', picked: true },
        { id: 'pindi', name: 'Pindi Point', category: 'Viewpoint', fee: 0, mins: 45, hours: 'Open 09:00 – 18:00', picked: true },
        { id: 'patriata', name: 'Patriata (New Murree)', category: 'Park', fee: 500, mins: 120, hours: 'Open 10:00 – 17:00', picked: true },
        { id: 'kashmir', name: 'Kashmir Point', category: 'Viewpoint', fee: 0, est: true, mins: 30, hours: 'Open all day', picked: false },
    ],
    hunza: [
        { id: 'baltit', name: 'Baltit Fort', category: 'Fort', fee: 500, mins: 90, hours: 'Open 09:00 – 17:00', picked: true },
        { id: 'altit', name: 'Altit Fort', category: 'Fort', fee: 500, mins: 75, hours: 'Open 09:00 – 17:00', picked: true },
        { id: 'eagle', name: "Eagle's Nest", category: 'Viewpoint', fee: 0, est: true, mins: 60, hours: 'Open all day', picked: true },
        { id: 'attabad', name: 'Attabad Lake', category: 'Lake', fee: 0, mins: 120, hours: 'Open all day', picked: false },
    ],
    skardu: [
        { id: 'shangrila', name: 'Shangrila Lake', category: 'Lake', fee: 200, mins: 90, hours: 'Open 08:00 – 18:00', picked: true },
        { id: 'kharpocho', name: 'Kharpocho Fort', category: 'Fort', fee: 0, est: true, mins: 60, hours: 'Hours unknown', picked: true },
        { id: 'deosai', name: 'Deosai Plains', category: 'Park', fee: 500, mins: 180, hours: 'Open 08:00 – 17:00', picked: true },
        { id: 'katpana', name: 'Katpana Desert', category: 'Viewpoint', fee: 0, mins: 60, hours: 'Open all day', picked: false },
    ],
    swat: [
        { id: 'malam', name: 'Malam Jabba', category: 'Viewpoint', fee: 100, mins: 120, hours: 'Open 09:00 – 17:00', picked: true },
        { id: 'mingora', name: 'Swat Museum', category: 'Museum', fee: 50, mins: 60, hours: 'Open 09:00 – 16:00', picked: true },
        { id: 'kalam', name: 'Kalam Valley', category: 'Park', fee: 0, est: true, mins: 120, hours: 'Open all day', picked: true },
        { id: 'mahodand', name: 'Mahodand Lake', category: 'Lake', fee: 0, mins: 90, hours: 'Open all day', picked: false },
    ],
    karachi: [
        { id: 'mazar', name: 'Mazar-e-Quaid', category: 'Shrine', fee: 0, mins: 45, hours: 'Open 08:00 – 17:00', picked: true },
        { id: 'mohatta', name: 'Mohatta Palace', category: 'Museum', fee: 200, mins: 90, hours: 'Open 11:00 – 17:00', picked: true },
        { id: 'clifton', name: 'Clifton Beach', category: 'Park', fee: 0, est: true, mins: 90, hours: 'Open all day', picked: true },
        { id: 'frere', name: 'Frere Hall', category: 'Museum', fee: 0, mins: 45, hours: 'Open 09:00 – 18:00', picked: false },
    ],
};
export const ITINERARIES = {
    lahore: {
        1: [
            { id: 'fort', name: 'Lahore Fort', time: '09:15 – 10:45', fee: 50 },
            { id: 'mosque', name: 'Badshahi Mosque', time: '10:55 – 11:55', fee: 0, legFromPrev: { distance: '1.2 km', time: '6 min', via: 'Circular Rd', fuel: 35 } },
            {
                id: 'shalimar', name: 'Shalimar Gardens', time: '16:45 – 18:00', fee: 100,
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
export const getTrip = (tripId) => TRIPS.find((t) => t.id === tripId) ?? TRIPS[0];
export const ROUTE_STEPS = [
    { icon: 'turn-right', text: 'Head east on ', bold: 'Circular Rd', after: ' toward Azadi Chowk', meta: '1.4 km · 4 min' },
    { icon: 'roundabout-right', text: 'At Azadi Chowk, take the 2nd exit onto ', bold: 'GT Road (N-5)', meta: '5.8 km · 14 min' },
    { icon: 'turn-left', text: 'Turn left onto ', bold: 'Shalimar Link Rd', meta: '1.1 km · 3 min' },
    { icon: 'flag', text: 'Arrive at ', bold: 'Shalimar Gardens Main Gate', meta: '0.3 km · 1 min' },
];
