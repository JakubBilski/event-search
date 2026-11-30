// Run 2026-11-30: import events for 30 Nov – 21 Dec 2026 (scores = vibes-2026-11-30).
// Usage: node web/import_2026-11-30.js        -> dry run, prints new candidates
//        node web/import_2026-11-30.js write  -> writes ledger
const fs=require("fs");const p="C:/Projects/event-search/state/seen.json";const j=JSON.parse(fs.readFileSync(p,"utf8"));
const slug=s=>s.toLowerCase().replace(/ł/g,"l").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const TODAY="2026-11-30";
const ROWS=[];
// row: [date "MM-DD", time, title, url, score, description, price?]
const D=(venue,base,rows)=>rows.forEach(r=>ROWS.push({venue,date:"2026-"+r[0],time:r[1]||"",title:r[2],url:r[3].startsWith("http")?r[3]:base+r[3],score:r[4],description:r[5]||"",price:r[6]||""}));

D("Pardon, To Tu","https://pardontotu.pl/wydarzenia/",[
["12-06","19:00","Astronomy on Tap Warsaw #8: The Anniversary","astronomy-on-tap-warsaw-8-the-anniversary/",6,"Astronomy talks and pub quiz.","free"],
["12-12","12:00","Targi Małych Wydawców – wydanie świąteczne","targi-malych-wydawcow-w-pardon-to-tu-wydanie-swiateczne/",5,"Christmas fair of small independent music labels.","free"],
["12-13","20:30","Raphael Rogiński plays John Coltrane & Langston Hughes, guest Natalia Przybysz","raphael-roginski-plays-john-coltrane-langston-hughes-special-guest-natalia-przybysz/",8.5,"Rogiński's Coltrane / Langston Hughes project with Natalia Przybysz."],
["12-15","20:30","Fire! Orchestra (night 1 of 2)","2-nights-with-the-fire-orchestra/",9,"Mats Gustafsson's 19-piece free-jazz big band, night 1."],
["12-16","20:30","Fire! Orchestra (night 2 of 2)","2-nights-with-the-fire-orchestra/",9,"Mats Gustafsson's 19-piece free-jazz big band, night 2."]]);

D("Jassmine","https://jassmine.com/concert/",[
["11-30","19:00","Mazzoll / Theos & Vincents","mazzoll-theos-vincents/",8,"Free-jazz clarinet (Mazzoll) + acoustic jazz trio; concert 20:30."],
["12-02","19:00","Jazz po polsku: Helicopets","jazz-po-polsku-helicopets/",8,"Experimental jazz quartet; concert 20:30."],
["12-03","19:00","Cinnamon Gum","cinnamon-gum-3/",5,"Concert (sold out)."],
["12-04","19:00","Myles Sanko","myles-sanko-4/",5.5,"Soul singer (sold out)."],
["12-05","19:00","Myles Sanko","myles-sanko-5/",5.5,"Soul singer (sold out)."],
["12-06","19:00","Jazz po polsku: Meeting by Chance","jazz-po-polsku-meeting-by-chance/",7,"Polish jazz, Jazz po polsku series."],
["12-12","19:00","Nubiyan Twist","nubiyan-twist-2/",6.5,"UK jazz/afrobeat/hip-hop band (sold out)."],
["12-13","19:00","Jazz po polsku: Rafał Sarnecki Quintet","jazz-po-polsku-rafal-sarnecki-quintet/",7.5,"Guitarist Rafał Sarnecki's quintet."],
["12-19","18:30","Emma Smith (18:30)","emma-smith-2/",6,"British jazz vocalist (sold out)."],
["12-19","21:30","Emma Smith (21:30)","emma-smith-3/",6,"British jazz vocalist (sold out)."],
["12-20","19:00","Jazz po polsku: Ninja Episkopat","jazz-po-polsku-ninja-episkopat/",7.5,"Polish jazz, Jazz po polsku series."]]);

D("BARdzo bardzo","https://www.bardzobardzo.pl/event/",[
["12-02","20:00","Karma Trio – latin jazz night & jam session","karma-trio-latin-jazz-night-jam-session-2/",7.5,"Latin jazz trio + open jam."],
["12-03","21:00","New York Funky Night","new-york-funky-night-2/",6,"Funk party/concert."],
["12-04","21:00","Jesień jest szara, bawmy się kolorowo – impreza dokumentalistów","jesien-jest-szara-bawmy-sie-kolorowo-impreza-dokumentalistow_ek/",6.5,"Documentary filmmakers' party."],
["12-05","19:00","Ziembul – 10-lecie + goście specjalni","koncert-ziembul-10-lecie-istnienia-goscie-specjalni/",6,"Band's 10th-anniversary concert."],
["12-05","22:00","Etno Rave","etno-rave/",6,"Ethno rave party."],
["12-06","20:00","Last Christmas – Mikołajki w BARdzo bardzo","6-12-last-christmas-mikolajki-w-bardzo-bardzo/",5,"St Nicholas Day night."],
["12-11","21:00","Vinylove Piątki – Burn Reynolds","vinylove-piatki-burn-reynolds-free-entry/",6,"Vinyl DJ Friday.","free"],
["12-12","19:30","Zbigniew Chojnacki – No Angry Songs","zbigniew-chojnacki-no-angry-songs/",5,"Songwriter show."],
["12-17","20:30","Chelsea Alphy – R&B and Soul night","chelsea-alphy-rb-and-soul-night-5/",6,"R&B/soul night."]]);

const KP="https://krytykapolityczna.pl/o-nas/spotkajmy-sie/";
D("Łoskot Cafe / Prześniona (Jasna 10)","",[
["11-30","19:00","Statek widmo – premiera książki Iana Kumekawy",KP,8.5,"Global economy history via one ship; talk with Marta Nowak, Miłosz Wiatrowski-Bujacz."],
["12-02","19:00","Kto sięgnie po narkotyki? – raport Instytutu Krytyki Politycznej",KP,8,"Drug-policy report with Dawid Krawczyk, Feliks Tuszko + experts."],
["12-04","12:00","Kiermasz książek w Łoskot Cafe (-50%)",KP,5,"Book fair, 50% off."],
["12-09","19:00","Polska premiera: Materia ciał Judith Butler",KP,9,"Bodies That Matter in Polish; translators Janion, Krasuska, Usiekniewicz."]]);

D("IR2 / Faktyczny Dom Kultury","https://ir2.info/events/",[
["11-30","","Zatruta ziemia – premiera książki (Treblinka)","premiera-ksiazki-zatruta-ziemia-spolecznosci-polskie-i-zydowskie-w-cieniu-obozow-treblinka-i-i-treblinka-ii/",7,"Polish and Jewish communities in the shadow of Treblinka."],
["12-01","","Sztuka oszustwa – Agnieszka Szwajgier (premiera)","premiera-ksiazki-sztuka-oszustwa-wszystkie-twarze-joanny-s-agnieszki-szwajgier/",5,"Reportage book launch."],
["12-02","","Media w czasach wojny o uwagę – Agata Szczęśniak, Marta Nowak","media-w-czasach-wojny-o-uwage-spotkanie-z-agata-szczesniak-i-marta-nowak/",7,"Talk on media and the attention economy."],
["12-03","","Mela Muter. Wierna sobie – Sylwia Zientek","spotkanie-o-ksiazce-mela-muter-wierna-sobie-sylwii-zientek/",5.5,"Book talk on painter Mela Muter."],
["12-04","","Warsztaty czytania faktów. Klimat: aktywizm i doomeryzm młodych","warsztaty-czytania-faktow-klimat-aktywizm-i-doomeryzm-mlodych/",7.5,"Workshop on youth climate activism and doomerism."],
["12-08","","Hrabal – ostatnie lata – Przemysław Dakowicz (premiera)","premiera-ksiazki-hrabal-ostatnie-lata-przemyslawa-dakowicza/",5.5,"Book launch."],
["12-10","","Czytanie wzmacnia: Ostatnia minuta – Tomasz Ulanowski","czytanie-wzmacnia-kryzys-iv-spotkanie-dotyczace-ksiazki-ostatnia-minuta-tomasza-ulanowskiego/",6,"Discussion of Ulanowski's book."],
["12-11","","Starsze panie są z żelaza – wykład Anny Brzezińskiej","starsze-panie-sa-z-zelaza-wyklad-otwarty-anny-brzezinskiej/",6,"Open lecture."],
["12-12","","Zjazd 4 – Scena, forma, struktura (szkoła reportażu)","zjazd-4-scena-forma-struktura/",2,"Reportage-school session for enrolled students."],
["12-15","","Literacka mapa świata – Michał Nogaś (premiera)","premiera-ksiazki-literacka-mapa-swiata-michala-nogasia/",5.5,"Book launch."]]);

