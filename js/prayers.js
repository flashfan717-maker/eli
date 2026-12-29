// The prayer library. Traditional texts in the public domain.
// Lines starting "V. " and "R. " are versicle and response; lines starting "# " are rubrics.
export const CATS = ["Essentials", "Morning and night", "Our Lady", "Holy Spirit and Trinity", "The Eucharist", "Saints and angels", "Mercy and contrition", "Litanies", "For others", "For the dead"];
const P = [];
const add = (cat, id, t, en, la = "", lt = "") => P.push({ cat: CATS[cat], id, t, en: en.trim(), la: la.trim(), lt });

add(0, "sign-of-the-cross", "Sign of the Cross", `In the name of the Father, and of the Son, and of the Holy Spirit. Amen.`, `In nomine Patris, et Filii, et Spiritus Sancti. Amen.`, "Signum Crucis");
add(0, "our-father", "Our Father", `
Our Father, who art in heaven,
hallowed be thy name;
thy kingdom come,
thy will be done
on earth as it is in heaven.
Give us this day our daily bread,
and forgive us our trespasses,
as we forgive those who trespass against us;
and lead us not into temptation,
but deliver us from evil. Amen.`, `
Pater noster, qui es in caelis,
sanctificetur nomen tuum.
Adveniat regnum tuum.
Fiat voluntas tua,
sicut in caelo et in terra.
Panem nostrum quotidianum da nobis hodie,
et dimitte nobis debita nostra,
sicut et nos dimittimus debitoribus nostris.
Et ne nos inducas in tentationem,
sed libera nos a malo. Amen.`, "Pater Noster");
add(0, "hail-mary", "Hail Mary", `
Hail Mary, full of grace,
the Lord is with thee.
Blessed art thou among women,
and blessed is the fruit of thy womb, Jesus.
Holy Mary, Mother of God,
pray for us sinners,
now and at the hour of our death. Amen.`, `
Ave Maria, gratia plena,
Dominus tecum.
Benedicta tu in mulieribus,
et benedictus fructus ventris tui, Iesus.
Sancta Maria, Mater Dei,
ora pro nobis peccatoribus,
nunc et in hora mortis nostrae. Amen.`, "Ave Maria");
add(0, "glory-be", "Glory Be", `
Glory be to the Father, and to the Son, and to the Holy Spirit,
as it was in the beginning, is now, and ever shall be,
world without end. Amen.`, `
Gloria Patri, et Filio, et Spiritui Sancto.
Sicut erat in principio, et nunc, et semper,
et in saecula saeculorum. Amen.`, "Gloria Patri");
add(0, "apostles-creed", "Apostles’ Creed", `
I believe in God, the Father almighty,
Creator of heaven and earth,
and in Jesus Christ, his only Son, our Lord,
who was conceived by the Holy Spirit,
born of the Virgin Mary,
suffered under Pontius Pilate,
was crucified, died and was buried;
he descended into hell;
on the third day he rose again from the dead;
he ascended into heaven,
and is seated at the right hand of God the Father almighty;
from there he will come to judge the living and the dead.
I believe in the Holy Spirit,
the holy catholic Church,
the communion of saints,
the forgiveness of sins,
the resurrection of the body,
and life everlasting. Amen.`, `
Credo in Deum Patrem omnipotentem,
Creatorem caeli et terrae.
Et in Iesum Christum, Filium eius unicum, Dominum nostrum,
qui conceptus est de Spiritu Sancto,
natus ex Maria Virgine,
passus sub Pontio Pilato,
crucifixus, mortuus, et sepultus,
descendit ad inferos,
tertia die resurrexit a mortuis,
ascendit ad caelos,
sedet ad dexteram Dei Patris omnipotentis,
inde venturus est iudicare vivos et mortuos.
Credo in Spiritum Sanctum,
sanctam Ecclesiam catholicam,
sanctorum communionem,
remissionem peccatorum,
carnis resurrectionem,
vitam aeternam. Amen.`, "Symbolum Apostolorum");
add(0, "nicene-creed", "Nicene Creed", `
I believe in one God, the Father almighty, maker of heaven and earth, and of all things visible and invisible.
And in one Lord Jesus Christ, the only-begotten Son of God, born of the Father before all ages; God of God, Light of Light, true God of true God; begotten, not made, consubstantial with the Father, by whom all things were made.
Who for us men, and for our salvation, came down from heaven,
and was incarnate by the Holy Ghost of the Virgin Mary, and was made man.
He was crucified also for us, suffered under Pontius Pilate, and was buried. And the third day he rose again according to the Scriptures, and ascended into heaven, and sitteth at the right hand of the Father, and he shall come again with glory to judge the living and the dead, of whose kingdom there shall be no end.
And in the Holy Ghost, the Lord and giver of life, who proceedeth from the Father and the Son; who together with the Father and the Son is adored and glorified; who spoke by the prophets.
And one, holy, catholic and apostolic Church. I confess one baptism for the remission of sins. And I look for the resurrection of the dead, and the life of the world to come. Amen.`, `
Credo in unum Deum, Patrem omnipotentem, factorem caeli et terrae, visibilium omnium et invisibilium.
Et in unum Dominum Iesum Christum, Filium Dei unigenitum, et ex Patre natum ante omnia saecula. Deum de Deo, lumen de lumine, Deum verum de Deo vero, genitum, non factum, consubstantialem Patri: per quem omnia facta sunt.
Qui propter nos homines et propter nostram salutem descendit de caelis. Et incarnatus est de Spiritu Sancto ex Maria Virgine, et homo factus est.
Crucifixus etiam pro nobis sub Pontio Pilato; passus et sepultus est, et resurrexit tertia die, secundum Scripturas, et ascendit in caelum, sedet ad dexteram Patris. Et iterum venturus est cum gloria, iudicare vivos et mortuos, cuius regni non erit finis.
Et in Spiritum Sanctum, Dominum et vivificantem: qui ex Patre Filioque procedit. Qui cum Patre et Filio simul adoratur et conglorificatur: qui locutus est per prophetas.
Et unam, sanctam, catholicam et apostolicam Ecclesiam. Confiteor unum baptisma in remissionem peccatorum. Et exspecto resurrectionem mortuorum, et vitam venturi saeculi. Amen.`, "Symbolum Nicaenum");
add(0, "act-of-faith", "Act of Faith", `O my God, I firmly believe that thou art one God in three divine Persons, Father, Son, and Holy Spirit. I believe that thy divine Son became man and died for our sins, and that he will come to judge the living and the dead. I believe these and all the truths which the holy Catholic Church teaches, because thou hast revealed them, who canst neither deceive nor be deceived. Amen.`);
add(0, "act-of-hope", "Act of Hope", `O my God, relying on thy almighty power and infinite mercy and promises, I hope to obtain pardon of my sins, the help of thy grace, and life everlasting, through the merits of Jesus Christ, my Lord and Redeemer. Amen.`);
add(0, "act-of-love", "Act of Love", `O my God, I love thee above all things, with my whole heart and soul, because thou art all good and worthy of all my love. I love my neighbour as myself for the love of thee. I forgive all who have injured me, and I ask pardon of all whom I have injured. Amen.`);
add(0, "grace-before-meals", "Grace before Meals", `Bless us, O Lord, and these thy gifts, which we are about to receive from thy bounty, through Christ our Lord. Amen.`, `Benedic, Domine, nos et haec tua dona quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum. Amen.`, "Benedictio mensae");
add(0, "grace-after-meals", "Grace after Meals", `We give thee thanks, almighty God, for all thy benefits, who livest and reignest, world without end. Amen.
May the souls of the faithful departed, through the mercy of God, rest in peace. Amen.`, `Agimus tibi gratias, omnipotens Deus, pro universis beneficiis tuis, qui vivis et regnas in saecula saeculorum. Amen.`);

