import type { Language } from '../i18n/types';

/**
 * Exact Arabic <-> English mapping for famous footballers, Arab internationals,
 * and every player in PLAYERS_CATALOG and REAL_LINEUPS.
 */
const EXACT_EN_TO_AR: Record<string, string> = {
  // === Algeria ===
  'Riyad Mahrez': 'رياض محرز',
  'Mohamed Amoura': 'محمد أمورة',
  'Mohamed El Amine Amoura': 'محمد أمورة',
  'Mohammed Amoura': 'محمد أمورة',
  'Baghdad Bounedjah': 'بغداد بونجاح',
  'Youcef Belaïli': 'يوسف بلايلي',
  'Youcef Belaili': 'يوسف بلايلي',
  'Amine Gouiri': 'أمين غويري',
  'Houssem Aouar': 'حسام عوار',
  'Ismaël Bennacer': 'إسماعيل بن ناصر',
  'Ismael Bennacer': 'إسماعيل بن ناصر',
  'Ramy Bensebaini': 'رامي بن سبعيني',
  'Rayan Aït-Nouri': 'ريان آيت نوري',
  'Rayan Ait-Nouri': 'ريان آيت نوري',
  'Rayan Ait Nouri': 'ريان آيت نوري',
  'Aïssa Mandi': 'عيسى ماندي',
  'Aissa Mandi': 'عيسى ماندي',
  'Youcef Atal': 'يوسف عطال',
  'Anthony Mandrea': 'أنتوني ماندريا',
  'Alexis Guendouz': 'أليكسيس قندوز',
  'Ramiz Zerrouki': 'رامز زروقي',
  'Hicham Boudaoui': 'هشام بوداوي',
  'Farès Chaïbi': 'فارس شايبي',
  'Fares Chaibi': 'فارس شايبي',
  'Anis Hadj Moussa': 'أنيس حاج موسى',
  'Ibrahim Maza': 'إبراهيم مازة',
  'Mohamed Tougai': 'محمد أمين توغاي',
  'Mohamed Amine Tougai': 'محمد أمين توغاي',
  'Jaouen Hadjam': 'جوان حجام',
  'Ahmed Touba': 'أحمد توبة',
  'Nabil Bentaleb': 'نبيل بن طالب',
  'Sofiane Feghouli': 'سفيان فيغولي',
  'Islam Slimani': 'إسلام سليماني',
  'Saïd Benrahma': 'سعيد بن رحمة',
  'Said Benrahma': 'سعيد بن رحمة',
  'Yacine Brahimi': 'ياسين براهيمي',
  'Yassine Benzia': 'ياسين بن زية',
  'Adem Zorgane': 'آدم زرقان',
  'Himad Abdelli': 'حيماد عبدلي',
  'Monsef Bakrar': 'منصف بقرار',
  'Badredine Bouanani': 'بدر الدين بوعناني',
  'Luca Zidane': 'لوكا زيدان',
  'Oussama Benbot': 'أسامة بن بوط',
  'Raïs M\'Bolhi': 'رايس مبولحي',
  'Rais M\'Bolhi': 'رايس مبولحي',
  'Ayoub Abdellaoui': 'أيوب عبد اللاوي',
  'Réda Halaïmia': 'رضا حلايمية',
  'Ayoub Ghezala': 'أيوب غزالة',
  'Mohamed Benkhemassa': 'محمد بن خماسة',
  'Zinedine Ferhat': 'زين الدين فرحات',
  'Sofiane Bayazid': 'سفيان بايزيد',
  'Gaya Merbah': 'غايا مرباح',
  'Aymen Mahious': 'أيمن محيوص',
  'Mohamed Amine Madani': 'محمد أمين مدني',

  // === Morocco ===
  'Achraf Hakimi': 'أشرف حكيمي',
  'Yassine Bounou': 'ياسين بونو',
  'Bounou': 'ياسين بونو',
  'Bono': 'ياسين بونو',
  'Brahim Díaz': 'إبراهيم دياز',
  'Brahim Diaz': 'إبراهيم دياز',
  'Brahim': 'إبراهيم دياز',
  'Nayef Aguerd': 'نايف أكرد',
  'Chadi Riad': 'شادي رياض',
  'Noussair Mazraoui': 'نصير مزراوي',
  'Sofyan Amrabat': 'سفيان أمرابط',
  'Azzedine Ounahi': 'عز الدين أوناحي',
  'Bilal El Khannouss': 'بلال الخنوس',
  'Abde Ezzalzouli': 'عبدالصمد الزلزولي',
  'Abdessamad Ezzalzouli': 'عبدالصمد الزلزولي',
  'Youssef En-Nesyri': 'يوسف النصيري',
  'Hakim Ziyech': 'حكيم زياش',
  'Soufiane Rahimi': 'سفيان رحيمي',
  'Ismael Saibari': 'إسماعيل صيباري',
  'Eliesse Ben Seghir': 'إلياس بن صغير',
  'Ayoub El Kaabi': 'أيوب الكعبي',
  'Munir Mohamedi': 'منير المحمدي',
  'Munir El Kajoui': 'منير المحمدي',
  'Romain Saïss': 'رومان سايس',
  'Romain Saiss': 'رومان سايس',
  'Selim Amallah': 'سليم أملاح',
  'Amine Adli': 'أمين عدلي',
  'Amine Harit': 'أمين حارث',
  'Ilias Akhomach': 'إلياس أخوماش',
  'Adam Aznou': 'آدم أزنو',
  'Oussama Targhalline': 'أسامة ترغالين',
  'Hamza Igamane': 'حمزة إكمان',
  'Chemsdine Talbi': 'شمس الدين طالبي',
  'Youssef El-Moutie': 'يوسف المطيع',
  'Ayoub El Amloud': 'أيوب العملود',
  'Jamal Harkass': 'جمال حركاس',
  'Badr Benoun': 'بدر بانون',

  // === Egypt ===
  'Mohamed Salah': 'محمد صلاح',
  'Omar Marmoush': 'عمر مرموش',
  'Mohamed El Shenawy': 'محمد الشناوي',
  'Mohamed Elshenawy': 'محمد الشناوي',
  'Mohamed Hany': 'محمد هاني',
  'Mohamed Abdelmonem': 'محمد عبدالمنعم',
  'Rami Rabia': 'رامي ربيعة',
  'Yasser Ibrahim': 'ياسر إبراهيم',
  'Ahmed Fatouh': 'أحمد فتوح',
  'Ahmed Abou El Fotouh': 'أحمد فتوح',
  'Marwan Attia': 'مروان عطية',
  'Emam Ashour': 'إمام عاشور',
  'Ahmed Sayed Zizo': 'أحمد سيد زيزو',
  'Zizo': 'أحمد سيد زيزو',
  'Mostafa Mohamed': 'مصطفى محمد',
  'Trezeguet': 'محمود تريزيجيه',
  'Trézéguet': 'محمود تريزيجيه',
  'Mahmoud Hassan Trezeguet': 'محمود تريزيجيه',
  'Hussein El Shahat': 'حسين الشحات',
  'Wessam Abou Ali': 'وسام أبو علي',
  'Mohamed Elneny': 'محمد النني',
  'Ahmed Hegazi': 'أحمد حجازي',
  'Hamdy Fathy': 'حمدي فتحي',
  'Mohamed Awad': 'محمد عواد',
  'Omar Gaber': 'عمر جابر',
  'Abdallah El Said': 'عبدالله السعيد',
  'Nasser Maher': 'ناصر ماهر',
  'Ibrahim Adel': 'إبراهيم عادل',
  'Mostafa Shobeir': 'مصطفى شوبير',
  'Osama Faisal': 'أسامة فيصل',
  'Mohamed Hamdi': 'محمد حمدي',
  'Ahmed Koka': 'أحمد نبيل كوكا',

  // === Saudi Arabia ===
  'Salem Al-Dawsari': 'سالم الدوسري',
  'Salem Al Dawsari': 'سالم الدوسري',
  'Mohammed Al-Owais': 'محمد العويس',
  'Saud Abdulhamid': 'سعود عبدالحميد',
  'Hassan Tambakti': 'حسان التمبكتي',
  'Ali Lajami': 'علي لاجامي',
  'Ali Al-Bulaihi': 'علي البليهي',
  'Ali Albulayhi': 'علي البليهي',
  'Moteb Al-Harbi': 'متعب الحربي',
  'Abdullah Al-Khaibari': 'عبدالله الخيبري',
  'Mohamed Kanno': 'محمد كنو',
  'Nasser Al-Dawsari': 'ناصر الدوسري',
  'Ayman Yahya': 'أيمن يحيى',
  'Firas Al-Buraikan': 'فراس البريكان',
  'Sultan Al-Ghannam': 'سلطان الغنام',
  'Nawaf Boushal': 'نواف بوشل',
  'Musab Al-Juwayr': 'مصعب الجوير',
  'Marwan Al-Sahafi': 'مروان الصحفي',
  'Saleh Al-Shehri': 'صالح الشهري',
  'Nawaf Al-Aqidi': 'نواف العقيدي',
  'Ahmed Al-Kassar': 'أحمد الكسار',
  'Yasser Al-Shahrani': 'ياسر الشهراني',
  'Abdulelah Al-Malki': 'عبدالإله المالكي',
  'Abdulelah Al-Amri': 'عبدالإله العمري',
  'Faisal Al-Ghamdi': 'فيصل الغامدي',
  'Muhannad Al-Shanqeeti': 'مهند الشنقيطي',
  'Ziyad Al-Johani': 'زياد الجهني',
  'Ali Majrashi': 'علي مجرشي',

  // === Tunisia, Qatar, Iraq, Jordan & Arab stars ===
  'Bechir Ben Said': 'بشير بن سعيد',
  'Yan Valery': 'يان فاليري',
  'Montassar Talbi': 'منتصر الطالبي',
  'Omar Rekik': 'عمر الرقيق',
  'Ali Abdi': 'علي العابدي',
  'Ellyes Skhiri': 'إلياس السخيري',
  'Hannibal Mejbri': 'حنبعل المجبري',
  'Rani Khedira': 'راني خضيرة',
  'Anis Ben Slimane': 'أنيس بن سليمان',
  'Elias Saad': 'إلياس سعد',
  'Yassine Meriah': 'ياسين مرياح',
  'Seifeddine Jaziri': 'سيف الدين الجزيري',
  'Aissa Laidouni': 'عيسى العيدوني',
  'Youssef Msakni': 'يوسف المساكني',
  'Naim Sliti': 'نعيم السليتي',
  'Wahbi Khazri': 'وهبي الخزري',
  'Elias Achouri': 'إلياس العاشوري',
  'Mohamed Ali Ben Romdhane': 'محمد علي بن رمضان',
  'Aymen Dahmen': 'أيمن دحمان',
  'Akram Afif': 'أكرم عفيف',
  'Almoez Ali': 'المعز علي',
  'Meshaal Barsham': 'مشعل برشم',
  'Boualem Khoukhi': 'بوعلام خوخي',
  'Lucas Mendes': 'لوكاس مينديز',
  'Homam Ahmed': 'همام الأمين',
  'Karim Boudiaf': 'كريم بوضياف',
  'Abdulaziz Hatem': 'عبدالعزيز حاتم',
  'Jassem Gaber': 'جاسم جابر',
  'Edmilson Junior': 'إدميلسون جونيور',
  'Pedro Miguel': 'بيدرو ميغيل',
  'Jalal Hassan': 'جلال حسن',
  'Rebin Sulaka': 'ريبين سولاقا',
  'Ali Faez': 'علي فائز',
  'Merchas Doski': 'ميرخاس دوسكي',
  'Amir Al-Ammari': 'أمير العماري',
  'Osama Rashid': 'أسامة رشيد',
  'Ibrahim Bayesh': 'إبراهيم بايش',
  'Ali Jasim': 'علي جاسم',
  'Youssef Amyn': 'يوسف أمين',
  'Aymen Hussein': 'أيمن حسين',
  'Yazeed Abulaila': 'يزيد أبو ليلى',
  'Ihsan Haddad': 'إحسان حداد',
  'Yazan Al-Arab': 'يزن العرب',
  'Abdallah Nasib': 'عبدالله نصيب',
  'Noor Al-Rawabdeh': 'نور الروابدة',
  'Nizar Al-Rashdan': 'نزار الرشدان',
  'Mousa Al-Tamari': 'موسى التعمري',
  'Mousa Tamari': 'موسى التعمري',
  'Ali Olwan': 'علي علوان',
  'Yazan Al-Naimat': 'يزن النعيمات',
  'Omar Khribin': 'عمر خربين',
  'Omar Al Somah': 'عمر السومة',
  'Ali Mabkhout': 'علي مبخوت',
  'Fabio Lima': 'فابيو ليما',
  'Yahya Al-Ghassani': 'يحيى الغساني',
  'Khalid Eisa': 'خالد عيسى',

  // === Real Madrid / Barcelona / La Liga ===
  'Kylian Mbappé': 'كيليان مبابي',
  'Kylian Mbappe': 'كيليان مبابي',
  'Vinícius Júnior': 'فينيسيوس جونيور',
  'Vinicius Junior': 'فينيسيوس جونيور',
  'Vinícius Jr.': 'فينيسيوس جونيور',
  'Vinicius Jr': 'فينيسيوس جونيور',
  'Jude Bellingham': 'جود بيلينغهام',
  'Thibaut Courtois': 'تيبو كورتوا',
  'Federico Valverde': 'فيديريكو فالفيردي',
  'Antonio Rüdiger': 'أنطونيو روديغر',
  'Antonio Rudiger': 'أنطونيو روديغر',
  'Dean Huijsen': 'دين هويسين',
  'Álvaro Carreras': 'ألفارو كاريراس',
  'Alvaro Carreras': 'ألفارو كاريراس',
  'Aurélien Tchouaméni': 'أوريليان تشواميني',
  'Aurelien Tchouameni': 'أوريليان تشواميني',
  'Eduardo Camavinga': 'إدواردو كامافينغا',
  'Arda Güler': 'أردا غولر',
  'Arda Guler': 'أردا غولر',
  'Rodrygo': 'رودريغو',
  'Éder Militão': 'إيدير ميليتاو',
  'Eder Militao': 'إيدير ميليتاو',
  'Dani Carvajal': 'داني كارفاخال',
  'Ferland Mendy': 'فيرلاند ميندي',
  'Endrick': 'إندريك',
  'Trent Alexander-Arnold': 'ترينت ألكسندر أرنولد',
  'Lamine Yamal': 'لامين يامال',
  'Raphinha': 'رافينيا',
  'Pedri': 'بيدري',
  'Robert Lewandowski': 'روبرت ليفاندوفسكي',
  'Joan García': 'خوان غارسيا',
  'Joan Garcia': 'خوان غارسيا',
  'Jules Koundé': 'جول كوندي',
  'Jules Kounde': 'جول كوندي',
  'Eric García': 'إريك غارسيا',
  'Eric Garcia': 'إريك غارسيا',
  'Pau Cubarsí': 'باو كوبارسي',
  'Pau Cubarsi': 'باو كوبارسي',
  'Alejandro Balde': 'أليخاندرو بالدي',
  'Dani Olmo': 'داني أولمو',
  'Fermín López': 'فيرمين لوبيز',
  'Fermin Lopez': 'فيرمين لوبيز',
  'Gavi': 'غافي',
  'Frenkie de Jong': 'فرينكي دي يونغ',
  'Ronald Araújo': 'رونالد أراوخو',
  'Ronald Araujo': 'رونالد أراوخو',
  'Ferran Torres': 'فيران توريس',
  'Marc-André ter Stegen': 'مارك أندريه تير شتيغن',
  'Marc-Andre ter Stegen': 'مارك أندريه تير شتيغن',
  'Iñigo Martínez': 'إينيغو مارتينيز',
  'Inigo Martinez': 'إينيغو مارتينيز',
  'Jan Oblak': 'يان أوبلاك',
  'Marcos Llorente': 'ماركوس يورينتي',
  'José María Giménez': 'خوسيه خيمينيز',
  'Jose Gimenez': 'خوسيه خيمينيز',
  'Clément Lenglet': 'كليمنت لينغليه',
  'Clement Lenglet': 'كليمنت لينغليه',
  'Javi Galán': 'خافي غالان',
  'Koke': 'كوكي',
  'Pablo Barrios': 'بابلو باريوس',
  'Conor Gallagher': 'كونور غالاغر',
  'Giuliano Simeone': 'جوليانو سيميوني',
  'Julián Álvarez': 'خوليان ألفاريز',
  'Julian Alvarez': 'خوليان ألفاريز',
  'Alexander Sørloth': 'ألكسندر سورلوث',
  'Alexander Sorloth': 'ألكسندر سورلوث',
  'Antoine Griezmann': 'أنطوان غريزمان',
  'Rodrigo De Paul': 'رودريغو دي بول',
  'Nico Williams': 'نيكو ويليامز',
  'Álex Baena': 'أليكس باينا',
  'Alex Baena': 'أليكس باينا',
  'Mikel Oyarzabal': 'ميكيل أويارزابال',
  'Takefusa Kubo': 'تاكيفوسا كوبو',
  'Unai Simón': 'أوناي سيمون',
  'Unai Simon': 'أوناي سيمون',
  'Álex Remiro': 'أليكس ريميرو',
  'Luka Sučić': 'لوكا سوتشيتش',
  'Brais Méndez': 'برايس مينديز',
  'Isco': 'إيسكو',
  'Antony': 'أنتوني',
  'Loïc Badé': 'لويك بادي',
  'Dodi Lukebakio': 'دودي لوكيباكيو',
  'Ruben Vargas': 'روبن فارغاس',
  'Isaac Romero': 'إسحاق روميرو',
  'Nemanja Gudelj': 'نيمانيا غوديلي',

  // === Premier League / England ===
  'Erling Haaland': 'إيرلينغ هالاند',
  'Bukayo Saka': 'بوكايو ساكا',
  'Alisson': 'أليسون بيكر',
  'Alisson Becker': 'أليسون بيكر',
  'Jeremie Frimpong': 'جيريمي فريمبونغ',
  'Ibrahima Konaté': 'إبراهيما كوناتي',
  'Ibrahima Konate': 'إبراهيما كوناتي',
  'Virgil van Dijk': 'فيرجيل فان دايك',
  'Milos Kerkez': 'ميلوش كيركيز',
  'Ryan Gravenberch': 'رايان غرافينبيرخ',
  'Alexis Mac Allister': 'أليكسيس ماك أليستر',
  'Dominik Szoboszlai': 'دومينيك سوبوسلاي',
  'Florian Wirtz': 'فلوريان فيرتز',
  'Alexander Isak': 'ألكسندر إيزاك',
  'Luis Díaz': 'لويس دياز',
  'Luis Diaz': 'لويس دياز',
  'Cody Gakpo': 'كودي غاكبو',
  'Darwin Núñez': 'داروين نونيز',
  'Darwin Nunez': 'داروين نونيز',
  'Diogo Jota': 'ديوغو جوتا',
  'Curtis Jones': 'كورتيس جونز',
  'Gianluigi Donnarumma': 'جانلويجي دوناروما',
  'Abdukodir Khusanov': 'عبدالقادر خوسانوف',
  'Rúben Dias': 'روبن دياز',
  'Ruben Dias': 'روبن دياز',
  'Marc Guéhi': 'مارك غيهي',
  'Marc Guehi': 'مارك غيهي',
  'Joško Gvardiol': 'يوشكو غفارديول',
  'Josko Gvardiol': 'يوشكو غفارديول',
  'Rodri': 'رودري',
  'Bernardo Silva': 'برناردو سيلفا',
  'Phil Foden': 'فيل فودين',
  'Rayan Cherki': 'ريان شرقي',
  'Jérémy Doku': 'جيريمي دوكو',
  'Jeremy Doku': 'جيريمي دوكو',
  'Kevin De Bruyne': 'كيفن دي بروين',
  'Savinho': 'سافينيو',
  'Ederson': 'إيدرسون',
  'David Raya': 'دافيد رايا',
  'Ben White': 'بن وايت',
  'William Saliba': 'ويليام ساليبا',
  'Gabriel Magalhães': 'غابرييل ماغالهايس',
  'Gabriel Magalhaes': 'غابرييل ماغالهايس',
  'Riccardo Calafiori': 'ريكاردو كالافيوري',
  'Declan Rice': 'ديكلان رايس',
  'Martín Zubimendi': 'مارتن زوبيميندي',
  'Martin Zubimendi': 'مارتن زوبيميندي',
  'Martin Ødegaard': 'مارتن أوديغارد',
  'Martin Odegaard': 'مارتن أوديغارد',
  'Gabriel Martinelli': 'غابرييل مارتينيلي',
  'Kai Havertz': 'كاي هافيرتز',
  'Jurriën Timber': 'جورين تيمبر',
  'Jurrien Timber': 'جورين تيمبر',
  'Cole Palmer': 'كول بالمر',
  'Enzo Fernández': 'إنزو فيرنانديز',
  'Enzo Fernandez': 'إنزو فيرنانديز',
  'Moisés Caicedo': 'مويسيس كايسيدو',
  'Nicolas Jackson': 'نيكولاس جاكسون',
  'Pedro Neto': 'بيدرو نيتو',
  'Reece James': 'ريس جيمس',
  'Bruno Fernandes': 'برونو فيرنانديز',
  'Marcus Rashford': 'ماركوس راشفورد',
  'Alejandro Garnacho': 'أليخاندرو غارناتشو',
  'Casemiro': 'كاسيميرو',
  'Lisandro Martínez': 'ليساندرو مارتينيز',
  'Lisandro Martinez': 'ليساندرو مارتينيز',
  'Diogo Dalot': 'ديوغو دالوت',
  'Son Heung-min': 'سون هيونغ مين',
  'James Maddison': 'جيمس ماديسون',
  'Cristian Romero': 'كريستيان روميرو',
  'Bruno Guimarães': 'برونو غيماريش',
  'Bruno Guimaraes': 'برونو غيماريش',
  'Anthony Gordon': 'أنتوني غوردون',
  'Sandro Tonali': 'ساندرو تونالي',
  'Ollie Watkins': 'أولي واتكينز',
  'Morgan Rogers': 'مورغان روجرز',
  'Emiliano Martínez': 'إيميليانو مارتينيز',
  'Emiliano Martinez': 'إيميليانو مارتينيز',
  'Jordan Pickford': 'جوردان بيكفورد',
  'James Trafford': 'جيمس ترافورد',
  'Ezri Konsa': 'إزري كونسا',
  'Jarell Quansah': 'جاريل كوانساه',
  'Lewis Hall': 'لويس هول',
  'Elliot Anderson': 'إليوت أندرسون',
  'John Stones': 'جون ستونز',
  'Kyle Walker': 'كايل ووكر',
  'Jack Grealish': 'جاك غريليش',
  'Jarrod Bowen': 'جارود بوين',
  'Kaoru Mitoma': 'كاورو ميتوما',
  'Antoine Semenyo': 'أنطوان سيمينيو',
  'Bryan Mbeumo': 'بريان مبيومو',
  'Yoane Wissa': 'يوان ويسا',
  'Dominic Solanke': 'دومينيك سولانكي',
  'Eberechi Eze': 'إيبيريتشي إيزي',
  'Marc Cucurella': 'مارك كوكوريلا',
  'Noni Madueke': 'نوني مادويكي',
  'Romeo Lavia': 'روميو لافيا',
  'Mateo Kovačić': 'ماتيو كوفاسيتش',
  'Mateo Kovacic': 'ماتيو كوفاسيتش',

  // === Serie A / Bundesliga / Ligue 1 ===
  'Lautaro Martínez': 'لاوتارو مارتينيز',
  'Lautaro Martinez': 'لاوتارو مارتينيز',
  'Marcus Thuram': 'ماركوس تورام',
  'Nicolò Barella': 'نيكولو باريلا',
  'Nicolo Barella': 'نيكولو باريلا',
  'Hakan Çalhanoğlu': 'هاكان تشالهان أوغلو',
  'Hakan Calhanoglu': 'هاكان تشالهان أوغلو',
  'Alessandro Bastoni': 'أليساندرو باستوني',
  'Federico Dimarco': 'فيديريكو ديماركو',
  'Denzel Dumfries': 'دينزل دومفريس',
  'Benjamin Pavard': 'بنجامين بافارد',
  'Manuel Akanji': 'مانويل أكانجي',
  'Henrikh Mkhitaryan': 'هنريخ مخيتاريان',
  'Yann Sommer': 'يان سومر',
  'Josep Martínez': 'جوسيب مارتينيز',
  'Mike Maignan': 'مايك ماينان',
  'Rafael Leão': 'رافائيل لياو',
  'Rafael Leao': 'رافائيل لياو',
  'Christian Pulisic': 'كريستيان بوليسيتش',
  'Theo Hernández': 'ثيو هيرنانديز',
  'Theo Hernandez': 'ثيو هيرنانديز',
  'Luka Modrić': 'لوكا مودريتش',
  'Luka Modric': 'لوكا مودريتش',
  'Youssouf Fofana': 'يوسف فوفانا',
  'Yunus Musah': 'يونس موسى',
  'Santiago Giménez': 'سانتياغو خيمينيز',
  'Matteo Gabbia': 'ماتيو غابيا',
  'Strahinja Pavlović': 'ستراهينيا بافلوفيتش',
  'Tijjani Reijnders': 'تيجاني رايندرز',
  'Kenan Yıldız': 'كينان يلدز',
  'Kenan Yildiz': 'كينان يلدز',
  'Francisco Conceição': 'فرانسيسكو كونسيساو',
  'Teun Koopmeiners': 'تيون كوبمينرز',
  'Khéphren Thuram': 'خيفرين تورام',
  'Manuel Locatelli': 'مانويل لوكاتيلي',
  'Randal Kolo Muani': 'راندال كولو مواني',
  'Bremer': 'بريمر',
  'Michele Di Gregorio': 'ميكيلي دي غريغوريو',
  'Pierre Kalulu': 'بيير كالولو',
  'Federico Gatti': 'فيديريكو غاتي',
  'Andrea Cambiaso': 'أندريا كامبياسو',
  'Dusan Vlahovic': 'دوشان فلاهوفيتش',
  'Dušan Vlahović': 'دوشان فلاهوفيتش',
  'Paulo Dybala': 'باولو ديبالا',
  'Romelu Lukaku': 'روميلو لوكاكو',
  'Khvicha Kvaratskhelia': 'خفيتشا كفاراتسخيليا',
  'Ousmane Dembélé': 'عثمان ديمبيلي',
  'Ousmane Dembele': 'عثمان ديمبيلي',
  'Vitinha': 'فيتينيا',
  'João Neves': 'جواو نيفيز',
  'Joao Neves': 'جواو نيفيز',
  'Nuno Mendes': 'نونو مينديز',
  'Marquinhos': 'ماركينيوس',
  'Willian Pacho': 'ويليان باتشو',
  'Warren Zaïre-Emery': 'وارن زائير إيمري',
  'Bradley Barcola': 'برادلي باركولا',
  'Gonçalo Ramos': 'غونسالو راموس',
  'Goncalo Ramos': 'غونسالو راموس',
  'Matvey Safonov': 'ماتفي سافونوف',
  'Désiré Doué': 'ديزيري دوي',
  'Fabián Ruiz': 'فابيان رويز',
  'Fabian Ruiz': 'فابيان رويز',
  'Harry Kane': 'هاري كين',
  'Jamal Musiala': 'جمال موسيالا',
  'Joshua Kimmich': 'جوشوا كيميش',
  'Manuel Neuer': 'مانويل نوير',
  'Michael Olise': 'مايكل أوليسيه',
  'Alphonso Davies': 'ألفونسو ديفيز',
  'Dayot Upamecano': 'دايوت أوباميكانو',
  'Jonathan Tah': 'جوناثان تاه',
  'Leon Goretzka': 'ليون غوريتسكا',
  'Josip Stanišić': 'يوسيب ستانيشيتش',
  'Josip Stanisic': 'يوسيب ستانيشيتش',
  'Leroy Sané': 'ليروي ساني',
  'Serge Gnabry': 'سيرج غنابري',
  'Kingsley Coman': 'كينغسلي كومان',
  'Kim Min-jae': 'كيم مين جاي',
  'Nico Schlotterbeck': 'نيكو شلوتربيك',
  'Aleksandar Pavlović': 'ألكسندر بافلوفيتش',
  'Serhou Guirassy': 'سيرهو غيراسي',
  'Gregor Kobel': 'غريغور كوبيل',
  'Granit Xhaka': 'غرانيت تشاكا',
  'Victor Boniface': 'فيكتور بونيفاس',
  'Jeremie Boga': 'جيريمي بوغا',

  // === Icons / SPL / Global Stars ===
  'Cristiano Ronaldo': 'كريستيانو رونالدو',
  'Lionel Messi': 'ليونيل ميسي',
  'Neymar': 'نيمار',
  'Neymar Jr.': 'نيمار',
  'Karim Benzema': 'كريم بنزيما',
  'Sadio Mané': 'ساديو ماني',
  'Sadio Mane': 'ساديو ماني',
  'N\'Golo Kanté': 'نغولو كانتي',
  'N\'Golo Kante': 'نغولو كانتي',
  'Fabinho': 'فابينيو',
  'Moussa Diaby': 'موسى ديابي',
  'Steven Bergwijn': 'ستيفن بيرغوين',
  'Predrag Rajković': 'بريدراغ رايكوفيتش',
  'Danilo Pereira': 'دانيلو بيريرا',
  'Mario Mitaj': 'ماريو ميتاي',
  'João Cancelo': 'جواو كانسيلو',
  'Joao Cancelo': 'جواو كانسيلو',
  'Kalidou Koulibaly': 'خاليدو كوليبالي',
  'Renan Lodi': 'رينان لودي',
  'Rúben Neves': 'روبن نيفيز',
  'Ruben Neves': 'روبن نيفيز',
  'Sergej Milinković-Savić': 'سيرغي ميلينكوفيتش سافيتش',
  'Malcom': 'مالكوم',
  'Marcos Leonardo': 'ماركوس ليوناردو',
  'Aleksandar Mitrović': 'ألكسندر ميتروفيتش',
  'Aleksandar Mitrovic': 'ألكسندر ميتروفيتش',
  'Bento': 'بينتو',
  'Mohamed Simakan': 'محمد سيماكان',
  'Marcelo Brozović': 'مارسيلو بروزوفيتش',
  'Marcelo Brozovic': 'مارسيلو بروزوفيتش',
  'João Félix': 'جواو فيليكس',
  'Joao Felix': 'جواو فيليكس',
  'Ângelo Gabriel': 'أنجيلو غابرييل',
  'Édouard Mendy': 'إدوارد ميندي',
  'Edouard Mendy': 'إدوارد ميندي',
  'Merih Demiral': 'ميريح ديميرال',
  'Roger Ibañez': 'روجيه إيبانيز',
  'Roger Ibanez': 'روجيه إيبانيز',
  'Franck Kessié': 'فرانك كيسيه',
  'Franck Kessie': 'فرانك كيسيه',
  'Gabri Veiga': 'غابري فيغا',
  'Galeno': 'غالينو',
  'Ivan Toney': 'إيفان توني',
  'Roberto Firmino': 'روبرتو فيرمينو',
  'Diogo Costa': 'ديوغو كوستا',
  'António Silva': 'أنطونيو سيلفا',
  'Renato Veiga': 'ريناتو فيغا',
  'Francisco Trincão': 'فرانسيسكو ترينكاو',
  'Aymeric Laporte': 'إيميريك لابورت',
  'Pedro Porro': 'بيدرو بورو',
  'Nicolás Tagliafico': 'نيكولاس تاغليافيكو',
  'Gonzalo Montiel': 'غونزالو مونتييل',
  'Nico González': 'نيكو غونزاليس',
  'Lucas Paquetá': 'لوكاس باكيتا',
  'Douglas Santos': 'دوغلاس سانتوس',
  'Igor Thiago': 'إيغور تياغو',
  'Adrien Rabiot': 'أدريان رابيو',
  'Ivan Perišić': 'إيفان بيريسيتش',
  'Ivan Perisic': 'إيفان بيريسيتش',
  'Dominik Livaković': 'دومينيك ليفاكوفيتش',
  'Youri Tielemans': 'يوري تيليمانس',
  'Timothy Castagne': 'تيموثي كاستاني',
  'Charles De Ketelaere': 'شارل دي كيتلاري',
  'Maxim De Cuyper': 'ماكسيم دي كويبر',
  'Bart Verbruggen': 'بارت فيربروغن',
  'Micky van de Ven': 'ميكي فان دي فين',
  'Joey Veerman': 'جوي فيرمان',
  'Quinten Timber': 'كوينتن تيمبر',
  'Donyell Malen': 'دونيل مالين',
  'Ørjan Nyland': 'أوريان نيلاند',
  'Julian Ryerson': 'جوليان رايرسون',
  'Kristoffer Ajer': 'كريستوفر آيير',
  'Sander Berge': 'ساندر بيرج',
  'Antonio Nusa': 'أنطونيو نوسا',
  'Idrissa Gueye': 'إدريسا غي',
  'Pape Gueye': 'باب غي',
  'Lamine Camara': 'لامين كامارا',
  'Iliman Ndiaye': 'إيليمان نداي',
  'Moussa Niakhaté': 'موسى نياخاتي',
  'Yahia Fofana': 'يحيى فوفانا',
  'Seko Fofana': 'سيكو فوفانا',
  'Wilfried Singo': 'ويلفريد سينغو',
  'Ghislain Konan': 'غيسلان كونان',
  'Nicolas Pépé': 'نيكولاس بيبي',
  'Victor Osimhen': 'فيكتور أوسيمين',
  'Ademola Lookman': 'أديمولا لوكمان',
  'Alex Iwobi': 'أليكس إيووبي',
  'Wilfred Ndidi': 'ويلفريد نديدي',
  'Samuel Chukwueze': 'صامويل تشوكويزي',
  'Andre Onana': 'أندريه أونانا',
  'André Onana': 'أندريه أونانا',
  'Carlos Baleba': 'كارلوس باليبا',
  'Mohammed Kudus': 'محمد قدوس',
  'Thomas Partey': 'توماس بارتي',
  'Jordan Ayew': 'جوردان أيو',
  'Kamaldeen Sulemana': 'كمال الدين سوليمانا',
  'Zion Suzuki': 'زيون سوزوكي',
  'Ritsu Doan': 'ريتسو دوان',
  'Daichi Kamada': 'دايتشي كامادا',
  'Keito Nakamura': 'كيتو ناكامورا',
  'Daizen Maeda': 'دايزن مايدا',
  'Ayase Ueda': 'أياسي أويدا',
  'Hiroki Ito': 'هيروكي إيتو',
  'Lee Kang-in': 'لي كانغ إن',
  'Hwang Hee-chan': 'هوانغ هي تشان',
  'James Rodríguez': 'خاميس رودريغيز',
  'James Rodriguez': 'خاميس رودريغيز',
  'Luis Suárez': 'لويس سواريز',
  'Luis Suarez': 'لويس سواريز',
  'Davinson Sánchez': 'دافينسون سانشيز',
  'Jefferson Lerma': 'جيفرسون ليرما',
  'Jhon Arias': 'جون أرياس',
  'Manuel Ugarte': 'مانويل أوغارتي',
  'Rodrigo Bentancur': 'رودريغو بينتانكور',
  'Mathías Olivera': 'ماتياس أوليفيرا',
  'Matías Viña': 'ماتياس فينيا',
  'Fernando Muslera': 'فيرناندو موسليرا',
  'Guillermo Varela': 'غييرمو فاريلا',
  'Camilo Vargas': 'كاميلو فارغاس',
  'Johan Mojica': 'يوهان موخيكا',
  'Denis Zakaria': 'دينيس زكريا',
  'Nico Elvedi': 'نيكو إلفيدي',
  'Ricardo Rodríguez': 'ريكاردو رودريغيز',
  'Remo Freuler': 'ريمو فرويلر',
  'Breel Embolo': 'بريل إيمبولو',
  'Dan Ndoye': 'دان ندوي',
  'Christian Eriksen': 'كريستيان إريكسن',
  'Rasmus Højlund': 'راسموس هويلوند',
  'Kasper Schmeichel': 'كاسبر شمايكل',
  'Andreas Christensen': 'أندرياس كريستنسن',
  'Mikkel Damsgaard': 'ميكيل دامسغارد',
  'Pierre-Emile Højbjerg': 'بيير إيميل هويبيرغ',
  'Viktor Gyökeres': 'فيكتور غيوكيريس',
  'Dejan Kulusevski': 'ديجان كولوسيفسكي',
  'Emil Forsberg': 'إيميل فورسبيرغ',
  'Alphonso Davies ': 'ألفونسو ديفيز',
  'Jonathan David': 'جوناثان ديفيد',
  'Weston McKennie': 'ويستون ماكيني',
  'Giovanni Reyna': 'جيوفاني رينا',
  'Tyler Adams': 'تايلر آدامز',
  'Matt Turner': 'مات تيرنر',
  'Tim Weah': 'تيموثي وياه',
  'Guillermo Ochoa': 'غييرمو أوتشوا',
  'Edson Álvarez': 'إدسون ألفاريز',
  'Raúl Jiménez': 'راؤول خيمينيز',
  'Hirving Lozano': 'هيرفينغ لوزانو',
  'Piotr Zieliński': 'بيوتر زيلينسكي',
  'Wojciech Szczęsny': 'فويتشيك تشيزني',
  'Nicola Zalewski': 'نيكولا زاليفسكي',
  'Mykhailo Mudryk': 'ميخايلو مودريك',
  'Artem Dovbyk': 'أرتيم دوفبيك',
  'Oleksandr Zinchenko': 'أولكسندر زينتشنكو',
  'Andriy Lunin': 'أندري لونين',
  'Scott McTominay': 'سكوت ماكتوميناي',
  'Andy Robertson': 'أندي روبرتسون',
  'John McGinn': 'جون ماكغين',
  'Gareth Bale': 'غاريث بيل',
  'Aaron Ramsey': 'آرون رامسي',
  'Brennan Johnson': 'برينان جونسون',
  'Sardar Azmoun': 'سردار أزمون',
  'Mehdi Taremi': 'مهدي طارمي',
  'Alireza Jahanbakhsh': 'علي رضا جهانبخش',
  'Mathew Ryan': 'ماثيو رايان',
  'Harry Souttar': 'هاري سوتار',
  'Jackson Irvine': 'جاكسون إيرفين',
  'Kerem Aktürkoğlu': 'كريم أكتورك أوغلو',
  'Orkun Kökçü': 'أوركون كوكتشو',
  'Ferdi Kadıoğlu': 'فيردي كادي أوغلو',
  'Barış Alper Yılmaz': 'باريش ألبير يلماز',
};