D("Dom Spotkań z Historią","https://dsh.waw.pl/program/",[
["12-01","18:00","Chris Niedenthal: Tak było. Fotografie z życia","chris-niedenthal-tak-bylo-fotografie-z-zycia-spotkanie-autorskie/",6,"Photographer Chris Niedenthal on his new book."],
["12-03","18:00","Lata 80. patrzą na nas: Lara Croft Solidarności (Ewa Hołuszko)","lata-80-patrza-na-nas/lara-croft-solidarnosci/",7.5,"Curators in conversation with Ewa Hołuszko, trans Solidarity activist."],
["12-04","18:00","Mariusz Śmiejek: Galamsey","mariusz-smiejek-galamsey-spotkanie-autorskie/",6.5,"Photo book on illegal gold mining in Ghana."],
["12-10","18:00","Miasto w kinie: Kino z wielkiej płyty gramofonowej","miasto-w-kinie-kino-w-miescie-filmowa-podroz-przez-warszawe-i-dzieje-kina/kino-z-wielkiej-plyty-gramofonowej/",5,"Talk on cinema and vinyl records."],
["12-11","18:00","Nauka objaśnia świat: Pasja, pot i łzy – o pracy w mediach","nauka-objasnia-swiat-cykl-spotkan-z-fundacja-na-rzecz-nauki-polskiej/pasja-pot-i-lzy-o-pracy-w-mediach/",4,"Talk on burnout in media work."],
["12-12","16:00","Warszawskie mozaiki – wykład","warszawskie-mozaiki-wyklad/",4,"Lecture on Warsaw mosaics."],
["12-13","13:00","Lata 80. patrzą na nas – oprowadzanie kuratorskie","lata-80-patrza-na-nas/oprowadzanie-kuratorskie/",5,"Curator tour."],
["12-13","14:30","Meluzyny z wielkiej płyty – oprowadzanie kuratorskie","meluzyny-z-wielkiej-plyty/oprowadzanie-kuratorskie/",4,"Curator tour."],
["12-13","16:00","DSH Film: Śniłem tylko przyszłość – Wajda i stan wojenny (Kino Tęcza)","dsh-film-snilem-tylko-przyszlosc-rez-joanna-rozen-wojciechowska-54-min-2026-pokaz-filmu-i-rozmowa/",5,"Documentary + talk, at Kino Tęcza."],
["12-16","18:00","Opowieści z Kresów: Elżbieta Róża Czacka","kresowa-warszawa/opowiesci-z-kresow-z-kresow-na-zielna-i-do-lasek-historia-elzbiety-rozy-czackiej/",2,"History presentation."],
["12-18","18:00","Kresowiana: Lwowski kabaret Czwarta Rano","kresowa-warszawa/kresowiana-wroci-ten-czas-lwowski-kabaret-artystyczny-czwarta-rano-w-piosence-i-anegdocie-kabaret/",1,"Lviv cabaret songs."]]);
const SC="https://dsh.waw.pl/program/maria-sklodowska-curie-doswiadczenie-2/dsh-on-tour-maria-sklodowska-curie-doswiadczenie-teatr-powszechny/";
D("Teatr Powszechny","",[["12-12","18:00","Maria Skłodowska-Curie. Doświadczenie (monodram)",SC,3,"Monodrama by Agnieszka Przepiórska (DSH on tour)."],["12-13","18:00","Maria Skłodowska-Curie. Doświadczenie (monodram)",SC,3,"Monodrama (DSH on tour)."],["12-15","19:30","Maria Skłodowska-Curie. Doświadczenie (monodram)",SC,3,"Monodrama (DSH on tour)."]]);

D("Muzeum Sztuki Nowoczesnej","https://artmuseum.pl/wydarzenia/",[
["12-01","","Sonics & Scenics II (festival, 1–6 Dec)","sonics-scenics-ii",7.5,"Multi-day sound/performance festival, 1–6 Dec."],
["12-01","17:00","Klub czytelniczy MARGINES","klub-czytelniczy-margines",5,"Book club."],
["12-01","18:00","Surrealizm w Egipcie – wykład Sama Bardaouila","surrealizm-w-egipcie-w-strone-paradygmatu-transmodernizmu-wyklad-sama-bardaouila",8,"Lecture: Egyptian surrealism, decolonial art history."],
["12-01","18:00","Józef Robakowski. Kino absolutne","jozef-robakowski-kino-absolutne",7.5,"Experimental film screening."],
["12-02","18:00","Premiera Archiwum Protestów Publicznych w MSN","premiera-archiwum-protestow-publicznych-w-msn",8.5,"Launch of the Public Protests Archive (protest photography collective)."],
["12-02","20:00","Billy Elliot","billy-elliot",4,"Film screening."],
["12-03","17:00","Ćwiczenia z orientacji","cwiczenia-z-orientacji",4,"Adult workshop."],
["12-04","18:00","Niepełny dzień z historii Gruzji 10.06.93","niepelny-dzien-z-historii-gruzji-10-06-93r",6.5,"Film screening."],
["12-04","21:00","Johnny Blade","johnny-blade",5,"Film screening."],
["12-05","15:00","Kumotry","kumotry-3",6,"Film screening."],
["12-05","17:30","Poskromiony ogród + masterclass z Salome Jashi","poskromiony-ogrod-oraz-masterclass-z-salome-jashi",7.5,"Art-house documentary + director masterclass."],
["12-05","21:00","Żar","zar",5,"Film screening."],
["12-06","15:00","Nasz ruch","nasz-ruch-1",6,"Film screening."],
["12-06","15:30","Surrealizm i antyfaszyzm – oprowadzanie Doroty Jareckiej","oprowadzanie-kuratorskie-po-wystawie-jestes-w-sercu-zmian-surrealizm-i-antyfaszyzm-oprowadza-dorota-jarecka",7,"Curator tour of 'Jesteś w sercu zmian. Surrealizm i antyfaszyzm'."],
["12-06","18:00","Chłopiec, który biegnie","chlopiec-ktory-biegnie",5,"Film screening."],
["12-06","20:45","Bałkański kowboj","balkanski-kowboj",5,"Film screening."],
["12-01","13:00","Klub Seniorek i Seniorów Nowoczesnych oprowadza","klub-seniorek-i-seniorow-nowoczesnych-oprowadza-po-wystawie",1,"Senior tour."],
["12-02","17:45","Pieśni lasu","piesni-lasu",5,"Nature documentary."],
["12-06","12:30","Oprowadzanie po angielsku","oprowadzanie-po-angielsku-1",3,"English-language tour."]]);

const MN="https://mnw.pl/wydarzenia/";
D("Muzeum Narodowe w Warszawie",MN,[
["12-02","18:00","Piaffe – Bestiariusz, program filmowy","bestiariusz-program-filmowy/piaffe-bestiariusz-program-filmowy-2",6.5,"Art-house film (Ann Oren) in Bestiariusz film programme."],
["12-16","18:00","Wiadomość – Bestiariusz, program filmowy","bestiariusz-program-filmowy/wiadomosc-bestiariusz-program-filmowy-2",5.5,"Film in Bestiariusz programme."],
["12-08","18:15","Menzel i Matejko – panel dyskusyjny","rozmowa-panelowa-debata/menzel-i-matejko-mistrzowie-zbiorowych-wyobrazni-panel-dyskusyjny-2",4.5,"Panel on 19th-century painting.","free"],
["12-11","17:00","Muzeum na wieczór #12 – edycja świąteczna","muzeum-na-wieczor/12-edycja-swiateczna",5,"Evening museum event, music and talks."],
["12-16","16:30","Moda na zwierzęta – etyka odzwierzęcości w modzie","oprowadzanie/moda-na-zwierzeta-etyczne-aspekty-odzwierzecosci-w-przemysle-odziezowym-2",5.5,"Discussion on animal ethics in the fashion industry."],
["12-01","18:00","Kurs historii sztuki: Sztuka romańska","kurs-historii-sztuki-od-piramid-do-abstrakcji/kurs-historii-sztuki-od-piramid-do-street-artu/sztuka-romanska-9",4,"Art history course lecture."],
["12-08","18:00","Kurs historii sztuki: Sztuka gotycka","kurs-historii-sztuki-od-piramid-do-abstrakcji/kurs-historii-sztuki-od-piramid-do-street-artu/sztuka-gotycka-i-sztuka-poznego-sredniowiecza-2",4,"Art history course lecture."],
["12-15","18:00","Kurs historii sztuki: Sztuka średniowieczna w Polsce","kurs-historii-sztuki-od-piramid-do-abstrakcji/kurs-historii-sztuki-od-piramid-do-street-artu/sztuka-sredniowieczna-w-polsce-5",4,"Art history course lecture."],
["12-05","16:00","Eksperckim okiem: Kobieta średniowiecza","eksperckim-okiem/eksperckim-okiem/kobieta-sredniowiecza-2",4,"Expert talk."],
["12-12","16:00","Eksperckim okiem: co pomniki mówią o Grekach i Rzymianach","eksperckim-okiem/eksperckim-okiem/dlugo-napisy-byly-naczelna-uczonych-zabawa-czyli-co-pomniki-mowia-o-zyciu-starozytnych-grekow-i-rzymian-2",4,"Expert talk."],
["12-05","11:00","Oprowadzanie: Olga Boznańska","oprowadzanie/oprowadzania-po-galeriach-stalych/olga-boznanska-artystka-konca-xix-wieku-12",3,"Guided tour."],
["12-06","11:00","Oprowadzanie niedzielne (Menzel)","oprowadzanie/oprowadzanie-niedzielne/oprowadzanie-niedzielne-7",3,"Guided tour."],
["12-06","13:00","Oprowadzanie po wystawie Bestiariusz","oprowadzanie/oprowadzanie-po-wystawie-bestiariusz-3",3.5,"Guided tour."],
["12-06","18:15","Oprowadzanie kuratorskie (Menzel)","oprowadzanie-kuratorskie/oprowadzanie-kuratorskie-7",3.5,"Curator tour."],
["12-12","11:00","Oprowadzanie: Galeria Sztuki Dawnej – Miasto","oprowadzanie/oprowadzania-po-galeriach-stalych/galeria-sztuki-dawnej-miasto-2",3,"Guided tour."],
["12-19","11:00","Oprowadzanie: Ukryci w obrazach","oprowadzanie/oprowadzania-po-galeriach-stalych/ukryci-w-obrazach-4",3,"Guided tour."],
["12-05","14:00","Otwarty szkicownik: Anioły z Faras","otwarty-szkicownik-rysuj-wsrod-arcydziel-2/otwarty-szkicownik/anioly-z-faras-2",3,"Drawing session."],
["12-12","14:00","Otwarty szkicownik: święta z Zofią Stryjeńską","otwarty-szkicownik-rysuj-wsrod-arcydziel-2/otwarty-szkicownik/przygotowania-do-swiat-z-zofia-stryjenska-2",3,"Drawing session."],
["12-19","14:00","Otwarty szkicownik: edycja świąteczna","otwarty-szkicownik-rysuj-wsrod-arcydziel-2/otwarty-szkicownik/edycja-swiateczna-2",3,"Drawing session."],
["12-05","14:30","Bestie w ruchu – warsztaty animacji poklatkowej","warsztaty/bestie-w-ruchu-warsztaty-z-animacji-poklatkowej-z-maciejem-lazowskim-2",3,"Stop-motion workshop."],
["12-01","10:15","Oczy, nos, usta – dla opiekunów z niemowlętami","pierwsze-kroki-w-muzeum/pierwsze-kroki-w-muzeum/oczy-nos-usta-jak-wyglada-portret-3",1,"Workshop for caregivers with babies."],
["12-04","11:00","Nasi bracia mniejsi (Mama, tata w muzeum)","mama-tata-w-muzeum/mama-tata/nasi-bracia-mniejsi-2",1,"Parents' workshop."],
["12-05","14:30","Haftowane wspomnienia","matki-i-corki-rzemieslniczki-przyjaciolki/matki-corki-rzemieslniczki-przyjaciolki/haftowane-wspomnienia-2",1,"Mother-daughter embroidery workshop."],
["12-06","10:15","Prawdziwa historia świętego Mikołaja","rodzinne-niedziele/rodzinne-niedziele/prawdziwa-historia-swietego-mikolaja-18",1,"Family Sunday."],
["12-10","11:00","Japońskie zwierzęta (seniorzy)","sztuka-i-ruch/japonskie-zwierzeta-2",1,"Senior session."],
["12-12","10:30","Posmakuj świąt!","wszystkimi-zmyslami-warsztaty-sensoryczne/wakacyjna-swoboda-wszystkimi-zmyslami-pl-p1-c8c00387/posmakuj-swiat-3",1,"Sensory workshop."],
["12-13","10:15","Uprowadzenie Żydówki z pomarańczami","rodzinne-niedziele/rodzinne-niedziele/uprowadzenie-zydowki-z-pomaranczami-3",1,"Family Sunday."],
["12-15","10:15","Zabawy i zabawki","pierwsze-kroki-w-muzeum/pierwsze-kroki-w-muzeum/zabawy-i-zabawki-3",1,"Babies workshop."],
["12-16","15:30","Zapachy świąt (Sztuka dla wnuka)","sztuka-dla-wnuka/zapachy-swiat-2",1,"Grandparents & kids."],
["12-17","12:00","Nowy rok bieży! (muzykoterapia dla seniorów)","muzykoterapia-dla-seniorow/muzykoterapia-dla-seniorow-pl-p1-91e7b3f4/nowy-rok-biezy-2",1,"Senior music therapy."],
["12-19","10:30","Choinka w muzeum","poczuj-sztuke-w-ruchu/poczuj-sztuke-w-ruchu/choinka-w-muzeum-2",1,"Christmas workshop."],
["12-20","10:15","Świąteczne zwyczaje","rodzinne-niedziele/rodzinne-niedziele/swiateczne-zwyczaje-6",1,"Family Sunday."]]);

