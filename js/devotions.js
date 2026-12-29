// Rosary and chaplets, Way of the Cross, novenas, confession, examen, and the basics of the faith.
import { PRAYER } from "./prayers.js";

const M = (name, ref, fruit, med) => ({ name, ref, fruit, med });
export const MYSTERIES = {
  joyful: { name: "Joyful", days: "Monday and Saturday", list: [
    M("The Annunciation", "LUK 1:26-38", "Humility", "An angel waits on the answer of a girl in Nazareth. Her yes opens the world to God."),
    M("The Visitation", "LUK 1:39-45", "Love of neighbour", "Mary carries Christ over the hills to someone in need, and joy arrives with her."),
    M("The Nativity", "LUK 2:6-14", "Poverty of spirit", "There is no room, so God lies down where the animals eat. The poor are the first to be told."),
    M("The Presentation in the Temple", "LUK 2:22-35", "Obedience", "Two pigeons are the offering of the poor. Simeon holds the light of the nations in his arms."),
    M("The Finding in the Temple", "LUK 2:41-52", "Joy in finding Jesus", "Three days lost, three days sought. He is where he always is, about his Father’s business.")] },
  sorrowful: { name: "Sorrowful", days: "Tuesday and Friday", list: [
    M("The Agony in the Garden", "MAT 26:36-46", "Sorrow for sin", "He asks his friends to stay awake one hour. He asks the Father for another way, and then he consents."),
    M("The Scourging at the Pillar", "JHN 19:1-3", "Purity", "He is bound and beaten, and he does not strike back. By his stripes we are healed."),
    M("The Crowning with Thorns", "MAT 27:27-31", "Courage", "They dress him as a king to mock him, and every word of the mockery is true."),
    M("The Carrying of the Cross", "LUK 23:26-32", "Patience", "A stranger is pulled from the crowd to help. Even God let someone help him carry it."),
    M("The Crucifixion", "JHN 19:25-30", "Perseverance", "He forgives, he promises paradise, he gives us his Mother, and he gives up his spirit.")] },
  glorious: { name: "Glorious", days: "Wednesday and Sunday", list: [
    M("The Resurrection", "MAT 28:1-10", "Faith", "The stone is rolled away to let the witnesses in. Do not be afraid, for he is not here."),
    M("The Ascension", "ACT 1:6-11", "Hope", "Our human nature is carried into heaven, and he promises to be with us until the end."),
    M("The Descent of the Holy Spirit", "ACT 2:1-11", "Love of God", "Behind locked doors they had prayed with Mary for nine days. Then came wind, fire and courage."),
    M("The Assumption of Mary", "REV 12:1-6", "Grace of a happy death", "Where the Mother has gone in body and soul, the children hope to follow."),
    M("The Coronation of Mary", "LUK 1:46-55", "Trust in Mary’s intercession", "The lowly handmaid is lifted high, and a mother’s crown is always worn for her children.")] },
  luminous: { name: "Luminous", days: "Thursday", list: [
    M("The Baptism in the Jordan", "MAT 3:13-17", "Openness to the Holy Spirit", "He stands in line with sinners. The heavens open over the one who had nothing to repent."),
    M("The Wedding at Cana", "JHN 2:1-11", "To Jesus through Mary", "She notices what is lacking and says the only thing we need to hear: do whatever he tells you."),
    M("The Proclamation of the Kingdom", "MRK 1:14-15", "Conversion", "The time is fulfilled, today. Turn around, and believe the good news."),
    M("The Transfiguration", "LUK 9:28-36", "Desire for holiness", "For a moment they see who he has always been. Then they walk down the mountain with him."),
    M("The Institution of the Eucharist", "LUK 22:14-20", "Adoration", "On the night he was betrayed he gave himself away first. This is my body, given for you.")] },
};
export const mysteryFor = (weekday) => ["glorious", "joyful", "sorrowful", "glorious", "luminous", "sorrowful", "joyful"][weekday];

