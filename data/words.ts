export interface Word {
    id: string;
    word: string;
    category: string;
    bannedWords?: string[];
    modeCompatibility: ('classic' | 'taboo' | 'oneword' | 'reverse' | 'soundonly')[];
    tier: 1 | 2 | 3;
}

export const WORDS: Word[] = [
    // --- CELEBRITIES ---
    { id: 'c1', word: 'Beyoncé', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['singer', 'formation', 'destiny', 'jayz'], tier: 1 },
    { id: 'c2', word: 'Denzel Washington', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['actor', 'training', 'day', 'equalizer'], tier: 1 },
    { id: 'c3', word: 'Taylor Swift', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['singer', 'pop', 'country', 'era'], tier: 1 },
    { id: 'c4', word: 'Lionel Messi', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['football', 'soccer', 'barcelona', 'argentina'], tier: 1 },
    { id: 'c5', word: 'Drake', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['rapper', 'singer', 'canada', 'ovo'], tier: 1 },
    { id: 'c6', word: 'Eliud Kipchoge', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['marathon', 'runner', 'athletics', 'kenya'], tier: 1 },
    { id: 'c7', word: 'Lupita Nyong\'o', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['actress', 'oscar', 'black', 'panther'], tier: 1 },
    { id: 'c8', word: 'Rihanna', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['singer', 'fenty', 'umbrella', 'barbados'], tier: 1 },
    { id: 'c9', word: 'Cristiano Ronaldo', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['football', 'soccer', 'portugal', 'cr7'], tier: 1 },
    { id: 'c10', word: 'Sauti Sol', category: 'celebrities', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['band', 'music', 'kenya', 'melanin'], tier: 1 },

    // --- PLACES ---
    { id: 'p1', word: 'Eiffel Tower', category: 'places', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['paris', 'tower', 'france', 'landmark'], tier: 1 },
    { id: 'p2', word: 'Great Wall of China', category: 'places', modeCompatibility: ['classic', 'taboo'], bannedWords: ['china', 'wall', 'beijing', 'stone'], tier: 1 },
    { id: 'p3', word: 'Grand Canyon', category: 'places', modeCompatibility: ['classic', 'taboo'], bannedWords: ['arizona', 'canyon', 'river', 'valley'], tier: 1 },
    { id: 'p4', word: 'Mount Kilimanjaro', category: 'places', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['mountain', 'tanzania', 'climb', 'peak'], tier: 1 },
    { id: 'p5', word: 'Times Square', category: 'places', modeCompatibility: ['classic', 'taboo'], bannedWords: ['new', 'york', 'billboards', 'broadway'], tier: 1 },
    { id: 'p6', word: 'Nairobi', category: 'places', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['city', 'kenya', 'capital', 'green'], tier: 1 },
    { id: 'p7', word: 'Mombasa', category: 'places', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['beach', 'ocean', 'coast', 'kenya'], tier: 1 },
    { id: 'p8', word: 'Maasai Mara', category: 'places', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['safari', 'wildlife', 'kenya', 'animals'], tier: 1 },
    { id: 'p9', word: 'London', category: 'places', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['england', 'uk', 'big', 'ben'], tier: 1 },
    { id: 'p10', word: 'Tokyo', category: 'places', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['japan', 'city', 'anime', 'capital'], tier: 1 },

    // --- ANIMALS ---
    { id: 'a1', word: 'Lion', category: 'animals', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['king', 'cat', 'roar', 'wild'], tier: 1 },
    { id: 'a2', word: 'Elephant', category: 'animals', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['trunk', 'big', 'tusks', 'grey'], tier: 1 },
    { id: 'a3', word: 'Giraffe', category: 'animals', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['neck', 'tall', 'spots', 'yellow'], tier: 1 },
    { id: 'a4', word: 'Cheetah', category: 'animals', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['fast', 'spots', 'run', 'cat'], tier: 1 },
    { id: 'a5', word: 'Penguin', category: 'animals', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['bird', 'ice', 'fly', 'waddle'], tier: 1 },
    { id: 'a6', word: 'Kangaroo', category: 'animals', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['jump', 'australia', 'pouch', 'hop'], tier: 1 },
    { id: 'a7', word: 'Dolphin', category: 'animals', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['water', 'sea', 'swim', 'smart'], tier: 1 },
    { id: 'a8', word: 'Chimpanzee', category: 'animals', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['monkey', 'ape', 'banana', 'smart'], tier: 1 },
    { id: 'a9', word: 'Panda', category: 'animals', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['black', 'white', 'bamboo', 'china'], tier: 1 },
    { id: 'a10', word: 'Snake', category: 'animals', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['slither', 'bite', 'hiss', 'crawly'], tier: 1 },

    // --- MOVIES ---
    { id: 'm1', word: 'Titanic', category: 'movies', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['ship', 'iceberg', 'leo', 'sink'], tier: 1 },
    { id: 'm2', word: 'Avatar', category: 'movies', modeCompatibility: ['classic', 'taboo'], bannedWords: ['blue', 'alien', 'pandora', 'cameron'], tier: 1 },
    { id: 'm3', word: 'The Lion King', category: 'movies', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['simba', 'mufasa', 'disney', 'scar'], tier: 1 },
    { id: 'm4', word: 'Black Panther', category: 'movies', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['wakanda', 'chadwick', 'marvel', 'hero'], tier: 1 },
    { id: 'm5', word: 'Spider-Man', category: 'movies', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['web', 'peter', 'parker', 'marvel'], tier: 1 },
    { id: 'm6', word: 'Barbie', category: 'movies', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['pink', 'doll', 'ken', 'margot'], tier: 1 },
    { id: 'm7', word: 'Inception', category: 'movies', modeCompatibility: ['classic', 'taboo'], bannedWords: ['dream', 'top', 'dicaprio', 'spin'], tier: 1 },
    { id: 'm8', word: 'The Matrix', category: 'movies', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['neo', 'pill', 'red', 'blue'], tier: 1 },
    { id: 'm9', word: 'Oppenheimer', category: 'movies', modeCompatibility: ['classic', 'taboo'], bannedWords: ['bomb', 'atomic', 'physicist', 'cillian'], tier: 1 },
    { id: 'm10', word: 'Jurassic Park', category: 'movies', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['dinosaur', 't-rex', 'island', 'cloned'], tier: 1 },

    // --- PROFESSIONS ---
    { id: 'pr1', word: 'Doctor', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['hospital', 'sick', 'medicine', 'stethoscope'], tier: 1 },
    { id: 'pr2', word: 'Teacher', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['school', 'student', 'class', 'learn'], tier: 1 },
    { id: 'pr3', word: 'Police Officer', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['cop', 'arrest', 'badge', 'law'], tier: 1 },
    { id: 'pr4', word: 'Pilot', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['plane', 'fly', 'airport', 'cockpit'], tier: 1 },
    { id: 'pr5', word: 'Lawyer', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['court', 'judge', 'sue', 'case'], tier: 1 },
    { id: 'pr6', word: 'Chef', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['cook', 'food', 'restaurant', 'kitchen'], tier: 1 },
    { id: 'pr7', word: 'Musician', category: 'professions', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['sing', 'instrument', 'song', 'play'], tier: 1 },
    { id: 'pr8', word: 'Software Developer', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['code', 'computer', 'program', 'bugs'], tier: 1 },
    { id: 'pr9', word: 'Firefighter', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['fire', 'hose', 'truck', 'smoke'], tier: 1 },
    { id: 'pr10', word: 'Artist', category: 'professions', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['paint', 'draw', 'brush', 'canvas'], tier: 1 },

    // --- FOOD ---
    { id: 'f1', word: 'Pizza', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['cheese', 'slice', 'pepperoni', 'italian'], tier: 1 },
    { id: 'f2', word: 'Burger', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['bun', 'patty', 'beef', 'fastfood'], tier: 1 },
    { id: 'f3', word: 'French Fries', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['potato', 'chips', 'salt', 'ketchup'], tier: 1 },
    { id: 'f4', word: 'Chapati', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['flatbread', 'flour', 'kenya', 'fry'], tier: 1 },
    { id: 'f5', word: 'Ugali', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['maize', 'flour', 'kenya', 'meal'], tier: 1 },
    { id: 'f6', word: 'Nyama Choma', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['meat', 'roast', 'goat', 'beef'], tier: 1 },
    { id: 'f7', word: 'Samosa', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['triangle', 'meat', 'pastry', 'snack'], tier: 1 },
    { id: 'f8', word: 'Ice Cream', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['cold', 'cone', 'sweet', 'scoop'], tier: 1 },
    { id: 'f9', word: 'Chocolate', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['sweet', 'bar', 'dark', 'milk'], tier: 1 },
    { id: 'f10', word: 'Pilau', category: 'food', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['rice', 'spiced', 'swahili', 'meat'], tier: 1 },

    // --- CAMPUS ---
    { id: 'ca1', word: 'Exams', category: 'campus', modeCompatibility: ['classic', 'taboo'], bannedWords: ['test', 'study', 'fail', 'paper'], tier: 1 },
    { id: 'ca2', word: 'Lecture', category: 'campus', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['class', 'professor', 'hall', 'talk'], tier: 1 },
    { id: 'ca3', word: 'Hostel', category: 'campus', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['room', 'sleep', 'dorm', 'residence'], tier: 1 },
    { id: 'ca4', word: 'Graduation', category: 'campus', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['gown', 'degree', 'cap', 'finish'], tier: 1 },
    { id: 'ca5', word: 'Semester', category: 'campus', modeCompatibility: ['classic', 'taboo'], bannedWords: ['term', 'months', 'academic', 'year'], tier: 1 },
    { id: 'ca6', word: 'Student ID', category: 'campus', modeCompatibility: ['classic', 'taboo'], bannedWords: ['card', 'identity', 'gate', 'photo'], tier: 1 },
    { id: 'ca7', word: 'Assignment', category: 'campus', modeCompatibility: ['classic', 'taboo'], bannedWords: ['homework', 'write', 'submit', 'marks'], tier: 1 },
    { id: 'ca8', word: 'Library', category: 'campus', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['books', 'quiet', 'study', 'read'], tier: 1 },
    { id: 'ca9', word: 'Strike', category: 'campus', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['riot', 'police', 'teargas', 'protest'], tier: 1 },
    { id: 'ca10', word: 'Retake', category: 'campus', modeCompatibility: ['classic', 'taboo'], bannedWords: ['fail', 'repeat', 'exam', 'class'], tier: 1 },

    // --- MATATU CULTURE ---
    { id: 'ma1', word: 'Conductor', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['donda', 'fare', 'money', 'matatu'], tier: 1 },
    { id: 'ma2', word: 'Driver', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['steer', 'wheel', 'road', 'drive'], tier: 1 },
    { id: 'ma3', word: 'Loud Music', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['bass', 'volume', 'speakers', 'sound'], tier: 1 },
    { id: 'ma4', word: 'Graffiti', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['art', 'paint', 'walls', 'drawings'], tier: 1 },
    { id: 'ma5', word: 'Traffic Jam', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['cars', 'road', 'gridlock', 'slow'], tier: 1 },
    { id: 'ma6', word: 'Fare', category: 'matatu', modeCompatibility: ['classic', 'taboo'], bannedWords: ['money', 'pay', 'ticket', 'trip'], tier: 1 },
    { id: 'ma7', word: 'Manyanga', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['fancy', 'screens', 'matatu', 'cool'], tier: 1 },
    { id: 'ma8', word: 'Hooting', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['horn', 'sound', 'noise', 'car'], tier: 1 },
    { id: 'ma9', word: 'Saccos', category: 'matatu', modeCompatibility: ['classic', 'taboo'], bannedWords: ['association', 'bus', 'group', 'route'], tier: 1 },
    { id: 'ma10', word: 'Rongai', category: 'matatu', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['route', 'matatu', 'dust', 'far'], tier: 1 },

    // --- SPORTS ---
    { id: 's1', word: 'Football', category: 'sports', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['soccer', 'ball', 'kick', 'goal'], tier: 1 },
    { id: 's2', word: 'Basketball', category: 'sports', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['hoop', 'dunk', 'bounce', 'court'], tier: 1 },
    { id: 's3', word: 'Athletics', category: 'sports', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['run', 'track', 'race', 'sprint'], tier: 1 },
    { id: 's4', word: 'Rugby', category: 'sports', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['tackle', 'oval', 'scrum', 'pitch'], tier: 1 },
    { id: 's5', word: 'Tennis', category: 'sports', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['racket', 'court', 'net', 'ball'], tier: 1 },
    { id: 's6', word: 'Marathon', category: 'sports', modeCompatibility: ['classic', 'taboo'], bannedWords: ['long', 'run', 'miles', 'kipchoge'], tier: 1 },
    { id: 's7', word: 'Referee', category: 'sports', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['whistle', 'card', 'judge', 'rule'], tier: 1 },
    { id: 's8', word: 'Red Card', category: 'sports', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['foul', 'send', 'off', 'referee'], tier: 1 },
    { id: 's9', word: 'Olympics', category: 'sports', modeCompatibility: ['classic', 'taboo'], bannedWords: ['games', 'gold', 'medal', 'rings'], tier: 1 },
    { id: 's10', word: 'Formula 1', category: 'sports', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['race', 'car', 'hamilton', 'track'], tier: 1 },

    // --- DATING (TIER 2) ---
    { id: 'd1', word: 'Ghosting', category: 'dating', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['ignore', 'text', 'disappear', 'reply'], tier: 2 },
    { id: 'd2', word: 'Situationship', category: 'dating', modeCompatibility: ['classic', 'taboo'], bannedWords: ['relationship', 'friends', 'complicated', 'label'], tier: 2 },
    { id: 'd3', word: 'First Date', category: 'dating', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['meet', 'coffee', 'dinner', 'awkward'], tier: 2 },
    { id: 'd4', word: 'Valentine\'s', category: 'dating', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['flowers', 'chocolate', 'february', 'love'], tier: 2 },
    { id: 'd5', word: 'Left on Read', category: 'dating', modeCompatibility: ['classic', 'taboo'], bannedWords: ['blue', 'ticks', 'ignore', 'message'], tier: 2 },
    { id: 'd6', word: 'Heartbreak', category: 'dating', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['cry', 'sad', 'breakup', 'pain'], tier: 2 },
    { id: 'd7', word: 'Love Letter', category: 'dating', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['write', 'paper', 'notes', 'feelings'], tier: 2 },
    { id: 'd8', word: 'Match', category: 'dating', modeCompatibility: ['classic', 'taboo'], bannedWords: ['tinder', 'swipe', 'right', 'online'], tier: 2 },
    { id: 'd9', word: 'Spark', category: 'dating', modeCompatibility: ['classic', 'taboo'], bannedWords: ['chemistry', 'feeling', 'attraction', 'connection'], tier: 2 },
    { id: 'd10', word: 'Hookup', category: 'dating', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['night', 'stand', 'casual', 'kiss'], tier: 2 },

    // --- NAIROBI NIGHTLIFE (TIER 2) ---
    { id: 'n1', word: 'Wet Bar', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['drink', 'club', 'party', 'kicc'], tier: 2 },
    { id: 'n2', word: 'Club', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['bar', 'drink', 'music', 'dance'], tier: 2 },
    { id: 'n3', word: 'DJ', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['music', 'mix', 'headphones', 'scratch'], tier: 2 },
    { id: 'n4', word: 'Cocktails', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['glass', 'alcohol', 'mix', 'mojito'], tier: 2 },
    { id: 'n5', word: 'Bouncer', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['security', 'gate', 'big', 'guard'], tier: 2 },
    { id: 'n6', word: 'Shots', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['tequila', 'glass', 'small', 'drink'], tier: 2 },
    { id: 'n7', word: 'VIP', category: 'nightlife', modeCompatibility: ['classic', 'taboo'], bannedWords: ['section', 'lounges', 'expensive', 'reserved'], tier: 2 },
    { id: 'n8', word: 'Hangover', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['headache', 'morning', 'sick', 'alcohol'], tier: 2 },
    { id: 'n9', word: 'Shisha', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['smoke', 'hookah', 'pipe', 'coal'], tier: 2 },
    { id: 'n10', word: 'Tequila', category: 'nightlife', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['shot', 'lemon', 'salt', 'mexico'], tier: 2 },

    // --- RELATIONSHIP RED FLAGS (TIER 2) ---
    { id: 'r1', word: 'Checking Phone', category: 'redflags', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['secret', 'spy', 'text', 'password'], tier: 2 },
    { id: 'r2', word: 'Ex-Talk', category: 'redflags', modeCompatibility: ['classic', 'taboo'], bannedWords: ['past', 'girlfriend', 'boyfriend', 'compare'], tier: 2 },
    { id: 'r3', word: 'Love Bombing', category: 'redflags', modeCompatibility: ['classic', 'taboo'], bannedWords: ['gifts', 'attention', 'early', 'obsessed'], tier: 2 },
    { id: 'r4', word: 'Gaslighting', category: 'redflags', modeCompatibility: ['classic', 'taboo'], bannedWords: ['manipulate', 'crazy', 'truth', 'lie'], tier: 2 },
    { id: 'r5', word: 'Ignoring Texts', category: 'redflags', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['reply', 'hours', 'ghost', 'wait'], tier: 2 },
    { id: 'r6', word: 'Being Late', category: 'redflags', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['clock', 'wait', 'delay', 'time'], tier: 2 },
    { id: 'r7', word: 'Secretive', category: 'redflags', modeCompatibility: ['classic', 'taboo'], bannedWords: ['hide', 'lying', 'locked', 'private'], tier: 2 },
    { id: 'r8', word: 'Jealousy', category: 'redflags', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['mad', 'possessive', 'friends', 'envy'], tier: 2 },
    { id: 'r9', word: 'Lies', category: 'redflags', modeCompatibility: ['classic', 'taboo'], bannedWords: ['truth', 'fake', 'story', 'honest'], tier: 2 },
    { id: 'r10', word: 'Controlling', category: 'redflags', modeCompatibility: ['classic', 'taboo'], bannedWords: ['bossy', 'clothes', 'friends', 'rules'], tier: 2 },

    // --- SHENG (TIER 2) ---
    { id: 'sh1', word: 'Mbogi', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['crew', 'friends', 'group', 'sheng'], tier: 2 },
    { id: 'sh2', word: 'Kanairo', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['nairobi', 'city', 'sheng', 'kenya'], tier: 2 },
    { id: 'sh3', word: 'Form', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['plan', 'plot', 'night', 'sheng'], tier: 2 },
    { id: 'sh4', word: 'Luku', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword', 'reverse'], bannedWords: ['clothes', 'fit', 'drip', 'wear'], tier: 2 },
    { id: 'sh5', word: 'Rieng', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['happenings', 'vibes', 'plot', 'sheng'], tier: 2 },
    { id: 'sh6', word: 'Chani', category: 'sheng', modeCompatibility: ['classic', 'taboo'], bannedWords: ['money', 'rich', 'cash', 'sheng'], tier: 2 },
    { id: 'sh7', word: 'Base', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['spot', 'hangout', 'location', 'local'], tier: 2 },
    { id: 'sh8', word: 'Rada', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['alert', 'mindset', 'vibe', 'check'], tier: 2 },
    { id: 'sh9', word: 'Nduthi', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['boda', 'motorcycle', 'ride', 'bike'], tier: 2 },
    { id: 'sh10', word: 'Chapaa', category: 'sheng', modeCompatibility: ['classic', 'taboo', 'oneword'], bannedWords: ['money', 'cash', 'coins', 'notes'], tier: 2 },

    // --- WHATSAPP DRAMA (TIER 2) ---
    { id: 'w1', word: 'Blue Ticks', category: 'whatsapp', modeCompatibility: ['classic', 'taboo'], bannedWords: ['read', 'ignore', 'whatsapp', 'ticks'], tier: 2 },
    { id: 'w2', word: 'Typing...', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['wait', 'write', 'status', 'bubble'], tier: 2 },
    { id: 'w3', word: 'Group Admin', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['boss', 'remove', 'add', 'rules'], tier: 2 },
    { id: 'w4', word: 'Forwarded Message', category: 'whatsapp', modeCompatibility: ['classic', 'taboo'], bannedWords: ['copy', 'spam', 'arrow', 'many'], tier: 2 },
    { id: 'w5', word: 'Muted', category: 'whatsapp', modeCompatibility: ['classic', 'taboo'], bannedWords: ['silent', 'notifications', 'group', 'chat'], tier: 2 },
    { id: 'w6', word: 'Left Group', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['leave', 'exit', 'removed', 'admin'], tier: 2 },
    { id: 'w7', word: 'Status Update', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['stories', 'photo', 'view', 'hours'], tier: 2 },
    { id: 'w8', word: 'Voice Note', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['audio', 'record', 'listen', 'speak'], tier: 2 },
    { id: 'w9', word: 'Meme', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['joke', 'funny', 'photo', 'share'], tier: 2 },
    { id: 'w10', word: 'Screenshot', category: 'whatsapp', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['save', 'photo', 'chat', 'receipts'], tier: 2 },

    // --- BAR TALK (TIER 3) ---
    { id: 'b1', word: 'After-party', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['party', 'late', 'night', 'drink'], tier: 3 },
    { id: 'b2', word: 'Round of drinks', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['buy', 'glasses', 'everyone', 'alcohol'], tier: 3 },
    { id: 'b3', word: 'Happy Hour', category: 'bartalk', modeCompatibility: ['classic', 'taboo'], bannedWords: ['discount', 'cheap', 'drink', 'early'], tier: 3 },
    { id: 'b4', word: 'Coaster', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['paper', 'mat', 'glass', 'table'], tier: 3 },
    { id: 'b5', word: 'Barstool', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['chair', 'tall', 'sit', 'counter'], tier: 3 },
    { id: 'b6', word: 'Cheers', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['toast', 'clink', 'glasses', 'drink'], tier: 3 },
    { id: 'b7', word: 'On the rocks', category: 'bartalk', modeCompatibility: ['classic', 'taboo'], bannedWords: ['ice', 'whiskey', 'glass', 'drink'], tier: 3 },
    { id: 'b8', word: 'Tab', category: 'bartalk', modeCompatibility: ['classic', 'taboo'], bannedWords: ['bill', 'pay', 'open', 'card'], tier: 3 },
    { id: 'b9', word: 'Bartender', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['serve', 'mix', 'drinks', 'worker'], tier: 3 },
    { id: 'b10', word: 'Draft Beer', category: 'bartalk', modeCompatibility: ['classic', 'taboo', 'soundonly'], bannedWords: ['tap', 'glass', 'pour', 'alcohol'], tier: 3 },

    // --- GROWN HUMOR (TIER 3) ---
    { id: 'g1', word: 'Midlife crisis', category: 'grownhumor', modeCompatibility: ['classic', 'taboo'], bannedWords: ['age', 'car', 'buying', 'forty'], tier: 3 },
    { id: 'g2', word: 'Tax returns', category: 'grownhumor', modeCompatibility: ['classic', 'taboo'], bannedWords: ['money', 'government', 'filing', 'kra'], tier: 3 },
    { id: 'g3', word: 'Bills', category: 'grownhumor', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['pay', 'rent', 'water', 'electricity'], tier: 3 },
    { id: 'g4', word: 'Coffee addiction', category: 'grownhumor', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['cup', 'morning', 'drink', 'caffeine'], tier: 3 },
    { id: 'g5', word: 'Sleeping early', category: 'grownhumor', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['bed', 'night', 'tired', 'old'], tier: 3 },
    { id: 'g6', word: 'Back pain', category: 'grownhumor', modeCompatibility: ['classic', 'taboo', 'soundonly', 'reverse'], bannedWords: ['hurt', 'old', 'spine', 'bend'], tier: 3 },
    { id: 'g7', word: 'Groceries', category: 'grownhumor', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['food', 'buy', 'supermarket', 'bag'], tier: 3 },
    { id: 'g8', word: 'Budgeting', category: 'grownhumor', modeCompatibility: ['classic', 'taboo'], bannedWords: ['money', 'plan', 'save', 'spend'], tier: 3 },
    { id: 'g9', word: 'Salary', category: 'grownhumor', modeCompatibility: ['classic', 'taboo'], bannedWords: ['money', 'month', 'pay', 'work'], tier: 3 },
    { id: 'g10', word: 'Mortgage', category: 'grownhumor', modeCompatibility: ['classic', 'taboo'], bannedWords: ['house', 'loan', 'bank', 'pay'], tier: 3 },

    // --- PARENTS CANT (TIER 3) ---
    { id: 'pc1', word: 'When I was your age', category: 'parentscant', modeCompatibility: ['classic', 'taboo'], bannedWords: ['young', 'story', 'compare', 'past'], tier: 3 },
    { id: 'pc2', word: 'Go ask your mother', category: 'parentscant', modeCompatibility: ['classic', 'taboo'], bannedWords: ['dad', 'permission', 'mom', 'parent'], tier: 3 },
    { id: 'pc3', word: 'We have food at home', category: 'parentscant', modeCompatibility: ['classic', 'taboo'], bannedWords: ['mcdonalds', 'restaurant', 'buy', 'eat'], tier: 3 },
    { id: 'pc4', word: 'Turn off that light', category: 'parentscant', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['electricity', 'bills', 'room', 'dark'], tier: 3 },
    { id: 'pc5', word: 'Because I said so', category: 'parentscant', modeCompatibility: ['classic', 'taboo'], bannedWords: ['why', 'reason', 'rules', 'obey'], tier: 3 },
    { id: 'pc6', word: 'Where is my remote', category: 'parentscant', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['tv', 'channels', 'controller', 'sofa'], tier: 3 },
    { id: 'pc7', word: 'Always on that phone', category: 'parentscant', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['screen', 'social', 'internet', 'device'], tier: 3 },
    { id: 'pc8', word: 'Close that door', category: 'parentscant', modeCompatibility: ['classic', 'taboo', 'reverse'], bannedWords: ['open', 'room', 'privacy', 'parent'], tier: 3 }
];

export const CATEGORIES = {
    tier1: [
        { id: 'celebrities', name: 'Celebrities', icon: '⭐' },
        { id: 'places', name: 'Places', icon: '🌍' },
        { id: 'animals', name: 'Animals', icon: '🐾' },
        { id: 'movies', name: 'Movies', icon: '🎬' },
        { id: 'professions', name: 'Professions', icon: '💼' },
        { id: 'food', name: 'Food', icon: '🍕' },
        { id: 'campus', name: 'Campus/School', icon: '📚' },
        { id: 'matatu', name: 'Matatu Culture', icon: '🚐' },
        { id: 'sports', name: 'Sports', icon: '⚽' },
    ],
    tier2: [
        { id: 'dating', name: 'Dating/Situationships', icon: '❤️' },
        { id: 'nightlife', name: 'Nairobi Nightlife', icon: '🌙' },
        { id: 'redflags', name: 'Relationship Red Flags', icon: '🚩' },
        { id: 'sheng', name: 'Adult Sheng (Innuendo)', icon: '🔥' },
        { id: 'whatsapp', name: 'WhatsApp Group Drama', icon: '💬' },
    ],
    tier3: [
        { id: 'bartalk', name: 'Bar Talk', icon: '🍺' },
        { id: 'grownhumor', name: 'Grown-Folks Humor', icon: '😏' },
        { id: 'parentscant', name: "Things You Don't Say to Your Parents", icon: '🙊' },
    ],
};