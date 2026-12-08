// Each answer row: [points, 'main answer', 'alias', 'alias', ...]
// Common answers = 100 points. Rare answers = up to 1000 (the "deeper dive").
// Matching ignores capitals, spaces, punctuation, and tolerates small typos.
// Have someone knowledgeable review the Islamic questions before game day.
// Questions whose text starts with "TODO" are skipped automatically.

export const QUESTIONS = [
  {
    q: 'Name a prophet mentioned in the Quran (other than Muhammad ﷺ).',
    a: [
      [100, 'Isa', 'Jesus'], [100, 'Musa', 'Moses'], [100, 'Ibrahim', 'Abraham'], [100, 'Nuh', 'Noah'],
      [150, 'Adam'], [250, 'Yusuf', 'Joseph'], [300, 'Yunus', 'Jonah'], [300, 'Dawud', 'David'],
      [350, 'Sulaiman', 'Solomon', 'Sulayman'], [400, 'Ismail', 'Ishmael'], [400, 'Yaqub', 'Jacob'],
      [450, 'Harun', 'Aaron'], [500, 'Ayyub', 'Job'], [500, 'Ishaq', 'Isaac'], [600, 'Idris', 'Enoch'],
      [600, 'Zakariya', 'Zachariah'], [600, 'Yahya', 'John'], [650, 'Hud'], [650, 'Salih', 'Saleh'],
      [700, 'Lut', 'Lot'], [700, 'Shuayb', 'Shuaib'], [800, 'Ilyas', 'Elijah'], [900, 'Alyasa', 'Elisha'],
      [1000, 'Dhul-Kifl', 'Dhulkifl', 'Zulkifl'],
    ],
  },
  {
    q: 'Name something you will find in the MSA prayer room.',
    a: [
      [100, 'Prayer rug', 'Rug', 'Carpet', 'Prayer mat', 'Mat'], [100, 'Shoe rack', 'Shoes'],
      [150, 'Quran', 'Mushaf', 'Qurans'], [200, 'Tasbih', 'Prayer beads'], [200, 'Qibla sign', 'Qibla', 'Compass'],
      [250, 'Hijab', 'Scarf'], [300, 'Water bottle', 'Bottle'], [350, 'Pizza box', 'Pizza'],
      [400, 'Backpack', 'Bag'], [500, 'Lost sock', 'Sock', 'Single sock'], [700, 'Charger', 'Phone charger'],
      [900, 'Someone sleeping', 'Nap', 'Sleeping person'],
    ],
  },
  {
    q: 'Name a month of the Islamic calendar.',
    a: [
      [100, 'Ramadan', 'Ramadhan'], [150, 'Muharram'], [200, 'Shawwal'], [200, 'Dhul Hijjah', 'Dhul Hijja', 'Zul Hijjah'],
      [300, 'Rajab'], [300, 'Shaban', 'Shaaban'], [350, 'Safar'], [400, 'Rabi al-Awwal', 'Rabiul Awwal', 'Rabi 1'],
      [500, 'Dhul Qadah', 'Dhul Qida', 'Zul Qadah'], [600, 'Rabi al-Thani', 'Rabi al-Akhir', 'Rabi 2'],
      [700, 'Jumada al-Awwal', 'Jumada al-Ula', 'Jumada 1'], [800, 'Jumada al-Thani', 'Jumada al-Akhirah', 'Jumada 2'],
    ],
  },
  {
    q: 'Name a food you would expect at an MSA iftar.',
    a: [
      [100, 'Dates', 'Date'], [100, 'Samosa', 'Samosas'], [100, 'Water'], [150, 'Biryani', 'Rice'],
      [200, 'Chicken', 'Halal chicken'], [250, 'Pakora', 'Pakoras'], [300, 'Soup', 'Lentil soup', 'Shorba', 'Harira'],
      [350, 'Baklava'], [400, 'Falafel'], [450, 'Pizza'], [500, 'Jalebi'], [600, 'Rooh Afza', 'Rooh Afzah'],
      [700, 'Kunafa', 'Knafeh', 'Kunafah'], [750, 'Haleem'], [900, 'Qatayef', 'Katayef'],
    ],
  },
  {
    q: 'Name an excuse for being late to an MSA meeting.',
    a: [
      [100, 'Train', 'Subway', 'MTA', 'Delayed train'], [100, 'Class', 'Teacher', 'Homework'],
      [150, 'Test', 'Quiz', 'Exam'], [200, 'Lunch', 'Food'], [250, 'Forgot', 'Forgot about it'],
      [300, 'Bathroom'], [350, 'Elevator', 'Stairs'], [450, 'Got lost', 'Lost'], [500, 'Wrong room'],
      [600, 'Traffic', 'Bus'], [800, 'Was praying', 'Prayer'], [1000, 'I was already here', 'Already here'],
    ],
  },
  {
    q: 'Name a surah of the Quran.',
    a: [
      [100, 'Al-Fatiha', 'Fatiha'], [100, 'Al-Ikhlas', 'Ikhlas'], [100, 'Al-Baqarah', 'Baqarah'], [150, 'Yasin', 'Ya-Sin'],
      [150, 'Al-Kahf', 'Kahf'], [150, 'An-Nas', 'Nas'], [200, 'Ar-Rahman', 'Rahman'], [200, 'Al-Falaq', 'Falaq'],
      [250, 'Al-Mulk', 'Mulk'], [250, 'Al-Kawthar', 'Kawthar', 'Kauthar'], [300, 'Al-Asr', 'Asr'],
      [300, 'Al-Imran', 'Ali Imran'], [350, 'Maryam'], [350, 'Yusuf'], [350, 'An-Nisa', 'Nisa'],
      [450, 'Al-Maidah', 'Maidah'], [500, 'Al-Anam', 'Anam'], [600, 'Al-Anfal', 'Anfal'], [650, 'At-Tawbah', 'Tawbah'],
      [700, 'Taha', 'Ta-Ha'], [700, 'An-Nur', 'Nur'], [800, 'Luqman'], [900, 'Al-Ankabut', 'Ankabut'], [1000, 'As-Sajdah', 'Sajdah'],
    ],
  },
  {
    q: 'Name something that happens at Friday Jummah.',
    a: [
      [100, 'Khutbah', 'Sermon', 'Speech'], [100, 'Prayer', 'Salah', 'Jummah prayer'], [100, 'Wudu', 'Ablution'],
      [150, 'Lines', 'Rows', 'Line up'], [200, 'Running late', 'Late'], [250, 'Sleeping', 'Napping'],
      [300, 'Shoes go missing', 'Missing shoes', 'Lost shoes'], [350, 'Announcements'],
      [450, 'Free pizza', 'Pizza'], [500, 'Phone rings', 'Phone ringing'], [600, 'Hugs', 'Salaam', 'Handshakes'],
      [800, 'Someone forgets socks', 'Forgot socks', 'No socks'],
    ],
  },
  {
    q: 'Name an Islamic holiday, special night, or special day.',
    a: [
      [100, 'Eid al-Fitr', 'Eid ul Fitr', 'Eid'], [100, 'Eid al-Adha', 'Eid ul Adha'], [150, 'Ramadan', 'Ramadhan'],
      [250, 'Jummah', 'Friday'], [300, 'Laylat al-Qadr', 'Night of Power', 'Lailatul Qadr'],
      [450, 'Ashura', 'Day of Ashura'], [500, 'Mawlid', 'Mawlid an-Nabi'], [600, 'Isra and Miraj', 'Isra Miraj', 'Israa Miraj'],
      [700, 'Day of Arafah', 'Arafah', 'Arafat'], [800, 'Islamic New Year', 'Hijri New Year'],
      [900, 'Shab-e-Barat', 'Mid-Shaban', 'Laylat al-Baraat'],
    ],
  },
  {
    q: 'Name something you would bring to a MIST competition day.',
    a: [
      [100, 'Water bottle', 'Water'], [100, 'Phone charger', 'Charger'], [150, 'Snacks', 'Food'],
      [200, 'Prayer mat', 'Prayer rug'], [250, 'Team shirt', 'Shirt', 'Hoodie', 'Jersey'], [300, 'Quran', 'Mushaf'],
      [350, 'Pen', 'Pens', 'Pencil'], [400, 'Notes', 'Index cards', 'Notebook'], [500, 'Lanyard', 'ID', 'Badge'],
      [600, 'Nerves', 'Anxiety'], [800, 'Confidence'], [1000, 'Emotional support samosa', 'Samosa'],
    ],
  },
  {
    q: 'Name a country where most people are Muslim.',
    a: [
      [100, 'Saudi Arabia'], [100, 'Pakistan'], [100, 'Indonesia'], [100, 'Egypt'], [150, 'Turkey', 'Turkiye'],
      [150, 'Iran'], [150, 'Bangladesh'], [200, 'Iraq'], [250, 'Morocco'], [250, 'Algeria'], [250, 'Afghanistan'],
      [300, 'Jordan'], [350, 'Malaysia'], [450, 'Somalia'], [600, 'Senegal'], [650, 'Uzbekistan'],
      [800, 'Niger'], [900, 'Tajikistan'], [900, 'Albania'], [1000, 'Kosovo'],
    ],
  },
  {
    q: 'Name something you would hear at an MSA meeting.',
    a: [
      [100, 'Assalamu alaykum', 'Salam', 'Salaam'], [100, 'Bismillah'], [100, 'Mashallah'], [100, 'Inshallah'],
      [150, 'Alhamdulillah'], [150, 'Walaikum assalam', 'Wa alaykum assalam'], [200, 'Subhanallah'],
      [250, 'Jazakallah', 'Jazakallahu khair'], [300, 'Astaghfirullah'], [350, 'The pizza is here', 'Pizza'],
      [400, 'Wallahi'], [500, 'Who has the key', 'Where is the key'], [600, 'Can someone unlock the room', 'Unlock the room'],
      [700, 'We need more volunteers', 'Volunteers'],
    ],
  },
  {
    q: 'Name a place connected to Hajj.',
    a: [
      [100, 'Mecca', 'Makkah'], [100, 'Kaaba', 'Kabah'], [200, 'Medina', 'Madinah'], [300, 'Arafat', 'Mount Arafat', 'Arafah'],
      [350, 'Zamzam', 'Well of Zamzam'], [400, 'Mina'], [500, 'Muzdalifah'], [500, 'Safa'], [500, 'Marwa'],
      [700, 'Jamarat', 'Jamrat'], [800, 'Masjid al-Haram', 'Grand Mosque'], [900, 'Maqam Ibrahim', 'Station of Abraham'],
    ],
  },
  {
    q: 'Name something an MSA does for events or fundraising.',
    a: [
      [100, 'Bake sale', 'Food sale'], [150, 'Iftar', 'Community iftar'], [150, 'Charity drive', 'Donation drive'],
      [200, 'Eid party', 'Eid celebration'], [250, 'Game night'], [300, 'Movie night'],
      [350, 'Basketball tournament', 'Tournament'], [400, 'Guest speaker', 'Panel', 'Speaker'],
      [500, 'Henna night', 'Henna'], [500, 'Quiz night', 'Trivia night'], [600, 'Car wash'],
      [800, 'Samosa sale', 'Samosa fundraiser'],
    ],
  },
  {
    q: 'Name something people do in Ramadan besides fasting.',
    a: [
      [100, 'Pray', 'Prayer', 'Salah'], [100, 'Read Quran', 'Recite Quran', 'Quran'], [150, 'Taraweeh', 'Tarawih'],
      [150, 'Give charity', 'Charity', 'Sadaqah', 'Zakat'], [200, 'Iftar', 'Break fast'], [250, 'Suhoor', 'Sehri'],
      [300, 'Make dua', 'Dua'], [350, 'Visit family', 'Family'], [450, 'Sleep', 'Nap'],
      [600, 'Check the clock for Maghrib', 'Watch the clock', 'Check the time'], [800, 'Complain about homework', 'Homework'],
    ],
  },
  {
    q: 'Name something that is part of Eid.',
    a: [
      [100, 'Eid prayer', 'Prayer', 'Salah'], [100, 'Eidi', 'Money', 'Gift money'], [100, 'New clothes', 'Clothes', 'Dressing up'],
      [150, 'Family', 'Family visits'], [150, 'Gifts', 'Presents'], [200, 'Sweets', 'Desserts', 'Sheer khurma'],
      [250, 'Henna', 'Mehndi'], [300, 'Biryani', 'Big meal'], [350, 'Special breakfast', 'Breakfast'],
      [400, 'Takbir', 'Takbeer'], [450, 'Zakat al-Fitr', 'Fitrana', 'Charity'], [600, 'Eid photos', 'Pictures', 'Photos'],
      [800, 'Sleeping afterward', 'Nap'],
    ],
  },

  // ---- BRONX SCI MSA HISTORY: FILL THESE IN WITH REAL FACTS ----
  // Replace the TODO text and answers. They are skipped until you change "TODO".
  {
    q: 'TODO: Add a Bronx Science MSA history question here.',
    a: [[500, 'FILL IN']],
  },
  {
    q: 'TODO: Add a second Bronx Science MSA history question here.',
    a: [[500, 'FILL IN']],
  },
];