const st = (bead, title, prayer, x = {}) => ({ bead, title, ...x, ...(typeof prayer === "string" ? { id: prayer } : prayer) });
const FATIMA = { en: "O my Jesus, forgive us our sins, save us from the fires of hell, and lead all souls to heaven, especially those in most need of thy mercy.",
  la: "O mi Iesu, dimitte nobis debita nostra, libera nos ab igne inferni, conduc in caelum omnes animas, praesertim illas quae maxime indigent misericordia tua." };
const CLOSE = { en: "V. Pray for us, O holy Mother of God,\nR. That we may be made worthy of the promises of Christ.\nLet us pray. O God, whose only-begotten Son, by his life, death and resurrection, has purchased for us the rewards of eternal life: grant, we beseech thee, that by meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise. Through the same Christ our Lord. Amen.",
  la: "V. Ora pro nobis, sancta Dei Genetrix,\nR. Ut digni efficiamur promissionibus Christi.\nOremus. Deus, cuius Unigenitus per vitam, mortem et resurrectionem suam nobis salutis aeternae praemia comparavit: concede, quaesumus, ut haec mysteria sacratissimo beatae Mariae Virginis Rosario recolentes, et imitemur quod continent, et quod promittunt assequamur. Per eundem Christum Dominum nostrum. Amen." };

// Beads: "x" crucifix, p0..p4 on the pendant, then "m" the medal, then l0.. around the loop.
function rosary(set) {
  const s = [st("x", "Sign of the Cross", "sign-of-the-cross"), st("x", "Apostles’ Creed", "apostles-creed"), st("p0", "Our Father", "our-father")];
  ["for faith", "for hope", "for charity"].forEach((w, i) => s.push(st(`p${i + 1}`, "Hail Mary", "hail-mary", { note: w })));
  s.push(st("p3", "Glory Be", "glory-be"));
  MYSTERIES[set].list.forEach((m, d) => {
    const big = d === 0 ? "p4" : `l${d * 11 - 1}`;
    s.push({ bead: big, title: m.name, mystery: m, n: d }, st(big, "Our Father", "our-father", { d }));
    for (let i = 0; i < 10; i++) s.push(st(`l${d * 11 + i}`, "Hail Mary", "hail-mary", { note: `${i + 1} of 10`, d }));
    s.push(st(`l${d * 11 + 9}`, "Glory Be", "glory-be", { d }), st(`l${d * 11 + 9}`, "Fatima Prayer", FATIMA, { d }));
  });
  s.push(st("m", "Hail, Holy Queen", "hail-holy-queen"), st("m", "Let us pray", CLOSE), st("x", "Sign of the Cross", "sign-of-the-cross"));
  return s;
}
function mercy() {
  const s = [st("x", "Sign of the Cross", "sign-of-the-cross"), st("p0", "Our Father", "our-father"), st("p1", "Hail Mary", "hail-mary"), st("p2", "Apostles’ Creed", "apostles-creed")];
  const big = { en: "Eternal Father, I offer thee the Body and Blood, Soul and Divinity of thy dearly beloved Son, our Lord Jesus Christ, in atonement for our sins and those of the whole world.", la: "" };
  const small = { en: "V. For the sake of his sorrowful Passion,\nR. have mercy on us and on the whole world.", la: "" };
  for (let d = 0; d < 5; d++) {
    s.push(st(d === 0 ? "p4" : `l${d * 11 - 1}`, "Eternal Father", big, { d }));
    for (let i = 0; i < 10; i++) s.push(st(`l${d * 11 + i}`, "For the sake of his sorrowful Passion", small, { note: `${i + 1} of 10`, d }));
  }
  for (let i = 1; i <= 3; i++) s.push(st("m", "Holy God", { en: "Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.", la: "" }, { note: `${i} of 3` }));
  s.push(st("m", "Closing", { en: "O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in thee.\nJesus, I trust in you. Amen.", la: "" }), st("x", "Sign of the Cross", "sign-of-the-cross"));
  return s;
}
const SORROWS = [M("The Prophecy of Simeon", "LUK 2:33-35", "", "A sword will pierce her heart. She keeps the words, and keeps walking."), M("The Flight into Egypt", "MAT 2:13-15", "", "At night, with a child, into a foreign country. She knows what refugees know."),
  M("The Loss of Jesus in the Temple", "LUK 2:43-50", "", "Three days of searching, the first taste of three days still to come."), M("Mary Meets Jesus on the Way to Calvary", "LUK 23:27-31", "", "There is nothing she can do but be there, and she is there."),
  M("The Crucifixion", "JHN 19:25-27", "", "She stands. Beside her Son’s cross she becomes the mother of every disciple."), M("Jesus Is Taken Down from the Cross", "JHN 19:38-40", "", "The arms that held him at Bethlehem hold him again."),
  M("The Burial of Jesus", "LUK 23:50-56", "", "The stone is closed. Hers is the faith that keeps vigil through the dark.")];
