/* Liturgical calendar: seasons, colours, and the three-year Sunday cycle. */

export const SEASONS = {
  advent: {
    name: 'Advent',
    colour: 'purple',
    hex: '#6a4b96',
    when: 'Four weeks before Christmas',
    idea: 'Waiting with hope. We prepare for Christ’s birth and for his coming in glory.',
    practice: 'Light the Advent candles, keep a small fast, and make one room of your heart ready.',
  },
  christmas: {
    name: 'Christmas',
    colour: 'white',
    hex: '#d8bd7d',
    when: '25 December to the Baptism of the Lord',
    idea: 'God became a baby. The Word became flesh and lived among us.',
    practice: 'Celebrate for the whole season, not one day. Visit the crib and sing.',
  },
  ordinary: {
    name: 'Ordinary Time',
    colour: 'green',
    hex: '#4f7d5c',
    when: 'Between Christmas and Lent, and after Pentecost',
    idea: 'The long growing season: following Jesus through his teaching and miracles.',
    practice: 'Grow quietly. Choose one habit of virtue and practise it week by week.',
  },
  lent: {
    name: 'Lent',
    colour: 'purple',
    hex: '#6a4b96',
    when: 'Ash Wednesday to Holy Thursday',
    idea: 'Forty days of conversion: prayer, fasting and almsgiving.',
    practice: 'Give something up, take something on, and give something away.',
  },
  triduum: {
    name: 'Easter Triduum',
    colour: 'red',
    hex: '#b03a33',
    when: 'Holy Thursday evening to Easter Sunday',
    idea: 'The three holiest days: the Last Supper, the Cross, and the silence of the tomb.',
    practice: 'Attend the evening liturgies. Keep Good Friday quiet and fasting.',
  },
  easter: {
    name: 'Easter',
    colour: 'white',
    hex: '#d8bd7d',
    when: 'Easter Sunday to Pentecost — fifty days',
    idea: 'Christ is risen. Death has been defeated. We live in the joy of the Resurrection.',
    practice: 'Say “Christ is risen!” to someone every day of the season.',
  },
};

export const COLOURS = {
  purple: { name: 'Purple', hex: '#6a4b96', meaning: 'Preparation and repentance (Advent, Lent)' },
  white: { name: 'White / Gold', hex: '#d8bd7d', meaning: 'Joy and glory (Christmas, Easter, feasts of Christ, Mary and saints)' },
  red: { name: 'Red', hex: '#b03a33', meaning: 'The Holy Spirit, the Passion, and martyrs' },
  green: { name: 'Green', hex: '#4f7d5c', meaning: 'Growth and hope in Ordinary Time' },
  rose: { name: 'Rose', hex: '#c98497', meaning: 'Joy in the middle of a penitential season (Gaudete and Laetare Sundays)' },
};

const row = ([season, name, ref, theme]) => ({ season, name, ref, theme });

