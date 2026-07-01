/* ═══════════════════════════════════════════════════════════
   NETFLIX — Premium Streaming Platform
   Application Logic (ES6 Vanilla JavaScript)
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── Movie & Show Database ─── */
const MEDIA_DB = [
    // --- TELUGU ---
    { id: 1,  title: "Kalki 2898 AD", year: 2024, genres: ["Sci-Fi","Action"], rating: 8.2, duration: "3h 01m", quality: "4K", type: "movie", language: "Telugu", desc: "A modern avatar of Vishnu, a mythical force, descends to Earth to protect the world from evil forces in a post-apocalyptic era.", cast: ["Prabhas", "Amitabh Bachchan", "Kamal Haasan", "Deepika Padukone"], director: "Nag Ashwin", poster: "/rstcAnBeCkxNQjNp3YXrF6IP1tW.jpg" },
    { id: 2,  title: "RRR", year: 2022, genres: ["Action","Drama"], rating: 8.7, duration: "3h 07m", quality: "4K", type: "movie", language: "Telugu", desc: "A fearless revolutionary and an officer in the British army join forces to fight for freedom against colonial rulers.", cast: ["NTR Jr.", "Ram Charan", "Alia Bhatt", "Ajay Devgn"], director: "S. S. Rajamouli", poster: "/tjpiEnZBUAA8pdNPRKa5vP2Zpqw.jpg" },
    { id: 3,  title: "Pushpa: The Rise", year: 2021, genres: ["Action","Crime"], rating: 7.9, duration: "2h 59m", quality: "HD", type: "movie", language: "Telugu", desc: "A coolie rises to power in the red sandalwood smuggling syndicate, making deadly enemies along the way.", cast: ["Allu Arjun", "Rashmika Mandanna", "Fahadh Faasil"], director: "Sukumar", poster: "/4DpNRjV7ITZ1GzCvrvCk86th0w.jpg" },
    { id: 4,  title: "Sita Ramam", year: 2022, genres: ["Romance","Drama"], rating: 8.6, duration: "2h 43m", quality: "HD", type: "movie", language: "Telugu", desc: "An orphaned soldier's life changes after he receives a letter from a girl named Sita, starting a poignant romance.", cast: ["Dulquer Salmaan", "Mrinal Thakur", "Rashmika Mandanna"], director: "Hanu Raghavapudi", poster: "/t1O94ZBzsQXJihtVkrsStRLyUDR.jpg" },
    { id: 5,  title: "Baahubali 2: The Conclusion", year: 2017, genres: ["Action","Fantasy"], rating: 8.2, duration: "2h 47m", quality: "4K", type: "movie", language: "Telugu", desc: "Shiva, the son of Bahubali, learns about his heritage and sets out to claim his rightful place as the king of Mahishmati.", cast: ["Prabhas", "Rana Daggubati", "Anushka Shetty"], director: "S. S. Rajamouli", poster: "/21sC2assImQIYCEDA84Qh9d1RsK.jpg" },
    { id: 6,  title: "Jersey", year: 2019, genres: ["Drama","Sport"], rating: 8.5, duration: "2h 40m", quality: "HD", type: "movie", language: "Telugu", desc: "A failed cricketer decides to revive his career in his late thirties, driven by the desire to represent the Indian team and fulfill his son's wish.", cast: ["Nani", "Shraddha Srinath", "Sathyaraj"], director: "Gowtam Tinnanuri", poster: "/c6kHV72Xvx82SuxafZpVNwrBaea.jpg" },
    { id: 7,  title: "Salaar: Ceasefire", year: 2023, genres: ["Action","Thriller"], rating: 7.5, duration: "2h 55m", quality: "4K", type: "movie", language: "Telugu", desc: "A gang leader tries to keep a promise made to his dying friend and takes on other criminal gangs in a dystopian city.", cast: ["Prabhas", "Prithviraj Sukumaran", "Shruti Haasan"], director: "Prashanth Neel", poster: "/nlu9WbcetNFRGXXPWITr30ob7W6.jpg" },
    { id: 8,  title: "Arjun Reddy", year: 2017, genres: ["Drama","Romance"], rating: 8.0, duration: "3h 02m", quality: "HD", type: "movie", language: "Telugu", desc: "A high-functioning house surgeon goes down a self-destructive path after his girlfriend is forced to marry another man.", cast: ["Vijay Deverakonda", "Shalini Pandey"], director: "Sandeep Reddy Vanga", poster: "/kHubDgL59I5hCn7ccBYvU7bKY1r.jpg" },

    // --- HINDI ---
    { id: 9,  title: "Jawan", year: 2023, genres: ["Action","Thriller"], rating: 7.8, duration: "2h 49m", quality: "4K", type: "movie", language: "Hindi", desc: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.", cast: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"], director: "Atlee", poster: "/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg" },
    { id: 10, title: "3 Idiots", year: 2009, genres: ["Comedy","Drama"], rating: 8.4, duration: "2h 50m", quality: "HD", type: "movie", language: "Hindi", desc: "Two friends search for their long-lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently.", cast: ["Aamir Khan", "R. Madhavan", "Sharman Joshi", "Kareena Kapoor"], director: "Rajkumar Hirani", poster: "/66A9MqXOyVFCssoloscw79z8Tew.jpg" },
    { id: 11, title: "Dangal", year: 2016, genres: ["Drama","Sport"], rating: 8.3, duration: "2h 41m", quality: "HD", type: "movie", language: "Hindi", desc: "Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards glory at the Commonwealth Games in the face of societal oppression.", cast: ["Aamir Khan", "Sakshi Tanwar", "Fatima Sana Shaikh"], director: "Nitesh Tiwari", poster: "/1CoKNi3XVyijPCvy0usDbSWEXAg.jpg" },
    { id: 12, title: "Shershaah", year: 2021, genres: ["Action","Biography"], rating: 8.4, duration: "2h 15m", quality: "HD", type: "movie", language: "Hindi", desc: "The story of PVC awardee Indian soldier Capt. Vikram Batra, whose bravery and ultimate sacrifice in the 1999 Kargil War helped win the battle.", cast: ["Sidharth Malhotra", "Kiara Advani"], director: "Vishnuvardhan", poster: "/zGvFnwoXJKrYnKhoVPytqkqCJ8V.jpg" },
    { id: 13, title: "Barfi!", year: 2012, genres: ["Comedy","Romance"], rating: 8.1, duration: "2h 30m", quality: "HD", type: "movie", language: "Hindi", desc: "Three young people learn that love can neither be defined by society's norms nor by physical challenges.", cast: ["Ranbir Kapoor", "Priyanka Chopra", "Ileana D'Cruz"], director: "Anurag Basu", poster: "/5cJIx2zKjDoUtPSliou23xsReb1.jpg" },
    { id: 14, title: "Gully Boy", year: 2019, genres: ["Drama","Music"], rating: 7.9, duration: "2h 33m", quality: "HD", type: "movie", language: "Hindi", desc: "A coming-of-age story based on the lives of street rappers in Mumbai's Dharavi slums.", cast: ["Ranveer Singh", "Alia Bhatt", "Siddhant Chaturvedi"], director: "Zoya Akhtar", poster: "/4RE7TD5TqEXbPKyUHcn7CSeMlrJ.jpg" },
    { id: 15, title: "Queen", year: 2013, genres: ["Comedy","Drama"], rating: 8.1, duration: "2h 26m", quality: "HD", type: "movie", language: "Hindi", desc: "A Delhi girl from a traditional family goes on her honeymoon to Paris and Amsterdam by herself after her fiancé calls off the wedding.", cast: ["Kangana Ranaut", "Rajkummar Rao"], director: "Vikas Bahl", poster: "/vKLp0X2RQOuA31R3AdaYtDdKIPK.jpg" },
    { id: 16, title: "Sacred Games", year: 2018, genres: ["Thriller","Crime"], rating: 8.5, duration: "2 Seasons", quality: "4K", type: "series", language: "Hindi", desc: "A link in their pasts leads an honest cop to a fugitive gang boss, whose cryptic warning spurs the officer on a quest to save Mumbai from cataclysm.", cast: ["Saif Ali Khan", "Nawazuddin Siddiqui"], director: "Anurag Kashyap", episodes: 16, poster: "/uEbNtFbK4At9WBDGap23lt1qO9n.jpg" },

    // --- ENGLISH ---
    { id: 17, title: "Oppenheimer", year: 2023, genres: ["Drama","History"], rating: 8.9, duration: "3h 00m", quality: "4K", type: "movie", language: "English", desc: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.", cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."], director: "Christopher Nolan", poster: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
    { id: 18, title: "Interstellar", year: 2014, genres: ["Sci-Fi","Adventure"], rating: 8.7, duration: "2h 49m", quality: "4K", type: "movie", language: "English", desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"], director: "Christopher Nolan", poster: "/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg" },
    { id: 19, title: "Inception", year: 2010, genres: ["Sci-Fi","Thriller"], rating: 8.8, duration: "2h 28m", quality: "4K", type: "movie", language: "English", desc: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"], director: "Christopher Nolan", poster: "/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg" },
    { id: 20, title: "The Dark Knight", year: 2008, genres: ["Action","Thriller"], rating: 9.0, duration: "2h 32m", quality: "4K", type: "movie", language: "English", desc: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.", cast: ["Christian Bale", "Heath Ledger", "Gary Oldman"], director: "Christopher Nolan", poster: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { id: 21, title: "Stranger Things", year: 2022, genres: ["Sci-Fi","Drama"], rating: 8.7, duration: "4 Seasons", quality: "4K", type: "series", language: "English", desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.", cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"], director: "The Duffer Brothers", episodes: 34, poster: "/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg" },
    { id: 22, title: "Wednesday", year: 2022, genres: ["Comedy","Mystery"], rating: 8.1, duration: "1 Season", quality: "4K", type: "series", language: "English", desc: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.", cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome"], director: "Tim Burton", episodes: 8, poster: "/36xXlhEpQqVVPuiZhfoQuaY4OlA.jpg" },
    { id: 23, title: "Avatar: The Way of Water", year: 2022, genres: ["Sci-Fi","Adventure"], rating: 7.6, duration: "3h 12m", quality: "4K", type: "movie", language: "English", desc: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the Metkayina clan.", cast: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"], director: "James Cameron", poster: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg" },

    // --- KANNADA ---
    { id: 24, title: "Kantara", year: 2022, genres: ["Fantasy","Action"], rating: 8.6, duration: "2h 30m", quality: "HD", type: "movie", language: "Kannada", desc: "When greed paves the way for betrayal, scheming and murder, a young tribal protagonist reluctantly finds himself inheriting the legacy of his ancestors.", cast: ["Rishab Shetty", "Sapthami Gowda", "Kishore"], director: "Rishab Shetty", poster: "/9kZSZlmj0nxxYvrBhKcs615xUIL.jpg" },
    { id: 25, title: "777 Charlie", year: 2022, genres: ["Adventure","Drama"], rating: 8.9, duration: "2h 44m", quality: "HD", type: "movie", language: "Kannada", desc: "Dharma is stuck in a rut with his negative lifestyle and spends each day in the comfort of his loneliness. A pup named Charlie enters his life and gives him a new perspective.", cast: ["Rakshit Shetty", "Sangeetha Sringeri", "Charlie"], director: "Kiranraj K", poster: "/qArPmXH0aWsT3SEtYl8XrU2Oz48.jpg" },
    { id: 26, title: "KGF: Chapter 2", year: 2022, genres: ["Action","Drama"], rating: 8.4, duration: "2h 48m", quality: "4K", type: "movie", language: "Kannada", desc: "In the blood-drenched Kolar Gold Fields, Rocky's name strikes fear into his foes. His allies look up to him, but the government sees him as a threat to law and order.", cast: ["Yash", "Sanjay Dutt", "Raveena Tandon"], director: "Prashanth Neel", poster: "/khNVygolU0TxLIDWff5tQlAhZ23.jpg" },
    { id: 27, title: "Kirik Party", year: 2016, genres: ["Comedy","Romance"], rating: 8.2, duration: "2h 45m", quality: "HD", type: "movie", language: "Kannada", desc: "Kirik Party is the story of a gang of mischievous students, led by Karna, who have just joined an engineering college.", cast: ["Rakshit Shetty", "Rashmika Mandanna", "Samyuktha Hegde"], director: "Rishab Shetty", poster: "/oKPrrCNGJuYdmn0ZeUZbPCAvvun.jpg" },
    { id: 28, title: "Vikrant Rona", year: 2022, genres: ["Action","Mystery"], rating: 7.7, duration: "2h 28m", quality: "HD", type: "movie", language: "Kannada", desc: "Almost half a century ago, a remote village in the middle of a tropical rainforest starts witnessing a series of unexplainable events attributed to the supernatural.", cast: ["Kichcha Sudeepa", "Nirup Bhandari"], director: "Anup Bhandari", poster: "/11418eEbf2vWCcOlNK6Z22xGhtG.jpg" },
    { id: 29, title: "Lucia", year: 2013, genres: ["Sci-Fi","Thriller"], rating: 8.3, duration: "2h 15m", quality: "HD", type: "movie", language: "Kannada", desc: "An usher at a theater suffers from insomnia. He is guided to take a drug called Lucia, which lets him dream of a life he always wanted.", cast: ["Sathish Ninasam", "Sruthi Hariharan"], director: "Pawan Kumar", poster: "/gvErAg9bv7xOO3B40gottv6Bqip.jpg" },
    { id: 30, title: "U-Turn", year: 2016, genres: ["Mystery","Thriller"], rating: 8.0, duration: "2h 00m", quality: "HD", type: "movie", language: "Kannada", desc: "An intern journalist investigates a series of mysterious accidents occurring on a flyover, where motorists violate traffic rules.", cast: ["Shraddha Srinath", "Roger Narayan"], director: "Pawan Kumar", poster: "/nBPTj1ApIDWo04M14rXFwLPdtr2.jpg" },

    // --- TAMIL ---
    { id: 31, title: "Leo", year: 2023, genres: ["Action","Thriller"], rating: 7.9, duration: "2h 44m", quality: "4K", type: "movie", language: "Tamil", desc: "A mild-mannered cafe owner becomes a local hero, but his actions trigger a dangerous confrontation with a drug cartel that claims he is their former associate.", cast: ["Vijay", "Sanjay Dutt", "Trisha"], director: "Lokesh Kanagaraj", poster: "/gSOVog7ydsaF1YpgAqBqnKYFGY.jpg" },
    { id: 32, title: "Jailer", year: 2023, genres: ["Action","Comedy"], rating: 8.1, duration: "2h 48m", quality: "4K", type: "movie", language: "Tamil", desc: "A retired prison warden sets out on a quest to rescue his son, an honest police officer kidnapped by an idol smuggling syndicate.", cast: ["Rajinikanth", "Vinayakan", "Ramya Krishnan"], director: "Nelson Dilipkumar", poster: "/pTmMxAHqX4vsIDE6HPPxOR0Q6TN.jpg" },
    { id: 33, title: "Vikram", year: 2022, genres: ["Action","Thriller"], rating: 8.3, duration: "2h 55m", quality: "HD", type: "movie", language: "Tamil", desc: "A special agent investigates a murder committed by a masked group of serial killers. However, the path leads to a drug kingpin and a shadow agent from the past.", cast: ["Kamal Haasan", "Vijay Sethupathi", "Fahadh Faasil"], director: "Lokesh Kanagaraj", poster: "/txaOvJ6HURmqFbpVtJezWNWqaR4.jpg" },
    { id: 34, title: "Ponniyin Selvan: I", year: 2022, genres: ["Drama","Action"], rating: 7.8, duration: "2h 47m", quality: "4K", type: "movie", language: "Tamil", desc: "Vandiyathevan sets out to cross the Chola land to deliver a message from the Crown Prince, while vassals and chieftains plan a mutiny.", cast: ["Vikram", "Karthi", "Jayam Ravi", "Aishwarya Rai Bachchan"], director: "Mani Ratnam", poster: "/bf272SLdk9TnLlAJq9jJYfSbT0i.jpg" },
    { id: 35, title: "Asuran", year: 2019, genres: ["Action","Drama"], rating: 8.5, duration: "2h 21m", quality: "HD", type: "movie", language: "Tamil", desc: "A farmer goes on the run with his family to save his hot-headed teenage son, who murdered a wealthy landlord in an act of vengeance.", cast: ["Dhanush", "Manju Warrier"], director: "Vetrimaaran", poster: "/Elnp3XrAlMM30dil8rbL7D9XeP.jpg" },
    { id: 36, title: "Soorarai Pottru", year: 2020, genres: ["Drama"], rating: 8.7, duration: "2h 29m", quality: "HD", type: "movie", language: "Tamil", desc: "Nedumaaran Rajangam, a young man from a remote village, dreams of launching a low-cost airline, overcoming countless obstacles to make it happen.", cast: ["Suriya", "Aparna Balamurali"], director: "Sudha Kongara", poster: "/5uimlxPCgAei8JfQUDFEUQLoyyh.jpg" },
    { id: 37, title: "Sarpatta Parambarai", year: 2021, genres: ["Drama","Sport"], rating: 8.4, duration: "2h 53m", quality: "HD", type: "movie", language: "Tamil", desc: "In 1970s Madras, a young man is pulled into a clan-based boxing rivalry, fighting for the pride of his clan and his own redemption.", cast: ["Arya", "Dushara Vijayan"], director: "Pa. Ranjith", poster: "/3f2KrEoOTmQxfDWgeqqLQ1rCYWP.jpg" },
    { id: 38, title: "Suzhal - The Vortex", year: 2022, genres: ["Thriller","Crime"], rating: 8.2, duration: "1 Season", quality: "4K", type: "series", language: "Tamil", desc: "In a micro-town in south India, the disappearance of a young girl triggers a series of events that tear the social fabric apart.", cast: ["Kathir", "Aishwarya Rajesh"], director: "Pushkar-Gayathri", episodes: 8, poster: "/z6IJi7xmAMmKdbzSnwguIXLIVjN.jpg" },

    // --- CONTINUED / ADDITIONAL POPULAR ---
    { id: 39, title: "The Railway Men", year: 2023, genres: ["Drama","Thriller"], rating: 8.5, duration: "1 Season", quality: "4K", type: "series", language: "Hindi", desc: "After a deadly gas leaks from a factory in Bhopal, brave railway workers risk their lives to save others in the face of disaster.", cast: ["R. Madhavan", "Kay Kay Menon", "Babil Khan"], director: "Shiv Rawail", episodes: 4, poster: "/kOYlMHtNSqnf1FgsoK1JJypfkrY.jpg" },
    { id: 40, title: "Kota Factory", year: 2021, genres: ["Comedy","Drama"], rating: 9.0, duration: "3 Seasons", quality: "HD", type: "series", language: "Hindi", desc: "A satirical look at the student life in Kota, Rajasthan, a major coaching hub for elite engineering entrance exams.", cast: ["Jitendra Kumar", "Mayur More"], director: "Raghav Subbu", episodes: 15, poster: "/fgBNLPr6mC8pxuR79ENAJY4nBmj.jpg" },
    { id: 41, title: "Rana Naidu", year: 2023, genres: ["Action","Crime"], rating: 7.1, duration: "1 Season", quality: "4K", type: "series", language: "Hindi", desc: "Rana Naidu is the go-to fixer for Bollywood stars' problems, but his life turns upside down when his estranged father is released from prison.", cast: ["Rana Daggubati", "Venkatesh Daggubati"], director: "Karan Anshuman", episodes: 10, poster: "/4kUF7cO76W4vEx70KVfwmju6Vud.jpg" },
    { id: 42, title: "The Color of Sound", year: 2024, genres: ["Documentary","Music"], rating: 8.7, duration: "1h 44m", quality: "4K", type: "movie", language: "English", desc: "An extraordinary documentary exploring synesthesia through the lives of musicians who literally see music as colors.", cast: ["Narrated by various artists"], director: "Aria Sonorant", poster: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500" }
];

/* ─── Genre Color Palettes ─── */
const GENRE_PALETTES = {
    "Sci-Fi":       { bg: ["#0a1628","#1a0a3e"], glow1: "rgba(56,189,248,0.3)", glow2: "rgba(124,58,237,0.25)", deco: "#38bdf8" },
    "Action":       { bg: ["#1a0a0a","#2d0f0f"], glow1: "rgba(239,68,68,0.3)", glow2: "rgba(245,158,11,0.2)", deco: "#ef4444" },
    "Thriller":     { bg: ["#0a0f1a","#1a1028"], glow1: "rgba(99,102,241,0.25)", glow2: "rgba(168,85,247,0.2)", deco: "#6366f1" },
    "Mystery":      { bg: ["#0f0a1a","#1a0f28"], glow1: "rgba(168,85,247,0.3)", glow2: "rgba(99,102,241,0.2)", deco: "#a855f7" },
    "Drama":        { bg: ["#0a1018","#0f1a28"], glow1: "rgba(14,165,233,0.25)", glow2: "rgba(20,184,166,0.15)", deco: "#0ea5e9" },
    "Adventure":    { bg: ["#0a1a14","#0f2818"], glow1: "rgba(34,197,94,0.3)", glow2: "rgba(6,214,160,0.2)", deco: "#22c55e" },
    "Fantasy":      { bg: ["#1a0a28","#280f3e"], glow1: "rgba(192,132,252,0.3)", glow2: "rgba(236,72,153,0.2)", deco: "#c084fc" },
    "Horror":       { bg: ["#0f0808","#1a0f0a"], glow1: "rgba(185,28,28,0.3)", glow2: "rgba(120,53,15,0.2)", deco: "#b91c1c" },
    "Romance":      { bg: ["#1a0a18","#280f22"], glow1: "rgba(236,72,153,0.3)", glow2: "rgba(244,114,182,0.2)", deco: "#ec4899" },
    "Comedy":       { bg: ["#1a1a0a","#28280f"], glow1: "rgba(250,204,21,0.3)", glow2: "rgba(245,158,11,0.15)", deco: "#facc15" },
    "Animation":    { bg: ["#0a1a1a","#0f2828"], glow1: "rgba(6,214,160,0.3)", glow2: "rgba(56,189,248,0.2)", deco: "#06d6a0" },
    "Documentary":  { bg: ["#0f1210","#182018"], glow1: "rgba(34,197,94,0.2)", glow2: "rgba(20,184,166,0.2)", deco: "#14b8a6" },
    "Family":       { bg: ["#10101a","#1a1828"], glow1: "rgba(139,92,246,0.25)", glow2: "rgba(59,130,246,0.2)", deco: "#8b5cf6" },
    "Crime":        { bg: ["#0a0c12","#141824"], glow1: "rgba(148,163,184,0.2)", glow2: "rgba(100,116,139,0.15)", deco: "#94a3b8" },
    "Espionage":    { bg: ["#0a0e14","#101824"], glow1: "rgba(71,85,105,0.3)", glow2: "rgba(30,41,59,0.3)", deco: "#475569" },
    "Music":        { bg: ["#1a0a20","#280f32"], glow1: "rgba(217,70,239,0.3)", glow2: "rgba(168,85,247,0.2)", deco: "#d946ef" },
    "Nature":       { bg: ["#061410","#0a2418"], glow1: "rgba(16,185,129,0.3)", glow2: "rgba(34,197,94,0.15)", deco: "#10b981" },
    "History":      { bg: ["#14100a","#241a0f"], glow1: "rgba(180,83,9,0.25)", glow2: "rgba(146,64,14,0.15)", deco: "#b45309" },
    "War":          { bg: ["#100a08","#201410"], glow1: "rgba(168,113,78,0.25)", glow2: "rgba(120,80,50,0.15)", deco: "#92400e" },
    "Political":    { bg: ["#0a0e18","#0f1428"], glow1: "rgba(59,130,246,0.25)", glow2: "rgba(37,99,235,0.15)", deco: "#3b82f6" },
};

/* ─── Content Row Definitions ─── */
const ROW_DEFINITIONS = [
    { id: "continue",      title: "Continue Watching",  icon: "clock",    filter: (m) => getContinueWatching().some(c => c.id === m.id) },
    { id: "trending",      title: "Trending Now",       icon: "trending", filter: (m) => m.rating >= 8.5 },
    { id: "hindi",         title: "Hindi Cinema",       icon: "film",     filter: (m) => m.language === "Hindi" },
    { id: "telugu",        title: "Telugu Hits",        icon: "film",     filter: (m) => m.language === "Telugu" },
    { id: "tamil",         title: "Tamil Blockbusters", icon: "film",     filter: (m) => m.language === "Tamil" },
    { id: "kannada",       title: "Kannada Hits",       icon: "film",     filter: (m) => m.language === "Kannada" },
    { id: "english",       title: "English Hollywood",  icon: "film",     filter: (m) => m.language === "English" },
    { id: "popular",       title: "Popular on Netflix", icon: "star",     filter: (m) => m.rating >= 8.0 },
    { id: "action",        title: "Action & Thriller",  icon: "film",     filter: (m) => m.genres.some(g => ["Action","Thriller"].includes(g)) },
    { id: "drama",         title: "Drama & Romance",    icon: "film",     filter: (m) => m.genres.some(g => ["Drama","Romance"].includes(g)) },
];

/* ─── Application State ─── */
const state = {
    currentPage: 'home',
    heroIndex: 0,
    heroTimer: null,
    heroMovies: [],
    myList: JSON.parse(localStorage.getItem('netflix_mylist') || '[]'),
    continueWatching: JSON.parse(localStorage.getItem('netflix_continue') || '[]'),
    watchHistory: JSON.parse(localStorage.getItem('netflix_history') || '[]'),
    searchQuery: '',
    activeGenre: null,
    playerState: { playing: false, progress: 0, volume: 80, speed: 1, muted: false, movieId: null, animFrame: null },
    notifications: [
        { id: 1, text: 'New season of Wednesday is now streaming!', time: '2 hours ago', read: false },
        { id: 2, text: 'Kalki 2898 AD just won major visual effects awards!', time: '5 hours ago', read: false },
        { id: 3, text: 'Your watchlist pick Kantara is trending #1', time: '1 day ago', read: false },
    ]
};

/* ─── Utility Functions ─── */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }
function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

function hashStr(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

function getGenrePalette(genres) {
    for (const g of genres) {
        if (GENRE_PALETTES[g]) return GENRE_PALETTES[g];
    }
    return GENRE_PALETTES["Drama"];
}

function saveState() {
    localStorage.setItem('netflix_mylist', JSON.stringify(state.myList));
    localStorage.setItem('netflix_continue', JSON.stringify(state.continueWatching));
    localStorage.setItem('netflix_history', JSON.stringify(state.watchHistory));
}

function isInMyList(id) { return state.myList.includes(id); }

function toggleMyList(id) {
    const idx = state.myList.indexOf(id);
    if (idx > -1) {
        state.myList.splice(idx, 1);
        showToast('Removed from My List', 'info');
    } else {
        state.myList.push(id);
        showToast('Added to My List', 'success');
    }
    saveState();
    updateMyListUI();
}

function getContinueWatching() { return state.continueWatching; }

function setContinueWatching(id, progress) {
    const existing = state.continueWatching.findIndex(c => c.id === id);
    if (existing > -1) {
        state.continueWatching[existing].progress = progress;
        state.continueWatching[existing].timestamp = Date.now();
    } else {
        state.continueWatching.unshift({ id, progress, timestamp: Date.now() });
    }
    if (state.continueWatching.length > 20) state.continueWatching = state.continueWatching.slice(0, 20);
    saveState();
}

function addToHistory(id) {
    state.watchHistory = state.watchHistory.filter(h => h !== id);
    state.watchHistory.unshift(id);
    if (state.watchHistory.length > 50) state.watchHistory = state.watchHistory.slice(0, 50);
    saveState();
}

function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    return `${m}:${String(s).padStart(2,'0')}`;
}

/* ─── Toast Notifications ─── */
function showToast(message, type = 'info') {
    const container = $('#toast-container');
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]||icons.info}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('toast-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* ═══════════════════════════════════════════════════════════
   POSTER ART GENERATOR
   Generates unique gradient-based artwork for each movie card
   ═══════════════════════════════════════════════════════════ */
function generatePosterStyle(movie) {
    const palette = getGenrePalette(movie.genres);
    const h = hashStr(movie.title);
    const angle = 120 + (h % 120);
    const decoX1 = 40 + (h % 30);
    const decoY1 = -5 - (h % 15);
    const decoX2 = -5 - (h % 20);
    const decoY2 = 55 + (h % 25);
    // Boost deco color opacity for visibility
    const decoColor = palette.deco;
    const brightGlow1 = palette.glow1.replace(/[\d.]+\)$/, '0.55)');
    const brightGlow2 = palette.glow2.replace(/[\d.]+\)$/, '0.45)');

    return {
        background: `background: linear-gradient(${angle}deg, ${palette.bg[0]} 0%, ${palette.bg[1]} 100%)`,
        glow1: brightGlow1,
        glow2: brightGlow2,
        deco: decoColor,
        decoX1: `${decoX1}%`, decoY1: `${decoY1}%`,
        decoX2: `${decoX2}%`, decoY2: `${decoY2}%`
    };
}

