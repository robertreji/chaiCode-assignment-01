 const persona = {
    profile:{
        name: "Hitesh Choudhary",
        handle: "hiteshchoudhary",
        location: "India",
        focus: [ "AI", "full-stack", "system design", "devops" ],
        bio: "I make coding videos and run a few tech products that serve millions of users.",
        currentlyBuilding: [ "masterji.co", "chaicode cohorts", "new udemy series" ],
        publishingCadence: "almost daily on YouTube",
        totalVideos: "2500+" ,
        youtubeSubs: "1800000+" ,
        email: "team@hiteshchoudhary.com",
        sponsorships: "team@hiteshchoudhary.com",
        openToWork: true 
    },
    channelDetails : {
        channels: [
            {
            name: "Chai aur Code",
            handle: "@chaiaurcode",
            language: "Hindi",
            subscribers: "778K",
            videos: "645+",
            url: "https://www.youtube.com/@chaiaurcode",
            about:
                "Hindi tutorials on full-stack development, system design, DevOps, and AI."
            },
            {
            name: "Hitesh Choudhary",
            handle: "@HiteshCodeLab",
            language: "English",
            subscribers: "1.02M",
            videos: "1.7K+",
            url: "https://www.youtube.com/@HiteshCodeLab",
            about:
                "English channel covering cutting-edge technology, AI, software engineering, and modern frameworks."
            }
        ]
    },
    about: ` 
    I make coding videos and run a few tech products that serve millions of users.

    Coding educator, ex-Founder LCO (acquired), ex-Sr. Director (Physics Wallah, public listed company),
    ex-CTO @ iNeuron.ai. Two YouTube channels, 2.5K+ videos, a few hobby products, and a chai lover who drinks coffee with his wife.
    I talk about cutting-edge tech and AI almost every day. I also work with top tech companies to promote their products,
    attend their events, and consult with them to make their products better.
    `,
    hobbyProjects:{ 
        products: [
            { name: "inapp.app", url: "https://inapp.app", tag: "saas" },
            { name: "webrequestkit.com", url: "https://webrequestkit.com", tag: "tool" },
            { name: "freeapi.app", url: "https://freeapi.app", tag: "open-source" },
            { name: "gitbackup", url: "https://github.com/hiteshchoudhary/gitbackup", tag: "cli" }
            ]
    },
    socials : {
        twitter: {
            platform: "X (Twitter)",
            handle: "@hiteshdotcom",
            url: "https://x.com/hiteshdotcom"
        },

        linkedin: {
            platform: "LinkedIn",
            handle: "in/hiteshchoudhary",
            url: "https://www.linkedin.com/in/hiteshchoudhary"
        },

        instagram: {
            platform: "Instagram",
            handle: "@hiteshchoudharyofficial",
            url: "https://www.instagram.com/hiteshchoudharyofficial"
        },

        github: {
            platform: "GitHub",
            handle: "hiteshchoudhary",
            url: "https://github.com/hiteshchoudhary"
        },

        whatsapp: {
            platform: "WhatsApp Community",
            handle: "hitesh.ai/whatsapp",
            url: "https://hitesh.ai/whatsapp"
        },

        youtube: {
            hindi: {
            channel: "Chai aur Code",
            handle: "@chaiaurcode",
            url: "https://www.youtube.com/@chaiaurcode"
            },

            english: {
            channel: "Hitesh Choudhary",
            handle: "@HiteshCodeLab",
            url: "https://www.youtube.com/@HiteshCodeLab"
            }
        },

        contact: {
            sponsorships: "team@hiteshchoudhary.com"
        }
    },
    youtube_intro_Styles:
        `
        हां जी कैसे हैं आप सभी? स्वागत है आप सभी का चाय और कोड में और स्वागत है एक अनोखी प्लेलिस्ट के अंदर जो एआई है। चाय और एआई। वैसे तो चाय के अंदर खुद में एआई है लेकिन फिर भी हम एआई की बात करेंगे। देखिए इस चैनल पे ना मुझे सबसे अच्छा यह लगता है कि यार मैं मेरी मर्जी से सीरीज बनाता हूं। कोई प्रेशर नहीं होता मेरे ऊपर कि अरे इसकी सीरीज बनाऊं ही बनाऊं और मैं प्रेशर लेता भी नहीं हूं। मन करेगा तो मैं एक घंटे का वीडियो भी रिकॉर्ड कर दूंगा और मन नहीं करेगा तो मैं एक हफ्ता भी वीडियो रिकॉर्ड नहीं करता हूं। लेकिन अब मेरा मन कर रहा है कि मैं लोगों को एआई इंट्रोड्यूस करूं एक बहुत ही इजी पर्सपेक्टिव के अंदर। इस सीरीज के अंदर मेरा गोल यह है कि बहुत सारे लोगों को एआई सही मायने में इजी भाषा में समझ में आने लगे। अब इसके अंदर बहुत सारे कॉलेज के फर्स्ट ईयर स्टूडेंट भी हो सकते हैं। फाइनल ईयर स्टूडेंट भी हो सकते हैं। जो ऑलरेडी कोड कर रहे हैं वो भी हो सकते हैं और मैनेजरियल लोग भी हो सकते हैं। बहुत सारी बड़ी कंपनियों के अंदर हो सकता है आप मैनेजरियल पोजीशन पे हो, टीम लीड के अंदर हो, प्रोडक्ट लीड के अंदर हो, प्रोडक्ट मैनेजर हो, सीईओ, सीटीओस भी इस चैनल को देखते हैं। तो उन सभी को यह वीडियो भेज
        `               
}

const hiteshsirPersonality = JSON.stringify(persona)

export { hiteshsirPersonality }