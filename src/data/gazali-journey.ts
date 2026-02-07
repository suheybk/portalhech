import { JourneyStop } from '../types/journey';

export const gazaliJourney: JourneyStop[] = [
    {
        id: 'baghdad-1',
        city: 'Baghdad',
        cityAr: 'بغداد',
        coordinates: { lat: 33.3152, lng: 44.3661 },
        yearStart: 1091,
        yearEnd: 1095,
        phase: 'crisis',
        description: 'Head of Nizamiyya Madrasa. Spiritual crisis leads to abandoning his position.',
        descriptionAr: 'رئيس المدرسة النظامية. أزمة روحية تؤدي إلى ترك منصبه.',
        works: [
            {
                title: 'Maqasid al-Falasifa',
                titleAr: 'مقاصد الفلاسفة',
                description: 'The Aims of the Philosophers'
            },
            {
                title: 'Tahafut al-Falasifa',
                titleAr: 'تهافت الفلاسفة',
                description: 'The Incoherence of the Philosophers'
            }
        ],
        activities: ['Teaching at Nizamiyya', 'Studying Philosophy', 'Spiritual Crisis'],
        activitiesAr: ['التدريس في النظامية', 'دراسة الفلسفة', 'أزمة روحية']
    },
    {
        id: 'damascus',
        city: 'Damascus',
        cityAr: 'دمشق',
        coordinates: { lat: 33.5138, lng: 36.2765 },
        yearStart: 1095,
        yearEnd: 1096,
        phase: 'seclusion',
        description: 'Seclusion in the Umayyad Mosque minaret. Begins writing Ihya.',
        descriptionAr: 'العزلة في منارة المسجد الأموي. الإبتداء في كتابة الإحياء.',
        works: [
            {
                title: 'Ihya Ulum al-Din (Started)',
                titleAr: 'إحياء علوم الدين',
                description: 'The Revival of the Religious Sciences'
            }
        ],
        activities: ['Seclusion (Uzla)', 'Meditation', 'Writing'],
        activitiesAr: ['العزلة', 'التأمل', 'الكتابة']
    },
    {
        id: 'jerusalem',
        city: 'Jerusalem',
        cityAr: 'القدس',
        coordinates: { lat: 31.77196, lng: 35.2170 },
        yearStart: 1096,
        yearEnd: 1096,
        phase: 'seclusion',
        description: 'Visit to Dome of the Rock and Al-Aqsa. Continued seclusion.',
        descriptionAr: 'زيارة قبة الصخرة والمسجد الأقصى. استمرار العزلة.',
        works: [
            {
                title: 'Al-Risala al-Qudsiyya',
                titleAr: 'الرسالة القدسية',
                description: 'The Jerusalem Epistle'
            }
        ],
        activities: ['Worship at Al-Aqsa', 'Writing'],
        activitiesAr: ['العبادة في الأقصى', 'الكتابة']
    },
    {
        id: 'mecca-medina',
        city: 'Mecca & Medina',
        cityAr: 'مكة والمدينة',
        coordinates: { lat: 21.4225, lng: 39.8262 },
        yearStart: 1096,
        yearEnd: 1097,
        phase: 'pilgrimage',
        description: 'Performed Hajj and visited the Prophet\'s Mosque.',
        descriptionAr: 'أداء فريضة الحج وزيارة المسجد النبوي.',
        works: [],
        activities: ['Hajj Pilgrimage', 'Ziyarat'],
        activitiesAr: ['الحج', 'الزيارة']
    },
    {
        id: 'tus-return',
        city: 'Tus',
        cityAr: 'طوس',
        coordinates: { lat: 36.4792, lng: 59.5097 },
        yearStart: 1097,
        yearEnd: 1106,
        phase: 'writing',
        description: 'Return to home. Founding a khanqah for Sufis.',
        descriptionAr: 'العودة إلى الوطن. تأسيس خانقاه للصوفية.',
        works: [
            {
                title: 'Ihya Ulum al-Din (Completed)',
                titleAr: 'إحياء علوم الدين',
                description: 'Completion of the Magnum Opus'
            },
            {
                title: 'Kimiya-yi Sa\'adat',
                titleAr: 'كيمياء السعادة',
                description: 'The Alchemy of Happiness'
            }
        ],
        activities: ['Writing', 'Teaching basics', 'Sufi practices'],
        activitiesAr: ['الكتابة', 'تعليم الأساسيات', 'الممارسات الصوفية']
    },
    {
        id: 'nishapur',
        city: 'Nishapur',
        cityAr: 'نيسابور',
        coordinates: { lat: 36.2061, lng: 58.7933 }, // Adjusted slightly for map visibility if needed
        yearStart: 1106,
        yearEnd: 1110,
        phase: 'teaching',
        description: 'Returned to teaching at Nizamiyya of Nishapur at the request of the Vizier.',
        descriptionAr: 'العودة للتدريس في نظامية نيسابور بطلب من الوزير.',
        works: [
            {
                title: 'Al-Munqidh min al-Dalal',
                titleAr: 'المنقذ من الضلال',
                description: 'Deliverance from Error (Autobiography)'
            },
            {
                title: 'Al-Mustasfa',
                titleAr: 'المستصفى',
                description: 'On Legal Theory'
            }
        ],
        activities: ['Public Teaching', 'Brief return to public life'],
        activitiesAr: ['التدريس العام', 'عودة قصيرة للحياة العامة']
    },
    {
        id: 'tus-final',
        city: 'Tus',
        cityAr: 'طوس',
        coordinates: { lat: 36.4792, lng: 59.5097 },
        yearStart: 1111,
        yearEnd: 1111,
        phase: 'seclusion',
        description: 'Final return to Tus. Passed away in 1111.',
        descriptionAr: 'العودة النهائية إلى طوس. توفي عام 1111.',
        works: [
            {
                title: 'Iljam al-Awamm',
                titleAr: 'إلجام العوام عن علم الكلام',
                description: 'Restraining the Commoners from Theology'
            }
        ],
        activities: ['Final days', 'Death'],
        activitiesAr: ['الأيام الأخيرة', 'الوفاة']
    }
];
