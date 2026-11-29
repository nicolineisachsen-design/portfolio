// ─── CASE DATA ─────────────────────────────────────────────────────────────────
// Her redigerer du indholdet af dine cases. Hver case har et "id" (bruges i linket,
// fx #/case/demant), et kort til forsiden (tag, title, desc, img, skills), en
// "summary" (kort fortalt: udfordring, rolle, resultat) og en
// "detail" med en engelsk (en) og dansk (da) version af case-siden.
// Rækkefølgen på forsiden styres af CASE_ORDER nederst i filen.
const cases = [
  {
    id: "demant",
    areas: ["ux"],
    tagClass: "tag-demant",
    tag: { en: "Demant · Internship", da: "Demant · Praktik" },
    title: { en: "Comparing first-time experiences with two hearing solutions", da: "Førstegangsoplevelsen med to høreløsninger" },
    desc: {
      en: "I was given ownership of a study comparing a self-guided and a professionally fitted hearing solution: 8 first-time users, 24 test sessions and findings presented to 50+ colleagues in R&D.",
      da: "Jeg fik ansvaret for et studie, der sammenlignede en selvbetjent og en professionelt tilpasset høreløsning: 8 førstegangsbrugere, 24 testsessioner og fund præsenteret for 50+ kolleger i R&D."
    },
    // "Kort fortalt"-boksen øverst på case-siden: [udfordring, min rolle, resultat]
    summary: {
      en: ["Understand how first-time users experience a self-guided versus a professionally fitted hearing solution.", "Given ownership of the study: design, recruitment, 24 test sessions, input from ~15 specialists, analysis and presentation.", "Findings presented to 50+ colleagues in R&D across two sessions. Detailed results stay with Demant."],
      da: ["Forstå, hvordan førstegangsbrugere oplever en selvbetjent og en professionelt tilpasset høreløsning.", "Fik ansvaret for hele studiet: design, rekruttering, 24 testsessioner, input fra ~15 specialister, analyse og præsentation.", "Fund præsenteret for 50+ kolleger i R&D over to sessioner. De detaljerede resultater bliver hos Demant."]
    },
    skills: ["Study design", "User Recruitment", "Qualitative Analysis"],
    skillsDa: ["Studiedesign", "Brugerrekruttering", "Kvalitativ analyse"],
    img: `<img loading="lazy" decoding="async" src="airpods-vs-oticon-card.webp" alt="AirPods Pro 2 and Oticon Intent">`,
    detail: {
      en: {
        eyebrow: "Demant · Internship", eyebrowStyle: "background:#2a4d7a;color:#ffffff",
        h1: "Comparing first-time experiences with AirPods Pro 2 and Oticon Intent",
        lead: "Apple's Hearing Aid feature in AirPods Pro 2 introduced a more accessible entry point for people who suspected hearing loss but had not yet chosen a traditional hearing aid. During my internship at Demant, I led an exploratory study examining how first-time users experienced Apple's self-guided solution compared with a professionally fitted Oticon Intent. The goal was not to determine an overall winner, but to understand how the two user journeys shaped comfort, confidence, sound quality and acceptance.",
        meta: [
          ["Role", "UX Researcher"],
          ["Project", "Internship study at Demant"],
          ["Participants", "8 first-time users"],
          ["Methods", "Product trials, semi-structured interviews, comparative evaluation"],
          ["Year", "2025"]
        ],
        bannerImg: "airpods-vs-oticon-banner.webp",
        sections: [
          {
            label: "Context", title: "Why this mattered to Demant",
            paras: [
              "Cost, inconvenience and stigma can all delay the decision to get a hearing aid. Apple's launch put a self-guided alternative into the hands of exactly the group that had not yet made that decision, and it did so without an audiologist involved at any point.",
              "For Demant, the open question was not whether Apple's solution measured up technically. It was what a first-time user takes away from each journey, and what that means for how a hearing aid is introduced."
            ]
          },
          {
            type: "insight", label: "Research question",
            text: "How do first-time users experience Apple's self-guided hearing aid journey compared with a professionally fitted hearing aid?"
          },
          {
            label: "Study design", title: "Three visits, one product at a time", type: "flow",
            paras: [
              "I recruited 8 participants aged 43 to 68 with mild to moderate hearing loss and no previous hearing aid experience, since the point was to capture a first encounter rather than a comparison against something already familiar.",
              "I designed the study so participants met each solution on its own terms before being asked to compare them."
            ],
            steps: [["Visit 1", "Self-guided setup"], ["Visit 2", "Professional fitting"], ["Visit 3", "Comparison"]],
            parasAfter: [
              "Participants began by completing Apple's hearing test and setting up the AirPods Hearing Aid feature for the first time, without guidance from me.",
              "At the second visit, an audiologist conducted a hearing test and fitted participants with Oticon Intent.",
              "Only at the third visit did participants reflect on and compare the two experiences, across the defined research areas: comfort, sound quality, streaming, battery life, visibility and discretion, alongside the wider experience of setting up and starting to use each product."
            ]
          },
          {
            label: "Project scope", title: "Study at a glance", type: "stats",
            items: [
              ["8", "first-time users"],
              ["24", "test sessions (3 per participant)"],
              ["~15", "specialists involved across the organisation"],
              ["6", "comparison areas"],
              ["50+", "stakeholders reached across two sessions"]
            ],
            parasAfter: ["These figures describe the scope of the study, not its impact on the product."]
          },
          {
            label: "My role", title: "What I owned and where I relied on others", type: "list",
            paras: ["I led the study end to end. The clinical work was handled by colleagues with the qualifications for it."],
            items: [
              "Designing the three-visit study and defining the comparison areas",
              "Recruiting participants against the first-time-user criteria",
              "Facilitating all interviews and product evaluations",
              "Analysing the material and identifying patterns across participants",
              "Coordinating stakeholders and keeping contributors aligned",
              "Presenting findings and recommendations to more than 50 stakeholders across two sessions"
            ],
            parasAfter: ["Hearing tests and the professional fitting of Oticon Intent were carried out by an audiologist."]
          },
          {
            // Succeshistorien: ansvar → udfordring → resultat → læring
            type: "story", label: "Ownership", title: "The project I grew the most from",
            steps: [
              ["The responsibility", "My supervisor gave me ownership of the study from start to finish – and the freedom to plan the work, make decisions and reach out to the specialists I needed."],
              ["The challenge", "Freedom also meant that no one laid out the plan for me. As interest in the study grew, around 15 specialists across the organisation each had their own view on what it should answer."],
              ["The result", "24 test sessions with eight first-time users, recommendations built on many perspectives, and findings presented to more than 50 colleagues in R&D across two sessions."],
              ["What I took with me", "I learned to stand on my own feet and keep the work moving. I also learned that stakeholder communication needs its own structure. In my bachelor project I set up a communication plan from day one and used focused sessions to align expectations before decisions were needed."]
            ]
          },
          {
            type: "ai", label: "AI in practice", title: "Support for sense-making, not a shortcut to conclusions",
            items: [
              ["Input", "A week's worth of field notes and interview material"],
              ["AI support", "Compiled the material, created an overview and surfaced possible patterns"],
              ["My judgement", "Checked every pattern against the source material and research context before using it"]
            ]
          },
          {
            label: "Findings", title: "Discretion is not only about how visible a device is",
            paras: [
              "The clearest insight I can share is that discretion is not a purely visual property. How exposed a participant felt was shaped by the social situation they were in, by what the product is associated with, and by how they expected other people to interpret what they were wearing.",
              "That matters for design, because it means discretion cannot be solved by making a device smaller alone. It also has to account for what wearing it appears to say about the person.",
              "The rest of the findings, including how the two products compared on individual areas and the recommendations that followed, stay with Demant."
            ]
          }
        ],
        confidential: "To respect confidentiality, product-specific results, supporting data and strategic recommendations have been omitted. This case focuses on my research approach, responsibilities and professional learning."
      },
      da: {
        eyebrow: "Demant · Praktik", eyebrowStyle: "background:#2a4d7a;color:#ffffff",
        h1: "Førstegangsoplevelsen med AirPods Pro 2 og Oticon Intent",
        lead: "Apples Hearing Aid-funktion i AirPods Pro 2 gav en mere tilgængelig indgang for mennesker, der havde mistanke om høretab, men endnu ikke havde valgt et traditionelt høreapparat. Under min praktik hos Demant stod jeg for et eksplorativt studie af, hvordan førstegangsbrugere oplevede Apples selvbetjente løsning sammenlignet med et professionelt tilpasset Oticon Intent. Formålet var ikke at kåre en vinder, men at forstå, hvordan de to forløb påvirkede komfort, tryghed, lydkvalitet og accept.",
        meta: [
          ["Rolle", "UX Researcher"],
          ["Projekt", "Praktikstudie hos Demant"],
          ["Deltagere", "8 førstegangsbrugere"],
          ["Metoder", "Produkttest, semistrukturerede interviews, sammenlignende evaluering"],
          ["År", "2025"]
        ],
        bannerImg: "airpods-vs-oticon-banner.webp",
        sections: [
          {
            label: "Kontekst", title: "Hvorfor det betød noget for Demant",
            paras: [
              "Pris, besvær og stigma kan alle udskyde beslutningen om at få et høreapparat. Apples lancering lagde et selvbetjent alternativ i hænderne på præcis den gruppe, der endnu ikke havde truffet beslutningen, og uden at en audiolog var involveret på noget tidspunkt.",
              "For Demant var det åbne spørgsmål ikke, om Apples løsning kunne måle sig teknisk. Det var, hvad en førstegangsbruger tager med sig fra hvert forløb, og hvad det betyder for, hvordan et høreapparat introduceres."
            ]
          },
          {
            type: "insight", label: "Undersøgelsesspørgsmål",
            text: "Hvordan oplever førstegangsbrugere Apples selvbetjente forløb sammenlignet med et professionelt tilpasset høreapparat?"
          },
          {
            label: "Studiedesign", title: "Tre besøg, ét produkt ad gangen", type: "flow",
            paras: [
              "Jeg rekrutterede 8 deltagere mellem 43 og 68 år med let til moderat høretab og uden tidligere erfaring med høreapparater, fordi pointen var at indfange et førstegangsmøde og ikke en sammenligning med noget kendt.",
              "Jeg designede studiet, så deltagerne mødte hver løsning på dens egne præmisser, inden de blev bedt om at sammenligne."
            ],
            steps: [["Besøg 1", "Selvbetjent opsætning"], ["Besøg 2", "Professionel tilpasning"], ["Besøg 3", "Sammenligning"]],
            parasAfter: [
              "Deltagerne begyndte med at gennemføre Apples høretest og sætte Hearing Aid-funktionen op for første gang uden vejledning fra mig.",
              "Ved andet besøg gennemførte en audiolog en høretest og tilpassede Oticon Intent til den enkelte deltager.",
              "Først ved tredje besøg reflekterede deltagerne over og sammenlignede de to oplevelser på tværs af de fastlagte fokusområder: komfort, lydkvalitet, streaming, batterilevetid, synlighed og diskretion, samt den bredere oplevelse af at sætte op og komme i gang med hvert produkt."
            ]
          },
          {
            label: "Omfang", title: "Studiet i tal", type: "stats",
            items: [
              ["8", "førstegangsbrugere"],
              ["24", "testsessioner (3 per deltager)"],
              ["~15", "specialister inddraget på tværs af organisationen"],
              ["6", "sammenligningsområder"],
              ["50+", "interessenter nået over to sessioner"]
            ],
            parasAfter: ["Tallene beskriver studiets omfang og ikke dets effekt på produktet."]
          },
          {
            label: "Min rolle", title: "Det jeg selv stod for, og hvor jeg trak på andre", type: "list",
            paras: ["Jeg stod for studiet fra start til slut. Det kliniske arbejde blev varetaget af kolleger med kvalifikationerne til det."],
            items: [
              "Design af studiet over tre besøg og fastlæggelse af sammenligningsområderne",
              "Rekruttering af deltagere efter kriterierne for førstegangsbrugere",
              "Facilitering af alle interviews og produktevalueringer",
              "Analyse af materialet og identifikation af mønstre på tværs af deltagerne",
              "Koordinering af interessenter og løbende afstemning",
              "Præsentation af fund og anbefalinger for mere end 50 interessenter over to sessioner"
            ],
            parasAfter: ["Høretest og den professionelle tilpasning af Oticon Intent blev udført af en audiolog."]
          },
          {
            // Succeshistorien: ansvar → udfordring → resultat → læring
            type: "story", label: "Ansvar", title: "Det projekt, jeg voksede mest med",
            steps: [
              ["Ansvaret", "Min supervisor gav mig ansvaret for studiet fra start til slut – og frihed til selv at planlægge arbejdet, træffe beslutninger og opsøge de specialister, jeg havde brug for."],
              ["Udfordringen", "Friheden betød også, at ingen lagde planen for mig. I takt med at interessen voksede, havde omkring 15 specialister på tværs af organisationen hver deres syn på, hvad studiet skulle svare på."],
              ["Resultatet", "24 testsessioner med otte førstegangsbrugere, anbefalinger bygget på mange perspektiver og fund præsenteret for over 50 kolleger i R&D over to sessioner."],
              ["Det tager jeg med", "Jeg lærte at stå på egne ben og holde fremdriften. Jeg lærte også, at interessentkommunikation skal have sin egen struktur. I mit bachelorprojekt lagde jeg derfor en kommunikationsplan fra dag ét og brugte fokuserede sessioner til at afstemme forventninger, før der skulle træffes beslutninger."]
            ]
          },
          {
            type: "ai", label: "AI i praksis", title: "Støtte til analyse, ikke en genvej til konklusioner",
            items: [
              ["Input", "En uges feltnoter og interviewmateriale"],
              ["AI-støtte", "Samlede materialet, skabte overblik og pegede på mulige mønstre"],
              ["Min vurdering", "Tjekkede alle mønstre op imod kildematerialet og researchkonteksten, før de blev brugt"]
            ]
          },
          {
            label: "Fund", title: "Diskretion handler ikke kun om, hvor synligt et apparat er",
            paras: [
              "Den tydeligste indsigt, jeg kan dele, er, at diskretion ikke er en rent visuel egenskab. Hvor udstillet en deltager følte sig, blev formet af den sociale situation, de var i, af hvad produktet forbindes med, og af hvordan de forventede, at andre ville tolke det, de havde på.",
              "Det har betydning for design, fordi diskretion så ikke kan løses ved at gøre apparatet mindre alene. Det skal også tage højde for, hvad det signalerer om personen at have det på.",
              "Resten af fundene, herunder hvordan de to produkter klarede sig på de enkelte områder og de anbefalinger, der fulgte, bliver hos Demant."
            ]
          }
        ],
        confidential: "Af hensyn til fortrolighed er produktspecifikke resultater, understøttende data og strategiske anbefalinger udeladt. Casen fokuserer på studiedesignet, min rolle og min faglige læring."
      }
    }
  },
  {
    id: "bachelor",
    areas: ["ux", "innovation"],
    tagClass: "tag-demant",
    tag: { en: "Demant · Bachelor project", da: "Demant · Bachelorprojekt" },
    title: { en: "Helping users learn tap control independently", da: "Sådan lærer brugerne tap-kontrol på egen hånd" },
    desc: {
      en: "73% of surveyed users had never tried tap control. We found out why and designed an in-app training that lets them practise with instant feedback – tested with 9 users.",
      da: "73 % af de adspurgte brugere havde aldrig prøvet tap-kontrol. Vi fandt ud af hvorfor og designede en træning i appen med feedback med det samme – testet med 9 brugere."
    },
    // "Kort fortalt"-boksen øverst på case-siden: [udfordring, min rolle, resultat]
    summary: {
      en: ["73% of surveyed hearing aid users had never tried tap control.", "UX research and design in a team of two: workshops, interviews, analysis, Figma prototype and usability tests.", "An in-app training concept, tested with 9 users and improved in one full iteration."],
      da: ["73 % af de adspurgte høreapparatbrugere havde aldrig prøvet tap-kontrol.", "UX-research og design i et team på to: workshops, interviews, analyse, Figma-prototype og brugertest.", "Et træningskoncept i appen, testet med 9 brugere og forbedret i en hel iteration."]
    },
    skills: ["Feature adoption", "Concept development", "Usability testing"],
    skillsDa: ["Udbredelse af funktion", "Konceptudvikling", "Brugertest"],
    img: `<img loading="lazy" decoding="async" src="tap-kontrol.webp" alt="Tap control for hearing aids">`,
    detail: {
      en: {
        eyebrow: "Demant · Bachelor project", eyebrowStyle: "background:#2a4d7a;color:#ffffff",
        h1: "Helping hearing aid users learn tap control independently",
        lead: "Oticon hearing aids can be controlled by tapping the ear, but 73% of the hearing aid users we surveyed had never tried the feature. We investigated what prevented adoption and designed an in-app training experience that lets users practise the gesture with immediate feedback.",
        meta: [
          ["Role", "UX Research &amp; Design"],
          ["Team", "Two-person bachelor project"],
          ["Partner", "Demant · Oticon"],
          ["Methods", "Survey, interviews, observation, workshops, prototyping, usability testing"],
          ["Approach", "Design Thinking (Double Diamond)"],
          ["Year", "2026"]
        ],
        video: "https://www.youtube.com/embed/uJw6iG9zyrc",
        sections: [
          {
            label: "Problem", title: "Adoption depended on a 45-minute appointment",
            paras: [
              "Tap control already existed in the product. Users could answer a call or adjust settings by tapping the hearing aid instead of taking out their phone. Almost nobody used it.",
              "Audiologists have 45 minutes per patient and decide themselves whether to introduce the feature during a fitting. In our interviews with them, that time pressure came up as a reason tap control is often left out. Once users left the clinic, they had no way to learn or practise the gesture on their own."
            ]
          },
          {
            label: "Research", title: "What the project covered", type: "stats",
            items: [
              ["64", "survey responses"],
              ["21", "interviews with users, audiologists and a technical engineer"],
              ["3", "observed user test sessions"],
              ["2", "workshops"],
              ["9", "usability tests"]
            ],
            parasAfter: ["These figures cover the work completed across the two-person project as a whole."]
          },
          {
            type: "insight", label: "Key insight",
            text: "The main barrier was not whether users could physically perform the gesture. It was that they lacked guidance, practice and confirmation that the hearing aid had registered it."
          },
          {
            label: "Workshops", title: "Two groups, one direction",
            paras: [
              "We held separate workshops with five usability engineers and five hearing aid users aged 67 to 85. Both groups independently suggested in-app training.",
              "Among the experts, two ideas tied at the top of the scoring: training material for audiologists, and in-app training. The tie had to be broken with evidence rather than preference. Since audiologists already have only 45 minutes per patient, adding another task to the consultation was not realistic. In-app training let users keep practising after they left the clinic, so that was the direction we took.",
              "In the user workshop, the exercise we had planned for prioritising the ideas did not work. Participants found it difficult to rank the ideas against each other, so the format was changed during the session to open discussion followed by individual voting. That produced both a ranking and the reasoning behind it.",
              "The independent convergence gave us confidence that in-app guidance was the right direction to prototype and test."
            ],
            images: [
              { src: "workshop-users.webp", alt: "Workshop with hearing aid users", caption: "Workshop with hearing aid users. Participants have been anonymised." }
            ]
          },
          {
            type: "ai", label: "AI in practice", title: "Turning workshop ideas into something people could picture and build on",
            items: [
              ["Input", "Ideas and descriptions from the co-creation workshops with users and specialists"],
              ["AI support", "Visualised selected ideas as storyboards and early visual MVPs, so the concepts were easier to picture and work on"],
              ["My judgement", "Selected, refined and used the visuals as communication material, not as user evidence"]
            ]
          },
          {
            label: "Solution", title: "An in-app training feature", type: "flow",
            paras: ["The prototype guides users from understanding the feature to performing the gesture themselves, with immediate visual feedback after each registered tap."],
            steps: ["Introduction", "Video guide", "Gesture practice", "Immediate feedback", "Simple results"],
            parasAfter: ["It was built as a high-fidelity Figma prototype inside Oticon's existing app, so it sits in a routine users already have."]
          },
          {
            label: "Usability testing", title: "Nine participants, one full iteration", type: "findings",
            paras: ["Nine participants aged 56 to 85 tested the prototype in 45-minute sessions. Testing showed that participants understood and engaged with the practice module, which was consistently described as the most appreciated part of the prototype. It also revealed problems with the animation, visual hierarchy, feedback and results screen. These findings informed a full prototype iteration."],
            headA: "What testing revealed", headB: "What changed",
            rows: [
              ["Users could not tell whether a double tap ended a call", "Added ringtone and speech to the video and zoomed in on the gesture"],
              ["The abstract circular target did not connect to tapping the ear", "Replaced it with an illustration of an ear and hearing aid"],
              ["Grey buttons appeared disabled", "Changed them to Oticon pink"],
              ["Average tap speed had no meaning for users", "Reduced the results screen to successful taps only"],
              ["Participants did not want to save their results", "Removed the option entirely"],
              ["Text was too small for the age group", "Enlarged text throughout the prototype"]
            ]
          },
          {
            label: "Limitations", title: "What the study could not tell us",
            paras: ["All sessions took place at Oticon rather than in participants' homes, which is not where the feature would actually be learned. We also did not have access to Oticon's official design manual, so the prototype was rebuilt manually from the app on our own phones. That was enough to test the concept, but some details will differ from the real design system."]
          },
          {
            label: "Contribution", title: "My role", type: "list",
            paras: ["This was a two-person bachelor project. The work below was carried out across the project."],
            items: [
              "Planning and facilitating workshops with experts and end users",
              "Semi-structured interviews with users, audiologists and a technical engineer",
              "Analysing survey, interview and observation data into recurring themes",
              "Prioritising problem statements and defining the design direction",
              "Building the high-fidelity prototype in Figma",
              "Running usability testing and iterating the prototype",
              "Presenting the project and findings to stakeholders"
            ]
          }
        ],
        confidential: "This case presents findings from our own bachelor research. Participant data has been anonymised, and internal Demant material has been omitted."
      },
      da: {
        eyebrow: "Demant · Bachelorprojekt", eyebrowStyle: "background:#2a4d7a;color:#ffffff",
        h1: "Sådan lærer høreapparatbrugere tap-kontrol på egen hånd",
        lead: "Oticons høreapparater kan styres ved at tappe på øret, men 73 % af de høreapparatbrugere, vi spurgte, havde aldrig prøvet funktionen. Vi undersøgte, hvad der stod i vejen, og designede en træningsfunktion i appen, hvor brugerne kan øve bevægelsen med feedback med det samme.",
        meta: [
          ["Rolle", "UX-research &amp; design"],
          ["Team", "Bachelorprojekt, to personer"],
          ["Samarbejde", "Demant · Oticon"],
          ["Metoder", "Survey, interviews, observation, workshops, prototyping, brugertest"],
          ["Tilgang", "Design Thinking (Double Diamond)"],
          ["År", "2026"]
        ],
        video: "https://www.youtube.com/embed/uJw6iG9zyrc",
        sections: [
          {
            label: "Problem", title: "Udbredelsen afhang af en konsultation på 45 minutter",
            paras: [
              "Tap-kontrol fandtes allerede i produktet. Brugerne kunne tage et opkald eller justere indstillinger ved at tappe på høreapparatet i stedet for at finde telefonen frem. Næsten ingen brugte det.",
              "Audiologer har 45 minutter per patient og vurderer selv, om funktionen skal introduceres under tilpasningen. I vores interviews med dem blev netop det tidspres nævnt som en grund til, at tap-kontrol ofte bliver sprunget over. Når brugerne havde forladt klinikken, havde de ingen mulighed for at lære eller øve bevægelsen selv."
            ]
          },
          {
            label: "Research", title: "Det projektet dækkede", type: "stats",
            items: [
              ["64", "survey-besvarelser"],
              ["21", "interviews med brugere, audiologer og en teknisk ingeniør"],
              ["3", "observerede testsessioner"],
              ["2", "workshops"],
              ["9", "brugertest"]
            ],
            parasAfter: ["Tallene dækker det arbejde, der blev gennemført i bachelorprojektet som helhed, udført af to personer."]
          },
          {
            type: "insight", label: "Central indsigt",
            text: "Den væsentligste barriere var ikke, om brugerne fysisk kunne udføre bevægelsen. Det var, at de manglede vejledning, træning og en bekræftelse på, at høreapparatet havde registreret den."
          },
          {
            label: "Workshops", title: "To grupper, én retning",
            paras: [
              "Vi holdt separate workshops med fem usability engineers og fem høreapparatbrugere mellem 67 og 85 år. Begge grupper foreslog uafhængigt af hinanden træning i appen.",
              "Blandt eksperterne endte to idéer lige i toppen af scoringen: undervisningsmateriale til audiologer og træning i appen. Det uafgjorte resultat skulle brydes med research frem for præference. Da audiologer i forvejen kun har 45 minutter per patient, var det ikke realistisk at lægge endnu en opgave ind i konsultationen. Træning i appen gjorde det muligt for brugerne at øve videre, efter de havde forladt klinikken, og det blev derfor retningen.",
              "I brugerworkshoppen fungerede den øvelse, vi havde planlagt til at prioritere idéerne, ikke. Deltagerne havde svært ved at rangere idéerne mod hinanden, så formatet blev lavet om undervejs til åben diskussion efterfulgt af individuel afstemning. Det gav både en rangering og begrundelserne bag.",
              "At de to grupper nåede frem til det samme uafhængigt af hinanden gav os tillid til, at vejledning i appen var den rigtige retning at prototype og teste."
            ],
            images: [
              { src: "workshop-users.webp", alt: "Workshop med høreapparatbrugere", caption: "Workshop med høreapparatbrugere. Deltagerne er anonymiseret." }
            ]
          },
          {
            type: "ai", label: "AI i praksis", title: "Fra workshopidéer til koncepter, man kunne forestille sig og bygge videre på",
            items: [
              ["Input", "Idéer og beskrivelser fra co-creation-workshops med brugere og specialister"],
              ["AI-støtte", "Visualiserede udvalgte idéer som storyboards og tidlige visuelle MVP'er, så koncepterne var nemmere at forestille sig og arbejde videre på"],
              ["Min vurdering", "Udvalgte, tilpassede og brugte visualiseringerne som kommunikationsmateriale, ikke som brugerevidens"]
            ]
          },
          {
            label: "Løsning", title: "En træningsfunktion i appen", type: "flow",
            paras: ["Prototypen fører brugeren fra at forstå funktionen til selv at udføre bevægelsen, med visuel feedback med det samme efter hvert registreret tap."],
            steps: ["Introduktion", "Videoguide", "Øv bevægelsen", "Feedback med det samme", "Enkelt resultat"],
            parasAfter: ["Den blev bygget som en high fidelity-prototype i Figma inde i Oticons eksisterende app, så den ligger i en rutine, brugerne har i forvejen."]
          },
          {
            label: "Brugertest", title: "Ni deltagere, én gennemarbejdet iteration", type: "findings",
            paras: ["Ni deltagere mellem 56 og 85 år testede prototypen i sessioner på 45 minutter. Testen viste, at deltagerne forstod og brugte træningsmodulet, som gennemgående blev beskrevet som den mest værdsatte del af prototypen. Den afdækkede samtidig problemer med animationen, det visuelle hierarki, feedbacken og resultatskærmen. Fundene førte til en gennemarbejdet iteration af prototypen."],
            headA: "Det testen viste", headB: "Det vi ændrede",
            rows: [
              ["Brugerne kunne ikke se, om et dobbelt tap afsluttede et opkald", "Ringetone og tale blev lagt på videoen, og der blev zoomet ind på bevægelsen"],
              ["Det abstrakte cirkelfelt hang ikke sammen med at tappe på øret", "Erstattet af en illustration af et øre med høreapparat"],
              ["Grå knapper blev opfattet som inaktive", "Ændret til Oticons pink"],
              ["Gennemsnitlig tap-hastighed sagde brugerne ikke noget", "Resultatskærmen skåret ned til antal vellykkede tap"],
              ["Deltagerne ville ikke gemme deres resultater", "Muligheden blev fjernet helt"],
              ["Teksten var for lille til aldersgruppen", "Teksten blev forstørret i hele prototypen"]
            ]
          },
          {
            label: "Begrænsninger", title: "Det studiet ikke kunne sige noget om",
            paras: ["Alle sessioner foregik hos Oticon og ikke hjemme hos deltagerne, hvilket ikke er der, funktionen reelt skal læres. Vi havde heller ikke adgang til Oticons officielle designmanual, så prototypen blev bygget manuelt ud fra appen på vores egne telefoner. Det var tilstrækkeligt til at teste konceptet, men enkelte detaljer afviger fra det rigtige designsystem."]
          },
          {
            label: "Bidrag", title: "Min rolle", type: "list",
            paras: ["Projektet var et bachelorprojekt udført af to personer. Arbejdet nedenfor blev gennemført i projektet."],
            items: [
              "Planlægning og facilitering af workshops med eksperter og slutbrugere",
              "Semistrukturerede interviews med brugere, audiologer og en teknisk ingeniør",
              "Analyse af survey-, interview- og observationsdata til gennemgående temaer",
              "Prioritering af problemformuleringer og fastlæggelse af designretningen",
              "Udvikling af high fidelity-prototypen i Figma",
              "Gennemførelse af brugertest og iteration af prototypen",
              "Præsentation af projektet og fundene for interessenter"
            ]
          }
        ],
        confidential: "Casen bygger på fundene fra vores eget bachelorprojekt. Deltagerdata er anonymiseret, og internt Demant-materiale er udeladt."
      }
    }
  },
  {
    id: "rejsekort",
    areas: ["ux"],
    tagClass: "tag-dtu",
    tag: { en: "DTU · Interaction Design", da: "DTU · Interaktionsdesign" },
    title: { en: "Human-centred design of digital transit card solution", da: "Brugercentreret design af digital rejsekortsløsning" },
    desc: {
      en: "From field observations to a Figma prototype of a digital Rejsekort – improved across four rounds of usability testing.",
      da: "Fra feltobservationer til en Figma-prototype af et digitalt Rejsekort – forbedret gennem fire runder brugertest."
    },
    // "Kort fortalt"-boksen øverst på case-siden: [udfordring, min rolle, resultat]
    summary: {
      en: ["The physical Rejsekort confuses new users, and a forgotten check-out is hard to fix afterwards.", "UX designer in a team of four: observations, workshop, prototyping and usability testing.", "A Figma prototype improved across 4 test rounds – e.g. MitID instead of CPR number and a check-out button matching the yellow readers."],
      da: ["Det fysiske Rejsekort forvirrer nye brugere, og et glemt check-ud er besværligt at rette bagefter.", "UX designer i et team på fire: observationer, workshop, prototyping og brugertest.", "En Figma-prototype forbedret over 4 testrunder – fx MitID i stedet for CPR-nummer og en check-ud-knap i samme gule farve som standerne."]
    },
    skills: ["Figma", "Usability testing", "Wireframes"],
    skillsDa: ["Figma", "Brugertest", "Wireframes"],
    img: `<img loading="lazy" decoding="async" src="rejsekort.webp" alt="Digital Rejsekort app concept">`,
    detail: {
      en: {
        eyebrow: "DTU · Interaction Design", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "Human-centred design of a digital transit card solution",
        lead: "The physical Rejsekort is often one of the last cards left in the wallet. In the Interaction Design course, we designed a digital solution from scratch through research and four rounds of usability testing.",
        meta: [["Role", "UX Designer"], ["Type", "Course project"],
          ["Approach", "Design Thinking (Double Diamond)"], ["Team", "4 people"], ["Year", "2024"]],
        methodTags: ["Ethnographic observations", "Generative workshop", "Value Proposition Canvas", "Storyboard", "Task flow", "Iterative usability testing (4 rounds)"],
        bannerFull: true,
        bannerImg: "rejsekort-banner.webp",
        context: [
          "Users encounter several friction points with the Rejsekort: readers may be out of order or poorly placed, checking in multiple travellers can be difficult, and forgetting to check out often requires navigating a complicated website afterwards.",
          "The system is also unintuitive for new users: should you swipe the card past or hold it still? And check-in and check-out readers share the same blue colour, making them hard to distinguish from a distance."
        ],
        processIntro: "We developed the solution through an iterative research and design process and refined it across four rounds of usability testing.",
        process: [
          ["Field observations", "Short ethnographic observations at stations and on buses to validate the identified problems."],
          ["Generative workshop", "A workshop with 8 users using exercises such as Draw Toast and an Impact–Effort Matrix."],
          ["User flow", "Value Proposition Canvas, service blueprint, storyboard and task flow used to shape the user journey."],
          ["4 usability tests", "Paper prototype tested and iterated four times with both frequent and new users."]
        ],
        responsibilities: [
          "Ethnographic field observations at train and bus stations",
          "Planning and facilitation of a generative workshop with 8 participants",
          "Developing storyboards, task flows and user flows",
          "Conducting four rounds of usability testing",
          "Iterating the prototype after each test round"
        ],
        resultStats: [["4", "rounds of usability testing"], ["8", "workshop participants"], ["1", "iterated prototype"]],
        resultText: "Each test round moved the design forward: after test 1 we added a check-in feature and journey price. We replaced CPR number with MitID, made buttons for multiple travellers larger, and gave the check-out button the same yellow colour as the physical readers.",
        confidential: ""
      },
      da: {
        eyebrow: "DTU · Interaktionsdesign", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "Brugercentreret design af digital rejsekortsløsning",
        lead: "Det fysiske Rejsekort er ofte et af de sidste kort tilbage i pungen. I faget Interaction Design designede vi en digital løsning fra grunden gennem research og fire runder brugertest.",
        meta: [["Rolle", "UX Designer"], ["Type", "Kursusprojekt"],
          ["Tilgang", "Design Thinking (Double Diamond)"], ["Team", "4 personer"], ["År", "2024"]],
        methodTags: ["Etnografiske observationer", "Generativ workshop", "Value Proposition Canvas", "Storyboard", "Opgaveflow", "Iterativ brugertest (4 runder)"],
        bannerFull: true,
        bannerImg: "rejsekort-banner.webp",
        context: [
          "Brugerne møder flere friktionspunkter med Rejsekortet: standere kan være ude af drift eller placeret uhensigtsmæssigt, og et glemt check-ud kræver ofte, at man navigerer på en kompliceret hjemmeside bagefter.",
          "Systemet er heller ikke intuitivt for nye brugere: skal man swipe kortet forbi eller holde det stille? Og check-in og check-ud-standere har samme blå farve, så de er svære at skelne på afstand."
        ],
        processIntro: "Vi udviklede løsningen gennem en iterativ research- og designproces og forbedrede den på tværs af fire runder brugertest.",
        process: [
          ["Feltobservationer", "Korte etnografiske observationer på togstationer og i busser. Vi kortlagde hvordan folk interagerede med validatorer, navigerede apps og håndterede deres kort — for at validere identificerede smertepunkter inden design.emer."],
          ["Generativ workshop", "En toTimers workshop med 8 brugere. Vi brugte Draw Toast til at afdække mentale modeller, en Impact–Effort Matrix til at prioritere idéer og åben idégenerering til at definere hvad en digital løsning skulle gøre."],
          ["Konceptudvikling", "Value Proposition Canvas til at afklare brugerbehov, service blueprint til at kortlægge hele rejsen, storyboard til at teste fortællingen og opgaveflow til at definere interaktionsstrukturen."],
          ["Iterativ brugertest", "Fire runder brugertest på en papirprototype — hver runde med nye deltagere (erfarne og førstegangskort), efterfulgt af målrettede revisioner inden næste runde."]
        ],
        responsibilities: [
          "Etnografiske feltobservationer på tog- og busstationer",
          "Planlægning og facilitering af generativ workshop med 8 deltagere",
          "Udarbejdelse af storyboards, opgaveflows og brugerflows",
          "Gennemførelse af fire runder brugertest",
          "Iteration af prototypen efter hver testrunde"
        ],
        resultStats: [["4", "runder brugertest"], ["8", "workshopdeltagere"], ["1", "itereret prototype"]],
        resultText: "Resultaterne fra hver testrunde blev omsat til konkrete designændringer. Vi tilføjede check-in og rejsepris, erstattede CPR-nummer med MitID, og gav check-ud-knappen samme gule farve som de fysiske standere.",
        confidential: ""
      }
    }
  },
  {
    id: "napz",
    areas: ["innovation"],
    tagClass: "tag-dtu",
    tag: { en: "DTU · Product innovation", da: "DTU · Produktinnovation" },
    title: { en: "From idea to Letter of Intent from BabySam", da: "Fra idé til Letter of Intent fra BabySam" },
    desc: {
      en: "A cuddly toy that plays the mother's heartbeat. We took it from idea to tested MVP, won the pitch competition and received a Letter of Intent from BabySam.",
      da: "En bamse, der afspiller moderens hjertelyd. Vi tog den fra idé til testet MVP, vandt pitchkonkurrencen og fik et Letter of Intent fra BabySam."
    },
    // "Kort fortalt"-boksen øverst på case-siden: [udfordring, min rolle, resultat]
    summary: {
      en: ["Can you build a strong emotional connection into a product?", "Product innovation and UX: concept, MVP, testing and pitch.", "1st place in the pitch competition and a Letter of Intent from BabySam."],
      da: ["Kan man bygge en stærk følelsesmæssig forbindelse ind i et produkt?", "Produktinnovation og UX: koncept, MVP, test og pitch.", "1. plads i pitchkonkurrencen og et Letter of Intent fra BabySam."]
    },
    skills: ["Design Thinking", "MVP", "Pitch"],
    skillsDa: ["Design Thinking", "MVP", "Pitch"],
    img: `<img loading="lazy" decoding="async" src="napz.webp" alt="NapZ – cuddly toy with soothing sounds">`,
    detail: {
      en: {
        eyebrow: "DTU · Product innovation", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "NapZ: From idea to a Letter of Intent from BabySam",
        lead: "Can you build a strong emotional connection into a product? We developed a cuddly toy that plays the mother's heartbeat — and took it all the way from idea to validated concept.",
        meta: [["Role", "Product innovation & UX"], ["Method", "Design Thinking (Double Diamond), Lean Startup"], ["Result", "Won pitch + LOI"], ["Year", "2024"]],
        bannerImg: "napz-banner.webp",
        context: [
          "We worked through the entire innovation process from idea development to validating a finished concept, driven by Design Thinking and Lean Startup principles.",
          "Through market research, we identified a growing demand for personalised products — this inspired a cuddly toy where mothers can record and play back their own heartbeat."
        ],
        processIntro: "We developed an MVP that was continuously tested and improved based on feedback.",
        process: [
          ["Research", "Interviews and market research to identify the problem space."],
          ["Idea", "Cuddly toy with the mother's heartbeat as a unique selling point."],
          ["MVP", "Minimum Viable Product tested and iterated with users."],
          ["Pitch", "Presentation of the concept in a Dragons' Den-style pitch."]
        ],
        responsibilities: [
          "User interviews and research following Design Thinking",
          "Idea development and conceptualisation",
          "Development and testing of MVP following Lean Startup",
          "Market research and validation",
          "Developing and delivering the pitch"
        ],
        resultStats: [["1st", "place in pitch competition"], ["LOI", "from BabySam"], ["MVP", "tested & validated"]],
        resultText: "Our team won the pitch competition, and we received a Letter of Intent from BabySam, who assessed that the concept had significant market potential.",
        confidential: ""
      },
      da: {
        eyebrow: "DTU · Produktinnovation", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "NapZ: Fra idé til et Letter of Intent fra BabySam",
        lead: "Kan man bygge en stærk følelsesmæssig forbindelse ind i et produkt? Vi udviklede en bamse, der afspiller moderens hjertelyd — og tog den hele vejen fra idé til valideret koncept.",
        meta: [["Rolle", "Produktinnovation & UX"], ["Metode", "Design Thinking (Double Diamond), Lean Startup"], ["Resultat", "Vandt pitch + LOI"], ["År", "2024"]],
        bannerImg: "napz-banner.webp",
        context: [
          "Vi arbejdede med hele innovationsprocessen fra idéudvikling til validering af et færdigt koncept, drevet af Design Thinking og Lean Startup-principper.",
          "Gennem markedsresearch identificerede vi en stigende efterspørgsel efter personlige produkter — det inspirerede til en bamse, hvor mødre kan optage og afspille deres egen hjertelyd."
        ],
        processIntro: "Vi udviklede en MVP, som løbende blev testet og forbedret på baggrund af feedback.",
        process: [
          ["Research", "Interviews og markedsresearch for at finde problemområdet."],
          ["Idé", "Bamse med moderens hjertelyd som unikt salgspunkt."],
          ["MVP", "Minimum Viable Product testet og itereret med brugere."],
          ["Pitch", "Præsentation af konceptet i et Løvens Hule-lignende pitchformat."]
        ],
        responsibilities: [
          "Brugerinterviews og research efter Design Thinking",
          "Idéudvikling og konceptualisering",
          "Udvikling og test af MVP efter Lean Startup",
          "Markedsresearch og validering",
          "Udarbejdelse og levering af pitch"
        ],
        resultStats: [["1.", "plads i pitchkonkurrence"], ["LOI", "fra BabySam"], ["MVP", "testet og valideret"]],
        resultText: "Vores team vandt pitch-konkurrencen, og vi modtog et Letter of Intent fra BabySam, som vurderede, at konceptet havde et betydeligt markedspotentiale.",
        confidential: ""
      }
    }
  },
  {
    id: "oceansplate",
    areas: ["innovation"],
    tagClass: "tag-dtu",
    tag: { en: "DTU · Product innovation", da: "DTU · Produktinnovation" },
    title: { en: "Sustainable product concept: from seaweed to disposable tableware", da: "Bæredygtigt produktkoncept: fra tang til engangsservice" },
    desc: {
      en: "Disposable tableware made from seaweed instead of plastic and cardboard – developed into a tested MVP and presented at DTU's Grøn Dyst.",
      da: "Engangsservice af tang i stedet for plast og pap – udviklet til en testet MVP og præsenteret ved DTU's Grøn Dyst."
    },
    // "Kort fortalt"-boksen øverst på case-siden: [udfordring, min rolle, resultat]
    summary: {
      en: ["Disposable tableware made from plastic and cardboard is a sustainability problem.", "Product innovation and sustainability: concept, business case and MVP.", "MVP developed and tested, and presented at Grøn Dyst alongside 60+ projects."],
      da: ["Engangsservice af plast og pap er et bæredygtighedsproblem.", "Produktinnovation og bæredygtighed: koncept, forretningsgrundlag og MVP.", "MVP udviklet og testet og præsenteret ved Grøn Dyst sammen med 60+ projekter."]
    },
    skills: ["Product innovation", "Sustainability", "Pitch"],
    skillsDa: ["Produktinnovation", "Bæredygtighed", "Pitch"],
    img: `<img loading="lazy" decoding="async" src="oceansplate.webp" alt="Sustainable product concept Oceansplate">`,
    detail: {
      en: {
        eyebrow: "DTU · Product innovation", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "Sustainable product concept: seaweed as an alternative to disposable tableware",
        lead: "Drawing on the UN Sustainable Development Goals, we developed a sustainable alternative to traditional disposable tableware made from cardboard and plastic, using seaweed as a raw material.",
        meta: [["Role", "Product innovation & Sustainability"], ["Context", "DTU · Green Entrepreneurship"],
          ["Approach", "Design Thinking (Double Diamond), Lean Startup"], ["Result", "Presented at Grøn Dyst"], ["Year", "2024"]],
        bannerImg: "oceanplate-banner.webp",
        context: [
          "The project began with an opportunity to reduce the use of conventional cardboard and plastic disposable tableware by exploring seaweed as an alternative material.",
          "We investigated the material's properties, production possibilities and economic sustainability, with a focus on making the solution competitive on both price and quality."
        ],
        processIntro: "The project followed an innovation process from idea development and materials research to MVP and presentation at Grøn Dyst.",
        process: [
          ["Research", "Investigation of seaweed's material properties, production possibilities and sustainability potential."],
          ["Idea development", "Concept development for a sustainable alternative to disposable tableware based on the UN SDGs."],
          ["MVP", "Development and testing of a Minimum Viable Product."],
          ["Grøn Dyst", "Presentation of the concept at DTU's annual student conference alongside more than 60 sustainable projects."]
        ],
        responsibilities: [
          "Idea and concept development based on the UN SDGs",
          "Research into material properties and production possibilities",
          "Assessment of economic and environmental sustainability",
          "Development and testing of MVP",
          "Developing and delivering pitch at Grøn Dyst"
        ],
        resultStats: [["60+", "sustainable projects presented"], ["1", "MVP developed and tested"], ["3", "sustainability dimensions assessed"]],
        resultText: "The concept was presented at DTU's annual student conference Grøn Dyst alongside more than 60 other sustainable projects. The project strengthened our experience in innovation, sustainable business development and professional communication.",
        confidential: ""
      },
      da: {
        eyebrow: "DTU · Produktinnovation", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "Bæredygtigt produktkoncept: tang som alternativ til engangsservice",
        lead: "Med udgangspunkt i FN's verdensmål udviklede vi et bæredygtigt alternativ til traditionel engangsservice af pap og plast med tang som råmateriale.",
        meta: [["Rolle", "Produktinnovation & Bæredygtighed"], ["Kontekst", "DTU · Grøn Entreprenørskab"], ["Tilgang", "Design Thinking (Double Diamond), Lean Startup"], ["Resultat", "Præsenteret ved Grøn Dyst"], ["År", "2024"]],
        bannerImg: "oceanplate-banner.webp",
        context: [
          "Projektet tog afsæt i en mulighed for at reducere brugen af traditionel engangsservice af pap og plast ved at undersøge tang som et alternativt materiale.",
          "Vi undersøgte materialets egenskaber, produktionsmuligheder og økonomiske bæredygtighed med fokus på at gøre løsningen konkurrencedygtig på både pris og kvalitet."
        ],
        processIntro: "Projektet fulgte en innovationsproces fra idéudvikling og materialeforskning til MVP og præsentation ved Grøn Dyst.",
        process: [
          ["Research", "Undersøgelse af tangs materialegenskaber, produktionsmuligheder og bæredygtighedspotentiale."],
          ["Idéudvikling", "Konceptudvikling af et bæredygtigt alternativ til engangsservice med udgangspunkt i FN's verdensmål."],
          ["MVP", "Udvikling og test af et Minimum Viable Product."],
          ["Grøn Dyst", "Præsentation af konceptet ved DTU's årlige studentkonference sammen med mere end 60 bæredygtige projekter."]
        ],
        responsibilities: [
          "Idé- og konceptudvikling med udgangspunkt i FN's verdensmål",
          "Research i materialets egenskaber og produktionsmuligheder",
          "Vurdering af økonomisk og miljømæssig bæredygtighed",
          "Udvikling og test af MVP",
          "Udarbejdelse og levering af pitch ved Grøn Dyst"
        ],
        resultStats: [["60+", "bæredygtige projekter præsenteret"], ["1", "MVP udviklet og testet"], ["3", "bæredygtighedsdimensioner vurderet"]],
        resultText: "Konceptet blev præsenteret ved DTU's årlige studentkonference Grøn Dyst sammen med mere end 60 andre bæredygtige projekter. Projektet styrkede vores erfaring med innovation, bæredygtig forretningsudvikling og professionel formidling.",
        confidential: ""
      }
    }
  },
  {
    id: "iok",
    areas: ["ux", "innovation"],
    tagClass: "tag-dtu",
    tag: { en: "DTU · Innovation", da: "DTU · Innovation" },
    title: { en: "Redesigning a hospital patient instruction from scratch", da: "Redesign af en patientvejledning fra bunden" },
    desc: {
      en: "Unprepared patients caused delays and cancellations. Five ward visits, a co-creation workshop and four iterations led to a new colonoscopy instruction – adopted by the ward.",
      da: "Uforberedte patienter skabte forsinkelser og aflysninger. Fem besøg, en co-creation workshop og fire iterationer førte til en ny udrensningsvejledning – som afsnittet tog i brug."
    },
    // "Kort fortalt"-boksen øverst på case-siden: [udfordring, min rolle, resultat]
    summary: {
      en: ["Unprepared patients caused delays, extra calls and cancelled procedures.", "Innovation and UX researcher: cultural screening, interviews, co-creation workshop and iterative design.", "A new preparation instruction, adopted by the ward, which formed its own working group to implement it."],
      da: ["Uforberedte patienter skabte forsinkelser, ekstra opkald og aflyste undersøgelser.", "Innovation og UX researcher: kulturscreening, interviews, co-creation workshop og iterativt design.", "En ny udrensningsvejledning, som afsnittet tog i brug og nedsatte sin egen arbejdsgruppe for at implementere."]
    },
    skills: ["Cultural screening", "Co-creation", "Iterative design"],
    skillsDa: ["Kulturscreening", "Co-creation", "Iterativt design"],
    img: `<img loading="lazy" decoding="async" src="embedded-4-1b7cbb2c.jpg" alt="Case: Redesigning a patient instruction at Nordsjællands Hospital" style="object-fit:cover; object-position:center center">`,
    detail: {
      en: {
        eyebrow: "DTU · Innovation in an Organisational Context", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "Redesigning a hospital patient instruction from scratch",
        lead: "Unprepared patients caused delays, extra calls and cancelled procedures at Nordsjællands Hospital Endoscopy unit. In the DTU course Innovation i en Organisatorisk Kontekst, our team spent a semester inside the ward to understand the problem from the inside out — and to redesign the colonoscopy preparation instruction that was at the root of it.",
        meta: [
          ["Role", "Innovation & UX Researcher"],
          ["Context", "DTU course project"],
          ["Partner", "Nordsjællands Hospital Endoscopy"],
          ["Methods", "Cultural screening, interviews, co-creation workshop, iterative design"],
          ["Approach", "Design Thinking (Double Diamond)"],
          ["Year", "2025"]
        ],
        bannerImg: "embedded-5-72db1d9e.jpg",
        bannerPosition: "center 92%",
        bannerCaption: "Cultural screening at the endoscopy ward — observing how the unit actually works",
        sections: [
          {
            label: "Context", title: "A ward that kept getting the same phone call",
            paras: [
              "The Endoscopy unit at Nordsjællands Hospital performs colonoscopies — a procedure that requires the patient to follow a preparation instruction in the days before the appointment. When they arrive unprepared, the procedure must be cancelled and rescheduled, costing the ward time and resources.",
              "Secretaries reported that the most common reason patients called was to rebook — and the second most common was confusion about the preparation instruction itself. A patient had even created their own personal system to keep track of the steps. The instruction existed, but it was not working."
            ]
          },
          {
            type: "insight", label: "Problem statement",
            text: "How can we improve the colonoscopy preparation instruction so that it is unambiguous for all patients?"
          },
          {
            label: "Cultural screening", title: "Five visits to understand the ward from the inside", type: "flow",
            paras: [
              "Before deciding on a problem to solve, we needed to understand the ward as a system. We made five visits over several weeks, combining fly-on-the-wall observation, semi-structured interviews with staff, and spontaneous conversations.",
              "We coded everything into categories, and three problem areas emerged: unprepared patients, busyness, and a shortage of space."
            ],
            steps: [
              ["Observation", "Fly-on-the-wall visits to the ward across five sessions"],
              ["Interviews", "Semi-structured conversations with nurses, secretaries and staff"],
              ["Coding", "Themes coded into three problem areas"],
              ["Presentation", "Findings shared with the ward — open dialogue with staff and management"]
            ],
            parasAfter: [
              "After presenting our screening findings, the head nurse responded: \"Jeg bliver helt glad i hjerte over at høre hvordan i har oplevet vores kultur\" — a confirmation that we had read the ward accurately."
            ],
            images: [
              { src: "embedded-6-6bead2df.jpg", alt: "Presenting cultural screening findings to ward staff", caption: "Presenting the cultural screening findings to staff and management. Five visits, three problem areas identified." }
            ]
          },
          {
            label: "Project scope", title: "Research at a glance", type: "stats",
            items: [
              ["5", "ward visits during cultural screening"],
              ["3", "problem areas identified"],
              ["4", "design iterations"],
              ["1", "co-creation workshop with staff"]
            ]
          },
          {
            type: "insight", label: "Direction",
            text: "We narrowed our focus to unprepared patients — the problem with the most direct impact on the ward and on patients themselves."
          },
          {
            type: "list", label: "Research methods", title: "How we gathered insight",
            paras: ["We applied four methods across the project — each chosen to access different types of knowledge about the ward, the patients, and the existing instruction."],
            items: [
              ["Cultural screening", "Five fly-on-the-wall visits to the ward. We observed daily routines, artefacts, communication patterns and how staff interacted with patients — without interfering."],
              ["Semi-structured interviews", "Conversations with nurses, secretaries and the head nurse. Guided by a loose topic guide but open to follow-up, letting participants surface what mattered to them."],
              ["Co-creation workshop", "A two-hour session with ward staff. Three methods — highlight game, patient journey mapping, and idea generation — structured the session to move from problem to concrete direction."],
              ["Iterative design", "Four rounds of prototyping and informal testing. Each round incorporated feedback from patients and staff, progressively refining both content and format."]
            ]
          },
                    {
            label: "Deep dive", title: "Listening to patients and staff",
            paras: [
              "We investigated the problem from two sides simultaneously. Patients were surveyed about their experience of the waiting time and uncertainty around the instruction. Staff were interviewed in a second round, this time with paid lunch to keep the atmosphere informal and conversations candid.",
              "One patient had created their own personal tracking system to understand the preparation steps. That detail made concrete what the data suggested: the existing instruction was not clear enough for a significant share of patients."
            ]
          },
          {
            label: "Workshop", title: "Co-creation with the people who knew the instruction best", type: "list",
            paras: [
              "We ran a co-creation workshop with secretaries and nursing staff. The goal was to gather empirical insight and creative input directly from the people who dealt with the confusion every day.",
              "Three methods structured the session:"
            ],
            items: [
              "Value game — participants noted what made an instruction good or bad",
              "Highlight game — participants marked what could be removed from the existing instruction",
              "Create your own — each participant designed their own version of the instruction from scratch"
            ],
            parasAfter: [
              "The workshop surfaced something unexpected: the highlight game opened an important discussion about knowledge sharing that had not come up in any of the interviews. Each participant's homemade version gave us a direct window into what they believed was essential — and what they had always assumed others understood."
            ]
          },
          {
            label: "Design", title: "Four iterations, two formats", type: "findings",
            paras: ["Based on the workshop and interviews, we developed two parallel formats — a text-based version and a graphic-based version — and iterated each across four rounds of feedback with staff and patients."],
            headA: "Design goal", headB: "How we addressed it",
            rows: [
              ["Make the instruction unambiguous for all patients", "Simplified language, removed ambiguous steps, added clear headings"],
              ["Shorten the instruction", "Removed content staff identified as unnecessary in the highlight game"],
              ["Make the most important information stand out", "Graphic version uses visual hierarchy to lead the patient step by step"],
              ["Give patients something they could actually follow", "Each participant's homemade version informed the final structure"]
            ],
            images: [
              { src: "embedded-7-3bc5e838.jpg", alt: "Team in the hospital corridor during the iterative design phase", caption: "Checking in at the ward during the iterative design phase." }
            ]
          },
          {
            label: "Outcome", title: "Presented to the ward — and adopted",
            paras: [
              "We presented the process and the final instruction to the entire ward in a closing session. The instruction was distributed physically, and we facilitated an open dialogue about its content. We also presented an implementation plan and discussed how to anchor the new instruction going forward.",
              "Before we left, the ward had already shown initiative: they formed a working group to manage the transition and take ownership of implementing the redesigned instruction."
            ],
            images: [
              { src: "embedded-8-6c6a913c.jpg", alt: "Final presentation to the ward", caption: "Final presentation to the full ward team, including the implementation plan." }
            ]
          },
          {
            label: "Learning", title: "Involvement builds ownership",
            paras: [
              "The most important methodological insight from the project was that involving the ward at every stage — not just at the end — was what made the outcome stick. The head nurse's working group was not something we designed. It emerged because the staff had been part of the process from the beginning.",
              "The project also taught me that stepping back is sometimes the right move. We changed direction twice: once narrowing our focus, once expanding it again when new evidence warranted it. Treating the process as genuinely iterative, rather than as a plan to execute, was what allowed the work to reflect what the ward actually needed."
            ]
          }
        ]
      },
      da: {
        eyebrow: "DTU · Innovation i en Organisatorisk Kontekst", eyebrowStyle: "background:#9c2a20;color:#ffffff",
        h1: "Redesign af en patientvejledning fra bunden",
        lead: "Uforberedte patienter skabte forsinkelser, ekstra opkald og aflysninger på Nordsjællands Hospital Endoskopi. I DTU-kurset Innovation i en Organisatorisk Kontekst tilbragte vores gruppe et semester i afsnittet for at forstå problemet indefra og ud — og for at redesigne den udrensningsvejledning, der lå til grund for det.",
        meta: [
          ["Rolle", "Innovation & UX Researcher"],
          ["Kontekst", "DTU kursusprojekt"],
          ["Samarbejde", "Nordsjællands Hospital Endoskopi"],
          ["Metoder", "Kulturscreening, interviews, co-creation workshop, iterativt design"],
          ["Tilgang", "Design Thinking (Double Diamond)"],
          ["År", "2025"]
        ],
        bannerImg: "embedded-5-72db1d9e.jpg",
        bannerPosition: "center 92%",
        bannerCaption: "Cultural screening på endoskopiafdelingen — observationer af afsnittets hverdagspraksis",
        sections: [
          {
            label: "Kontekst", title: "Et afsnit, der fik det samme opkald igen og igen",
            paras: [
              "Endoskopiafsnitttet på Nordsjællands Hospital udfører koloskopier — en procedure, der kræver, at patienten følger en udrensningsvejledning i dagene op til undersøgelsen. Når de møder uforberedte op, skal proceduren aflyses og bookes om, hvilket koster afsnittet tid og ressourcer.",
              "Sekretærerne fortalte, at den hyppigste årsag til patientopkald var ombooking — og den næsthyppigste var forvirring om udrensningsvejledningen. En patient havde endda lavet sit eget personlige system for at holde styr på trinnene. Vejledningen fandtes, men den virkede ikke."
            ]
          },
          {
            type: "insight", label: "Problemformulering",
            text: "Hvordan kan vi forbedre udrensningsvejledningen, så den bliver entydig for alle patienter?"
          },
          {
            label: "Kulturscreening", title: "Fem besøg for at forstå afsnittet indefra", type: "flow",
            paras: [
              "Inden vi fastlagde et problem, skulle vi forstå afsnittet som et system. Vi gennemførte fem besøg over flere uger med en kombination af fly-on-the-wall-observation, semistrukturerede interviews med personalet og spontane samtaler.",
              "Alt blev kodet i kategorier, og tre problemområder tegnede sig: uforberedte patienter, travlhed og pladsmangel."
            ],
            steps: [
              ["Observation", "Fly on the wall observationer i afsnittet over fem sessioner"],
              ["Interviews", "Semistrukturerede samtaler med sygeplejersker, sekretærer og personale"],
              ["Kodning", "Temaer kodet til tre problemområder"],
              ["Præsentation", "Fund præsenteret for afsnittet — åben dialog med personale og ledelse"]
            ],
            parasAfter: [
              "Efter vi præsenterede vores screeningsfund, svarede oversygeplejersken: \"Jeg bliver helt glad i hjerte over at høre hvordan i har oplevet vores kultur\" — en bekræftelse på, at vi havde læst afsnittet rigtigt."
            ],
            images: [
              { src: "embedded-6-6bead2df.jpg", alt: "Præsentation af kulturscreeningsfund for personalet", caption: "Præsentation af kulturscreeningsfundene for personale og ledelse. Fem besøg, tre problemområder identificeret." }
            ]
          },
          {
            label: "Omfang", title: "Projektet i tal", type: "stats",
            items: [
              ["5", "besøg i afsnittet under kulturscreening"],
              ["3", "identificerede problemområder"],
              ["4", "designiterationer"],
              ["1", "co-creation workshop med personalet"]
            ]
          },
          {
            type: "insight", label: "Retning",
            text: "Vi indsnævrede vores fokus til uforberedte patienter — det problem med den mest direkte konsekvens for afsnittet og for patienterne selv."
          },
          {
            type: "list", label: "Forskningsmetoder", title: "Sådan indsamlede vi indsigt",
            paras: ["Vi anvendte fire metoder i projektet — hver valgt for at tilgå forskellig viden om afsnittet, patienterne og den eksisterende vejledning."],
            items: [
              ["Kulturscreening", "Fem fly on the wall besøg i afsnittet. Vi observerede daglige rutiner, artefakter, kommunikationsmønstre og personalets interaktion med patienter uden at gribe ind."],
              ["Semistrukturerede interviews", "Samtaler med sygeplejersker, sekretærer og oversygeplejersken. Styret af en løs emgeguide, men åben for opfølgning, så deltagerne selv kunne sætte ord på det vigtigste."],
              ["Co-creation workshop", "En toTimers session med afsnitspersonale. Tre metoder — highlightspillet, patientrejsekortlægning og idégenerering — strukturerede sessionen fra problem til konkret retning."],
              ["Iterativt design", "Fire runder af prototyping og uformel afprøvning. Hver runde indarbejdede feedback fra patienter og personale og finpudsede gradvist både indhold og format."]
            ]
          },
                    {
            label: "Dybdegående undersøgelse", title: "Lyt til patienter og personale",
            paras: [
              "Vi undersøgte problemet fra to sider samtidigt. Patienter blev surveyet om deres oplevelse af ventetid og usikkerhed around vejledningen. Personalet blev interviewet i endnu en runde — denne gang med betalt frokost for at holde stemningen uformel og samtalerne åbne.",
              "En patient havde lavet sit eget personlige sporingssystem for at forstå forberedelsestrinene. Den detalje konkretiserede, hvad dataene antydede: den eksisterende vejledning var ikke tydelig nok for en betydelig andel af patienterne."
            ]
          },
          {
            label: "Workshop", title: "Co-creation med dem, der kendte vejledningen bedst", type: "list",
            paras: [
              "Vi afholdt en co-creation workshop med sekretærer og sygeplejersker. Formålet var at samle empirisk indsigt og kreativt input direkte fra dem, der håndterede forvirringen til hverdag.",
              "Tre metoder strukturerede sessionen:"
            ],
            items: [
              "Value game — deltagerne noterede, hvad der gør en vejledning god hhv. dårlig",
              "Highlight game — deltagerne markerede, hvad der kunne fjernes fra den eksisterende vejledning",
              "Skab din egen vejledning — hver deltager designede sin egen version af vejledningen fra bunden"
            ],
            parasAfter: [
              "Workshoppen afslørede noget uventet: highlightspillet åbnede en vigtig diskussion om videndeling, der ikke var dukket op i nogen af interviewene. Hver deltagers hjemmelavede version gav os et direkte indblik i, hvad de anså for uundværligt — og hvad de altid havde antaget, at andre forstod."
            ]
          },
          {
            label: "Design", title: "Fire iterationer, to formater", type: "findings",
            paras: ["Med afsæt i workshop og interviews udviklede vi to parallelle formater — en tekstbaseret og en grafisk version — og itererede begge over fire feedback-runder med personale og patienter."],
            headA: "Designmål", headB: "Hvordan vi løste det",
            rows: [
              ["Gøre vejledningen entydig for alle patienter", "Forenklet sprog, fjernet tvetydige trin, tilføjet klare overskrifter"],
              ["Forkorte vejledningen", "Fjernet indhold, som personalet identificerede som unødvendigt i highlightspillet"],
              ["Fremhæve den vigtigste information", "Den grafiske version bruger visuel hierarki til at lede patienten trin for trin"],
              ["Give patienterne noget de faktisk kunne følge", "Hver deltagers hjemmelavede version informerede den endelige struktur"]
            ],
            images: [
              { src: "embedded-7-3bc5e838.jpg", alt: "Gruppen i hospitalsgangen under det iterative designforløb", caption: "Opfølgning i afsnittet under det iterative designforløb." }
            ]
          },
          {
            label: "Resultat", title: "Præsenteret for afsnittet — og taget i brug",
            paras: [
              "Vi præsenterede processen og den endelige vejledning for hele afsnittet i en afsluttende session. Vejledningen blev udleveret fysisk, og vi faciliterede en åben dialog om indholdet. Vi præsenterede også en implementeringsplan og drøftede, hvordan den nye vejledning kunne forankres.",
              "Allerede inden vi forlod afsnittet, havde personalet taget initiativ: de dannede en arbejdsgruppe til at stå for overgangen og tage ejerskab over implementeringen af den redesignede vejledning."
            ],
            images: [
              { src: "embedded-8-6c6a913c.jpg", alt: "Afsluttende præsentation for afsnittet", caption: "Afsluttende præsentation for hele afsnittet inkl. implementeringsplan." }
            ]
          },
          {
            label: "Læring", title: "Involvering skaber ejerskab",
            paras: [
              "Den vigtigste metodiske indsigt fra projektet var, at det at inddrage afsnittet i hele forløbet — ikke kun til sidst — var det, der fik resultatet til at holde. Oversygeplejerskens arbejdsgruppe var ikke noget, vi designede. Den opstod, fordi personalet havde været en del af processen fra begyndelsen.",
              "Projektet lærte mig også, at det at tage et skridt tilbage ind imellem er det rigtige. Vi ændrede retning to gange: én gang indsnævrede vi fokus, én gang udvidede vi det igen, da ny evidens berettigede det. At behandle processen som genuint iterativ — frem for som en plan, der skulle eksekveres — var det, der lod arbejdet afspejle, hvad afsnittet faktisk havde brug for."
            ]
          }
        ]
      }
    }
  }
];

// Rækkefølge på forsiden: den stærkeste case først (Demant: mest ansvar og ægte industri).
const CASE_ORDER = ["demant", "bachelor", "rejsekort", "napz", "oceansplate", "iok"];
cases.sort((a, b) => CASE_ORDER.indexOf(a.id) - CASE_ORDER.indexOf(b.id));
