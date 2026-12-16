export default {
  id: 6,
  name: 'Apostles in Training',
  ages: '17–18 years',
  tagline: 'Think deeply, believe firmly, serve boldly.',
  art: 'mission',
  color: '#241f52',
  description:
    'Answering hard questions, two thousand years of Church history, the liturgical year, justice and creation, and the call to mission as you leave school.',
  lessons: [
    {
      id: 'l6-1',
      title: 'Always Be Ready to Give an Answer',
      subtitle: 'Faith, reason and honest questions',
      art: 'truth',
      minutes: 10,
      bigIdea: 'The faith has nothing to fear from a good question.',
      catechism: 'CCC 156–159, 27–49, 309–314',
      story: {
        title: 'The Lecture Hall',
        text: [
          'In his first week at university, Joseph’s lecturer announced that religion was a comforting fairy tale for people who could not face reality. The class laughed. Joseph sank into his seat.',
          'That evening he wrote down every objection he could remember: If God is good, why is there suffering? Why trust a book written by ancient people? Hasn’t science explained everything? Isn’t the Church anti-woman, anti-science, and full of hypocrites?',
          'He brought the list to his parish priest. Father Michael read it slowly and said, “These are good questions. A faith that cannot survive your questions is not the faith of the Church.”',
          'They spent the year working through them, one at a time. Joseph discovered that some objections were strong and needed real answers; others were based on caricatures; and some were not objections to God at all, but to Christians — including himself.',
          'By the end of the year Joseph had not lost his faith. He had lost a childish version of it and found a deeper one. He also learned to say, “I don’t know,” which turned out to be the beginning of wisdom.',
        ],
      },
      teaching: [
        {
          h: 'The problem of suffering',
          p: 'This is the hardest question, and the Church does not dismiss it. She teaches that God did not make death, that suffering is a consequence of sin and a wounded world, and that God does not stand far off from it — he enters it. The cross is God’s answer, not a theory but a body. Suffering remains a mystery, but it is not a sign that God is absent (CCC 309–314, 1500–1502).',
        },
        {
          h: 'Faith and science',
          p: 'The Church has always taught that truth cannot contradict truth (CCC 159). Many founders of modern science were Catholics: Copernicus, Galileo (whose case was a tragedy of misunderstanding), Mendel, Lemaître, the priest who proposed the Big Bang. The Church rejects both scientism (the claim that only science gives knowledge) and fideism (faith without reason).',
        },
        {
          h: 'The Bible is not a science textbook',
          p: 'Catholics read Scripture in light of its literary forms, its historical context, and the living Tradition of the Church (CCC 109–119). Genesis answers “who” and “why”; biology answers “how”. Reading one as the other produces unnecessary conflict.',
        },
        {
          h: 'Answering with charity',
          p: 'Apologetics is not winning arguments. It is removing obstacles so people can meet Christ. St. Peter says to give an answer “with gentleness and reverence” (1 Peter 3:15–16). If your defence of the truth makes you cruel, you have already lost the argument.',
        },
      ],
      verses: [
        { ref: '1 Peter 3:15–16', text: 'Always be ready to make your defence to anyone who demands from you an accounting for the hope that is in you; yet do it with gentleness and reverence.' },
        { ref: 'John 8:32', text: 'You will know the truth, and the truth will make you free.' },
        { ref: 'Isaiah 55:8–9', text: 'For my thoughts are not your thoughts, nor are your ways my ways, says the Lord.' },
        { ref: '2 Timothy 3:16', text: 'All scripture is inspired by God and is useful for teaching, for reproof, for correction, and for training in righteousness.' },
      ],
      application: [
        'Write down your three biggest questions about faith. Bring them to a priest or a well-formed Catholic — do not let them fester in silence.',
        'Learn one good answer to one common objection, and learn it well enough to explain it in two minutes.',
        'Read a serious Catholic book: the Catechism’s section on a topic you care about, or a work by Cardinal Ratzinger, Scott Hahn, or St. Augustine.',
        'When you disagree online, ask a question before posting a verdict.',
      ],
      qa: [
        { q: 'If God is good, why is there evil?', a: 'God created a good world and gave free creatures the capacity to love — which requires the capacity to refuse. Evil is a privation of good, not a thing God made. God permits it only to draw a greater good from it, supremely in Christ’s cross and resurrection (CCC 309–314).' },
        { q: 'Can I be a scientist and a Catholic?', a: 'Yes. Science studies the natural world; faith speaks of God as its source and destiny. Many great scientists have been devout Catholics.' },
        { q: 'Why trust the Church and not just the Bible?', a: 'The Bible itself came through the Church, which discerned the canon of Scripture under the Holy Spirit. Christ gave his Church authority to teach (Matthew 16:18–19; 28:20).' },
        { q: 'Aren’t Christians hypocrites?', a: 'Some are — and every Christian is a sinner. But the truth of the faith does not depend on the holiness of its members. The Church is a hospital for sinners, not a museum of saints.' },
      ],
      quiz: [
        {
          q: 'What does the Church say about faith and science?',
          options: ['They are enemies', 'Truth cannot contradict truth', 'Science is unnecessary', 'Faith is only a feeling'],
          answer: 1,
          why: 'CCC 159: truth cannot contradict truth, since both come from God.',
        },
        {
          q: 'What is the Church’s central answer to the problem of suffering?',
          options: ['Suffering is an illusion', 'God ignores it', 'The cross — God enters suffering himself', 'Suffering is always a punishment'],
          answer: 2,
          why: 'God does not explain suffering from a distance; in Christ he enters it and transforms it.',
        },
        {
          q: 'Who proposed the Big Bang theory?',
          options: ['A Catholic priest, Georges Lemaître', 'Charles Darwin', 'Isaac Newton', 'Stephen Hawking'],
          answer: 0,
          why: 'Fr. Georges Lemaître, a Belgian priest and physicist, first proposed the expanding universe model.',
        },
        {
          q: 'How should we defend the faith?',
          options: ['With sarcasm', 'With gentleness and reverence', 'With force', 'By avoiding questions'],
          answer: 1,
          why: '1 Peter 3:15–16: truth must be spoken with love, or it will not be heard.',
        },
      ],
      prayer:
        'Lord, I believe; help my unbelief. Give me a mind that seeks the truth and a heart that stays humble. Make me ready to give an answer for the hope that is in me, with gentleness and reverence. Amen.',
      saint: { name: 'St. Thomas Aquinas', note: 'Feast 28 January. The greatest theologian of the Church, who wrote that grace does not destroy nature but perfects it.' },
    },

    {
      id: 'l6-2',
      title: 'Two Thousand Years of Grace',
      subtitle: 'Church history in one lesson',
      art: 'history',
      minutes: 10,
      bigIdea: 'The Church is not an idea. It is a people with a memory.',
      catechism: 'CCC 758–769, 811–822',
      story: {
        title: 'The Wall of Names',
        text: [
          'In Rome, Naomi stood in front of a wall of names in the catacombs. Thousands of them, carved into stone. Many were children.',
          'Her mother explained: “These are Christians killed under the Roman emperors. They met in tunnels because it was illegal to be Christian. They buried their dead here and celebrated Mass on the tombs.”',
          'Naomi touched a name: “Marcella, aged nine.” She thought of her own little sister.',
          '“Why did they stay?” she asked.',
          '“Because they had seen something worth more than their lives,” said her mother. “And because they knew they were not alone. Look how many names there are.”',
          'Naomi realized that her faith was not a private opinion she had chosen from a menu. It had been carried by people who died for it, argued about it, protected it, and handed it to her. The wall of names was not a graveyard. It was a relay race, and the baton had reached her hands.',
        ],
      },
      teaching: [
        {
          h: 'The early Church (30–313)',
          p: 'After Pentecost the Church spread through the Roman Empire. Persecutions were sporadic but brutal. The faith grew despite — and often because of — the witness of martyrs. The word martyr means “witness”.',
        },
        {
          h: 'Councils and creeds (325–787)',
          p: 'When heresies arose about who Christ is, the Church gathered in Councils: Nicaea (325), Constantinople (381), Ephesus (431), Chalcedon (451). These Councils gave us the Creed and defended the truth that Christ is one person with two natures.',
        },
        {
          h: 'Schism and reform (1054–1563)',
          p: 'The Great Schism of 1054 divided East and West. In the sixteenth century the Reformation divided Western Christianity. The Council of Trent (1545–1563) reformed many abuses and clarified Catholic teaching. These divisions are wounds the Church still works to heal.',
        },
        {
          h: 'The modern Church',
          p: 'The Second Vatican Council (1962–1965) renewed the Church’s liturgy, its understanding of the Church as the People of God, its engagement with the modern world, and its commitment to ecumenism and religious freedom. The Church continues to grow fastest in Africa, Asia and Latin America.',
        },
      ],
      verses: [
        { ref: 'Matthew 16:18', text: 'You are Peter, and on this rock I will build my church, and the gates of Hades will not prevail against it.' },
        { ref: 'Acts 1:8', text: 'You will receive power when the Holy Spirit has come upon you; and you will be my witnesses to the ends of the earth.' },
        { ref: 'Hebrews 12:1', text: 'We are surrounded by so great a cloud of witnesses.' },
        { ref: 'Matthew 28:20', text: 'And remember, I am with you always, to the end of the age.' },
      ],
      application: [
        'Read about one period of Church history that interests you: the martyrs, the monks, the missions, or Vatican II.',
        'Learn the stories of African saints and martyrs: Charles Lwanga, Josephine Bakhita, Cyprian, Perpetua and Felicity.',
        'Visit a historical church or museum and look for the signs of the centuries.',
        'Ask an older Catholic about their life of faith. History is also oral.',
      ],
      qa: [
        { q: 'Did Jesus found the Catholic Church?', a: 'Catholics believe Christ founded one Church on the apostles, with Peter as head, and that the Catholic Church is that Church in continuity, though many elements of grace exist beyond her visible bounds.' },
        { q: 'What was the Reformation?', a: 'A sixteenth-century movement that led to the division of Western Christianity into Catholic and Protestant communities, driven by genuine abuses, theological disputes and political factors.' },
        { q: 'What did Vatican II change?', a: 'It renewed the liturgy (allowing vernacular languages), emphasised the Church as the People of God, called for ecumenism, religious freedom, and greater engagement with the modern world.' },
        { q: 'Why does the Church have a pope?', a: 'The pope is the Bishop of Rome and successor of St. Peter, entrusted with a ministry of unity and teaching for the whole Church.' },
      ],
      quiz: [
        {
          q: 'What does “martyr” mean?',
          options: ['Hero', 'Witness', 'Soldier', 'Teacher'],
          answer: 1,
          why: 'The Greek word martys means witness — one who bears witness to Christ even to death.',
        },
        {
          q: 'Which Council defended that Christ is one person with two natures?',
          options: ['Nicaea', 'Chalcedon', 'Trent', 'Vatican II'],
          answer: 1,
          why: 'The Council of Chalcedon (451) defined Christ as one person in two natures, divine and human.',
        },
        {
          q: 'What year did the Great Schism divide East and West?',
          options: ['1054', '1517', '1965', '325'],
          answer: 0,
          why: 'The Great Schism of 1054 separated the Orthodox East from the Catholic West.',
        },
        {
          q: 'What was the purpose of the Council of Trent?',
          options: ['To divide the Church', 'To reform abuses and clarify Catholic teaching', 'To approve the Reformation', 'To build St. Peter’s'],
          answer: 1,
          why: 'Trent (1545–1563) responded to the Reformation with reform and doctrinal clarification.',
        },
      ],
      prayer:
        'Lord, thank you for the saints and martyrs who handed on the faith to me. Make me faithful in my own generation, so that those who come after me may receive it whole. Amen.',
      saint: { name: 'St. Charles Lwanga', note: 'Feast 3 June. Leader of the Ugandan martyrs, killed in 1886 for refusing to compromise his faith.' },
    },

    {
      id: 'l6-3',
      title: 'The Liturgical Year',
      subtitle: 'Time made holy',
      art: 'liturgy',
      minutes: 9,
      bigIdea: 'The Church does not just remember salvation. She re-enters it.',
      catechism: 'CCC 1067–1209',
      story: {
        title: 'The Colours in the Cloth',
        text: [
          'The parish sacristan, Mama Rosa, kept the vestments in labelled boxes: purple, white, red, green, and rose.',
          'A young altar server asked, “Why so many colours? Why not just white every Sunday?”',
          '“Because time has a shape,” she said. “Green is for the long growing season — Ordinary Time. Purple is for waiting and repentance — Advent and Lent. White and gold are for joy — Christmas, Easter, feasts. Red is for the Holy Spirit and for martyrs. Rose is for the Sunday of joy in the middle of Lent.”',
          '“So the colours are like a calendar?”',
          '“The colours are like a language,” she said. “When you walk into church and see purple, your body knows before your mind does: this is a time to turn back to God. When you see white at Easter, you know: death has lost.”',
          'That year the server stopped seeing the vestments as decoration. He saw the year itself being turned into a prayer.',
        ],
      },
      teaching: [
        {
          h: 'The shape of the year',
          p: 'The liturgical year begins with Advent, four weeks of preparation for Christmas. Then Christmas season, Ordinary Time, Lent (forty days of preparation for Easter), the Easter Triduum (Holy Thursday, Good Friday, Holy Saturday), Easter season (fifty days to Pentecost), and Ordinary Time again until Christ the King.',
        },
        {
          h: 'The Sunday cycle: A, B, C',
          p: 'The Church reads the Gospels in a three-year cycle. Year A centres on Matthew, Year B on Mark, Year C on Luke. John is read especially in Lent and Easter. This is why the same Sunday has different readings each year — so that over three years you hear the whole Gospel.',
        },
        {
          h: 'The liturgical colours',
          p: 'Green: Ordinary Time, growth. Purple: Advent and Lent, repentance and preparation. White or gold: Christmas, Easter, feasts of Christ, Mary and saints. Red: Pentecost, Palm Sunday, Good Friday, martyrs. Rose: the Third Sunday of Advent and the Fourth Sunday of Lent.',
        },
        {
          h: 'The sanctoral cycle',
          p: 'Alongside the seasons, the Church celebrates the saints’ days. These are not distractions from Christ; they are the Gospel lived out in particular lives. Every saint is a different angle on the same light.',
        },
      ],
      verses: [
        { ref: 'Ecclesiastes 3:1', text: 'For everything there is a season, and a time for every matter under heaven.' },
        { ref: 'Galatians 4:4', text: 'But when the fullness of time had come, God sent his Son, born of a woman.' },
        { ref: 'Psalm 90:12', text: 'So teach us to count our days that we may gain a wise heart.' },
        { ref: 'Revelation 1:8', text: 'I am the Alpha and the Omega, says the Lord God, who is and who was and who is to come.' },
      ],
      application: [
        'Check the app’s calendar each Saturday to see the Sunday readings and prepare for Mass.',
        'Keep Advent and Lent differently: choose one thing to give up and one thing to take up.',
        'Celebrate your patron saint’s feast day as a second birthday.',
        'Learn which liturgical year (A, B or C) we are in, and notice how the Gospel changes.',
      ],
      qa: [
        { q: 'Which Gospel is read in Year A?', a: 'Matthew. Year B centres on Mark, and Year C on Luke. John is read in special seasons.' },
        { q: 'When does the liturgical year begin?', a: 'On the First Sunday of Advent, four Sundays before Christmas.' },
        { q: 'What do the liturgical colours mean?', a: 'Green: growth in Ordinary Time. Purple: repentance and preparation. White/gold: joy and feasts. Red: the Spirit, the Passion, martyrs. Rose: joyful Sundays in penitential seasons.' },
        { q: 'Why follow a liturgical calendar at all?', a: 'Because it makes time holy. It prevents us from living only by work and entertainment, and lets the life of Christ shape our year.' },
      ],
      quiz: [
        {
          q: 'Which Gospel dominates Year B?',
          options: ['Matthew', 'Mark', 'Luke', 'John'],
          answer: 1,
          why: 'Year B is the year of Mark; Year A is Matthew and Year C is Luke.',
        },
        {
          q: 'What colour is worn in Ordinary Time?',
          options: ['Purple', 'Green', 'Red', 'Rose'],
          answer: 1,
          why: 'Green signifies growth and hope in Ordinary Time.',
        },
        {
          q: 'When does the liturgical year begin?',
          options: ['1 January', 'Easter', 'The First Sunday of Advent', 'Christmas'],
          answer: 2,
          why: 'The liturgical year starts with Advent, four weeks before Christmas.',
        },
        {
          q: 'What is the Easter Triduum?',
          options: ['Three days of fasting', 'Holy Thursday, Good Friday and Holy Saturday', 'The three days before Lent', 'Three feast days in May'],
          answer: 1,
          why: 'The Triduum is the three-day celebration of the Passion, Death and Resurrection of Christ.',
        },
      ],
      prayer:
        'Lord of time, teach me to number my days wisely. Let every season of my life be shaped by your life, death and resurrection. Amen.',
      saint: { name: 'St. Justin Martyr', note: 'Feast 1 June. An early Christian writer who described the Sunday Eucharist around the year 155.' },
    },

    {
      id: 'l6-4',
      title: 'Justice, Peace and Care for Creation',
      subtitle: 'Faith that touches the world',
      art: 'creationcare',
      minutes: 10,
      bigIdea: 'You cannot love the Creator and destroy the creation.',
      catechism: 'CCC 2415–2418, 2302–2317, 1928–1948',
      story: {
        title: 'The River That Turned Brown',
        text: [
          'The river where Achieng’s grandmother used to draw water had turned brown. The fish were gone. The factory upstream said it was not responsible.',
          'Achieng was studying chemistry. She tested the water with a teacher and found high levels of waste. They wrote a report. Nobody replied.',
          'So the youth group did something simple: they invited the factory manager to a public meeting, with the results, and asked him one question in front of the community: “If this were your children’s river, what would you do?”',
          'The manager did not answer well. But the local paper was there. Within a year, a filter was installed. The river began to recover.',
          'Achieng’s grandmother said, “You did not make the river. But you spoke for it. That is what a Christian does — speak for those who cannot speak.”',
        ],
      },
      teaching: [
        {
          h: 'Care for creation is not optional',
          p: 'Pope Francis’ encyclical Laudato si’ (2015) calls the earth “our common home” and insists that ecological care is a moral and spiritual duty. The Catechism teaches that we are stewards, not owners, of creation (CCC 2415–2418). Pollution, waste and the destruction of biodiversity are offences against the poor first of all.',
        },
        {
          h: 'Peace is not just the absence of war',
          p: 'Peace is “the tranquillity of order” (St. Augustine) — the right relationship between people and God, and among people. The Church condemns aggressive war, the arms race and the use of indiscriminate weapons, and allows legitimate self-defence under strict conditions (CCC 2302–2317).',
        },
        {
          h: 'Justice is a Gospel demand',
          p: 'Working for justice is not politics added to faith; it is faith in action. “Faith without works is dead” (James 2:26). The Church’s social teaching gives principles, not party policies: dignity, common good, solidarity, subsidiarity, and option for the poor.',
        },
        {
          h: 'Small choices, real consequences',
          p: 'Care for creation is not only a matter for governments. It is about what we consume, throw away, and demand. Personal habits matter, and so does advocacy. Both are needed. The Church calls for an “ecological conversion” — a change of heart, not only of behaviour.',
        },
      ],
      verses: [
        { ref: 'Genesis 2:15', text: 'The Lord God took the man and put him in the garden of Eden to till it and keep it.' },
        { ref: 'Psalm 24:1', text: 'The earth is the Lord’s and all that is in it, the world, and those who live in it.' },
        { ref: 'Matthew 5:9', text: 'Blessed are the peacemakers, for they will be called children of God.' },
        { ref: 'Micah 6:8', text: 'To do justice, and to love kindness, and to walk humbly with your God.' },
      ],
      application: [
        'Reduce, reuse, repair, and refuse before you recycle. Choose one habit to change for good.',
        'Plant a tree, join a clean-up, or start a school garden.',
        'Learn about a local environmental injustice and speak about it — write to a leader, organise a meeting.',
        'Practise peace in your own speech: no tribal insults, no rumours, no calls to violence.',
      ],
      qa: [
        { q: 'Why does the Church care about the environment?', a: 'Because creation is God’s gift, the poor suffer most from its damage, and caring for it is part of loving God and neighbour (CCC 2415–2418; Laudato si’).' },
        { q: 'What does the Church teach about war?', a: 'Aggressive war is always wrong. A defensive war may be legitimate only under strict conditions, and the use of indiscriminate weapons is always immoral (CCC 2302–2317).' },
        { q: 'Is environmental work a distraction from evangelisation?', a: 'No. It is part of it. Care for the vulnerable and for creation is a work of mercy and a sign of the Kingdom.' },
        { q: 'Can one person’s choices make a difference?', a: 'Yes. Personal conversion is real, and it becomes public when we act together. Small choices shape culture.' },
      ],
      quiz: [
        {
          q: 'Which document calls the earth “our common home”?',
          options: ['Rerum Novarum', 'Laudato si’', 'Humanae Vitae', 'Dei Verbum'],
          answer: 1,
          why: 'Pope Francis’ 2015 encyclical Laudato si’ reflects on care for our common home.',
        },
        {
          q: 'What is the Church’s view of aggressive war?',
          options: ['Always permitted', 'Always morally wrong', 'Permitted if successful', 'Not addressed'],
          answer: 1,
          why: 'CCC 2302–2317: aggressive war is intrinsically immoral; only strict defensive conditions may be justified.',
        },
        {
          q: 'What is “ecological conversion”?',
          options: ['A political party', 'A change of heart toward creation and the poor', 'A type of farming', 'A Church committee'],
          answer: 1,
          why: 'Pope Francis calls for an interior conversion that changes how we live on the earth.',
        },
        {
          q: 'Which principle insists on the dignity of every person and the common good?',
          options: ['Profit', 'Catholic social teaching', 'Nationalism', 'Consumerism'],
          answer: 1,
          why: 'Catholic social teaching is built on human dignity, the common good, solidarity and subsidiarity.',
        },
      ],
      prayer:
        'Lord God, you made this world and called it good. Forgive us for how we have treated it. Give me the courage to change my habits and to speak for the poor and for creation. Amen.',
      saint: { name: 'St. Francis of Assisi', note: 'Feast 4 October. Patron of ecology, who praised God for “Brother Sun” and “Sister Water”.' },
    },

    {
      id: 'l6-5',
      title: 'Go and Make Disciples',
      subtitle: 'Mission as you leave school',
      art: 'mission',
      minutes: 9,
      bigIdea: 'The Gospel is not a secret to keep. It is a gift to hand on.',
      catechism: 'CCC 849–856, 900–913',
      story: {
        title: 'The Letter in the Bible',
        text: [
          'Before leaving for university, Kevin’s grandfather gave him a Bible. “Don’t read it as a decoration,” he said. “Read it as a letter.”',
          'Months later Kevin opened it and found, tucked into the Gospel of Matthew, a note in his grandfather’s handwriting: “I prayed for you on this page every day from your first day of school until now. Go and make disciples. Start with one person. Love is the method.”',
          'Kevin was not sure he wanted to “make disciples”. It sounded like recruiting. But he remembered that his grandfather had never once argued him into faith. He had simply been there, week after week, quietly, with his life.',
          'At university Kevin joined the Catholic chaplaincy. He did not preach at anyone. He invited one friend to Mass, helped one classmate who was hungry, and answered questions when they were asked. Two years later that friend was baptised.',
          'Kevin wrote in the margin of his Bible: “Love is the method.”',
        ],
      },
      teaching: [
        {
          h: 'Mission is not optional',
          p: 'Before ascending, Jesus said, “Go therefore and make disciples of all nations” (Matthew 28:19). Mission is not the job of a few specialists. It belongs to every baptised person, in every place — school, work, family, online.',
        },
        {
          h: 'How mission actually works',
          p: 'Mission is not propaganda. It is witness: living in a way that makes people ask questions. St. Francis supposedly said, “Preach the Gospel always; use words if necessary.” That is not a rejection of words — it is a reminder that our lives are the first sermon.',
        },
        {
          h: 'The mission field is next to you',
          p: 'You do not need to go far away. The person beside you — lonely, anxious, hungry, curious — is your mission field. The Church grows where Christians are visibly different in their love.',
        },
        {
          h: 'Africa and the future',
          p: 'The Church in Africa is young and growing. The Second African Synod (2009) spoke of the Church as “the family of God” and called for reconciliation, justice and peace. Young African Catholics are not spectators of the Church’s future; they are its present and its voice.',
        },
      ],
      verses: [
        { ref: 'Matthew 28:19–20', text: 'Go therefore and make disciples of all nations, baptising them… and teaching them to obey everything that I have commanded you.' },
        { ref: 'Acts 4:20', text: 'We cannot keep from speaking about what we have seen and heard.' },
        { ref: '1 Peter 2:9', text: 'You are a chosen race, a royal priesthood, a holy nation, God’s own people.' },
        { ref: 'Romans 10:14', text: 'How are they to hear without someone to proclaim him?' },
      ],
      application: [
        'Invite one friend to Mass, a youth event, or your jumuiya — without pressure.',
        'Find one way to serve your school or university next term, and commit to it.',
        'Learn to explain your faith in three sentences, without jargon.',
        'Stay connected to the Church after school: join a young adult group, a choir, or a chaplaincy.',
      ],
      qa: [
        { q: 'What is the Church’s mission?', a: 'To proclaim the Gospel, celebrate the sacraments, form disciples, and serve the poor, making Christ known to every person and culture.' },
        { q: 'Do I have to be a missionary abroad to be a missionary?', a: 'No. Every Christian is a missionary where they are. Some are called abroad, but all are called to witness.' },
        { q: 'How do I share my faith without being annoying?', a: 'Live it visibly, answer honestly when asked, invite gently, and never pressure. Love is the method.' },
        { q: 'What happens after I leave school?', a: 'Find a parish or chaplaincy quickly, join a small group, and keep the sacraments. Faith survives where it is practised in community.' },
      ],
      quiz: [
        {
          q: 'What were Jesus’ last words before ascending?',
          options: ['“Be careful.”', '“Go and make disciples of all nations.”', '“Wait for me.”', '“Go home.”'],
          answer: 1,
          why: 'Matthew 28:19 — the missionary mandate is given to the whole Church.',
        },
        {
          q: 'What is the first form of evangelisation?',
          options: ['Arguing online', 'The witness of a Christian life', 'Distributing leaflets', 'Public debates'],
          answer: 1,
          why: 'Our lives are the first sermon; words explain what our lives show.',
        },
        {
          q: 'Whom did the Second African Synod describe the Church as?',
          options: ['A family of God', 'A government', 'A school', 'A business'],
          answer: 0,
          why: 'The 2009 Synod used the image of the Church as the family of God, called to reconciliation, justice and peace.',
        },
        {
          q: 'What is the best way to invite someone to faith?',
          options: ['Pressure them', 'Invite gently and answer honestly', 'Argue until they agree', 'Say nothing ever'],
          answer: 1,
          why: 'Love is the method: witness, invitation, and honest answers.',
        },
      ],
      prayer:
        'Lord Jesus, you send me as the Father sent you. Make my life a witness, my words honest, and my love practical. Show me the one person you want me to reach this year. Amen.',
      saint: { name: 'St. Paul the Apostle', note: 'Feast 29 June. Persecutor turned apostle, who carried the Gospel across the Mediterranean world.' },
    },
  ],
};
