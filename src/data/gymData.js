/**
 * Single Source of Truth — Bliss Gym (ब्लिस जिम), Alwar, Rajasthan.
 * Data sourced from the verified Google Business Profile & Google Maps listing.
 * Changes made inside the live Admin Panel are persisted in localStorage and can be
 * copied back here using "Copy Updated gymData.js".
 */

export const initialGymData = {
  // Brand & Contact
  gymName: 'BLISS GYM',
  localName: 'ब्लिस जिम',
  ownerName: 'Mayank Khurana',
  ownerRole: 'Owner & Head Coach',
  tagline: 'All-Rounder Fitness Centre in Kala Kuan, Alwar.',
  adminPin: '1234',
  whatsappNumber: '918949446077', // Country code + digits only
  phoneDisplay: '+91 89494 46077',
  instagramHandle: '@blissgymofficial',
  instagramUrl: 'https://www.instagram.com/blissgymofficial/',
  facebookHandle: 'Bliss Gym | Alwar',
  facebookUrl: 'https://www.facebook.com/blissgymofficial/',
  googleMapsUrl:
    'https://www.google.com/maps/place/Bliss+Gym/@27.5470467,76.6010168,17z/data=!4m7!3m6!1s0x39729beb0611db05:0x90574b919337e9e6!8m2!3d27.5470467!4d76.6010168!10e1!16s%2Fg%2F11f9dvp4cc?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=27.5470467,76.6010168&z=16&output=embed',
  address: '2ka5, Kala Kuan, Housing Board, Aravali Vihar, Alwar, Rajasthan 301001',
  shortAddress: 'Kala Kuan, Housing Board, Alwar',
  streetLandmark: 'Brahma Kumaris Rajayoga Meditation Centre Rd • Adjacent to Dr. Shailendra Sharma Clinic',
  plusCode: 'GJW2+RC Alwar, Rajasthan',
  nearbyLandmarks: [
    'Adjacent to Dr. Shailendra Sharma Clinic',
    'Near Radha Krishnan Park',
    'Near Kala Kuan Tempo Stand',
    'Near Sri Venktesh Balaji Temple',
    'Close to Devvani Hospital & Manu Marg',
  ],
  operatingHours: 'Mon–Sat: 5:00 AM – 11:00 AM & 3:00 PM – 10:00 PM  •  Sun: Closed',
  typicalVisit: '30 min – 1.5 hr',

  // Google Reviews Summary (verified)
  rating: 5.0,
  reviewCount: 109,
  ratingBreakdown: [
    { stars: 5, count: 106 },
    { stars: 4, count: 2 },
    { stars: 3, count: 1 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ],
  reviewTopics: [
    { label: 'Ambience', count: 10 },
    { label: 'Trainer', count: 9 },
    { label: 'Zumba Classes', count: 3 },
    { label: 'Workout', count: 3 },
    { label: 'Fitness', count: 3 },
    { label: 'Affordability', count: 2 },
    { label: 'Dance', count: 2 },
    { label: 'Equipment', count: 2 },
    { label: 'Owner Attention', count: 2 },
  ],

  // Verified Amenities & Payment Methods
  amenities: [
    'Free Wi-Fi',
    'Clean Restroom',
    'Sanitization Facility',
    'Google Pay Accepted',
    'NFC Mobile Payments',
    'Family-Friendly Vibe',
  ],

  // Top Announcement Strip
  announcementText:
    '5.0★ Rated on Google (109 Reviews) • Gym, Cardio, Zumba, Yoga & Tabata Under One Roof in Kala Kuan, Alwar',
  announcementEnabled: true,

  // Hero Media & Copy
  heroImage:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80',
  heroEyebrow: 'Kala Kuan, Alwar • All-Rounder Fitness Centre',
  heroHeadline: 'Real Fitness. Family Vibe. Zero Pretense.',
  heroSubheadline:
    'Strength training, cardio, Zumba dance, yoga, Tabata, and step aerobics—all in one welcoming Alwar studio with personal attention from Mayank Khurana.',

  trustBadges: [
    '5.0★ (109 Google Reviews)',
    'Gym + Zumba + Yoga + Tabata',
    'Personal Owner Attention',
    'Affordable Local Pricing',
  ],

  // Programs / All-Rounder Offerings
  programs: [
    {
      id: 'strength',
      title: 'Strength & Weight Training',
      tag: 'Core Floor',
      description:
        'Well-maintained weight machines, free weights, and structured guidance to build strength, muscle, and posture safely.',
      highlights: ['Free Weights & Machines', 'Beginner Form Guidance', 'Natural Environment'],
    },
    {
      id: 'zumba',
      title: 'Zumba & Dance Fitness',
      tag: 'Member Favorite',
      description:
        'High-energy group Zumba and dance workouts designed to burn calories, boost stamina, and make fitness genuinely fun.',
      highlights: ['Female-Focused Sessions', 'High-Energy Music', 'All Fitness Levels'],
    },
    {
      id: 'yoga',
      title: 'Yoga & Mat Stretching',
      tag: 'Mind & Body',
      description:
        'Guided mat sessions focused on flexibility, core stability, breathing, and stress relief for everyday wellness.',
      highlights: ['Mobility & Flexibility', 'Stress Relief', 'Comfortable Mat Space'],
    },
    {
      id: 'tabata',
      title: 'Tabata & Step Aerobics',
      tag: 'Fat Burn',
      description:
        'Fast-paced interval conditioning with step-up risers and rhythmic aerobic drills built for endurance and toning.',
      highlights: ['Step-Up Risers', 'Timed Intervals', 'Stamina Building'],
    },
    {
      id: 'cardio',
      title: 'Cardio Zone',
      tag: 'Endurance',
      description:
        'Dedicated treadmills and stationary spin bikes to support fat loss, heart health, and warm-ups before lifting.',
      highlights: ['Treadmills', 'Spin & Stationary Bikes', '30–90 Min Workouts'],
    },
    {
      id: 'functional',
      title: 'Functional & Turf Training',
      tag: 'Athletic',
      description:
        'Artificial turf zone equipped with medicine balls and suspension straps for dynamic, full-body conditioning.',
      highlights: ['Indoor Turf Strip', 'Suspension Straps', 'Medicine Balls'],
    },
  ],

  // Membership Options (No fabricated prices — enter exact ₹ amounts in Admin Panel anytime!)
  plans: [
    {
      id: 'gym-cardio',
      name: 'Gym & Cardio',
      badge: 'Essential',
      highlighted: false,
      durationDays: 30,
      originalPrice: 0,
      price: 0,
      priceLabel: 'Affordable Rate',
      description:
        'Full access to well-maintained strength machines, free weights, treadmills, and spin bikes.',
      features: [
        'Strength & weight training floor',
        'Cardio zone (treadmills & spin bikes)',
        'Personal form guidance on the floor',
        'Free Wi-Fi, restroom & sanitization',
      ],
    },
    {
      id: 'all-rounder',
      name: 'All-Rounder Pass',
      badge: 'Most Popular',
      highlighted: true,
      durationDays: 30,
      originalPrice: 0,
      price: 0,
      priceLabel: 'Best Value',
      description:
        'The complete Bliss Gym experience—gym training plus every group fitness format under one roof.',
      features: [
        'Everything in Gym & Cardio',
        'Zumba & dance fitness classes',
        'Yoga & mat stretching sessions',
        'Tabata, step aerobics & turf zone',
        'Direct guidance from Mayank Khurana',
      ],
    },
    {
      id: 'zumba-fitness',
      name: 'Zumba & Group Batch',
      badge: 'Ladies Favorite',
      highlighted: false,
      durationDays: 30,
      originalPrice: 0,
      price: 0,
      priceLabel: 'Ask Latest Offer',
      description:
        'Fun, welcoming group workouts ideal for weight loss, stamina, and daily energy in a family-friendly setting.',
      features: [
        'High-energy Zumba & dance sessions',
        'Step aerobics & Tabata conditioning',
        'Guided yoga & relaxation cooldowns',
        'Comfortable & female-friendly vibe',
      ],
    },
  ],

  // Verified Operating Hours (Split Schedule — Mon–Sat, Sunday Closed)
  timings: [
    {
      id: 'morning',
      batchName: 'Morning Session',
      hours: '5:00 AM – 11:00 AM',
      days: 'Monday – Saturday',
      audience: 'Strength • Cardio • Zumba & Yoga',
      status: 'Open Mon–Sat',
      note: 'Energetic morning crowd. Ideal 30 min – 1.5 hr workouts.',
    },
    {
      id: 'break',
      batchName: 'Afternoon Break',
      hours: '11:00 AM – 3:00 PM',
      days: 'Monday – Saturday',
      audience: 'Studio Closed • Maintenance Window',
      status: 'Closed',
      note: 'Floor resets and sanitization before the evening session.',
    },
    {
      id: 'evening',
      batchName: 'Evening Session',
      hours: '3:00 PM – 10:00 PM',
      days: 'Monday – Saturday',
      audience: 'General Floor • Group Classes & Conditioning',
      status: 'Peak Energy',
      note: 'Great for after-college and after-office training with personal attention.',
    },
    {
      id: 'sunday',
      batchName: 'Sunday',
      hours: 'Closed',
      days: 'Every Sunday',
      audience: 'Weekly Rest & Recovery',
      status: 'Closed',
      note: 'Reopens Monday at 5:00 AM sharp.',
    },
  ],

  // Verified Google Reviews (names, ratings, relative times & exact text from Google Maps)
  reviews: [
    {
      id: 'rev-1',
      name: 'Gazal Solanki',
      rating: 5,
      date: '3 years ago',
      meta: 'Google Review • 3 reviews',
      tag: 'All-Rounder Fitness',
      quote:
        'Best superb experience of this bliss gym center — gyming, tabata, yoga, strength cardio, zumba dance etc. It is called all rounder fitness centre and very important very comfortable & home friendly atmosphere to relax our mind and body.',
    },
    {
      id: 'rev-2',
      name: 'Keshav Meena',
      rating: 5,
      date: '8 months ago',
      meta: 'Google Review • 5 reviews',
      tag: 'Ambience & Value',
      quote:
        'Very ambient place to workout and great location with affordable prices.',
    },
    {
      id: 'rev-3',
      name: 'deepika kapoor',
      rating: 5,
      date: '3 years ago',
      meta: 'Google Review • 4 reviews',
      tag: 'Family Vibe',
      quote:
        'AMAZING GYM, AMAZING WORKOUTS! The workouts are fun, the fellow members are inspiring .. Such a family vibe as soon as you walk in the doors .. I highly recommend checking this gym out.',
    },
    {
      id: 'rev-4',
      name: 'Poonam Chhabra',
      rating: 5,
      date: '3 years ago',
      meta: 'Google Review • 1 review',
      tag: 'Well Maintained',
      quote:
        'Best gym in the area quite affordable and all the machines are well maintained. Great experience. Good teacher with great personality.',
    },
    {
      id: 'rev-5',
      name: 'Sahil Mahawar',
      rating: 5,
      date: '3 years ago',
      meta: 'Google Review • 4 reviews',
      tag: 'Trainers & Owner',
      quote:
        'This rating is not about the gym only. It’s about the trainer and the owner too. Well kept equipments. Natural environment. Best trainers in town.',
    },
    {
      id: 'rev-6',
      name: 'Karishma Sushilkumar',
      rating: 5,
      date: '6 years ago',
      meta: 'Google Review • 4 reviews',
      tag: 'Quality & Support',
      quote:
        'Neha and Sandy were super fitness instructors! If you want to be challenged yet feel supported, this is the place for you. You’ve helped me initiate a shift in habits (nutrition and physical) and got me on the path to feeling stronger.',
    },
  ],

  // Owner & Guidance Highlights (no fake stock photos pretending to be real staff!)
  ownerNote: 'Personal attention from the owner & trainer on every workout',
  ownerHighlights: [
    'Personally praised by members as "mayank sir" & a supportive coach',
    'Focuses on safe form, habit building, and honest encouragement',
    'Natural, welcoming, zero-ego atmosphere for beginners and regulars',
    'Oversees gym floor, cardio, Zumba, yoga, Tabata & step aerobics',
  ],
  ownerQuote:
    'The gym is very nice.. all equipments are there in the gym. The owner personally gives attention to everyone. The environment is also very friendly.',
  ownerQuoteAuthor: 'jahnvi agarwal • Google Review',

  communityNotes: [
    {
      title: 'Female-Friendly Classes',
      detail:
        'Dedicated Zumba & dance fitness energy with a comfortable, home-friendly atmosphere praised across reviews and @blissgymofficial.',
    },
    {
      title: 'Zumba Praise From Members',
      detail:
        'Multiple reviewers specifically highlight Zumba classes, Tabata, and step aerobics alongside regular strength training.',
    },
    {
      title: 'Easy Digital Payments',
      detail:
        'Pay seamlessly with Google Pay or NFC mobile payments right at the reception desk.',
    },
  ],

  // Practical FAQs (tailored to Bliss Gym Alwar)
  faqs: [
    {
      id: 'faq-1',
      question: 'Where exactly is Bliss Gym located in Alwar?',
      answer:
        'We are at 2ka5, Kala Kuan, Housing Board, Aravali Vihar, Alwar, Rajasthan 301001 — on Brahma Kumaris Rajayoga Meditation Centre Rd, right next to Dr. Shailendra Sharma’s clinic. Nearby landmarks include Radha Krishnan Park, Kala Kuan Tempo Stand, and Sri Venktesh Balaji Temple.',
    },
    {
      id: 'faq-2',
      question: 'What are the daily gym timings and is Sunday open?',
      answer:
        'Bliss Gym runs Monday to Saturday in two sessions: Morning (5:00 AM – 11:00 AM) and Evening (3:00 PM – 10:00 PM). We take an afternoon break from 11:00 AM to 3:00 PM and remain closed on Sundays for recovery.',
    },
    {
      id: 'faq-3',
      question: 'What classes and workouts are included besides regular gym?',
      answer:
        'Members call us an "all-rounder fitness centre" because along with weight training and cardio (treadmills & spin bikes), we run Zumba & dance fitness, yoga, Tabata, step aerobics, and functional turf workouts.',
    },
    {
      id: 'faq-4',
      question: 'What are the membership fees?',
      answer:
        'We keep pricing genuinely affordable for Alwar residents (rated 5.0★ across 109 Google reviews). Because we run seasonal offers and flexible gym vs. all-rounder class options, message us on WhatsApp or call +91 89494 46077 for today’s exact fee.',
    },
    {
      id: 'faq-5',
      question: 'Is Bliss Gym comfortable for beginners and women?',
      answer:
        'Yes! Our biggest compliment on Google is the comfortable, family-friendly vibe and personal attention from Mayank Khurana. We also feature fun, female-focused Zumba and group fitness sessions.',
    },
    {
      id: 'faq-6',
      question: 'What facilities and payment options are available?',
      answer:
        'We offer free Wi-Fi, a clean restroom, sanitization facilities, indoor turf & mat zones, and accept Google Pay as well as NFC mobile payments.',
    },
  ],
};

export const STORAGE_KEY = 'bliss_gym_data_v1';