function sorrows() {
  const s = [st("x", "Sign of the Cross", "sign-of-the-cross"), st("x", "Act of Contrition", "act-of-contrition")];
  SORROWS.forEach((m, d) => {
    const big = d === 0 ? "m" : `l${d * 8 - 1}`;
    s.push({ bead: big, title: m.name, mystery: m, n: d }, st(big, "Our Father", "our-father", { d }));
    for (let i = 0; i < 7; i++) s.push(st(`l${d * 8 + i}`, "Hail Mary", "hail-mary", { note: `${i + 1} of 7`, d }));
  });
  for (let i = 0; i < 3; i++) s.push(st(`p${2 - i}`, "Hail Mary", "hail-mary", { note: `in honour of her tears, ${i + 1} of 3` }));
  s.push(st("x", "Closing", { en: "V. Pray for us, O most sorrowful Virgin,\nR. That we may be made worthy of the promises of Christ.\nMother most sorrowful, pray for us. Amen.", la: "" }));
  return s;
}
export const CHAPLETS = {
  rosary: { name: "Holy Rosary", loop: [10, 1, 10, 1, 10, 1, 10, 1, 10], pendant: [1, 0, 0, 0, 1], steps: rosary, word: "decade" },
  mercy: { name: "Chaplet of Divine Mercy", loop: [10, 1, 10, 1, 10, 1, 10, 1, 10], pendant: [1, 0, 0, 0, 1], steps: mercy, word: "decade", about: "Given to Saint Faustina in 1935 and prayed on ordinary rosary beads, especially at three o’clock, the hour of the Lord’s death. It takes about ten minutes." },
  sorrows: { name: "Seven Sorrows of Mary", loop: [7, 1, 7, 1, 7, 1, 7, 1, 7, 1, 7, 1, 7], pendant: [0, 0, 0], steps: sorrows, word: "sorrow", about: "Seven groups of seven Hail Marys, one for each sorrow of Our Lady. A devotion of the Servite order." },
};
export const stepText = (s, latin) => { const p = s.id ? PRAYER[s.id] : s; return (latin && p.la) || p.en; };