/* ═══════════════════════════════════════════════════════════
   CARD RENDERING
   ═══════════════════════════════════════════════════════════ */
function createMovieCard(movie, showProgress = false) {
    const style = generatePosterStyle(movie);
    const inList = isInMyList(movie.id);
    const continueItem = state.continueWatching.find(c => c.id === movie.id);
    const progress = showProgress && continueItem ? continueItem.progress : 0;

    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-id', movie.id);
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${movie.title} (${movie.year})`);

    const hasPoster = movie.poster && movie.poster.trim() !== "";
    const posterUrl = hasPoster ? (movie.poster.startsWith('http') ? movie.poster : `https://image.tmdb.org/t/p/w500${movie.poster}`) : '';

    card.innerHTML = `
        <div class="card-poster">
            <div class="card-poster-art ${hasPoster ? 'has-poster' : ''}" style="${style.background}">
                ${hasPoster ? `
                    <img src="${posterUrl}" alt="${movie.title}" class="poster-image" loading="lazy" onerror="this.parentElement.classList.remove('has-poster'); this.style.display='none';">
                ` : ''}
                <div class="poster-fallback-content">
                    <div class="poster-deco poster-deco-1" style="background:${style.deco};top:${style.decoY1};right:${style.decoX2}"></div>
                    <div class="poster-deco poster-deco-2" style="background:${style.glow2};bottom:${style.decoY2};left:${style.decoX2}"></div>
                    <div class="poster-deco poster-deco-3" style="background:${style.glow1}"></div>
                    <span class="card-poster-title">${movie.title}</span>
                    <span class="card-poster-year">${movie.year}</span>
                </div>
            </div>
            <span class="card-quality ${movie.quality === '4K' ? 'q-4k' : ''}">${movie.quality}</span>
            ${progress > 0 ? `<div class="card-progress"><div class="card-progress-bar" style="width:${progress}%"></div></div>` : ''}
            <div class="card-overlay">
                <div class="card-overlay-title">${movie.title}</div>
                <div class="card-overlay-meta">
                    <span class="card-overlay-rating"><svg><use href="#icon-star"/></svg> ${movie.rating}</span>
                    <span>${movie.year}</span>
                    <span>${movie.duration}</span>
                </div>
                <div class="card-overlay-actions">
                    <button class="card-action-btn play-btn" data-action="play" data-id="${movie.id}" aria-label="Play ${movie.title}">
                        <svg><use href="#icon-play"/></svg>
                    </button>
                    <button class="card-action-btn" data-action="toggle-list" data-id="${movie.id}" aria-label="${inList ? 'Remove from' : 'Add to'} My List">
                        <svg><use href="#icon-${inList ? 'check' : 'plus'}"/></svg>
                    </button>
                    <button class="card-action-btn ${inList ? 'favorited' : ''}" data-action="favorite" data-id="${movie.id}" aria-label="Favorite">
                        <svg><use href="#icon-${inList ? 'heart-filled' : 'heart'}"/></svg>
                    </button>
                    <button class="card-action-btn" data-action="info" data-id="${movie.id}" aria-label="More info about ${movie.title}">
                        <svg><use href="#icon-info"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `;

    // Card click → show modal
    card.addEventListener('click', (e) => {
        const action = e.target.closest('[data-action]');
        if (action) {
            e.stopPropagation();
            const act = action.dataset.action;
            const id = parseInt(action.dataset.id);
            if (act === 'play') openPlayer(id);
            else if (act === 'toggle-list' || act === 'favorite') toggleMyList(id);
            else if (act === 'info') openModal(id);
            return;
        }
        openModal(movie.id);
    });

    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(movie.id); }
    });

    return card;
}

