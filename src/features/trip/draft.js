import { cityName } from '@/data';

export const VEHICLES = { Car: 12, Motorbike: 45, 'Large Car': 8 };
export const TRAFFIC = ['Light', 'Normal', 'Heavy'];
export const PLACE_PICK = { min: 3, max: 15 };

export function validateTrip(draft) {
    const errors = {};
    const num = (value) => Number(value);

    if (!draft.startDate) errors.startDate = 'Pick a start date';
    if (!Number.isInteger(num(draft.days)) || num(draft.days) < 1 || num(draft.days) > 14) {
        errors.days = '1 to 14 days';
    }
    if (!(num(draft.hours) > 0 && num(draft.hours) <= 16)) errors.hours = '1 to 16 hours';
    if (!(num(draft.mileage) > 0)) errors.mileage = 'Enter mileage';
    if (!(num(draft.petrol) > 0)) errors.petrol = 'Enter petrol price';
    if (!(num(draft.budget) > 0)) errors.budget = 'Enter your total budget';
    if (draft.food.trim() === '' || num(draft.food) < 0 || Number.isNaN(num(draft.food))) {
        errors.food = 'Enter food cost';
    }
    if (draft.roundTrip && !draft.homeCity.trim()) errors.homeCity = 'Enter your home city';

    return errors;
}

export function toAttractionParams(draft) {
    return {
        city: cityName(draft.city),
        startDate: draft.startDate,
        days: draft.days,
        startTime: draft.startTime,
        hours: draft.hours,
        vehicle: draft.vehicle,
        mileage: draft.mileage,
        petrol: draft.petrol,
        traffic: draft.traffic,
        budget: draft.budget,
        food: draft.food,
        roundTrip: draft.roundTrip ? '1' : '0',
        homeCity: draft.roundTrip ? draft.homeCity.trim() : '',
    };
}