const S = (name, ref, med, pray) => ({ name, ref, med, pray });
export const STATIONS = [
  S("Jesus is condemned to death", "MAT 27:22-26", "Pilate washes his hands and an innocent man is sentenced. The Judge of the world is silent before a frightened judge.", "Lord, when I stay quiet to protect myself, give me the courage to stand by the truth and by you."),
  S("Jesus takes up his cross", "JHN 19:16-17", "The wood is laid on shoulders already torn. He does not drag it. He takes it up, because it is ours.", "Lord, help me to accept the cross that is really mine today, and to carry it with you."),
  S("Jesus falls the first time", "ISA 53:4-6", "The weight is too much for a human body, and he has a human body. God lies in the dust of a street.", "Lord, you know what it is to fall. Lift me when I am ashamed to get up."),
  S("Jesus meets his Mother", "LUK 2:34-35", "Their eyes meet in the crowd. No one records a word. She does not ask him to turn back.", "Mary, stay near to every mother who watches her child suffer, and stay near to me."),
  S("Simon of Cyrene helps Jesus", "MRK 15:20-22", "He was only passing by. He did not choose this, and it became the greatest thing he ever did.", "Lord, let me see you in the person whose burden interrupts my day."),
  S("Veronica wipes the face of Jesus", "ISA 53:2-3", "She cannot stop the soldiers. She can bring a cloth. Tradition says he left her his face.", "Lord, let no kindness seem too small to me, and print your likeness on my heart."),
  S("Jesus falls the second time", "PSA 38:6-10", "Help has come, and still he falls. Some burdens stay heavy even when they are shared.", "Lord, when I fall again into the same sin, do not let me fall into despair."),
  S("Jesus meets the women of Jerusalem", "LUK 23:27-31", "In his own agony he thinks of theirs. He turns their pity into a call to change.", "Lord, turn my feelings into conversion, and my tears into love that acts."),
  S("Jesus falls the third time", "LAM 3:27-32", "He is close to the top and has nothing left. He gets up on love alone.", "Lord, when I have no strength of my own, be my strength."),
  S("Jesus is stripped of his garments", "JHN 19:23-24", "They take the last thing he owns. He stands before the crowd as he came into the world, with nothing.", "Lord, clothe with dignity all who are humiliated, and free me from what I cling to."),
  S("Jesus is nailed to the cross", "LUK 23:33-34", "The hands that healed are fixed in place. While they work, he prays for them.", "Father, forgive me, and teach me to forgive those who have hurt me."),
  S("Jesus dies on the cross", "LUK 23:44-46", "The sun is darkened, the veil is torn, and a soldier begins to believe. It is finished.", "# Kneel in silence for a while.\nLord Jesus, you loved me to the end. Into your hands I commend my life and my death."),
  S("Jesus is taken down from the cross", "JHN 19:38-40", "The crowd has gone home. A few friends do the last thing love can do.", "Mary, hold those who mourn as you held your Son."),
  S("Jesus is laid in the tomb", "MAT 27:59-61", "The stone closes, and the women sit facing it. Everything is quiet, and nothing is over.", "Lord, when I can see no way ahead, keep me waiting for you until the morning."),
];