/**
 * Common individual first/last names (lowercased) for accurate Arabic
 * rendering of thousands of live squad players across all 211 FIFA nations.
 */
const TOKEN_EN_TO_AR: Record<string, string> = {
  // Arabic & North African / Middle Eastern names
  mohamed: 'محمد', mohammed: 'محمد', muhammad: 'محمد', mohamad: 'محمد', mehmet: 'محمد',
  ahmed: 'أحمد', ahmad: 'أحمد', ahmet: 'أحمد',
  youssef: 'يوسف', youcef: 'يوسف', yusef: 'يوسف', yusuf: 'يوسف', josef: 'يوسف',
  ibrahim: 'إبراهيم', ibrahem: 'إبراهيم', ebrahim: 'إبراهيم', ibrahima: 'إبراهيما',
  karim: 'كريم', kareem: 'كريم',
  omar: 'عمر', umar: 'عمر',
  ali: 'علي',
  hassan: 'حسن', hasan: 'حسن',
  hussein: 'حسين', hussain: 'حسين', husein: 'حسين',
  khalid: 'خالد', khaled: 'خالد',
  tariq: 'طارق', tarek: 'طارق', tarik: 'طارق',
  amine: 'أمين', amin: 'أمين', amyn: 'أمين',
  ayoub: 'أيوب', ayoube: 'أيوب',
  aymen: 'أيمن', ayman: 'أيمن',
  sofiane: 'سفيان', soufiane: 'سفيان', sofyan: 'سفيان',
  mehdi: 'مهدي', mahdi: 'مهدي',
  walid: 'وليد', waleed: 'وليد',
  hamza: 'حمزة',
  ismael: 'إسماعيل', ismail: 'إسماعيل', ismaïl: 'إسماعيل',
  said: 'سعيد', saeed: 'سعيد', saïd: 'سعيد',
  sami: 'سامي', samy: 'سامي',
  nabil: 'نبيل',
  mourad: 'مراد', murad: 'مراد',
  rami: 'رامي', ramy: 'رامي',
  salim: 'سالم', salem: 'سالم',
  ziad: 'زياد', ziyad: 'زياد',
  badr: 'بدر', badredine: 'بدر الدين',
  firas: 'فراس',
  bilal: 'بلال', belal: 'بلال',
  houssem: 'حسام', hossam: 'حسام',
  anis: 'أنيس',
  elias: 'إلياس', ilyas: 'إلياس', ilias: 'إلياس', ellyes: 'إلياس',
  adam: 'آدم', adem: 'آدم',
  yassine: 'ياسين', yacine: 'ياسين', yasin: 'ياسين',
  ryan: 'ريان', rayan: 'ريان',
  nassim: 'نسيم',
  nasser: 'ناصر', naser: 'ناصر',
  mansour: 'منصور',
  faisal: 'فيصل', faycal: 'فيصل',
  fahad: 'فهد', fahd: 'فهد',
  saad: 'سعد',
  saud: 'سعود',
  turki: 'تركي',
  majed: 'ماجد', majid: 'ماجد',
  adel: 'عادل',
  jamal: 'جمال', gamal: 'جمال',
  kamal: 'كمال',
  taha: 'طه',
  yahia: 'يحيى', yahya: 'يحيى',
  zakaria: 'زكريا', zakariya: 'زكريا',
  oussama: 'أسامة', osama: 'أسامة',
  rachid: 'رشيد', rashid: 'رشيد',
  hakim: 'حكيم',
  hicham: 'هشام', hisham: 'هشام',
  farid: 'فريد',
  fouad: 'فؤاد', fuad: 'فؤاد',
  imad: 'عماد', emad: 'عماد',
  mustapha: 'مصطفى', mostafa: 'مصطفى', mustafa: 'مصطفى',
  moustapha: 'مصطفى',
  ridha: 'رضا', reda: 'رضا', reza: 'رضا',
  samir: 'سمير',
  tamer: 'تامر',
  yasser: 'ياسر', yaser: 'ياسر',
  zaid: 'زيد', zayd: 'زيد',
  abdullah: 'عبدالله', abdallah: 'عبدالله', abdellah: 'عبدالله',
  abdelrahman: 'عبدالرحمن', abdulrahman: 'عبدالرحمن',
  abdelaziz: 'عبدالعزيز', abdulaziz: 'عبدالعزيز',
  abdelkader: 'عبدالقادر', abdulkader: 'عبدالقادر',
  abdelkarim: 'عبدالكريم',
  abdelhamid: 'عبدالحميد', abdulhamid: 'عبدالحميد',
  abdelilah: 'عبدالإله', abdulelah: 'عبدالإله',
  abdelmalek: 'عبدالملك', abdulmalek: 'عبدالملك',
  abdelmonem: 'عبدالمنعم',
  abdelrazak: 'عبدالرزاق',
  abdelmajid: 'عبدالمجيد',
  abdel: 'عبد', abdul: 'عبد',
  ben: 'بن',
  al: 'ال', el: 'ال',
  abu: 'أبو', abou: 'أبو',
  ibn: 'ابن',
  mahmoud: 'محمود', mahmud: 'محمود',
  marwan: 'مروان', marouane: 'مروان',
  nawaf: 'نواف',
  sultan: 'سلطان',
  khalifa: 'خليفة',
  rashad: 'رشاد',
  ramadan: 'رمضان',
  taher: 'طاهر',
  farouk: 'فاروق',
  ashraf: 'أشرف', achraf: 'أشرف',
  akram: 'أكرم',
  alaa: 'علاء',
  amjad: 'أمجد',
  anwar: 'أنور',
  aziz: 'عزيز',
  bashar: 'بشار',
  bassem: 'باسم',
  dany: 'داني',
  emran: 'عمران', imran: 'عمران',
  fadl: 'فضل',
  ghassan: 'غسان',
  habib: 'حبيب',
  hadi: 'هادي',
  haitham: 'هيثم',
  harith: 'حارث',
  haytham: 'هيثم',
  hazem: 'حازم',
  hilal: 'هلال',
  issam: 'عصام', esam: 'عصام',
  jaber: 'جابر',
  jassim: 'جاسم', jassem: 'جاسم',
  jawad: 'جواد',
  kamel: 'كامل',
  kassim: 'قاسم', qasim: 'قاسم',
  latif: 'لطيف',
  lotfi: 'لطفي',
  mounir: 'منير', munir: 'منير',
  mourid: 'مريد',
  nadir: 'نذير', nadhir: 'نذير',
  naim: 'نعيم',
  nizar: 'نزار',
  noor: 'نور', nour: 'نور',
  rabie: 'ربيع',
  radwan: 'رضوان', redouane: 'رضوان',
  raed: 'رائد',
  rafik: 'رفيق',
  riyad: 'رياض', riadh: 'رياض',
  saif: 'سيف', seif: 'سيف',
  salah: 'صلاح',
  saleh: 'صالح', salih: 'صالح',
  sarkis: 'سركيس',
  sayed: 'سيد',
  sherif: 'شريف', sharif: 'شريف',
  shukri: 'شكري',
  slim: 'سليم',
  souheil: 'سهيل', suhail: 'سهيل',
  talal: 'طلال',
  tawfik: 'توفيق', toufik: 'توفيق',
  wahid: 'وحيد',
  wassim: 'وسيم',
  yazan: 'يزن',
  younis: 'يونس', younes: 'يونس', yunus: 'يونس',
  zahir: 'ظاهر',
  zaher: 'زاهر',
  zied: 'زياد',
  zubair: 'زبير',

  // Common Global / European / African / American names
  john: 'جون', james: 'جيمس', jack: 'جاك', jake: 'جيك',
  michael: 'مايكل', david: 'دافيد', daniel: 'دانيال', danyal: 'دانيال',
  robert: 'روبرت', richard: 'ريتشارد', thomas: 'توماس',
  charles: 'شارل', charlese: 'تشارلز', charlie: 'تشارلي',
  christopher: 'كريستوفر', chris: 'كريس', christian: 'كريستيان',
  matthew: 'ماثيو', matt: 'مات', mark: 'مارك', marc: 'مارك',
  paul: 'بول', peter: 'بيتر', pedro: 'بيدرو', pablo: 'بابلو',
  andrew: 'أندرو', andrea: 'أندريا', andres: 'أندريس', andrés: 'أندريس',
  alexander: 'ألكسندر', alex: 'أليكس', alejandro: 'أليخاندرو', alexis: 'أليكسيس',
  antonio: 'أنطونيو', anthony: 'أنتوني', antoine: 'أنطوان',
  joseph: 'جوزيف', josé: 'خوسيه', jose: 'خوسيه', joao: 'جواو', joão: 'جواو',
  juan: 'خوان', jean: 'جان',
  carlos: 'كارلوس', luis: 'لويس', louis: 'لويس', lucas: 'لوكاس', luka: 'لوكا', luca: 'لوكا',
  marco: 'ماركو', marcos: 'ماركوس', marcus: 'ماركوس',
  martin: 'مارتن', mario: 'ماريو',
  mateo: 'ماتيو', matteo: 'ماتيو', matthias: 'ماتياس', matias: 'ماتياس',
  gabriel: 'غابرييل', samuel: 'صامويل',
  nicolas: 'نيكولاس', nicholas: 'نيكولاس', nicolò: 'نيكولو', nicolo: 'نيكولو',
  sergio: 'سيرخيو', serge: 'سيرج',
  diego: 'دييغو', thiago: 'تياغو', tiago: 'تياغو',
  rafael: 'رافائيل', raphael: 'رافائيل',
  ricardo: 'ريكاردو', roberto: 'روبرتو',
  bruno: 'برونو', hugo: 'هوغو',
  oscar: 'أوسكار', victor: 'فيكتور',
  felipe: 'فيليبي', philippe: 'فيليب', philipp: 'فيليب', phil: 'فيل',
  francisco: 'فرانسيسكو', fernando: 'فيرناندو',
  eduardo: 'إدواردو', edward: 'إدوارد',
  enrique: 'إنريكي', henry: 'هنري', harry: 'هاري',
  oliver: 'أوليفر', olivier: 'أوليفييه',
  george: 'جورج', jorge: 'خورخي',
  kevin: 'كيفن', brian: 'برايان',
  eric: 'إريك', erik: 'إريك',
  ivan: 'إيفان', evan: 'إيفان',
  stefan: 'ستيفان', stephen: 'ستيفن', steven: 'ستيفن',
  simon: 'سيمون',
  leon: 'ليون', leo: 'ليو', lionel: 'ليونيل',
  max: 'ماكس', maxim: 'ماكسيم', maxime: 'ماكسيم',
  julian: 'خوليان', julien: 'جوليان',
  sebastian: 'سيباستيان', sebastien: 'سيباستيان',
  benjamin: 'بنجامين',
  adrian: 'أدريان', adrien: 'أدريان',
  fabian: 'فابيان', florian: 'فلوريان',
  dylan: 'ديلان', ethan: 'إيثان',
  mason: 'ماسون', logan: 'لوغان',
  noah: 'نوح', liam: 'ليام',
  william: 'ويليام', will: 'ويل',
  jordan: 'جوردان', jason: 'جيسون', justin: 'جاستن',
  kyle: 'كايل', scott: 'سكوت', sean: 'شون',
  patrick: 'باتريك',
  francesco: 'فرانشيسكو', federico: 'فيديريكو',
  lorenzo: 'لورينزو', alessandro: 'أليساندرو',
  giovanni: 'جيوفاني', giorgio: 'جورجيو',
  filippo: 'فيليبو', davide: 'دافيدي',
  diogo: 'ديوغو', goncalo: 'غونسالو', gonçalo: 'غونسالو',
  miguel: 'ميغيل', manuel: 'مانويل',
  javier: 'خافيير', javi: 'خافي',
  alvaro: 'ألفارو', álvaro: 'ألفارو',
  sergi: 'سيرجي',
  raoul: 'راؤول', raul: 'راؤول', raúl: 'راؤول',
  angel: 'أنخيل', ángel: 'أنخيل',
  cesar: 'سيزار', césar: 'سيزار',
  hector: 'هيكتور', héctor: 'هيكتور',
  ruben: 'روبن', rúben: 'روبن',
  ismael2: 'إسماعيل',
  moussa: 'موسى', musa: 'موسى',
  mamadou: 'مامادو',
  ousmane: 'عثمان', osman: 'عثمان',
  seydou: 'سيدو',
  cheikh: 'شيخ', sheikh: 'شيخ',
  issa: 'عيسى',
  bakary: 'باكاري',
  pape: 'باب',
  lamin: 'لامين', lamine: 'لامين',
  abdoulaye: 'عبدالله',
  souleymane: 'سليمان', sulaiman: 'سليمان',
  modibo: 'موديبو',
  sadio: 'ساديو',
  boubacar: 'أبوبكر', abubakar: 'أبوبكر',
  silva: 'سيلفا',
  santos: 'سانتوس',
  oliveira: 'أوليفيرا',
  souza: 'سوزا',
  pereira: 'بيريرا',
  ferreira: 'فيريرا',
  costa: 'كوستا',
  martinez: 'مارتينيز', martínez: 'مارتينيز',
  rodriguez: 'رودريغيز', rodríguez: 'رودريغيز',
  gonzalez: 'غونزاليس', gonzález: 'غونزاليس',
  hernandez: 'هيرنانديز', hernández: 'هيرنانديز',
  garcia: 'غارسيا', garcía: 'غارسيا',
  lopez: 'لوبيز', lópez: 'لوبيز',
  perez: 'بيريز', pérez: 'بيريز',
  sanchez: 'سانشيز', sánchez: 'سانشيز',
  ramirez: 'راميريز', ramírez: 'راميريز',
  torres: 'توريس',
  flores: 'فلوريس',
  rivera: 'ريفيرا',
  gomez: 'غوميز', gómez: 'غوميز',
  diaz: 'دياز', díaz: 'دياز',
  morales: 'موراليس',
  ortiz: 'أورتيز',
  gutierrez: 'غوتيريز',
  chavez: 'تشافيز',
  ramos: 'راموس',
  castillo: 'كاستيو',
  jimenez: 'خيمينيز', jiménez: 'خيمينيز',
  moreno: 'مورينو',
  ruiz: 'رويز',
  romero: 'روميرو',
  alvarez: 'ألفاريز', álvarez: 'ألفاريز',
  mendoza: 'ميندوزا',
  fernandez: 'فيرنانديز', fernández: 'فيرنانديز',
  mendez: 'مينديز', méndez: 'مينديز',
  vargas: 'فارغاس',
  castro: 'كاسترو',
  navarro: 'نافارو',
  suarez: 'سواريز', suárez: 'سواريز',
  acosta: 'أكوستا',
  medina: 'ميدينا',
  herrera: 'هيريرا',
  aguilar: 'أغيلار',
  vega: 'فيغا',
  campos: 'كامبوس',
  salazar: 'سالازار',
  rojas: 'روخاس',
  contreras: 'كونتريراس',
  delgado: 'ديلغادو',
  espinoza: 'إسبينوزا',
  cabrera: 'كابريرا',
  fuentes: 'فوينتيس',
  cardenas: 'كارديناس',
  solis: 'سوليس',
  guerrero: 'غيريرو',
  sandoval: 'ساندوفال',
  cortes: 'كورتيس',
  valencia: 'فالنسيا',
  montoya: 'مونتويا',
  silva2: 'سيلفا',
  fofana: 'فوفانا',
  diallo: 'ديالو',
  traore: 'تراوري', traoré: 'تراوري',
  kone: 'كونيه', koné: 'كونيه',
  coulibaly: 'كوليبالي', koulibaly: 'كوليبالي',
  camara: 'كامارا',
  keita: 'كيتا', keïta: 'كيتا',
  sarr: 'سار',
  mendy: 'ميندي',
  ndiaye: 'نداي',
  diop: 'ديوب',
  diouf: 'ديوف',
  cisse: 'سيسي', cissé: 'سيسي',
  toure: 'توريه', touré: 'توريه',
  bamba: 'بامبا',
  diarra: 'ديارا',
  kante: 'كانتي', kanté: 'كانتي',
  konate: 'كوناتي', konaté: 'كوناتي',
  doucoure: 'دوكوريه',
  sissoko: 'سيسوكو',
  dembele: 'ديمبيلي', dembélé: 'ديمبيلي',
  gueye: 'غي',
  bakayoko: 'باكايوكو',
  sangare: 'سانغاري', sangaré: 'سانغاري',
  mensah: 'مينساه',
  mensa: 'مينسا',
  appiah: 'أبياه',
  boateng: 'بواتينغ',
  asamoah: 'أسامواه',
  kudus: 'قدوس',
  sulemana: 'سوليمانا',
  junior: 'جونيور', jr: 'جونيور',
  van: 'فان', der: 'دير', de: 'دي', da: 'دا', dos: 'دوس', das: 'داس', la: 'لا',
  lee: 'لي', kim: 'كيم', park: 'بارك', cho: 'تشو', jung: 'جونغ', son: 'سون',
  tanaka: 'تاناكا', sato: 'ساتو', suzuki: 'سوزوكي', takahashi: 'تاكاهاشي',
  watanabe: 'واتانابي', ito: 'إيتو', yamamoto: 'ياماموتو', nakamura: 'ناكامورا',
  smith: 'سميث', johnson: 'جونسون', williams: 'ويليامز', brown: 'براون',
  jones: 'جونز', miller: 'ميلر', davis: 'ديفيس', wilson: 'ويلسون',
  taylor: 'تايلور', moore: 'مور', jackson: 'جاكسون', white: 'وايت',
  harris: 'هاريس', thompson: 'تومبسون', robinson: 'روبنسون', clark: 'كلارك',
  lewis: 'لويس', walker: 'ووكر', hall: 'هول', allen: 'ألين',
  young: 'يانغ', king: 'كينغ', wright: 'رايت', hill: 'هيل',
  green: 'غرين', adams: 'آدامز', baker: 'بيكر', nelson: 'نيلسون',
  carter: 'كارتر', mitchell: 'ميتشل', roberts: 'روبرتس', turner: 'تيرنر',
  phillips: 'فيليبس', campbell: 'كامبل', parker: 'باركر', evans: 'إيفانز',
  edwards: 'إدواردز', collins: 'كولينز', stewart: 'ستيوارت', morris: 'موريس',
  rogers: 'روجرز', reed: 'ريد', cook: 'كوك', morgan: 'مورغان',
  bell: 'بيل', murphy: 'مورفي', bailey: 'بيلي', cooper: 'كوبر',
  richardson: 'ريتشاردسون', cox: 'كوكس', howard: 'هوارد', ward: 'وارد',
  peterson: 'بيترسون', gray: 'غراي', watson: 'واتسون', brooks: 'بروكس',
  kelly: 'كيلي', sanders: 'ساندرز', price: 'برايس', bennett: 'بينيت',
  wood: 'وود', barnes: 'بارنز', ross: 'روس', henderson: 'هيندرسون',
  coleman: 'كولمان', jenkins: 'جينكينز', perry: 'بيري', powell: 'باول',
  long: 'لونغ', patterson: 'باترسون', hughes: 'هيوز',
  foster: 'فوستر',
  fischer: 'فيشر', weber: 'ويبر', meyer: 'ماير', wagner: 'فاغنر',
  becker: 'بيكر', schulz: 'شولتز', hoffmann: 'هوفمان', schmidt: 'شميت',
  muller: 'مولر', müller: 'مولر', schneider: 'شنايدر',
  novak: 'نوفاك', horvat: 'هورفات', kovac: 'كوفاتش', popov: 'بوبوف',
  ivanov: 'إيفانوف', petrov: 'بيتروف',
  rossi: 'روسي', russo: 'روسو', ferrari: 'فيراري', esposito: 'إسبوزيتو',
  bianchi: 'بيانكي', romano: 'رومانو', colombo: 'كولومبو', ricci: 'ريتشي',
  marino: 'مارينو', greco: 'غريكو', conti: 'كونتي',
  dupont: 'دوبون', bernard: 'برنارد', thomas2: 'توماس',
  moreau: 'مورو', laurent: 'لوران', michel: 'ميشيل',
  garcia2: 'غارسيا', lefebvre: 'لوفيفر', roux: 'رو',
  fournier: 'فورنييه', girard: 'جيرار', bonnet: 'بونيه',
  lambert: 'لامبير', fontaine: 'فونتين', rousseau: 'روسو',
  vincent: 'فنسنت', leroy: 'ليروا',
};

