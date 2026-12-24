/* =====================================================================
   INTERNATIONAL EDUCATION EGYPT — SITE CONFIGURATION
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website content.
   • Add a grade:   add an entry to `grades`.
   • Add a subject: add an entry to `subjects` (icon + colour).
   • Add a program: add an entry to `programs` (grade + subject keys).
   • Videos accept: YouTube links, Vimeo links, or a direct .mp4 URL.
     Leave `video: ""` to show the "upload your video" placeholder.
   • Poster (optional): a still image shown before the video plays,
     e.g. poster: "assets/videos/g6-math-poster.jpg".
   • Screenshots: list image paths, e.g. "assets/screens/g6-math-1.jpg".
     Leave empty to show the illustrated preview.
   • App link: set `appUrl` on a program to make its "Open app" button
     open the app. Without it, "Open app" opens WhatsApp to request access.
   • Features: ONLY list features that the program really includes.
     Pick from the keys in `featureLibrary` below.
   ===================================================================== */

window.IEE_CONFIG = {
  site: {
    name: "International Education Egypt",
    shortName: "IEE",
    logo: "assets/iee-logo.png",           // exact official logo (proportional copy)
    whatsappNumber: "201002152024", // e.g. "201001234567" (digits only)
    whatsappTemplate: "Hello International Education Egypt, I am interested in the {program}. Please send me more information.",
    whatsappGeneral: "Hello International Education Egypt, I would like to know more about your interactive learning programs.",
    // Used by "Open app" when a program has no appUrl yet:
    whatsappBuyTemplate: "Hello International Education Egypt, I would like to get access to the {program} app. Please send me the details.",
    email: "",                              // optional, e.g. "info@example.com"
    // Shows small editor notes (missing video, missing testimonials, etc.).
    // Set to false before going live.
    showEditorHints: false,
    social: {
      facebook: "",
      instagram: "",
      youtube: "",
      tiktok: "https://www.tiktok.com/@intern._education_egypt",
      linkedin: ""
    }
  },

  grades: [
    { key: "g5", label: "Grade 5", short: "G5" },
    { key: "g6", label: "Grade 6", short: "G6" },
    { key: "g7", label: "Grade 7", short: "G7" },
    { key: "g8", label: "Grade 8", short: "G8" },
    { key: "g9", label: "Grade 9", short: "G9" },
    { key: "g10", label: "Grade 10", short: "G10" }
  ],

  /* Each subject takes its colour from the rainbow lettering of the official logo. */
  subjects: [
    { key: "math",    name: "Mathematics",    nameAr: "الرياضيات",       color: "#1E5BFF", icon: "math" },
    { key: "science", name: "Science",        nameAr: "العلوم",          color: "#139E58", icon: "science" },
    { key: "english", name: "English",        nameAr: "اللغة الإنجليزية", color: "#E5303C", icon: "english" },
    { key: "social",  name: "Social Studies", nameAr: "الدراسات الاجتماعية", color: "#EF7D12", icon: "social" },
    { key: "german",  name: "German",         nameAr: "اللغة الألمانية",  color: "#D9A200", icon: "german" },
    { key: "arabic",  name: "Arabic",         nameAr: "اللغة العربية",    color: "#7A3FE0", icon: "arabic" },
    { key: "arsocial", name: "Arabic Social Studies", nameAr: "الدراسات الاجتماعية", color: "#0E9AA7", icon: "arsocial" },
    { key: "germangame", name: "German Game", nameAr: "لعبة الألماني", color: "#D6336C", icon: "germangame" },
    { key: "quran", name: "Quran", nameAr: "القرآن الكريم", color: "#0B7A4B", icon: "quran" },
    { key: "bundle", name: "Review Bundle", nameAr: "باقة المراجعة", color: "#4338CA", icon: "bundle" }
  ],

  /* Master list of learning-experience features. Programs reference these keys. */
  featureLibrary: {
    interactive: { title: "Interactive learning",       text: "Lessons you click, drag and explore instead of only reading." },
    quizzes:     { title: "Smart quizzes",              text: "Question sets that check understanding after each lesson." },
    autocorrect: { title: "Automatic answer correction", text: "Answers are marked the moment they are submitted." },
    feedback:    { title: "Instant feedback",           text: "Clear explanations show why an answer is right or wrong." },
    videos:      { title: "Educational videos",         text: "Short videos that walk through each key idea." },
    visual:      { title: "Visual explanations",        text: "Diagrams and animations make hard ideas easier to see." },
    progress:    { title: "Progress tracking",          text: "Students and parents can see what is done and what is next." },
    practice:    { title: "Practice and revision",      text: "Extra practice to revise before tests and exams." },
    friendly:    { title: "Student-friendly interface", text: "A clean, simple layout students can use on their own." },
    audio:       { title: "Read-aloud audio",           text: "Hear words, sentences and lessons read aloud." },
    glossary:    { title: "Searchable glossary",        text: "Key terms with clear definitions and examples." },
    game:        { title: "Learning game",              text: "Earn coins, unlock characters and explore worlds by answering questions." }
  },

  /* ---- PROGRAMS --------------------------------------------------------
     ⚠ IMPORTANT: confirm each program's `features` list before launch.
     The lists below are a starting point based on the feature categories
     in the website brief — remove any feature a program does not include.
  ------------------------------------------------------------------------ */
  programs: [
    // GRADE 5
    { grade: "g5", subject: "arabic",
      description: "Arabic Master for Grade 5, Term 1: 57 lessons organised by branch, each with its text, a simplified explanation, vocabulary, an infographic and read-aloud audio, plus 13 weeks of assessments with 781 questions, instant correction, an exam builder and a report after every exam.",
      benefits: ["Understand each lesson through a simple explanation and an infographic", "Get instant correction with the model answer", "Build your own exam, then practise again from your mistakes notebook"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "visual", "audio", "autocorrect", "feedback", "quizzes", "practice", "progress"],
      appUrl: "https://arabic-g5.vercel.app/",
      video: "assets/videos/g5-arabic.mp4",
      poster: "assets/videos/g5-arabic-poster.jpg",
      screenshots: ["assets/screens/g5-arabic-1.jpg", "assets/screens/g5-arabic-2.jpg", "assets/screens/g5-arabic-3.jpg"] },

    // GRADE 6
    { grade: "g6", subject: "math",
      description: "Grade 6 mathematics turned into guided, step-by-step practice that builds speed and confidence with numbers, shapes and problem solving.",
      benefits: ["Understand the method, not just the answer", "Practise each skill until it sticks", "Spot and fix mistakes right away"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "autocorrect", "feedback", "practice", "progress", "visual"],
      appUrl: "https://mathgrade6final.vercel.app/",
      video: "assets/videos/g6-math.mp4",
      poster: "assets/videos/g6-math-poster.jpg",
      screenshots: ["assets/screens/g6-math-1.jpg", "assets/screens/g6-math-2.jpg", "assets/screens/g6-math-3.jpg"] },
    { grade: "g6", subject: "science",
      description: "Into Science Grade 6 with interactive 3D science simulations, chapter-synced explanation videos with key takeaways, a searchable glossary with lab examples and self-paced practice, organised quarter by quarter.",
      benefits: ["See chemical reactions and energy changes in clear visuals", "Learn every key term with its definition and a real lab example", "Follow each lesson in order: lab, glossary, then test yourself"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "videos", "visual", "glossary", "practice"],
      appUrl: "https://science-grade-6-seven.vercel.app/",
      video: "assets/videos/g6-science.mp4",
      poster: "assets/videos/g6-science-poster.jpg",
      screenshots: ["assets/screens/g6-science-1.jpg", "assets/screens/g6-science-2.jpg", "assets/screens/g6-science-3.jpg"] },
    { grade: "g6", subject: "english",
      description: "Grade 6 English as an interactive program for building vocabulary, reading and grammar skills.",
      benefits: ["Build vocabulary step by step", "Practise reading and grammar", "Check your answers as you go"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["interactive", "practice"],
      appUrl: "https://english-g6.vercel.app/",
      video: "assets/videos/g6-english.mp4",
      poster: "assets/videos/g6-english-poster.jpg",
      screenshots: [] },
    { grade: "g6", subject: "arsocial",
      description: "Grade 6 Social Studies in Arabic for Term 1, built on the school textbook: interactive lessons with maps and read-aloud text, XP, badges and levels for every correct answer, and auto-graded assessments with an instant score and a model answer under each question.",
      benefits: ["Study each lesson through key facts, maps and read-aloud text", "Earn XP, badges and levels for every correct answer", "Get an instant score and a model answer for every question"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "visual", "audio", "autocorrect", "feedback", "progress"],
      appUrl: "https://ass6final-qll2.vercel.app/",
      video: "assets/videos/g6-arsocial.mp4",
      poster: "assets/videos/g6-arsocial-poster.jpg",
      screenshots: ["assets/screens/g6-arsocial-1.jpg", "assets/screens/g6-arsocial-2.jpg", "assets/screens/g6-arsocial-3.jpg"] },
    { grade: "g6", subject: "social",
      description: "Grade 6 social studies mastered one question at a time, with a visual infographic, key words and a full quiz for every lesson, taken from the textbook.",
      benefits: ["See each lesson as a clear visual infographic", "Learn the key words for every topic", "Understand every answer through its explanation"],
      // Features below are confirmed by the program's promotional video.
      features: ["visual", "quizzes", "autocorrect", "feedback", "progress", "interactive"],
      appUrl: "https://essgrade6final.vercel.app/",
      video: "assets/videos/g6-social.mp4",
      poster: "assets/videos/g6-social-poster.jpg",
      screenshots: ["assets/screens/g6-social-1.jpg", "assets/screens/g6-social-2.jpg", "assets/screens/g6-social-3.jpg"] },
    { grade: "g6", subject: "german",
      description: "Grade 6 German vocabulary learned one word at a time: see the picture, hear the word, read it in an example sentence, then test yourself in a review game, with story and grammar videos.",
      benefits: ["Hear the pronunciation of every word", "Learn der, die or das with each noun", "See which words to practise next after every review"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "audio", "visual", "videos", "quizzes", "practice"],
      appUrl: "https://german-grade-6-stories.vercel.app/",
      video: "assets/videos/g6-german.mp4",
      poster: "assets/videos/g6-german-poster.jpg",
      screenshots: ["assets/screens/g6-german-1.jpg", "assets/screens/g6-german-2.jpg", "assets/screens/g6-german-3.jpg"] },
    { grade: "g6", subject: "germangame",
      description: "Lauf und Lerne mit Malek! A 3D runner game for Grade 6 German: race through five worlds, from Cairo and Ancient Egypt to a Neon City, and answer 313 questions from four Arbeitsheft A2.1 lessons at checkpoints that pause the game, with Vorlesen audio.",
      benefits: ["Practise German grammar and vocabulary while playing", "Take your time: the game pauses for every question", "Win +15 coins per right answer and unlock six 3D characters"],
      // Features below are confirmed by the program's promotional video.
      features: ["game", "quizzes", "audio", "interactive", "practice"],
      appUrl: "https://lauf-and-lerne-grade-6.vercel.app/",
      video: "assets/videos/g6-germangame.mp4",
      poster: "assets/videos/g6-germangame-poster.jpg",
      screenshots: ["assets/screens/g6-germangame-1.jpg", "assets/screens/g6-germangame-2.jpg", "assets/screens/g6-germangame-3.jpg"] },
    { grade: "g6", subject: "arabic",
      description: "Grade 6 Arabic with the performance and assessments book made interactive, week by week in the same order: 779 auto-corrected questions, lesson explanations with infographics and read-aloud text, a word bank of more than 200 questions, an exam builder and progress tracking.",
      benefits: ["Practise every question in the assessments book", "Know instantly whether each answer is right, then retry your mistakes", "Build your own exam from the lessons you choose"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "autocorrect", "feedback", "audio", "visual", "quizzes", "practice", "progress"],
      appUrl: "https://arabic-g6.vercel.app/",
      video: "assets/videos/g6-arabic.mp4",
      poster: "assets/videos/g6-arabic-poster.jpg",
      screenshots: ["assets/screens/g6-arabic-1.jpg", "assets/screens/g6-arabic-2.jpg", "assets/screens/g6-arabic-3.jpg"] },
    { grade: "g6", subject: "quran",
      description: "Grade 6 Quran as an interactive program for reading, listening and revising the required surahs.",
      benefits: ["Listen to the required surahs", "Revise at your own pace", "Practise until you feel confident"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["interactive", "audio", "practice"],
      appUrl: "https://quran-grade-6.vercel.app/",
      video: "", screenshots: [] },
    { grade: "g6", subject: "bundle",
      description: "Grade 6 Review Bundle: revision gathered in one app, to go over what you have studied and get ready for tests and exams.",
      benefits: ["Find your Grade 6 revision in one place", "Go over what you have already studied", "Prepare for tests and exams"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["practice"],
      appUrl: "https://review-bundle-g6.vercel.app/demo.html",
      video: "", screenshots: [] },

    // GRADE 7
    { grade: "g7", subject: "arabic",
      description: "Grade 7 Arabic as an interactive program for practising grammar, reading and writing with instant correction.",
      benefits: ["Practise every lesson interactively", "Know instantly whether each answer is right", "Revise before tests at your own pace"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["interactive", "autocorrect", "practice"],
      appUrl: "https://arabic-g7.vercel.app/",
      video: "", screenshots: [] },

    // GRADE 8
    { grade: "g8", subject: "math",
      description: "Grade 8 mathematics as a Quarter 1 expedition through five stations: equations, slope, functions, proportional relationships and number of solutions. Every answer is checked instantly, in English or Arabic.",
      benefits: ["Know straight away whether each answer is right", "See the correct answer and why after every mistake", "Review accuracy and progress station by station"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "autocorrect", "feedback", "practice", "progress"],
      appUrl: "https://gr8math.vercel.app/",
      video: "assets/videos/g8-math.mp4",
      poster: "assets/videos/g8-math-poster.jpg",
      screenshots: ["assets/screens/g8-math-1.jpg", "assets/screens/g8-math-2.jpg", "assets/screens/g8-math-3.jpg"] },
    { grade: "g8", subject: "science",
      description: "Grade 8 science that uses visual models and interactive questions to make deeper scientific concepts clear and memorable.",
      benefits: ["Visualise processes that are hard to imagine", "Link concepts across topics", "Test understanding with smart quizzes"],
      features: ["interactive", "visual", "quizzes", "feedback", "videos"],
      appUrl: "https://science-gr8.vercel.app/",
      video: "", screenshots: [] },
    { grade: "g8", subject: "english",
      description: "Grade 8 English as an interactive program for building vocabulary, reading and grammar skills.",
      benefits: ["Build vocabulary step by step", "Practise reading and grammar", "Check your answers as you go"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["interactive", "practice"],
      appUrl: "https://english-gr8-final.vercel.app/",
      video: "", screenshots: [] },
    { grade: "g8", subject: "arsocial",
      description: "Grade 8 Social Studies in Arabic, built entirely on the approved 2026/2027 Ministry textbook: interactive mind maps, clickable geography maps, smart feedback that grades meaning rather than memorisation, and a smart exam generator with instant analytics.",
      benefits: ["Explore geography through clickable interactive maps", "Get three-level feedback showing what each answer is missing", "Build custom exams and see results by lesson and skill"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "visual", "autocorrect", "feedback", "quizzes", "progress"],
      appUrl: "https://ass-grade8-final.vercel.app/",
      video: "assets/videos/g8-arsocial.mp4",
      poster: "assets/videos/g8-arsocial-poster.jpg",
      screenshots: ["assets/screens/g8-arsocial-1.jpg", "assets/screens/g8-arsocial-2.jpg", "assets/screens/g8-arsocial-3.jpg"] },
    { grade: "g8", subject: "social",
      description: "HMH English Social Studies final review for Modules 16 and 17, The Atlantic World 1492–1700: narrated infographics, read-aloud lessons, an interactive timeline, an Atlantic map game and every class worksheet question with instant correction.",
      benefits: ["Learn each lesson through infographics explained aloud", "Practise every question from your class worksheets", "See your accuracy lesson by lesson"],
      // Features below are confirmed by the program's promotional video.
      features: ["visual", "audio", "autocorrect", "feedback", "progress", "interactive"],
      appUrl: "https://hmh-english-social-studies-grade-8.vercel.app/",
      video: "assets/videos/g8-social.mp4",
      poster: "assets/videos/g8-social-poster.jpg",
      screenshots: ["assets/screens/g8-social-1.jpg", "assets/screens/g8-social-2.jpg", "assets/screens/g8-social-3.jpg"] },
    { grade: "g8", subject: "german",
      description: "Grade 8 German learned through an illustrated bilingual storybook, read aloud by a German voice, with illustrated vocabulary cards, a quiz with instant feedback and a story video for every act.",
      benefits: ["Follow a real story in German and English side by side", "Hear every sentence read by a German voice", "Learn der, die or das with colour-coded vocabulary cards"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "audio", "visual", "quizzes", "feedback", "videos"],
      appUrl: "https://german-grade-8-final.vercel.app/",
      video: "assets/videos/g8-german.mp4",
      poster: "assets/videos/g8-german-poster.jpg",
      screenshots: ["assets/screens/g8-german-1.jpg", "assets/screens/g8-german-2.jpg", "assets/screens/g8-german-3.jpg"] },
    { grade: "g8", subject: "germangame",
      description: "Lauf und Lerne mit Malek! A 3D runner game for Grade 8 German: run with Malek through Cairo, Alexandria, Ancient Egypt and a Modern City, and answer German vocabulary questions at checkpoints, with Vorlesen audio.",
      benefits: ["Practise German vocabulary while playing", "Hear each word read aloud with Vorlesen", "Win +15 coins for every right answer"],
      // Features below are confirmed by the program's promotional video.
      features: ["game", "quizzes", "audio", "interactive", "practice"],
      appUrl: "https://german-8-game-offical.vercel.app/",
      video: "assets/videos/g8-germangame.mp4",
      poster: "assets/videos/g8-germangame-poster.jpg",
      screenshots: ["assets/screens/g8-germangame-1.jpg", "assets/screens/g8-germangame-2.jpg", "assets/screens/g8-germangame-3.jpg"] },
    { grade: "g8", subject: "arabic",
      description: "Grade 8 Arabic built entirely on the Ministry's assessments and performance book for Term 1: instant correction with a model explanation for every question, read-aloud texts, an infographic summary and vocabulary dictionary for each lesson, an exam generator and a progress dashboard by skill.",
      benefits: ["Practise all 376 questions from the Ministry assessments book", "Get instant correction with a model explanation for every answer", "See mastery in each branch: grammar, reading, spelling and writing"],
      // Features below are confirmed by the program's promotional video.
      features: ["autocorrect", "feedback", "audio", "visual", "progress", "glossary", "quizzes"],
      appUrl: "https://arabic-g8.vercel.app/",
      video: "assets/videos/g8-arabic.mp4",
      poster: "assets/videos/g8-arabic-poster.jpg",
      screenshots: ["assets/screens/g8-arabic-1.jpg", "assets/screens/g8-arabic-2.jpg", "assets/screens/g8-arabic-3.jpg"] },
    { grade: "g8", subject: "quran",
      description: "Grade 8 Quran as an interactive program for reading, listening and revising the required surahs.",
      benefits: ["Listen to the required surahs", "Revise at your own pace", "Practise until you feel confident"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["interactive", "audio", "practice"],
      appUrl: "https://quran-g8.vercel.app/",
      video: "", screenshots: [] },
    { grade: "g8", subject: "bundle",
      description: "Grade 8 Review Bundle: revision gathered in one app, to go over what you have studied and get ready for tests and exams.",
      benefits: ["Find your Grade 8 revision in one place", "Go over what you have already studied", "Prepare for tests and exams"],
      // ⚠ Confirm description, benefits and features against the real app.
      features: ["practice"],
      appUrl: "https://review-bundle-g8.vercel.app/",
      video: "", screenshots: [] },

    // GRADE 9
    { grade: "g9", subject: "arabic",
      description: "Arabic Master for Grade 9, Term 1: 53 lessons with the text, explanation and vocabulary, comic-style infographics, the full assessments book with 746 questions, 938 exercises from the student book, seven model exams with correction, an exam builder and a results analysis.",
      benefits: ["Understand each rule in a minute through a comic-style infographic", "See your mistake and the model answer straight away", "Build a timed exam, then master your mistakes notebook"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "visual", "autocorrect", "feedback", "quizzes", "practice", "progress"],
      appUrl: "https://arabic-grade-9-final.vercel.app/",
      video: "assets/videos/g9-arabic.mp4",
      poster: "assets/videos/g9-arabic-poster.jpg",
      screenshots: ["assets/screens/g9-arabic-1.jpg", "assets/screens/g9-arabic-2.jpg", "assets/screens/g9-arabic-3.jpg"] },

    // GRADE 10
    { grade: "g10", subject: "arabic",
      description: "Grade 10 (First Secondary) Arabic for Term 1 in one place: 51 lessons organised by branch, each with its text, a simplified explanation, vocabulary, an infographic and exercises, plus 12 weeks of assessments with instant correction, an exam builder and a full results analysis.",
      benefits: ["Study 51 lessons organised by branch, from grammar to rhetoric", "See your mistake and the model answer straight away", "Build your own exam and get a report of strengths and weaknesses"],
      // Features below are confirmed by the program's promotional video.
      features: ["interactive", "visual", "autocorrect", "feedback", "quizzes", "practice", "progress"],
      appUrl: "https://arabic-g10.vercel.app/",
      video: "assets/videos/g10-arabic.mp4",
      poster: "assets/videos/g10-arabic-poster.jpg",
      screenshots: ["assets/screens/g10-arabic-1.jpg", "assets/screens/g10-arabic-2.jpg", "assets/screens/g10-arabic-3.jpg"] }
  ],

  /* Verified figures only. Leave empty to show the program counts (always true). */
  stats: [
    // { value: 1500, suffix: "+", label: "Students enrolled" }
  ],

  /* Authentic parent testimonials only. */
  testimonials: [
    // { quote: "…", name: "Parent name", detail: "Parent of a Grade 6 student" }
  ]
};
