export default {
  id: 2,
  name: 'Young Disciples',
  ages: '10–11 years',
  tagline: 'Learn the rules of love and the gifts of grace.',
  art: 'sacraments',
  color: '#c98f3c',
  description:
    'The Ten Commandments as a path of freedom, the seven sacraments, the Mass, the joy of forgiveness, and Mary as our mother.',
  lessons: [
    {
      id: 'l2-1',
      title: 'The Ten Commandments: Rules of Love',
      subtitle: 'Freedom, not a cage',
      art: 'commandments',
      minutes: 7,
      bigIdea: 'God’s law is not a fence to keep you in. It is a map to keep you free.',
      catechism: 'CCC 2052–2082',
      story: {
        title: 'The Bridge With No Rails',
        text: [
          'The new footbridge over the river had rails on both sides. Mwangi complained. “The rails spoil the view. Why can’t we just walk on the bridge without them?”',
          'His uncle, an engineer, laughed. “Because the rails are the reason you can enjoy the view. Without them, you would be crawling on your belly, terrified. The rails are not against you. They are for you.”',
          'On Sunday the reading was from Exodus: the Ten Commandments given to Moses on the mountain. Mwangi listened differently this time.',
          'After Mass he asked the catechist, “Are the commandments like the bridge rails?”',
          '“That is a good picture,” she said. “God made us. He knows how we work. The commandments are not his attempt to spoil our fun — they are the shape of a life that does not fall off the bridge. Look at them: the first three teach us to love God, the last seven teach us to love people. That is all they are. Love, written down.”',
          'Mwangi thought about the rails all the way home. He decided he would stop seeing rules as enemies.',
        ],
      },
      teaching: [
        {
          h: 'Where the commandments come from',
          p: 'God gave the Ten Commandments to Moses on Mount Sinai after freeing Israel from slavery in Egypt (Exodus 20:1–17). He begins by reminding them who he is: “I am the Lord your God, who brought you out of the land of Egypt.” The law comes from the one who saved them — it is the response of a free people to a loving God.',
        },
        {
          h: 'Two tablets, one love',
          p: 'The first three commandments concern our relationship with God (no other gods, no misuse of his name, keep holy the Sabbath). The other seven concern our neighbours (honour parents, do not kill, do not commit adultery, do not steal, do not lie, do not covet). Jesus summed them up: love God with all your heart, and love your neighbour as yourself (Matthew 22:37–40).',
        },
        {
          h: 'Why freedom needs law',
          p: 'The Catechism says the commandments “prescribe a way of life” that leads to happiness and protect us from what enslaves us (CCC 2057). Real freedom is not doing whatever you feel; it is the power to choose what is truly good. A person who cannot say no to anger, gossip, or greed is not free.',
        },
        {
          h: 'The Sabbath',
          p: 'The third commandment asks us to keep holy the Lord’s Day. For Christians, Sunday is the day of the Resurrection. We rest, worship, and let our families breathe. Sunday is not a day for extra chores — it is a day for God and people.',
        },
      ],
      verses: [
        { ref: 'Exodus 20:1–2', text: 'Then God spoke all these words: I am the Lord your God, who brought you out of the land of Egypt, out of the house of slavery.' },
        { ref: 'Matthew 22:37–39', text: 'You shall love the Lord your God with all your heart… You shall love your neighbour as yourself.' },
        { ref: 'Psalm 119:105', text: 'Your word is a lamp to my feet and a light to my path.' },
        { ref: 'John 14:15', text: 'If you love me, you will keep my commandments.' },
      ],
      application: [
        'Learn the Ten Commandments by heart in a way you can say simply, in your own words.',
        'Before you act, ask: does this love God, and does this love the person in front of me?',
        'Plan your Sunday: which part of it will be given to God and to your family?',
        'When a rule at home or school feels annoying, ask whether it protects something good.',
      ],
      qa: [
        { q: 'Why did God give the Ten Commandments?', a: 'Out of love, to teach his freed people how to live happily and avoid what harms them. They are a covenant of love, not a list of punishments.' },
        { q: 'Which commandments concern God?', a: 'The first three: no other gods, do not take his name in vain, keep holy the Sabbath.' },
        { q: 'Which commandments concern our neighbour?', a: 'The other seven: honour your parents, do not kill, do not commit adultery, do not steal, do not bear false witness, do not covet your neighbour’s wife, do not covet their goods.' },
        { q: 'Are the commandments still binding for Christians?', a: 'Yes. Jesus did not abolish them but fulfilled them, and he gave them a new depth — even anger can be a kind of killing (Matthew 5:21–22).' },
      ],
      quiz: [
        {
          q: 'How many commandments concern our relationship with God?',
          options: ['One', 'Two', 'Three', 'Five'],
          answer: 2,
          why: 'The first three commandments teach us to love God: no other gods, his name, and the Sabbath.',
        },
        {
          q: 'How did Jesus summarise the law?',
          options: ['Love God and love your neighbour', 'Follow every rule exactly', 'Pray all day', 'Give away everything'],
          answer: 0,
          why: 'Matthew 22:37–40: the whole law hangs on love of God and love of neighbour.',
        },
        {
          q: 'What is the Sabbath for Christians?',
          options: ['A day of work', 'Sunday, the day of the Resurrection', 'A day to shop', 'Saturday only'],
          answer: 1,
          why: 'Christians keep holy the Lord’s Day, Sunday, because Christ rose on the first day of the week.',
        },
        {
          q: 'What does the Catechism say the commandments do?',
          options: ['Take away our freedom', 'Prescribe a way of life that leads to happiness', 'Only apply to priests', 'Were replaced by Jesus'],
          answer: 1,
          why: 'CCC 2057: the commandments teach us the way of life that leads to freedom and joy.',
        },
      ],
      prayer:
        'Lord, thank you for your law of love. Write your commandments on my heart, and teach me to see them as the rails that keep me safe. Amen.',
      saint: { name: 'St. Thomas More', note: 'Feast 22 June. He kept his conscience faithful to God even when the king demanded otherwise.' },
    },

    {
      id: 'l2-2',
      title: 'Seven Gifts of Jesus',
      subtitle: 'The sacraments of the Church',
      art: 'sacraments',
      minutes: 7,
      bigIdea: 'A sacrament is not a symbol. It is an encounter.',
      catechism: 'CCC 1113–1134, 1210–1666',
      story: {
        title: 'The Hand on the Shoulder',
        text: [
          'The catechism class was preparing for First Holy Communion. The teacher asked, “What is a sacrament?” and everyone said, “An outward sign of inward grace.” The words were correct and completely flat.',
          'So the teacher did something strange. She asked each child to name the day they felt most loved. Tatu said the day her mother held her after she failed an exam. Kiptoo said the day his father came to the school gate with a new shoe after his had broken.',
          '“Notice,” the teacher said, “nobody remembers a lesson. They remember a touch, a gift, a presence. God knows we are made of body and spirit, so he does not only speak to our minds. He gives us signs we can touch: water, oil, bread, wine, hands. A sacrament is God’s hand on your shoulder.”',
          'At the next Mass Tatu watched the priest’s hands break the host. It was not a symbol of something far away. It was Jesus himself, close enough to touch.',
        ],
      },
      teaching: [
        {
          h: 'What a sacrament is',
          p: 'A sacrament is an outward sign of inward grace, instituted by Christ and entrusted to the Church, by which divine life is given to us (CCC 1131). Every sacrament has a visible sign (water, bread, oil, words, hands) and an invisible gift (grace).',
        },
        {
          h: 'The seven sacraments',
          p: 'The Church celebrates seven: Baptism, Confirmation, Eucharist, Penance (Reconciliation), Anointing of the Sick, Holy Orders, and Matrimony. They group into three families: sacraments of initiation (Baptism, Confirmation, Eucharist), of healing (Penance, Anointing), and of service (Holy Orders, Matrimony).',
        },
        {
          h: 'Christ is at work',
          p: 'The Catechism insists that the sacraments work because Christ acts in them, not because the priest is holy (CCC 1128). A priest’s personal weakness does not empty the sacrament. The grace is real because Jesus is the true minister of every sacrament.',
        },
        {
          h: 'Grace is not magic',
          p: 'The sacraments give grace, but they need our cooperation. They are not spells. If you receive the Eucharist while thinking only of your phone, you still receive Jesus — but the fruit depends on your openness, faith, and love. This is why preparation and attention matter.',
        },
      ],
      verses: [
        { ref: 'John 6:53', text: 'Very truly, I tell you, unless you eat the flesh of the Son of Man and drink his blood, you have no life in you.' },
        { ref: 'Acts 2:38', text: 'Repent, and be baptised every one of you in the name of Jesus Christ.' },
        { ref: 'James 5:14', text: 'Are any among you sick? They should call for the elders of the church and have them pray over them, anointing them with oil.' },
        { ref: '1 Corinthians 11:23–24', text: 'The Lord Jesus… took a loaf of bread, and when he had given thanks, he broke it and said, “This is my body that is for you.”' },
      ],
      application: [
        'Choose one sacrament to prepare for well — read about it, ask a catechist, and pray about it.',
        'When you receive the Eucharist, arrive a few minutes early and speak to Jesus before Mass.',
        'If you are sick, do not be afraid to ask for the Anointing of the Sick. It is a sacrament of strength, not a sign of defeat.',
        'Remember the sacraments you have received: Baptism, Confirmation, Eucharist. They are your strength in temptation.',
      ],
      qa: [
        { q: 'What is a sacrament?', a: 'An outward sign of inward grace, instituted by Christ and entrusted to the Church, through which divine life is given to us.' },
        { q: 'Name the seven sacraments.', a: 'Baptism, Confirmation, Eucharist, Penance, Anointing of the Sick, Holy Orders, and Matrimony.' },
        { q: 'Which are the sacraments of initiation?', a: 'Baptism, Confirmation and Eucharist. Together they bring a person into the full life of the Church.' },
        { q: 'Does a priest’s sinfulness invalidate a sacrament?', a: 'No. Christ is the one acting in the sacrament. The priest’s personal holiness affects him, not the gift Christ gives.' },
      ],
      quiz: [
        {
          q: 'Which sacrament is the “source and summit” of the Christian life?',
          options: ['Baptism', 'Eucharist', 'Matrimony', 'Anointing of the Sick'],
          answer: 1,
          why: 'The Eucharist is the source and summit of the whole Christian life (CCC 1324).',
        },
        {
          q: 'Which pair are sacraments of healing?',
          options: ['Baptism and Confirmation', 'Penance and Anointing of the Sick', 'Eucharist and Matrimony', 'Holy Orders and Baptism'],
          answer: 1,
          why: 'Penance and Anointing of the Sick heal the wounds of sin and sickness.',
        },
        {
          q: 'Who is the true minister of every sacrament?',
          options: ['The priest alone', 'Jesus Christ', 'The congregation', 'The pope'],
          answer: 1,
          why: 'CCC 1128: Christ acts in the sacraments; the ordained minister is his instrument.',
        },
        {
          q: 'What is required from us for the sacraments to bear fruit?',
          options: ['Money', 'Faith and openness to grace', 'A perfect life', 'A special building'],
          answer: 1,
          why: 'Grace is a gift, but its fruit grows where there is faith, preparation and love.',
        },
      ],
      prayer:
        'Jesus, thank you for giving me your own life in the sacraments. Open my heart when I receive you, so that your grace does not fall on hard ground. Amen.',
      saint: { name: 'St. Catherine of Siena', note: 'Feast 29 April. She said that the sacraments are the channels through which Christ’s blood flows to us.' },
    },

    {
      id: 'l2-3',
      title: 'The Mass: Meeting Jesus at the Table',
      subtitle: 'The liturgy and the real presence',
      art: 'mass',
      minutes: 7,
      bigIdea: 'At Mass, heaven and earth meet, and the sacrifice of the cross becomes present.',
      catechism: 'CCC 1322–1419, 1066–1112',
      story: {
        title: 'The Visitor Who Stayed',
        text: [
          'Otieno used to count the ceiling boards during Mass. There were one hundred and eighty-six.',
          'Then his jumuiya visited a home for the elderly. He met Mzee Daniel, who had not been able to walk for years and was brought to church once a month by the youth.',
          '“Do you get bored in church?” Otieno asked.',
          'Mzee Daniel laughed. “My boy, when I was your age I was bored too. I thought the priest was talking to the wall. Then I learned something: the same Jesus who walked in Galilee is on that altar. If the President entered your classroom, would you count ceiling boards?”',
          '“But you can’t see him,” said Otieno.',
          '“I can’t see the air I breathe either,” said Mzee Daniel. “But without it I die. Faith is not closing your eyes. It is opening them properly.”',
          'The next Sunday Otieno tried something new. At the Consecration he looked at the host and said quietly, “You are here.” For the first time, Mass felt less like a meeting about God and more like a meeting with him.',
        ],
      },
      teaching: [
        {
          h: 'The two parts of the Mass',
          p: 'The Mass has two great parts: the Liturgy of the Word (readings, psalm, Gospel, homily, Creed, intercessions) and the Liturgy of the Eucharist (offertory, consecration, communion). They form one single act of worship (CCC 1346).',
        },
        {
          h: 'What happens at the consecration',
          p: 'At the words of Christ, the bread and wine become the Body and Blood of Christ. The appearance remains — taste, shape, colour — but the reality changes. The Church calls this transubstantiation (CCC 1375). This is not a symbol; it is the Lord himself.',
        },
        {
          h: 'The same sacrifice',
          p: 'The Mass makes present the one sacrifice of the cross. It is not a repetition, as if Jesus needed to die again. It is the same offering, made accessible to us across time (CCC 1366).',
        },
        {
          h: 'We are sent',
          p: 'At the end of Mass we are told, “Go in peace, glorifying the Lord by your life.” The Mass does not end at the door; it continues in how we live. The Greek word for this is leitourgia — the public work of the people. Our whole life can become worship.',
        },
      ],
      verses: [
        { ref: 'Luke 22:19', text: 'Then he took a loaf of bread, and when he had given thanks, he broke it and gave it to them, saying, “This is my body, which is given for you.”' },
        { ref: 'John 6:51', text: 'I am the living bread that came down from heaven. Whoever eats of this bread will live forever.' },
        { ref: '1 Corinthians 11:26', text: 'As often as you eat this bread and drink the cup, you proclaim the Lord’s death until he comes.' },
        { ref: 'Hebrews 10:12', text: 'When Christ had offered for all time a single sacrifice for sins, he sat down at the right hand of God.' },
      ],
      application: [
        'Prepare for Mass the night before: read the Sunday readings or look up the Gospel on the app’s calendar.',
        'Arrive early and spend two minutes in silence. Do not rush in at the last minute.',
        'At the Consecration, say silently: “My Lord and my God.”',
        'After Mass, do one concrete act of service that carries the Mass into your week.',
      ],
      qa: [
        { q: 'What are the two main parts of the Mass?', a: 'The Liturgy of the Word and the Liturgy of the Eucharist. Together they are one act of worship.' },
        { q: 'Is the Eucharist a symbol of Jesus’ body?', a: 'No. It is truly, really and substantially the Body and Blood of Christ. The appearances remain bread and wine; the reality is the Lord.' },
        { q: 'Is the Mass a new sacrifice?', a: 'No. It makes present the one sacrifice of the cross. Christ is not sacrificed again; the same offering is made present to us.' },
        { q: 'Why should we go to Mass every Sunday?', a: 'Because the Eucharist is the source and summit of the Christian life, and the Lord’s Day is when the Church gathers to receive him and be made one body.' },
      ],
      quiz: [
        {
          q: 'What are the two main parts of the Mass?',
          options: ['Singing and preaching', 'The Liturgy of the Word and the Liturgy of the Eucharist', 'Offertory and blessing', 'Entrance and exit'],
          answer: 1,
          why: 'The Mass has two parts which form one act of worship: Word and Eucharist.',
        },
        {
          q: 'What is transubstantiation?',
          options: ['The bread changing shape', 'The change of the whole substance of bread and wine into Christ’s body and blood', 'A prayer before communion', 'The blessing of the altar'],
          answer: 1,
          why: 'The appearances remain, but the reality becomes the Body and Blood of Christ (CCC 1375).',
        },
        {
          q: 'How does the Mass relate to the cross?',
          options: ['It repeats the sacrifice.', 'It replaces the cross.', 'It makes the one sacrifice of the cross present.', 'It is only a memory.'],
          answer: 2,
          why: 'CCC 1366: the Mass makes present the one and same sacrifice of the cross.',
        },
        {
          q: 'What does “Go in peace” send us to do?',
          options: ['Go home quickly', 'Live the Mass in daily life', 'Come back tomorrow', 'Nothing in particular'],
          answer: 1,
          why: 'The dismissal sends us to glorify God by our lives — worship continues in service.',
        },
      ],
      prayer:
        'Lord Jesus, you are truly present in the Eucharist. Increase my faith, so that I may never receive you carelessly. Make my whole life a offering of praise. Amen.',
      saint: { name: 'St. Tarcisius', note: 'Feast 15 August. A young boy of Rome who died protecting the Blessed Sacrament he was carrying to prisoners.' },
    },

    {
      id: 'l2-4',
      title: 'Forgiveness: The Son Who Came Home',
      subtitle: 'The Sacrament of Reconciliation',
      art: 'mercy',
      minutes: 7,
      bigIdea: 'God does not wait for you at the gate with a stick. He runs to meet you.',
      catechism: 'CCC 1422–1498, 1987–1997',
      story: {
        title: 'The Long Walk Home',
        text: [
          'Brian had lied to his mother about the school trip money. He had spent it. For three days he avoided her eyes, ate quickly, and stayed out until dark.',
          'On the fourth evening he found her sitting on the step with two cups of tea, waiting. He wanted to run. Instead he sat down and said the hardest sentence of his life: “Mama, I took the money and I lied.”',
          'He expected shouting. Instead his mother put her hand on his head and said, “I know. I have been waiting for you to come and say it.” Then she poured his tea.',
          'Brian cried, which he had not planned to do. His mother said, “Do you know the story Jesus told about the father and his two sons? The father did not wait for the boy to arrive at the gate. He saw him far off and ran. God is like that. He is not waiting to punish you. He is waiting to feed you.”',
          'The next Saturday Brian went to confession. When the priest said the words of absolution, something heavy lifted. He walked out into the sunlight feeling like he could breathe again.',
        ],
      },
      teaching: [
        {
          h: 'What sin is',
          p: 'Sin is not just breaking a rule. It is a word, deed, or desire against the eternal law that wounds our relationship with God and with others (CCC 1849–1851). Venial sin weakens love; mortal sin destroys it in us. Mortal sin requires grave matter, full knowledge, and deliberate consent.',
        },
        {
          h: 'Why confession',
          p: 'Christ gave his apostles the power to forgive sins: “If you forgive the sins of any, they are forgiven” (John 20:23). In the Sacrament of Reconciliation we confess our sins to a priest, receive absolution, and are reconciled with God and the Church.',
        },
        {
          h: 'How to go to confession',
          p: 'Five steps: examine your conscience, be sorry for your sins, resolve not to sin again, confess your sins to the priest, and do the penance he gives. The seal of confession means the priest can never, under any circumstances, reveal what you have said.',
        },
        {
          h: 'Mercy is stronger than failure',
          p: 'The Catechism says God’s mercy is “greater than any sin” (CCC 1459). The prodigal son did not have to earn his father’s welcome — he only had to come home (Luke 15:11–32). The point of confession is not shame; it is freedom.',
        },
      ],
      verses: [
        { ref: '1 John 1:9', text: 'If we confess our sins, he who is faithful and just will forgive us our sins and cleanse us from all unrighteousness.' },
        { ref: 'John 20:23', text: 'If you forgive the sins of any, they are forgiven them; if you retain the sins of any, they are retained.' },
        { ref: 'Luke 15:20', text: 'But while he was still far off, his father saw him and was filled with compassion; he ran and put his arms around him and kissed him.' },
        { ref: 'Psalm 51:10', text: 'Create in me a clean heart, O God, and put a new and right spirit within me.' },
      ],
      application: [
        'Examine your conscience each night for one minute: where did I love well today? Where did I fail?',
        'Go to confession at least monthly, and always before receiving Communion if you have committed a mortal sin.',
        'If you have hurt someone, do not only confess to God — go and apologise to them as well.',
        'Forgive quickly. Refusing to forgive is like drinking poison and hoping the other person gets sick.',
      ],
      qa: [
        { q: 'Why do we confess to a priest?', a: 'Because Christ gave his apostles and their successors the ministry of reconciliation. The priest acts in the person of Christ and gives real absolution.' },
        { q: 'What are the five steps of confession?', a: 'Examine your conscience, have sorrow for your sins, resolve to amend, confess to the priest, and do the penance.' },
        { q: 'Can a priest ever tell anyone what was confessed?', a: 'Never. The seal of confession is absolute. A priest would sooner die than reveal a confession.' },
        { q: 'What is mortal sin?', a: 'A sin of grave matter, committed with full knowledge and deliberate consent, which breaks our friendship with God. It is restored through confession.' },
      ],
      quiz: [
        {
          q: 'Who gave the Church the power to forgive sins?',
          options: ['Moses', 'Jesus', 'St. Peter alone', 'The emperor'],
          answer: 1,
          why: 'Jesus breathed on the apostles and said, “Receive the Holy Spirit. If you forgive the sins of any, they are forgiven” (John 20:22–23).',
        },
        {
          q: 'What is required for a sin to be mortal?',
          options: ['Only that it is serious', 'Grave matter, full knowledge and deliberate consent', 'That someone saw it', 'That you confess it'],
          answer: 1,
          why: 'All three conditions are needed: grave matter, full knowledge, and deliberate consent (CCC 1857).',
        },
        {
          q: 'What does the father do in the parable of the prodigal son?',
          options: ['Waits for an apology at the gate', 'Runs to meet his son and embraces him', 'Refuses to see him', 'Sends him to work as a servant'],
          answer: 1,
          why: 'Luke 15:20 shows God’s mercy: the father runs, embraces and restores his son.',
        },
        {
          q: 'What is the “seal of confession”?',
          options: ['A stamp on the church door', 'The absolute obligation never to reveal what was confessed', 'A type of penance', 'A prayer'],
          answer: 1,
          why: 'The seal is absolute. The priest may never reveal a confession under any circumstance.',
        },
      ],
      prayer:
        'My God, I am sorry for my sins with all my heart. In choosing to do wrong and failing to do good, I have sinned against you, whom I should love above all things. I firmly intend, with your help, to do penance, to sin no more, and to avoid whatever leads me to sin. Amen.',
      saint: { name: 'St. John Vianney', note: 'Feast 4 August. The parish priest of Ars, who spent up to sixteen hours a day hearing confessions.' },
    },

    {
      id: 'l2-5',
      title: 'Mary, Our Mother',
      subtitle: 'The woman who said yes',
      art: 'mary',
      minutes: 6,
      bigIdea: 'Mary is not a distant statue. She is a mother who prays with us.',
      catechism: 'CCC 484–511, 963–975, 2673–2682',
      story: {
        title: 'The Rosary at the Bedside',
        text: [
          'When Nia’s little brother was in hospital, her grandmother came with a small bag. Inside was a wooden rosary with beads worn smooth by years of use.',
          '“Why do you keep saying the same prayers?” Nia asked, watching her grandmother’s lips move.',
          '“Because I am not saying them to a wall,” said Nyanya. “I am walking with Mary through the life of Jesus. The rosary is like a photo album. Each bead is a moment: the angel coming to Mary, the birth, the wedding at Cana, the cross.”',
          '“But why ask Mary? Can’t we just ask Jesus?”',
          'Nyanya smiled. “When you are sick, do you ask the doctor only, or do you also ask your mother to hold your hand? Mary does not replace Jesus. She takes us to him. At Cana, when the wine ran out, she told the servants, ‘Do whatever he tells you.’ That is still her only message.”',
          'Nia took a bead between her fingers and asked her grandmother to teach her. That night, in the hospital corridor, two voices said the Hail Mary softly, and the fear felt smaller.',
        ],
      },
      teaching: [
        {
          h: 'Who Mary is',
          p: 'Mary is the Mother of God, because the child she bore, Jesus, is truly God. She is also our mother, given to us by Jesus from the cross: “Woman, here is your son… Here is your mother” (John 19:26–27).',
        },
        {
          h: 'Her yes',
          p: 'When the angel Gabriel announced God’s plan, Mary asked a question, thought, and then said, “Here am I, the servant of the Lord; let it be with me according to your word” (Luke 1:38). Her freedom mattered. Salvation entered the world through the free yes of a young woman.',
        },
        {
          h: 'Why we honour her',
          p: 'Catholics do not worship Mary. Worship (latria) belongs to God alone. We honour her (hyperdulia) because God honoured her first, and we ask her prayers, just as we ask a friend to pray for us (CCC 2673–2679).',
        },
        {
          h: 'The rosary',
          p: 'The rosary is a scriptural prayer. Its twenty mysteries — Joyful, Luminous, Sorrowful and Glorious — walk through the life of Christ seen through Mary’s eyes. It is a prayer of the poor and the busy: it needs only beads and attention.',
        },
      ],
      verses: [
        { ref: 'Luke 1:38', text: 'Then Mary said, “Here am I, the servant of the Lord; let it be with me according to your word.”' },
        { ref: 'Luke 1:42', text: 'Blessed are you among women, and blessed is the fruit of your womb.' },
        { ref: 'John 19:27', text: 'Then he said to the disciple, “Here is your mother.” And from that hour the disciple took her into his own home.' },
        { ref: 'John 2:5', text: 'His mother said to the servants, “Do whatever he tells you.”' },
      ],
      application: [
        'Learn one decade of the rosary and pray it slowly, imagining the scene.',
        'Ask Mary to pray for you before an exam or a difficult conversation.',
        'When you are afraid, say the Hail Mary. It is short enough to pray anywhere.',
        'Imitate Mary’s yes: when God asks something small of you this week, say yes quickly.',
      ],
      qa: [
        { q: 'Why is Mary called the Mother of God?', a: 'Because Jesus, the child she carried and bore, is truly God the Son. She is therefore truly the Mother of God (Theotokos).' },
        { q: 'Do Catholics worship Mary?', a: 'No. Worship belongs to God alone. Catholics honour Mary above all saints and ask her to pray for us.' },
        { q: 'Why did Jesus give Mary to us?', a: 'From the cross he said to the beloved disciple, “Here is your mother.” The Church has always understood this as giving Mary as mother to all believers.' },
        { q: 'What is the rosary?', a: 'A meditative prayer on the life of Jesus through the eyes of Mary, using repeated prayers (Our Father, Hail Mary, Glory Be) to free the mind for contemplation.' },
      ],
      quiz: [
        {
          q: 'What did Mary say to the angel Gabriel?',
          options: ['“I am not able.”', '“Let it be with me according to your word.”', '“I will think about it.”', '“Ask someone else.”'],
          answer: 1,
          why: 'Luke 1:38 — Mary’s free and trusting yes opened the way for the Incarnation.',
        },
        {
          q: 'Why is Mary called the Mother of God?',
          options: ['Because she was holy', 'Because Jesus, her son, is God', 'Because the Church elected her', 'Because she wrote the Gospels'],
          answer: 1,
          why: 'The title Theotokos defends the truth that Jesus is one divine person, truly God and truly man.',
        },
        {
          q: 'At the wedding at Cana, what did Mary tell the servants?',
          options: ['“Wait quietly.”', '“Do whatever he tells you.”', '“Bring more water.”', '“Call the priest.”'],
          answer: 1,
          why: 'John 2:5 — Mary always points us to Jesus.',
        },
        {
          q: 'What are the four sets of rosary mysteries?',
          options: ['Joyful, Luminous, Sorrowful, Glorious', 'Spring, Summer, Autumn, Winter', 'Faith, Hope, Love, Peace', 'Morning, Noon, Evening, Night'],
          answer: 0,
          why: 'The twenty mysteries of the rosary are grouped into Joyful, Luminous, Sorrowful and Glorious.',
        },
      ],
      prayer:
        'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
      saint: { name: 'St. Bernadette Soubirous', note: 'Feast 16 April. A poor girl of Lourdes to whom Mary appeared, reminding the world of prayer and penance.' },
    },
  ],
};