const CS="https://u-jazdowski.pl/";
const csw=(d,t,title,u,s,desc)=>[d,t,title,u,s,desc];
const GR=["kino/repertuar/gradiva",7,"La Gradiva, dir. Marine Atlan (FR/IT 2026)."],OW=["kino/repertuar/najlepsza-owsianka-na-swiecie",4,"The Golden Spurtle, dir. Constantine Costi (AU/UK 2025)."],OD=["kino/repertuar/odwilz",6,"Odwilż, dir. Manuela Martelli (2026)."],SK=["kino/repertuar/sekrety-i-klamstwa",2.5,"Secrets & Lies, Mike Leigh (1996)."],NK=["kino/repertuar/nakarmic-kruki",2.5,"Cría cuervos, Carlos Saura (1976)."],BU=["kino/repertuar/budapeszt-1957",7,"Árva, dir. László Nemes (2026)."],WI=["kino/repertuar/wilki",6,"Wolves, dir. Jonas Ulrich (CH 2025)."],DR=["kino/repertuar/drakula",8,"Dracula, dir. Radu Jude (RO 2025), 170 min."];
const F=(d,t,name,f)=>[d,t,name,f[0],f[1],f[2]];
D("CSW Zamek Ujazdowski",CS,[
F("11-30","16:15","Najlepsza owsianka na świecie",OW),
csw("11-30","17:45","Spotkanie z Martą Hryniuk i Martą Romankiv (pokaz specjalny)","kino/repertuar/item-906000899",7,"Artists' films + meeting with both artists."),
F("11-30","19:30","La Gradiva",GR),F("12-01","17:30","La Gradiva",GR),
csw("12-01","18:00","Sylwia Chutnik oprowadza po wystawie HEM Anny Baumgart","edukacja/-oprowadzania-z-perspektywy-/sylwia-chutnik-oprowadza-po-wystawie-anny-baumgart-hem-",8,"Feminist writer Sylwia Chutnik guides Anna Baumgart's HEM."),
F("12-01","20:15","Najlepsza owsianka na świecie",OW),
csw("12-02","10:00","Poranki w ruchu: Tańcząca uwaga","wydarzenia/poranki-w-ruchu/poranki-w-ruchu-ruch-w-przeplywie-522647192",3,"Movement workshop 16+."),
csw("12-02","18:00","Na żywo: Agnieszka Brzeżańska (spotkanie)","program/dyskusje/-na-zywo-/-na-zywo-692029306",6.5,"Talk with artist Agnieszka Brzeżańska."),
F("12-02","18:30","Najlepsza owsianka na świecie",OW),F("12-02","20:00","La Gradiva",GR),
csw("12-03","17:00","Czytanki feministyczne (seminarium)","program/wystawy/hem/-czytanki-feministyczne-",7.5,"Feminist reading seminar (HEM exhibition)."),
csw("12-03","17:30","Rezonanse czerwieni – warsztaty dźwiękowe","program/wystawy/czy-mozna-zaufac-czerwieni/rezonanse-czerwieni-",5,"Sound workshop 16+ (AudioLab)."),
F("12-03","18:30","Najlepsza owsianka na świecie",OW),F("12-03","20:00","La Gradiva",GR),
F("12-04","18:00","Odwilż",OD),
csw("12-04","18:00","Oprowadzanie performatywne J. H. Sokołowskiej po wystawie Róży Litwy","edukacja/-oprowadzania-z-perspektywy-/oprowadzanie-performatywne-joanny-halszki-sokolowskiej-po-wystawie-rozy-litwy-czy-mozna-zaufac",6.5,"Performative tour."),
F("12-04","20:00","Sekrety i kłamstwa",SK),F("12-05","12:15","La Gradiva",GR),F("12-05","15:00","Nakarmić kruki",NK),
csw("12-05","16:00","Oratorium na konstytucję Ziemi – oprowadzanie kuratorskie","program/wystawy/oratorium-na-konstytucje-ziemi/oprowadzanie-kuratorsko-z-udzialem-osob-artystycznych-33234777",7,"Curator tour with artists (ecology exhibition)."),
F("12-05","17:00","Sekrety i kłamstwa",SK),F("12-05","20:15","Odwilż",OD),
csw("12-05","","CORA. Maria Głowacka proszona na stanowisko pracy","wydarzenia/cora-maria-glowacka-proszona-na-stanowisko-pracy",6.5,"Performance from memories of Cora garment-factory women workers; time not listed (city calendar says 4 Dec 19:00)."),
csw("12-06","","CORA. Maria Głowacka proszona na stanowisko pracy","wydarzenia/cora-maria-glowacka-proszona-na-stanowisko-pracy",6.5,"Performance about Cora factory women workers; time not listed."),
csw("12-06","11:00","Wilk z głową w piasku (warsztaty rodzinne)","edukacja/rodzinna-pracownia-sztuki-wspolczesnej/-rodzinna-pracownia-sztuki-wspolczesnej-481457461",1,"Family workshop 7+."),
F("12-06","13:15","Nakarmić kruki",NK),F("12-06","15:15","La Gradiva",GR),F("12-06","18:00","Odwilż",OD),F("12-06","20:00","Sekrety i kłamstwa",SK),
F("12-07","17:30","Sekrety i kłamstwa",SK),
csw("12-07","18:00","Sztuka spotkania: warsztaty 15+","edukacja/sztuka-spotkania/-sztuka-spotkania-96787852",1,"Youth workshop."),
csw("12-07","18:00","Medytacja aktywnej nadziei","program/wystawy/oratorium-na-konstytucje-ziemi/medytacja-aktywnej-nadziei",5,"Meditation session (Oratorium exhibition)."),
F("12-07","20:15","Odwilż",OD),F("12-08","16:30","Odwilż",OD),
csw("12-08","17:30","(Nie)Pokój Nauczycielski #5: Każdy indywidualnie, ale razem","edukacja/-nie-pokoj-nauczycielski/gdybym-miala-puszysty-ogon-w-kierunku-nauczycielskich-praktyk-857051608",3,"Teachers' workshop."),
csw("12-08","18:30","Spragnieni miłości + dyskusja","kino/repertuar/spragnieni-milosci",5,"In the Mood for Love (Wong Kar-wai) + discussion."),
F("12-09","18:00","Nakarmić kruki",NK),F("12-09","20:15","Odwilż",OD),F("12-10","18:00","Odwilż",OD),
csw("12-10","18:00","Background Check #15: TEN Studio","program/dyskusje/-background-check-/-background-check-149348859",5,"Talk with TEN Studio (CH/RS)."),
F("12-10","20:00","Sekrety i kłamstwa",SK),
csw("12-11","17:00","Banda Ujazdowska #4 (16–25 lat)","edukacja/banda-ujazdowska-574610960/banda-ujazdowska-829707649",2,"Youth workshop."),
F("12-12","16:00","Odwilż",OD),F("12-13","15:30","Budapeszt 1957",BU),F("12-13","18:00","Odwilż",OD),F("12-13","20:00","Wilki",WI),
F("12-14","17:30","Wilki",WI),
csw("12-14","19:00","Banda Ujazdowska: Spotkania z teorią (online)","edukacja/banda-ujazdowska-574610960/banda-ujazdowska-895607416",3,"Online lecture."),
F("12-14","19:45","Budapeszt 1957",BU),F("12-15","17:30","Budapeszt 1957",BU),F("12-15","20:00","Wilki",WI),
csw("12-16","19:00","Best of O!PLA 2026 – animacje krótkometrażowe","kino/repertuar/best-of-o-pla-2026",7,"Best of Polish animation festival, with discussion."),
csw("12-17","17:00","Czytanki feministyczne (seminarium)","program/wystawy/hem/-czytanki-feministyczne-280795614",7.5,"Feminist reading seminar."),
csw("12-17","20:00","Finis Terrae – film z muzyką na żywo","kino/repertuar/finis-terrae-",7.5,"Epstein's silent film with live music."),
F("12-18","16:45","Budapeszt 1957",BU),F("12-18","19:15","Drakula",DR),F("12-19","12:15","Budapeszt 1957",BU),F("12-19","14:45","Wilki",WI),F("12-19","16:45","Drakula",DR),
F("12-20","14:45","Wilki",WI),F("12-20","16:45","Budapeszt 1957",BU),F("12-20","19:15","Drakula",DR),F("12-21","17:15","Wilki",WI),F("12-21","19:15","Drakula",DR)]);