const N = (id, name, start, about, prayer, days) => ({ id, name, start, about, prayer: prayer.trim(), days: days.trim().split("\n").map((d) => { const [t, x] = d.split("|"); return { t: t.trim(), x: x?.trim() }; }) });
// start: "MM-DD", or "E+n" days from Easter.
export const NOVENAS = [
  N("christmas", "Christmas Novena", "12-16", "The nine days from 16 to 24 December. From the 17th the Church sings the seven O Antiphons, each a name for the one who is coming.", `
V. The Lord our King is near.
R. Come, let us adore him.
Father, make ready our hearts for the coming of your Son. As the days grow short, let our hope grow. Through Christ our Lord. Amen.`, `
Watching|The King is near. Come, let us adore him.
O Wisdom|O Wisdom, who came from the mouth of the Most High, reaching from end to end and ordering all things mightily and sweetly: come, and teach us the way of prudence.
O Adonai|O Adonai, and leader of the house of Israel, who appeared to Moses in the burning bush and gave him the law on Sinai: come, and redeem us with outstretched arm.
O Root of Jesse|O Root of Jesse, standing as a sign to the peoples, before whom kings shall shut their mouths: come, and deliver us, and do not delay.
O Key of David|O Key of David, and sceptre of the house of Israel, who opens and no one shuts, who shuts and no one opens: come, and bring the prisoner out of the prison house.
O Dayspring|O Dayspring, brightness of light eternal, and sun of justice: come, and enlighten those who sit in darkness and in the shadow of death.
O King of the Nations|O King of the nations and their desire, the cornerstone who makes both one: come, and save the human race, which you formed from clay.
O Emmanuel|O Emmanuel, our king and lawgiver, the hope of the nations and their Saviour: come, and save us, O Lord our God.
Tonight|Today you will know that the Lord is coming, and in the morning you will see his glory.`),
  N("holy-spirit", "Novena to the Holy Spirit", "E+40", "The first novena of all. After the Ascension the apostles prayed nine days with Mary until Pentecost.", `
Come, Holy Spirit, fill the hearts of thy faithful, and enkindle in them the fire of thy love.
V. Send forth thy Spirit, and they shall be created,
R. And thou shalt renew the face of the earth.
# Our Father, Hail Mary, Glory Be.`, `
Waiting with Mary|For the grace to wait in prayer.
Wisdom|To taste and love the things of God above all else.
Understanding|To see deeply into the truths of faith.
Counsel|To know the right thing to do, and when.
Fortitude|To do what is right when it is hard.
Knowledge|To see created things as God sees them.
Piety|To love God as a Father and others as his children.
Fear of the Lord|To dread nothing but losing him.
The fruits of the Spirit|For love, joy, peace, patience, kindness and the rest to ripen in us.`),
  N("divine-mercy", "Divine Mercy Novena", "E-2", "Begins on Good Friday and ends on the eve of Divine Mercy Sunday. Each day a different group of people is brought to the mercy of Christ, and the Chaplet is prayed.", `
Merciful Jesus, receive into your most compassionate Heart those I bring to you today, and never let them leave it. Eternal Father, look upon them for the sake of the Passion of your Son.
Jesus, I trust in you. Amen.
# Then pray the Chaplet of Divine Mercy.`, `
All people, especially sinners
Priests and religious
The devout and faithful
Those who do not believe in God and those who do not yet know him
Christians separated from the Church
The meek and humble, and little children
Those who especially honour his mercy
The souls in purgatory
The lukewarm`),
  N("sacred-heart", "Novena to the Sacred Heart", "E+59", "Ends on the eve of the feast of the Sacred Heart.", `
O Jesus, you have said: ask and you shall receive, seek and you shall find, knock and it shall be opened to you. Behold, I knock, I seek and I ask for the grace I name before you now.
# Name your intention. Our Father, Hail Mary, Glory Be.
V. Sacred Heart of Jesus,
R. I trust in you.`, `
The Heart that loved us first
The Heart formed beneath the heart of Mary
The Heart gentle and humble
The Heart that welcomes sinners
The Heart moved with pity for the crowd
The Heart troubled in the garden
The Heart opened by the lance
The Heart alive in the Eucharist
The Heart that reigns for ever`),
  N("st-joseph", "Novena to Saint Joseph", "03-10", "Ends on the eve of his solemnity, 19 March.", `
O glorious Saint Joseph, faithful follower of Jesus Christ, to you we raise our hearts and hands to ask your powerful intercession in obtaining from the kind heart of Jesus all the help and graces we need, and in particular the favour we now ask.
# Name your intention. Our Father, Hail Mary, Glory Be.
V. Saint Joseph, guardian of the Redeemer,
R. pray for us.`, `
Joseph the just man
Joseph the husband of Mary
Joseph who listened in dreams
Joseph at the manger
Joseph the refugee
Joseph the worker
Joseph the teacher of Jesus
Joseph the silent
Joseph, patron of a happy death`),
  N("st-therese", "Novena to Saint Thérèse", "09-22", "Ends on the eve of her memorial, 1 October. She promised to spend her heaven doing good on earth.", `
Saint Thérèse, Little Flower, you trusted God as a child trusts a father. Pick for me a rose from the heavenly garden, and ask of God the favour I place in your hands.
# Name your intention. Our Father, Hail Mary, Glory Be.
V. Saint Thérèse of the Child Jesus,
R. pray for us.`, `
Trust like a child’s
Small things with great love
Patience with difficult people
Hidden sacrifices
Prayer in dryness
Zeal for souls
Love for priests and missionaries
Peace in suffering
Love is my vocation`),
  N("st-jude", "Novena to Saint Jude", "10-19", "Ends on the eve of his feast, 28 October. For causes that seem past hope.", `
Most holy apostle Saint Jude, faithful servant and friend of Jesus, the Church honours you as the patron of difficult and desperate cases. Pray for me, for I feel helpless and alone. Bring me the consolation and help of heaven in my need.
# Name your intention. Our Father, Hail Mary, Glory Be.
V. Saint Jude, hope of the hopeless,
R. pray for us.`, `
For hope when hope is thin
For the sick and those who love them
For work and daily bread
For families that are divided
For those in the grip of addiction
For the anxious and depressed
For those facing a hard decision
For those far from the faith
In thanksgiving for what God will do`),
  N("immaculate-conception", "Novena to the Immaculate Conception", "11-29", "Ends on the eve of the solemnity, 8 December.", `
O Mary, conceived without sin, pray for us who have recourse to you. By the grace that kept you free from every stain, obtain for us clean hearts, and the favour we ask of your Son.
# Name your intention. Our Father, Hail Mary, Glory Be.`, `
Mary, chosen before time
Mary, promised in the garden
Mary, full of grace
Mary, the new Eve
Mary, ark of the covenant
Mary, humble handmaid
Mary, refuge of sinners
Mary, queen of peace
Mary, our mother`),
];

