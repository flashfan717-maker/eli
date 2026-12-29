// Fixed-date celebrations. MM-DD | rank | colour | name | region | short life
// rank: S solemnity, L feast of the Lord, F feast, M memorial, O optional memorial
// colour: w white, r red, v violet. region: empty = everywhere, US = only in the US, GEN = not in the US.
const DATA = `
01-01|S|w|Mary, the Holy Mother of God||The octave day of Christmas honours Mary under her greatest title, Theotokos, defined at Ephesus in 431: the child she bore is God.
01-02|M|w|Saints Basil the Great and Gregory Nazianzen||Fourth-century friends, bishops and Doctors who defended the divinity of Christ and the Holy Spirit. Basil also built a city of hospitals and hostels for the poor.
01-03|O|w|The Most Holy Name of Jesus||Honours the name given by the angel, at which every knee should bend. Saint Bernardine of Siena spread the devotion with the monogram IHS.
01-04|M|w|Saint Elizabeth Ann Seton|US|1774–1821. A widow and convert who founded the Sisters of Charity in Maryland and opened free Catholic schools. The first saint born in the United States.
01-05|M|w|Saint John Neumann|US|1811–1860. Bohemian immigrant, Redemptorist and bishop of Philadelphia who organised the first diocesan school system in America.
01-06|O|w|Saint André Bessette|US|1845–1937. The humble doorkeeper of a Montreal college whose trust in Saint Joseph drew thousands of the sick and built the great Oratory.
01-07|O|w|Saint Raymond of Penyafort||c. 1175–1275. Dominican master and canon lawyer who arranged the Church's laws for Pope Gregory IX and lived to be nearly one hundred.
01-13|O|w|Saint Hilary of Poitiers||c. 315–367. Bishop and Doctor, exiled for holding against the Arians that the Son is true God.
01-17|M|w|Saint Anthony, Abbot||251–356. Hearing "go, sell what you have," he gave everything away and went into the Egyptian desert. He is the father of monks.
01-20|O|r|Saint Fabian||Pope from 236, martyred in 250 as one of the first victims of the persecution of Decius.
01-20|O|r|Saint Sebastian||Roman martyr of the late third century, by tradition a soldier shot with arrows, then beaten to death when he survived. Patron of athletes.
01-21|M|r|Saint Agnes||A Roman girl of twelve or thirteen, martyred about 304 because she would have no spouse but Christ. Her emblem is a lamb.
01-22|O|w|Day of Prayer for the Legal Protection of Unborn Children|US|In the dioceses of the United States, a day of prayer and penance for the full restoration of the right to life.
01-22|O|r|Saint Vincent of Saragossa|GEN|Deacon and first martyr of Spain, tortured to death at Valencia in 304.
01-23|O|r|Saint Vincent of Saragossa|US|Deacon and first martyr of Spain, tortured to death at Valencia in 304.
01-23|O|w|Saint Marianne Cope|US|1838–1918. Franciscan sister from New York who served people with leprosy on Molokai for thirty years.
01-24|M|w|Saint Francis de Sales||1567–1622. The gentle bishop of Geneva whose Introduction to the Devout Life taught that holiness is for every walk of life. Patron of writers.
01-25|F|w|The Conversion of Saint Paul the Apostle||On the Damascus road the persecutor met the risen Lord: "Saul, Saul, why do you persecute me?"
01-26|M|w|Saints Timothy and Titus||Companions of Saint Paul, bishops of Ephesus and Crete, to whom three New Testament letters are addressed.
01-27|O|w|Saint Angela Merici||1474–1540. Founder of the Ursulines, the first order of women devoted to teaching girls.
01-28|M|w|Saint Thomas Aquinas||1225–1274. Dominican, Doctor and author of the Summa Theologiae and the hymns of Corpus Christi. Patron of students.
01-31|M|w|Saint John Bosco||1815–1888. Priest of Turin who gathered street boys into schools and workshops and governed them by reason, religion and kindness.
02-02|L|w|The Presentation of the Lord||Forty days after Christmas, Simeon takes the child in his arms and names him a light to the Gentiles. Candles are blessed today.
02-03|O|r|Saint Blaise||Bishop of Sebaste in Armenia, martyred about 316. Throats are blessed today, for the child he saved from choking.
02-03|O|w|Saint Ansgar||801–865. The monk and bishop who first carried the Gospel to Denmark and Sweden.
02-05|M|r|Saint Agatha||Virgin martyred at Catania in Sicily about 251. Named in the Roman Canon and invoked by those with breast cancer.
02-06|M|r|Saint Paul Miki and Companions||Twenty-six Christians crucified at Nagasaki in 1597. Paul Miki, a Jesuit, preached forgiveness from his cross.
02-08|O|w|Saint Jerome Emiliani||1486–1537. A soldier converted in prison who founded homes for orphans. Patron of abandoned children.
02-08|O|w|Saint Josephine Bakhita||c. 1869–1947. Kidnapped into slavery in Sudan, freed in Italy, she became a Canossian sister known for her joy and forgiveness.
02-10|M|w|Saint Scholastica||c. 480–547. Twin sister of Saint Benedict, whose prayer for one more evening of holy talk brought a storm that kept him with her.
02-11|O|w|Our Lady of Lourdes||In 1858 the Virgin appeared to Bernadette Soubirous and called herself the Immaculate Conception. Today is also the World Day of the Sick.
02-14|M|w|Saints Cyril and Methodius||Ninth-century brothers, apostles of the Slavs, who gave them an alphabet and the liturgy in their own tongue. Co-patrons of Europe.
02-17|O|w|The Seven Holy Founders of the Servite Order||Seven merchants of Florence who left trade about 1233 to live in prayer and devotion to Our Lady's sorrows.
02-21|O|w|Saint Peter Damian||1007–1072. Hermit, cardinal and Doctor who worked hard for the reform of the clergy.
02-22|F|w|The Chair of Saint Peter the Apostle||A feast of the teaching office Christ gave to Peter and his successors: "On this rock I will build my Church."
02-23|M|r|Saint Polycarp||Disciple of Saint John and bishop of Smyrna, burned about 155: "Eighty-six years I have served him, and he has done me no wrong."
02-27|O|w|Saint Gregory of Narek||c. 950–1003. Armenian monk, poet of the Book of Lamentations and Doctor of the Church.
03-03|O|w|Saint Katharine Drexel|US|1858–1955. Philadelphia heiress who spent her fortune on schools for Native and Black Americans and founded the Sisters of the Blessed Sacrament.
03-04|O|w|Saint Casimir||1458–1484. Prince of Poland and Lithuania who chose prayer, chastity and the poor over war and marriage.
03-07|M|r|Saints Perpetua and Felicity||A young noblewoman and her enslaved companion, both new mothers, martyred together at Carthage in 203.
03-08|O|w|Saint John of God||1495–1550. Portuguese soldier turned nurse, whose hospital in Granada began an order devoted to the sick.
03-09|O|w|Saint Frances of Rome||1384–1440. Wife, mother and founder who fed Rome's hungry in famine and plague and was guided by her guardian angel.
03-17|O|w|Saint Patrick||c. 385–461. Taken to Ireland as a slave, he escaped, then returned as its bishop to preach the Trinity to his captors.
03-18|O|w|Saint Cyril of Jerusalem||c. 315–387. Bishop and Doctor whose instructions to the newly baptised still explain the sacraments.
03-19|S|w|Saint Joseph, Spouse of the Blessed Virgin Mary||The just man who obeyed in silence and guarded Jesus and Mary. Patron of the universal Church, of workers and of a happy death.
03-23|O|w|Saint Turibius of Mogrovejo||1538–1606. Archbishop of Lima who walked his vast diocese, learned its languages and defended its native peoples.
03-25|S|w|The Annunciation of the Lord||Nine months before Christmas, Mary says "let it be done to me," and the Word becomes flesh.
04-02|O|w|Saint Francis of Paola||1416–1507. Calabrian hermit who founded the Minims and lived a perpetual Lent.
04-04|O|w|Saint Isidore||c. 560–636. Bishop of Seville and Doctor who gathered the learning of the ancient world into one encyclopedia.
04-05|O|w|Saint Vincent Ferrer||1350–1419. Dominican preacher who crossed Europe on foot calling people to penance during the Western Schism.
04-07|M|w|Saint John Baptist de la Salle||1651–1719. Gave up his wealth to found the Brothers of the Christian Schools. Patron of teachers.
04-11|M|r|Saint Stanislaus||Bishop of Kraków, killed at the altar in 1079 by King Bolesław II, whose crimes he had rebuked.
04-13|O|r|Saint Martin I||Pope who condemned the claim that Christ had no human will, and died in exile in the Crimea in 655.
04-21|O|w|Saint Anselm||1033–1109. Archbishop of Canterbury and Doctor whose theology was "faith seeking understanding."
04-23|O|r|Saint George||Martyred at Lydda about 303. The legend of the dragon made him the model of Christian courage.
04-23|O|r|Saint Adalbert||Bishop of Prague and missionary to the Prussians, martyred in 997.
04-24|O|r|Saint Fidelis of Sigmaringen||A lawyer for the poor who became a Capuchin and was killed preaching in Switzerland in 1622.
04-25|F|r|Saint Mark, Evangelist||Companion of Peter and Paul, writer of the earliest Gospel, and by tradition founder of the Church in Alexandria.
04-28|O|r|Saint Peter Chanel||Marist missionary clubbed to death on Futuna in 1841. Within a few years the whole island was Christian.
04-28|O|w|Saint Louis Grignion de Montfort||1673–1716. French preacher who taught total consecration to Jesus through Mary.
04-29|M|w|Saint Catherine of Siena||1347–1380. Mystic and Doctor who nursed the plague-stricken and persuaded the pope to return from Avignon to Rome.
04-30|O|w|Saint Pius V||1504–1572. Dominican pope who carried out the reforms of Trent and asked Christendom to pray the Rosary before Lepanto.
05-01|O|w|Saint Joseph the Worker||Set on Labour Day by Pius XII in 1955 to honour human work in the light of the carpenter of Nazareth.
05-02|M|w|Saint Athanasius||c. 296–373. Bishop of Alexandria, exiled five times for confessing that the Son is of one being with the Father.
05-03|F|r|Saints Philip and James, Apostles||Philip said "Come and see" to Nathanael. James, son of Alphaeus, is honoured as the first bishop of Jerusalem.
05-10|O|w|Saint John of Avila||1499–1569. The apostle of Andalusia, spiritual guide to many saints and Doctor of the Church.
05-10|O|w|Saint Damien de Veuster|US|1840–1889. Belgian priest who chose to live among the people with leprosy on Molokai and died as one of them.
05-12|O|r|Saints Nereus and Achilleus||Roman soldiers who threw down their weapons when they came to faith, and were martyred about 300.
05-12|O|r|Saint Pancras||A boy of fourteen, by tradition, martyred at Rome under Diocletian.
05-13|O|w|Our Lady of Fatima||In 1917 the Virgin appeared to three shepherd children in Portugal and asked for prayer, penance and the daily Rosary.
05-14|F|r|Saint Matthias, Apostle||Chosen by lot to take the place of Judas, because he had been with Jesus from the baptism of John.
05-15|O|w|Saint Isidore|US|c. 1080–1130. A farm labourer of Madrid who prayed as he ploughed. Patron of farmers, with his wife Maria.
05-18|O|r|Saint John I||Pope who died in prison at Ravenna in 526 after an embassy to Constantinople.
05-20|O|w|Saint Bernardine of Siena||1380–1444. Franciscan preacher of the Holy Name of Jesus, heard by crowds in every city of Italy.
05-21|O|r|Saint Christopher Magallanes and Companions||Priests and laymen killed in Mexico between 1915 and 1937 for keeping the sacraments alive under persecution.
05-22|O|w|Saint Rita of Cascia||c. 1381–1457. Wife, mother, widow and Augustinian nun who made peace between feuding families. Invoked in impossible causes.
05-25|O|w|Saint Bede the Venerable||673–735. Monk of Jarrow, Doctor and father of English history, who died singing the Glory Be.
05-25|O|w|Saint Gregory VII||c. 1020–1085. Pope who fought to free the Church from the control of princes and died in exile.
05-25|O|w|Saint Mary Magdalene de' Pazzi||1566–1607. Carmelite of Florence, a mystic who offered great suffering for the renewal of the Church.
05-26|M|w|Saint Philip Neri||1515–1595. The joyful apostle of Rome, who won hearts with humour, music and long hours in the confessional.
05-27|O|w|Saint Augustine of Canterbury||The monk Gregory the Great sent to England in 597, who baptised King Ethelbert and became the first archbishop.
05-29|O|w|Saint Paul VI||1897–1978. Pope who brought the Second Vatican Council to its close and wrote Humanae Vitae.
05-31|F|w|The Visitation of the Blessed Virgin Mary||Mary hurries to Elizabeth, the child leaps in the womb, and the Magnificat is sung.
06-01|M|r|Saint Justin||c. 100–165. A philosopher who found in Christ the truth he had sought, defended the faith in writing and was beheaded at Rome.
06-02|O|r|Saints Marcellinus and Peter||A priest and an exorcist beheaded at Rome in 304, both named in the Roman Canon.
06-03|M|r|Saint Charles Lwanga and Companions||Twenty-two young men of Uganda killed in 1886 and 1887 for refusing the king and professing Christ.
06-05|M|r|Saint Boniface||c. 675–754. The English monk who became the apostle of Germany and was martyred in Frisia.
06-06|O|w|Saint Norbert||c. 1080–1134. Founder of the Premonstratensians and archbishop of Magdeburg, devoted to the Eucharist.
06-09|O|w|Saint Ephrem||c. 306–373. Syrian deacon and Doctor, called the Harp of the Holy Spirit for his hymns.
06-11|M|r|Saint Barnabas, Apostle||The "son of encouragement" who vouched for Paul and travelled with him on the first mission.
06-13|M|w|Saint Anthony of Padua||1195–1231. Portuguese Franciscan, brilliant preacher and Doctor, asked by many to find what is lost.
06-19|O|w|Saint Romuald||c. 951–1027. Founder of the Camaldolese, who joined the hermit's solitude to the monk's community.
06-21|M|w|Saint Aloysius Gonzaga||1568–1591. Heir to a marquisate who became a Jesuit and died at twenty-three nursing plague victims. Patron of youth.
06-22|O|w|Saint Paulinus of Nola||c. 354–431. Roman senator and poet who, with his wife, gave away a fortune and became a bishop.
06-22|O|r|Saints John Fisher and Thomas More||A bishop and a chancellor beheaded in 1535 for refusing Henry VIII's claim over the Church: "the King's good servant, and God's first."
06-24|S|w|The Nativity of Saint John the Baptist||The forerunner is born as the days begin to shorten: "He must increase, I must decrease."
06-27|O|w|Saint Cyril of Alexandria||c. 376–444. Bishop and Doctor who upheld at Ephesus the title Mother of God.
06-28|M|r|Saint Irenaeus||c. 130–202. Bishop of Lyon, taught by Polycarp, who answered the Gnostics from the apostolic faith. Doctor of Unity.
06-29|S|r|Saints Peter and Paul, Apostles||The fisherman and the scholar, martyred at Rome under Nero, on whose witness the Church of Rome stands.
06-30|O|r|The First Martyrs of the Holy Roman Church||Christians blamed by Nero for the fire of Rome in 64 and killed in the circus and gardens.
07-01|O|w|Saint Junípero Serra|US|1713–1784. Franciscan who left a professor's chair in Mallorca to found nine of the California missions.
07-03|F|r|Saint Thomas, Apostle||He doubted, then made the highest confession in the Gospels: "My Lord and my God!" By tradition the apostle of India.
07-04|O|w|Independence Day|US|In the United States, a day to pray for the nation, for just laws and for peace.
07-04|O|w|Saint Elizabeth of Portugal|GEN|1271–1336. Queen and peacemaker who twice rode between armies to stop a war, and died a Franciscan tertiary.
07-05|O|w|Saint Elizabeth of Portugal|US|1271–1336. Queen and peacemaker who twice rode between armies to stop a war, and died a Franciscan tertiary.
07-05|O|w|Saint Anthony Zaccaria||1502–1539. Physician turned priest who founded the Barnabites and spread Eucharistic adoration.
07-06|O|r|Saint Maria Goretti||1890–1902. Killed at eleven resisting an attacker, she forgave him as she died. He was present at her canonisation.
07-09|O|r|Saint Augustine Zhao Rong and Companions||One hundred and twenty martyrs of China, from 1648 to 1930, most of them lay people.
07-11|M|w|Saint Benedict||c. 480–547. His Rule, a balance of prayer and work, shaped the monks and the civilisation of the West. Patron of Europe.
07-13|O|w|Saint Henry||973–1024. Holy Roman Emperor who, with his wife Saint Cunegunde, founded churches and supported reform.
07-14|M|w|Saint Kateri Tekakwitha|US|1656–1680. Mohawk and Algonquin convert, scarred by smallpox, steadfast in prayer. The first Native American saint.
07-14|O|w|Saint Camillus de Lellis|GEN|1550–1614. A gambler and soldier who found God, founded an order of nurses and marked them with a red cross.
07-15|M|w|Saint Bonaventure||1221–1274. Franciscan minister general and Doctor whose theology is a journey of the soul into God.
07-16|O|w|Our Lady of Mount Carmel||Patroness of the Carmelites, who trace their beginnings to hermits on Elijah's mountain. Her sign is the brown scapular.
07-18|O|w|Saint Camillus de Lellis|US|1550–1614. A gambler and soldier who found God, founded an order of nurses and marked them with a red cross.
07-20|O|r|Saint Apollinaris||First bishop of Ravenna, venerated as a martyr from the earliest centuries.
07-21|O|w|Saint Lawrence of Brindisi||1559–1619. Capuchin preacher and Doctor who knew the Bible by heart in its original tongues.
07-22|F|w|Saint Mary Magdalene||Freed by Jesus, faithful at the Cross, and first to see him risen. Apostle to the Apostles.
07-23|O|w|Saint Bridget||1303–1373. Swedish mother of eight, mystic and founder, who urged the popes to return to Rome. Co-patron of Europe.
07-24|O|w|Saint Sharbel Makhlūf||1828–1898. Maronite monk and hermit of Lebanon, known for countless healings.
07-25|F|r|Saint James, Apostle||Son of Zebedee and brother of John, the first apostle to be martyred, in 44. Pilgrims walk to his shrine at Compostela.
07-26|M|w|Saints Joachim and Anne||Named by ancient tradition as the parents of Mary. Patrons of grandparents.
07-29|M|w|Saints Martha, Mary and Lazarus||The household at Bethany where Jesus was a friend and guest, and where he showed himself the Resurrection and the Life.
07-30|O|w|Saint Peter Chrysologus||c. 380–450. Bishop of Ravenna and Doctor, "golden-worded" for his short, clear sermons.
07-31|M|w|Saint Ignatius of Loyola||1491–1556. A wounded soldier converted by reading, who wrote the Spiritual Exercises and founded the Society of Jesus.
08-01|M|w|Saint Alphonsus Liguori||1696–1787. Lawyer, founder of the Redemptorists, moral theologian and Doctor, who wrote the best-loved Way of the Cross.
08-02|O|w|Saint Eusebius of Vercelli||c. 283–371. Bishop exiled for refusing to condemn Athanasius.
08-02|O|w|Saint Peter Julian Eymard||1811–1868. French priest who founded the Blessed Sacrament Fathers for Eucharistic adoration.
08-04|M|w|Saint John Vianney||1786–1859. The Curé of Ars, who heard confessions for up to sixteen hours a day. Patron of parish priests.
08-05|O|w|The Dedication of the Basilica of Saint Mary Major||The oldest great church in the West dedicated to the Mother of God, rebuilt after the Council of Ephesus.
08-06|L|w|The Transfiguration of the Lord||On the mountain the three disciples see his glory, that the scandal of the Cross may not overcome them.
08-07|O|r|Saint Sixtus II and Companions||Pope seized while teaching in the catacombs in 258 and beheaded with his deacons.
08-07|O|w|Saint Cajetan||1480–1547. Reforming priest who founded the Theatines and lent to the poor without interest.
08-08|M|w|Saint Dominic||c. 1170–1221. Founder of the Order of Preachers, who spoke only with God or about God.
08-09|O|r|Saint Teresa Benedicta of the Cross||1891–1942. Edith Stein, Jewish philosopher, convert and Carmelite, killed at Auschwitz. Co-patron of Europe.
08-10|F|r|Saint Lawrence||Deacon of Rome, martyred in 258. Asked for the Church's treasure, he brought the poor.
08-11|M|w|Saint Clare||1194–1253. She followed Francis into poverty and founded the Poor Clares at San Damiano.
08-12|O|w|Saint Jane Frances de Chantal||1572–1641. Widow and mother who founded the Order of the Visitation with Francis de Sales.
08-13|O|r|Saints Pontian and Hippolytus||A pope and his rival, reconciled in the mines of Sardinia, where both died for the faith about 235.
08-14|M|r|Saint Maximilian Kolbe||1894–1941. Franciscan who took the place of a condemned father in the starvation bunker at Auschwitz.
08-15|S|w|The Assumption of the Blessed Virgin Mary||At the end of her earthly life Mary was taken up body and soul into heaven, the first to share fully in her Son's resurrection.
08-16|O|w|Saint Stephen of Hungary||c. 975–1038. First king of Hungary, who brought his people into the Church and placed his crown under Mary's care.
08-19|O|w|Saint John Eudes||1601–1680. French missionary who first gave the Hearts of Jesus and Mary a place in the liturgy.
08-20|M|w|Saint Bernard||1090–1153. Abbot of Clairvaux and Doctor, whose love of Christ and Our Lady shaped the Cistercians and his whole century.
08-21|M|w|Saint Pius X||1835–1914. The pope who opened Holy Communion to children and urged the faithful to receive often.
08-22|M|w|The Queenship of the Blessed Virgin Mary||Eight days after the Assumption, the Church honours Mary crowned beside her Son.
08-23|O|w|Saint Rose of Lima||1586–1617. Dominican tertiary who prayed and cared for the poor in her family's garden. First saint of the Americas.
08-24|F|r|Saint Bartholomew, Apostle||Often identified with Nathanael, the Israelite without guile. By tradition he preached and died in Armenia.
08-25|O|w|Saint Louis||1214–1270. King of France, husband and father of eleven, who fed the poor at his own table and judged justly.
08-25|O|w|Saint Joseph Calasanz||1557–1648. Priest who opened the first free public school in Europe, in Rome.
08-27|M|w|Saint Monica||c. 331–387. Mother of Augustine, who wept and prayed for years for his conversion and lived to see it.
08-28|M|w|Saint Augustine||354–430. Bishop of Hippo and Doctor: "Our heart is restless until it rests in you."
08-29|M|r|The Passion of Saint John the Baptist||He told Herod the truth about his marriage and paid with his head.
09-03|M|w|Saint Gregory the Great||c. 540–604. Monk, pope and Doctor, who sent the mission to England and called himself servant of the servants of God.
09-05|O|w|Saint Teresa of Calcutta||1910–1997. Founder of the Missionaries of Charity, who served Christ in the distressing disguise of the poorest of the poor.
09-08|F|w|The Nativity of the Blessed Virgin Mary||Nine months after the Immaculate Conception, the birthday of the one who would bear the dawn.
09-09|M|w|Saint Peter Claver|US|1580–1654. Jesuit of Cartagena, slave of the slaves for ever, who met the slave ships with food, medicine and baptism.
09-09|O|w|Saint Peter Claver|GEN|1580–1654. Jesuit of Cartagena, slave of the slaves for ever, who met the slave ships with food, medicine and baptism.
09-12|O|w|The Most Holy Name of Mary||Kept in thanksgiving for the relief of Vienna in 1683.
09-13|M|w|Saint John Chrysostom||c. 349–407. Archbishop of Constantinople and Doctor, golden-mouthed preacher, exiled for rebuking the powerful.
09-14|L|r|The Exaltation of the Holy Cross||Recalls the finding of the Cross and the dedication of the basilica on Calvary in 335.
09-15|M|w|Our Lady of Sorrows||The day after the Cross, the Church stands with the Mother whose soul a sword would pierce.
09-16|M|r|Saints Cornelius and Cyprian||Pope and bishop of Carthage, who welcomed back the repentant and were martyred in the 250s.
09-17|O|w|Saint Robert Bellarmine||1542–1621. Jesuit cardinal and Doctor, clear defender of the faith and a man of great personal poverty.
09-17|O|w|Saint Hildegard of Bingen||1098–1179. Benedictine abbess, visionary, composer, healer and Doctor of the Church.
09-19|O|r|Saint Januarius||Bishop of Benevento, martyred about 305. Naples venerates the relic of his blood.
09-20|M|r|Saints Andrew Kim Tae-gŏn, Paul Chŏng Ha-sang and Companions||One hundred and three martyrs of Korea, where the Church was founded by lay people who had read their way to faith.
09-21|F|r|Saint Matthew, Apostle and Evangelist||A tax collector called from his desk with two words: "Follow me."
09-23|M|w|Saint Pius of Pietrelcina||1887–1968. Padre Pio, Capuchin who bore the wounds of Christ and spent his life in the confessional.
09-26|O|r|Saints Cosmas and Damian||Physicians who took no payment, martyred in Syria about 287. Patrons of doctors.
09-27|M|w|Saint Vincent de Paul||1581–1660. Priest who organised charity across France and founded the Congregation of the Mission and the Daughters of Charity.
09-28|O|r|Saint Wenceslaus||Duke of Bohemia and friend of the poor, murdered by his brother about 929.
09-28|O|r|Saint Lawrence Ruiz and Companions||A Filipino father and calligrapher martyred at Nagasaki in 1637: "Had I a thousand lives, I would offer them all."
09-29|F|w|Saints Michael, Gabriel and Raphael, Archangels||Defender, messenger and healer: the three angels Scripture names.
09-30|M|w|Saint Jerome||c. 345–420. Translator of the Bible into Latin: "Ignorance of Scripture is ignorance of Christ."
10-01|M|w|Saint Thérèse of the Child Jesus||1873–1897. Carmelite of Lisieux and Doctor, who found a little way of trust and small things done with great love.
10-02|M|w|The Holy Guardian Angels||"Their angels in heaven always look upon the face of my heavenly Father."
10-04|M|w|Saint Francis of Assisi||1181–1226. The poor man of Assisi, who married Lady Poverty, sang with creation and bore Christ's wounds.
10-05|O|w|Saint Faustina Kowalska||1905–1938. Polish sister to whom Christ entrusted the message of Divine Mercy.
10-05|O|w|Blessed Francis Xavier Seelos|US|1819–1867. Redemptorist missionary known for his cheer in the confessional, who died nursing yellow fever victims in New Orleans.
10-06|O|w|Saint Bruno||c. 1030–1101. Founder of the Carthusians, who live in silence in the mountains.
10-06|O|w|Blessed Marie Rose Durocher|US|1811–1849. Founder of the Sisters of the Holy Names in Quebec, a teacher of the poor.
10-07|M|w|Our Lady of the Rosary||Kept since the victory at Lepanto in 1571, when Christendom had prayed the beads together.
10-09|O|r|Saint Denis and Companions||First bishop of Paris, martyred with his companions on Montmartre about 250.
10-09|O|w|Saint John Leonardi||1541–1609. Pharmacist and priest of Lucca who promoted catechism and helped plan the missions.
10-09|O|w|Saint John Henry Newman||1801–1890. Oxford scholar and convert, cardinal and Doctor of the Church. His motto was "Heart speaks to heart."
10-11|O|w|Saint John XXIII||1881–1963. The good pope of warmth and humour who called the Second Vatican Council.
10-14|O|r|Saint Callistus I||A former slave who became pope, showed mercy to penitents and was martyred about 222.
10-15|M|w|Saint Teresa of Jesus||1515–1582. Teresa of Ávila, reformer of Carmel, mystic and first woman named Doctor of the Church.
10-16|O|w|Saint Hedwig||c. 1174–1243. Duchess of Silesia who walked barefoot in winter and gave to the poor.
10-16|O|w|Saint Margaret Mary Alacoque||1647–1690. Visitation nun to whom the Lord showed his Sacred Heart.
10-17|M|r|Saint Ignatius of Antioch||Bishop thrown to the beasts at Rome about 107, who wrote on the way: "I am God's wheat."
10-18|F|r|Saint Luke, Evangelist||Physician and companion of Paul, who gave us the Gospel of mercy and the Acts of the Apostles.
10-19|M|r|Saints John de Brébeuf, Isaac Jogues and Companions|US|Eight Jesuit missionaries martyred among the Huron and Mohawk between 1642 and 1649.
10-19|O|r|Saints John de Brébeuf, Isaac Jogues and Companions|GEN|Eight Jesuit missionaries martyred among the Huron and Mohawk between 1642 and 1649.
10-19|O|w|Saint Paul of the Cross|GEN|1694–1775. Founder of the Passionists, who preached the memory of Christ's Passion.
10-20|O|w|Saint Paul of the Cross|US|1694–1775. Founder of the Passionists, who preached the memory of Christ's Passion.
10-22|O|w|Saint John Paul II||1920–2005. The Polish pope who told the world, "Do not be afraid," and gave the Rosary its Luminous Mysteries.
10-23|O|w|Saint John of Capistrano||1386–1456. Lawyer turned Franciscan preacher. Patron of military chaplains.
10-24|O|w|Saint Anthony Mary Claret||1807–1870. Weaver, missionary and archbishop in Cuba, founder of the Claretians.
10-28|F|r|Saints Simon and Jude, Apostles||Simon the Zealot and Jude Thaddeus. Many ask Saint Jude's help when hope is nearly gone.
11-01|S|w|All Saints||The great multitude no one could count, known and unknown, who see God face to face.
11-02|S|v|The Commemoration of All the Faithful Departed||All Souls: the Church prays for all who have died and await the vision of God.
11-03|O|w|Saint Martin de Porres||1579–1639. Dominican brother of Lima, son of a freed slave, who nursed the sick of every colour.
11-04|M|w|Saint Charles Borromeo||1538–1584. Archbishop of Milan who put the reforms of Trent into practice and stayed in his city through the plague.
11-09|L|w|The Dedication of the Lateran Basilica||The pope's cathedral, mother and head of all churches, dedicated in 324.
11-10|M|w|Saint Leo the Great||Pope from 440 and Doctor, whose letter settled the faith of Chalcedon and who turned back Attila.
11-11|M|w|Saint Martin of Tours||c. 316–397. The soldier who cut his cloak in two for a beggar, and afterwards saw Christ wearing it.
11-12|M|r|Saint Josaphat||1580–1623. Eastern-rite archbishop of Polotsk, martyred for the unity of the Church.
11-13|M|w|Saint Frances Xavier Cabrini|US|1850–1917. Mother Cabrini crossed the ocean again and again to build schools and hospitals for immigrants.
11-15|O|w|Saint Albert the Great||c. 1200–1280. Dominican scientist, bishop and Doctor, teacher of Thomas Aquinas.
11-16|O|w|Saint Margaret of Scotland||c. 1045–1093. Queen and mother of eight who read the Gospels to her husband and fed orphans by hand.
11-16|O|w|Saint Gertrude||1256–1302. Nun of Helfta, mystic and early herald of the Heart of Jesus.
11-17|M|w|Saint Elizabeth of Hungary||1207–1231. Princess, widowed at twenty, who gave herself to the sick and poor and died at twenty-four.
11-18|O|w|The Dedication of the Basilicas of Saints Peter and Paul||The two great churches of Rome built over the tombs of the apostles.
11-18|O|w|Saint Rose Philippine Duchesne|US|1769–1852. Pioneer of the Sacred Heart sisters in Missouri, called by the Potawatomi the woman who prays always.
11-21|M|w|The Presentation of the Blessed Virgin Mary||An ancient tradition of the East: the child Mary is brought to the Temple and given wholly to God.
11-22|M|r|Saint Cecilia||Roman virgin martyr who sang to God in her heart. Patron of musicians.
11-23|O|r|Saint Clement I||Third successor of Peter, whose letter to Corinth about 96 called a divided Church back to peace.
11-23|O|w|Saint Columban||c. 543–615. Irish monk who planted monasteries across Europe, from Luxeuil to Bobbio.
11-23|O|r|Blessed Miguel Agustín Pro|US|1891–1927. Jesuit who served Mexico in disguise and died before a firing squad crying, "Long live Christ the King!"
11-24|M|r|Saint Andrew Dũng-Lạc and Companions||One hundred and seventeen martyrs of Vietnam, killed between 1745 and 1862.
11-25|O|r|Saint Catherine of Alexandria||By tradition a learned young woman who defeated the philosophers and was martyred about 305.
11-30|F|r|Saint Andrew, Apostle||The fisherman who brought his brother Peter to Jesus. Patron of Scotland, Greece and Russia.
12-03|M|w|Saint Francis Xavier||1506–1552. Jesuit who carried the Gospel to India and Japan and died within sight of China. Patron of missions.
12-04|O|w|Saint John Damascene||c. 675–749. Monk and Doctor who defended the holy images and sang of Our Lady.
12-06|O|w|Saint Nicholas||Fourth-century bishop of Myra, whose secret gifts to the poor lie behind Santa Claus.
12-07|M|w|Saint Ambrose||c. 340–397. Governor chosen bishop of Milan by acclamation, Doctor, and the one who baptised Augustine.
12-08|S|w|The Immaculate Conception of the Blessed Virgin Mary||From the first moment of her life, by the merits of her Son, Mary was kept free from original sin. Patronal feast of the United States.
12-09|O|w|Saint Juan Diego Cuauhtlatoatzin||1474–1548. The Nahua convert to whom Our Lady of Guadalupe appeared on Tepeyac.
12-10|O|w|Our Lady of Loreto||Honours the Holy House venerated at Loreto, and the hidden life of Nazareth.
12-11|O|w|Saint Damasus I||Pope from 366, who honoured the martyrs' tombs and asked Jerome to translate the Bible.
12-12|F|w|Our Lady of Guadalupe|US|In 1531 she appeared to Juan Diego and left her image on his cloak. Patroness of the Americas.
12-12|O|w|Our Lady of Guadalupe|GEN|In 1531 she appeared to Juan Diego and left her image on his cloak. Patroness of the Americas.
12-13|M|r|Saint Lucy||Virgin martyred at Syracuse about 304. Her name means light, and she is asked to help those with failing sight.
12-14|M|w|Saint John of the Cross||1542–1591. Carmelite, poet and Doctor, who wrote of the dark night by which the soul comes to God.
12-21|O|w|Saint Peter Canisius||1521–1597. Jesuit Doctor whose catechisms renewed the faith in Germany.
12-23|O|w|Saint John of Kanty||1390–1473. Priest and professor at Kraków who gave his meals and clothes to the poor.
12-26|F|r|Saint Stephen, the First Martyr||A deacon stoned at Jerusalem, who died as his Master did, praying for his killers.
12-27|F|w|Saint John, Apostle and Evangelist||The beloved disciple, who stood at the Cross and took Mary into his home.
12-28|F|r|The Holy Innocents, Martyrs||The children of Bethlehem killed by Herod, who died for Christ before they could speak.
12-29|O|r|Saint Thomas Becket||Archbishop of Canterbury, murdered in his cathedral in 1170 for defending the freedom of the Church.
12-31|O|w|Saint Sylvester I||Pope from 314 to 335, in the first years of the Church's freedom.
`;

export const SAINTS = DATA.trim().split("\n").map((l) => {
  const [date, rank, color, name, region, bio] = l.split("|");
  return { date, rank, color, name, region, bio };
});

export function fixedFor(mmdd, region) {
  return SAINTS.filter((s) => s.date === mmdd && (!s.region || s.region === region));
}
