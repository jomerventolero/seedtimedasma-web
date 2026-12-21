export const CHURCH_INFO = {
  name: "Seedtime & Harvest Church International",
  shortName: "SHCI",
  tagline: "Making Jesus Known, One Life at a Time",
  welcomeDescription:
    "Welcome home! At SHCI, we are a Christ-centered, Spirit-filled, and Bible-believing community of believers in Dasmariñas, Cavite. As a Born Again Christian church, our mission is clear: to share the Gospel, strengthen faith, and transform lives through the love and power of Jesus Christ.",
  addressLine1: "BLK F15 Lot 1",
  addressLine2: "Brgy. San Nicolas II, Dasmariñas",
  addressLine3: "Cavite, Philippines",
  fullAddress: "BLK F15 Lot 1, Brgy. San Nicolas II, Dasmariñas, Cavite, Philippines",
  email: "seedtimeharvest2019@gmail.com",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=14.3162976,120.9683693+(Seedtime+%26+Harvest+Church+International)&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Seedtime+%26+Harvest+Mission+Church+San+Nicolas+II+Dasmarinas+Cavite",
  youtubeEmbedUrl: "https://www.youtube.com/embed/jh23P4pv_J4",
  youtubeVideoId: "jh23P4pv_J4",
  youtubeChannelId: "UC-KEWlanfq2_RRtm_XTneqg",
  socials: {
    facebook: "https://www.facebook.com/SHCIFAMILY",
    instagram: "https://instagram.com/seedtimechurchdasma",
    youtube: "https://www.youtube.com/@seedtimeandharvestchurchin4074",
  },
  portalUrl: "/admin",
  giving: {
    gcash: "09972562524",
    maya: "09763037995",
  },
  quote: {
    text: "Every decision we make, no matter how small, has the potential to change the course of our lives.",
    author: "Pastor Dhing Sarte",
  },
} as const;

export type GatheringCategory = "Worship" | "Discipleship" | "Youth" | "Music";