// Build normalized lowercase lookup + reverse Arabic -> English lookup
const EXACT_EN_LOWER = new Map<string, string>();
const EXACT_AR_TO_EN = new Map<string, string>();

for (const [en, ar] of Object.entries(EXACT_EN_TO_AR)) {
  const cleanEn = en.trim();
  EXACT_EN_LOWER.set(stripAccents(cleanEn).toLowerCase(), ar);
  if (!EXACT_AR_TO_EN.has(ar)) {
    EXACT_AR_TO_EN.set(ar, cleanEn);
  }
}

function stripAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/ø/g, 'o')
    .replace(/Ø/g, 'O')
    .replace(/ß/g, 'ss')
    .replace(/ğ/g, 'g')
    .replace(/Ğ/g, 'G')
    .replace(/ş/g, 'sh')
    .replace(/Ş/g, 'Sh')
    .replace(/ç/g, 'c')
    .replace(/Ç/g, 'C')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'I')
    .replace(/ñ/g, 'ny')
    .replace(/Ñ/g, 'Ny')
    .replace(/’/g, "'");
}

function isArabicText(str: string): boolean {
  return /[\u0600-\u06FF]/.test(str);
}

/**
 * Phonetic Latin -> Modern Standard Arabic transliterator for any player name
 * not in the exact dictionary (ensuring 100% Arabic display across all 211 squads).
 */
