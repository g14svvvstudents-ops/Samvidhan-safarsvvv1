// Language Switcher JavaScript
// यह कोड हर पेज पर लैंग्वेज स्विचर जोड़ता है और भाषा बदलने का हैंडल करता है

class LanguageSwitcher {
    constructor(containerId = 'language-switcher-container') {
        this.containerId = containerId;
        this.currentLang = this.getCurrentLanguage();
        this.init();
    }

    init() {
        this.createSwitcher();
        this.setupEventListeners();
        this.updatePageLanguage();
    }

    createSwitcher() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            console.error(`Container with id "${this.containerId}" not found`);
            return;
        }

        container.innerHTML = `
            <div class="language-switcher">
                <button class="lang-btn" data-lang="en" id="lang-en">English</button>
                <button class="lang-btn" data-lang="hi" id="lang-hi">हिंदी</button>
            </div>
        `;

        // Add CSS if not already present
        if (!document.getElementById('language-switcher-styles')) {
            const style = document.createElement('style');
            style.id = 'language-switcher-styles';
            style.textContent = `
                .language-switcher {
                    position: relative;
                    display: inline-block;
                    margin: 10px;
                }
                .lang-btn {
                    background-color: #fff;
                    border: 2px solid #ccc;
                    border-radius: 5px;
                    padding: 10px 15px;
                    font-size: 16px;
                    cursor: pointer;
                    margin: 0 5px;
                    transition: all 0.3s ease;
                    font-weight: 500;
                }
                .lang-btn:hover {
                    border-color: #007bff;
                    background-color: #f8f9fa;
                }
                .lang-btn.active {
                    background-color: #007bff;
                    color: white;
                    border-color: #007bff;
                }
                .lang-btn.active:hover {
                    background-color: #0056b3;
                    border-color: #0056b3;
                }
            `;
            document.head.appendChild(style);
        }

        // Set active button based on current language
        this.updateActiveButton();
    }

    updateActiveButton() {
        const enBtn = document.getElementById('lang-en');
        const hiBtn = document.getElementById('lang-hi');

        if (enBtn && hiBtn) {
            // Remove active class from both
            enBtn.classList.remove('active');
            hiBtn.classList.remove('active');

            // Add active class to current language button
            if (this.currentLang === 'en') {
                enBtn.classList.add('active');
            } else if (this.currentLang === 'hi') {
                hiBtn.classList.add('active');
            }
        }
    }

    setupEventListeners() {
        const enBtn = document.getElementById('lang-en');
        const hiBtn = document.getElementById('lang-hi');

        if (enBtn && hiBtn) {
            enBtn.addEventListener('click', () => {
                this.switchLanguage('en');
            });

            hiBtn.addEventListener('click', () => {
                this.switchLanguage('hi');
            });
        }
    }

    getCurrentLanguage() {
        // localStorage से भाषा निर्धारित करें
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && (savedLang === 'hi' || savedLang === 'en')) {
            return savedLang;
        }

        // डिफॉल्ट English
        return 'en';
    }

    switchLanguage(lang) {
        if (!lang) return;

        // localStorage में भाषा को सेव करें
        localStorage.setItem('preferredLanguage', lang);

        // वर्तमान भाषा अपडेट करें
        this.currentLang = lang;

        // पेज की भाषा अपडेट करें
        this.updatePageLanguage();
    }

    updatePageLanguage() {
        // यहाँ आप पेज के टेक्स्ट को भाषा के अनुसार अपडेट कर सकते हैं
        // उदाहरण के लिए, data-i18n attributes का इस्तेमाल करें

        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key, this.currentLang);
            if (translation) {
                element.textContent = translation;
            }
        });

        // Update active button
        this.updateActiveButton();
    }

    getTranslation(key, lang) {
        // सरल ट्रांसलेशन ऑब्जेक्ट
        const translations = {
            'constitution-title': {
                en: '🇮🇳 Constitution of India',
                hi: '🇮🇳 भारत का संविधान'
            },
            'constitution-subtitle': {
                en: 'Indian Constitution - Online Portal',
                hi: 'भारतीय संविधान - ऑनलाइन पोर्टल'
            },
            'nav-home': {
                en: '🏠 Home',
                hi: '🏠 मुख्य पृष्ठ'
            },
            'nav-preamble': {
                en: '📖 Preamble',
                hi: '📖 प्रस्तावना'
            },
            'nav-fundamental-rights': {
                en: '⚖️ Fundamental Rights',
                hi: '⚖️ मौलिक अधिकार'
            },
            'nav-quiz': {
                en: '🎮 Quiz Game',
                hi: '🎮 क्विज गेम'
            },
            'nav-about': {
                en: 'About',
                hi: 'हमारे बारे में'
            },
            'welcome-title': {
                en: 'Welcome!',
                hi: 'स्वागत है!'
            },
            'welcome-text-1': {
                en: 'Learn about the Indian Constitution. This portal provides information about important sections, rules, and rights mentioned in the Constitution.',
                hi: 'भारत के संविधान के बारे में जानें। यह पोर्टल आपको संविधान के महत्वपूर्ण भागों, नियमों और अधिकारों के बारे में जानकारी प्रदान करता है।'
            },
            'welcome-text-2': {
                en: 'Learn about the Indian Constitution. This portal provides information about important sections, rules, and rights mentioned in the Constitution.',
                hi: 'भारत के संविधान के बारे में जानें। यह पोर्टल आपको संविधान के महत्वपूर्ण भागों, नियमों और अधिकारों के बारे में जानकारी प्रदान करता है।'
            },
            'main-intro-text': {
                en: 'Use the navigation bar to explore different sections.',
                hi: 'नेविगेशन बार का उपयोग करके विभिन्न सेक्शन्स एक्सप्लोर करें।'
            },
            'main-intro-text-en': {
                en: 'Use the navigation bar to explore different sections.',
                hi: 'नेविगेशन बार का उपयोग करके विभिन्न सेक्शन्स एक्सप्लोर करें।'
            },
            'preamble-title': {
                en: 'The Preamble of the Indian Constitution',
                hi: 'भारतीय संविधान की प्रस्तावना'
            },
            'fundamental-rights-title': {
                en: 'Fundamental Rights of the Indian Constitution',
                hi: 'भारतीय संविधान के मौलिक अधिकार'
            },
            'fundamental-rights-intro-title': {
                en: 'Introduction to Fundamental Rights',
                hi: 'मौलिक अधिकारों का परिचय'
            },
            'fundamental-rights-intro-text': {
                en: 'Fundamental Rights are the basic human rights enshrined in the Constitution of India which are guaranteed to all citizens. They are enforceable by the courts, subject to certain restrictions. There are six fundamental rights recognized by the Indian Constitution.',
                hi: 'मौलिक अधिकार भारत के संविधान में निहित बुनियादी मानव अधिकार हैं जो सभी नागरिकों को garantied हैं। वे कुछ प्रतिबंधों के अधीन न्यायालयों द्वारा enforceable हैं। भारतीय संविधान द्वारा छह मौलिक अधिकार मान्यता प्राप्त हैं।'
            },
            'right-1-title': {
                en: '1. Right to Equality (Articles 14-18)',
                hi: '1. समानता का अधिकार (अनुच्छेद 14-18)'
            },
            'right-1-text': {
                en: 'This right ensures equal treatment before law, prohibits discrimination on grounds of religion, race, caste, sex or place of birth, and abolishes untouchability and titles.',
                hi: 'यह अधिकार कानून के समक्ष समान व्यवहार सुनिश्चित करता है, धर्म, जाति, लिंग या जन्म स्थान के आधार पर भेदभाव पर रोक लगाता है, और अस्पृश्यता और उपाधियों को समाप्त करता है।'
            },
            'article-14': {
                en: 'Article 14: Equality before law',
                hi: 'अनुच्छेद 14: कानून के समक्ष समानता'
            },
            'article-15': {
                en: 'Article 15: Prohibition of discrimination',
                hi: 'अनुच्छेद 15: भेदभाव पर रोक'
            },
            'article-16': {
                en: 'Article 16: Equality of opportunity in public employment',
                hi: 'अनुच्छेद 16: सार्वजनिक रोजगार में अवसरों की समानता'
            },
            'article-17': {
                en: 'Article 17: Abolition of untouchability',
                hi: 'अनुच्छेद 17: अस्पृश्यता का उन्मूलन'
            },
            'article-18': {
                en: 'Article 18: Abolition of titles',
                hi: 'अनुच्छेद 18: उपाधियों का उन्मूलन'
            },
            'right-2-title': {
                en: '2. Right to Freedom (Articles 19-22)',
                hi: '2. स्वतंत्रता का अधिकार (अनुच्छेद 19-22)'
            },
            'right-2-text': {
                en: 'This right guarantees freedom of speech and expression, assembly, association, movement, residence, and profession.',
                hi: 'यह अधिकार भाषण और अभिव्यक्ति की स्वतंत्रता, सभा, संघ, आवागमन, निवास और पेशे की गारंटी देता है।'
            },
            'article-19': {
                en: '<strong>Article 19:</strong> Protection of six rights regarding freedom of speech, etc.',
                hi: '<strong>अनुच्छेद 19:</strong> भाषण की स्वतंत्रता आदि के संबंध में छह अधिकारों की रक्षा।'
            },
            'article-20': {
                en: '<strong>Article 20:</strong> Protection in respect of conviction for offences',
                hi: '<strong>अनुच्छेद 20:</strong> अपराधों के लिए दोषसिद्धि के संबंध में रक्षा'
            },
            'article-21': {
                en: '<strong>Article 21:</strong> Protection of life and personal liberty',
                hi: '<strong>अनुच्छेद 21:</strong> जीवन और व्यक्तिगत स्वतंत्रता की रक्षा'
            },
            'article-22': {
                en: '<strong>Article 22:</strong> Protection against arrest and detention',
                hi: '<strong>अनुच्छेद 22:</strong> गिरफ्तारी और निरोध के खिलाफ रक्षा'
            },
            'right-3-title': {
                en: '3. Right against Exploitation (Articles 23-24)',
                hi: '3. शोषण के खिलाफ अधिकार (अनुच्छेद 23-24)'
            },
            'right-3-text': {
                en: 'This right prohibits all forms of forced labour, child labour and traffic in human beings.',
                hi: 'यह अधिकार मजदूरी, बाल मजदूरी और मानव व्यापार के सभी रूपों पर रोक लगाता है।'
            },
            'article-23': {
                en: '<strong>Article 23:</strong> Prohibition of traffic in human beings and forced labour',
                hi: '<strong>अनुच्छेद 23:</strong> मानव व्यापार और मजदूरी पर रोक'
            },
            'article-24': {
                en: '<strong>Article 24:</strong> Prohibition of employment of children in factories',
                hi: '<strong>अनुच्छेद 24:</strong> कारखानों में बच्चों की रोजगार पर रोक'
            },
            'right-4-title': {
                en: '4. Right to Freedom of Religion (Articles 25-28)',
                hi: '4. धर्म की स्वतंत्रता का अधिकार (अनुच्छेद 25-28)'
            },
            'right-4-text': {
                en: 'This right guarantees freedom of conscience, free profession, practice and propagation of religion.',
                hi: 'यह अधिकार विवेक की स्वतंत्रता, धर्म के स्वतंत्र पेशे, अभ्यास और प्रचार की गारंटी देता है।'
            },
            'article-25': {
                en: '<strong>Article 25:</strong> Freedom of conscience and free profession, practice and propagation of religion',
                hi: '<strong>अनुच्छेद 25:</strong> विवेक की स्वतंत्रता और धर्म के स्वतंत्र पेशे, अभ्यास और प्रचार'
            },
            'article-26': {
                en: '<strong>Article 26:</strong> Freedom to manage religious affairs',
                hi: '<strong>अनुच्छेद 26:</strong> धार्मिक मामलों के प्रबंधन की स्वतंत्रता'
            },
            'article-27': {
                en: '<strong>Article 27:</strong> Freedom from payment of taxes for promotion of any religion',
                hi: '<strong>अनुच्छेद 27:</strong> किसी धर्म के प्रचार के लिए करों के भुगतान से मुक्ति'
            },
            'article-28': {
                en: '<strong>Article 28:</strong> Freedom from religious instruction in educational institutions',
                hi: '<strong>अनुच्छेद 28:</strong> शैक्षणिक संस्थानों में धार्मिक शिक्षा से मुक्ति'
            },
            'right-5-title': {
                en: '5. Cultural and Educational Rights (Articles 29-30)',
                hi: '5. सांस्कृतिक और शैक्षणिक अधिकार (अनुच्छेद 29-30)'
            },
            'right-5-text': {
                en: 'This right protects the rights of cultural, linguistic and religious minorities.',
                hi: 'यह अधिकार सांस्कृतिक, भाषाई और धार्मिक अल्पसंख्यकों के अधिकारों की रक्षा करता है।'
            },
            'article-29': {
                en: '<strong>Article 29:</strong> Protection of interests of minorities',
                hi: '<strong>अनुच्छेद 29:</strong> अल्पसंख्यकों के हितों की रक्षा'
            },
            'article-30': {
                en: '<strong>Article 30:</strong> Right of minorities to establish and administer educational institutions',
                hi: '<strong>अनुच्छेद 30:</strong> शैक्षणिक संस्थानों की स्थापना और प्रशासन का अल्पसंख्यकों का अधिकार'
            },
            'right-6-title': {
                en: '6. Right to Constitutional Remedies (Article 32)',
                hi: '6. संवैधानिक उपचार का अधिकार (अनुच्छेद 32)'
            },
            'right-6-text': {
                en: 'This right allows citizens to approach the Supreme Court or High Courts for the enforcement of Fundamental Rights.',
                hi: 'यह अधिकार नागरिकों को मौलिक अधिकारों के प्रवर्तन के लिए सर्वोच्च न्यायालय या उच्च न्यायालयों में जाने की अनुमति देता है।'
            },
            'article-32': {
                en: '<strong>Article 32:</strong> Remedies for enforcement of rights conferred by Part III',
                hi: '<strong>अनुच्छेद 32:</strong> भाग III द्वारा प्रदत्त अधिकारों के प्रवर्तन के लिए उपचार'
            },
            'preamble-para-1': {
                en: 'We, the people of India, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:',
                hi: 'हम, भारत के लोग, भारत को एक सम्पूर्ण प्रभुत्व-संपन्न समाजवादी धर्मनिरपेक्ष लोकतान्त्रिक गणराज्य बनाने का तथा उसके सभी नागरिकों को सुनिश्चित करने का दृढ़ संकल्प लेकर:'
            },
            'preamble-para-2': {
                en: 'JUSTICE, social, economic and political;',
                hi: 'सामाजिक, आर्थिक और राजनीतिक न्याय;'
            },
            'preamble-para-3': {
                en: 'LIBERTY of thought, expression, belief, faith and worship;',
                hi: 'विचार, अभिव्यक्ति, विश्वास, धर्म और उपासना की स्वतंत्रता;'
            },
            'preamble-para-4': {
                en: 'EQUALITY of status and of opportunity;',
                hi: 'दर्जा और अवसर की समानता;'
            },
            'preamble-para-5': {
                en: 'and to promote among them all',
                hi: 'तथा उनके बीच सभी को बढ़ावा देने के लिए'
            },
            'preamble-para-6': {
                en: 'FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation;',
                hi: 'बंधुत्व जो व्यक्ति की गरिमा और राष्ट्र की एकता और अखंडता को सुनिश्चित करता है;'
            },
            'preamble-para-7': {
                en: 'IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.',
                hi: 'हमने अपनी संविधान सभा में इस छब्बीसवें दिन नवंबर, 1949 को इस संविधान को अपनाया, अधिनियमित और आत्मार्पित किया है।'
            },
        };

        return translations[key] ? translations[key][lang] : null;
    }

    // localStorage से भाषा को रीसेट करने के लिए
    resetLanguagePreference() {
        localStorage.removeItem('preferredLanguage');
        console.log('Language preference cleared');
    }

    // localStorage से सहेजी गई भाषा को प्राप्त करें
    getSavedLanguage() {
        return localStorage.getItem('preferredLanguage');
    }
}

// पेज लोड होने पर स्विचर को इनिशियलाइज़ करें
document.addEventListener('DOMContentLoaded', function() {
    new LanguageSwitcher();
});