const YEAR_A = [
  ['advent', 'First Sunday of Advent', 'Mt 24:37–44', 'Stay awake — the Son of Man comes when you do not expect him.'],
  ['advent', 'Second Sunday of Advent', 'Mt 3:1–12', 'John the Baptist: prepare the way, bear fruit worthy of repentance.'],
  ['advent', 'Third Sunday of Advent', 'Mt 11:2–11', 'Are you the one who is to come? The blind see and the poor hear good news.'],
  ['advent', 'Fourth Sunday of Advent', 'Mt 1:18–24', 'Joseph trusts God in a situation he did not plan.'],
  ['christmas', 'The Nativity of the Lord', 'Lk 2:1–14', 'Today a Saviour is born for you. Do not be afraid.'],
  ['christmas', 'The Holy Family', 'Mt 2:13–15,19–23', 'A family on the run, protected by God’s guidance.'],
  ['christmas', 'Mary, the Holy Mother of God', 'Lk 2:16–21', 'Mary treasured all these things in her heart.'],
  ['christmas', 'The Epiphany of the Lord', 'Mt 2:1–12', 'Wise men from the East: the light is for every nation.'],
  ['christmas', 'The Baptism of the Lord', 'Mt 3:13–17', '“This is my Son, the Beloved.” Our baptism echoes this.'],
  ['ordinary', 'Second Sunday in Ordinary Time', 'Jn 1:29–34', 'Behold the Lamb of God who takes away the sin of the world.'],
  ['ordinary', 'Third Sunday in Ordinary Time', 'Mt 4:12–23', 'Jesus begins in Galilee: a great light for those in darkness.'],
  ['ordinary', 'Fourth Sunday in Ordinary Time', 'Mt 5:1–12a', 'The Beatitudes: blessed are the poor in spirit.'],
  ['ordinary', 'Fifth Sunday in Ordinary Time', 'Mt 5:13–16', 'You are the salt of the earth and the light of the world.'],
  ['ordinary', 'Sixth Sunday in Ordinary Time', 'Mt 5:17–37', 'The law fulfilled: not just actions, but the heart.'],
  ['ordinary', 'Seventh Sunday in Ordinary Time', 'Mt 5:38–48', 'Love your enemies and pray for those who persecute you.'],
  ['ordinary', 'Eighth Sunday in Ordinary Time', 'Mt 6:24–34', 'Do not worry. Seek first the kingdom, and all else will be given.'],
  ['ordinary', 'Ninth Sunday in Ordinary Time', 'Mt 7:21–27', 'The house on rock: hear the word and do it.'],
  ['lent', 'First Sunday of Lent', 'Mt 4:1–11', 'Jesus is tempted in the desert and answers with Scripture.'],
  ['lent', 'Second Sunday of Lent', 'Mt 17:1–9', 'The Transfiguration: listen to him.'],
  ['lent', 'Third Sunday of Lent', 'Jn 4:5–42', 'The woman at the well: the water that never runs dry.'],
  ['lent', 'Fourth Sunday of Lent', 'Jn 9:1–41', 'The man born blind: “I was blind, now I see.”'],
  ['lent', 'Fifth Sunday of Lent', 'Jn 11:1–45', 'Lazarus, come out! Jesus is the resurrection and the life.'],
  ['lent', 'Palm Sunday of the Passion', 'Mt 26:14–27:66', 'The Passion according to Matthew: love to the end.'],
  ['triduum', 'Holy Thursday — Mass of the Lord’s Supper', 'Jn 13:1–15', 'He washed their feet: the Eucharist and service.'],
  ['triduum', 'Good Friday of the Passion', 'Jn 18:1–19:42', 'The cross: God’s love poured out to the last drop.'],
  ['triduum', 'Easter Vigil', 'Mt 28:1–10', 'He is not here; he has been raised, as he said.'],
  ['easter', 'Easter Sunday', 'Jn 20:1–9', 'The empty tomb and the folded cloth: the first sign of faith.'],
  ['easter', 'Second Sunday of Easter (Divine Mercy)', 'Jn 20:19–31', 'Peace be with you. Blessed are those who have not seen and yet believe.'],
  ['easter', 'Third Sunday of Easter', 'Lk 24:13–35', 'The road to Emmaus: hearts burning, bread broken.'],
  ['easter', 'Fourth Sunday of Easter', 'Jn 10:1–10', 'I am the gate. I came that they may have life abundantly.'],
  ['easter', 'Fifth Sunday of Easter', 'Jn 14:1–12', 'I am the way, the truth and the life.'],
  ['easter', 'Sixth Sunday of Easter', 'Jn 14:15–21', 'If you love me, keep my commandments; I will not leave you orphaned.'],
  ['easter', 'The Ascension of the Lord', 'Mt 28:16–20', 'Go and make disciples. I am with you always.'],
  ['easter', 'Pentecost', 'Jn 20:19–23', 'Receive the Holy Spirit. As the Father sent me, so I send you.'],
  ['ordinary', 'The Most Holy Trinity', 'Jn 3:16–18', 'God so loved the world that he gave his only Son.'],
  ['ordinary', 'The Body and Blood of Christ', 'Jn 6:51–58', 'My flesh is true food, and my blood is true drink.'],
  ['ordinary', 'The Most Sacred Heart of Jesus', 'Mt 11:25–30', 'Come to me, all you who are weary, and I will give you rest.'],
  ['ordinary', 'Ninth Sunday in Ordinary Time', 'Mt 9:9–13', 'The call of Matthew: I desire mercy, not sacrifice.'],
  ['ordinary', 'Tenth Sunday in Ordinary Time', 'Mt 9:36–10:8', 'The harvest is plentiful; the labourers are few.'],
  ['ordinary', 'Eleventh Sunday in Ordinary Time', 'Mt 10:26–33', 'Do not be afraid: you are worth more than many sparrows.'],
  ['ordinary', 'Twelfth Sunday in Ordinary Time', 'Mt 10:37–42', 'Whoever welcomes you welcomes me.'],
  ['ordinary', 'Thirteenth Sunday in Ordinary Time', 'Mt 10:37–42', 'Losing your life for Christ is finding it.'],
  ['ordinary', 'Fourteenth Sunday in Ordinary Time', 'Mt 11:25–30', 'My yoke is easy and my burden is light.'],
  ['ordinary', 'Fifteenth Sunday in Ordinary Time', 'Mt 13:1–23', 'The sower: the word bears fruit in good soil.'],
  ['ordinary', 'Sixteenth Sunday in Ordinary Time', 'Mt 13:24–43', 'Weeds among the wheat: patience until the harvest.'],
  ['ordinary', 'Seventeenth Sunday in Ordinary Time', 'Mt 13:44–52', 'The treasure in the field: sell everything for joy.'],
  ['ordinary', 'Eighteenth Sunday in Ordinary Time', 'Mt 14:13–21', 'Five loaves and two fish feed a crowd.'],
  ['ordinary', 'Nineteenth Sunday in Ordinary Time', 'Mt 14:22–33', 'Peter walks on water — until he looks at the wind.'],
  ['ordinary', 'Twentieth Sunday in Ordinary Time', 'Mt 15:21–28', 'The Canaanite woman: persistent faith.'],
  ['ordinary', 'Twenty-First Sunday in Ordinary Time', 'Mt 16:13–20', 'Who do you say that I am? You are the Christ.'],
  ['ordinary', 'Twenty-Second Sunday in Ordinary Time', 'Mt 16:21–27', 'Take up your cross and follow me.'],
  ['ordinary', 'Twenty-Third Sunday in Ordinary Time', 'Mt 18:15–20', 'Where two or three are gathered in my name, I am there.'],
  ['ordinary', 'Twenty-Fourth Sunday in Ordinary Time', 'Mt 18:21–35', 'Forgive seventy-seven times.'],
  ['ordinary', 'Twenty-Fifth Sunday in Ordinary Time', 'Mt 20:1–16', 'The labourers in the vineyard: the last will be first.'],
  ['ordinary', 'Twenty-Sixth Sunday in Ordinary Time', 'Mt 21:28–32', 'The two sons: actions speak louder than words.'],
  ['ordinary', 'Twenty-Seventh Sunday in Ordinary Time', 'Mt 21:33–43', 'The wicked tenants: the stone the builders rejected.'],
  ['ordinary', 'Twenty-Eighth Sunday in Ordinary Time', 'Mt 22:1–14', 'The wedding banquet: all are invited.'],
  ['ordinary', 'Twenty-Ninth Sunday in Ordinary Time', 'Mt 22:15–21', 'Render to Caesar what is Caesar’s, and to God what is God’s.'],
  ['ordinary', 'Thirtieth Sunday in Ordinary Time', 'Mt 22:34–40', 'The greatest commandment: love God and neighbour.'],
  ['ordinary', 'Thirty-First Sunday in Ordinary Time', 'Mt 23:1–12', 'The greatest among you must be your servant.'],
  ['ordinary', 'Thirty-Second Sunday in Ordinary Time', 'Mt 25:1–13', 'The ten bridesmaids: keep your lamps burning.'],
  ['ordinary', 'Thirty-Third Sunday in Ordinary Time', 'Mt 25:14–30', 'The talents: use what you have been given.'],
  ['ordinary', 'Our Lord Jesus Christ, King of the Universe', 'Mt 25:31–46', 'Whatever you did for the least of these, you did for me.'],
].map(row);