function transliterateWordToArabic(rawWord: string): string {
  if (!rawWord) return '';
  if (isArabicText(rawWord)) return rawWord;

  const cleaned = stripAccents(rawWord).replace(/[.'"]/g, '').toLowerCase();
  if (!cleaned) return '';

  // Direct token dictionary hit
  if (TOKEN_EN_TO_AR[cleaned]) {
    return TOKEN_EN_TO_AR[cleaned];
  }

  // Handle single-letter initial like "M." -> "م."
  if (cleaned.length === 1) {
    const initMap: Record<string, string> = {
      a: 'أ', b: 'ب', c: 'ك', d: 'د', e: 'إ', f: 'ف', g: 'غ', h: 'ه',
      i: 'إ', j: 'ج', k: 'ك', l: 'ل', m: 'م', n: 'ن', o: 'أ', p: 'ب',
      q: 'ق', r: 'ر', s: 'س', t: 'ت', u: 'أ', v: 'ف', w: 'و', x: 'إكس',
      y: 'ي', z: 'ز',
    };
    return `${initMap[cleaned] || rawWord.toUpperCase()}.`;
  }

  let w = cleaned;
  let prefix = '';

  // Arabic definite article prefix
  if (w.startsWith('al') && w.length > 4 && /^al[bcdfghjklmnpqrstvwxyz]/.test(w)) {
    prefix = 'ال';
    w = w.slice(2);
  } else if (w.startsWith('el') && w.length > 4 && /^el[bcdfghjklmnpqrstvwxyz]/.test(w)) {
    prefix = 'ال';
    w = w.slice(2);
  }

  // Common phonetic substitutions
  let out = '';
  let i = 0;
  while (i < w.length) {
    const rem = w.slice(i);
    const ch = w[i];
    const next = w[i + 1] || '';

    // 3-char clusters
    if (rem.startsWith('sch') || rem.startsWith('tch')) {
      out += rem.startsWith('sch') ? 'ش' : 'تش';
      i += 3;
      continue;
    }
    if (rem.startsWith('chr')) {
      out += 'كر';
      i += 3;
      continue;
    }
    if (rem.startsWith('eau')) {
      out += 'و';
      i += 3;
      continue;
    }
    if (rem.startsWith('iou') || rem.startsWith('you')) {
      out += 'يو';
      i += 3;
      continue;
    }

    // 2-char clusters
    if (rem.startsWith('sh')) { out += 'ش'; i += 2; continue; }
    if (rem.startsWith('ch')) { out += 'تش'; i += 2; continue; }
    if (rem.startsWith('kh')) { out += 'خ'; i += 2; continue; }
    if (rem.startsWith('gh')) { out += 'غ'; i += 2; continue; }
    if (rem.startsWith('ph')) { out += 'ف'; i += 2; continue; }
    if (rem.startsWith('th')) { out += 'ث'; i += 2; continue; }
    if (rem.startsWith('zh')) { out += 'ج'; i += 2; continue; }
    if (rem.startsWith('dj')) { out += 'ج'; i += 2; continue; }
    if (rem.startsWith('cz')) { out += 'تش'; i += 2; continue; }
    if (rem.startsWith('sz')) { out += 'ش'; i += 2; continue; }
    if (rem.startsWith('tz')) { out += 'تس'; i += 2; continue; }
    if (rem.startsWith('qu')) { out += 'ك'; i += 2; continue; }
    if (rem.startsWith('ck')) { out += 'ك'; i += 2; continue; }
    if (rem.startsWith('ng') && i + 2 >= w.length) { out += 'نغ'; i += 2; continue; }
    if (rem.startsWith('oo') || rem.startsWith('ou')) { out += 'و'; i += 2; continue; }
    if (rem.startsWith('ee') || rem.startsWith('ea') || rem.startsWith('ie')) { out += 'ي'; i += 2; continue; }
    if (rem.startsWith('ai') || rem.startsWith('ay') || rem.startsWith('ei') || rem.startsWith('ey')) {
      out += i === 0 ? 'أي' : 'ي';
      i += 2;
      continue;
    }
    if (rem.startsWith('au') || rem.startsWith('aw')) { out += 'و'; i += 2; continue; }

    // Deduplicate consecutive identical consonants
    if (ch === next && !'aeiouy'.includes(ch)) {
      i += 1;
      continue;
    }

    // Single letters
    switch (ch) {
      case 'a':
        if (i === 0) out += 'أ';
        else if (i === w.length - 1 || next === 'r' || next === 'l' || next === 'm' || next === 'n' || next === 'd' || next === 's' || next === 't') {
          out += 'ا';
        }
        break;
      case 'e':
        if (i === 0) out += 'إ';
        else if (i === w.length - 1 && w.length > 3) {
          // Silent trailing 'e' in many European names
        } else if (i === w.length - 1) {
          out += 'ي';
        }
        break;
      case 'i':
        out += i === 0 ? 'إي' : 'ي';
        break;
      case 'o':
        out += i === 0 ? 'أو' : 'و';
        break;
      case 'u':
        out += i === 0 ? 'أو' : 'و';
        break;
      case 'y':
        out += 'ي';
        break;
      case 'b': out += 'ب'; break;
      case 'c':
        out += next === 'e' || next === 'i' || next === 'y' ? 'س' : 'ك';
        break;
      case 'd': out += 'د'; break;
      case 'f': out += 'ف'; break;
      case 'g':
        out += next === 'e' || next === 'i' ? 'ج' : 'غ';
        break;
      case 'h': out += 'ه'; break;
      case 'j': out += 'ج'; break;
      case 'k': out += 'ك'; break;
      case 'l': out += 'ل'; break;
      case 'm': out += 'م'; break;
      case 'n': out += 'ن'; break;
      case 'p': out += 'ب'; break;
      case 'q': out += 'ق'; break;
      case 'r': out += 'ر'; break;
      case 's': out += 'س'; break;
      case 't': out += 'ت'; break;
      case 'v': out += 'ف'; break;
      case 'w': out += 'و'; break;
      case 'x': out += 'كس'; break;
      case 'z': out += 'ز'; break;
      default: break;
    }
    i += 1;
  }

  return prefix + (out || rawWord);
}

export function transliterateToArabic(rawName: string): string {
  const trimmed = rawName.trim();
  if (!trimmed) return '';
  if (isArabicText(trimmed)) return trimmed;

  const normalizedKey = stripAccents(trimmed).toLowerCase();
  const exact = EXACT_EN_LOWER.get(normalizedKey);
  if (exact) return exact;

  // Handle hyphenated names (e.g. Al-Dawsari, En-Nesyri, Alexander-Arnold)
  const words = trimmed.split(/\s+/);
  return words
    .map((word) => {
      if (word.includes('-')) {
        const parts = word.split('-').filter(Boolean);
        const firstLow = stripAccents(parts[0]).toLowerCase();
        if ((firstLow === 'al' || firstLow === 'el') && parts.length === 2) {
          return 'ال' + transliterateWordToArabic(parts[1]);
        }
        return parts.map((pt) => transliterateWordToArabic(pt)).join(' ');
      }
      return transliterateWordToArabic(word);
    })
    .filter(Boolean)
    .join(' ');
}

export function toEnglishPlayerName(rawName: string): string {
  const trimmed = rawName.trim();
  if (!trimmed) return '';
  if (!isArabicText(trimmed)) return trimmed;
  return EXACT_AR_TO_EN.get(trimmed) || trimmed;
}

/**
 * Localizes any player name (from live ESPN API or static catalogs)
 * into Modern Standard Arabic ('ar') or authentic English ('en').
 */
export function localizePlayerName(rawName: string, lang: Language): string {
  if (!rawName) return '';
  if (lang === 'en') return toEnglishPlayerName(rawName);
  return transliterateToArabic(rawName);
}

/**
 * Localizes a scorer string like "M. Salah 45'" or "K. Mbappé 90'+2'".
 */
export function localizeScorerEntry(entry: string, lang: Language): string {
  const trimmed = entry.trim();
  if (!trimmed) return '';
  const m = trimmed.match(/^(.*?)\s+(\d+['+0-9]*)$/);
  if (!m) return localizePlayerName(trimmed, lang);
  const [, rawPlayer, minute] = m;
  return `${localizePlayerName(rawPlayer, lang)} ${minute}`;
}

const ROLE_AR_TO_EN: Record<string, string> = {
  'حارس مرمى': 'Goalkeeper',
  'حراس المرمى': 'Goalkeepers',
  'ظهير أيمن': 'Right Back',
  'ظهير أيسر': 'Left Back',
  'قلب دفاع': 'Center Back',
  'مدافع': 'Defender',
  'المدافعون': 'Defenders',
  'وسط دفاعي': 'Defensive Mid',
  'وسط ميدان': 'Midfielder',
  'وسط': 'Midfielder',
  'وسط أيمن': 'Right Mid',
  'وسط أيسر': 'Left Mid',
  'لاعبو الوسط': 'Midfielders',
  'صانع ألعاب': 'Attacking Mid',
  'جناح أيمن': 'Right Winger',
  'جناح أيسر': 'Left Winger',
  'رأس حربة': 'Striker',
  'مهاجم': 'Forward',
  'المهاجمون': 'Forwards',
  'لاعب أساسي': 'Starter',
  'حارس الفريق الأساسي': 'Starting Goalkeeper',
  'الظهير الأيمن الأساسي': 'Starting Right Back',
  'قلب الدفاع (قائد الفريق)': 'Center Back (Captain)',
  'قلب الدفاع الثاني': 'Center Back',
  'الظهير الأيسر الأساسي': 'Starting Left Back',
  'لاعب الارتكاز': 'Holding Midfielder',
  'لاعب وسط محوري': 'Central Midfielder',
  'صانع الألعاب': 'Playmaker',
  'الجناح الأيمن': 'Right Winger',
  'الجناح الأيسر': 'Left Winger',
  'المهاجم الصريح': 'Center Forward',
};

export function localizeRole(roleAr: string, lang: Language): string {
  if (lang === 'ar') return roleAr;
  return ROLE_AR_TO_EN[roleAr] || roleAr;
}