add(1, "morning-offering", "Morning Offering", `
O Jesus, through the Immaculate Heart of Mary,
I offer thee my prayers, works, joys and sufferings of this day,
in union with the Holy Sacrifice of the Mass throughout the world.
I offer them for all the intentions of thy Sacred Heart:
the salvation of souls, reparation for sin, and the reunion of all Christians.
I offer them for the intentions of our bishops
and of all members of the Apostleship of Prayer,
and in particular for those recommended by our Holy Father this month. Amen.`);
add(1, "benedictus", "Benedictus (Canticle of Zechariah)", `
# From the Douay-Rheims, Luke 1:68–79. Sung at Morning Prayer.
Blessed be the Lord God of Israel; because he hath visited and wrought the redemption of his people:
And hath raised up an horn of salvation to us, in the house of David his servant:
As he hath spoken by the mouth of his holy prophets, who are from the beginning:
Salvation from our enemies, and from the hand of all that hate us:
To perform mercy to our fathers, and to remember his holy testament,
The oath, which he swore to Abraham our father, that he would grant to us,
That being delivered from the hand of our enemies, we may serve him without fear,
In holiness and justice before him, all our days.
And thou, child, shalt be called the prophet of the Highest: for thou shalt go before the face of the Lord to prepare his ways:
To give knowledge of salvation to his people, unto the remission of their sins:
Through the bowels of the mercy of our God, in which the Orient from on high hath visited us:
To enlighten them that sit in darkness, and in the shadow of death: to direct our feet into the way of peace.`, `
Benedictus Dominus Deus Israel, quia visitavit et fecit redemptionem plebis suae,
et erexit cornu salutis nobis in domo David pueri sui,
sicut locutus est per os sanctorum, qui a saeculo sunt, prophetarum eius,
salutem ex inimicis nostris et de manu omnium qui oderunt nos;
ad faciendam misericordiam cum patribus nostris et memorari testamenti sui sancti,
iusiurandum, quod iuravit ad Abraham patrem nostrum, daturum se nobis,
ut sine timore, de manu inimicorum nostrorum liberati, serviamus illi,
in sanctitate et iustitia coram ipso omnibus diebus nostris.
Et tu, puer, propheta Altissimi vocaberis: praeibis enim ante faciem Domini parare vias eius,
ad dandam scientiam salutis plebi eius in remissionem peccatorum eorum,
per viscera misericordiae Dei nostri, in quibus visitabit nos oriens ex alto,
illuminare his qui in tenebris et in umbra mortis sedent, ad dirigendos pedes nostros in viam pacis.`, "Benedictus");
add(1, "nunc-dimittis", "Nunc Dimittis (Canticle of Simeon)", `
# From the Douay-Rheims, Luke 2:29–32. Sung at Night Prayer.
Now thou dost dismiss thy servant, O Lord, according to thy word in peace;
Because my eyes have seen thy salvation,
Which thou hast prepared before the face of all peoples:
A light to the revelation of the Gentiles, and the glory of thy people Israel.`, `
Nunc dimittis servum tuum, Domine, secundum verbum tuum in pace:
quia viderunt oculi mei salutare tuum,
quod parasti ante faciem omnium populorum:
lumen ad revelationem gentium, et gloriam plebis tuae Israel.`, "Nunc dimittis");
add(1, "te-lucis", "Before the Ending of the Day", `
Before the ending of the day,
Creator of the world, we pray
that with thy wonted favour thou
wouldst be our guard and keeper now.

From all ill dreams defend our eyes,
from nightly fears and fantasies;
tread underfoot our ghostly foe,
that no pollution we may know.

O Father, that we ask be done
through Jesus Christ, thine only Son,
who, with the Holy Ghost and thee,
doth live and reign eternally. Amen.`, `
Te lucis ante terminum,
rerum Creator, poscimus,
ut pro tua clementia
sis praesul et custodia.

Procul recedant somnia
et noctium phantasmata;
hostemque nostrum comprime,
ne polluantur corpora.

Praesta, Pater piissime,
Patrique compar Unice,
cum Spiritu Paraclito
regnans per omne saeculum. Amen.`, "Te lucis ante terminum");
add(1, "visit-we-beseech", "Night Blessing", `
Visit, we beseech thee, O Lord, this dwelling,
and drive far from it all snares of the enemy;
let thy holy angels dwell herein, to keep us in peace;
and let thy blessing be always upon us.
Through Christ our Lord. Amen.
V. Protect us, Lord, while we are awake, and guard us while we sleep,
R. that we may keep watch with Christ and rest in peace.`, `
Visita, quaesumus, Domine, habitationem istam,
et omnes insidias inimici ab ea longe repelle;
angeli tui sancti habitent in ea, qui nos in pace custodiant;
et benedictio tua sit super nos semper.
Per Christum Dominum nostrum. Amen.
V. Salva nos, Domine, vigilantes, custodi nos dormientes,
R. ut vigilemus cum Christo et requiescamus in pace.`, "Visita, quaesumus");