export const EXAMEN = [
  ["Be still", "Sit quietly. God is here, and he looks at you with love. Ask the Holy Spirit to show you your day as he sees it."],
  ["Give thanks", "Walk back through the day. What was a gift? A person, a meal, a word, a moment of rest. Thank God for each by name."],
  ["Look honestly", "Where did you feel close to God, and where did you turn away? Notice what stirred you: joy, anger, fear, peace."],
  ["Ask forgiveness", "Tell him what you are sorry for, plainly. Then stop. He has already heard you."],
  ["Look to tomorrow", "What will you need? Ask for that grace. Choose one small thing to do with love, and end with the Our Father."],
];

export const EXAMINATION = [
  ["I am the Lord your God: you shall not have strange gods before me", ["Have I gone days without praying?", "Have I put money, success, a person or my phone ahead of God?", "Have I despaired of God’s mercy, or presumed on it?", "Have I turned to horoscopes, fortune telling or the occult?", "Have I hidden or denied my faith out of fear?", "Have I received Communion while aware of grave sin?"]],
  ["You shall not take the name of the Lord your God in vain", ["Have I used God’s name carelessly or in anger?", "Have I broken an oath or a promise made to God?", "Have I mocked holy people or holy things?"]],
  ["Remember to keep holy the Lord’s Day", ["Have I missed Mass on a Sunday or holy day through my own fault?", "Have I come late or been willingly distracted?", "Have I made Sunday a day like any other, or kept others from rest?", "Have I kept the days of fasting and abstinence?"]],
  ["Honour your father and your mother", ["Have I been disrespectful, impatient or neglectful toward my parents?", "Have I given my children my time, my example and the faith?", "Have I been unkind to my husband, wife, brothers or sisters?", "Have I respected those with rightful authority?"]],
  ["You shall not kill", ["Have I hurt anyone in body or in spirit?", "Have I had, encouraged or helped with an abortion?", "Have I held on to hatred, or refused to forgive?", "Have I harmed myself through drink, drugs, or neglect of my health?", "Have I driven or acted in ways that put others in danger?", "Have I ignored someone in serious need?"]],
  ["You shall not commit adultery", ["Have I been unfaithful in deed or in desire?", "Have I engaged in sexual activity outside marriage or alone?", "Have I looked at pornography?", "Have I treated anyone as an object?", "Have I been open to life in my marriage?"]],
  ["You shall not steal", ["Have I taken or kept what is not mine?", "Have I cheated, wasted time I was paid for, or paid unjustly?", "Have I damaged what belongs to others without making it good?", "Have I been generous to the poor and to the Church?"]],
  ["You shall not bear false witness against your neighbour", ["Have I lied?", "Have I gossiped, or revealed faults without good reason?", "Have I damaged someone’s name, and have I tried to repair it?", "Have I judged others rashly?"]],
  ["You shall not covet your neighbour’s wife", ["Have I dwelt on impure thoughts or fantasies?", "Have I guarded what I watch, read and listen to?", "Have I put a marriage, mine or another’s, at risk?"]],
  ["You shall not covet your neighbour’s goods", ["Have I been envious of what others have or are?", "Have I been greedy, or never satisfied?", "Have I been ungrateful for what God has given me?"]],
];
export const CONFESSION = [
  ["Pray", "Ask the Holy Spirit for light. Remember that you are going to meet a Father, not a prosecutor."],
  ["Look", "Examine your conscience since your last good confession."],
  ["Greet", "Make the Sign of the Cross and say: “Bless me, Father, for I have sinned. It has been [how long] since my last confession.”"],
  ["Confess", "Say all mortal sins, by kind and roughly how many times, and any venial sins you wish. If you are nervous or have forgotten how, tell the priest and he will help. End with: “For these and all my sins, I am sorry.”"],
  ["Listen", "The priest may offer advice and will give you a penance."],
  ["Be sorry", "Pray an Act of Contrition aloud."],
  ["Receive", "The priest gives absolution. Your sins are forgiven. Answer “Amen.”"],
  ["Go in peace", "Do your penance soon, and thank God."],
];