const IL="https://www.iluzjon.fn.org.pl/";
const fi=(id,slg,rep)=>IL+"filmy/info/"+id+"/"+slg+".html?rep="+rep;
const rp=(id,slg)=>IL+"repertuar/info/"+id+"/"+slg+".html";
const I=(d,t,title,url,s,desc)=>[d,t,title,url,s,desc];
D("Kino Iluzjon","",[
I("11-30","14:30","La Gradiva",fi(7993,"la-gradiva",806),7,"FR/IT 2026."),
I("11-30","16:30","Najlepsza owsianka na świecie",fi(7990,"najlepsza-owsianka-na-swiecie",789),4,"AU/UK 2025."),
I("11-30","18:00","Animowane krótkie metraże 1935–2025 + wykład Michała Mroza",fi(7976,"zestaw-krotkometrazowych-filmow-animowanych-z-lat-1935-2025",831),6,"Animated shorts with lecture."),
I("11-30","18:15","Nakarmić kruki",fi(1954,"nakarmic-kruki",807),2.5,"Saura 1975, 4K."),
I("11-30","20:15","Papierowy tygrys",fi(7991,"papierowy-tygrys",790),4,"USA 2026."),
I("11-30","20:30","Służący",fi(1906,"sluzacy",791),2,"Losey 1963, 4K."),
I("12-01","16:00","Najlepsza owsianka na świecie",fi(7990,"najlepsza-owsianka-na-swiecie",853),4,"AU/UK 2025."),
I("12-01","17:00","Akademia Polskiego Filmu: 2 x 2 = 4 / Zakazane piosenki",rp(815,"akademia-polskiego-filmu"),3,"Lecture, K. Kornacki."),
I("12-01","17:30","La Gradiva",fi(7993,"la-gradiva",854),7,"FR/IT 2026."),
I("12-01","20:00","Cienie zapomnianych przodków + wykład",fi(3476,"cienie-zapomnianych-przodkow",825),5,"Parajanov 1964, lecture by T. Kolankiewicz."),
I("12-01","20:30","Papierowy tygrys",fi(7991,"papierowy-tygrys",855),4,"USA 2026."),
I("12-02","15:30","La Gradiva",fi(7993,"la-gradiva",856),7,"FR/IT 2026."),
I("12-02","17:30","Papierowy tygrys",fi(7991,"papierowy-tygrys",857),4,"USA 2026."),
I("12-02","18:30","Najlepsza owsianka na świecie",fi(7990,"najlepsza-owsianka-na-swiecie",858),4,"AU/UK 2025."),
I("12-02","20:00","Studnia dla spragnionych + wykład",fi(7980,"studnia-dla-spragnionych",826),4,"USSR 1965, lecture."),
I("12-02","20:30","Nakarmić kruki",fi(1954,"nakarmic-kruki",859),2.5,"Saura 1975."),
I("12-03","13:00","Najlepsza owsianka na świecie",fi(7990,"najlepsza-owsianka-na-swiecie",860),4,"AU/UK 2025."),
I("12-03","16:30","La Gradiva",fi(7993,"la-gradiva",861),7,"FR/IT 2026."),
I("12-03","17:30","Papierowy tygrys",fi(7991,"papierowy-tygrys",862),4,"USA 2026."),
I("12-03","19:00","Kwiaty jego życia + dyskusja",fi(6952,"kwiaty-jego-zycia",820),3,"Australia 1983, lecture + discussion."),
I("12-03","20:00","Syndrom asteniczny + wykład",fi(7981,"syndrom-asteniczny",827),5,"Muratova 1989, lecture M. Stelmach."),
I("12-04","16:45","Odwilż",fi(8002,"odwilz",881),6,"Martelli 2026."),
I("12-04","17:45","Sekrety i kłamstwa",fi(1291,"sekrety-i-klamstwa",845),2.5,"Mike Leigh 1996."),
I("12-04","19:00","Kwitną mlecze + rozmowa",fi(7982,"kwitna-mlecze",828),4,"Ukraine 1992, lecture + talk."),
I("12-04","20:15","Papierowy tygrys",fi(7991,"papierowy-tygrys",863),4,"USA 2026."),
I("12-05","11:00","Niesamowite przygody skarpetek 4 (dla dzieci)",fi(7995,"niesamowite-przygody-skarpetek-4-do-roboty",864),1,"Kids."),
I("12-05","14:30","Sekrety i kłamstwa",fi(1291,"sekrety-i-klamstwa",846),2.5,"Mike Leigh 1996."),
I("12-05","15:30","Papierowy tygrys",fi(7991,"papierowy-tygrys",865),4,"USA 2026."),
I("12-05","17:30","Nakarmić kruki",fi(1954,"nakarmic-kruki",866),2.5,"Saura 1975."),
I("12-05","18:00","Plemię + wykład",fi(2743,"plemie",829),7,"The Tribe (Slaboshpytskyi 2014), lecture K. Kalbarczyk."),
I("12-05","20:00","Odwilż",fi(8002,"odwilz",882),6,"Martelli 2026."),
I("12-06","11:00","Mali detektywi i tajemniczy prezent (dla dzieci)",fi(7734,"mali-detektywi-i-tajemniczy-prezent",841),1,"Kids."),
I("12-06","13:00","Pieśni lasu",fi(7763,"piesni-lasu",842),5,"Nature documentary."),
I("12-06","13:00","Misiowe Poranki: Mikołajkowa przygoda",rp(668,"misiowe-poranki-mikolajkowa-przygoda-swiateczne-misiowe-poranki"),1,"Kids."),
I("12-06","15:00","Kandydaci Śmierci",fi(7766,"kandydaci-smierci",843),6,"Polish documentary 2026."),
I("12-06","16:00","Odwilż",fi(8002,"odwilz",883),6,"Martelli 2026."),
I("12-06","17:00","Papierowy tygrys",fi(7991,"papierowy-tygrys",867),4,"USA 2026."),
I("12-06","18:00","Pieśni płonącej ziemi + wykład",fi(7640,"piesni-plonacej-ziemi",832),7,"Ukrainian war documentary 2024, lecture V. Gromov."),
I("12-06","19:30","Najlepsza owsianka na świecie",fi(7990,"najlepsza-owsianka-na-swiecie",868),4,"AU/UK 2025."),
I("12-06","20:00","Forrest Gump",fi(1916,"forrest-gump",834),1,"1994."),
I("12-07","16:30","Papierowy tygrys",fi(7991,"papierowy-tygrys",869),4,"USA 2026."),
I("12-07","17:30","Sekrety i kłamstwa",fi(1291,"sekrety-i-klamstwa",847),2.5,"Mike Leigh 1996."),
I("12-07","20:00","Odwilż",fi(8002,"odwilz",884),6,"Martelli 2026."),
I("12-08","17:00","Akademia Polskiego Filmu: Majdanek / Ostatni etap",rp(816,"akademia-polskiego-filmu"),3,"Lecture."),
I("12-08","17:45","Papierowy tygrys",fi(7991,"papierowy-tygrys",870),4,"USA 2026."),
I("12-08","20:00","Sekrety i kłamstwa",fi(1291,"sekrety-i-klamstwa",848),2.5,"Mike Leigh 1996."),
I("12-08","20:15","Odwilż",fi(8002,"odwilz",885),6,"Martelli 2026."),
I("12-09","14:00","Papierowy tygrys",fi(7991,"papierowy-tygrys",871),4,"USA 2026."),
I("12-09","15:30","Odwilż",fi(8002,"odwilz",886),6,"Martelli 2026."),
I("12-09","18:00","Gdy przychodzi kot + wykład",fi(3039,"gdy-przychodzi-kot",888),3,"CSSR 1963."),
I("12-09","20:00","Seksmisja po śląsku",fi(7840,"seksmisja-po-slasku",879),3,"Live dubbing."),
I("12-10","16:45","Papierowy tygrys",fi(7991,"papierowy-tygrys",872),4,"USA 2026."),
I("12-10","18:00","Odwilż",fi(8002,"odwilz",887),6,"Martelli 2026."),
I("12-10","19:00","Priscilla, królowa pustyni + dyskusja",fi(1627,"priscilla-krolowa-pustyni",821),4,"1994, lecture + discussion."),
I("12-10","20:00","Sekrety i kłamstwa",fi(1291,"sekrety-i-klamstwa",849),2.5,"Mike Leigh 1996."),
I("12-11","17:30","Budapeszt 1957",fi(8009,"budapeszt-1957",890),7,"László Nemes 2025."),
I("12-11","18:00","Skłamałam + wykład",fi(1264,"sklamalam",817),1,"1937."),
I("12-11","20:00","Holiday",fi(8005,"holiday",946),2,"2006."),
I("12-11","20:15","Wiklinowy mąż",fi(8015,"wiklinowy-maz",891),4,"USA/UK 2026."),
I("12-12","11:00","Elf. Świąteczne życzenie (dla dzieci)",fi(8011,"elf-swiateczne-zyczenie",932),1,"Kids."),
I("12-12","13:00","Holiday",fi(8005,"holiday",947),2,"2006."),
I("12-12","15:30","Wielki błękit",fi(2197,"wielki-blekit",933),2,"1988."),
I("12-12","15:45","Wiklinowy mąż",fi(8015,"wiklinowy-maz",892),4,"2026."),
I("12-12","18:00","Powiększenie",fi(35,"powiekszenie",893),3,"Antonioni 1966."),
I("12-12","19:00","Zobaczysz wszystko",fi(7983,"zobaczysz-wszystko",873),5,"USA 2026."),
I("12-12","20:15","Budapeszt 1957",fi(8009,"budapeszt-1957",894),7,"Nemes."),
I("12-13","11:00","Mali detektywi i tajemniczy prezent (dla dzieci)",fi(7734,"mali-detektywi-i-tajemniczy-prezent",934),1,"Kids."),
I("12-13","12:30","Misiowe Poranki: Boże Narodzenie tuż, tuż!",rp(741,"misiowe-poranki-boze-narodzenie-tuz-tuz-koledowanie-tradycje-i-tworcze-zabawy"),1,"Kids."),
I("12-13","14:00","Windą na szafot",fi(2685,"winda-na-szafot",935),2,"Malle 1958."),
I("12-13","15:30","Czarnoksiężnik z Oz",fi(8017,"czarnoksieznik-z-oz",895),1,"1939."),
I("12-13","16:00","Przesłuchanie",fi(596,"przesluchanie",889),3,"Bugajski 1982."),
I("12-13","17:30","Budapeszt 1957",fi(8009,"budapeszt-1957",896),7,"Nemes."),
I("12-13","18:15","Wiklinowy mąż",fi(8015,"wiklinowy-maz",897),4,"2026."),
I("12-13","20:00","Notting Hill",fi(8001,"notting-hill",835),1,"1999."),
I("12-13","20:30","Nakarmić kruki",fi(1954,"nakarmic-kruki",874),2.5,"Saura."),
I("12-15","15:30","Budapeszt 1957",fi(8009,"budapeszt-1957",898),7,"Nemes."),
I("12-15","17:00","Akademia Polskiego Filmu: Kierunek – Nowa Huta / Przygoda na Mariensztacie",rp(818,"akademia-polskiego-filmu"),3,"Lecture."),
I("12-15","20:15","Wiklinowy mąż",fi(8015,"wiklinowy-maz",899),4,"2026."),
I("12-16","15:30","Budapeszt 1957",fi(8009,"budapeszt-1957",900),7,"Nemes."),
I("12-16","16:00","Forrest Gump",fi(1916,"forrest-gump",880),1,"1994."),
I("12-16","18:00","Mali detektywi i tajemniczy prezent",fi(7734,"mali-detektywi-i-tajemniczy-prezent",844),1,"Kids."),
I("12-16","19:00","Janusz Zaorski w Iluzjonie: spotkanie + Uciec jak najbliżej",rp(945,"janusz-zaorski-w-iluzjonie-spotkanie-pokaz-filmu"),4,"Director meeting + screening."),
I("12-16","20:00","Wiklinowy mąż",fi(8015,"wiklinowy-maz",901),4,"2026."),
I("12-17","11:00","Fanny i Aleksander (Klub Seniora)",fi(219,"fanny-i-aleksander",819),1,"Senior club."),
I("12-17","16:30","Budapeszt 1957",fi(8009,"budapeszt-1957",902),7,"Nemes."),
I("12-17","17:45","Wiklinowy mąż",fi(8015,"wiklinowy-maz",903),4,"2026."),
I("12-17","19:00","Krugerandy + dyskusja (Tęczowy DKF)",fi(8003,"krugerandy",833),6,"Queer film club; K. Tomasik, D. Oklesiński."),
I("12-17","20:00","Chłopcy z ferajny",fi(8006,"chlopcy-z-ferajny",904),1,"1990."),
I("12-18","17:00","Budapeszt 1957",fi(8009,"budapeszt-1957",905),7,"Nemes."),
I("12-18","18:00","Śmiertelnie proste",fi(5304,"smiertelnie-proste",906),2,"Coens 1984."),
I("12-18","19:30","Drakula",fi(8013,"drakula",917),8,"Radu Jude 2025."),
I("12-18","20:00","Cud w Morgan's Creek + wykład",fi(8004,"cud-w-morgan-s-creek",840),1,"1944."),
I("12-19","11:00","Mali detektywi i tajemniczy prezent",fi(7734,"mali-detektywi-i-tajemniczy-prezent",936),1,"Kids."),
I("12-19","14:00","Wiklinowy mąż",fi(8015,"wiklinowy-maz",907),4,"2026."),
I("12-19","15:00","Egon Schiele. Poza tabu",fi(7948,"egon-schiele-poza-tabu",937),4,"Art documentary."),
I("12-19","16:00","Zobaczysz wszystko",fi(7983,"zobaczysz-wszystko",875),5,"USA 2026."),
I("12-19","17:00","Wielki błękit",fi(2197,"wielki-blekit",944),2,"1988."),
I("12-19","19:30","Drakula",fi(8013,"drakula",908),8,"Radu Jude."),
I("12-19","20:00","Śmiertelnie proste",fi(5304,"smiertelnie-proste",909),2,"1984."),
I("12-20","11:00","Elf. Świąteczne życzenie (dla dzieci)",fi(8011,"elf-swiateczne-zyczenie",938),1,"Kids."),
I("12-20","12:30","Misiowe Poranki: W krainie Dziadka do orzechów",rp(742,"misiowe-poranki-w-krainie-dziadka-do-orzechow-spektakl-marionetkowy-opery-w-kufrze"),1,"Kids marionettes."),
I("12-20","13:00","Wiklinowy mąż",fi(8015,"wiklinowy-maz",910),4,"2026."),
I("12-20","15:00","Orlando",fi(4142,"orlando",939),3,"Sally Potter 1992, 4K."),
I("12-20","16:30","Amadeusz",fi(3818,"amadeusz",943),1,"1984."),
I("12-20","17:00","Śmiertelnie proste",fi(5304,"smiertelnie-proste",911),2,"1984."),
I("12-20","19:00","Drakula",fi(8013,"drakula",918),8,"Radu Jude."),
I("12-20","20:00","Między słowami",fi(7918,"miedzy-slowami",837),2,"2003."),
I("12-21","17:00","Drakula",fi(8013,"drakula",912),8,"Radu Jude."),
I("12-21","17:45","Windą na szafot",fi(2685,"winda-na-szafot",940),2,"1958."),
I("12-21","19:30","Zobaczysz wszystko",fi(7983,"zobaczysz-wszystko",876),5,"2026."),
I("12-21","20:00","Proces",fi(2549,"proces",919),2,"Welles 1962.")]);

