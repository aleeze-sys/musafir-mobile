import { IMAGES } from './images';

export const TRIPS = [
    {
        id: 'lahore',
        city: 'Lahore',
        dates: '14–16 Nov',
        days: 3,
        vehicle: 'Car',
        mileage: 12,
        spent: 14250,
        budget: 18500,
        image: IMAGES.lahore,
        summary: { fuel: 2180, fees: 650, food: 4500, highway: 6920, km: '68.4 km', drive: '2h 15m', saved: '14.2 km saved' },
    },
    {
        id: 'hunza',
        city: 'Hunza',
        dates: '22–26 Nov',
        days: 5,
        vehicle: 'Large Car',
        mileage: 8,
        spent: 48900,
        budget: 45000,
        image: IMAGES.hunza,
        summary: { fuel: 21400, fees: 1200, food: 12500, highway: 9800, km: '212.0 km', drive: '6h 40m', saved: '9.5 km saved' },
    },
    {
        id: 'murree',
        city: 'Murree',
        dates: '5–6 Dec',
        days: 2,
        vehicle: 'Motorbike',
        mileage: 45,
        spent: 5800,
        budget: 10000,
        image: IMAGES.murree,
        summary: { fuel: 1100, fees: 300, food: 3000, highway: 1400, km: '41.6 km', drive: '1h 30m', saved: '6.1 km saved' },
    },
];

export const getTrip = (tripId) => TRIPS.find((trip) => trip.id === tripId) ?? TRIPS[0];