export const FAITH = [
  { id: "commandments", t: "The Ten Commandments", src: "Exodus 20, Deuteronomy 5", list: EXAMINATION.map(([c]) => c) },
  { id: "great-commandments", t: "The Two Great Commandments", src: "Matthew 22:37–40", list: ["You shall love the Lord your God with all your heart, with all your soul and with all your mind.", "You shall love your neighbour as yourself."] },
  { id: "beatitudes", t: "The Beatitudes", src: "Matthew 5:3–12", list: ["Blessed are the poor in spirit, for theirs is the kingdom of heaven.", "Blessed are those who mourn, for they shall be comforted.", "Blessed are the meek, for they shall inherit the earth.", "Blessed are those who hunger and thirst for righteousness, for they shall be filled.", "Blessed are the merciful, for they shall obtain mercy.", "Blessed are the pure in heart, for they shall see God.", "Blessed are the peacemakers, for they shall be called children of God.", "Blessed are those who are persecuted for righteousness’ sake, for theirs is the kingdom of heaven."] },
  { id: "sacraments", t: "The Seven Sacraments", src: "Catechism 1113, 1210", list: ["Baptism: we are washed of sin, reborn as children of God and joined to the Church.", "Confirmation: the Holy Spirit strengthens us to live and witness to the faith.", "Eucharist: Christ’s true Body and Blood, the source and summit of Christian life.", "Penance: sins after Baptism are forgiven and we are reconciled with God and the Church.", "Anointing of the Sick: grace, peace and courage in serious illness or old age.", "Holy Orders: bishops, priests and deacons are ordained to serve in Christ’s name.", "Matrimony: a man and a woman are joined for life in a covenant of love open to children."] },
  { id: "precepts", t: "The Precepts of the Church", src: "Catechism 2041–2043", list: ["Attend Mass on Sundays and holy days of obligation, and rest from servile work.", "Confess your sins at least once a year.", "Receive Holy Communion at least during the Easter season.", "Observe the days of fasting and abstinence.", "Help to provide for the needs of the Church."] },
  { id: "corporal", t: "Corporal Works of Mercy", src: "Matthew 25:31–46; Tobit 4 and 12", list: ["Feed the hungry", "Give drink to the thirsty", "Clothe the naked", "Shelter the homeless", "Visit the sick", "Visit the imprisoned", "Bury the dead"] },
  { id: "spiritual", t: "Spiritual Works of Mercy", src: "Catechism 2447", list: ["Counsel the doubtful", "Instruct the ignorant", "Admonish the sinner", "Comfort the sorrowful", "Forgive injuries", "Bear wrongs patiently", "Pray for the living and the dead"] },
  { id: "gifts", t: "Gifts of the Holy Spirit", src: "Isaiah 11:2–3; Catechism 1831", list: ["Wisdom", "Understanding", "Counsel", "Fortitude", "Knowledge", "Piety", "Fear of the Lord"] },
  { id: "fruits", t: "Fruits of the Holy Spirit", src: "Galatians 5:22–23; Catechism 1832", list: ["Charity", "Joy", "Peace", "Patience", "Kindness", "Goodness", "Generosity", "Gentleness", "Faithfulness", "Modesty", "Self-control", "Chastity"] },
  { id: "virtues", t: "The Virtues", src: "Catechism 1803–1829", list: ["Faith, hope and charity: the theological virtues, given by God and directed to him.", "Prudence: seeing the true good and the right way to it.", "Justice: giving God and neighbour what is their due.", "Fortitude: firmness in difficulty.", "Temperance: mastery over pleasures and desires."] },
  { id: "capital-sins", t: "The Capital Sins and Their Remedies", src: "Catechism 1866", list: ["Pride, healed by humility", "Avarice, healed by generosity", "Envy, healed by kindness", "Wrath, healed by patience", "Lust, healed by chastity", "Gluttony, healed by temperance", "Sloth, healed by diligence"] },
  { id: "last-things", t: "The Four Last Things", src: "Catechism 1020–1060", list: ["Death", "Judgement", "Heaven", "Hell"] },
  { id: "marks", t: "The Marks of the Church", src: "Catechism 811", list: ["One", "Holy", "Catholic", "Apostolic"] },
  { id: "fasting", t: "Fasting and Abstinence", src: "Canons 1249–1253", list: ["Ash Wednesday and Good Friday are days of fasting: one full meal, and two smaller meals that together do not equal it. Fasting binds from 18 to 59.", "Meat is not eaten on Ash Wednesday, Good Friday and the Fridays of Lent, from age 14.", "Every Friday is a day of penance. In the United States another penance may take the place of abstaining from meat outside Lent.", "Fast from food and drink, except water and medicine, for one hour before Holy Communion.", "The sick, the pregnant and those nursing are not bound. Do not fast if it would harm you."] },
];

