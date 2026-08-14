import type { Lesson, QuizQuestion } from "../types/redlink";

export const lessons: Lesson[] = [
  {
    id: "scene",
    title: "🦺 Scene Safety",
    objective:
      "Learn how to protect yourself and others before approaching an emergency.",
    content: [
      "Before helping anyone, look around the scene. A first aider must avoid becoming another casualty.",
      "Look for hazards such as traffic, fire, electricity, violence, chemicals, broken glass or unstable structures.",
      "If the scene is unsafe, move yourself to safety and get appropriate help rather than rushing into danger.",
      "Once the scene is safe, approach calmly and begin your assessment according to your training.",
    ],
    remember: "STOP → LOOK → THINK → MAKE THE SCENE SAFE.",
    health:
      "Teen health is not only about treating illness. It is also about learning to recognize unsafe situations. At school, think about safety in laboratories, sports fields, roads, electrical equipment and crowded areas. Speaking up when something looks dangerous is a sign of responsibility, not weakness.",
    challenge:
      "A student collapses beside a damaged electrical cable. Should you immediately run to the student? Explain why or why not.",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+scene+safety+first+aid",
  },
  {
    id: "bleeding",
    title: "🩸 Severe Bleeding",
    objective:
      "Recognize serious bleeding and understand the basic first-aid response.",
    content: [
      "Severe external bleeding can become life-threatening quickly.",
      "Use an appropriate barrier if available and apply firm direct pressure to the bleeding area.",
      "Keep monitoring the casualty and get appropriate emergency medical assistance.",
      "Do not remove an object that is embedded in a wound. Get professional medical help.",
    ],
    remember: "Serious bleeding needs prompt attention and medical help.",
    health:
      "Teen health also means making responsible choices that reduce injuries. Use protective equipment during practical subjects and sports, avoid dangerous dares, and never encourage friends to take unnecessary risks just to impress others.",
    challenge:
      "A student has a deep cut that is bleeding heavily. What should your team do first while another person gets help?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+severe+bleeding+first+aid",
  },
  {
    id: "burns",
    title: "🔥 Burns",
    objective: "Understand the basic first-aid response to thermal burns.",
    content: [
      "First make sure the person is away from the source of the burn and that the scene is safe.",
      "For a thermal burn, cool the affected area with cool running water.",
      "Avoid applying substances such as butter, oil or toothpaste to a burn.",
      "Serious, extensive, deep or sensitive-area burns require medical assessment.",
    ],
    remember:
      "Stop the burning process and cool a thermal burn with cool running water.",
    health:
      "Many burns in teenagers can be prevented. Take cooking, electrical and laboratory safety seriously. Never play with fire, electrical sockets, chemicals or hot equipment as a prank.",
    challenge:
      "Someone spills hot water on their arm. What should you do immediately?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+burns+first+aid",
  },
  {
    id: "fainting",
    title: "😵 Fainting",
    objective: "Recognize fainting and understand basic safety measures.",
    content: [
      "Fainting is a brief loss of consciousness caused by temporarily reduced blood flow to the brain.",
      "Protect the person from injury and assess their condition.",
      "If they do not quickly recover, are injured, have difficulty breathing or show other concerning symptoms, get medical help.",
      "Do not give food or drink to someone who is unconscious.",
    ],
    remember: "Protect, assess and seek help when recovery is not prompt.",
    health:
      "Teenagers sometimes ignore hydration, food, rest and sleep because of school pressure. Regular meals, adequate water, sufficient sleep and taking breaks during demanding activities can support concentration and wellbeing.",
    challenge:
      "A student faints during assembly. What should you check before assuming it is simple fainting?",
    video: "https://www.youtube.com/results?search_query=first+aid+fainting",
  },
  {
    id: "fractures",
    title: "🦴 Fractures",
    objective:
      "Recognize possible fractures and avoid making injuries worse.",
    content: [
      "A fracture is a break or crack in a bone.",
      "Possible signs include pain, swelling, deformity and difficulty moving the affected area.",
      "Keep the injured area as still as reasonably possible and seek medical assistance.",
      "Do not attempt to straighten a visibly deformed limb.",
    ],
    remember:
      "Support and protect the injured area; do not try to straighten it.",
    health:
      "Strong bones and muscles are supported by regular physical activity, balanced nutrition and adequate sleep. Exercise should be appropriate for your ability, and protective equipment should be used where necessary.",
    challenge:
      "A student falls and their arm looks deformed. What should a first aider avoid doing?",
    video: "https://www.youtube.com/results?search_query=first+aid+fractures",
  },
  {
    id: "choking",
    title: "😮 Choking",
    objective:
      "Recognize severe choking and understand the importance of immediate help.",
    content: [
      "Choking occurs when an object blocks the airway.",
      "A person who cannot speak, cough effectively or breathe may have severe airway obstruction.",
      "Follow your current certified first-aid training for appropriate choking interventions.",
      "Get emergency help when severe choking occurs, especially if the person becomes unresponsive.",
    ],
    remember:
      "Recognize severe choking quickly and act according to your training.",
    health:
      "Eat calmly and avoid rushing meals. Sit down while eating, chew properly and avoid dangerous food-related challenges. If someone is choking, don't laugh or film them—get help immediately.",
    challenge:
      "A person suddenly cannot speak or breathe after eating. What emergency problem might you suspect?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+choking+first+aid",
  },
  {
    id: "cpr",
    title: "❤️ CPR",
    objective:
      "Understand when CPR may be required and why rapid action matters.",
    content: [
      "CPR is used when a person is unresponsive and not breathing normally.",
      "Call for emergency help and follow the CPR procedure you have been trained and certified to perform.",
      "High-quality CPR and early defibrillation can be important in cardiac arrest.",
      "Students should receive hands-on training from qualified instructors rather than relying only on an app.",
    ],
    remember:
      "Recognize cardiac arrest, call for help and begin trained CPR promptly.",
    health:
      "CPR knowledge is valuable, but prevention matters too. Healthy habits such as physical activity, avoiding tobacco and other harmful substances, maintaining a balanced diet and seeking healthcare when needed can contribute to long-term health.",
    challenge:
      "A person is unresponsive and not breathing normally. What should happen next?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+CPR+training",
  },
  {
    id: "aed",
    title: "⚡ AED",
    objective:
      "Understand the purpose of an automated external defibrillator.",
    content: [
      "An AED is designed to analyze certain heart rhythms during cardiac arrest.",
      "Follow the device's spoken or visual instructions.",
      "Ensure nobody is touching the casualty when the AED analyzes or delivers a shock.",
      "Continue following the AED prompts and emergency response protocol.",
    ],
    remember:
      "Follow the AED's instructions and keep everyone clear when required.",
    health:
      "Knowing where emergency equipment is located can make a difference. Every school club should know its first-aid equipment location and the school's emergency procedures.",
    challenge:
      "Why must everyone stand clear when an AED is analyzing or delivering a shock?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+AED+training",
  },
  {
    id: "recovery",
    title: "🛌 Recovery Position",
    objective:
      "Understand when the recovery position may be appropriate.",
    content: [
      "The recovery position can help maintain an open airway in an unconscious person who is breathing normally.",
      "Only use it when appropriate and follow your certified first-aid training.",
      "Continue monitoring breathing and responsiveness.",
      "If breathing is abnormal or absent, emergency CPR procedures take priority.",
    ],
    remember:
      "A breathing unconscious person needs airway protection and continued monitoring.",
    health:
      "Looking after friends does not mean ignoring your own limits. If an emergency is beyond your training, get an adult or emergency professional involved instead of trying to handle everything yourself.",
    challenge:
      "Why should you continue monitoring someone after placing them in a recovery position?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+recovery+position",
  },
  {
    id: "shock",
    title: "🚨 Shock",
    objective:
      "Recognize possible shock and understand the need for urgent medical help.",
    content: [
      "Shock occurs when the body's organs do not receive enough blood and oxygen.",
      "Possible signs include pale or clammy skin, weakness, rapid breathing and altered responsiveness.",
      "Treat the underlying emergency when possible within your training and seek urgent medical assistance.",
      "Keep the person comfortable and monitor them.",
    ],
    remember: "Suspected shock is a serious condition requiring medical attention.",
    health:
      "Stress can affect teenagers physically and emotionally. Healthy coping strategies include talking to someone trustworthy, exercising, sleeping adequately, taking breaks and asking for support when things feel overwhelming.",
    challenge:
      "Why is someone with suspected shock not simply left alone to 'sleep it off'?",
    video: "https://www.youtube.com/results?search_query=first+aid+shock",
  },
  {
    id: "bandaging",
    title: "🩹 Bandaging",
    objective:
      "Understand the purpose of dressings and bandages.",
    content: [
      "A dressing can help cover and protect a wound.",
      "A bandage can help hold a dressing in place and may provide support where appropriate.",
      "Use clean materials where possible.",
      "Do not wrap a bandage so tightly that it compromises circulation.",
    ],
    remember:
      "Bandages should protect and support without restricting circulation.",
    health:
      "Personal hygiene is an important part of teen health. Wash hands regularly, keep wounds clean and covered when appropriate, and don't share personal items that may spread infection.",
    challenge:
      "What could happen if a bandage is applied excessively tightly?",
    video: "https://www.youtube.com/results?search_query=first+aid+bandaging",
  },
  {
    id: "teamwork",
    title: "👥 First-Aid Teamwork",
    objective:
      "Learn how a Red Cross Club team can work effectively during emergencies.",
    content: [
      "Good emergency response depends on communication and clear roles.",
      "One person can coordinate while others call for help, control the scene and provide trained first aid.",
      "Clear communication prevents several people from doing the same task while another important task is forgotten.",
      "Always follow school emergency procedures and teacher instructions.",
    ],
    remember: "Clear roles reduce confusion.",
    health:
      "Healthy relationships are built on respect, communication and boundaries. A good REDLINK member doesn't bully, pressure or embarrass others. Teamwork means listening and helping without humiliating someone who needs assistance.",
    challenge:
      "Your team has five members at an emergency. How would you divide responsibilities?",
    video:
      "https://www.youtube.com/results?search_query=first+aid+teamwork",
  },
  {
    id: "emergency-call",
    title: "📞 Emergency Calls",
    objective:
      "Learn what information should be communicated when requesting emergency assistance.",
    content: [
      "Stay calm and communicate clearly.",
      "Give the location, nature of the emergency, number of casualties and important hazards.",
      "Answer the emergency operator's questions.",
      "Do not hang up until instructed to do so.",
    ],
    remember: "LOCATION + WHAT HAPPENED + NUMBER OF PEOPLE + HAZARDS.",
    health:
      "Teenagers should know who they can contact when they need help. Keep important school and emergency contacts available and tell a trusted adult if you or a friend is in danger.",
    challenge:
      "What four important pieces of information should you communicate when requesting help?",
    video:
      "https://www.youtube.com/results?search_query=how+to+call+emergency+services+first+aid",
  },
  {
    id: "unresponsive",
    title: "🧑‍⚕️ Unresponsive Person",
    objective:
      "Understand the basic approach to an unresponsive casualty.",
    content: [
      "An unresponsive person requires immediate assessment and appropriate emergency assistance.",
      "Check the scene first.",
      "Check responsiveness and breathing according to your training.",
      "Call for emergency help and provide appropriate care within your training.",
    ],
    remember: "Unresponsiveness is an emergency until proven otherwise.",
    health:
      "Sometimes young people hide symptoms because they fear embarrassment. Encourage friends to seek help from a trusted adult or healthcare professional rather than ignoring serious symptoms.",
    challenge:
      "Why should you check the scene before approaching an unresponsive person?",
    video:
      "https://www.youtube.com/results?search_query=first+aid+unconscious+person",
  },
  {
    id: "head-injury",
    title: "🧠 Head Injury",
    objective:
      "Recognize possible head injuries and understand basic precautions.",
    content: [
      "Head injuries can range from minor to life-threatening.",
      "Possible warning signs include worsening headache, vomiting, confusion, unusual behavior or loss of consciousness.",
      "Seek appropriate medical evaluation when a significant head injury is suspected.",
      "Avoid unnecessary movement when a serious injury is possible.",
    ],
    remember:
      "Head injuries can be serious even when there is little visible damage.",
    health:
      "Protect your brain. Use helmets when appropriate, follow sports rules and never encourage dangerous stunts or challenges for social media content.",
    challenge:
      "Why should a student with a significant head injury be assessed by a healthcare professional?",
    video:
      "https://www.youtube.com/results?search_query=first+aid+head+injury",
  },
  {
    id: "spinal",
    title: "🦴 Suspected Spinal Injury",
    objective:
      "Understand why unnecessary movement can be dangerous after significant trauma.",
    content: [
      "A spinal injury may occur after falls, collisions or other significant trauma.",
      "Do not unnecessarily move a person when a serious spinal injury is suspected.",
      "Keep the scene safe and get trained emergency assistance.",
      "Follow the instructions of qualified responders.",
    ],
    remember: "Protect the spine and avoid unnecessary movement.",
    health:
      "Think before taking risks for entertainment. Rooftop stunts, dangerous jumps, speeding and reckless challenges can cause permanent injuries. Being brave includes knowing when to stop.",
    challenge:
      "After a serious fall, why should you avoid casually moving the injured person?",
    video:
      "https://www.youtube.com/results?search_query=first+aid+spinal+injury",
  },
  {
    id: "eye",
    title: "👁️ Eye Injuries",
    objective:
      "Understand basic first-aid principles for eye injuries.",
    content: [
      "Eye injuries can involve foreign objects, chemicals or trauma.",
      "Do not rub an injured eye.",
      "For chemical exposure, immediate appropriate irrigation and urgent medical advice are important.",
      "Serious eye injuries require medical evaluation.",
    ],
    remember: "Protect the eye and avoid rubbing or pressing on it.",
    health:
      "Protect your eyesight by taking breaks from screens, using appropriate lighting and wearing protective equipment during laboratory or practical activities.",
    challenge: "What should you avoid doing to an injured eye?",
    video:
      "https://www.youtube.com/results?search_query=first+aid+eye+injury",
  },
  {
    id: "nosebleed",
    title: "👃 Nosebleeds",
    objective:
      "Learn the basic first-aid response to a nosebleed.",
    content: [
      "Keep the person calm.",
      "Have them sit upright and lean slightly forward so blood does not run down the throat.",
      "Follow your first-aid training for appropriate pressure.",
      "Seek medical help if bleeding is severe, persistent or follows significant injury.",
    ],
    remember:
      "Keep the person upright and leaning forward rather than backward.",
    health:
      "Dry air, irritation and nose picking can contribute to nosebleeds. Avoid unnecessary irritation and seek medical advice when nosebleeds are frequent or severe.",
    challenge:
      "Why should someone with a nosebleed not simply tilt their head backward?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+nosebleed+first+aid",
  },
  {
    id: "allergy",
    title: "⚠️ Severe Allergic Reaction",
    objective:
      "Recognize a potentially life-threatening allergic reaction.",
    content: [
      "Severe allergic reactions can cause breathing difficulty, swelling, wheezing, dizziness or collapse.",
      "Treat suspected anaphylaxis as a medical emergency.",
      "Help the person use prescribed emergency medication such as an adrenaline auto-injector if available and if you are trained to assist.",
      "Get emergency medical help immediately.",
    ],
    remember:
      "Breathing difficulty and swelling during an allergic reaction can be an emergency.",
    health:
      "Know your allergies and make sure trusted adults know about serious allergies. Never pressure someone to eat or use something they have told you is unsafe for them.",
    challenge:
      "Why is a severe allergic reaction treated as an emergency?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+allergic+reaction+first+aid",
  },
  {
    id: "seizure",
    title: "⚡ Seizures",
    objective:
      "Learn how to protect someone during a seizure.",
    content: [
      "Move dangerous objects away when possible.",
      "Protect the person's head from injury.",
      "Do not restrain the person.",
      "Do not put objects or fingers into their mouth.",
      "Seek emergency assistance when the seizure is prolonged, repeated or otherwise concerning.",
    ],
    remember:
      "Protect — do not restrain or put anything in the mouth.",
    health:
      "Never mock, film or post videos of someone having a seizure. Medical emergencies are private and deserve dignity and compassion.",
    challenge: "What are two things you should NOT do during a seizure?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+seizure+first+aid",
  },
  {
    id: "poisoning",
    title: "☠️ Poisoning",
    objective:
      "Understand basic safety principles when poisoning is suspected.",
    content: [
      "Do not expose yourself to the substance.",
      "Identify the substance if it can be done safely.",
      "Get professional medical or poison-control advice.",
      "Do not induce vomiting unless specifically instructed by an appropriate professional.",
      "Keep packaging or information about the substance available for responders when safe.",
    ],
    remember: "Protect yourself and get expert help rather than guessing.",
    health:
      "Never experiment with unknown chemicals, medicines or substances. Do not take medication prescribed to another person. If you suspect poisoning, tell an adult immediately rather than hiding it.",
    challenge:
      "Why should you not automatically make someone vomit after suspected poisoning?",
    video:
      "https://www.youtube.com/results?search_query=first+aid+poisoning",
  },
  {
    id: "heat",
    title: "☀️ Heat Illness",
    objective:
      "Recognize heat-related illness and understand basic prevention.",
    content: [
      "Heat illness can occur when the body becomes overheated.",
      "Warning signs can include weakness, dizziness, headache, nausea or confusion.",
      "Move the person away from heat and begin appropriate cooling measures.",
      "Severe symptoms such as altered consciousness require urgent medical assistance.",
    ],
    remember:
      "Move away from heat, cool appropriately and seek help for severe symptoms.",
    health:
      "Students in hot environments should pay attention to hydration, appropriate clothing, rest periods and early warning signs of heat illness. Don't compete with friends to see who can tolerate heat the longest.",
    challenge:
      "Why is confusion during heat exposure a serious warning sign?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+heat+illness+first+aid",
  },
  {
    id: "hypothermia",
    title: "❄️ Hypothermia",
    objective:
      "Understand basic first-aid principles for dangerous cold exposure.",
    content: [
      "Hypothermia occurs when body temperature becomes dangerously low.",
      "Move the person away from cold exposure.",
      "Remove wet clothing when appropriate and protect the person from further heat loss.",
      "Severe hypothermia requires urgent medical assistance.",
      "Handle a severely cold person gently.",
    ],
    remember:
      "Prevent further heat loss and seek appropriate medical assistance.",
    health:
      "Looking after your health includes understanding your environment. Dress appropriately for weather conditions and tell someone if you become dangerously cold or unwell.",
    challenge:
      "What is the first environmental problem you should address when someone is severely cold?",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+hypothermia+first+aid",
  },
  {
    id: "first-aid-kit",
    title: "🎒 First-Aid Kit",
    objective:
      "Understand common first-aid equipment and how it supports emergency response.",
    content: [
      "A basic first-aid kit may contain gloves, dressings, bandages, gauze, antiseptic materials and other appropriate supplies.",
      "Equipment should be clean, in date where applicable and stored where club members can access it according to school policy.",
      "Students should learn the purpose of equipment before using it.",
      "Medicine should not be distributed by students unless specifically authorized under school and healthcare policies.",
    ],
    remember: "Know your equipment before an emergency happens.",
    health:
      "A healthy school environment depends on everyone. Good hygiene, clean shared spaces, safe food practices and responsible use of equipment help protect the whole school community.",
    challenge:
      "Choose five items you would want in a school Red Cross Club first-aid kit and explain their purpose.",
    video:
      "https://www.youtube.com/results?search_query=Red+Cross+first+aid+kit",
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    q: "What should you do before entering an emergency scene?",
    options: [
      "Run in immediately",
      "Check whether the scene is safe",
      "Ignore the danger",
      "Take photographs",
    ],
    answer: 1,
  },
  {
    q: "What is an important principle for severe external bleeding?",
    options: [
      "Ignore it",
      "Apply appropriate direct pressure",
      "Make the person run",
      "Give food",
    ],
    answer: 1,
  },
  {
    q: "What should you do during a seizure?",
    options: [
      "Restrain the person",
      "Put something in their mouth",
      "Protect them from nearby hazards",
      "Give them water",
    ],
    answer: 2,
  },
  {
    q: "What is an AED designed to help with?",
    options: ["Broken bones", "Certain cardiac arrests", "Burns", "Nosebleeds"],
    answer: 1,
  },
  {
    q: "What is the REDLINK emergency mindset?",
    options: [
      "Freeze",
      "Run away",
      "Stop, think and act safely",
      "Wait for everyone",
    ],
    answer: 2,
  },
  {
    q: "What should you do if you are not trained to perform a procedure?",
    options: ["Try it anyway", "Guess", "Seek appropriate help", "Ignore the casualty"],
    answer: 2,
  },
  {
    q: "What should you avoid doing to an injured eye?",
    options: [
      "Protecting it",
      "Getting appropriate help",
      "Rubbing it",
      "Following first-aid guidance",
    ],
    answer: 2,
  },
  {
    q: "What is one important purpose of a first-aid kit?",
    options: [
      "Decoration",
      "Provide useful emergency supplies",
      "Store food",
      "Replace professional medical care",
    ],
    answer: 1,
  },
];