D("Kino Muranów","https://kinomuranow.pl/film/",[
["11-30","20:00","Tierra Viva – pokaz przedpremierowy z gośćmi","tierra-viva-pokaz-z-goscmi",7,"Pre-premiere screening with guests."],
["11-30","20:30","Ewa chce spać (Timeless Autumn)","ewa-chce-spac",3,"Polish classic 1957."],
["11-30","20:30","Diabelski pomiot (DKF Najgorsze Filmy Świata)","diabelski-pomiot",5,"So-bad-it's-good film club."],
["11-30","22:15","Climax","climax",5,"Gaspar Noé."],
["11-30","22:30","Crash (Timeless Autumn)","crash",3,"Cronenberg 1996."],
["11-30","18:35","Róża","roza",6,"Sandra Hüller drama."]]);

const KE="https://kinoelektronik.pl/wydarzenie/?id=";
D("Kino Elektronik","",[
["11-30","18:00","Złudzenia z Yakushimy",KE+"167472",5,"Franco-Japanese drama."],
["12-01","20:15","Historie równoległe",KE+"161290",5,"Drama."],
["12-03","20:00","Wartość sentymentalna",KE+"171369",5,"Joachim Trier family drama."],
["12-05","19:45","Wielki Marty",KE+"171373",4,"Drama."],
["12-07","20:00","Pan Nikt kontra Putin",KE+"150011",6.5,"Documentary: teacher films militarised Russian school."],
["12-09","20:00","DRAMA",KE+"152705",4,"Drama."],
["12-11","20:15","Lesbijska Księżniczka z Kosmosu",KE+"171378",7,"Queer animated sci-fi comedy."],
["12-15","18:15","Róża",KE+"171379",6,"Sandra Hüller."],
["12-17","18:30","Sny o słoniach (Werner Herzog)",KE+"158048",6,"Herzog documentary."],
["12-19","20:30","Miłość, śmierć i dojrzewanie w Camp Miasma",KE+"163191",5,"Indie drama."],
["12-21","20:15","Gorzkie święta",KE+"161871",4,"Drama."],
["11-30","20:15","Wiedźmin – 25. rocznica",KE+"171366",2,"2001 film anniversary."]]);

