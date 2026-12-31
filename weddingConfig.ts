export type WeddingEventIcon = 'mosque' | 'barat' | 'carriage' | 'walima';

export interface WeddingEventItem {
  id: string;
  name: string;
  dayOfWeek: string;
  dateDisplay: string;
  bsDate: string;
  timeDisplay: string;
  location?: string;
  note?: string;
  icon: WeddingEventIcon;
}

export interface WeddingConfig {
  title: string;
  bismillahArabic: string;
  bismillahTranslation: string;
  greetingScript: string;
  openingBlurb: string;
  arabicInitials: string;
  /** First name displayed on the invitation (honors the sample card order: Bride then Groom) */
  primaryName: string;
  primaryShortName: string;
  secondaryName: string;
  secondaryShortName: string;
  groomShortName: string;
  brideShortName: string;
  coupleDisplayShort: string;
  weddingDateIso: string;
  weddingDateDisplay: string;
  weddingDateBsDisplay: string;
  weddingDayOfWeek: string;
  invitationNote: string;
  closingBlessingNote: string;
  eventsHeading: string;
  events: WeddingEventItem[];
  invitationByLabel: string;
  invitationByName: string;
  contacts: Array<{ label: string; phone: string }>;
  complimentsLabel: string;
  complimentsNames: string;
  venue: {
    label: string;
    name: string;
    addressLine1: string;
    addressLine2: string;
    googleMapsUrl: string;
    ctaLabel: string;
  };
  footer: {
    arabicBlessing: string;
    arabicTranslation: string;
  };
}

/**
 * Single source of truth for all names, dates, wedding events, family credits,
 * contact numbers, and venue links. Update this file to customize the invitation.
 */
export const weddingConfig: WeddingConfig = {
  title: 'Shadi Mubarak',
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahTranslation: 'In the Name of Allah, the Most Beneficent, the Most Merciful',
  greetingScript: 'Shadi Mubarak',
  openingBlurb:
    'With the blessings of Almighty Allah, you are cordially invited to the wedding ceremony of',
  arabicInitials: 'ن · ك',
  primaryName: 'Ajijam Nur Alam Miya',
  primaryShortName: 'Nur Alam',
  secondaryName: 'Ajijam Kulsum Khatoon',
  secondaryShortName: 'Kulsum',
  brideShortName: 'Kulsum',
  groomShortName: 'Nur Alam',
  coupleDisplayShort: 'Nur Alam & Kulsum',
  // Barat / main wedding day countdown target (January 16, 2027, 7:00 PM)
  weddingDateIso: '2027-01-16T19:00:00+05:45',
  weddingDateDisplay: 'January 16, 2027',
  weddingDateBsDisplay: '2083/10/02',
  weddingDayOfWeek: 'Saturday',
  invitationNote:
    'Together with our families, we request the honour of your presence and prayers on our auspicious wedding celebrations.',
  closingBlessingNote: 'Your presence and prayers will be our greatest blessing.',
  eventsHeading: 'WEDDING EVENTS',
  events: [
    {
      id: 'milad-sharif',
      name: 'Milad Sharif',
      dayOfWeek: 'Friday',
      dateDisplay: '15 January 2027',
      bsDate: '2083/10/01',
      timeDisplay: '7:00 PM Onwards',
      note: 'Recitation & Prayers of Blessing',
      icon: 'mosque',
    },
    {
      id: 'barat',
      name: 'Barat',
      dayOfWeek: 'Saturday',
      dateDisplay: '16 January 2027',
      bsDate: '2083/10/02',
      timeDisplay: '7:00 PM Onwards',
      note: 'Barat Arrival & Nikah Ceremony',
      icon: 'barat',
    },
    {
      id: 'wapsi-barat',
      name: 'Wapsi Barat',
      dayOfWeek: 'Sunday',
      dateDisplay: 'January 17, 2027',
      bsDate: '2083/10/03',
      timeDisplay: '7:00 AM',
      note: 'Farewell & Safe Journey Prayers',
      icon: 'carriage',
    },
    {
      id: 'walima',
      name: 'Walima',
      dayOfWeek: 'Sunday',
      dateDisplay: 'January 17, 2027',
      bsDate: '2083/10/03',
      timeDisplay: '6:00 PM',
      location: 'Bauarwa, Parsagadhi Municipality, Ward.5',
      note: 'Celebratory Wedding Reception Feast',
      icon: 'walima',
    },
  ],
  invitationByLabel: 'INVITATION BY',
  invitationByName: 'Maulana Nur Alam Miya',
  contacts: [
    { label: '9814282486', phone: '+9779814282486' },
    { label: '9811868900', phone: '+9779811868900' },
  ],
  complimentsLabel: 'BEST COMPLIMENTS FROM',
  complimentsNames:
    'Aftab, Afsar, Prabej, Saud, Kadir, Muktar, Satar, Kamsul & All Usmani Family',
  venue: {
    label: 'THE VENUE',
    name: 'At Home',
    addressLine1: 'Bauarwa, Parsagadhi Municipality, Ward.5',
    addressLine2: 'Contact: 9814282486 / 9811868900',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bauarwa%2C+Parsagadhi+Municipality%2C+Ward+5%2C+Nepal',
    ctaLabel: 'View Location on Map',
  },
  footer: {
    arabicBlessing: 'جَزَاكَ اللَّهُ خَيْرًا',
    arabicTranslation: 'May Allah reward you with goodness',
  },
};