add(2, "angelus", "The Angelus", `
# Prayed at 6 a.m., noon and 6 p.m., outside Easter time.
V. The Angel of the Lord declared unto Mary,
R. And she conceived of the Holy Spirit.
# Hail Mary…
V. Behold the handmaid of the Lord.
R. Be it done unto me according to thy word.
# Hail Mary…
V. And the Word was made flesh,
R. And dwelt among us.
# Hail Mary…
V. Pray for us, O holy Mother of God,
R. That we may be made worthy of the promises of Christ.
Let us pray. Pour forth, we beseech thee, O Lord, thy grace into our hearts, that we, to whom the Incarnation of Christ thy Son was made known by the message of an angel, may by his Passion and Cross be brought to the glory of his Resurrection. Through the same Christ our Lord. Amen.`, `
V. Angelus Domini nuntiavit Mariae,
R. Et concepit de Spiritu Sancto.
# Ave Maria…
V. Ecce ancilla Domini.
R. Fiat mihi secundum verbum tuum.
# Ave Maria…
V. Et Verbum caro factum est,
R. Et habitavit in nobis.
# Ave Maria…
V. Ora pro nobis, sancta Dei Genetrix,
R. Ut digni efficiamur promissionibus Christi.
Oremus. Gratiam tuam, quaesumus, Domine, mentibus nostris infunde; ut qui, angelo nuntiante, Christi Filii tui incarnationem cognovimus, per passionem eius et crucem ad resurrectionis gloriam perducamur. Per eundem Christum Dominum nostrum. Amen.`, "Angelus Domini");
add(2, "regina-caeli", "Regina Caeli", `
# Takes the place of the Angelus from Easter to Pentecost.
Queen of heaven, rejoice, alleluia:
For he whom thou didst merit to bear, alleluia,
Has risen, as he said, alleluia.
Pray for us to God, alleluia.
V. Rejoice and be glad, O Virgin Mary, alleluia,
R. For the Lord is truly risen, alleluia.
Let us pray. O God, who through the resurrection of thy Son, our Lord Jesus Christ, didst vouchsafe to give joy to the world: grant, we beseech thee, that through his Mother, the Virgin Mary, we may obtain the joys of everlasting life. Through the same Christ our Lord. Amen.`, `
Regina caeli, laetare, alleluia:
Quia quem meruisti portare, alleluia,
Resurrexit, sicut dixit, alleluia.
Ora pro nobis Deum, alleluia.
V. Gaude et laetare, Virgo Maria, alleluia,
R. Quia surrexit Dominus vere, alleluia.
Oremus. Deus, qui per resurrectionem Filii tui, Domini nostri Iesu Christi, mundum laetificare dignatus es: praesta, quaesumus, ut per eius Genetricem Virginem Mariam perpetuae capiamus gaudia vitae. Per eundem Christum Dominum nostrum. Amen.`, "Regina caeli");
add(2, "hail-holy-queen", "Hail, Holy Queen", `
Hail, holy Queen, Mother of mercy,
our life, our sweetness, and our hope.
To thee do we cry, poor banished children of Eve;
to thee do we send up our sighs,
mourning and weeping in this valley of tears.
Turn then, most gracious advocate,
thine eyes of mercy toward us;
and after this our exile
show unto us the blessed fruit of thy womb, Jesus.
O clement, O loving, O sweet Virgin Mary.
V. Pray for us, O holy Mother of God,
R. That we may be made worthy of the promises of Christ.`, `
Salve, Regina, mater misericordiae,
vita, dulcedo et spes nostra, salve.
Ad te clamamus, exsules filii Hevae.
Ad te suspiramus, gementes et flentes
in hac lacrimarum valle.
Eia ergo, advocata nostra,
illos tuos misericordes oculos ad nos converte.
Et Iesum, benedictum fructum ventris tui,
nobis post hoc exsilium ostende.
O clemens, O pia, O dulcis Virgo Maria.
V. Ora pro nobis, sancta Dei Genetrix,
R. Ut digni efficiamur promissionibus Christi.`, "Salve Regina");
add(2, "memorare", "Memorare", `
Remember, O most gracious Virgin Mary,
that never was it known
that anyone who fled to thy protection,
implored thy help, or sought thy intercession
was left unaided.
Inspired by this confidence,
I fly unto thee, O Virgin of virgins, my Mother;
to thee do I come, before thee I stand, sinful and sorrowful.
O Mother of the Word Incarnate,
despise not my petitions,
but in thy mercy hear and answer me. Amen.`, `
Memorare, O piissima Virgo Maria,
non esse auditum a saeculo,
quemquam ad tua currentem praesidia,
tua implorantem auxilia, tua petentem suffragia,
esse derelictum.
Ego tali animatus confidentia,
ad te, Virgo virginum, Mater, curro,
ad te venio, coram te gemens peccator assisto.
Noli, Mater Verbi, verba mea despicere;
sed audi propitia et exaudi. Amen.`, "Memorare");
add(2, "magnificat", "Magnificat", `
# From the Douay-Rheims, Luke 1:46–55. Sung at Evening Prayer.
My soul doth magnify the Lord.
And my spirit hath rejoiced in God my Saviour.
Because he hath regarded the humility of his handmaid; for behold from henceforth all generations shall call me blessed.
Because he that is mighty, hath done great things to me; and holy is his name.
And his mercy is from generation unto generations, to them that fear him.
He hath shewed might in his arm: he hath scattered the proud in the conceit of their heart.
He hath put down the mighty from their seat, and hath exalted the humble.
He hath filled the hungry with good things; and the rich he hath sent empty away.
He hath received Israel his servant, being mindful of his mercy:
As he spoke to our fathers, to Abraham and to his seed for ever.`, `
Magnificat anima mea Dominum,
et exsultavit spiritus meus in Deo salutari meo,
quia respexit humilitatem ancillae suae.
Ecce enim ex hoc beatam me dicent omnes generationes,
quia fecit mihi magna qui potens est, et sanctum nomen eius,
et misericordia eius a progenie in progenies timentibus eum.
Fecit potentiam in brachio suo, dispersit superbos mente cordis sui;
deposuit potentes de sede et exaltavit humiles;
esurientes implevit bonis et divites dimisit inanes.
Suscepit Israel puerum suum, recordatus misericordiae suae,
sicut locutus est ad patres nostros, Abraham et semini eius in saecula.`, "Magnificat");
add(2, "sub-tuum", "We Fly to Thy Protection", `
# The oldest known prayer to Our Lady, found on an Egyptian papyrus of the early centuries.
We fly to thy protection, O holy Mother of God;
despise not our petitions in our necessities,
but deliver us always from all dangers,
O glorious and blessed Virgin. Amen.`, `
Sub tuum praesidium confugimus, sancta Dei Genetrix;
nostras deprecationes ne despicias in necessitatibus,
sed a periculis cunctis libera nos semper,
Virgo gloriosa et benedicta. Amen.`, "Sub tuum praesidium");
add(2, "consecration-to-mary", "Morning Consecration to Mary", `My Queen, my Mother, I give myself entirely to thee, and to show my devotion to thee I consecrate to thee this day my eyes, my ears, my mouth, my heart, my whole being without reserve. Wherefore, good Mother, as I am thine own, keep me, guard me, as thy property and possession. Amen.`, `O Domina mea, O Mater mea, tibi me totum offero, atque ut me tibi probem devotum, consecro tibi hodie oculos meos, aures meas, os meum, cor meum, plane me totum. Quoniam itaque tuus sum, O bona Mater, serva me, defende me, ut rem ac possessionem tuam. Amen.`, "O Domina mea");

