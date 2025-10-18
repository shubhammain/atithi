
const translations = {
  en: {
    header: {
      title: "Vivaha",
    },
    nav: {
      home: "Home",
      schedule: "Schedule",
      gallery: "Gallery",
      accommodations: "Stays",
      transport: "Transport",
      settings: "Settings",
      logout: "Log Out"
    },
    home: {
      title: "Shreya & Shubham",
      description: "Welcome to our wedding celebration!",
      guest: {
        title: "I am a Guest",
        description: "Access your personalized timeline, event info, and share memories.",
        button: "Enter Wedding Code"
      },
      planner: {
        title: "I am a Planner",
        description: "Manage events, guest lists, and communications all in one place.",
        button: "Planner Login"
      },
      welcome: "Welcome to the wedding celebration of Shreya & Shubham!",
      guestWelcome: "We're so glad you're here, {name}. Get ready for an unforgettable celebration!",
      ourStory: {
          title: "Our Story",
          description: "From college sweethearts to soulmates, our journey has been a beautiful adventure. We can't wait to start our next chapter with all of you by our side.",
      },
      venue: {
          title: "The Venue",
          description: "All our wedding celebrations will be held at The Greenland Adventure Village and Resort, Ramtek. We have arranged everything in one place for your convenience.",
          getDirections: "Get Directions",
          alt: "Wedding Venue Photo"
      },
      explore: {
          title: "Explore",
      }
    },
    countdown: {
      title: "The Celebration Begins In",
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds",
      celebrationStarted: "The celebration has begun!",
    },
    nextEvent: {
        whatsNext: "What's Next?",
        nextEventIs: "Your next event is...",
        partyOver: "The party's over!",
        thankYou: "Thank you for celebrating with us. We'll cherish these memories forever!",
    },
    schedule: {
      title: "Wedding Itinerary",
      description: "Here's a look at all the fun we have planned. We can't wait to celebrate with you!",
      dressCode: "Dress Code",
      menuPreview: "Menu Preview",
      setReminder: "Set a Reminder",
      toast: {
        reminderSet: {
          title: "Reminder Set!",
          description: "We'll remind you 30 minutes before the {eventName}.",
        }
      },
      events: {
        welcome: {
            name: "Bride Family Arrival and Welcome",
            description: "The bride's family arrives and the celebrations begin with a warm welcome.",
            dressCode: "Casual & Comfortable"
        },
        breakfast1: {
            name: "Breakfast",
            description: "Start the day with a delicious breakfast spread.",
            dressCode: ""
        },
        'foam-party': {
            name: "Foam Party & Fun Games",
            description: "Get ready for some fun in the sun with a foam party and exciting games!",
            dressCode: "Swimwear / Poolside Casual"
        },
        lunch1: {
            name: "Lunch",
            description: "Refuel with a hearty lunch.",
            dressCode: ""
        },
        'hi-tea': {
            name: "Hi-Tea",
            description: "A quick break with tea, coffee, and snacks.",
            dressCode: ""
        },
        sangeet: {
            name: "Sangeet and Engagement",
            description: "An evening of music, dance, and celebration as we get engaged.",
            dressCode: "Bright & Festive - Lehengas, Shararas, Kurtas."
        },
        haldi: {
            name: "Haldi",
            description: "A traditional ceremony where turmeric paste is applied to the bride and groom.",
            dressCode: "Yellow Attire"
        },
        breakfast2: {
            name: "Breakfast",
            description: "Good morning! Join us for breakfast before the main event.",
            dressCode: ""
        },
        baraat: {
            name: "Baraat",
            description: "The groom's procession with music and dancing.",
            dressCode: "Traditional Indian Attire"
        },
        varmala: {
            name: "Varmala",
            description: "The exchanging of garlands between the bride and groom.",
            dressCode: "Traditional Indian Attire"
        },
        lunch2: {
            name: "Lunch",
            description: "A grand feast to celebrate our union.",
            dressCode: ""
        },
        saptapadi: {
            name: "Saptapadi",
            description: "The seven sacred vows of marriage.",
            dressCode: "Traditional Indian Attire"
        },
        dinner: {
            name: "Dinner",
            description: "Join us for a delicious dinner.",
            dressCode: ""
        },
        afterparty: {
            name: "Afterparty",
            description: "Let's dance the night away!",
            dressCode: "Party Wear"
        },
        breakfast3: {
            name: "Breakfast",
            description: "Enjoy a final breakfast with us before you depart.",
            dressCode: ""
        },
        checkout: {
            name: "Checkout and Depart",
            description: "Thank you for being a part of our special celebration. Time to say our goodbyes!",
            dressCode: "Travel Wear"
        }
      }
    },
    gallery: {
        title: "Photo Gallery",
        description: "Share your favorite moments from our celebration!",
        upload: {
            title: "Upload a Photo",
            description: "Share a memory. Our AI will automatically tag people and categorize the event.",
            button: {
                choose: "Choose a photo",
                uploading: "Uploading...",
            }
        },
        findMe: {
            button: "Help AI Find You",
            dialog: {
                title: "Introduce Yourself",
                description: "Upload a clear photo of yourself and enter your name. This will help our AI recognize you in other pictures.",
                nameLabel: "Name",
                namePlaceholder: "Your full name",
                photoLabel: "Photo",
                previewAlt: "Guest preview",
            }
        },
        searchPlaceholder: "Search for a guest...",
        filterPlaceholder: "Filter by event",
        allEvents: "All Events",
        sharedPhotoAlt: "Shared photo",
        noPhotosMatch: "No photos match your search.",
        noPhotosUploaded: "No photos have been uploaded yet. Be the first!",
        tagging: {
            tagged: "Tagged",
            event: "Event",
            none: "None"
        },
        toast: {
            uploadSuccess: {
                title: "Photo uploaded!",
            },
            uploadFailed: {
                title: "Upload failed.",
                description: "Could not process the photo. Please try another one.",
            },
            registerIncomplete: "Please provide your name and a photo.",
            registerSuccess: {
                title: "Welcome, {name}!",
                description: "Thank you for registering. Our AI will now be able to find you in photos."
            },
            registerFailed: {
                title: "Registration Failed",
                description: "Could not process your photo. Please try again."
            }
        }
    },
    accommodations: {
        title: "Guest Accommodations",
        description: "Your comfort is our priority. Here are the details for your stay.",
        searchPlaceholder: "Enter your name to find your room...",
        roomLabel: "Room",
        checkInLabel: "Check-in",
        checkOutLabel: "Check-out",
        noResult: "No matching room assignment found. Please check the name or contact the wedding planner.",
        initialMessage: "Please enter your name as provided in the invitation to see your accommodation details.",
    },
    transportation: {
        title: "Transportation",
        description: "We've arranged comfortable travel for you. Here are the details.",
        fromTo: "From {from} to {to}",
        seatsAvailable: "Seats Available",
        scheduleTitle: "Schedule",
        durationLabel: "Estimated Duration",
        contactLabel: "For assistance, contact",
        blockSeatButton: "Block Your Seat",
        noSeatsButton: "No Seats Available",
        unknownGuest: "Unknown Guest",
        dialog: {
            title: "Are you an outstation guest?",
            description: "Please note that transportation arrangements are primarily for outstation guests who do not have their own vehicle. We have limited seats available. Submitting this will send a request to the coordinator.",
            confirm: "I Understand",
        },
        toast: {
            success: {
                title: "Request Sent!",
                description: "Your seat request has been sent to the coordinator for confirmation.",
            },
            failed: {
                title: "Request Failed",
            },
            error: {
                title: "Error",
                description: "Could not send seat request. Please try again later.",
            }
        }
    },
    showMyLook: {
        title: "Show My Look",
        description: "Want a second opinion? Upload a photo of your outfit and get instant feedback from our AI fashionista.",
        button: "Get Feedback",
        previewAlt: "Outfit preview",
        loading: "Analyzing your look...",
        commentsTitle: "AI Comments:",
        toast: {
            noPhoto: "Please select a photo first.",
            error: {
                title: "Could not get comments.",
                description: "Our fashion AI is busy. Please try again later.",
            }
        }
    },
    ai: {
        title: "AI Wedding Assistant",
        ariaLabel: "Open AI Wedding Assistant",
        welcomeMessage: "Hello! I'm your personal wedding assistant. How can I help you today? Ask me about the schedule, dress code, or anything else!",
        avatarAlt: "AI Assistant",
        userAvatar: "You",
        inputPlaceholder: "Ask about the wedding...",
        send: "Send",
        toast: {
            error: {
                title: "Oh no! Something went wrong.",
                description: "Our AI assistant is taking a little break. Please try again later.",
            }
        }
    },
    auth: {
      title: "Welcome, {name}!",
      description: "To personalize your experience, please confirm a few details.",
      codePlaceholderWithExample: "Enter Wedding Code (e.g., SHUB-AHSK)",
      codePlaceholder: "Enter Wedding Code",
      nameLabel: "Your Name",
      photoLabel: "Profile Picture",
      photoPreviewAlt: "Profile preview",
      accompanyingLabel: "Accompanying Guests",
      accompanyingDescription: "You can bring up to {max} additional guests.",
      foodLabel: "Dietary Preference",
      veg: "Vegetarian",
      nonVeg: "Non-Vegetarian",
      saveButton: "Confirm and Continue",
      toast: {
        incomplete: {
          title: "Incomplete Profile",
          description: "Please enter your name and upload a profile picture.",
          descriptionPhoto: "Please upload a profile picture to continue.",
        },
        success: {
          title: "Details Confirmed, {name}!",
          description: "Your profile has been saved. Enjoy the wedding experience!",
        },
        failed: {
          title: "Save Failed",
          description: "Could not save your profile. Please try again.",
        },
      }
    },
    settings: {
        title: "Settings",
        description: "Manage your preferences and profile information.",
    },
    common: {
        cancel: "Cancel",
        register: "Register",
        close: "Close"
    }
  },
  hi: {
    header: {
      title: "विवाह",
    },
    nav: {
      home: "होम",
      schedule: "शेड्यूल",
      gallery: "गैलरी",
      accommodations: "आवास",
      transport: "परिवहन",
      settings: "सेटिंग्स",
      logout: "लॉग आउट"
    },
    home: {
      title: "श्रेया और शुभम",
      description: "हमारे विवाह उत्सव में आपका स्वागत है!",
      guest: {
        title: "मैं एक मेहमान हूँ",
        description: "अपनी व्यक्तिगत समयरेखा, घटना की जानकारी तक पहुँचें, और यादें साझा करें।",
        button: "वेडिंग कोड दर्ज करें"
      },
      planner: {
        title: "मैं एक योजनाकार हूँ",
        description: "घटनाओं, अतिथि सूचियों और संचार को एक ही स्थान पर प्रबंधित करें।",
        button: "योजनाकार लॉगिन"
      },
      welcome: "श्रेया और शुभम के विवाह उत्सव में आपका स्वागत है!",
      guestWelcome: "हमें बहुत खुशी है कि आप यहाँ हैं, {name}। एक अविस्मरणीय उत्सव के लिए तैयार हो जाइए!",
      ourStory: {
          title: "हमारी कहानी",
          description: "कॉलेज के दिनों से लेकर जीवन साथी बनने तक, हमारा सफर एक खूबसूरत रोमांच रहा है। हम आप सभी के साथ अपने जीवन का अगला अध्याय शुरू करने के लिए इंतजार नहीं कर सकते।",
      },
      venue: {
          title: "स्थान",
          description: "हमारी शादी के सभी उत्सव द ग्रीनलैंड एडवेंचर विलेज एंड रिज़ॉर्ट, रामटेक में आयोजित किए जाएंगे। हमने आपकी सुविधा के लिए सब कुछ एक ही स्थान पर व्यवस्थित किया है।",
          getDirections: "दिशा-निर्देश प्राप्त करें",
          alt: "विवाह स्थल फोटो"
      },
      explore: {
          title: "अन्वेषण करें",
      }
    },
    countdown: {
      title: "उत्सव शुरू होने में",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      celebrationStarted: "उत्सव शुरू हो गया है!",
    },
     nextEvent: {
        whatsNext: "आगे क्या है?",
        nextEventIs: "आपका अगला कार्यक्रम है...",
        partyOver: "पार्टी खत्म हो गई!",
        thankYou: "हमारे साथ जश्न मनाने के लिए धन्यवाद। हम इन यादों को हमेशा संजो कर रखेंगे!",
    },
    schedule: {
        title: "शादी का कार्यक्रम",
        description: "यहाँ हमने जो योजना बनाई है उसकी एक झलक है। हम आपके साथ जश्न मनाने का इंतजार नहीं कर सकते!",
        dressCode: "ड्रेस कोड",
        menuPreview: "मेनू प्रीव्यू",
        setReminder: "रिमाइंडर सेट करें",
        toast: {
            reminderSet: {
            title: "रिमाइंडर सेट हो गया!",
            description: "हम आपको {eventName} से 30 मिनट पहले याद दिलाएंगे।",
            }
        },
        events: {
            welcome: {
                name: "दुल्हन परिवार का आगमन और स्वागत",
                description: "दुल्हन का परिवार आता है और उत्सव गर्मजोशी से स्वागत के साथ शुरू होता है।",
                dressCode: "आकस्मिक और आरामदायक"
            },
            breakfast1: {
                name: "नाश्ता",
                description: "एक स्वादिष्ट नाश्ते के प्रसार के साथ दिन की शुरुआत करें।",
                dressCode: ""
            },
            'foam-party': {
                name: "फोम पार्टी और मजेदार खेल",
                description: "फोम पार्टी और रोमांचक खेलों के साथ धूप में कुछ मनोरंजन के लिए तैयार हो जाइए!",
                dressCode: "स्विमवियर / पूलसाइड कैजुअल"
            },
            lunch1: {
                name: "दोपहर का भोजन",
                description: "एक हार्दिक दोपहर के भोजन के साथ फिर से ऊर्जावान बनें।",
                dressCode: ""
            },
            'hi-tea': {
                name: "हाई-टी",
                description: "चाय, कॉफी और स्नैक्स के साथ एक त्वरित ब्रेक।",
                dressCode: ""
            },
            sangeet: {
                name: "संगीत और सगाई",
                description: "संगीत, नृत्य और उत्सव की एक शाम जब हम सगाई करते हैं।",
                dressCode: "उज्ज्वल और उत्सवपूर्ण - लहंगे, शरारा, कुर्ते।"
            },
            haldi: {
                name: "हल्दी",
                description: "एक पारंपरिक समारोह जहां दूल्हा और दुल्हन को हल्दी का लेप लगाया जाता है।",
                dressCode: "पीले परिधान"
            },
            breakfast2: {
                name: "नाश्ता",
                description: "सुप्रभात! मुख्य कार्यक्रम से पहले नाश्ते के लिए हमारे साथ शामिल हों।",
                dressCode: ""
            },
            baraat: {
                name: "बारात",
                description: "संगीत और नृत्य के साथ दूल्हे का जुलूस।",
                dressCode: "पारंपरिक भारतीय परिधान"
            },
            varmala: {
                name: "वरमाला",
                description: "दूल्हा और दुल्हन के बीच माला का आदान-प्रदान।",
                dressCode: "पारंपरिक भारतीय परिधान"
            },
            lunch2: {
                name: "दोपहर का भोजन",
                description: "हमारे मिलन का जश्न मनाने के लिए एक भव्य दावत।",
                dressCode: ""
            },
            saptapadi: {
                name: "सप्तपदी",
                description: "विवाह के सात पवित्र वचन।",
                dressCode: "पारंपरिक भारतीय परिधान"
            },
            dinner: {
                name: "रात का खाना",
                description: "एक स्वादिष्ट डिनर के लिए हमारे साथ शामिल हों।",
                dressCode: ""
            },
            afterparty: {
                name: "आफ्टरपार्टी",
                description: "चलो रात भर नाचें!",
                dressCode: "पार्टी वियर"
            },
            breakfast3: {
                name: "नाश्ता",
                description: "जाने से पहले हमारे साथ अंतिम नाश्ते का आनंद लें।",
                dressCode: ""
            },
            checkout: {
                name: "चेकआउट और प्रस्थान",
                description: "हमारे विशेष उत्सव का हिस्सा बनने के लिए धन्यवाद। अलविदा कहने का समय!",
                dressCode: "यात्रा के कपड़े"
            }
        }
    },
    gallery: {
        title: "फोटो गैलरी",
        description: "हमारे उत्सव से अपने पसंदीदा पल साझा करें!",
        upload: {
            title: "एक फोटो अपलोड करें",
            description: "एक स्मृति साझा करें। हमारा AI स्वचालित रूप से लोगों को टैग करेगा और घटना को वर्गीकृत करेगा।",
            button: {
                choose: "एक फोटो चुनें",
                uploading: "अपलोड हो रहा है...",
            }
        },
        findMe: {
            button: "AI को मुझे ढूंढने में मदद करें",
            dialog: {
                title: "अपना परिचय दें",
                description: "अपनी एक स्पष्ट तस्वीर अपलोड करें और अपना नाम दर्ज करें। इससे हमारे AI को अन्य तस्वीरों में आपको पहचानने में मदद मिलेगी।",
                nameLabel: "नाम",
                namePlaceholder: "आपका पूरा नाम",
                photoLabel: "फोटो",
                previewAlt: "अतिथि पूर्वावलोकन",
            }
        },
        searchPlaceholder: "एक अतिथि की तलाश करें...",
        filterPlaceholder: "घटना के अनुसार फ़िल्टर करें",
        allEvents: "सभी घटनाएँ",
        sharedPhotoAlt: "साझा की गई तस्वीर",
        noPhotosMatch: "आपकी खोज से कोई फ़ोटो मेल नहीं खाती।",
        noPhotosUploaded: "अभी तक कोई फ़ोटो अपलोड नहीं की गई है। पहले बनें!",
        tagging: {
            tagged: "टैग किए गए",
            event: "कार्यक्रम",
            none: "कोई नहीं"
        },
        toast: {
            uploadSuccess: {
                title: "फोटो अपलोड हो गई!",
            },
            uploadFailed: {
                title: "अपलोड विफल।",
                description: "फोटो को संसाधित नहीं किया जा सका। कृपया दूसरा प्रयास करें।",
            },
            registerIncomplete: "कृपया अपना नाम और एक फोटो प्रदान करें।",
            registerSuccess: {
                title: "स्वागत है, {name}!",
                description: "पंजीकरण के लिए धन्यवाद। हमारा AI अब आपको तस्वीरों में ढूंढ सकेगा।"
            },
            registerFailed: {
                title: "पंजीकरण विफल",
                description: "आपकी तस्वीर संसाधित नहीं हो सकी। कृपया पुनः प्रयास करें।"
            }
        }
    },
    accommodations: {
        title: "अतिथि आवास",
        description: "आपकी सुविधा हमारी प्राथमिकता है। आपके ठहरने का विवरण यहाँ दिया गया है।",
        searchPlaceholder: "अपना कमरा खोजने के لیے اپنا نام درج کریں۔",
        roomLabel: "कमरा",
        checkInLabel: "चेक-इन",
        checkOutLabel: "चेक-आउट",
        noResult: "कोई मेल खाने वाला कमरा आवंटन नहीं मिला। कृपया नाम जांचें या वेडिंग प्लानर से संपर्क करें।",
        initialMessage: "कृपया अपने आवास विवरण देखने के लिए निमंत्रण में दिया गया अपना नाम दर्ज करें।",
    },
    transportation: {
        title: "परिवहन",
        description: "हमने आपके लिए आरामदायक यात्रा की व्यवस्था की है। यहाँ विवरण दिए गए हैं।",
        fromTo: "{from} से {to} तक",
        seatsAvailable: "सीटें उपलब्ध",
        scheduleTitle: "अनुसूची",
        durationLabel: "अनुमानित अवधि",
        contactLabel: "सहायता के लिए संपर्क करें",
        blockSeatButton: "अपनी सीट ब्लॉक करें",
        noSeatsButton: "कोई सीट उपलब्ध नहीं है",
        unknownGuest: "अज्ञात अतिथि",
        dialog: {
            title: "क्या आप बाहरी अतिथि हैं?",
            description: "कृपया ध्यान दें कि परिवहन की व्यवस्था मुख्य रूप से बाहरी मेहमानों के लिए है जिनके पास अपना वाहन नहीं है। हमारे पास सीमित सीटें उपलब्ध हैं। इसे जमा करने पर समन्वयक को एक अनुरोध भेजा जाएगा।",
            confirm: "मैं समझ गया/गई",
        },
        toast: {
            success: {
                title: "अनुरोध भेजा गया!",
                description: "आपकी सीट का अनुरोध पुष्टि के लिए समन्वयक को भेज दिया गया है।",
            },
            failed: {
                title: "अनुरोध विफल",
            },
            error: {
                title: "त्रुटि",
                description: "सीट अनुरोध नहीं भेजा जा सका। कृपया बाद में पुनः प्रयास करें।",
            }
        }
    },
    showMyLook: {
        title: "मेरा लुक दिखाओ",
        description: "एक दूसरी राय चाहते हैं? अपने पहनावे की एक तस्वीर अपलोड करें और हमारे AI फैशनिस्टा से तुरंत प्रतिक्रिया प्राप्त करें।",
        button: "प्रतिक्रिया प्राप्त करें",
        previewAlt: "पहनावा पूर्वावलोकन",
        loading: "आपके लुक का विश्लेषण किया जा रहा है...",
        commentsTitle: "AI टिप्पणियाँ:",
        toast: {
            noPhoto: "कृपया पहले एक फोटो चुनें।",
            error: {
                title: "टिप्पणियाँ प्राप्त नहीं हो सकीं।",
                description: "हमारा फैशन AI व्यस्त है। कृपया बाद में पुनः प्रयास करें।",
            }
        }
    },
    ai: {
        title: "AI वेडिंग असिस्टेंट",
        ariaLabel: "AI वेडिंग असिस्टेंट खोलें",
        welcomeMessage: "नमस्ते! मैं आपका व्यक्तिगत वेडिंग असिस्टेंट हूँ। मैं आज आपकी कैसे मदद कर सकता हूँ? मुझसे शेड्यूल, ड्रेस कोड, या कुछ और के बारे में पूछें!",
        avatarAlt: "AI असिस्टेंट",
        userAvatar: "आप",
        inputPlaceholder: "शादी के बारे में पूछें...",
        send: "भेजें",
        toast: {
            error: {
                title: "ओह नहीं! कुछ गलत हो गया।",
                description: "हमारा AI सहायक थोड़ा ब्रेक ले रहा है। कृपया बाद में पुनः प्रयास करें।",
            }
        }
    },
    auth: {
      title: "आपका स्वागत है, {name}!",
      description: "आपके अनुभव को व्यक्तिगत बनाने के लिए, कृपया कुछ विवरणों की पुष्टि करें।",
      codePlaceholderWithExample: "वेडिंग कोड दर्ज करें (जैसे, SHUB-AHSK)",
      codePlaceholder: "वेडिंग कोड दर्ज करें",
      nameLabel: "आपका नाम",
      photoLabel: "प्रोफ़ाइल चित्र",
      photoPreviewAlt: "प्रोफ़ाइल पूर्वावलोकन",
      accompanyingLabel: "साथ आने वाले मेहमान",
      accompanyingDescription: "आप अपने साथ अधिकतम {max} अतिरिक्त मेहमान ला सकते हैं।",
      foodLabel: "आहार वरीयता",
      veg: "शाकाहारी",
      nonVeg: "मांसाहारी",
      saveButton: "पुष्टि करें और जारी रखें",
      toast: {
        incomplete: {
          title: "अधूरा प्रोफ़ाइल",
          description: "कृपया अपना नाम दर्ज करें और एक प्रोफ़ाइल चित्र अपलोड करें।",
          descriptionPhoto: "जारी रखने के लिए कृपया एक प्रोफ़ाइल चित्र अपलोड करें।",
        },
        success: {
          title: "विवरण की पुष्टि हुई, {name}!",
          description: "आपकी प्रोफ़ाइल सहेज ली गई है। शादी के अनुभव का आनंद लें!",
        },
        failed: {
          title: "सहेजने में विफल",
          description: "आपकी प्रोफ़ाइल सहेजी नहीं जा सकी। कृपया पुनः प्रयास करें।",
        },
      }
    },
    settings: {
        title: "सेटिंग्स",
        description: "अपनी प्राथमिकताएं और प्रोफ़ाइल जानकारी प्रबंधित करें।",
    },
    common: {
        cancel: "रद्द करें",
        register: "पंजीकरण करें",
        close: "बंद करें"
    }
  },
  mr: {
    header: {
      title: "विवाह",
    },
    nav: {
      home: "होम",
      schedule: "वेळापत्रक",
      gallery: "गॅलरी",
      accommodations: "निवास",
      transport: "वाहतूक",
      settings: "सेटिंग्ज",
      logout: "लॉग आउट"
    },
    home: {
      title: "श्रेया आणि शुभम",
      description: "आमच्या विवाहसोहळ्यामध्ये आपले स्वागत आहे!",
      guest: {
        title: "मी एक पाहुणा आहे",
        description: "आपल्या वैयक्तिकृत टाइमलाइन, कार्यक्रमाची माहिती आणि आठवणी शेअर करा.",
        button: "वेडिंग कोड प्रविष्ट करा"
      },
      planner: {
        title: "मी एक नियोजक आहे",
        description: "कार्यक्रम, अतिथी सूची आणि संवाद एकाच ठिकाणी व्यवस्थापित करा.",
        button: "नियोजक लॉगिन"
      },
      welcome: "श्रेया आणि शुभम यांच्या विवाहसोहळ्यात आपले स्वागत आहे!",
      guestWelcome: "तुम्ही येथे आल्याचा आम्हाला खूप आनंद झाला, {name}. एका अविस्मरणीय उत्सवासाठी तयार रहा!",
      ourStory: {
          title: "आमची कहाणी",
          description: "कॉलेजमधील मित्रांपासून ते जीवन साथीदारांपर्यंत, आमचा प्रवास एक सुंदर साहस आहे. तुमच्या सर्वांसोबत आमच्या आयुष्याचा पुढचा अध्याय सुरू करण्यासाठी आम्ही उत्सुक आहोत.",
      },
      venue: {
          title: "स्थळ",
          description: "आमचे सर्व विवाहसोहळे द ग्रीनलँड अ‍ॅडव्हेंचर व्हिलेज अँड रिसॉर्ट, रामटेक येथे आयोजित केले जातील. आम्ही तुमच्या सोयीसाठी सर्व काही एकाच ठिकाणी आयोजित केले आहे.",
          getDirections: "दिशानिर्देश मिळवा",
          alt: "विवाह स्थळ फोटो"
      },
      explore: {
          title: "अन्वेषण करा",
      }
    },
    countdown: {
      title: "उत्सव सुरू होण्यास",
      days: "दिवस",
      hours: "तास",
      minutes: "मिनिटे",
      seconds: "सेकंद",
      celebrationStarted: "उत्सव सुरू झाला आहे!",
    },
     nextEvent: {
        whatsNext: "पुढे काय?",
        nextEventIs: "तुमचा पुढचा कार्यक्रम आहे...",
        partyOver: "पार्टी संपली!",
        thankYou: "आमच्यासोबत साजरा केल्याबद्दल धन्यवाद. आम्ही या आठवणी कायम जपू!",
    },
    schedule: {
        title: "लग्नाची रूपरेषा",
        description: "आम्ही नियोजित केलेल्या सर्व मनोरंजक गोष्टींवर एक नजर टाका. आम्ही तुमच्यासोबत उत्सव साजरा करण्यास उत्सुक आहोत!",
        dressCode: "ड्रेस कोड",
        menuPreview: "मेनू पूर्वावलोकन",
        setReminder: "स्मरणपत्र सेट करा",
        toast: {
            reminderSet: {
            title: "स्मरणपत्र सेट केले!",
            description: "{eventName} च्या ३० मिनिटे आधी आम्ही तुम्हाला आठवण करून देऊ.",
            }
        },
        events: {
            welcome: {
                name: "वधू परिवाराचे आगमन आणि स्वागत",
                description: "वधूचे कुटुंब आगमन करते आणि उत्सव उत्साहात सुरू होतो.",
                dressCode: "साधा आणि आरामदायक"
            },
            breakfast1: {
                name: "नाश्ता",
                description: "दिवसाची सुरुवात स्वादिष्ट नाश्त्याने करा.",
                dressCode: ""
            },
            'foam-party': {
                name: "फोम पार्टी आणि मजेशीर खेळ",
                description: "फोम पार्टी आणि रोमांचक खेळांसह उन्हात मजा करण्यासाठी सज्ज व्हा!",
                dressCode: "स्विमवेअर / पूलसाइड कॅज्युअल"
            },
            lunch1: {
                name: "दुपारचे जेवण",
                description: "हार्दिक दुपारच्या जेवणाने पुन्हा ऊर्जा मिळवा.",
                dressCode: ""
            },
            'hi-tea': {
                name: "हाय-टी",
                description: "चहा, कॉफी आणि स्नॅक्ससह एक छोटा ब्रेक.",
                dressCode: ""
            },
            sangeet: {
                name: "संगीत आणि साखरपुडा",
                description: "संगीत, नृत्य आणि उत्सवाची एक संध्याकाळ, जिथे आमचा साखरपुडा होईल.",
                dressCode: "चमकदार आणि उत्सवपूर्ण - लेहेंगा, शरारा, कुर्ता."
            },
            haldi: {
                name: "हळद",
                description: "एक पारंपरिक समारंभ जिथे वधू आणि वराला हळदीचा लेप लावला जातो.",
                dressCode: "पिवळे कपडे"
            },
            breakfast2: {
                name: "नाश्ता",
                description: "शुभ सकाळ! मुख्य कार्यक्रमापूर्वी आमच्यासोबत नाश्ता करा.",
                dressCode: ""
            },
            baraat: {
                name: "वरात",
                description: " संगीत आणि नृत्यासह वराची मिरवणूक.",
                dressCode: "पारंपारिक भारतीय पोशाख"
            },
            varmala: {
                name: "वरमाला",
                description: "वधू आणि वर यांच्यात हार घालण्याचा कार्यक्रम.",
                dressCode: "पारंपारिक भारतीय पोशाख"
            },
            lunch2: {
                name: "दुपारचे जेवण",
                description: "आमच्या मिलनाचे औचित्य साधून एक भव्य जेवणावळ.",
                dressCode: ""
            },
            saptapadi: {
                name: "सप्तपदी",
                description: "विवाहाची सात पवित्र वचने.",
                dressCode: "पारंपारिक भारतीय पोशाख"
            },
            dinner: {
                name: "रात्रीचे जेवण",
                description: "स्वादिष्ट जेवणासाठी आमच्यासोबत सामील व्हा.",
                dressCode: ""
            },
            afterparty: {
                name: "आफ्टरपार्टी",
                description: "चला रात्रभर नाचूया!",
                dressCode: "पार्टी वेअर"
            },
            breakfast3: {
                name: "नाश्ता",
                description: "प्रस्थानापूर्वी आमच्यासोबत शेवटच्या नाश्त्याचा आनंद घ्या.",
                dressCode: ""
            },
            checkout: {
                name: "चेकआउट आणि प्रस्थान",
                description: "आमच्या विशेष उत्सवाचा भाग झाल्याबद्दल धन्यवाद. निरोप घेण्याची वेळ!",
                dressCode: "प्रवासाचे कपडे"
            }
        }
    },
    gallery: {
        title: "फोटो गॅलरी",
        description: "आमच्या उत्सवातील तुमचे आवडते क्षण शेअर करा!",
        upload: {
            title: "फोटो अपलोड करा",
            description: "एक आठवण शेअर करा. आमचे AI आपोआप लोकांना टॅग करेल आणि कार्यक्रमाचे वर्गीकरण करेल.",
            button: {
                choose: "फोटो निवडा",
                uploading: "अपलोड करत आहे...",
            }
        },
        findMe: {
            button: "AI ला मला शोधण्यात मदत करा",
            dialog: {
                title: "स्वतःची ओळख करून द्या",
                description: "स्वतःचा एक स्पष्ट फोटो अपलोड करा आणि तुमचे नाव टाका. हे आमच्या AI ला तुम्हाला इतर चित्रांमध्ये ओळखण्यास मदत करेल.",
                nameLabel: "नाव",
                namePlaceholder: "तुमचे पूर्ण नाव",
                photoLabel: "फोटो",
                previewAlt: "अतिथी पूर्वावलोकन",
            }
        },
        searchPlaceholder: "एका अतिथीसाठी शोधा...",
        filterPlaceholder: "कार्यक्रमानुसार फिल्टर करा",
        allEvents: "सर्व कार्यक्रम",
        sharedPhotoAlt: "शेअर केलेला फोटो",
        noPhotosMatch: "तुमच्या शोधाशी जुळणारे कोणतेही फोटो नाहीत.",
        noPhotosUploaded: "अद्याप कोणतेही फोटो अपलोड केलेले नाहीत. पहिले व्हा!",
        tagging: {
            tagged: "टॅग केलेले",
            event: "कार्यक्रम",
            none: "कोणीही नाही"
        },
        toast: {
            uploadSuccess: {
                title: "फोटो अपलोड झाला!",
            },
            uploadFailed: {
                title: "अपलोड अयशस्वी.",
                description: "फोटोवर प्रक्रिया होऊ शकली नाही. कृपया दुसरा प्रयत्न करा.",
            },
            registerIncomplete: "कृपया तुमचे नाव आणि फोटो द्या.",
            registerSuccess: {
                title: "स्वागत आहे, {name}!",
                description: "नोंदणी केल्याबद्दल धन्यवाद. आमचे AI आता तुम्हाला फोटोंमध्ये शोधू शकेल."
            },
            registerFailed: {
                title: "नोंदणी अयशस्वी",
                description: "तुमच्या फोटोवर प्रक्रिया करता आली नाही. कृपया पुन्हा प्रयत्न करा."
            }
        }
    },
    accommodations: {
        title: "अतिथी निवास",
        description: "तुमचा आराम हे आमचे प्राधान्य आहे. तुमच्या मुक्कामासाठी येथे तपशील आहेत.",
        searchPlaceholder: "तुमची खोली शोधण्यासाठी तुमचे नाव टाका...",
        roomLabel: "खोली",
        checkInLabel: "चेक-इन",
        checkOutLabel: "चेक-आउट",
        noResult: "जुळणारे कोणतेही खोली वाटप आढळले नाही. कृपया नाव तपासा किंवा वेडिंग प्लॅnerशी संपर्क साधा.",
        initialMessage: "तुमच्या निवासाचे तपशील पाहण्यासाठी कृपया आमंत्रण पत्रिकेत दिलेले तुमचे नाव टाका.",
    },
    transportation: {
        title: "वाहतूक",
        description: "आम्ही तुमच्यासाठी आरामदायी प्रवासाची व्यवस्था केली आहे. येथे तपशील आहेत.",
        fromTo: "{from} पासून {to} पर्यंत",
        seatsAvailable: "आसने उपलब्ध",
        scheduleTitle: "वेळापत्रक",
        durationLabel: "अंदाजित कालावधी",
        contactLabel: "मदतीसाठी संपर्क साधा",
        blockSeatButton: "तुमचे आसन ब्लॉक करा",
        noSeatsButton: "आसन उपलब्ध नाही",
        unknownGuest: "अज्ञात अतिथी",
        dialog: {
            title: "तुम्ही बाहेरगावचे पाहुणे आहात का?",
            description: "कृपया लक्षात घ्या की वाहतुकीची व्यवस्था प्रामुख्याने बाहेरगावच्या पाहुण्यांसाठी आहे ज्यांच्याकडे स्वतःचे वाहन नाही. आमच्याकडे मर्यादित जागा उपलब्ध आहेत. हे सबमिट केल्याने समन्वयकाला विनंती पाठवली जाईल.",
            confirm: "मला समजले",
        },
        toast: {
            success: {
                title: "विनंती पाठवली!",
                description: "तुमची आसन विनंती मंजुरीसाठी समन्वयकाकडे पाठवण्यात आली आहे.",
            },
            failed: {
                title: "विनंती अयशस्वी",
            },
            error: {
                title: "त्रुटी",
                description: "आसन विनंती पाठवता आली नाही. कृपया नंतर पुन्हा प्रयत्न करा.",
            }
        }
    },
    showMyLook: {
        title: "माझा लुक दाखवा",
        description: "दुसरे मत हवे आहे का? तुमच्या पोशाखाचा फोटो अपलोड करा आणि आमच्या AI फॅशनिस्टाकडून त्वरित अभिप्राय मिळवा.",
        button: "अभिप्राय मिळवा",
        previewAlt: "पोशाख पूर्वावलोकन",
        loading: "तुमच्या लुकचे विश्लेषण करत आहे...",
        commentsTitle: "AI टिप्पण्या:",
        toast: {
            noPhoto: "कृपया आधी एक फोटो निवडा.",
            error: {
                title: "टिप्पण्या मिळू शकल्या नाहीत.",
                description: "आमचे फॅशन AI व्यस्त आहे. कृपया नंतर पुन्हा प्रयत्न करा.",
            }
        }
    },
    ai: {
        title: "AI वेडिंग असिस्टंट",
        ariaLabel: "AI वेडिंग असिस्टंट उघडा",
        welcomeMessage: "नमस्कार! मी तुमचा वैयक्तिक वेडिंग असिस्टंट आहे. मी आज तुमची कशी मदत करू शकेन? मला वेळापत्रक, ड्रेस कोड किंवा इतर काहीही विचारा!",
        avatarAlt: "AI असिस्टंट",
        userAvatar: "तुम्ही",
        inputPlaceholder: "लग्नाबद्दल विचारा...",
        send: "पाठवा",
        toast: {
            error: {
                title: "अरेरे! काहीतरी चूक झाली.",
                description: "आमचा AI असिस्टंट थोडा ब्रेक घेत आहे. कृपया नंतर पुन्हा प्रयत्न करा.",
            }
        }
    },
    auth: {
      title: "स्वागत आहे, {name}!",
      description: "तुमचा अनुभव वैयक्तिकृत करण्यासाठी, कृपया काही तपशिलांची पुष्टी करा.",
      codePlaceholderWithExample: "वेडिंग कोड प्रविष्ट करा (उदा. SHUB-AHSK)",
      codePlaceholder: "वेडिंग कोड प्रविष्ट करा",
      nameLabel: "तुमचे नाव",
      photoLabel: "प्रोफाइल चित्र",
      photoPreviewAlt: "प्रोफाइल पूर्वावलोकन",
      accompanyingLabel: "सोबतचे पाहुणे",
      accompanyingDescription: "तुम्ही तुमच्यासोबत जास्तीत जास्त {max} अतिरिक्त पाहुणे आणू शकता.",
      foodLabel: "आहाराची पसंती",
      veg: "शाकाहारी",
      nonVeg: "मांसाहारी",
      saveButton: "पुष्टी करा आणि पुढे जा",
      toast: {
        incomplete: {
          title: "अपूर्ण प्रोफाइल",
          description: "कृपया तुमचे नाव टाका आणि प्रोफाइल चित्र अपलोड करा.",
          descriptionPhoto: "पुढे जाण्यासाठी कृपया प्रोफाइल चित्र अपलोड करा.",
        },
        success: {
          title: "तपशील निश्चित झाले, {name}!",
          description: "तुमचे प्रोफाइल सेव्ह झाले आहे. विवाह सोहळ्याचा आनंद घ्या!",
        },
        failed: {
          title: "सेव्ह करण्यात अयशस्वी",
          description: "तुमचे प्रोफाइल सेव्ह करता आले नाही. कृपया पुन्हा प्रयत्न करा.",
        },
      }
    },
    settings: {
        title: "सेटिंग्ज",
        description: "तुमची प्राधान्ये आणि प्रोफाइल माहिती व्यवस्थापित करा.",
    },
    common: {
        cancel: "रद्द करा",
        register: "नोंदणी करा",
        close: "बंद करा"
    }
  },
};

export default translations;