const TS="https://teatrstudio.pl/pl/";
D("Teatr Studio",TS,[
["12-02","19:00","Requiem dla snu (+ premiera płyty, Marcin Masecki na żywo)","teatr/wydarzenia/requiem-dla-snu/",5,"Play; album premiere with Masecki live."],
["12-03","18:00","Requiem dla snu","teatr/wydarzenia/requiem-dla-snu/",3,"Play."],
["12-04","19:00","Requiem dla snu","teatr/wydarzenia/requiem-dla-snu/",3,"Play."],
["12-03","20:30","Tarcze i cienie – otwarcie wystawy","galeria/wystawy/tarcze-i-cienie/",5,"Exhibition opening, free.","free"],
["12-04","12:00","Wyspa Jadłonomia","teatr/wydarzenia/wyspa-jadlonomia/",2,"Play, farewell run."],
["12-06","16:00","Wyspa Jadłonomia","teatr/wydarzenia/wyspa-jadlonomia/",2,"Play (sold out)."],
["12-05","17:30","The Met Live in HD: Samson et Dalila","aktualnosci/the-met-live-in-hd-2026-27-bilety-i-karnety/",5,"Opera cinema broadcast."],
["12-07","19:00","Co się wydarzyło w Madison County","teatr/wydarzenia/co-sie-wydarzylo-w-madison-county/",2,"Guest play."],
["12-08","20:30","Co się wydarzyło w Madison County","teatr/wydarzenia/co-sie-wydarzylo-w-madison-county/",2,"Guest play."],
["12-09","19:00","Co się wydarzyło w Madison County","teatr/wydarzenia/co-sie-wydarzylo-w-madison-county/",2,"Guest play."],
["12-10","19:00","Artifica – B'CAUSE Dance Company","teatr/wydarzenia/artifica/",3,"Dance."],
["12-11","19:00","U mnie wszystko w porządku","teatr/wydarzenia/u-mnie-wszystko-w-porzadku/",2,"Play (sold out)."],
["12-13","19:00","U mnie wszystko w porządku","teatr/wydarzenia/u-mnie-wszystko-w-porzadku/",2,"Play."],
["12-12","19:00","2049: Witaj, Abdo","teatr/wydarzenia/2049_witaj_abdo/",2,"Play."],
["12-13","17:00","2049: Witaj, Abdo","teatr/wydarzenia/2049_witaj_abdo/",2,"Play."],
["12-16","19:00","Scenografia głosów","teatr/wydarzenia/scenografia-glosow/",2,"Play."],
["12-17","19:00","Scenografia głosów","teatr/wydarzenia/scenografia-glosow/",2,"Play."],
["12-18","19:00","Sukcesja","teatr/wydarzenia/sukcesja/",2,"Play."],
["12-19","19:00","Sukcesja","teatr/wydarzenia/sukcesja/",2,"Play."],
["12-20","19:30","Sukcesja","teatr/wydarzenia/sukcesja/",2,"Play."],
["12-19","16:00","Anonimowi performerzy","teatr/wydarzenia/anonimowi-performerzy/",2,"Play."],
["12-20","16:00","Anonimowi performerzy","teatr/wydarzenia/anonimowi-performerzy/",2,"Play."],
["11-30","16:30","Lotna ekipa teatralna","edukacja/lotna-ekipa-teatralna-2/",1,"Amateur theatre group."]]);

const TW="https://teatrwielki.pl/kalendarium/2026-2027/";
const tw=(d,t,slug,title,s,desc)=>[d,t,title,slug+"/termin/2026-"+d+"_"+t.replace(":","-")+"/",s,desc];
D("Teatr Wielki",TW,[
tw("12-06","18:00","coppelia","Coppélia (balet, premiera)",6.5,"Ballet premiere, Delibes / Legris."),
tw("12-09","19:00","coppelia","Coppélia (balet)",6,"Ballet, Delibes."),tw("12-12","19:00","coppelia","Coppélia (balet)",6,"Ballet, Delibes."),
tw("12-15","19:00","coppelia","Coppélia (balet)",6,"Ballet."),tw("12-16","12:00","coppelia","Coppélia (balet)",6,"Ballet."),tw("12-16","19:00","coppelia","Coppélia (balet)",6,"Ballet."),
tw("12-17","19:00","coppelia","Coppélia (balet)",6,"Ballet."),tw("12-19","19:00","coppelia","Coppélia (balet)",6,"Ballet."),
tw("12-08","19:00","salome","Salome (opera, Strauss)",6,"Strauss opera."),tw("12-11","19:00","salome","Salome (opera, Strauss)",6,"Strauss opera."),tw("12-13","18:00","salome","Salome (opera, Strauss)",6,"Strauss opera."),
tw("12-10","19:00","falstaff","Falstaff (opera, Verdi)",6,"Verdi comic opera."),tw("12-18","19:00","falstaff","Falstaff (opera, Verdi)",6,"Verdi."),tw("12-20","18:00","falstaff","Falstaff (opera, Verdi)",6,"Verdi."),
tw("12-02","14:00","chodzenie","Chodzenie (wydarzenie specjalne)",4,"Site-specific participatory walk."),tw("12-03","14:00","chodzenie","Chodzenie (wydarzenie specjalne)",4,"Site-specific walk."),tw("12-04","14:00","chodzenie","Chodzenie (wydarzenie specjalne)",4,"Site-specific walk."),
tw("12-02","18:00","uszyte-na-miare-historii","Uszyte na miarę historii",3,"Monthly meeting on costumes."),
tw("12-05","12:00","swieta-na-opak","Święta na opak (Artos)",1,"Children's Christmas musical."),tw("12-05","14:00","swieta-na-opak","Święta na opak (Artos)",1,"Kids."),tw("12-06","12:00","swieta-na-opak","Święta na opak (Artos)",1,"Kids."),tw("12-12","12:00","swieta-na-opak","Święta na opak (Artos)",1,"Kids."),tw("12-12","14:00","swieta-na-opak","Święta na opak (Artos)",1,"Kids."),tw("12-13","12:00","swieta-na-opak","Święta na opak (Artos)",1,"Kids."),
tw("12-05","12:00","dotknac-teatru","Dotknąć teatru",1,"Talks for visually impaired."),tw("12-12","12:00","mala-akademia-teatru","Mała Akademia Teatru",1,"Kids 9–12."),tw("12-17","11:00","kurtyna-wspomnien","Kurtyna wspomnień",1,"Seniors.")]);

D("Nowa Miodowa","https://nowamiodowa.pl/pl/wydarzenie/",[
["12-06","19:00","Winterreise / Franz Schubert / koncert symfoniczny","winterreise-franz-schubert-koncert-symfoniczny",6,"Schubert, symphonic version (sold out)."],
["12-08","19:00","Koncerty Organowe / Jarosław Tarnawski","koncerty-organowe-jaroslaw-tarnawski",7,"Organ recital."],
["12-11","17:00","Muzyczna Jesień 2026 / Koncert Laureatów Konkursu CEA","muzyczna-jesien-2026-koncert-laureatow-konkursu-cea",6,"Young laureates' classical concert."],
["12-13","19:00","O Di Betlemme / Recital Olgi Pasiecznik","o-di-betlemme-recital-olgi-pasiecznik",6,"Soprano recital (sold out)."]]);

D("Komuna Warszawa","https://komuna.warszawa.pl/wydarzenia/",[
["12-05","19:00","Dziewczyny (pożegnanie z tytułem)","dziewczyny/",3,"Theatre, dir. Gosia Wdowik, farewell run."],
["12-06","19:00","Dziewczyny (pożegnanie z tytułem)","dziewczyny/",3,"Theatre, farewell run."]]);