const YEAR_B = [
  ['advent', 'First Sunday of Advent', 'Mk 13:33–37', 'Keep awake — you do not know when the master is coming.'],
  ['advent', 'Second Sunday of Advent', 'Mk 1:1–8', 'John prepares the way in the wilderness.'],
  ['advent', 'Third Sunday of Advent', 'Jn 1:6–8,19–28', 'John is a witness to the light, not the light itself.'],
  ['advent', 'Fourth Sunday of Advent', 'Lk 1:26–38', 'The Annunciation: let it be with me according to your word.'],
  ['christmas', 'The Nativity of the Lord', 'Lk 2:1–14', 'Today a Saviour is born for you.'],
  ['christmas', 'The Holy Family', 'Lk 2:22–40', 'Simeon holds the child: a light for revelation.'],
  ['christmas', 'Mary, the Holy Mother of God', 'Lk 2:16–21', 'Mary treasured all these things in her heart.'],
  ['christmas', 'The Epiphany of the Lord', 'Mt 2:1–12', 'The wise men follow the star and offer their gifts.'],
  ['christmas', 'The Baptism of the Lord', 'Mk 1:7–11', 'You are my beloved Son; with you I am well pleased.'],
  ['ordinary', 'Second Sunday in Ordinary Time', 'Jn 1:35–42', 'Come and see: Andrew brings Simon to Jesus.'],
  ['ordinary', 'Third Sunday in Ordinary Time', 'Mk 1:14–20', 'Follow me and I will make you fish for people.'],
  ['ordinary', 'Fourth Sunday in Ordinary Time', 'Mk 1:21–28', 'He teaches with authority, and the unclean spirit obeys.'],
  ['ordinary', 'Fifth Sunday in Ordinary Time', 'Mk 1:29–39', 'He heals Peter’s mother-in-law and many others.'],
  ['ordinary', 'Sixth Sunday in Ordinary Time', 'Mk 1:40–45', 'The leper is cleansed: if you choose, you can make me clean.'],
  ['ordinary', 'Seventh Sunday in Ordinary Time', 'Mk 2:1–12', 'The paralytic is lowered through the roof; your sins are forgiven.'],
  ['ordinary', 'Eighth Sunday in Ordinary Time', 'Mk 2:18–22', 'New wine in new wineskins.'],
  ['lent', 'First Sunday of Lent', 'Mk 1:12–15', 'The Spirit drives Jesus into the desert; the kingdom is at hand.'],
  ['lent', 'Second Sunday of Lent', 'Mk 9:2–10', 'This is my beloved Son; listen to him.'],
  ['lent', 'Third Sunday of Lent', 'Jn 2:13–25', 'Zeal for your house will consume me.'],
  ['lent', 'Fourth Sunday of Lent', 'Jn 3:14–21', 'God so loved the world that he gave his only Son.'],
  ['lent', 'Fifth Sunday of Lent', 'Jn 12:20–33', 'Unless a grain of wheat falls into the earth and dies, it remains alone.'],
  ['lent', 'Palm Sunday of the Passion', 'Mk 14:1–15:47', 'The Passion according to Mark: the centurion sees and believes.'],
  ['triduum', 'Holy Thursday — Mass of the Lord’s Supper', 'Jn 13:1–15', 'He loved them to the end, and washed their feet.'],
  ['triduum', 'Good Friday of the Passion', 'Jn 18:1–19:42', 'It is finished.'],
  ['triduum', 'Easter Vigil', 'Mk 16:1–7', 'He has been raised; he is not here.'],
  ['easter', 'Easter Sunday', 'Jn 20:1–9', 'They saw and believed.'],
  ['easter', 'Second Sunday of Easter (Divine Mercy)', 'Jn 20:19–31', 'My Lord and my God.'],
  ['easter', 'Third Sunday of Easter', 'Lk 24:35–48', 'He opened their minds to understand the Scriptures.'],
  ['easter', 'Fourth Sunday of Easter', 'Jn 10:11–18', 'I am the good shepherd; I lay down my life for the sheep.'],
  ['easter', 'Fifth Sunday of Easter', 'Jn 15:1–8', 'I am the vine; you are the branches.'],
  ['easter', 'Sixth Sunday of Easter', 'Jn 15:9–17', 'Love one another as I have loved you.'],
  ['easter', 'The Ascension of the Lord', 'Mk 16:15–20', 'Go into all the world and proclaim the good news.'],
  ['easter', 'Pentecost', 'Jn 15:26–27;16:12–15', 'The Spirit of truth will guide you into all truth.'],
  ['ordinary', 'The Most Holy Trinity', 'Mt 28:16–20', 'Baptise them in the name of the Father, Son and Holy Spirit.'],
  ['ordinary', 'The Body and Blood of Christ', 'Mk 14:12–16,22–26', 'This is my body; this is my blood of the covenant.'],
  ['ordinary', 'The Most Sacred Heart of Jesus', 'Jn 19:31–37', 'They looked on him whom they have pierced.'],
  ['ordinary', 'Tenth Sunday in Ordinary Time', 'Mk 3:20–35', 'Whoever does the will of God is my brother and sister and mother.'],
  ['ordinary', 'Eleventh Sunday in Ordinary Time', 'Mk 4:26–34', 'The kingdom is like a mustard seed.'],
  ['ordinary', 'Twelfth Sunday in Ordinary Time', 'Mk 4:35–41', 'Peace! Be still! Who is this that even the wind obeys?'],
  ['ordinary', 'Thirteenth Sunday in Ordinary Time', 'Mk 5:21–43', 'Do not fear, only believe.'],
  ['ordinary', 'Fourteenth Sunday in Ordinary Time', 'Mk 6:1–6', 'A prophet is not without honour except in his own town.'],
  ['ordinary', 'Fifteenth Sunday in Ordinary Time', 'Mk 6:7–13', 'He sent them out two by two, with nothing but a staff.'],
  ['ordinary', 'Sixteenth Sunday in Ordinary Time', 'Mk 6:30–34', 'They were like sheep without a shepherd.'],
  ['ordinary', 'Seventeenth Sunday in Ordinary Time', 'Jn 6:1–15', 'Five loaves and two fish, and everyone was satisfied.'],
  ['ordinary', 'Eighteenth Sunday in Ordinary Time', 'Jn 6:24–35', 'I am the bread of life; whoever comes to me will never be hungry.'],
  ['ordinary', 'Nineteenth Sunday in Ordinary Time', 'Jn 6:41–51', 'I am the living bread that came down from heaven.'],
  ['ordinary', 'Twentieth Sunday in Ordinary Time', 'Jn 6:51–58', 'My flesh is true food and my blood is true drink.'],
  ['ordinary', 'Twenty-First Sunday in Ordinary Time', 'Jn 6:60–69', 'Lord, to whom can we go? You have the words of eternal life.'],
  ['ordinary', 'Twenty-Second Sunday in Ordinary Time', 'Mk 7:1–8,14–15,21–23', 'It is what comes out of a person that defiles.'],
  ['ordinary', 'Twenty-Third Sunday in Ordinary Time', 'Mk 7:31–37', 'Ephphatha — be opened.'],
  ['ordinary', 'Twenty-Fourth Sunday in Ordinary Time', 'Mk 8:27–35', 'Who do you say that I am? Take up your cross.'],
  ['ordinary', 'Twenty-Fifth Sunday in Ordinary Time', 'Mk 9:30–37', 'Whoever wants to be first must be last and servant of all.'],
  ['ordinary', 'Twenty-Sixth Sunday in Ordinary Time', 'Mk 9:38–43,45,47–48', 'Whoever is not against us is for us. Cut off what causes you to sin.'],
  ['ordinary', 'Twenty-Seventh Sunday in Ordinary Time', 'Mk 10:2–16', 'Let the little children come to me.'],
  ['ordinary', 'Twenty-Eighth Sunday in Ordinary Time', 'Mk 10:17–30', 'The rich young man: sell what you own and follow me.'],
  ['ordinary', 'Twenty-Ninth Sunday in Ordinary Time', 'Mk 10:35–45', 'The Son of Man came to serve, not to be served.'],
  ['ordinary', 'Thirtieth Sunday in Ordinary Time', 'Mk 10:46–52', 'Bartimaeus: Teacher, let me see again.'],
  ['ordinary', 'Thirty-First Sunday in Ordinary Time', 'Mk 12:28b–34', 'You are not far from the kingdom of God.'],
  ['ordinary', 'Thirty-Second Sunday in Ordinary Time', 'Mk 12:38–44', 'The widow’s two small coins.'],
  ['ordinary', 'Thirty-Third Sunday in Ordinary Time', 'Mk 13:24–32', 'Heaven and earth will pass away, but my words will not.'],
  ['ordinary', 'Our Lord Jesus Christ, King of the Universe', 'Jn 18:33b–37', 'My kingdom is not from this world.'],
].map(row);