add(3, "come-holy-spirit", "Come, Holy Spirit", `
Come, Holy Spirit, fill the hearts of thy faithful,
and enkindle in them the fire of thy love.
V. Send forth thy Spirit, and they shall be created,
R. And thou shalt renew the face of the earth.
Let us pray. O God, who by the light of the Holy Spirit didst instruct the hearts of the faithful, grant that in the same Spirit we may be truly wise and ever rejoice in his consolation. Through Christ our Lord. Amen.`, `
Veni, Sancte Spiritus, reple tuorum corda fidelium,
et tui amoris in eis ignem accende.
V. Emitte Spiritum tuum et creabuntur,
R. Et renovabis faciem terrae.
Oremus. Deus, qui corda fidelium Sancti Spiritus illustratione docuisti: da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere. Per Christum Dominum nostrum. Amen.`, "Veni, Sancte Spiritus");
add(3, "veni-creator", "Come, Holy Ghost, Creator Blest", `
Come, Holy Ghost, Creator blest,
and in our hearts take up thy rest;
come with thy grace and heavenly aid
to fill the hearts which thou hast made.

O Comforter, to thee we cry,
thou heavenly gift of God most high,
thou fount of life and fire of love,
and sweet anointing from above.

O Finger of the hand divine,
the sevenfold gifts of grace are thine;
true promise of the Father thou,
who dost the tongue with power endow.

Thy light to every sense impart,
and shed thy love in every heart;
thine own unfailing might supply
to strengthen our infirmity.

Drive far away our ghostly foe,
and thine abiding peace bestow;
if thou be our preventing guide,
no evil can our steps betide.

Praise we the Father and the Son,
and Holy Spirit with them One;
and may the Son on us bestow
the gifts that from the Spirit flow. Amen.`, `
Veni, Creator Spiritus,
mentes tuorum visita,
imple superna gratia
quae tu creasti pectora.

Qui diceris Paraclitus,
altissimi donum Dei,
fons vivus, ignis, caritas,
et spiritalis unctio.

Tu septiformis munere,
digitus paternae dexterae,
tu rite promissum Patris,
sermone ditans guttura.

Accende lumen sensibus,
infunde amorem cordibus,
infirma nostri corporis
virtute firmans perpeti.

Hostem repellas longius
pacemque dones protinus;
ductore sic te praevio
vitemus omne noxium.

Per te sciamus da Patrem,
noscamus atque Filium,
teque utriusque Spiritum
credamus omni tempore. Amen.`, "Veni, Creator Spiritus");
add(3, "te-deum", "Te Deum", `
# A hymn of thanksgiving, sung on Sundays and feasts and on the last night of the year.
We praise thee, O God: we acknowledge thee to be the Lord.
All the earth doth worship thee, the Father everlasting.
To thee all angels cry aloud, the heavens and all the powers therein.
To thee cherubim and seraphim continually do cry:
Holy, holy, holy, Lord God of Sabaoth;
heaven and earth are full of the majesty of thy glory.
The glorious company of the apostles praise thee.
The goodly fellowship of the prophets praise thee.
The noble army of martyrs praise thee.
The holy Church throughout all the world doth acknowledge thee:
the Father of an infinite majesty; thine honourable, true and only Son;
also the Holy Ghost, the Comforter.
Thou art the King of glory, O Christ. Thou art the everlasting Son of the Father.
When thou tookest upon thee to deliver man, thou didst not abhor the Virgin’s womb.
When thou hadst overcome the sharpness of death, thou didst open the kingdom of heaven to all believers.
Thou sittest at the right hand of God, in the glory of the Father.
We believe that thou shalt come to be our judge.
We therefore pray thee, help thy servants, whom thou hast redeemed with thy precious blood.
Make them to be numbered with thy saints in glory everlasting. Amen.`, `
Te Deum laudamus: te Dominum confitemur.
Te aeternum Patrem omnis terra veneratur.
Tibi omnes angeli, tibi caeli et universae potestates,
tibi cherubim et seraphim incessabili voce proclamant:
Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth.
Pleni sunt caeli et terra maiestatis gloriae tuae.
Te gloriosus apostolorum chorus,
te prophetarum laudabilis numerus,
te martyrum candidatus laudat exercitus.
Te per orbem terrarum sancta confitetur Ecclesia,
Patrem immensae maiestatis; venerandum tuum verum et unicum Filium;
Sanctum quoque Paraclitum Spiritum.
Tu rex gloriae, Christe. Tu Patris sempiternus es Filius.
Tu, ad liberandum suscepturus hominem, non horruisti Virginis uterum.
Tu, devicto mortis aculeo, aperuisti credentibus regna caelorum.
Tu ad dexteram Dei sedes, in gloria Patris.
Iudex crederis esse venturus.
Te ergo quaesumus, tuis famulis subveni, quos pretioso sanguine redemisti.
Aeterna fac cum sanctis tuis in gloria numerari. Amen.`, "Te Deum");
add(3, "gloria", "Glory to God in the Highest", `
Glory be to God on high, and on earth peace to men of good will.
We praise thee, we bless thee, we adore thee, we glorify thee.
We give thee thanks for thy great glory,
O Lord God, heavenly King, God the Father almighty.
O Lord Jesus Christ, the only-begotten Son,
O Lord God, Lamb of God, Son of the Father,
who takest away the sins of the world, have mercy on us.
Who takest away the sins of the world, receive our prayer.
Who sittest at the right hand of the Father, have mercy on us.
For thou only art holy, thou only art the Lord,
thou only, O Jesus Christ, art most high,
together with the Holy Ghost, in the glory of God the Father. Amen.`, `
Gloria in excelsis Deo et in terra pax hominibus bonae voluntatis.
Laudamus te, benedicimus te, adoramus te, glorificamus te,
gratias agimus tibi propter magnam gloriam tuam,
Domine Deus, Rex caelestis, Deus Pater omnipotens.
Domine Fili unigenite, Iesu Christe,
Domine Deus, Agnus Dei, Filius Patris,
qui tollis peccata mundi, miserere nobis;
qui tollis peccata mundi, suscipe deprecationem nostram.
Qui sedes ad dexteram Patris, miserere nobis.
Quoniam tu solus Sanctus, tu solus Dominus,
tu solus Altissimus, Iesu Christe,
cum Sancto Spiritu: in gloria Dei Patris. Amen.`, "Gloria in excelsis");