D("Smolna 38","https://smolna38.org/events/",[
["12-04","22:00","SMOLNA: FUTURE666, ÅMRTÜM","smolna-future666-amrtum",6,"Club night (techno)."],
["12-05","22:00","SMOLNA: RØDHÅD, KWARTZ, ENZO ETCHABERRI","smolna-rodhad-chami",6.5,"Club night, Rødhåd headlining."],
["12-11","22:00","SMOLNA: DUBYSHKIN, RIKHTER","smolna-dubyshkin-rikhter",6,"Club night."],
["12-12","22:00","SMOLNA: TBA","smolna-joyhauser",5,"Club night, line-up TBA."],
["12-18","22:00","SMOLNA: ÜBERKIKZ","smolna-uberkikz",6,"Club night."],
["12-19","22:00","SMOLNA X SCHISSMA: JAAX","smolna-tba",6,"Club night."]]);
D("Jasna 1","https://jasna1.com/event/",[
["12-04","","J1 / Shadows","j1-shadows-3/",5.5,"Club night."],["12-05","","J1 / Solar Flare","j1-solar-flare/",5.5,"Club night."],["12-12","","J1 / WEEEIRDOS x PAXXX","j1-weeeirdos-x-paxxx/",5.5,"Club night."],["12-18","","J1 / Human Dynamics x Switch","j1-human-dynamics-x-switch/",5.5,"Club night."],["12-19","","J1","j1-17/",5,"Club night."]]);
D("Klub Niebo","https://klubniebo.pl/",[
["12-02","19:00","Rosalie.","rosalie/",4,"Concert."],["12-05","23:00","Dj, Play Bad Santa","dj-play-bad-santa/",5,"DJ party."],["12-06","19:00","Echo Rodu","echo-rodu/",4,"Concert."],["12-13","19:00","Frank Leen","frank-leen/",4,"Concert."]]);
D("Hydrozagadka","https://www.klubhydrozagadka.com/events/",[
["12-02","","Sace6","sace6/",3,"Concert."],["12-03","","Master Boot Record, Fulci + Arottenbit","master-boot-record-fulci-arottenbit/",4,"Synth-metal / chiptune."],["12-04","","W.E.N.A. – Monochromy 2 Tour","w-e-n-a-monochromy-2-tour/",3,"Hip-hop."],["12-06","","Saam Sultan – Seraphim","saam-sultan-seraphim/",3,"Concert."],["12-07","","Tonic Walter","tonic-walter/",3,"Concert."],["12-09","","maks.tachasiuk","maks-tachasiuk/",3,"Concert."],["12-10","","27.fuckdemons","27-fuckdemons/",3,"Concert."],["12-11","","Sarius","sarius/",3,"Hip-hop."],["12-13","","Mentor, Miguel & Living Dead, Wolfpack Heading Nowhere","mentor-miguel-living-dead-wolfpack-heading-nowhere/",3,"Punk/metal."],["12-16","","5-lecie Vocalis – Zimowy Koncert","5-lecie-vocalis-laboratorium-glosu-zimowy-koncert-vocalis/",2,"Vocal school concert."],["12-18","","Maustetytöt – European Tour","maustetytot-european-tour/",4,"Finnish pop duo."],["12-19","","Po prostu Kajtek – Ostatni Mohikanin Tour","po-prostu-kajtek-ostatni-mohikanin-tour/",3,"Concert."],["12-20","","Panzerfaust","panzerfaust/",2,"Metal."],
["12-11","23:00","ARK: MYD","https://www.ebilet.pl/muzyka/elektro-techno/myd",5.5,"Electronic club night (via eBilet).","from 95.90 zł"]]);
const ST="https://www.stodola.pl/koncerty/";
D("Stodoła",ST,[
["11-30","","Andrzejki z Andrzejem Poniedzielskim","andrzejki-z-andrzejem-poniedzielskim-137037.html",2,"Cabaret/songs."],["12-03","","Historia kabaretu Stodoła i Eli Jodłowskiej","historia-kabaretu-stodola-i-historia-zycia-eli-jodlowskiej-137183.html",1,"Cabaret history."],["12-04","","Ida The Young (CZ) – Liveurope","ida-the-young-cz-supported-by-liveurope-137139.html",5,"Emerging European act."],["12-04","","Dżem","dzem-137010.html",3,"Blues-rock.","from 170.90 zł"],["12-05","","Dżem","dzem-137011.html",3,"Blues-rock.","from 170.90 zł"],["12-05","","Eiktubaiktu (LT) – Liveurope","eiktubaiktu-lt-supported-by-liveurope-137140.html",5,"Emerging European act."],["12-06","","Marcin Masecki & Boleros","marcin-masecki-boleros-137108.html",7,"Masecki's bolero project."],["12-07","","Kasia Lins – Obywatelka K.L.","kasia-lins-obywatelka-k-l-137057.html",4,"Pop."],["12-08","","Liveurope Night 2026","liveurope-night-2026-137170.html",6,"Showcase of new European acts."],["12-11","","Myslovitz","myslovitz-137008.html",4,"Rock."],["12-12","","JWP 30 bday","jwp-30-bday-137124.html",3,"Hip-hop."],["12-13","","Nosowska – NOSOWSKA.XXX","nosowska-nosowska-xxx-137085.html",5,"Katarzyna Nosowska."],["12-14","","Obywatele Republiki","obywatele-republiki-rogucki-pietrucha-biolik-wiraszko-137114.html",3,"Republika tribute."],["12-15","","Rogucki & Normalni Ludzie – Transmutacje","rogucki-normalni-ludzie-transmutacje-137112.html",4,"Rock."],["12-16","","Małgorzata Ostrowska","malgorzata-ostrowska-136997.html",2,"Rock veteran."],["12-17","","Maryla Rodowicz","maryla-rodowicz-137023.html",1,"Pop veteran."],["12-18","","Maryla Rodowicz","maryla-rodowicz-137024.html",1,"Pop veteran."],["12-19","","Fuck Off Festival","fuck-off-festival-137041.html",4,"Festival."],["12-20","","Giełda płytowa + giełda fotograficzna","gielda-plytowa-gielda-fotograficzna-137220.html",4,"Record & photo fair."],["12-21","","Masz Minutę","masz-minute-137129.html",3,"Concert."]]);
const H=(v,d,t,title,u,s,desc)=>D(v,"",[[d,t,title,u,s,desc]]);
H("Palladium","11-30","19:00","Baby Lasagna","https://palladium.pl/2026/03/baby-lasagna/",3,"Electro-rock.");
H("Klub Proxima","12-02","19:00","Strangelove – The Depeche Mode Experience","https://klubproxima.pl/2026/06/strangelove-the-depeche-mode-experience/",3,"Tribute.");
H("Palladium","12-02","19:30","VERIVERY Europe Tour","https://palladium.pl/2026/08/verivery-europe-tour-2026-give-me-five-keep-that-vibe/",1,"K-pop.");
H("Palladium","12-04","19:00","Dezerter + Jad","https://palladium.pl/2026/03/dezerter-2/",5,"Political punk.");
H("Palladium","12-05","20:00","Pidżama Porno – 39 urodziny","https://palladium.pl/2026/10/pidzama-porno-39-urodziny/",4,"Punk rock.");
H("Hybrydy","12-06","18:00","Alex Henry Foster","https://hybrydy.pl/2026/05/alex-henry-foster/",5,"Post-rock.");
H("Palladium","12-09","19:00","The Ocean","https://palladium.pl/2026/06/the-ocean/",4,"Post-metal.");
H("Palladium","12-11","20:00","Margaret – Tripolar","https://palladium.pl/2026/08/margaret-tripolar-koncert-premierowy/",2,"Pop.");
H("Hybrydy","12-11","21:00","600V w Hybrydach","https://hybrydy.pl/2026/11/600v-w-hybrydach/",3,"Hip-hop/rock.");
H("Klub Proxima","12-11","22:00","ATZ Sound Impreza","https://klubproxima.pl/2026/10/atz-sound-impreza/",4,"DnB/dubstep party.");
H("Klub Proxima","12-12","18:00","Dayseeker","https://klubproxima.pl/2026/03/dayseeker/",3,"Rock.");
H("Palladium","12-12","22:00","Hard Zone","https://palladium.pl/2026/11/hard-zone-22/",3,"Party.");
H("Hybrydy","12-14","19:00","String Connection – tribute to Janusz Skowron","https://hybrydy.pl/2026/11/string-connection-tribute-to-janusz-skowron/",7,"Polish jazz legends' tribute.");
H("Palladium","12-15","20:00","Sławek Uniatowski – Magic Christmas Jazz Night","https://palladium.pl/2026/06/slawek-uniatowski-magic-christmas-jazz-night/",4,"Christmas crooner jazz.");
H("Palladium","12-16","19:00","Marcin Patrzałek","https://palladium.pl/2026/03/marcin-patrzalek/",3,"Guitar virtuoso.");
H("Palladium","12-17","19:00","Marcin Patrzałek – II koncert","https://palladium.pl/2026/04/marcin-patrzalek-ii-koncert/",3,"Guitar virtuoso.");
H("Klub Proxima","12-17","19:00","Týr + Twilight Force","https://klubproxima.pl/2026/06/tyr-twilight-force/",2,"Folk/power metal.");
H("Hybrydy","12-18","19:00","Spirit of Smokie","https://hybrydy.pl/2026/11/spirit-of-smokie/",1,"Tribute.");
H("Klub Proxima","12-19","19:30","NEWBEAT – Break the Sound","https://klubproxima.pl/2026/09/newbeat-break-the-sound/",1,"K-pop.");
[["12-01","12:00","2024/10/opowiesc-wigilijna-7/"],["12-08","12:00","2024/04/wigilijna-opowiesc/"],["12-09","12:00","2024/10/opowiesc-wigilijna-6/"],["12-12","14:00","2024/10/opowiesc-wigilijna-9/"],["12-12","17:00","2024/10/opowiesc-wigilijna-8/"],["12-13","14:00","2024/11/opowiesc-wigilijna-11/"],["12-13","17:00","2024/10/opowiesc-wigilijna-10/"],["12-14","09:00","2024/10/opowiesc-wigilijna-5/"],["12-14","12:00","2024/10/opowiesc-wigilijna-4/"]].forEach(([d,t,u])=>H("Palladium",d,t,"Wigilijna opowieść (musical)","https://palladium.pl/"+u,1,"Family musical."));
[["12-06","12:00","2026/02/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-7/"],["12-06","15:00","2026/02/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-8/"],["12-06","17:30","2026/02/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-9/"],["12-07","10:00","2024/03/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-5/"],["12-07","12:30","2024/11/balet-dziadek-do-orzechow-18/"],["12-20","12:00","2026/02/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-10/"],["12-20","15:00","2026/02/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-11/"],["12-20","17:30","2026/02/balet-dziadek-do-orzechow-familijny-spektakl-baletowy-12/"]].forEach(([d,t,u])=>H("Palladium",d,t,"Dziadek do orzechów (balet familijny)","https://palladium.pl/"+u,1,"Family ballet."));
H("Palladium","12-08","19:00","Klimakterium… i już","https://palladium.pl/2025/04/klimakterium-i-juz-6/",1,"Comedy play.");
H("Palladium","12-09","19:00","Klimakterium 2","https://palladium.pl/2025/04/klimakterium-2-czyli-menopauzy-szal-6/",1,"Comedy play.");
H("Progresja","12-18","20:00","Safri Duo","https://www.ebilet.pl/muzyka/elektro-techno/safri-duo",1,"Skip venue (Progresja).");
H("Progresja","12-18","","Cosmic Gate","https://www.ebilet.pl/muzyka/elektro-techno/cosmic-gate-koncert",1,"Skip venue (Progresja).");
H("Wawer (venue n/a)","12-13","","Adam Makowicz – Wieczór Wigilijny (Wawer Music Festival)","https://www.ebilet.pl/muzyka/jazz-blues/adam-makowicz",5,"Jazz pianist Adam Makowicz.");
H("Warszawa (venue n/a)","12-06","","Jazz Christmas: Myrczek / Schmidt / Gawęda / Wierzbicki / Mądzielewski","https://www.ebilet.pl/muzyka/jazz-blues/christmas-jazz",5.5,"Christmas jazz with Polish jazz names; venue not shown.");