const YEAR_C = [
  ['advent', 'First Sunday of Advent', 'Lk 21:25–28,34–36', 'Stand up and raise your heads: your redemption is drawing near.'],
  ['advent', 'Second Sunday of Advent', 'Lk 3:1–6', 'Prepare the way of the Lord; all flesh shall see God’s salvation.'],
  ['advent', 'Third Sunday of Advent', 'Lk 3:10–18', 'What should we do? Share your coat and your food.'],
  ['advent', 'Fourth Sunday of Advent', 'Lk 1:39–45', 'Mary visits Elizabeth: blessed is she who believed.'],
  ['christmas', 'The Nativity of the Lord', 'Lk 2:1–14', 'Glory to God in the highest, and peace on earth.'],
  ['christmas', 'The Holy Family', 'Lk 2:41–52', 'The boy Jesus in the Temple: I must be in my Father’s house.'],
  ['christmas', 'Mary, the Holy Mother of God', 'Lk 2:16–21', 'Mary treasured all these things in her heart.'],
  ['christmas', 'The Epiphany of the Lord', 'Mt 2:1–12', 'They saw the child and offered him gifts.'],
  ['christmas', 'The Baptism of the Lord', 'Lk 3:15–16,21–22', 'You are my Son, the Beloved; with you I am well pleased.'],
  ['ordinary', 'Second Sunday in Ordinary Time', 'Jn 2:1–11', 'The wedding at Cana: do whatever he tells you.'],
  ['ordinary', 'Third Sunday in Ordinary Time', 'Lk 1:1–4;4:14–21', 'Today this scripture has been fulfilled in your hearing.'],
  ['ordinary', 'Fourth Sunday in Ordinary Time', 'Lk 4:21–30', 'No prophet is accepted in the prophet’s hometown.'],
  ['ordinary', 'Fifth Sunday in Ordinary Time', 'Lk 5:1–11', 'Put out into the deep water; do not be afraid.'],
  ['ordinary', 'Sixth Sunday in Ordinary Time', 'Lk 6:17,20–26', 'Blessed are you who are poor; woe to you who are rich.'],
  ['ordinary', 'Seventh Sunday in Ordinary Time', 'Lk 6:27–38', 'Be merciful, just as your Father is merciful.'],
  ['ordinary', 'Eighth Sunday in Ordinary Time', 'Lk 6:39–45', 'Take the log out of your own eye first.'],
  ['lent', 'First Sunday of Lent', 'Lk 4:1–13', 'Jesus, filled with the Spirit, is tested in the desert.'],
  ['lent', 'Second Sunday of Lent', 'Lk 9:28b–36', 'They saw his glory: listen to him.'],
  ['lent', 'Third Sunday of Lent', 'Lk 13:1–9', 'The fig tree: give it one more year.'],
  ['lent', 'Fourth Sunday of Lent', 'Lk 15:1–3,11–32', 'The prodigal son: he ran and embraced him.'],
  ['lent', 'Fifth Sunday of Lent', 'Jn 8:1–11', 'Neither do I condemn you. Go and sin no more.'],
  ['lent', 'Palm Sunday of the Passion', 'Lk 22:14–23:56', 'The Passion according to Luke: Father, forgive them.'],
  ['triduum', 'Holy Thursday — Mass of the Lord’s Supper', 'Jn 13:1–15', 'I give you a new commandment: love one another.'],
  ['triduum', 'Good Friday of the Passion', 'Jn 18:1–19:42', 'Behold your mother. It is finished.'],
  ['triduum', 'Easter Vigil', 'Lk 24:1–12', 'Why do you look for the living among the dead?'],
  ['easter', 'Easter Sunday', 'Jn 20:1–9', 'He saw and believed.'],
  ['easter', 'Second Sunday of Easter (Divine Mercy)', 'Jn 20:19–31', 'Peace be with you. Do not doubt but believe.'],
  ['easter', 'Third Sunday of Easter', 'Jn 21:1–19', 'Do you love me? Feed my sheep.'],
  ['easter', 'Fourth Sunday of Easter', 'Jn 10:27–30', 'My sheep hear my voice; no one can snatch them from my hand.'],
  ['easter', 'Fifth Sunday of Easter', 'Jn 13:31–33a,34–35', 'By this everyone will know you are my disciples: your love.'],
  ['easter', 'Sixth Sunday of Easter', 'Jn 14:23–29', 'My peace I give to you. Do not let your hearts be troubled.'],
  ['easter', 'The Ascension of the Lord', 'Lk 24:46–53', 'You are witnesses of these things.'],
  ['easter', 'Pentecost', 'Jn 14:15–16,23b–26', 'The Advocate will teach you everything and remind you of all I have said.'],
  ['ordinary', 'The Most Holy Trinity', 'Jn 16:12–15', 'The Spirit will glorify me, for he will take what is mine.'],
  ['ordinary', 'The Body and Blood of Christ', 'Lk 9:11b–17', 'They all ate and were satisfied.'],
  ['ordinary', 'The Most Sacred Heart of Jesus', 'Lk 15:3–7', 'Rejoice with me, for I have found my lost sheep.'],
  ['ordinary', 'Tenth Sunday in Ordinary Time', 'Lk 7:11–17', 'Young man, I say to you, rise.'],
  ['ordinary', 'Eleventh Sunday in Ordinary Time', 'Lk 7:36–8:3', 'Her sins, which were many, have been forgiven; she loved greatly.'],
  ['ordinary', 'Twelfth Sunday in Ordinary Time', 'Lk 9:18–24', 'Who do you say that I am? The Christ of God.'],
  ['ordinary', 'Thirteenth Sunday in Ordinary Time', 'Lk 9:51–62', 'No one who puts a hand to the plough and looks back is fit for the kingdom.'],
  ['ordinary', 'Fourteenth Sunday in Ordinary Time', 'Lk 10:1–12,17–20', 'The seventy return with joy: the kingdom has come near.'],
  ['ordinary', 'Fifteenth Sunday in Ordinary Time', 'Lk 10:25–37', 'The Good Samaritan: go and do likewise.'],
  ['ordinary', 'Sixteenth Sunday in Ordinary Time', 'Lk 10:38–42', 'Mary has chosen the better part.'],
  ['ordinary', 'Seventeenth Sunday in Ordinary Time', 'Lk 11:1–13', 'Lord, teach us to pray: the Our Father.'],
  ['ordinary', 'Eighteenth Sunday in Ordinary Time', 'Lk 12:13–21', 'The rich fool: your life does not consist in possessions.'],
  ['ordinary', 'Nineteenth Sunday in Ordinary Time', 'Lk 12:32–48', 'Do not be afraid, little flock; be ready.'],
  ['ordinary', 'Twentieth Sunday in Ordinary Time', 'Lk 12:49–53', 'I have come to bring fire to the earth.'],
  ['ordinary', 'Twenty-First Sunday in Ordinary Time', 'Lk 13:22–30', 'Strive to enter through the narrow door.'],
  ['ordinary', 'Twenty-Second Sunday in Ordinary Time', 'Lk 14:1,7–14', 'Take the lowest place; invite the poor.'],
  ['ordinary', 'Twenty-Third Sunday in Ordinary Time', 'Lk 14:25–33', 'Whoever does not carry the cross cannot be my disciple.'],
  ['ordinary', 'Twenty-Fourth Sunday in Ordinary Time', 'Lk 15:1–32', 'There is joy in heaven over one sinner who repents.'],
  ['ordinary', 'Twenty-Fifth Sunday in Ordinary Time', 'Lk 16:1–13', 'You cannot serve God and wealth.'],
  ['ordinary', 'Twenty-Sixth Sunday in Ordinary Time', 'Lk 16:19–31', 'The rich man and Lazarus: listen to Moses and the prophets.'],
  ['ordinary', 'Twenty-Seventh Sunday in Ordinary Time', 'Lk 17:5–10', 'Increase our faith. We are unworthy servants.'],
  ['ordinary', 'Twenty-Eighth Sunday in Ordinary Time', 'Lk 17:11–19', 'The ten lepers: only one returned to give thanks.'],
  ['ordinary', 'Twenty-Ninth Sunday in Ordinary Time', 'Lk 18:1–8', 'Pray always and do not lose heart.'],
  ['ordinary', 'Thirtieth Sunday in Ordinary Time', 'Lk 18:9–14', 'The Pharisee and the tax collector: be humble.'],
  ['ordinary', 'Thirty-First Sunday in Ordinary Time', 'Lk 19:1–10', 'Zacchaeus, come down; today salvation has come to this house.'],
  ['ordinary', 'Thirty-Second Sunday in Ordinary Time', 'Lk 20:27–38', 'He is God not of the dead, but of the living.'],
  ['ordinary', 'Thirty-Third Sunday in Ordinary Time', 'Lk 21:5–19', 'By your endurance you will gain your souls.'],
  ['ordinary', 'Our Lord Jesus Christ, King of the Universe', 'Lk 23:35–43', 'Today you will be with me in Paradise.'],
].map(row);