export const MASS = [
  { t: "Introductory Rites", x: "We gather, sing, and make the Sign of the Cross. We admit our sins and ask for mercy. On Sundays outside Advent and Lent, and on feasts, we sing the Gloria. The priest gathers our prayers in the Collect.", say: [["Dominus vobiscum.", "Et cum spiritu tuo.", "The Lord be with you. And with your spirit."], ["Kyrie, eleison.", "Kyrie, eleison.", "Lord, have mercy."]], p: ["confiteor", "gloria"], posture: "Stand" },
  { t: "Liturgy of the Word", x: "God speaks to his people. On Sundays there are a first reading, a psalm, a second reading and the Gospel. We stand for the Gospel, and trace a small cross on forehead, lips and breast: may his word be in my mind, on my lips and in my heart. After the homily we profess the Creed and pray for the Church and the world.", say: [["Verbum Domini.", "Deo gratias.", "The word of the Lord. Thanks be to God."], ["Verbum Domini.", "Laus tibi, Christe.", "The Gospel of the Lord. Praise to you, Lord Jesus Christ."]], p: ["nicene-creed"], posture: "Sit, and stand for the Gospel", readings: true },
  { t: "Preparation of the Gifts", x: "Bread, wine and our offerings are brought to the altar. Place your own week on the paten with them: work, worry, thanks, and the people you carry.", say: [], p: [], posture: "Sit" },
  { t: "The Eucharistic Prayer", x: "The heart of the Mass. We lift up our hearts and sing the Holy, Holy, Holy with the angels. By the power of the Holy Spirit and the words of Christ, bread and wine become his Body and Blood, and his one sacrifice on the Cross is made present. At the elevation, look up and adore him. Our great Amen is our signature on it all.", say: [["Sursum corda.", "Habemus ad Dominum.", "Lift up your hearts. We lift them up to the Lord."], ["Gratias agamus Domino Deo nostro.", "Dignum et iustum est.", "Let us give thanks to the Lord our God. It is right and just."], ["Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth.", "Pleni sunt caeli et terra gloria tua. Hosanna in excelsis.", "Holy, holy, holy. Heaven and earth are full of your glory."]], p: [], posture: "Kneel" },
  { t: "The Communion Rite", x: "We pray the Our Father, share the peace of Christ, and call on the Lamb of God. Catholics who are in a state of grace and have fasted one hour may receive. Others may stay in their place or come forward for a blessing where that is the custom, and make a spiritual communion.", say: [["Agnus Dei, qui tollis peccata mundi,", "miserere nobis.", "Lamb of God, who take away the sins of the world, have mercy on us."], ["Corpus Christi.", "Amen.", "The Body of Christ. Amen."]], p: ["our-father", "before-communion", "anima-christi", "spiritual-communion", "prayer-before-crucifix"], posture: "Stand, then kneel" },
  { t: "Concluding Rites", x: "We are blessed and sent. The word Mass comes from the dismissal: what we have received is meant to be carried out of the door.", say: [["Ite, missa est.", "Deo gratias.", "Go forth, the Mass is ended. Thanks be to God."]], p: ["st-michael"], posture: "Stand" },
];