const KW="https://kultura.um.warszawa.pl/-/";
const K=(v,d,t,title,u,s,desc)=>D(v,KW,[[d,t,title,u,s,desc]]);
K("Grand OFF (various venues)","11-30","","Grand OFF – festiwal filmów krótkometrażowych (do 7 Dec)","festiwal-grand-off-2026",6,"20th independent short film festival, to 7 Dec.");
K("Teatr Ateneum","12-01","19:00","Akademia Ateneum: Magdalena Cielecka","akademia-ateneum-magda-cielecka",4,"Talk with actress.");
K("Nowy Teatr","12-01","","PISMO wydaje: Listy z cyfrowego roju – Magdalena Bigaj","nowy-teatr-pismo-bigaj",5,"Book talk on digital hygiene.");
K("Teatr Współczesny","12-02","19:00","Trucizna (premiera)","wspolczesny-trucizna-premiera",2,"Theatre premiere.");
K("Watch Docs (Kino Muranów and others)","12-04","","Watch Docs 2026 – festiwal filmów o prawach człowieka (4–13 Dec)","watch-docs-2026",8.5,"26th human-rights documentary festival, 4–13 Dec.");
K("CSW Zamek Ujazdowski","12-04","19:00","CORA. Maria Głowacka proszona na stanowisko pracy","cora-maria-glowacka-spektakl-dom-sztuki",6.5,"Performance about Cora factory women workers (date per city calendar).");
K("Teatr Dramatyczny","12-04","19:00","Nina. Wieczna królowa (premiera)","dramatyczny_nina-wieczna-krolowa-premiera-w-dramatycznym",3,"Theatre premiere, Julia Holewińska.");
K("Nowy Teatr","12-06","12:00","Wyobraź sobie książkę (dla dzieci)","nowa-ksiazka-dla-dzieci-wyobraz-sobie",1,"Kids book launch.");
K("POLIN","12-07","18:00","Czytelnia POLIN: Adam, syn Ozjasza (Michnik, Kurski)","czytelnia-polin-michnik",5.5,"Adam Michnik book talk.");
K("Prom Kultury Saska Kępa","12-07","19:00","Katarzyna Żak – Osobiście","katarzyna-zak-w-promie-kultury",2,"Singer.");
K("Nowy Teatr","12-07","19:00","Nokturn śródziemnomorski – Marek Zagańczyk","nowa-ksiaka-nokturn",4,"Essay book talk.");
K("Teatr Żydowski","12-11","19:00","Skóra po dziadku (premiera)","skora-po-dziadku-premiera-teatr-zydowski",3,"Theatre premiere.");
K("Teatr Rampa","12-11","19:00","Orgazmy i upiory. Duchowa historia polskiego libido (premiera)","rampa-premiera-orgazmy",3.5,"Theatre premiere.");
K("Komuna Warszawa","12-14","18:00","Taśma (gościnnie) – date unverified","tasma-goscinnie-w-komunie-warszawa",3,"Guest theatre; date 14 or 15 Dec, check link.");
K("Nowy Teatr","12-17","19:00","Wilanów. Galeria smaków – spotkanie autorskie","wilanow-galeria-smakow-spotkanie-autorskie",2,"Book talk.");

const UW="https://www.uw.edu.pl/events/event/";
const U=(d,title,u,s,desc)=>D("Uniwersytet Warszawski",UW,[[d,"",title,u,s,desc]]);
U("12-02","V Kongres Humanities – Society – Identity","v-miedzynarodowy-kongres-humanities-society-identity-uncertainties-and-reinventions/",5,"International humanities congress.");
U("12-02","Pokaz filmu La Gradiva","pokaz-filmu-la-gradiva/",6,"Film screening.");
U("12-02","Otwarte Seminarium Historii XX wieku","on/2026/12/02",3,"Open seminar.");
U("12-01","Seminarium Obserwatorium Astronomicznego","on/2026/12/01",3,"Seminar.");
U("12-08","Seminarium Obserwatorium Astronomicznego","on/2026/12/08",3,"Seminar.");
U("12-15","Seminarium Obserwatorium Astronomicznego","on/2026/12/15",3,"Seminar.");
U("12-03","Seminarium EUROREG","on/2026/12/03",3,"Seminar.");
U("12-10","Seminarium EUROREG","on/2026/12/10",3,"Seminar.");
U("12-03","Otwarte Czwartki","on/2026/12/03",3,"Open Thursdays.");
U("12-07","Prezentacja raportu Być rodzicem na UW","prezentacja-raportu-byc-rodzicem-na-uw/",2,"Report presentation.");
U("12-08","Geograficzne spotkania na Krakowskim","on/2026/12/08",4,"Geography talk.");
U("12-10","Geograficzne spotkania na Krakowskim","on/2026/12/10",4,"Geography talk.");
U("12-10","Seminarium z cyklu Heurystyki","on/2026/12/10",4,"Seminar.");
U("12-16","Otwarcie wystawy: Uniwersytet Warszawski. Pasja, Nauka i Tożsamość","otwarcie-wystawy-stalej-uniwersytet-warszawski-pasja-nauka-i-tozsamosc/",3,"UW museum permanent exhibition opening.");
U("12-17","Zapytaj fizyka","zapytaj-fizyka-30/",4,"Ask a physicist.");

// ---- merge
const ev=j.events;const byUrlDate=new Set(Object.values(ev).map(e=>e.url+"|"+e.date));
const fresh=[];let dup=0;
for(const r of ROWS){const id=slug(r.title)+"|"+r.date+"|"+slug(r.venue);
 if(ev[id]||byUrlDate.has(r.url+"|"+r.date)&&!/on\/2026|spotkajmy-sie|kultura\.um/.test(r.url)){dup++;continue}
 if(fresh.find(f=>f.id===id)){dup++;continue}
 fresh.push({id,...r});}
console.error("rows",ROWS.length,"already known/dup",dup,"new",fresh.length);
// same events already in the ledger under older ids: enrich the old entry instead of adding a duplicate
const ALIAS={
 "watch-docs-2026-festiwal-filmow-o-prawach-czlowieka-4-13-dec|2026-12-04|watch-docs-kino-muranow-and-others":"watch-docs-2026-4-13-xii|2026-12-04|warszawa-various-venues",
 "raphael-roginski-plays-john-coltrane-langston-hughes-guest-natalia-przybysz|2026-12-13|pardon-to-tu":"raphael-roginski-plays-coltrane-langston-hughes-natalia-przybysz|2026-12-13|pardon-to-tu",
 "fire-orchestra-night-1-of-2|2026-12-15|pardon-to-tu":"2-nights-with-the-fire-orchestra|2026-12-15|pardon-to-tu",
 "fire-orchestra-night-2-of-2|2026-12-16|pardon-to-tu":"2-nights-with-the-fire-orchestra|2026-12-16|pardon-to-tu"};
for(let i=fresh.length-1;i>=0;i--){const a=ALIAS[fresh[i].id];if(a&&ev[a]){const f=fresh[i];if(f.time)ev[a].time=f.time;if(!/kultura\.um/.test(f.url))ev[a].url=f.url;ev[a].score=f.score;ev[a].scoredBy="vibes-"+TODAY;ev[a].description=f.description;fresh.splice(i,1);}}
if(process.argv[2]==="write"){
 const rep=new Set(JSON.parse(fs.readFileSync(process.argv[3]||"/dev/null","utf8")||"[]"));
 for(const id of rep)if(ev[id])ev[id].reported=true;
 for(const f of fresh){ev[f.id]={title:f.title,date:f.date,time:f.time,venue:f.venue,url:f.url,price:f.price||undefined,firstSeen:TODAY,reported:rep.has(f.id),score:f.score,scoredBy:"vibes-"+TODAY,description:f.description};}
 j.lastRun=TODAY;
 const cut="2026-11-16";let pr=0;for(const k of Object.keys(ev))if(ev[k].date<cut){delete ev[k];pr++}
 fs.writeFileSync(p,JSON.stringify(j,null,1));console.error("written; pruned",pr,"total",Object.keys(ev).length);
}else if(process.argv[2]==="list-ids"){console.log(JSON.stringify([...fresh.map(f=>f.id),...Object.keys(ev)]))}else{
 fresh.filter(f=>f.score>=6.5).sort((a,b)=>a.date.localeCompare(b.date)||b.score-a.score).forEach(f=>console.log(f.score,f.date,f.time,f.title,"@",f.venue,"::",f.id));
}