add(4, "anima-christi", "Anima Christi", `
Soul of Christ, sanctify me.
Body of Christ, save me.
Blood of Christ, inebriate me.
Water from the side of Christ, wash me.
Passion of Christ, strengthen me.
O good Jesus, hear me.
Within thy wounds hide me.
Permit me not to be separated from thee.
From the malignant enemy defend me.
In the hour of my death call me,
and bid me come unto thee,
that with thy saints I may praise thee
for ever and ever. Amen.`, `
Anima Christi, sanctifica me.
Corpus Christi, salva me.
Sanguis Christi, inebria me.
Aqua lateris Christi, lava me.
Passio Christi, conforta me.
O bone Iesu, exaudi me.
Intra tua vulnera absconde me.
Ne permittas me separari a te.
Ab hoste maligno defende me.
In hora mortis meae voca me,
et iube me venire ad te,
ut cum sanctis tuis laudem te
in saecula saeculorum. Amen.`, "Anima Christi");
add(4, "spiritual-communion", "Spiritual Communion", `
# Saint Alphonsus Liguori. For when you cannot receive Holy Communion.
My Jesus, I believe that thou art present in the Most Holy Sacrament.
I love thee above all things, and I desire to receive thee into my soul.
Since I cannot at this moment receive thee sacramentally,
come at least spiritually into my heart.
I embrace thee as if thou wert already there,
and unite myself wholly to thee.
Never permit me to be separated from thee. Amen.`);
add(4, "before-communion", "Prayer before Communion", `
# Attributed to Saint Thomas Aquinas.
Almighty and everlasting God, behold I come to the sacrament of thine only-begotten Son, our Lord Jesus Christ. I come as one sick to the physician of life, as one unclean to the fountain of mercy, as one blind to the light of eternal brightness, as one poor and needy to the Lord of heaven and earth.
Heal my sickness, wash my foulness, enlighten my blindness, enrich my poverty, clothe my nakedness; that I may receive the Bread of angels, the King of kings and Lord of lords, with such reverence and humility, such contrition and devotion, such purity and faith, as shall profit my soul’s salvation. Amen.`);
add(4, "prayer-before-crucifix", "Prayer before a Crucifix", `
# After Communion, before an image of Christ crucified.
Behold, O kind and most sweet Jesus, I cast myself upon my knees in thy sight, and with the most fervent desire of my soul I pray and beseech thee that thou wouldst impress upon my heart lively sentiments of faith, hope and charity, with true repentance for my sins and a firm purpose of amendment; while with deep affection and grief of soul I ponder within myself and mentally contemplate thy five most precious wounds, having before my eyes that which David spoke in prophecy of thee, O good Jesus: “They have pierced my hands and my feet; they have numbered all my bones.” Amen.`, `En ego, O bone et dulcissime Iesu, ante conspectum tuum genibus me provolvo, ac maximo animi ardore te oro atque obtestor, ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere; dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor, illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, O bone Iesu: Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea. Amen.`, "En ego");
add(4, "tantum-ergo", "Tantum Ergo", `
# Saint Thomas Aquinas, sung at Benediction. Translation by Edward Caswall.
Down in adoration falling,
lo! the sacred Host we hail;
lo! o’er ancient forms departing,
newer rites of grace prevail;
faith for all defects supplying,
where the feeble senses fail.

To the everlasting Father,
and the Son who reigns on high,
with the Holy Ghost proceeding
forth from each eternally,
be salvation, honour, blessing,
might and endless majesty. Amen.
V. Thou hast given them bread from heaven,
R. Having within it all delight.`, `
Tantum ergo Sacramentum
veneremur cernui,
et antiquum documentum
novo cedat ritui;
praestet fides supplementum
sensuum defectui.

Genitori Genitoque
laus et iubilatio,
salus, honor, virtus quoque
sit et benedictio;
procedenti ab utroque
compar sit laudatio. Amen.
V. Panem de caelo praestitisti eis,
R. Omne delectamentum in se habentem.`, "Tantum ergo");
add(4, "divine-praises", "The Divine Praises", `
Blessed be God.
Blessed be his holy name.
Blessed be Jesus Christ, true God and true man.
Blessed be the name of Jesus.
Blessed be his most Sacred Heart.
Blessed be his most Precious Blood.
Blessed be Jesus in the most holy Sacrament of the Altar.
Blessed be the Holy Spirit, the Paraclete.
Blessed be the great Mother of God, Mary most holy.
Blessed be her holy and Immaculate Conception.
Blessed be her glorious Assumption.
Blessed be the name of Mary, Virgin and Mother.
Blessed be Saint Joseph, her most chaste spouse.
Blessed be God in his angels and in his saints. Amen.`);