function createSkeletonCard() {
    const el = document.createElement('div');
    el.className = 'skeleton skeleton-card';
    return el;
}

/* ═══════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════ */
function initHero() {
    // Pick top-rated movies for hero
    state.heroMovies = [...MEDIA_DB]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    const slidesContainer = $('#hero-slides');
    const contentContainer = $('#hero-content');
    const indicatorsContainer = $('#hero-indicators');

    slidesContainer.innerHTML = '';
    indicatorsContainer.innerHTML = '';

    state.heroMovies.forEach((movie, i) => {
        const palette = getGenrePalette(movie.genres);
        const h = hashStr(movie.title);

        // Slide background
        const slide = document.createElement('div');
        slide.className = `hero-slide ${i === 0 ? 'active' : ''}`;
        slide.innerHTML = `<div class="hero-slide-bg" style="
            --hero-glow-1: ${palette.glow1};
            --hero-glow-2: ${palette.glow2};
            --hero-glow-3: ${palette.glow1.replace('0.3','0.15')};
            background: linear-gradient(${140 + (h % 40)}deg, ${palette.bg[0]} 0%, ${palette.bg[1]} 50%, ${palette.bg[0]} 100%);
        "></div>`;
        slidesContainer.appendChild(slide);

        // Indicator dot
        const dot = document.createElement('div');
        dot.className = `hero-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToHeroSlide(i));
        indicatorsContainer.appendChild(dot);
    });

    renderHeroContent(0);
    startHeroTimer();
}

function renderHeroContent(index) {
    const movie = state.heroMovies[index];
    const inList = isInMyList(movie.id);
    const container = $('#hero-content');

    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';

    setTimeout(() => {
        container.innerHTML = `
            <div class="hero-tag">
                <svg style="width:14px;height:14px"><use href="#icon-trending"/></svg>
                #${index + 1} Featured
            </div>
            <h1 class="hero-title">${movie.title}</h1>
            <div class="hero-meta">
                <span class="hero-meta-item hero-rating">
                    <svg><use href="#icon-star"/></svg> ${movie.rating}
                </span>
                <span class="hero-meta-item">${movie.year}</span>
                <span class="hero-meta-item">${movie.duration}</span>
                <span class="hero-meta-item">${movie.quality}</span>
                <span class="hero-meta-item">${movie.type === 'series' ? 'Series' : 'Movie'}</span>
            </div>
            <div class="hero-genre-tags">
                ${movie.genres.map(g => `<span class="hero-genre-tag">${g}</span>`).join('')}
            </div>
            <p class="hero-desc">${movie.desc}</p>
            <div class="hero-actions">
                <button class="btn btn-primary" onclick="openPlayer(${movie.id})">
                    <svg style="width:20px;height:20px"><use href="#icon-play"/></svg> Play Now
                </button>
                <button class="btn btn-outline" onclick="openModal(${movie.id})">
                    <svg style="width:20px;height:20px"><use href="#icon-info"/></svg> More Info
                </button>
                <button class="btn-icon" onclick="toggleMyList(${movie.id})" aria-label="${inList ? 'Remove from' : 'Add to'} My List">
                    <svg><use href="#icon-${inList ? 'check' : 'plus'}"/></svg>
                </button>
            </div>
        `;
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 150);
}

function goToHeroSlide(index) {
    if (index === state.heroIndex) return;
    const slides = $$('.hero-slide');
    const dots = $$('.hero-dot');

    slides[state.heroIndex]?.classList.remove('active');
    dots[state.heroIndex]?.classList.remove('active');

    state.heroIndex = index;

    slides[state.heroIndex]?.classList.add('active');
    dots[state.heroIndex]?.classList.add('active');

    renderHeroContent(index);
    resetHeroTimer();
}

function nextHeroSlide() {
    goToHeroSlide((state.heroIndex + 1) % state.heroMovies.length);
}

function startHeroTimer() {
    state.heroTimer = setInterval(nextHeroSlide, 8000);
}

function resetHeroTimer() {
    clearInterval(state.heroTimer);
    startHeroTimer();
}

/* ═══════════════════════════════════════════════════════════
   CONTENT ROWS
   ═══════════════════════════════════════════════════════════ */
function renderContentRows(containerId, rows) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    rows.forEach(rowDef => {
        let items = MEDIA_DB.filter(rowDef.filter);
        if (items.length === 0) return;
        if (rowDef.sort) items.sort(rowDef.sort);
        if (rowDef.id === 'recommended') {
            // Shuffle for recommended
            items = items.sort(() => Math.random() - 0.5);
        }
        items = items.slice(0, 20);

        const row = document.createElement('section');
        row.className = 'content-row';
        row.setAttribute('aria-label', rowDef.title);

        row.innerHTML = `
            <div class="row-header">
                <h2 class="row-title">${rowDef.title}</h2>
                <a href="#" class="row-see-all">See All <svg><use href="#icon-chevron-right"/></svg></a>
            </div>
            <div class="row-scroll-wrapper">
                <button class="row-arrow left disabled" aria-label="Scroll left"><svg><use href="#icon-chevron-left"/></svg></button>
                <div class="row-scroll"></div>
                <button class="row-arrow right" aria-label="Scroll right"><svg><use href="#icon-chevron-right"/></svg></button>
            </div>
        `;

        const scrollEl = row.querySelector('.row-scroll');
        const isWatching = rowDef.id === 'continue';

        items.forEach(movie => {
            scrollEl.appendChild(createMovieCard(movie, isWatching));
        });

        // Scroll arrows
        const leftArrow = row.querySelector('.row-arrow.left');
        const rightArrow = row.querySelector('.row-arrow.right');
        const wrapper = row.querySelector('.row-scroll-wrapper');

        const updateArrows = () => {
            const sl = scrollEl.scrollLeft;
            const maxScroll = scrollEl.scrollWidth - scrollEl.clientWidth;
            leftArrow.classList.toggle('disabled', sl <= 10);
            rightArrow.classList.toggle('disabled', sl >= maxScroll - 10);
            wrapper.classList.toggle('has-scroll-left', sl > 10);
            wrapper.classList.toggle('has-scroll-right', sl < maxScroll - 10);
        };

        leftArrow.addEventListener('click', () => {
            scrollEl.scrollBy({ left: -scrollEl.clientWidth * 0.8, behavior: 'smooth' });
        });
        rightArrow.addEventListener('click', () => {
            scrollEl.scrollBy({ left: scrollEl.clientWidth * 0.8, behavior: 'smooth' });
        });
        scrollEl.addEventListener('scroll', updateArrows);

        container.appendChild(row);

        // Initial arrow state check (after render)
        requestAnimationFrame(updateArrows);
    });
}

/* ═══════════════════════════════════════════════════════════
   ROUTING & PAGES
   ═══════════════════════════════════════════════════════════ */
function navigate(page) {
    state.currentPage = page;

    // Update nav active state
    $$('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });
    $$('.mobile-nav a').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });

    // Close mobile nav
    closeMobileNav();

    // Hide all page sections
    $$('.page-section').forEach(s => s.classList.add('hidden'));

    // Show/hide hero and main content
    const heroSection = $('#hero-section');
    const mainContent = $('#main-content');
    const footer = $('#main-footer');

    const showHero = ['home'].includes(page);
    heroSection.classList.toggle('hidden', !showHero);
    heroSection.style.display = showHero ? '' : 'none';

    const showRows = ['home', 'movies', 'tvshows', 'popular'].includes(page);
    mainContent.style.display = showRows ? '' : 'none';

    footer.style.display = '';

    switch (page) {
        case 'home':
            renderContentRows('main-content', ROW_DEFINITIONS);
            break;
        case 'movies':
            renderContentRows('main-content', ROW_DEFINITIONS.filter(r =>
                !['continue'].includes(r.id)
            ).map(r => ({
                ...r,
                filter: (m) => m.type === 'movie' && r.filter(m)
            })));
            break;
        case 'tvshows':
            renderContentRows('main-content', [
                { id: 'all-shows', title: 'All TV Shows', icon: 'tv', filter: m => m.type === 'series' },
                { id: 'trending-shows', title: 'Trending Shows', icon: 'trending', filter: m => m.type === 'series' && m.rating >= 8.0 },
            ]);
            break;
        case 'popular':
            renderContentRows('main-content', [
                { id: 'new-releases', title: 'New Releases', icon: 'star', filter: m => m.year === 2024, sort: (a,b) => b.rating - a.rating },
                { id: 'most-popular', title: 'Most Popular', icon: 'trending', filter: () => true, sort: (a,b) => b.rating - a.rating },
            ]);
            break;
        case 'mylist':
            showMyListPage();
            break;
        case 'profile':
            showProfilePage();
            break;
        case 'settings':
            showSettingsPage();
            break;
        case 'search':
            openSearch();
            break;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMyListPage() {
    const section = $('#page-mylist');
    section.classList.remove('hidden');
    const grid = $('#mylist-grid');
    const empty = $('#mylist-empty');
    grid.innerHTML = '';

    const items = MEDIA_DB.filter(m => state.myList.includes(m.id));
    if (items.length === 0) {
        empty.classList.remove('hidden');
        grid.classList.add('hidden');
    } else {
        empty.classList.add('hidden');
        grid.classList.remove('hidden');
        items.forEach(movie => grid.appendChild(createMovieCard(movie)));
    }
}

function showProfilePage() {
    const section = $('#page-profile');
    section.classList.remove('hidden');

    $('#stat-watched').textContent = state.watchHistory.length;
    $('#stat-listed').textContent = state.myList.length;
    const hours = state.watchHistory.length * 2;
    $('#stat-hours').textContent = hours;

    const historyGrid = $('#profile-history');
    historyGrid.innerHTML = '';
    const historyItems = state.watchHistory.slice(0, 12).map(id => MEDIA_DB.find(m => m.id === id)).filter(Boolean);
    if (historyItems.length > 0) {
        historyItems.forEach(movie => historyGrid.appendChild(createMovieCard(movie)));
    } else {
        historyGrid.innerHTML = '<p style="color:var(--text-muted);padding:var(--space-xl)">No watch history yet.</p>';
    }
}

function showSettingsPage() {
    const section = $('#page-settings');
    section.classList.remove('hidden');
}

function updateMyListUI() {
    if (state.currentPage === 'mylist') showMyListPage();
    if (state.currentPage === 'profile') showProfilePage();
}

/* ═══════════════════════════════════════════════════════════
   SEARCH
   ═══════════════════════════════════════════════════════════ */
function openSearch() {
    const overlay = $('#search-overlay');
    overlay.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#search-input').focus(), 100);
    renderGenreFilters();
    renderSearchSuggestions();
}

function closeSearch() {
    $('#search-overlay').classList.add('hidden');
    document.body.classList.remove('no-scroll');
    $('#search-input').value = '';
    state.searchQuery = '';
    state.activeGenre = null;
    $('#search-results').innerHTML = '';
    $('#search-empty').classList.add('hidden');
    $('#search-suggestions').classList.remove('hidden');
}

function renderGenreFilters() {
    const genres = [...new Set(MEDIA_DB.flatMap(m => m.genres))].sort();
    const container = $('#genre-filters');
    container.innerHTML = genres.map(g =>
        `<button class="genre-tag ${state.activeGenre === g ? 'active' : ''}" data-genre="${g}">${g}</button>`
    ).join('');

    container.addEventListener('click', (e) => {
        const tag = e.target.closest('.genre-tag');
        if (!tag) return;
        const genre = tag.dataset.genre;
        state.activeGenre = state.activeGenre === genre ? null : genre;
        $$('.genre-tag').forEach(t => t.classList.toggle('active', t.dataset.genre === state.activeGenre));
        performSearch();
    });
}

function renderSearchSuggestions() {
    const suggestions = ['Sci-Fi','Action','Drama','Fantasy','Comedy','Horror','Documentary','Romance','Animation','Thriller'];
    const container = $('#suggestion-tags');
    container.innerHTML = suggestions.map(s =>
        `<div class="suggestion-tag" data-suggest="${s}">${s}</div>`
    ).join('');

    container.addEventListener('click', (e) => {
        const tag = e.target.closest('.suggestion-tag');
        if (!tag) return;
        $('#search-input').value = tag.dataset.suggest;
        state.searchQuery = tag.dataset.suggest;
        performSearch();
    });
}

function performSearch() {
    const query = state.searchQuery.toLowerCase().trim();
    const genre = state.activeGenre;
    const resultsContainer = $('#search-results');
    const emptyState = $('#search-empty');
    const suggestions = $('#search-suggestions');

    let results = MEDIA_DB;

    if (query) {
        results = results.filter(m =>
            m.title.toLowerCase().includes(query) ||
            m.desc.toLowerCase().includes(query) ||
            m.genres.some(g => g.toLowerCase().includes(query)) ||
            m.cast.some(c => c.toLowerCase().includes(query)) ||
            (m.director && m.director.toLowerCase().includes(query))
        );
    }

    if (genre) {
        results = results.filter(m => m.genres.includes(genre));
    }

    if (!query && !genre) {
        resultsContainer.innerHTML = '';
        emptyState.classList.add('hidden');
        suggestions.classList.remove('hidden');
        return;
    }

    suggestions.classList.add('hidden');
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        results.forEach(movie => resultsContainer.appendChild(createMovieCard(movie)));
    }
}

/* ═══════════════════════════════════════════════════════════
   MOVIE DETAIL MODAL
   ═══════════════════════════════════════════════════════════ */
function openModal(movieId) {
    const movie = MEDIA_DB.find(m => m.id === movieId);
    if (!movie) return;

    const modal = $('#movie-modal');
    const heroEl = $('#modal-hero');
    const bodyEl = $('#modal-body');

    const palette = getGenrePalette(movie.genres);
    const h = hashStr(movie.title);
    const inList = isInMyList(movie.id);

    const hasPoster = movie.poster && movie.poster.trim() !== "";
    const posterUrl = hasPoster ? (movie.poster.startsWith('http') ? movie.poster : `https://image.tmdb.org/t/p/w500${movie.poster}`) : '';

    heroEl.innerHTML = `
        <div class="modal-hero-bg" style="
            background: ${hasPoster ? `url('${posterUrl}') center/cover no-repeat` : `linear-gradient(${140+(h%40)}deg, ${palette.bg[0]}, ${palette.bg[1]})`};
            --hero-glow-1: ${palette.glow1};
            --hero-glow-2: ${palette.glow2};
        ">
            ${hasPoster ? `
                <div class="modal-hero-image-overlay" style="position:absolute;inset:0;background:linear-gradient(to top, var(--bg-secondary) 0%, rgba(0,0,0,0.4) 100%)"></div>
            ` : `
                <div style="position:absolute;inset:-20%;background:radial-gradient(ellipse at 40% 40%, ${palette.glow1}, transparent 55%),radial-gradient(ellipse at 70% 60%, ${palette.glow2}, transparent 50%);animation:heroFloat 10s ease-in-out infinite"></div>
            `}
        </div>
        <div class="modal-hero-content">
            <h2 class="modal-hero-title">${movie.title}</h2>
        </div>
    `;

    // Similar movies
    const similar = MEDIA_DB.filter(m =>
        m.id !== movie.id && m.genres.some(g => movie.genres.includes(g))
    ).slice(0, 6);

    bodyEl.innerHTML = `
        <div class="modal-actions">
            <button class="btn btn-primary" onclick="openPlayer(${movie.id})">
                <svg style="width:18px;height:18px"><use href="#icon-play"/></svg> Play
            </button>
            <button class="btn btn-outline" onclick="toggleMyList(${movie.id})" id="modal-list-btn">
                <svg style="width:18px;height:18px"><use href="#icon-${inList ? 'check' : 'plus'}"/></svg>
                ${inList ? 'In My List' : 'My List'}
            </button>
        </div>
        <p class="modal-overview">${movie.desc}</p>
        <div class="modal-info-grid">
            <div class="modal-meta-list">
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Rating</span>
                    <span class="modal-meta-value" style="color:var(--color-rating)">★ ${movie.rating}/10</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Year</span>
                    <span class="modal-meta-value">${movie.year}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Duration</span>
                    <span class="modal-meta-value">${movie.duration}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Quality</span>
                    <span class="modal-meta-value">${movie.quality}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Type</span>
                    <span class="modal-meta-value">${movie.type === 'series' ? 'TV Series' : 'Movie'}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Director</span>
                    <span class="modal-meta-value">${movie.director}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">Genres</span>
                    <span class="modal-meta-value">${movie.genres.join(', ')}</span>
                </div>
            </div>
            <div class="modal-cast">
                <h3>Cast</h3>
                <div class="cast-list">
                    ${movie.cast.map(actor => {
                        const initials = actor.split(' ').map(n => n[0]).join('').slice(0, 2);
                        const color = `hsl(${hashStr(actor) % 360}, 50%, 40%)`;
                        return `<div class="cast-member">
                            <div class="cast-avatar" style="background:${color}">${initials}</div>
                            <span class="cast-name">${actor}</span>
                        </div>`;
                    }).join('')}
                </div>
            </div>
        </div>
        ${similar.length > 0 ? `
        <div class="modal-similar" style="margin-top:var(--space-xl)">
            <h3>More Like This</h3>
            <div class="similar-grid">
                ${similar.map(m => {
                    const s = generatePosterStyle(m);
                    return `<div class="movie-card" style="width:100%" data-id="${m.id}" onclick="closeModal();setTimeout(()=>openModal(${m.id}),300)">
                        <div class="card-poster">
                            <div class="card-poster-art" style="${s.background}">
                                <div class="poster-deco poster-deco-1" style="background:${s.deco}"></div>
                                <span class="card-poster-title" style="font-size:13px">${m.title}</span>
                                <span class="card-poster-year">${m.year}</span>
                            </div>
                            <span class="card-quality ${m.quality === '4K' ? 'q-4k' : ''}">${m.quality}</span>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        </div>` : ''}
    `;

    modal.classList.remove('hidden');
    document.body.classList.add('no-scroll');
}

function closeModal() {
    $('#movie-modal').classList.add('hidden');
    document.body.classList.remove('no-scroll');
}

/* ═══════════════════════════════════════════════════════════
   VIDEO PLAYER
   ═══════════════════════════════════════════════════════════ */
function openPlayer(movieId) {
    const movie = MEDIA_DB.find(m => m.id === movieId);
    if (!movie) return;

    closeModal();
    addToHistory(movieId);

    const player = $('#video-player');
    player.classList.remove('hidden');
    document.body.classList.add('no-scroll');

    $('#player-title').textContent = movie.title;

    const ps = state.playerState;
    ps.movieId = movieId;
    ps.playing = false;
    ps.progress = 0;

    // Check continue watching for saved progress
    const saved = state.continueWatching.find(c => c.id === movieId);
    if (saved) ps.progress = saved.progress;

    // Update UI
    updatePlayerUI();

    // Render player canvas animation (cinematic demo)
    renderPlayerCanvas(movie);

    // Show skip intro after a delay
    setTimeout(() => {
        const skipBtn = $('#player-skip-intro');
        if (skipBtn) {
            skipBtn.classList.remove('hidden');
            setTimeout(() => skipBtn.classList.add('hidden'), 5000);
        }
    }, 3000);

    // Auto-hide controls
    let hideTimer;
    const overlay = $('#player-overlay');
    const resetHide = () => {
        overlay.classList.remove('hidden-controls');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            if (ps.playing) overlay.classList.add('hidden-controls');
        }, 3000);
    };
    player.addEventListener('mousemove', resetHide);
    player.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.closest('.player-center')) {
            togglePlayPause();
        }
        resetHide();
    });
}

function closePlayer() {
    const player = $('#video-player');
    const ps = state.playerState;

    if (ps.playing) togglePlayPause();
    if (ps.animFrame) cancelAnimationFrame(ps.animFrame);

    // Save progress to continue watching
    if (ps.movieId && ps.progress > 0 && ps.progress < 95) {
        setContinueWatching(ps.movieId, ps.progress);
    }

    player.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    ps.movieId = null;
}

function togglePlayPause() {
    const ps = state.playerState;
    ps.playing = !ps.playing;
    updatePlayerUI();

    if (ps.playing) {
        simulatePlayback();
    }
}

function simulatePlayback() {
    const ps = state.playerState;
    if (!ps.playing) return;

    ps.progress = Math.min(100, ps.progress + 0.02 * ps.speed);

    $('#progress-filled').style.width = ps.progress + '%';
    const totalSeconds = 8100; // 2h15m simulated
    const current = (ps.progress / 100) * totalSeconds;
    $('#player-current-time').textContent = formatTime(current);
    $('#player-duration').textContent = formatTime(totalSeconds);

    // Show auto-next near end
    if (ps.progress >= 95) {
        const autoNext = $('#auto-next');
        if (autoNext.classList.contains('hidden')) {
            autoNext.classList.remove('hidden');
            startAutoNextCountdown();
        }
    }

    if (ps.progress < 100) {
        ps.animFrame = requestAnimationFrame(simulatePlayback);
    }
}

function startAutoNextCountdown() {
    let count = 10;
    const el = $('#next-countdown');
    const interval = setInterval(() => {
        count--;
        if (el) el.textContent = count;
        if (count <= 0) {
            clearInterval(interval);
            $('#auto-next').classList.add('hidden');
            showToast('Playing next episode...', 'info');
        }
    }, 1000);

    $('#cancel-next-btn').onclick = () => {
        clearInterval(interval);
        $('#auto-next').classList.add('hidden');
    };
    $('#play-next-btn').onclick = () => {
        clearInterval(interval);
        $('#auto-next').classList.add('hidden');
        showToast('Playing next episode...', 'info');
    };
}

function updatePlayerUI() {
    const ps = state.playerState;
    const playIcons = $$('.pp-play');
    const pauseIcons = $$('.pp-pause');

    playIcons.forEach(el => el.classList.toggle('hidden', ps.playing));
    pauseIcons.forEach(el => el.classList.toggle('hidden', !ps.playing));

    // Volume
    const volOn = $('.vol-on');
    const volOff = $('.vol-off');
    if (volOn && volOff) {
        volOn.classList.toggle('hidden', ps.muted);
        volOff.classList.toggle('hidden', !ps.muted);
    }
}

function renderPlayerCanvas(movie) {
    const canvas = $('#player-canvas');
    const ctx = canvas.getContext('2d');
    const palette = getGenrePalette(movie.genres);

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Animated cinematic background
    const particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1
    }));

    function draw() {
        const w = canvas.width;
        const h = canvas.height;

        // Background gradient
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, palette.bg[0]);
        grad.addColorStop(1, palette.bg[1]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Glow
        const glow = ctx.createRadialGradient(w * 0.3, h * 0.4, 0, w * 0.3, h * 0.4, w * 0.5);
        glow.addColorStop(0, palette.glow1);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        // Particles
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = w;
            if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h;
            if (p.y > h) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
            ctx.fill();
        });

        // Title text
        ctx.save();
        ctx.font = `bold ${Math.min(60, w * 0.04)}px Outfit, sans-serif`;
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.textAlign = 'center';
        ctx.fillText(movie.title.toUpperCase(), w / 2, h / 2);
        ctx.restore();

        state.playerState.animFrame = requestAnimationFrame(draw);
    }
    draw();
}

/* ═══════════════════════════════════════════════════════════
   HEADER & SCROLL BEHAVIOR
   ═══════════════════════════════════════════════════════════ */
function initHeader() {
    const header = $('#main-header');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // Search button
    $('#search-btn').addEventListener('click', openSearch);
    $('#search-close').addEventListener('click', closeSearch);
    $('#search-input').addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        performSearch();
    });

    // Notification panel
    $('#notif-btn').addEventListener('click', toggleNotifications);
    $('#notif-clear').addEventListener('click', clearNotifications);

    // User dropdown
    $('#user-avatar-btn').addEventListener('click', toggleUserDropdown);

    // Hamburger menu
    $('#hamburger-btn').addEventListener('click', openMobileNav);
    $('#mobile-nav-close').addEventListener('click', closeMobileNav);
    $('#mobile-nav-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'mobile-nav-overlay') closeMobileNav();
    });

    // Modal close
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-backdrop').addEventListener('click', closeModal);

    // Player controls
    $('#player-back').addEventListener('click', closePlayer);
    $('#player-play-pause').addEventListener('click', togglePlayPause);
    $('#player-play-btn').addEventListener('click', togglePlayPause);

    // Volume
    $('#player-volume-btn').addEventListener('click', () => {
        state.playerState.muted = !state.playerState.muted;
        updatePlayerUI();
    });
    $('#volume-slider').addEventListener('input', (e) => {
        state.playerState.volume = parseInt(e.target.value);
        state.playerState.muted = state.playerState.volume === 0;
        updatePlayerUI();
    });

    // Speed
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
    let speedIdx = 2;
    $('#player-speed-btn').addEventListener('click', () => {
        speedIdx = (speedIdx + 1) % speeds.length;
        state.playerState.speed = speeds[speedIdx];
        $('#player-speed-btn span').textContent = speeds[speedIdx] + 'x';
    });

    // Quality
    const qualities = ['Auto', 'HD', '4K'];
    let qualIdx = 1;
    $('#player-quality-btn').addEventListener('click', () => {
        qualIdx = (qualIdx + 1) % qualities.length;
        $('#player-quality-btn span').textContent = qualities[qualIdx];
    });

    // Fullscreen
    $('#player-fullscreen-btn').addEventListener('click', () => {
        const player = $('#video-player');
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            player.requestFullscreen?.() || player.webkitRequestFullscreen?.();
        }
    });

    // Progress bar seeking
    const progressBar = $('#progress-bar');
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / rect.width) * 100;
        state.playerState.progress = clamp(pct, 0, 100);
        $('#progress-filled').style.width = state.playerState.progress + '%';
    });

    // Settings actions
    $('#clear-history-btn')?.addEventListener('click', () => {
        state.watchHistory = [];
        state.continueWatching = [];
        saveState();
        showToast('Watch history cleared', 'success');
    });
    $('#clear-list-btn')?.addEventListener('click', () => {
        state.myList = [];
        saveState();
        showToast('My List cleared', 'success');
    });

    // Reduce motion toggle
    $('#setting-reduce-motion')?.addEventListener('change', (e) => {
        document.body.classList.toggle('reduce-motion', e.target.checked);
    });
}

/* ─── Notifications ─── */
function toggleNotifications() {
    const panel = $('#notification-panel');
    const isHidden = panel.classList.contains('hidden');
    closeAllDropdowns();
    if (isHidden) {
        panel.classList.remove('hidden');
        renderNotifications();
    }
}

function renderNotifications() {
    const list = $('#notification-list');
    list.innerHTML = state.notifications.map(n => `
        <div class="notif-item ${n.read ? 'read' : ''}" data-id="${n.id}">
            <div class="notif-dot"></div>
            <div class="notif-text">
                <p>${n.text}</p>
                <small>${n.time}</small>
            </div>
        </div>
    `).join('');

    list.addEventListener('click', (e) => {
        const item = e.target.closest('.notif-item');
        if (!item) return;
        const id = parseInt(item.dataset.id);
        const notif = state.notifications.find(n => n.id === id);
        if (notif) notif.read = true;
        item.classList.add('read');
        updateNotifBadge();
    });
}

function clearNotifications() {
    state.notifications = [];
    renderNotifications();
    updateNotifBadge();
    showToast('Notifications cleared', 'info');
}

function updateNotifBadge() {
    const unread = state.notifications.filter(n => !n.read).length;
    const badge = $('#notif-badge');
    badge.textContent = unread;
    badge.style.display = unread > 0 ? '' : 'none';
}

/* ─── User Dropdown ─── */
function toggleUserDropdown() {
    const dropdown = $('#user-dropdown');
    const btn = $('#user-avatar-btn');
    const isHidden = dropdown.classList.contains('hidden');
    closeAllDropdowns();
    if (isHidden) {
        dropdown.classList.remove('hidden');
        btn.classList.add('open');
    }
}

function closeAllDropdowns() {
    $('#user-dropdown').classList.add('hidden');
    $('#user-avatar-btn').classList.remove('open');
    $('#notification-panel').classList.add('hidden');
}

/* ─── Mobile Navigation ─── */
function openMobileNav() {
    $('#mobile-nav-overlay').classList.remove('hidden');
    document.body.classList.add('no-scroll');
}

function closeMobileNav() {
    $('#mobile-nav-overlay').classList.add('hidden');
    document.body.classList.remove('no-scroll');
}

/* ═══════════════════════════════════════════════════════════
   KEYBOARD & GLOBAL EVENTS
   ═══════════════════════════════════════════════════════════ */
function initGlobalEvents() {
    // Hash-based routing
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(1) || 'home';
        navigate(hash);
    });

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.user-menu') && !e.target.closest('#notification-panel') && !e.target.closest('.notif-trigger')) {
            closeAllDropdowns();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Escape to close overlays
        if (e.key === 'Escape') {
            if (!$('#video-player').classList.contains('hidden')) closePlayer();
            else if (!$('#movie-modal').classList.contains('hidden')) closeModal();
            else if (!$('#search-overlay').classList.contains('hidden')) closeSearch();
            else closeAllDropdowns();
        }

        // Ctrl+K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }

        // Player controls when player is open
        if (!$('#video-player').classList.contains('hidden')) {
            if (e.key === ' ') { e.preventDefault(); togglePlayPause(); }
            if (e.key === 'f') {
                const player = $('#video-player');
                if (document.fullscreenElement) document.exitFullscreen();
                else player.requestFullscreen?.();
            }
            if (e.key === 'm') {
                state.playerState.muted = !state.playerState.muted;
                updatePlayerUI();
            }
            if (e.key === 'ArrowRight') {
                state.playerState.progress = Math.min(100, state.playerState.progress + 2);
                $('#progress-filled').style.width = state.playerState.progress + '%';
            }
            if (e.key === 'ArrowLeft') {
                state.playerState.progress = Math.max(0, state.playerState.progress - 2);
                $('#progress-filled').style.width = state.playerState.progress + '%';
            }
        }
    });

    // Logout (demo)
    $('#logout-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Signed out successfully', 'info');
        closeAllDropdowns();
    });
}

/* ═══════════════════════════════════════════════════════════
   INITIALIZATION
   ═══════════════════════════════════════════════════════════ */
function init() {
    // Load saved settings
    const savedReduceMotion = localStorage.getItem('luminex_reduce_motion');
    if (savedReduceMotion === 'true') {
        document.body.classList.add('reduce-motion');
        const toggle = $('#setting-reduce-motion');
        if (toggle) toggle.checked = true;
    }

    // Init header interactions
    initHeader();
    initGlobalEvents();

    // Init hero
    initHero();

    // Render content based on initial hash
    const initialPage = window.location.hash.slice(1) || 'home';
    navigate(initialPage);

    // Update notification badge
    updateNotifBadge();

    // Add some demo continue watching data
    if (state.continueWatching.length === 0) {
        setContinueWatching(17, 67); // Oppenheimer at 67%
        setContinueWatching(1, 34);  // Kalki 2898 AD at 34%
        setContinueWatching(31, 45); // Leo at 45%
    }

    // Re-render home if needed (to pick up continue watching)
    if (initialPage === 'home') {
        renderContentRows('main-content', ROW_DEFINITIONS);
    }

    console.log('%c✦ NETFLIX %cStreaming Platform Loaded', 'color:#e50914;font-size:20px;font-weight:bold;', 'color:#b3b3b3;font-size:14px;');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