export interface GatheringItem {
  id: string;
  title: string;
  category: GatheringCategory;
  day: string;
  time: string;
  scheduleLabel: string;
  description: string;
  location: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const WEEKLY_GATHERINGS: GatheringItem[] = [
  {
    id: "sunday-service",
    title: "Sunday Worship Service",
    category: "Worship",
    day: "Every Sunday",
    time: "10:00 AM",
    scheduleLabel: "SUN · 10:00 AM",
    description:
      "Gather with the entire SHCI family for heartfelt worship, biblical preaching, prayer, and warm fellowship in the presence of God.",
    location: "Main Sanctuary · San Nicolas II, Dasmariñas",
    image: "/images/sunday-service.png",
    imageAlt: "Congregation gathered in worship during Sunday Service at SHCI",
    href: "/connect?topic=visit",
  },
  {
    id: "midweek-service",
    title: "Mid-Week Prayer & Training",
    category: "Discipleship",
    day: "Every Wednesday",
    time: "7:00 PM",
    scheduleLabel: "WED · 7:00 PM",
    description:
      "Recharge mid-week through corporate intercession, G12 equipping, and practical biblical training to grow strong in your walk with Christ.",
    location: "Main Sanctuary · San Nicolas II, Dasmariñas",
    image: "/images/midweek.png",
    imageAlt: "Mid-week prayer and discipleship training at SHCI",
    href: "/connect?topic=lifegroup",
  },
  {
    id: "youth-laud",
    title: "Youth LAUD",
    category: "Youth",
    day: "Every Friday",
    time: "6:00 PM",
    scheduleLabel: "FRI · 6:00 PM",
    description:
      "A vibrant Friday evening encounter for young people to build genuine friendships, worship freely, and discover their God-given purpose.",
    location: "Main Sanctuary · San Nicolas II, Dasmariñas",
    image: "/images/youthservice.png",
    imageAlt: "Young believers worshiping together at Youth LAUD",
    href: "/connect?topic=visit",
  },
  {
    id: "music-workshops",
    title: "Worship Music Workshops",
    category: "Music",
    day: "Weekends",
    time: "By Enrollment",
    scheduleLabel: "WORKSHOPS · OPEN",
    description:
      "Develop your musical gifts in guitar, piano, bass, or drums with a heart for worship ministry alongside our church worship team.",
    location: "SHCI Music Room · Dasmariñas, Cavite",
    image: "/images/guitar.jpg",
    imageAlt: "Acoustic guitar hands during worship music training",
    href: "/workshops",
  },
];

export interface SermonReflection {
  id: string;
  title: string;
  link: string;
  thumbnail: string;
  speaker?: string;
  excerpt?: string;
}

export const RECENT_PULPIT_MESSAGES: SermonReflection[] = [
  {
    id: "light-of-gods-word",
    title: "Shadows Lose Their Grip in the Light of God's Word",
    speaker: "Pastor Dhing Sarte",
    excerpt:
      "Darkness only wins where truth is missing. When the light of God's Word and knowledge enters a life, shadows lose their grip.",
    link: "https://www.facebook.com/photo/?fbid=1635714241922702&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-01.jpg",
  },
  {
    id: "power-shines-brightest",
    title: "Where His Power Shines Brightest",
    speaker: "SHCI Ministry",
    excerpt:
      "Your weaknesses do not disqualify you from God's purpose; they often become the very space where His power shines brightest.",
    link: "https://www.facebook.com/photo/?fbid=1634344288726364&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-02.jpg",
  },
  {
    id: "confession-spiritual-maturity",
    title: "Confession Unlocks Spiritual Maturity",
    speaker: "Pastor Joel Napicol",
    excerpt:
      "When we deny our sins, we delay our spiritual growth. When we confess, we mature because we admit our dependence upon God.",
    link: "https://www.facebook.com/photo/?fbid=1619434030217390&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-03.jpg",
  },
  {
    id: "praying-for-his-kingdom",
    title: "Praying for the Advancement of His Kingdom",
    speaker: "SHCI Ministry",
    excerpt:
      "When our prayers shift from our own needs to the advancement of His Kingdom, God takes personal responsibility for every detail of our lives.",
    link: "https://www.facebook.com/photo/?fbid=1614029830757810&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-04.jpg",
  },
  {
    id: "beauty-that-outlasts",
    title: "A Beauty That Outlasts the World",
    speaker: "Che Ballesteros",
    excerpt:
      "Charm is deceptive and beauty fades quickly, but a woman who fears the Lord carries a beauty that outlasts the world.",
    link: "https://www.facebook.com/photo/?fbid=1596221305871996&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-05.jpg",
  },
  {
    id: "heart-of-a-true-shepherd",
    title: "The Heart of a True Shepherd",
    speaker: "Neil Jirah Catalino",
    excerpt:
      "A true shepherd keeps loving, praying, and serving even on the hardest days, because every single soul matters to God.",
    link: "https://www.facebook.com/photo/?fbid=1583766067117520&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-06.jpg",
  },
  {
    id: "harvest-is-ready",
    title: "The Harvest Is Ready—God Looks for Willing Workers",
    speaker: "Pastor Dhing Sarte",
    excerpt:
      "The harvest is ready and the souls are already there. What God is looking for is not more fields, but willing workers.",
    link: "https://www.facebook.com/photo/?fbid=1581589387335188&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-07.jpg",
  },
  {
    id: "love-him-wisest-choice",
    title: "To Love Him Is the Wisest Choice",
    speaker: "Pastor Dhing Sarte",
    excerpt:
      "Love is not a gift and it is not a calling—it is a choice. To love Him is the wisest choice to make in the world.",
    link: "https://www.facebook.com/photo/?fbid=1573241951503265&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-08.jpg",
  },
  {
    id: "emotional-maturity-in-christ",
    title: "Recognize, Align, Respond: Emotional Maturity in Christ",
    speaker: "Pastora Silfa Napicol",
    excerpt:
      "Learn to recognize your emotions, align them with God's truth, and choose to respond with wisdom, self-control, and faith.",
    link: "https://www.facebook.com/photo/?fbid=1565421098952017&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-09.jpg",
  },
  {
    id: "love-god-love-others",
    title: "Love God. Love Others. Live It Out.",
    speaker: "Pastor Joel Napicol",
    excerpt:
      "To love God is to give Him our whole heart, soul, mind, and strength—and to love our neighbor through mercy, compassion, and action.",
    link: "https://www.facebook.com/photo/?fbid=1560387469455380&set=a.556433913184079",
    thumbnail: "/images/pulpit/pulpit-10.jpg",
  },
];

export const SERMON_GALLERY: SermonReflection[] = [
  {
    id: "resurrection-power",
    title: "The Legacy of Resurrection Power",
    link: "https://www.facebook.com/share/p/18MDpQXBb8/",
    thumbnail: "/images/1.jpg",
  },
  {
    id: "every-choice-counts",
    title: "Every Choice Counts",
    link: "https://www.facebook.com/share/p/12LDZE18KHM/",
    thumbnail: "/images/2.jpg",
  },
  {
    id: "fully-his",
    title: "God Won't Move Through a Heart That Isn't Fully His",
    link: "https://www.facebook.com/share/p/1HhhvxBCpt/",
    thumbnail: "/images/3.jpg",
  },
  {
    id: "live-for-him",
    title: "Jesus Died for Us—Now, Let's Live for Him!",
    link: "https://www.facebook.com/share/p/12KbcuDG1Ld/",
    thumbnail: "/images/4.jpg",
  },
  {
    id: "authority-in-christ",
    title: "The Legacy of Authority in Christ",
    link: "https://www.facebook.com/share/p/1BS1QPy8aY/",
    thumbnail: "/images/5.jpg",
  },
  {
    id: "true-unity",
    title: "True Unity Breaks Down the Walls That Divide Us",
    link: "https://www.facebook.com/share/p/191VoKoYkZ/",
    thumbnail: "/images/6.jpg",
  },
  {
    id: "true-worship",
    title: "True Worship Is a Life Fully Surrendered to Him",
    link: "https://www.facebook.com/share/p/1UpHsm2eTo/",
    thumbnail: "/images/7.jpg",
  },
  {
    id: "firm-in-faith",
    title: "Firm in Faith, Rooted in Christ",
    link: "https://www.facebook.com/share/p/16GmAHKag6/",
    thumbnail: "/images/8.jpg",
  },
  {
    id: "feeding-5000",
    title: "The Story of Jesus Feeding the 5,000",
    link: "https://www.facebook.com/share/p/169p6eXiJT/",
    thumbnail: "/images/9.jpg",
  },
  {
    id: "share-faith",
    title: "In Christ We Are Called to Share Our Faith Effectively",
    link: "https://www.facebook.com/share/p/16nMZaTRvW/",
    thumbnail: "/images/10.jpg",
  },
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "Evangelism First",
    description:
      "We exist to share Christ's love and message with boldness and compassion.",
  },
  {
    number: "02",
    title: "Faith at Work",
    description:
      "We walk by faith in every challenge, trusting God's promises to move mountains.",
  },
  {
    number: "03",
    title: "G12 Discipleship",
    description:
      "We replicate Jesus' one-to-one and one-to-twelve mentorship pattern.",
  },
  {
    number: "04",
    title: "Spirit-Empowered",
    description:
      "We honor the Holy Spirit's presence, gifts, and guidance in all we do.",
  },
  {
    number: "05",
    title: "Community & Compassion",
    description:
      "We care for one another and extend practical help to our city.",
  },
] as const;