export const YEARS = {
  A: { key: 'A', gospel: 'Matthew', title: 'Year A — the Gospel of Matthew', sundays: YEAR_A },
  B: { key: 'B', gospel: 'Mark', title: 'Year B — the Gospel of Mark', sundays: YEAR_B },
  C: { key: 'C', gospel: 'Luke', title: 'Year C — the Gospel of Luke', sundays: YEAR_C },
};

/* --- date helpers --- */
export function easterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

const addDays = (date, n) => {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
};

export function firstSundayOfAdvent(year) {
  const nov27 = new Date(year, 10, 27);
  const day = nov27.getDay();
  return addDays(nov27, day === 0 ? 0 : 7 - day);
}

/* Liturgical year letter: A when year % 3 === 1, B when 2, C when 0. */
export function liturgicalYearLetter(date = new Date()) {
  const year = date.getFullYear();
  const liturgicalYear = date >= firstSundayOfAdvent(year) ? year + 1 : year;
  const rem = liturgicalYear % 3;
  return rem === 1 ? 'A' : rem === 2 ? 'B' : 'C';
}

export function seasonFor(date = new Date()) {
  const y = date.getFullYear();
  const easter = easterDate(y);
  const ashWednesday = addDays(easter, -46);
  const holyThursday = addDays(easter, -3);
  const pentecost = addDays(easter, 49);
  const advent1 = firstSundayOfAdvent(y);
  const christmas = new Date(y, 11, 25);
  const baptismOfLord = addDays(new Date(y, 0, 6), 7 - new Date(y, 0, 6).getDay() || 7);

  if (date >= advent1 && date < christmas) return 'advent';
  if (date >= christmas || date <= baptismOfLord) return 'christmas';
  if (date >= ashWednesday && date < holyThursday) return 'lent';
  if (date >= holyThursday && date < easter) return 'triduum';
  if (date >= easter && date <= pentecost) return 'easter';
  return 'ordinary';
}

export function seasonInfo(date = new Date()) {
  const key = seasonFor(date);
  return { key, ...SEASONS[key] };
}