add(5, "st-michael", "Prayer to Saint Michael", `
Saint Michael the Archangel, defend us in battle.
Be our protection against the wickedness and snares of the devil.
May God rebuke him, we humbly pray;
and do thou, O Prince of the heavenly host,
by the power of God, cast into hell Satan
and all the evil spirits
who prowl about the world seeking the ruin of souls. Amen.`, `
Sancte Michael Archangele, defende nos in proelio;
contra nequitiam et insidias diaboli esto praesidium.
Imperet illi Deus, supplices deprecamur:
tuque, Princeps militiae caelestis,
Satanam aliosque spiritus malignos,
qui ad perditionem animarum pervagantur in mundo,
divina virtute in infernum detrude. Amen.`, "Sancte Michael Archangele");
add(5, "guardian-angel", "Angel of God", `
Angel of God, my guardian dear,
to whom God’s love commits me here,
ever this day be at my side,
to light and guard, to rule and guide. Amen.`, `
Angele Dei, qui custos es mei,
me tibi commissum pietate superna
illumina, custodi, rege et guberna. Amen.`, "Angele Dei");
add(5, "st-joseph", "Prayer to Saint Joseph", `
# Leo XIII, for the end of the Rosary in October.
To thee, O blessed Joseph, do we come in our tribulation, and having implored the help of thy most holy spouse, we confidently invoke thy patronage also. Through that charity which bound thee to the Immaculate Virgin Mother of God, and through the paternal love with which thou embraced the Child Jesus, we humbly beg thee to look graciously upon the inheritance which Jesus Christ has purchased by his Blood, and with thy power and strength to aid us in our necessities.
O most watchful guardian of the Holy Family, defend the chosen children of Jesus Christ. As once thou rescued the Child Jesus from deadly peril, so now protect God’s holy Church from the snares of the enemy and from all adversity. Shield, too, each one of us by thy constant protection, so that, supported by thy example and thy aid, we may be able to live piously, to die in holiness, and to obtain eternal happiness in heaven. Amen.`);
add(5, "st-francis", "Peace Prayer", `
# Long linked with Saint Francis of Assisi; first printed in France in 1912.
Lord, make me an instrument of your peace:
where there is hatred, let me sow love;
where there is injury, pardon;
where there is doubt, faith;
where there is despair, hope;
where there is darkness, light;
where there is sadness, joy.
O divine Master, grant that I may not so much seek
to be consoled as to console,
to be understood as to understand,
to be loved as to love.
For it is in giving that we receive,
it is in pardoning that we are pardoned,
and it is in dying that we are born to eternal life. Amen.`);
add(5, "suscipe", "Suscipe", `
# Saint Ignatius of Loyola, from the Spiritual Exercises.
Take, Lord, and receive all my liberty,
my memory, my understanding, and my entire will,
all that I have and possess.
Thou hast given all to me; to thee, O Lord, I return it.
All is thine; dispose of it wholly according to thy will.
Give me thy love and thy grace, for this is enough for me. Amen.`, `
Suscipe, Domine, universam meam libertatem.
Accipe memoriam, intellectum atque voluntatem omnem.
Quidquid habeo vel possideo, mihi largitus es;
id tibi totum restituo, ac tuae prorsus voluntati trado gubernandum.
Amorem tui solum cum gratia tua mihi dones,
et dives sum satis, nec aliud quidquam ultra posco. Amen.`, "Suscipe");
add(5, "st-patrick", "Saint Patrick’s Breastplate", `
# An excerpt from the ancient Irish hymn.
Christ with me, Christ before me, Christ behind me,
Christ in me, Christ beneath me, Christ above me,
Christ on my right, Christ on my left,
Christ when I lie down, Christ when I sit down, Christ when I arise,
Christ in the heart of every one who thinks of me,
Christ in the mouth of every one who speaks of me,
Christ in every eye that sees me,
Christ in every ear that hears me.`);
add(5, "nada-te-turbe", "Let Nothing Disturb Thee", `
# Saint Teresa of Ávila. Translation by Henry Wadsworth Longfellow.
Let nothing disturb thee,
nothing affright thee;
all things are passing;
God never changeth;
patient endurance
attaineth to all things;
who God possesseth
in nothing is wanting;
alone God sufficeth.`);

add(6, "act-of-contrition", "Act of Contrition", `
O my God, I am heartily sorry for having offended thee,
and I detest all my sins because of thy just punishments,
but most of all because they offend thee, my God,
who art all good and deserving of all my love.
I firmly resolve, with the help of thy grace,
to sin no more and to avoid the near occasions of sin. Amen.`, `
Deus meus, ex toto corde paenitet me omnium meorum peccatorum,
eaque detestor, quia peccando,
non solum poenas a te iuste statutas promeritus sum,
sed praesertim quia offendi te,
summum bonum, ac dignum qui super omnia diligaris.
Ideo firmiter propono, adiuvante gratia tua,
de cetero me non peccaturum peccandique occasiones proximas fugiturum. Amen.`, "Actus contritionis");
add(6, "jesus-prayer", "The Jesus Prayer", `
# From the Christian East. Repeat slowly, with the breath.
Lord Jesus Christ, Son of God, have mercy on me, a sinner.`);
add(6, "confiteor", "Confiteor", `
# The traditional form.
I confess to almighty God, to blessed Mary ever Virgin, to blessed Michael the Archangel, to blessed John the Baptist, to the holy apostles Peter and Paul, and to all the saints, that I have sinned exceedingly in thought, word and deed, through my fault, through my fault, through my most grievous fault. Therefore I beseech blessed Mary ever Virgin, blessed Michael the Archangel, blessed John the Baptist, the holy apostles Peter and Paul, and all the saints, to pray to the Lord our God for me. Amen.`, `Confiteor Deo omnipotenti, beatae Mariae semper Virgini, beato Michaeli Archangelo, beato Ioanni Baptistae, sanctis apostolis Petro et Paulo, et omnibus sanctis, quia peccavi nimis cogitatione, verbo et opere: mea culpa, mea culpa, mea maxima culpa. Ideo precor beatam Mariam semper Virginem, beatum Michaelem Archangelum, beatum Ioannem Baptistam, sanctos apostolos Petrum et Paulum, et omnes sanctos, orare pro me ad Dominum Deum nostrum. Amen.`, "Confiteor");
add(6, "miserere", "Miserere (Psalm 51)", `
# From the Douay-Rheims, where it is Psalm 50. Prayed on Fridays and in Lent.
Have mercy on me, O God, according to thy great mercy.
And according to the multitude of thy tender mercies blot out my iniquity.
Wash me yet more from my iniquity, and cleanse me from my sin.
For I know my iniquity, and my sin is always before me.
To thee only have I sinned, and have done evil before thee.
Thou shalt sprinkle me with hyssop, and I shall be cleansed: thou shalt wash me, and I shall be made whiter than snow.
Create a clean heart in me, O God: and renew a right spirit within my bowels.
Cast me not away from thy face; and take not thy holy spirit from me.
Restore unto me the joy of thy salvation, and strengthen me with a perfect spirit.
O Lord, thou wilt open my lips: and my mouth shall declare thy praise.
A sacrifice to God is an afflicted spirit: a contrite and humbled heart, O God, thou wilt not despise.`, ``, "");
add(6, "sacred-heart", "Aspiration to the Sacred Heart", `
V. Most Sacred Heart of Jesus,
R. have mercy on us.
V. Jesus, meek and humble of heart,
R. make my heart like unto thine.`, `
V. Cor Iesu sacratissimum,
R. miserere nobis.
V. Iesu, mitis et humilis corde,
R. fac cor meum sicut cor tuum.`);