export const FAMILY_INVITATIONS = [
  "Visit our Sunday Worship Service (10:00 AM)",
  "Plug into a Cell Group near you",
  "Volunteer on an outreach team",
  "Attend our Wednesday Equipping & Training Nights",
] as const;

export interface WorkshopItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  focusAreas: string[];
}

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: "guitar",
    number: "01",
    title: "Guitar Lessons",
    subtitle: "Acoustic & Electric Worship",
    description:
      "Play to glorify, not just perform. In our Guitar Workshop, you'll learn not only the basics of chords, strumming, and rhythm, but how to play with a heart for worship. Whether you're just starting out or already experienced, we'll teach you techniques for playing during live services — from leading songs with acoustic guitar to supporting the band with tasteful electric guitar parts. Grow your skills to help lead people into the presence of God through music.",
    imageUrl: "/images/guitar.jpg",
    imageAlt: "Guitarist practicing worship chords on an acoustic guitar",
    focusAreas: ["Worship Chord Voicings", "Dynamic Strumming", "Live Band Blending"],
  },
  {
    id: "piano",
    number: "02",
    title: "Piano Lessons",
    subtitle: "Keys, Pads & Devotional Flow",
    description:
      "The piano is a powerful tool for worship leading, prayer time, and personal devotion. Our Piano Workshop will help you build the skills to play smoothly for church services — from understanding simple chord progressions for contemporary worship to accompanying hymns. We'll focus on playing sensitively for worship settings, following the flow of the Holy Spirit, and using music as a vessel for ministry.",
    imageUrl: "/images/piano.jpg",
    imageAlt: "Hands playing worship keys on a grand piano",
    focusAreas: ["Major Scale Fluency", "Spontaneous Prayer Pad", "Transition Chords"],
  },
  {
    id: "bass",
    number: "03",
    title: "Bass Lessons",
    subtitle: "Foundation & Pocket Groove",
    description:
      "Bass guitar holds the foundation of the worship band, carrying rhythm and depth that people don't just hear — they feel. In this Bass Workshop, you'll learn how to lock in with the drummer, play worship basslines that are simple but powerful, and keep the groove steady to support the rest of the team. Learn how a strong bass can make a difference in leading the congregation into deeper worship.",
    imageUrl: "/images/bass.jpeg",
    imageAlt: "Bass guitar fretboard ready for worship rhythm practice",
    focusAreas: ["Locking with Kick Drum", "Harmonic Root Movement", "Dynamic Restraint"],
  },
  {
    id: "drums",
    number: "04",
    title: "Drum Lessons",
    subtitle: "Dynamics & Atmosphere",
    description:
      "Drums drive the energy of worship and create an atmosphere where people can freely express praise. Our Drum Workshop teaches not just rhythm and technique, but how to drum for the glory of God. You'll learn how to play dynamically, follow worship leaders, and use drums to lead people from lively praise to intimate worship moments — all while keeping the heart of a servant musician.",
    imageUrl: "/images/drum.webp",
    imageAlt: "Worship drum kit prepared for live sanctuary praise",
    focusAreas: ["Praise & Intimate Dynamics", "Tempo & Click Control", "Servant Musicianship"],
  },
];
