import { colors } from '@/constants/theme';

// Flip to true once the jpgs in assets/images are real photos.
export const USE_PHOTOS = false;

export const COVERS = {
    lahore: { bg: '#8A4B2A', icon: 'account-balance' },
    islamabad: { bg: '#4B5A8A', icon: 'domain' },
    murree: { bg: '#3F6B4A', icon: 'terrain' },
    hunza: { bg: '#2F5D73', icon: 'landscape' },
    skardu: { bg: '#3A6E80', icon: 'water' },
    swat: { bg: '#5B7A3A', icon: 'park' },
    karachi: { bg: '#2F6F7A', icon: 'waves' },
};
export const FALLBACK_COVER = { bg: colors.navDark, icon: 'place' };
export const coverFor = (cityKey) => COVERS[cityKey] ?? FALLBACK_COVER;