const lit = (resp, s) => s.trim().split("\n").map((x) => (x.startsWith(">") ? ((resp = x.slice(1).trim()), "") : x.startsWith("#") || x.includes("|") ? x.replace(/^(.*)\|(.*)$/, "V. $1\nR. $2") : `V. ${x}\nR. ${resp}`)).filter(Boolean).join("\n");
const KYRIE = `Lord, have mercy.|Lord, have mercy.
Christ, have mercy.|Christ, have mercy.
Lord, have mercy.|Lord, have mercy.
Christ, hear us.|Christ, graciously hear us.
God the Father of heaven,|have mercy on us.
God the Son, Redeemer of the world,|have mercy on us.
God the Holy Spirit,|have mercy on us.
Holy Trinity, one God,|have mercy on us.`;
const AGNUS = `Lamb of God, who takest away the sins of the world,|spare us, O Lord.
Lamb of God, who takest away the sins of the world,|graciously hear us, O Lord.
Lamb of God, who takest away the sins of the world,|have mercy on us.`;
add(7, "litany-of-loreto", "Litany of Loreto", lit("pray for us.", `${KYRIE}
Holy Mary,
Holy Mother of God,
Holy Virgin of virgins,
Mother of Christ,
Mother of the Church,
Mother of mercy,
Mother of divine grace,
Mother of hope,
Mother most pure,
Mother most chaste,
Mother inviolate,
Mother undefiled,
Mother most amiable,
Mother most admirable,
Mother of good counsel,
Mother of our Creator,
Mother of our Saviour,
Virgin most prudent,
Virgin most venerable,
Virgin most renowned,
Virgin most powerful,
Virgin most merciful,
Virgin most faithful,
Mirror of justice,
Seat of wisdom,
Cause of our joy,
Spiritual vessel,
Vessel of honour,
Singular vessel of devotion,
Mystical rose,
Tower of David,
Tower of ivory,
House of gold,
Ark of the covenant,
Gate of heaven,
Morning star,
Health of the sick,
Refuge of sinners,
Solace of migrants,
Comforter of the afflicted,
Help of Christians,
Queen of angels,
Queen of patriarchs,
Queen of prophets,
Queen of apostles,
Queen of martyrs,
Queen of confessors,
Queen of virgins,
Queen of all saints,
Queen conceived without original sin,
Queen assumed into heaven,
Queen of the most holy Rosary,
Queen of families,
Queen of peace,
${AGNUS}
Pray for us, O holy Mother of God,|that we may be made worthy of the promises of Christ.`) + `
Let us pray. Grant, we beseech thee, O Lord God, that we thy servants may enjoy perpetual health of mind and body; and, by the glorious intercession of the blessed Mary, ever Virgin, be delivered from present sorrow and enjoy everlasting happiness. Through Christ our Lord. Amen.`);
add(7, "litany-sacred-heart", "Litany of the Sacred Heart", lit("have mercy on us.", `${KYRIE}
Heart of Jesus, Son of the eternal Father,
Heart of Jesus, formed by the Holy Spirit in the womb of the Virgin Mother,
Heart of Jesus, substantially united to the Word of God,
Heart of Jesus, of infinite majesty,
Heart of Jesus, sacred temple of God,
Heart of Jesus, tabernacle of the Most High,
Heart of Jesus, house of God and gate of heaven,
Heart of Jesus, burning furnace of charity,
Heart of Jesus, abode of justice and love,
Heart of Jesus, full of goodness and love,
Heart of Jesus, abyss of all virtues,
Heart of Jesus, most worthy of all praise,
Heart of Jesus, king and centre of all hearts,
Heart of Jesus, in whom are all the treasures of wisdom and knowledge,
Heart of Jesus, in whom dwells the fullness of divinity,
Heart of Jesus, in whom the Father was well pleased,
Heart of Jesus, of whose fullness we have all received,
Heart of Jesus, desire of the everlasting hills,
Heart of Jesus, patient and most merciful,
Heart of Jesus, enriching all who invoke thee,
Heart of Jesus, fountain of life and holiness,
Heart of Jesus, propitiation for our sins,
Heart of Jesus, loaded down with opprobrium,
Heart of Jesus, bruised for our offences,
Heart of Jesus, obedient unto death,
Heart of Jesus, pierced with a lance,
Heart of Jesus, source of all consolation,
Heart of Jesus, our life and resurrection,
Heart of Jesus, our peace and reconciliation,
Heart of Jesus, victim for our sins,
Heart of Jesus, salvation of those who trust in thee,
Heart of Jesus, hope of those who die in thee,
Heart of Jesus, delight of all the saints,
${AGNUS}
Jesus, meek and humble of heart,|make our hearts like unto thine.`) + `
Let us pray. Almighty and eternal God, look upon the Heart of thy most beloved Son and upon the praises and satisfaction which he offers thee in the name of sinners; and to those who implore thy mercy, in thy great goodness grant forgiveness in the name of the same Jesus Christ, thy Son, who lives and reigns with thee for ever and ever. Amen.`);
add(7, "litany-st-joseph", "Litany of Saint Joseph", lit("pray for us.", `${KYRIE}
Holy Mary,
Saint Joseph,
Renowned offspring of David,
Light of patriarchs,
Spouse of the Mother of God,
Guardian of the Redeemer,
Chaste guardian of the Virgin,
Foster father of the Son of God,
Diligent protector of Christ,
Servant of Christ,
Minister of salvation,
Head of the Holy Family,
Joseph most just,
Joseph most chaste,
Joseph most prudent,
Joseph most strong,
Joseph most obedient,
Joseph most faithful,
Mirror of patience,
Lover of poverty,
Model of artisans,
Glory of home life,
Guardian of virgins,
Pillar of families,
Support in difficulties,
Solace of the wretched,
Hope of the sick,
Patron of exiles,
Patron of the afflicted,
Patron of the poor,
Patron of the dying,
Terror of demons,
Protector of holy Church,
${AGNUS}
He made him the lord of his house,|and prince over all his possessions.`) + `
Let us pray. O God, who in thy ineffable providence didst choose blessed Joseph to be the spouse of thy most holy Mother, grant, we beseech thee, that he whom we venerate as our protector on earth may be our intercessor in heaven. Who livest and reignest for ever and ever. Amen.`);
add(7, "litany-of-humility", "Litany of Humility", `
# Long linked with Cardinal Rafael Merry del Val.
O Jesus, meek and humble of heart, hear me.
` + lit("deliver me, Jesus.", `From the desire of being esteemed,
From the desire of being loved,
From the desire of being extolled,
From the desire of being honoured,
From the desire of being praised,
From the desire of being preferred to others,
From the desire of being consulted,
From the desire of being approved,
From the fear of being humiliated,
From the fear of being despised,
From the fear of suffering rebukes,
From the fear of being calumniated,
From the fear of being forgotten,
From the fear of being ridiculed,
From the fear of being wronged,
From the fear of being suspected,
> Jesus, grant me the grace to desire it.
That others may be loved more than I,
That others may be esteemed more than I,
That, in the opinion of the world, others may increase and I may decrease,
That others may be chosen and I set aside,
That others may be praised and I unnoticed,
That others may be preferred to me in everything,
That others may become holier than I, provided that I may become as holy as I should,`));

