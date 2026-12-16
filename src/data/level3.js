export default {
  id: 3,
  name: 'Faith Explorers',
  ages: '11–12 years',
  tagline: 'Understand what you believe, and why it is beautiful.',
  art: 'creed',
  color: '#6a4b96',
  description:
    'The Creed, the Beatitudes, the Holy Spirit, conscience, and the saints — the great landmarks of the Catholic faith.',
  lessons: [
    {
      id: 'l3-1',
      title: 'What We Believe',
      subtitle: 'The Creed, line by line',
      art: 'creed',
      minutes: 8,
      bigIdea: 'The Creed is not a list of ideas. It is a map of the God who loves you.',
      catechism: 'CCC 185–197, 748–810',
      story: {
        title: 'The Old Man and the Creed',
        text: [
          'Every Sunday the parish said the Creed together, and every Sunday Achieng said it without hearing it. It was like a song you know too well.',
          'Then she was asked to help Mzee Paulo, who was losing his sight, follow the words in Mass. She stood beside him and said the Creed slowly, word by word, so he could repeat it.',
          '“I believe in God, the Father almighty…” She paused at “almighty”. Mzee Paulo said, “That means nothing is too big for him. Not even death.”',
          'At “creator of heaven and earth”, he whispered, “He made the stars and he made my mother.”',
          'At “suffered under Pontius Pilate”, his voice shook. “A real man, in a real court, with a real judge. God did not stay safe.”',
          'When they reached “I believe in the resurrection of the body”, Mzee Paulo smiled. “My wife is buried over there,” he said, pointing toward the cemetery. “That word is why I am not afraid.”',
          'Achieng never said the Creed carelessly again. She had heard it for the first time.',
        ],
      },
      teaching: [
        {
          h: 'Why we have a Creed',
          p: 'A creed is a summary of faith. The Apostles’ Creed is the ancient baptismal profession of the Church; the Nicene Creed, which we say at Sunday Mass, was formed by the Councils of Nicaea (325) and Constantinople (381) to defend the truth about Christ and the Trinity.',
        },
        {
          h: 'One God, three Persons',
          p: 'The central mystery of the faith is the Trinity: one God in three Persons — Father, Son and Holy Spirit. They are not three gods, and each Person is fully God. The Catechism calls this “the central mystery of Christian faith and life” (CCC 234).',
        },
        {
          h: 'The structure of the Creed',
          p: 'The Creed has three parts: the first on God the Father and creation, the second on Jesus Christ and our redemption, the third on the Holy Spirit, the Church, the sacraments, and the life to come. It ends with “Amen” — a Hebrew word meaning “yes, I trust this”.',
        },
        {
          h: 'Believing is not blind',
          p: 'Faith is not believing without evidence. It is trusting a Person who has shown himself trustworthy — through creation, through Israel, through Christ, through the Church, and through the witness of the saints. Faith and reason work together (CCC 156–159).',
        },
      ],
      verses: [
        { ref: 'Deuteronomy 6:4', text: 'Hear, O Israel: The Lord is our God, the Lord alone.' },
        { ref: 'Matthew 28:19', text: 'Baptising them in the name of the Father and of the Son and of the Holy Spirit.' },
        { ref: 'John 14:6', text: 'I am the way, and the truth, and the life. No one comes to the Father except through me.' },
        { ref: '1 Peter 3:15', text: 'Always be ready to make your defence to anyone who demands from you an accounting for the hope that is in you.' },
      ],
      application: [
        'Learn the Apostles’ Creed by heart. Say it slowly, and stop at any line you do not understand — then ask about it.',
        'When you say “I believe”, remember it is a personal yes, not just words you repeat because everyone else does.',
        'Write down one question about God you have never asked out loud, and bring it to your catechist.',
        'Read about one Council of the Church (Nicaea, Chalcedon, Trent, Vatican II) to see how the Creed was defended.',
      ],
      qa: [
        { q: 'What is the Creed?', a: 'A summary of the Christian faith, professed at baptism and at Mass, stating what we believe about the Trinity, Christ, the Church and the life to come.' },
        { q: 'What is the Trinity?', a: 'The mystery of one God in three Persons: Father, Son and Holy Spirit — distinct Persons, each fully God, one divine nature.' },
        { q: 'Why do we say “I believe” rather than “we believe”?', a: 'At Mass we say “I believe” because it is a personal profession: each person is answering for their own faith.' },
        { q: 'Does science make faith unnecessary?', a: 'No. Science answers “how”, faith answers “who” and “why”. The Church teaches that truth cannot contradict truth.' },
      ],
      quiz: [
        {
          q: 'What is the central mystery of the Christian faith?',
          options: ['The creation of the world', 'The Holy Trinity', 'The resurrection', 'The Incarnation'],
          answer: 1,
          why: 'CCC 234: the Trinity is the central mystery of Christian faith and life.',
        },
        {
          q: 'How many parts does the Creed have?',
          options: ['Two', 'Three', 'Four', 'Seven'],
          answer: 1,
          why: 'The Creed has three parts: Father and creation, Son and redemption, Spirit, Church and the life to come.',
        },
        {
          q: 'What does “Amen” mean?',
          options: ['Goodbye', 'So be it — I trust this', 'Let us pray', 'Holy'],
          answer: 1,
          why: '“Amen” is a Hebrew word of trust and agreement: yes, I believe and entrust myself to this.',
        },
        {
          q: 'Which Councils gave us the Nicene Creed?',
          options: ['Trent and Vatican II', 'Nicaea and Constantinople', 'Ephesus and Chalcedon', 'Jerusalem and Rome'],
          answer: 1,
          why: 'The Councils of Nicaea (325) and Constantinople (381) gave the Church the Nicene Creed.',
        },
      ],
      prayer:
        'I believe in God, the Father almighty, Creator of heaven and earth; and in Jesus Christ, his only Son, our Lord… I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.',
      saint: { name: 'St. Athanasius', note: 'Feast 2 May. He defended the divinity of Christ when most of the world disagreed with him.' },
    },

    {
      id: 'l3-2',
      title: 'Happy Are You',
      subtitle: 'The Beatitudes',
      art: 'beatitudes',
      minutes: 8,
      bigIdea: 'Jesus does not start with rules. He starts with a blessing.',
      catechism: 'CCC 1716–1729, 2548–2557',
      story: {
        title: 'The Boy Who Was Always Last',
        text: [
          'In the school race, Juma always finished last. He was small and had a crooked leg. Some of the boys laughed at him, and he had learned to laugh first so it would hurt less.',
          'One term a new teacher, Madam Grace, asked the class to write a list of who they thought was happy. The class named the rich boy with the new shoes, the football captain, the girl with the phone.',
          'Madam Grace read out a different list: “Blessed are the poor in spirit. Blessed are those who mourn. Blessed are the meek. Blessed are the merciful. Blessed are the pure in heart. Blessed are the peacemakers.”',
          '“Jesus says happiness is not where we usually look,” she said. “The world says happy are the strong, the loud, the rich. Jesus says happy are those who know they need God.”',
          'That afternoon the class had a small race. Juma came last again, but this time a boy named Mwangi walked beside him the whole way and the class clapped. Juma found he did not need to laugh first. He had been seen.',
        ],
      },
      teaching: [
        {
          h: 'What the Beatitudes are',
          p: 'The Beatitudes are the heart of Jesus’ Sermon on the Mount (Matthew 5:3–12). Each begins “Blessed are…” — not “Do this and you will be rewarded”, but “this is the shape of a life that is already blessed”. They describe the Christian’s character.',
        },
        {
          h: 'The eight blessings',
          p: 'Blessed are the poor in spirit, those who mourn, the meek, those who hunger and thirst for justice, the merciful, the clean of heart, the peacemakers, and those persecuted for righteousness. Together they describe Jesus himself, and they are the portrait of his followers.',
        },
        {
          h: 'Not weakness, but freedom',
          p: '“Poor in spirit” does not mean miserable or useless. It means knowing that everything is a gift, that I cannot save myself, that I need God. “Meek” does not mean weak; it means having power under control, like a strong horse that is gentle.',
        },
        {
          h: 'A promise, not a bribe',
          p: 'Each beatitude carries a promise: theirs is the kingdom, they will be comforted, they will inherit the land, they will be satisfied, they will receive mercy, they will see God, they will be called children of God. The reward is not a prize — it is God himself (CCC 1720).',
        },
      ],
      verses: [
        { ref: 'Matthew 5:3–4', text: 'Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they will be comforted.' },
        { ref: 'Matthew 5:7–9', text: 'Blessed are the merciful, for they will receive mercy. Blessed are the pure in heart, for they will see God. Blessed are the peacemakers, for they will be called children of God.' },
        { ref: 'Micah 6:8', text: 'What does the Lord require of you but to do justice, and to love kindness, and to walk humbly with your God?' },
        { ref: 'Luke 6:20', text: 'Blessed are you who are poor, for yours is the kingdom of God.' },
      ],
      application: [
        'Pick one beatitude each week and try to live it on purpose. Start with “merciful”.',
        'When someone is being left out, be a peacemaker: walk beside them.',
        'Practise “poor in spirit”: once a week, thank God for something you did not earn.',
        'Notice the difference between the world’s idea of happiness and Jesus’ idea, and write down where you are tempted to follow the wrong one.',
      ],
      qa: [
        { q: 'Where do we find the Beatitudes?', a: 'In Matthew 5:3–12, at the beginning of the Sermon on the Mount. Luke also gives a shorter version (Luke 6:20–26).' },
        { q: 'What does “poor in spirit” mean?', a: 'It means recognising that everything we have is a gift, and that we depend completely on God. It is the opposite of pride.' },
        { q: 'Are the Beatitudes commands?', a: 'They are invitations and promises. They describe the blessed life that Jesus gives, and they call us to let him shape our character.' },
        { q: 'Which beatitude is hardest for teenagers?', a: 'Many find “pure in heart” and “meek” hardest, because the culture rewards showing off, gossip and revenge. Each beatitude is learned slowly, with grace.' },
      ],
      quiz: [
        {
          q: 'Where are the Beatitudes found?',
          options: ['The Sermon on the Mount (Matthew 5)', 'The Last Supper', 'The Book of Psalms', 'The Letter to the Romans'],
          answer: 0,
          why: 'The Beatitudes open the Sermon on the Mount in Matthew 5:3–12.',
        },
        {
          q: 'What does “poor in spirit” mean?',
          options: ['Having no money', 'Knowing that everything is a gift and we need God', 'Being sad', 'Being uneducated'],
          answer: 1,
          why: 'Poverty of spirit is humility — recognising our total dependence on God.',
        },
        {
          q: 'What is promised to the merciful?',
          options: ['They will be rich', 'They will receive mercy', 'They will be famous', 'They will be leaders'],
          answer: 1,
          why: 'Matthew 5:7 — the merciful receive mercy.',
        },
        {
          q: 'What is the ultimate reward of the Beatitudes?',
          options: ['Money and comfort', 'God himself', 'Long life', 'Respect from others'],
          answer: 1,
          why: 'CCC 1720: the reward of the Beatitudes is God himself — the vision of God in eternal life.',
        },
      ],
      prayer:
        'Lord Jesus, make my heart like yours: humble, merciful, pure and brave. Teach me to find my happiness in you and not in what others think of me. Amen.',
      saint: { name: 'Blessed Carlo Acutis', note: 'Feast 12 October. A teenager who used computers to spread the faith and said, “We are all born as originals, but many die as photocopies.”' },
    },

    {
      id: 'l3-3',
      title: 'The Holy Spirit at Pentecost',
      subtitle: 'The fire that started the Church',
      art: 'pentecost',
      minutes: 7,
      bigIdea: 'The Holy Spirit is not an idea. He is the power of God living in you.',
      catechism: 'CCC 683–747, 731–741',
      story: {
        title: 'The Room That Was Locked',
        text: [
          'The night after the funeral, the youth group met in the parish hall. Nobody wanted to speak. The death of their chaplain had shaken them.',
          'After a long silence, a girl named Wanjiru said, “I don’t know how to pray anymore.” Others nodded.',
          'Then an old woman from the jumuiya, Mama Sofia, asked to read. She read from the Acts of the Apostles: “When the day of Pentecost had come, they were all together in one place… and they were all filled with the Holy Spirit.”',
          '“Do you know where they were?” she asked. “Locked in a room. Afraid. They had seen their friend die. They did not know what to do. And the Spirit came into that locked room.”',
          'She closed the Bible. “You are in a locked room tonight. You do not need to be strong to receive the Spirit. You only need to be there.”',
          'They prayed, badly and honestly. Nobody saw fire. But something loosened. The room did not feel empty any more.',
        ],
      },
      teaching: [
        {
          h: 'Who the Holy Spirit is',
          p: 'The Holy Spirit is the third Person of the Trinity, true God with the Father and the Son. He is not a force or a feeling; he is a Person, the love between the Father and the Son, given to us.',
        },
        {
          h: 'Pentecost',
          p: 'Fifty days after Easter, the Spirit came upon the disciples in the form of wind and fire. They spoke in many languages and 3,000 people were baptised that day (Acts 2:1–41). Pentecost is often called the birthday of the Church.',
        },
        {
          h: 'The seven gifts',
          p: 'Confirmation strengthens us with seven gifts of the Holy Spirit: wisdom, understanding, counsel, fortitude, knowledge, piety, and fear of the Lord (Isaiah 11:2–3). They are not decorations; they are equipment for a Christian life.',
        },
        {
          h: 'The fruits',
          p: 'Where the Spirit lives, he produces fruit: love, joy, peace, patience, kindness, generosity, faithfulness, gentleness and self-control (Galatians 5:22–23). If those are growing in you, the Spirit is at work.',
        },
      ],
      verses: [
        { ref: 'Acts 2:4', text: 'All of them were filled with the Holy Spirit and began to speak in other languages, as the Spirit gave them ability.' },
        { ref: 'John 14:26', text: 'The Advocate, the Holy Spirit, whom the Father will send in my name, will teach you everything.' },
        { ref: 'Galatians 5:22–23', text: 'The fruit of the Spirit is love, joy, peace, patience, kindness, generosity, faithfulness, gentleness, and self-control.' },
        { ref: '1 Corinthians 12:7', text: 'To each is given the manifestation of the Spirit for the common good.' },
      ],
      application: [
        'Pray “Come, Holy Spirit” each morning before school, especially before tests or difficult conversations.',
        'Before Confirmation, choose a sponsor who actually practises the faith — not just a relative.',
        'Watch for the fruits: which one is growing in you? Which one needs work?',
        'Use your gifts for others. If you can sing, teach, organise, or listen well, that is for the community, not for your ego.',
      ],
      qa: [
        { q: 'Who is the Holy Spirit?', a: 'The third Person of the Trinity, true God with the Father and the Son, who sanctifies the Church and lives in the hearts of believers.' },
        { q: 'What happened at Pentecost?', a: 'The Holy Spirit descended on the disciples in wind and fire; they preached boldly, and about three thousand were baptised.' },
        { q: 'What are the seven gifts of the Holy Spirit?', a: 'Wisdom, understanding, counsel, fortitude, knowledge, piety, and fear of the Lord.' },
        { q: 'What are the fruits of the Holy Spirit?', a: 'Love, joy, peace, patience, kindness, generosity, faithfulness, gentleness and self-control (Galatians 5:22–23).' },
      ],
      quiz: [
        {
          q: 'What is Pentecost often called?',
          options: ['The birthday of the Church', 'The feast of the cross', 'The day of the law', 'The new year'],
          answer: 0,
          why: 'At Pentecost the Spirit came upon the disciples and the Church was born for mission.',
        },
        {
          q: 'Which is a gift of the Holy Spirit?',
          options: ['Wealth', 'Fortitude', 'Popularity', 'Speed'],
          answer: 1,
          why: 'The seven gifts are wisdom, understanding, counsel, fortitude, knowledge, piety and fear of the Lord.',
        },
        {
          q: 'Which is a fruit of the Holy Spirit?',
          options: ['Self-control', 'Competition', 'Ambition', 'Independence'],
          answer: 0,
          why: 'Galatians 5:22–23 lists self-control among the fruits of the Spirit.',
        },
        {
          q: 'How did the Spirit appear at Pentecost?',
          options: ['As a storm and a stone', 'As wind and fire', 'As a rainbow', 'As a cloud only'],
          answer: 1,
          why: 'Acts 2 describes a sound like a rushing wind and tongues of fire.',
        },
      ],
      prayer:
        'Come, Holy Spirit, fill the hearts of your faithful and kindle in them the fire of your love. Send forth your Spirit and they shall be created, and you shall renew the face of the earth. Amen.',
      saint: { name: 'St. Philip Neri', note: 'Feast 26 May. Known as the joyful saint, he taught that a sad saint is a bad saint.' },
    },

    {
      id: 'l3-4',
      title: 'Conscience: God’s Voice in Your Heart',
      subtitle: 'Forming a conscience that is truly free',
      art: 'conscience',
      minutes: 8,
      bigIdea: 'Conscience is not a feeling. It is a judgement you must form.',
      catechism: 'CCC 1776–1802, 1730–1748',
      story: {
        title: 'The Phone in the Desk',
        text: [
          'During an exam, a phone buzzed in the desk beside Zawadi. The boy next to her, Kelvin, had hidden it there. He whispered, “Just pass it to me when the teacher looks away. Nobody will know.”',
          'Zawadi felt her stomach tighten. She had not studied enough. The answers were on that phone.',
          '“Nobody will know,” he said again.',
          'She thought: my parents would be proud of a good mark. My teacher would be pleased. Kelvin would like me. Nobody would know.',
          'But somebody would know. She would know. And she had begun to learn, in catechism, that conscience is not the loudest voice in the room. It is the quiet one that keeps speaking after everyone else has gone home.',
          'She whispered, “No.” Kelvin was angry. She failed that exam by four marks. But she walked home with a strange lightness, the way you feel after putting down something heavy.',
        ],
      },
      teaching: [
        {
          h: 'What conscience is',
          p: 'Conscience is the judgement of reason by which a person recognises the moral quality of an act about to be done, and is drawn to do good and avoid evil (CCC 1778). It is not a feeling, an opinion, or what your friends think. It is a judgement — and it can be wrong.',
        },
        {
          h: 'Conscience must be formed',
          p: 'A conscience is not automatic. It must be educated by Scripture, the teaching of the Church, prayer, good advice, and honest self-examination (CCC 1783–1785). A poorly formed conscience can call evil good. That is why we learn the faith.',
        },
        {
          h: 'Freedom and responsibility',
          p: 'God gives us free will, and with it real responsibility. Freedom is not “doing whatever I want”; it is the capacity to choose the good. Sin wounds freedom, and repeated sin can make us slaves of habit (CCC 1733, 1739).',
        },
        {
          h: 'Never act against conscience',
          p: 'A person must never act against their conscience, even if it is mistaken — but they also have a duty to correct an ignorant conscience (CCC 1790, 1801). The goal is a conscience that is both informed and free.',
        },
      ],
      verses: [
        { ref: 'Romans 2:15', text: 'They show that what the law requires is written on their hearts, while their conscience also bears witness.' },
        { ref: '1 Timothy 1:19', text: 'I urge you… to hold on to the faith and a good conscience.' },
        { ref: 'John 8:32', text: 'You will know the truth, and the truth will make you free.' },
        { ref: 'Galatians 5:1', text: 'For freedom Christ has set us free. Stand firm, therefore, and do not submit again to a yoke of slavery.' },
      ],
      application: [
        'Do a nightly examen: Where did I say yes to God today? Where did I say no?',
        'Before a hard choice, ask four questions: Is it true? Is it fair? Does it build or damage? Would I be ashamed if Jesus saw me do it? (He does.)',
        'When your friends pressure you, practise one sentence in advance: “No, I’m not doing that.” Short answers are strongest.',
        'Read the Ten Commandments and the Beatitudes as a mirror, not a checklist.',
      ],
      qa: [
        { q: 'What is conscience?', a: 'A judgement of reason by which we recognise the moral quality of an act and are drawn to choose good and avoid evil.' },
        { q: 'Can conscience be wrong?', a: 'Yes. That is why it must be formed by Scripture, Church teaching, prayer and good counsel.' },
        { q: 'What is freedom?', a: 'The God-given power to choose the good. It is not the absence of limits but the ability to love rightly.' },
        { q: 'What should I do if I am unsure whether something is a sin?', a: 'Ask a priest, a catechist, or a wise Catholic adult. A sincere person has a duty to seek the truth.' },
      ],
      quiz: [
        {
          q: 'What is conscience?',
          options: ['A feeling that can never be wrong', 'A judgement of reason about right and wrong', 'What your friends decide', 'A list of rules'],
          answer: 1,
          why: 'Conscience is a judgement of reason (CCC 1778), and it must be formed.',
        },
        {
          q: 'How is a conscience formed?',
          options: ['By watching trends', 'By Scripture, Church teaching, prayer and good advice', 'By instinct alone', 'By following the crowd'],
          answer: 1,
          why: 'CCC 1783–1785: conscience is educated through Scripture, the Church’s teaching, prayer and wise counsel.',
        },
        {
          q: 'What is true freedom?',
          options: ['Doing whatever I feel', 'Having no rules', 'The power to choose the good', 'Never being told no'],
          answer: 2,
          why: 'Freedom is the capacity to choose and love the good; sin enslaves, grace frees.',
        },
        {
          q: 'May a person act against their conscience?',
          options: ['Yes, if everyone else does', 'Never, but they must form it correctly', 'Only in an emergency', 'Only if a priest allows it'],
          answer: 1,
          why: 'A person must follow conscience, and is obliged to form it properly (CCC 1790, 1801).',
        },
      ],
      prayer:
        'Lord, give me a clean heart and a clear mind. When I am tempted to lie, to cheat, or to hide, give me the courage to say no. Form my conscience by your truth. Amen.',
      saint: { name: 'St. Maria Goretti', note: 'Feast 6 July. At twelve she chose purity and forgiveness, and forgave her attacker before she died.' },
    },

    {
      id: 'l3-5',
      title: 'Heroes of Faith: The Saints',
      subtitle: 'The communion of saints',
      art: 'saints',
      minutes: 7,
      bigIdea: 'You are not the first person to try to follow Jesus.',
      catechism: 'CCC 946–962, 2683–2696',
      story: {
        title: 'The Name She Chose',
        text: [
          'For her Confirmation, Cynthia had to choose a saint’s name. Her friends chose Agnes, Cecilia, Michael — names they liked. Cynthia could not decide.',
          'Her aunt, a nurse, took her to the hospital where she worked. They visited a young woman, Grace, who was dying of an illness and had no family. Grace asked Cynthia to read to her. Cynthia read the psalms badly, stumbling over the words. Grace held her hand and said, “Read again.”',
          'Afterwards the aunt said, “That woman has nothing. No money, no family, no cure. And she prays for other people every day. She is a saint, you know. Not the kind on the wall. The kind in the bed.”',
          'Cynthia chose the name “Grace”. Not because it was pretty, but because she had seen it.',
          'The Catechism says the saints are not a distant gallery of statues. They are the family we belong to — some already home, some still walking. And every one of them was once a teenager who had to decide.',
        ],
      },
      teaching: [
        {
          h: 'What a saint is',
          p: 'A saint is a person who is in heaven with God. The Church also calls all baptised people “saints” because we are made holy in Christ. When the Church canonises someone, she declares with certainty that the person is with God and can be publicly venerated.',
        },
        {
          h: 'The communion of saints',
          p: 'We believe in the communion of saints: the Church on earth, the Church in purgatory being purified, and the Church in heaven are one family in Christ (CCC 954–959). Death does not break the bond of prayer.',
        },
        {
          h: 'Why we ask saints to pray',
          p: 'We ask the saints to pray for us exactly as we ask a friend: “Please pray for me.” They do not take the place of Jesus. They intercede before him. This is the faith of the Church from the earliest centuries.',
        },
        {
          h: 'Saints are not born; they are made',
          p: 'Most saints were not extraordinary. They were ordinary people who loved God with their ordinary days. St. Josemaría said the saint is the one who does ordinary things extraordinarily well. Holiness is not reserved for a special type of person.',
        },
      ],
      verses: [
        { ref: 'Hebrews 12:1', text: 'Since we are surrounded by so great a cloud of witnesses, let us also lay aside every weight and run with perseverance the race that is set before us.' },
        { ref: '1 Corinthians 1:2', text: 'To the church of God that is in Corinth, to those sanctified in Christ Jesus, called to be saints.' },
        { ref: 'Revelation 7:9', text: 'There was a great multitude that no one could count, from every nation, from all tribes and peoples and languages, standing before the throne.' },
        { ref: 'Matthew 5:48', text: 'Be perfect, therefore, as your heavenly Father is perfect.' },
      ],
      application: [
        'Choose a patron saint for Confirmation whom you actually want to imitate, not just a name you like.',
        'Learn the story of one young saint: Maria Goretti, Dominic Savio, Carlo Acutis, or the Ugandan martyrs.',
        'Ask your patron saint to pray for you each day, especially in temptation.',
        'Look for holiness in ordinary people around you: a faithful grandmother, a hardworking father, a generous teacher.',
      ],
      qa: [
        { q: 'What is a saint?', a: 'A person who is in heaven with God. The Church also calls all the baptised “saints” because we are made holy in Christ.' },
        { q: 'What is the communion of saints?', a: 'The unity of all members of Christ — on earth, in purgatory, and in heaven — who share one life in him and can pray for one another.' },
        { q: 'Do Catholics pray to saints instead of Jesus?', a: 'No. We ask the saints to pray for us, as we ask friends. All grace comes from God through Christ alone.' },
        { q: 'Do I have to be perfect to be a saint?', a: 'No. You have to keep getting up. Saints were sinners who trusted in God’s mercy and kept going.' },
      ],
      quiz: [
        {
          q: 'What is the communion of saints?',
          options: ['A group of perfect people', 'The unity of the Church on earth, in purgatory and in heaven', 'A church committee', 'Only the canonised saints'],
          answer: 1,
          why: 'CCC 954–959: all members of Christ, living and dead, form one family in him.',
        },
        {
          q: 'Why do Catholics ask saints to pray for them?',
          options: ['Because saints are gods', 'Because they intercede for us, like friends', 'Because Jesus is too busy', 'Because it is a requirement'],
          answer: 1,
          why: 'Saints are creatures who pray to God for us; all power to save belongs to Christ alone.',
        },
        {
          q: 'Which young saint used the internet to share the faith?',
          options: ['Blessed Carlo Acutis', 'St. Augustine', 'St. Thomas Aquinas', 'St. Benedict'],
          answer: 0,
          why: 'Carlo Acutis (1991–2006) catalogued Eucharistic miracles online and was beatified in 2020.',
        },
        {
          q: 'What does Hebrews 12:1 call the saints?',
          options: ['A distant army', 'A great cloud of witnesses', 'A hidden treasure', 'A small remnant'],
          answer: 1,
          why: 'The image is of spectators cheering us on as we run the race of faith.',
        },
      ],
      prayer:
        'All you saints of God, pray for us. Help us to follow Jesus with courage, to love without counting the cost, and to keep getting up when we fall. Amen.',
      saint: { name: 'St. Dominic Savio', note: 'Feast 6 May. A student of St. John Bosco who died at fifteen, known for his cheerfulness and care for his friends.' },
    },
  ],
};
