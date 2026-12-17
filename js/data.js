/* =========================================================================
   GCOAN APP CONTENT & SETTINGS
   -------------------------------------------------------------------------
   This is the ONLY file you normally need to edit to update the app.
   Anything marked  TODO  is information I could not confirm publicly.
   Leave a TODO value empty ("") and the app hides that item cleanly.
   ========================================================================= */

window.GCOAN = {
  church: {
    name: "Grace Centre Church of All Nations",
    short: "GCOAN",
    tagline: "Grace @ Work",
    motto: "The Official Diplomat, Officially sent to you.",
    founded: "29 November 2019",   // from the 7th anniversary on 29 Nov 2026
    country: "Eswatini",
    leader: "Prophet Agape Eternity",
    leaderTitle: "The Official Diplomat",
    coLeader: "Prophetess Mbalie Eternity",
    theme2026: {
      title: "The Year of Jubilee",
      scripture: "Leviticus 25:10 · Isaiah 61:1–2",
      text: "And ye shall hallow the fiftieth year, and proclaim liberty throughout all the land unto all the inhabitants thereof: it shall be a jubile unto you."
    },
    about:
      "Grace Centre Church of All Nations (GCOAN) is a prophetic, Spirit-filled ministry based in Siphofaneni, Eswatini, led by Prophet Agape Eternity, The Official Diplomat. The church celebrated its 7th anniversary on 29 November 2026. Its main church is at KaNgcamphalala in Siphofaneni, with Tuesday services at Manzini Hillside. Through Sunday services, healing and all-night prayer services across Eswatini and in Maputo, Mozambique, and outreach such as Agape Love Has Won, the church carries a message of grace, healing and restoration to the nations.",
    leaderBio:
      "Prophet Agape Eternity, known as The Official Diplomat, comes from Siphofaneni, Eswatini, and leads Grace Centre Church of All Nations. His message: “Officially sent to you.” His ministry is known for prophecy, healing and deliverance, mass prayer broadcasts on Agape TV (on YouTube since 2021), healing and all-night prayer services in Eswatini and Mozambique, and humanitarian outreach such as Agape Love Has Won and the church's 2026 Jubilee donation to His Majesty's Correctional Services. He ministers alongside Prophetess Mbalie Eternity.",
    // Put an official portrait at assets/prophet.jpg (portrait, at least 900px tall).
    // Until then the app uses a frame from one of his sermons.
    leaderPhoto: "assets/prophet.jpg",
    // Leadership shown on the Our Church page (only publicly confirmed names)
    leadership: [
      { name: "Prophet Agape Eternity", role: "Leader · The Official Diplomat" },
      { name: "Prophetess Mbalie Eternity", role: "Prophetess" },
      { name: "Armstrong Dlamini", role: "Chief Administrator" }
    ],
    leaderPhotoFallback: "https://i.ytimg.com/vi/1qEnKnfRDUI/maxresdefault.jpg"
  },

  contact: {
    prayerLines: ["+26876032263", "+26879244651"],
    southAfricaLine: "+27635860131",
    whatsapp: "26876129390",          // international format, no "+"
    email: "gracecentre.agapeeternity@gmail.com",
    address: "Grace Centre Church, KaNgcamphalala, Siphofaneni, Eswatini",
    mapUrl: "https://maps.google.com/?q=Siphofaneni+Eswatini"
  },

  social: {
    facebook: "https://www.facebook.com/theofficialdiplomat",
    instagram: "https://www.instagram.com/prophetagapeeternity/",
    youtube: "https://www.youtube.com/@agapetv3172"
  },

  /* ---- Live TV ------------------------------------------------------- */
  youtube: {
    channelId: "UC1P2bjMz9JFM0oGB8Iyh9nA",   // Agape TV
    // Optional: a YouTube Data API v3 key (restrict it to your domain in
    // Google Cloud). With it the app shows "LIVE NOW" automatically and pulls
    // the newest uploads. Without it the app uses the sermon list below.
    apiKey: ""
  },

  // Optional: your Railway backend. If set, prayer requests and testimonies
  // are also POSTed to  {apiBase}/api/prayers  and  {apiBase}/api/testimonies
  apiBase: "",

  /* ---- Programme guide ------------------------------------------------
     day: 0=Sunday … 6=Saturday.  start/end: "HH:MM" Eswatini time.
     TODO: confirm the real times with the church office.                  */
  schedule: [
    // From the church's Facebook posters (December 2026). day: null = "to be announced".
    { day: 0, title: "Sunday Service", start: "10:00", end: "", place: "Grace Centre Church, KaNgcamphalala, Siphofaneni" },
    { day: 1, title: "Channel Yemaswati Programme with The Official Diplomat", start: "", end: "", place: "Live on the Prophet Agape Eternity Facebook page" },
    { day: 2, title: "Tuesday Service", start: "12:00", end: "", place: "Manzini Hillside School Hall · prayer line registration 11:00" },
    { day: null, title: "Mass Prayer – Good Morning and Win Today", start: "", end: "", place: "Live on Agape TV & Facebook" }
  ],

  /* ---- Branches ------------------------------------------------------- */
  branches: [
    { name: "Grace Centre Church – Main Church", area: "KaNgcamphalala, Siphofaneni", note: "Sunday service 10:00", map: "https://maps.google.com/?q=Siphofaneni+Eswatini" },
    { name: "Manzini Hillside", area: "Manzini Hillside School Hall, Manzini", note: "Tuesday service 12:00", map: "https://maps.google.com/?q=Manzini+Hillside+Eswatini" }
  ],

  /* ---- Giving ----------------------------------------------------------
     TODO: add the church's real giving details. Empty items are hidden and
     members are sent to WhatsApp instead.                                  */
  giving: {
    momoNumber: "",         // e.g. "7xxx xxxx"  (MTN MoMo)
    momoName: "",           // registered name on the MoMo account
    eMaliNumber: "",
    bank: { bank: "", accountName: "", accountNumber: "", branchCode: "" },
    onlineUrl: ""           // a PayFast / PayPal / Paystack link, if any
  },

  /* ---- Sermons & videos (all from Agape TV on YouTube) ---------------- */
  categories: ["All", "Sermons", "Miracles", "Prophecy", "Fire on the Altar", "Testimonies", "Outreach", "Highlights"],
  videos: [
    { id: "MqSYurJGzJ4", title: "The Year of Jubilee", speaker: "Prophet Agape Eternity", cat: "Sermons", dur: "57:14", featured: true },
    { id: "bkXGU0Va2JE", title: "Embrace the New", speaker: "Prophet Agape Eternity", cat: "Sermons", dur: "55:17" },
    { id: "zT9L4QqmpxM", title: "Word for This Season", speaker: "Prophet Agape Eternity", cat: "Sermons", dur: "1:01:31" },
    { id: "AD1N54tnAIU", title: "Types of Curses and How to Come Out of Them", speaker: "Prophet Agape Eternity", cat: "Sermons", dur: "57:21" },
    { id: "1qEnKnfRDUI", title: "Our Greatest Enemy", speaker: "Prophet Agape Eternity", cat: "Sermons", dur: "23:26" },
    { id: "KZPeUmdDNWE", title: "The Power of Waiting", speaker: "Prophetess Mbalie Eternity", cat: "Sermons", dur: "55:44" },
    { id: "pEIEgPc2Rxo", title: "Every Mountain Is Removed – Mass Prayer", speaker: "Prophet Agape Eternity", cat: "Sermons", dur: "" },
    { id: "VG6NF4JQ6Ds", title: "Grace@Work: People Testify How God Blessed Them", speaker: "Prophet Agape Eternity", cat: "Testimonies", dur: "56:15" },
    { id: "DPY46KpIJkQ", title: "Inyanga Surrenders His Life to Jesus", speaker: "Prophet Agape Eternity", cat: "Testimonies", dur: "13:16" },
    { id: "USMNiRvcbsM", title: "Lady Came Carried In and Walked Out Free", speaker: "Prophet Agape Eternity", cat: "Miracles", dur: "5:21" },
    { id: "agWdXIC_R9E", title: "Difficulty in Walking – Miracle", speaker: "Prophet Agape Eternity", cat: "Miracles", dur: "6:40" },
    { id: "9XBbt9tSiYM", title: "Eswatini Prophecy – The Wind Prophecy", speaker: "Prophet Agape Eternity", cat: "Prophecy", dur: "2:04" },
    { id: "ewD3mLecYVA", title: "Botswana Prophecy", speaker: "Prophet Agape Eternity", cat: "Prophecy", dur: "2:55" },
    { id: "XnG3BzLrOf8", title: "Confirmation of Prophecy: NGOs Stopping Aid to Africa", speaker: "Prophet Agape Eternity", cat: "Prophecy", dur: "2:48" },
    { id: "Wrju4R2H7CE", title: "The Power of Prophecy", speaker: "Prophet Agape Eternity", cat: "Prophecy", dur: "3:56" },
    { id: "q2sKBjjIkq8", title: "Prophecy!", speaker: "Prophet Agape Eternity", cat: "Prophecy", dur: "2:14" },
    { id: "fk6L54orXRc", title: "Fire on the Altar with The Official Diplomat", speaker: "Prophet Agape Eternity", cat: "Fire on the Altar", dur: "3:23" },
    { id: "97-_qSxFRDg", title: "Fire on the Altar with Apostle Defender", speaker: "Apostle Defender", cat: "Fire on the Altar", dur: "2:22" },
    { id: "4fdVH170EHk", title: "Fire on the Altar with Apostle Noah", speaker: "Apostle Noah", cat: "Fire on the Altar", dur: "2:11" },
    { id: "nRFJRgJVjmA", title: "Fire on the Altar with Prophet Elisha", speaker: "Prophet Elisha", cat: "Fire on the Altar", dur: "3:21" },
    { id: "Y5bp18h-b2A", title: "Fire on the Altar – Prophet Life", speaker: "Prophet Life", cat: "Fire on the Altar", dur: "2:27" },
    { id: "Wjn-ObpX1TI", title: "Fire on the Altar All Night – Apostle Mighty", speaker: "Apostle Mighty", cat: "Fire on the Altar", dur: "3:50" },
    { id: "P7MTCt6jg5A", title: "The God of Mercy with the Prophetess", speaker: "Prophetess Mbalie Eternity", cat: "Highlights", dur: "3:13" },
    { id: "R_znwKk-fk0", title: "Humanitarian Work", speaker: "Prophet Agape Eternity", cat: "Outreach", dur: "50:10" },
    { id: "t3jYvUc50CA", title: "Manzini Hillside Services Are Back", speaker: "Prophet Agape Eternity", cat: "Highlights", dur: "2:06" },
    { id: "54UT1hA13X0", title: "Judgement Sunday Service Highlights", speaker: "Grace Centre", cat: "Highlights", dur: "3:39" },
    { id: "quKzS1khvhg", title: "Let People See Your God in You", speaker: "Prophet Agape Eternity", cat: "Highlights", dur: "2:49" },
    { id: "XoX5tGPfw5o", title: "Where There Is Light, There Is Always Victory", speaker: "Prophet Agape Eternity", cat: "Highlights", dur: "1:47" },
    { id: "PY-qo9lFSdA", title: "There Is a Witch at Your Work", speaker: "Prophet Agape Eternity", cat: "Highlights", dur: "1:53" },
    { id: "m0ohenLxXAs", title: "If You Desire Victory, Get Ready for Wars", speaker: "Prophet Agape Eternity", cat: "Highlights", dur: "1:10" }
  ],

  /* ---- Events (upcoming ones show on Home; past ones under News) ------ */
  events: [
    { date: "2026-12-31", time: "19:00", title: "Crossover Service with The Official Diplomat", place: "Siphofaneni", note: "Wear all white and bring a white candle." },
    { date: "2026-11-29", title: "Grace Centre Church 7th Anniversary", place: "Siphofaneni" },
    { date: "2026-07-31", title: "Regional Prayer", place: "Grace Centre KaNgcamphalala Branch, Siphofaneni" },
    { date: "2023-12-31", title: "Cross Over Candle Light Service with The Official Diplomat", place: "" },
    { date: "2023-11-24", title: "Maputo All-Night Prayer with Prophet Agape Eternity", place: "Maputo, Mozambique" },
    { date: "2023-11-03", title: "Chronicles of Grace with The Official Diplomat", place: "" },
    { date: "2023-10-27", title: "Kamhlushwa All-Night Prayer with The Official Diplomat", place: "Kamhlushwa" },
    { date: "2023-10-05", title: "Tsekane Healing & All-Night Prayer Service", place: "Tsekane" }
  ],

  /* ---- Outreach / news ----------------------------------------------- */
  news: [
    {
      date: "",
      title: "Agape Love Has Won",
      body: "Through the Agape Love Has Won outreach, Prophet Agape Eternity and Grace Centre Church shared meals and food parcels with elderly people, people living with disabilities and families in need.",
      link: ""
    },
    {
      date: "2026-07-01",   // a Wednesday; reported 2 July 2026
      title: "Grace Centre donates E15,000 in toiletries to Correctional Services",
      body: "As part of the 2026 Jubilee celebration, Prophet Agape Eternity led the church in handing over 100 toiletry packs to His Majesty's Correctional Services in Mbabane to support offender rehabilitation.",
      link: "https://eswatinipositivenews.online/grace-centre-church-donates-e15-000-toiletries-to-support-offender-rehabilitation/"
    }
  ],

  /* ---- Daily word (King James Version, public domain) ----------------- */
  dailyWord: [
    { ref: "Leviticus 25:10", text: "And ye shall hallow the fiftieth year, and proclaim liberty throughout all the land unto all the inhabitants thereof." },
    { ref: "Isaiah 61:1", text: "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek." },
    { ref: "Mark 11:23", text: "Whosoever shall say unto this mountain, Be thou removed, and be thou cast into the sea… he shall have whatsoever he saith." },
    { ref: "Isaiah 43:19", text: "Behold, I will do a new thing; now it shall spring forth; shall ye not know it?" },
    { ref: "2 Corinthians 12:9", text: "My grace is sufficient for thee: for my strength is made perfect in weakness." },
    { ref: "Leviticus 6:13", text: "The fire shall ever be burning upon the altar; it shall never go out." },
    { ref: "Matthew 5:16", text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven." },
    { ref: "Psalm 91:1", text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty." },
    { ref: "Jeremiah 29:11", text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end." },
    { ref: "Amos 3:7", text: "Surely the Lord GOD will do nothing, but he revealeth his secret unto his servants the prophets." },
    { ref: "Philippians 4:19", text: "But my God shall supply all your need according to his riches in glory by Christ Jesus." },
    { ref: "Isaiah 40:31", text: "They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles." },
    { ref: "Romans 8:37", text: "Nay, in all these things we are more than conquerors through him that loved us." },
    { ref: "John 8:12", text: "I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life." }
  ]
};