add(8, "for-the-pope", "For the Pope", `
V. Let us pray for our Holy Father, the Pope.
R. May the Lord preserve him, and give him life, and make him blessed upon the earth, and deliver him not up to the will of his enemies.
# Our Father… Hail Mary…`, `
V. Oremus pro Pontifice nostro.
R. Dominus conservet eum, et vivificet eum, et beatum faciat eum in terra, et non tradat eum in animam inimicorum eius.`, "Pro Pontifice");
add(8, "for-the-sick", "For the Sick", `
# Written for this app.
Lord Jesus, you laid your hands on the sick and none went away unheard. Look with love on those I name before you now. Ease their pain, steady those who care for them, and guide the hands of doctors and nurses. If healing is slow, be near; if the road is hard, carry them. Keep them in your peace, today and always. Amen.`);
add(8, "for-families", "For Our Family", `
# Written for this app.
Father, you gave your Son a home at Nazareth. Bless this family. Teach us to speak kindly, to forgive quickly and to pray together. Watch over the ones who are far away, and bring back the ones who have wandered. May Jesus, Mary and Joseph be at home with us, and may we one day all be at home with you. Amen.`);
add(8, "for-vocations", "For Vocations", `
# Written for this app.
Lord of the harvest, send labourers into your fields. Call young men and women to follow you as priests, deacons, sisters and brothers, and as holy husbands and wives. Give courage to those who hear your voice and patience to those who are still listening. Through Christ our Lord. Amen.`);
add(8, "before-study-or-work", "Before Study or Work", `Direct, we beseech thee, O Lord, our actions by thy holy inspirations, and carry them on by thy gracious assistance, that every prayer and work of ours may begin always from thee, and through thee be happily ended. Through Christ our Lord. Amen.`, `Actiones nostras, quaesumus, Domine, aspirando praeveni et adiuvando prosequere: ut cuncta nostra oratio et operatio a te semper incipiat, et per te coepta finiatur. Per Christum Dominum nostrum. Amen.`, "Actiones nostras");
add(8, "in-anxiety", "In Time of Anxiety", `
# Written for this app.
Jesus, you slept in the boat while the storm rose, and with a word you made it still. I am afraid, and you are here. Take from me what I cannot carry. Show me the one thing I can do next, and stay with me while I do it. I place this hour in your hands. Jesus, I trust in you. Amen.`);

add(9, "eternal-rest", "Eternal Rest", `
V. Eternal rest grant unto them, O Lord,
R. and let perpetual light shine upon them.
V. May they rest in peace.
R. Amen.
V. May their souls and the souls of all the faithful departed, through the mercy of God, rest in peace.
R. Amen.`, `
V. Requiem aeternam dona eis, Domine,
R. et lux perpetua luceat eis.
V. Requiescant in pace.
R. Amen.`, "Requiem aeternam");
add(9, "de-profundis", "De Profundis (Psalm 130)", `
# From the Douay-Rheims, where it is Psalm 129.
Out of the depths I have cried to thee, O Lord: Lord, hear my voice.
Let thy ears be attentive to the voice of my supplication.
If thou, O Lord, wilt mark iniquities: Lord, who shall stand it.
For with thee there is merciful forgiveness: and by reason of thy law, I have waited for thee, O Lord.
My soul hath relied on his word: my soul hath hoped in the Lord.
From the morning watch even until night, let Israel hope in the Lord.
Because with the Lord there is mercy: and with him plentiful redemption.
And he shall redeem Israel from all his iniquities.`, `
De profundis clamavi ad te, Domine: Domine, exaudi vocem meam.
Fiant aures tuae intendentes in vocem deprecationis meae.
Si iniquitates observaveris, Domine: Domine, quis sustinebit?
Quia apud te propitiatio est: et propter legem tuam sustinui te, Domine.
Sustinuit anima mea in verbo eius: speravit anima mea in Domino.
A custodia matutina usque ad noctem speret Israel in Domino.
Quia apud Dominum misericordia, et copiosa apud eum redemptio.
Et ipse redimet Israel ex omnibus iniquitatibus eius.`, "De profundis");
add(9, "for-the-dying", "Prayer for a Happy Death", `
Jesus, Mary and Joseph, I give you my heart and my soul.
Jesus, Mary and Joseph, assist me in my last agony.
Jesus, Mary and Joseph, may I breathe forth my soul in peace with you. Amen.`);

export const PRAYERS = P;
export const PRAYER = Object.fromEntries(P.map((p) => [p.id, p]));
