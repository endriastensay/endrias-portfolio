(() => {
  const translations = {
    en: {
      'nav.about':'About','nav.projects':'Projects','nav.stack':'Tech stack','nav.progress':'Progress','nav.education':'Education','nav.connect':'Connect','nav.collaborate':'Let\'s collaborate <span>↗</span>',
      'hero.eyebrow':'COMPUTER SCIENCE &amp; ENGINEERING · ETHIOPIA','hero.kicker':'Hello, I\'m','hero.role':'Software Developer <span>&amp;</span> AI Engineering Enthusiast','hero.description':'I’m a Computer Science &amp; Engineering student at Adama Science and Technology University. I enjoy building useful web applications, exploring AI, and sharpening my problem-solving skills through code.','hero.work':'Explore my work <span>↘</span>','hero.contact':'Get in touch <span>↗</span>','hero.alwaysLearning':'Always learning','hero.build':'Build','hero.purpose':'with purpose','hero.learn':'Learn','hero.everyday':'every day','hero.caption':'FROM CURIOSITY TO CODE','hero.location':'Adama, Ethiopia','hero.scroll':'SCROLL TO EXPLORE <span class="scroll-arrow">↓</span>',
      'stats.projects':'Live web projects','stats.education':'University student','stats.languages':'Website languages','stats.note':'Learning in public','stats.subnote':'Building, practising, improving.',
      'about.index':'01 / ABOUT','about.title':'Curious mind.<br /><span class="muted-heading">Builder mindset.</span>','about.intro':'I’m interested in the space where software engineering meets real-world needs. My goal is to grow from a capable student developer into an engineer who can design, build, and improve reliable products.','about.workLabel':'THE WAY I WORK','about.workTitle':'Learn the fundamentals.<br />Build things that matter.','about.workText':'I balance university learning with hands-on projects. I like understanding how a system works, connecting the frontend to the backend, and improving through testing and iteration.','about.tag1':'Curiosity','about.tag2':'Consistency','about.tag3':'Practical learning','about.directionLabel':'CURRENT DIRECTION','about.directionTitle':'Software + AI','about.directionText':'Developing my software engineering foundation while learning how AI can make digital tools more useful.','about.problemLabel':'PROBLEM SOLVING','about.problemTitle':'Think. Solve. Improve.','about.problemText':'Practising algorithms and data structures with Codeforces and LeetCode alongside my coursework.',
      'projects.index':'02 / SELECTED WORK','projects.title':'Projects in<br /><span class="muted-heading">the real world.</span>','projects.intro':'A selection of things I’m building and learning from. Explore the live projects or open the source code to see how they’re put together.','projects.featured':'FEATURED PROJECT','projects.deployed':'Deployed project','projects.pdfDesc':'A Flask-based study workspace that lets learners upload course notes and an optional question PDF, then ask for explanations, solutions, summaries, quizzes, and page-aware references.','projects.liveProject':'LIVE PROJECT','projects.guzoDesc':'A live web project in my development portfolio. Visit the deployed application to explore the experience and its current features.','projects.developing':'IN DEVELOPMENT','projects.wip':'Work in progress','projects.hrmsDesc':'A work-in-progress project exploring Java, JDBC, and MySQL for employee data management and database-backed reporting.','projects.privateSource':'Development in progress · source not published','projects.sourceCode':'SOURCE CODE','projects.repository':'Repository project','projects.ecommerceDesc':'A Java and SQL e-commerce project kept in my GitHub repositories. The repository is the best place to follow its source and development.','projects.footer':'MORE CODE, EXPERIMENTS &amp; LEARNING','projects.liveApp':'Open live app <span>↗</span>','projects.source':'View source <span>↗</span>','projects.openProject':'Open live project <span>↗</span>','projects.repositoryLink':'View repository <span>↗</span>','projects.github':'Explore my GitHub <span>↗</span>',
      'stack.index':'03 / TOOLKIT','stack.title':'My technical<br /><span class="muted-heading">toolbox.</span>','stack.intro':'The tools and concepts I use in coursework and projects. I separate the technologies by what I use them for, rather than grouping everything into one list.','stack.frontend':'Frontend','stack.frontendText':'Building the interface and experience people interact with.','stack.backend':'Backend &amp; APIs','stack.backendText':'Application logic, server-side development, and connecting services.','stack.programming':'Programming','stack.programmingText':'Languages I practise for software development and problem solving.','stack.databases':'Databases','stack.databasesText':'Working with structured data and application storage.','stack.ai':'AI &amp; Retrieval','stack.aiText':'Learning to build AI-powered applications grounded in source material.','stack.tools':'Tools &amp; Foundations','stack.toolsText':'Everyday development tools and core computer science topics.','stack.note':'These are technologies I have used or studied in projects and coursework. I’m continuing to deepen my experience with each one.',
      'progress.index':'04 / LEARNING PROGRESS','progress.title':'Practice makes<br /><span class="muted-heading">progress.</span>','progress.intro':'I use coding platforms to practise problem solving, strengthen fundamentals, and keep a record of what I’m learning.','progress.cfFocus':'Algorithmic thinking &amp; consistency','progress.streak':'Maximum streak','progress.rank':'Current rank status','progress.unrated':'Unrated','progress.practice':'Practice focus','progress.problemSolving':'Problem solving','progress.lcFocus':'Data structures &amp; algorithms','progress.language':'Profile language','progress.learning':'Learning path','progress.githubText':'Source code, experiments, and projects I’m working on.','progress.note':'Open each profile to see my latest practice activity.','progress.cfLink':'View Codeforces profile <span>↗</span>','progress.lcLink':'View LeetCode profile <span>↗</span>','progress.repoLink':'Explore repositories <span>↗</span>',
      'journey.index':'05 / EDUCATION &amp; DIRECTION','journey.academic':'CURRENT ACADEMIC JOURNEY','journey.focus':'WHAT I\'M WORKING TOWARD','journey.goal1':'Become an AI Engineer','journey.goal1Text':'Build a strong foundation in AI and intelligent systems.','journey.goal2':'Grow as a Software Engineer','journey.goal2Text':'Design, develop, and ship reliable software from frontend to backend.','journey.goal3':'Keep learning by building','journey.goal3Text':'Connect university theory with practical projects and teamwork.',
      'astu.index':'05 / UNIVERSITY &amp; EDUCATION','astu.title':'Learning at ASTU.<br /><span class="muted-heading">Building what’s next.</span>','astu.intro':'My academic journey is at Adama Science and Technology University, where I study Computer Science &amp; Engineering and connect classroom concepts with practical software projects.','astu.artCaption':'SCIENCE · ENGINEERING · INNOVATION','astu.userPhoto':'Campus photo','astu.academicLabel':'MY UNIVERSITY','astu.location':'Adama, Ethiopia','astu.summary':'ASTU is a science-and-technology-focused university in Adama. Its academic structure brings together applied sciences, engineering, computing, architecture, and the humanities.','astu.website':'Official university website <span>↗</span>','astu.collegeLabel':'MY ACADEMIC AREA','astu.collegeTitle':'College of Electrical Engineering and Computing','astu.collegeIntro':'The college includes three departments and a Software Engineering program under CSE:','astu.cseFull':'Computer Science and Engineering (CSE)','astu.eceFull':'Electronics and Communication Engineering (ECE)','astu.epceFull':'Electrical Power and Control Engineering (EPCE)','astu.seFull':'Software Engineering program under CSE','astu.explorerLabel':'A SMALL TECHNOLOGY GUIDE','astu.autoExplore':'Explore the fields','astu.tabCse':'CSE','astu.tabEce':'ECE','astu.tabEpce':'EPCE','astu.tabSe':'Software Eng.','astu.goalsNote':'University learning + practical building',
      'collab.index':'06 / OPEN TO COLLABORATION','collab.title':'Good ideas get<br />better <span class="gradient-text">together.</span>','collab.text':'I’m interested in connecting with developers, designers, and fellow students to build practical web applications, AI-powered learning tools, and projects that solve real problems.','collab.button':'Start a conversation <span>↗</span>','collab.topics':'LET\'S BUILD AROUND','collab.topic1':'AI &amp; learning tools <b>↗</b>','collab.topic2':'Web applications <b>↗</b>','collab.topic3':'Student-led projects <b>↗</b>','collab.topic4':'Open-source learning <b>↗</b>',
      'contact.index':'07 / CONTACT','contact.title':'Let\'s connect<br/><span class="muted-heading">and create.</span>','contact.intro':'Have a project idea, want to collaborate, or simply want to talk about software and AI? Reach out through one of these channels.','contact.copy':'Copy ID','contact.languages':'LANGUAGES','contact.threeLanguages':'Three languages','contact.copied':'Discord ID copied','footer.note':'DESIGNED &amp; BUILT WITH CURIOSITY.','footer.top':'BACK TO TOP ↑','footer.bottom':'Software · AI · Problem Solving',
      'dept.cse.title':'Computer Science &amp; Engineering','dept.cse.desc':'Programming, algorithms, data structures, software systems, and intelligent applications.','dept.ece.title':'Electronics &amp; Communication Engineering','dept.ece.desc':'Electronic devices, communication systems, signals, and connected technologies.','dept.epce.title':'Electrical Power &amp; Control Engineering','dept.epce.desc':'Electrical energy systems, power technologies, automation, and control.','dept.se.title':'Software Engineering program','dept.se.desc':'A program under CSE focused on building, testing, maintaining, and improving software systems.'
    },
    om: {
      'nav.about':'Waa’ee koo','nav.projects':'Pirojektoota','nav.stack':'Meeshaalee teeknooloojii','nav.progress':'Guddina','nav.education':'Barnoota','nav.connect':'Na qunnamaa','nav.collaborate':'Waliin haa hojjenne <span>↗</span>',
      'hero.eyebrow':'SAAYINSII KOMPUUTARAA FI INJINARIINGII · ITOOPHIYAA','hero.kicker':'Akkam, ani','hero.role':'Misoomsaa Sooftiweerii <span>&amp;</span> Nama Injinariingii AI barachaa jiru','hero.description':'Ani barataa Computer Science &amp; Engineering Yunivarsiitii Saayinsii fi Teeknooloojii Adaamaa ti. Appilikeeshinoota weebii faayidaa qaban ijaaruu, AI qorachuu fi dandeettii rakkoo hiikuu koodiin cimsuu nan jaalladha.','hero.work':'Hojii koo ilaali <span>↘</span>','hero.contact':'Na qunnami <span>↗</span>','hero.alwaysLearning':'Yeroo hunda barachaa','hero.build':'Ijaari','hero.purpose':'kaayyoo waliin','hero.learn':'Baradhu','hero.everyday':'guyyaa guyyaan','hero.caption':'FEDHII IRRAA GARA KOODII','hero.location':'Adaamaa, Itoophiyaa','hero.scroll':'ILAALUUF GADI SIQI <span class="scroll-arrow">↓</span>',
      'stats.projects':'Pirojektoota weebii hojiirra jiran','stats.education':'Barataa yunivarsiitii','stats.languages':'Afaanota marsariitii','stats.note':'Barumsa koo qoodaa jira','stats.subnote':'Ijaaraa, shaakalaa, fooyyessaa jira.',
      'about.index':'01 / WAA’EE KOO','about.title':'Yaada qoratu.<br /><span class="muted-heading">Ijaaruuf qophaa’e.</span>','about.intro':'Iddoo injinariingiin sooftiweerii fedhii jireenya dhugaa waliin walitti dhufu irratti fedhii qaba. Kaayyoon koo barataa misoomsaa irraa gara injinariitti guddachuu, oomisha amanamoo dizaayinii gochuu, ijaaruu fi fooyyessuu dha.','about.workLabel':'AKKAAN HOJJADHU','about.workTitle':'Bu’uura baradhu.<br />Waan faayidaa qabu ijaari.','about.workText':'Barumsa yunivarsiitii fi pirojektoota qabatamaa wal madaalchisa. Sirni tokko akkamitti akka hojjetu hubachuu, frontend backend waliin walqabsiisuu, qorannoo fi irra deebiin fooyyessuu nan jaalladha.','about.tag1':'Fedhii barachuu','about.tag2':'Itti fufiinsa','about.tag3':'Barumsa qabatamaa','about.directionLabel':'KALLATTII AMMAA','about.directionTitle':'Sooftiweerii + AI','about.directionText':'Bu’uura injinariingii sooftiweerii koo cimsaa, AI meeshaalee dijitaalaa akkamitti fooyyessuu akka danda’u barachaa jira.','about.problemLabel':'RAKKOO HIIKUU','about.problemTitle':'Yaadi. Hiiki. Fooyyessi.','about.problemText':'Barnoota koo cinaatti Codeforces fi LeetCode irratti algorithms fi data structures shaakalaa jira.',
      'projects.index':'02 / HOJIIWWAN FILATAMAN','projects.title':'Pirojektoota<br /><span class="muted-heading">jireenya dhugaa keessatti.</span>','projects.intro':'Waan ijaarsaa fi irraa barachaa jiru keessaa muraasa. Appilikeeshinoota hojiirra jiran ilaali ykn madda koodii banuun akkaataa itti ijaaraman hubadhu.','projects.featured':'PIROJEKTII FILATAME','projects.deployed':'Pirojektii hojiirra jiru','projects.pdfDesc':'Bakka barnootaa Flask irratti hundaa’e; barattoonni yaadannoo koorsii fi PDF gaaffii filannoo isaanii olkaa’anii ibsa, furmaata, cuunfaa, quiz fi wabii fuula waliin gaafachuu danda’u.','projects.liveProject':'PIROJEKTII HOJIIRRA JIRU','projects.guzoDesc':'Pirojektiin weebii yeroo ammaa portfolio misoomaa koo keessatti argamu. Muuxannoo fi amaloota isaa ilaaluuf appilikeeshinii hojiirra jiru daawwadhu.','projects.developing':'MISOOOMAA JIRA','projects.wip':'Hojii itti fufaa jiru','projects.hrmsDesc':'Pirojektiin hojjetamaa jiru; Java, JDBC fi MySQL fayyadamuun bulchiinsa odeeffannoo hojjettootaa fi gabaasa database irratti qorata.','projects.privateSource':'Misoomni itti fufaa jira · maddi hin maxxanfamne','projects.sourceCode':'KOODII MADDAA','projects.repository':'Pirojektii kuusaa koodii','projects.ecommerceDesc':'Pirojektii e-commerce Java fi SQL kuusaa GitHub koo keessa jiru. Koodii fi misooma isaa hordofuuf repository isaa ilaali.','projects.footer':'KOODII, YAALII FI BARUMSA DABALATAA','projects.liveApp':'Appii banuu <span>↗</span>','projects.source':'Madda ilaali <span>↗</span>','projects.openProject':'Pirojektii banuu <span>↗</span>','projects.repositoryLink':'Repository ilaali <span>↗</span>','projects.github':'GitHub koo ilaali <span>↗</span>',
      'stack.index':'03 / MEESHAALEE','stack.title':'Meeshaalee<br /><span class="muted-heading">teknooloojii koo.</span>','stack.intro':'Meeshaalee fi yaad-rimeewwan hojii koorsii fi pirojektoota keessatti fayyadamu. Teeknooloojiiwwan kaayyoo itti fayyadameen addaan qooda.','stack.frontend':'Frontend','stack.frontendText':'Fuula fi muuxannoo namoonni itti fayyadaman ijaaruu.','stack.backend':'Backend fi API','stack.backendText':'Loogikii appilikeeshinii, misooma server-side fi tajaajiloota walqabsiisuu.','stack.programming':'Afaanota sagantaa','stack.programmingText':'Misooma sooftiweerii fi rakkoo hiikuuf shaakalu.','stack.databases':'Kuusdeetaa','stack.databasesText':'Deetaa caaseffame fi kuusaa appilikeeshinii waliin hojjechuu.','stack.ai':'AI fi Retrieval','stack.aiText':'Appilikeeshinoota AI madda odeeffannoo irratti hundaa’an ijaaruu barachuu.','stack.tools':'Meeshaalee fi bu’uuraalee','stack.toolsText':'Meeshaalee misoomaa guyyaa guyyaa fi mata-dureewwan computer science.','stack.note':'Teeknooloojiiwwan kana pirojektoota ykn koorsii keessatti fayyadame ykn baradhe. Muuxannoo koo daran cimsaa jira.',
      'progress.index':'04 / GUDDINA BARUMSAA','progress.title':'Shaakalli<br /><span class="muted-heading">guddina fida.</span>','progress.intro':'Rakkoo hiikuu shaakaluuf, bu’uuraalee cimsuuf, fi waan barachaa jiru hordofuuf marsariitiiwwan koodii fayyadama.','progress.cfFocus':'Yaada algoritmii fi itti fufiinsa','progress.streak':'Guyyaa walitti aanan ol’aanaa','progress.rank':'Sadarkaa yeroo ammaa','progress.unrated':'Sadarkaan hin ramadamne','progress.practice':'Iddoo shaakala','progress.problemSolving':'Rakkoo hiikuu','progress.lcFocus':'Data structures fi algorithms','progress.language':'Afaan piroofaayilii','progress.learning':'Daandii barumsaa','progress.githubText':'Koodii madda, yaalii fi pirojektoota irratti hojjechaa jiru.','progress.note':'Sochii shaakala haaraa ilaaluuf piroofaayilii tokkoon tokkoon banu.','progress.cfLink':'Piroofaayilii Codeforces ilaali <span>↗</span>','progress.lcLink':'Piroofaayilii LeetCode ilaali <span>↗</span>','progress.repoLink':'Repositorywwan ilaali <span>↗</span>',
      'journey.index':'05 / BARNOOTA FI KALLATTII','journey.academic':'DAANDII BARUMSAA YEROO AMMAA','journey.focus':'WANTAAN KAAYYOO GODHADHE','journey.goal1':'Injinara AI ta’uu','journey.goal1Text':'AI fi sirnoota sammuu qaban irratti bu’uura cimaa ijaaruu.','journey.goal2':'Injinara Sooftiweerii ta’ee guddachuu','journey.goal2Text':'Sooftiweerii amanamaa frontend irraa hanga backend tti dizaayinii, misoomsuu fi gadhiisuu.','journey.goal3':'Ijaaruudhaan barachuu itti fufuu','journey.goal3Text':'Yaad-rimee yunivarsiitii pirojektoota qabatamaa fi hojii garee waliin walqabsiisuu.',
      'astu.index':'05 / YUNIVARSIITII FI BARNOOTA','astu.title':'ASTU keessatti barachaa.<br /><span class="muted-heading">Waan itti aanu ijaaruu.</span>','astu.intro':'Daandiin barumsa koo Yunivarsiitii Saayinsii fi Teeknooloojii Adaamaa keessatti; achitti Computer Science &amp; Engineering baradha, yaad-rimeewwan kutaa barnootaa pirojektoota sooftiweerii qabatamaa waliin walqabsiisa.','astu.artCaption':'SAAYINSII · INJINARIINGII · HAAROMSA','astu.userPhoto':'Suuraa kampaasii','astu.academicLabel':'YUNIVARSIITII KOO','astu.location':'Adaamaa, Itoophiyaa','astu.summary':'ASTU yunivarsiitii saayinsii fi teeknooloojii irratti xiyyeeffatu kan Adaamaa keessatti argamu dha. Caasaan barnootaa isaa applied sciences, injinariingii, computing, architecture fi humanities walitti qaba.','astu.website':'Marsariitii yunivarsiitii ofiisaa <span>↗</span>','astu.collegeLabel':'IDDOO BARNOOTA KOO','astu.collegeTitle':'College of Electrical Engineering and Computing','astu.collegeIntro':'Kolleejjichi dameewwan sadii fi sagantaa Software Engineering kan CSE jala jiru qaba:','astu.cseFull':'Computer Science and Engineering (CSE)','astu.eceFull':'Electronics and Communication Engineering (ECE)','astu.epceFull':'Electrical Power and Control Engineering (EPCE)','astu.seFull':'Sagantaa Software Engineering kan CSE jala jiru','astu.explorerLabel':'IBSA TEKNOOLOOJII XIQQAA','astu.autoExplore':'Dameewwan qoradhu','astu.tabCse':'CSE','astu.tabEce':'ECE','astu.tabEpce':'EPCE','astu.tabSe':'Software Eng.','astu.goalsNote':'Barumsa yunivarsiitii + ijaarsa qabatamaa',
      'collab.index':'06 / HOJII WALOOF BANAA','collab.title':'Yaadni gaariin<br />waliin caalaatti <span class="gradient-text">miidhaga.</span>','collab.text':'Appilikeeshinoota weebii qabatamaa, meeshaalee barumsa AI fi pirojektoota rakkoo dhugaa hiikan ijaaruuf misoomsitoota, dizaayinaroota fi barattoota waliin wal qunnamuu nan barbaada.','collab.button':'Mari’achuu jalqabi <span>↗</span>','collab.topics':'WAA’EE KANAAN WALIN HOJJENNA','collab.topic1':'AI fi meeshaalee barumsaa <b>↗</b>','collab.topic2':'Appilikeeshinoota weebii <b>↗</b>','collab.topic3':'Pirojektoota barattootaa <b>↗</b>','collab.topic4':'Barumsa open-source <b>↗</b>',
      'contact.index':'07 / QUUNNAMTII','contact.title':'Wal haa qunnamnu<br/><span class="muted-heading">waan haaraa haa uum nu.</span>','contact.intro':'Yaada pirojektii qabdaa? Hojii waliin hojjechuu barbaaddaa? Yookaan waa’ee sooftiweerii fi AI haasa’uu barbaaddaa? Karaalee kanaan na qunnami.','contact.copy':'ID kooppii godhi','contact.languages':'AFAANOTA','contact.threeLanguages':'Afaanota sadii','contact.copied':'Discord ID kooppii ta’e','footer.note':'FEDHII QABAADHAA DIZAAYINII FI IJAARAME.','footer.top':'GARA GUBBAATTI DEEBI’I ↑','footer.bottom':'Sooftiweerii · AI · Rakkoo hiikuu',
      'dept.cse.title':'Computer Science &amp; Engineering','dept.cse.desc':'Programming, algorithms, data structures, software systems fi appilikeeshinoota sammuu qaban.','dept.ece.title':'Electronics &amp; Communication Engineering','dept.ece.desc':'Meeshaalee elektirooniksii, sirnoota qunnamtii, mallattoolee fi teeknooloojii walitti hidhaman.','dept.epce.title':'Electrical Power &amp; Control Engineering','dept.epce.desc':'Sirnoota anniisaa elektirikii, teeknooloojii humnaa, automation fi to’annoo.','dept.se.title':'Sagantaa Software Engineering','dept.se.desc':'Sagantaa CSE jala jiru kan ijaarsa, qorannoo, kunuunsa fi fooyya’iinsa sirnoota sooftiweerii irratti xiyyeeffatu.'
    },
    am: {
      'nav.about':'ስለ እኔ','nav.projects':'ፕሮጀክቶች','nav.stack':'የቴክኖሎጂ ክህሎቶች','nav.progress':'እድገት','nav.education':'ትምህርት','nav.connect':'ያግኙኝ','nav.collaborate':'አብረን እንስራ <span>↗</span>',
      'hero.eyebrow':'የኮምፒውተር ሳይንስ እና ኢንጂነሪንግ · ኢትዮጵያ','hero.kicker':'ሰላም፣ እኔ','hero.role':'የሶፍትዌር ገንቢ <span>&amp;</span> የAI ኢንጂነሪንግ ተማሪ','hero.description':'በአዳማ ሳይንስና ቴክኖሎጂ ዩኒቨርሲቲ የComputer Science &amp; Engineering ተማሪ ነኝ። ጠቃሚ የድር መተግበሪያዎችን መገንባት፣ AI ማጥናት እና በኮድ ችግር የመፍታት ችሎታዬን ማሻሻል እወዳለሁ።','hero.work':'ስራዎቼን ይመልከቱ <span>↘</span>','hero.contact':'ያግኙኝ <span>↗</span>','hero.alwaysLearning':'ሁልጊዜ እየተማርኩ','hero.build':'ገንባ','hero.purpose':'በዓላማ','hero.learn':'ተማር','hero.everyday':'በየቀኑ','hero.caption':'ከጉጉት ወደ ኮድ','hero.location':'አዳማ፣ ኢትዮጵያ','hero.scroll':'ለማየት ወደ ታች ይሂዱ <span class="scroll-arrow">↓</span>',
      'stats.projects':'በቀጥታ የሚሰሩ የድር ፕሮጀክቶች','stats.education':'የዩኒቨርሲቲ ተማሪ','stats.languages':'የድር ጣቢያ ቋንቋዎች','stats.note':'በግልጽ እየተማርኩ','stats.subnote':'እየገነባሁ፣ እየለማመድኩ፣ እያሻሻልኩ።',
      'about.index':'01 / ስለ እኔ','about.title':'ጉጉት ያለው አእምሮ።<br /><span class="muted-heading">የገንቢ አስተሳሰብ።</span>','about.intro':'የሶፍትዌር ኢንጂነሪንግ ከእውነተኛ የህይወት ፍላጎቶች ጋር በሚገናኝበት መስክ ፍላጎት አለኝ። አስተማማኝ ምርቶችን መንደፍ፣ መገንባት እና ማሻሻል የሚችል ኢንጂነር ለመሆን እያደግሁ ነው።','about.workLabel':'የስራ አቀራረቤ','about.workTitle':'መሠረቱን ተማር።<br />ጠቃሚ ነገር ገንባ።','about.workText':'የዩኒቨርሲቲ ትምህርቴን ከተግባራዊ ፕሮጀክቶች ጋር አመጣጥናለሁ። ስርዓት እንዴት እንደሚሰራ መረዳት፣ frontendን ከbackend ጋር ማገናኘት እና በሙከራ ማሻሻል እወዳለሁ።','about.tag1':'ጉጉት','about.tag2':'ቀጣይነት','about.tag3':'ተግባራዊ ትምህርት','about.directionLabel':'የአሁኑ አቅጣጫ','about.directionTitle':'ሶፍትዌር + AI','about.directionText':'የAI ቴክኖሎጂ ዲጂታል መሳሪያዎችን እንዴት ጠቃሚ እንደሚያደርግ እየተማርኩ የሶፍትዌር መሠረቴን እያጠናከርኩ ነው።','about.problemLabel':'ችግር መፍታት','about.problemTitle':'አስብ። ፍታ። አሻሽል።','about.problemText':'ከኮርስ ትምህርቴ በተጨማሪ በCodeforces እና LeetCode algorithms እና data structures እለማመዳለሁ።',
      'projects.index':'02 / የተመረጡ ስራዎች','projects.title':'በእውነተኛው ዓለም<br /><span class="muted-heading">ያሉ ፕሮጀክቶች።</span>','projects.intro':'እየገነባሁ እና እየተማርኩባቸው ያሉ ስራዎች። ቀጥታ የሚሰሩ ፕሮጀክቶችን ይክፈቱ ወይም የምንጭ ኮዱን ይመልከቱ።','projects.featured':'ዋና ፕሮጀክት','projects.deployed':'የተለቀቀ ፕሮጀክት','projects.pdfDesc':'በFlask የተሰራ የትምህርት መድረክ፤ ተማሪዎች የኮርስ ማስታወሻዎችን እና አማራጭ የጥያቄ PDF ይጭናሉ፣ ከዚያም ማብራሪያዎችን፣ መፍትሄዎችን፣ ማጠቃለያዎችን እና ጥያቄዎችን ይጠይቃሉ።','projects.liveProject':'ቀጥታ ፕሮጀክት','projects.guzoDesc':'በድር ላይ የተለቀቀ የፖርትፎሊዮ ፕሮጀክት። የአሁኑን ባህሪያት ለማየት ይጎብኙ።','projects.developing':'በልማት ላይ','projects.wip':'ሥራ በመካሄድ ላይ','projects.hrmsDesc':'ለሰራተኞች የውሂብ አስተዳደር እና ሪፖርት Java፣ JDBC እና MySQL የሚጠቀም በልማት ላይ ያለ ፕሮጀክት።','projects.privateSource':'ልማቱ በመካሄድ ላይ ነው · የምንጭ ኮድ አልታተመም','projects.sourceCode':'የምንጭ ኮድ','projects.repository':'የrepository ፕሮጀክት','projects.ecommerceDesc':'በGitHub ውስጥ ያለ የJava እና SQL ኢ-ኮሜርስ ፕሮጀክት። ኮዱን እና እድገቱን ለመከታተል repositoryውን ይመልከቱ።','projects.footer':'ተጨማሪ ኮድ፣ ሙከራ እና ትምህርት','projects.liveApp':'ቀጥታ መተግበሪያ ክፈት <span>↗</span>','projects.source':'የምንጭ ኮድ ይመልከቱ <span>↗</span>','projects.openProject':'ቀጥታ ፕሮጀክት ክፈት <span>↗</span>','projects.repositoryLink':'repository ይመልከቱ <span>↗</span>','projects.github':'GitHubን ይመልከቱ <span>↗</span>',
      'stack.index':'03 / የቴክኖሎጂ መሳሪያዎች','stack.title':'የቴክኒክ<br /><span class="muted-heading">መሳሪያ ሳጥኔ።</span>','stack.intro':'በኮርስ እና ፕሮጀክቶች የምጠቀምባቸው መሳሪያዎችና ጽንሰ-ሀሳቦች። ቴክኖሎጂዎቹን በአጠቃቀማቸው እለያለሁ።','stack.frontend':'Frontend','stack.frontendText':'ሰዎች የሚጠቀሙበትን የድር ገጽ እና ተሞክሮ መገንባት።','stack.backend':'Backend እና APIs','stack.backendText':'የመተግበሪያ ሎጂክ፣ የserver ልማት እና አገልግሎቶችን ማገናኘት።','stack.programming':'ፕሮግራሚንግ','stack.programmingText':'ለሶፍትዌር ልማት እና ችግር መፍታት የምለማመዳቸው ቋንቋዎች።','stack.databases':'የውሂብ ጎታዎች','stack.databasesText':'የተደራጀ ውሂብ እና የመተግበሪያ ማከማቻ ጋር መስራት።','stack.ai':'AI እና መረጃ ማግኛ','stack.aiText':'በምንጭ መረጃ ላይ የተመሰረቱ AI መተግበሪያዎችን መገንባት መማር።','stack.tools':'መሳሪያዎች እና መሠረቶች','stack.toolsText':'የዕለት ተዕለት የልማት መሳሪያዎች እና የኮምፒውተር ሳይንስ መሠረቶች።','stack.note':'እነዚህን ቴክኖሎጂዎች በፕሮጀክቶች ወይም በትምህርት ተጠቅሜባቸዋለሁ። ልምዴን እያጠናከርኩ ነው።',
      'progress.index':'04 / የመማር እድገት','progress.title':'ልምምድ እድገትን<br /><span class="muted-heading">ያመጣል።</span>','progress.intro':'ችግር መፍታትን ለመለማመድ፣ መሠረቶችን ለማጠናከር እና የምማረውን ለመከታተል የኮድ መድረኮችን እጠቀማለሁ።','progress.cfFocus':'የአልጎርይዝም አስተሳሰብ እና ቀጣይነት','progress.streak':'ከፍተኛ ተከታታይ ቀናት','progress.rank':'የአሁኑ ደረጃ','progress.unrated':'ደረጃ አልተሰጠም','progress.practice':'የልምምድ ትኩረት','progress.problemSolving':'ችግር መፍታት','progress.lcFocus':'Data structures እና algorithms','progress.language':'የፕሮፋይል ቋንቋ','progress.learning':'የመማር መንገድ','progress.githubText':'የምንጭ ኮድ፣ ሙከራዎች እና እየሰራሁባቸው ያሉ ፕሮጀክቶች።','progress.note':'የቅርብ ጊዜ ልምምድን ለማየት ፕሮፋይሉን ይክፈቱ።','progress.cfLink':'Codeforces ፕሮፋይል ይመልከቱ <span>↗</span>','progress.lcLink':'LeetCode ፕሮፋይል ይመልከቱ <span>↗</span>','progress.repoLink':'Repositories ይመልከቱ <span>↗</span>',
      'journey.index':'05 / ትምህርት እና አቅጣጫ','journey.academic':'የአሁኑ የትምህርት ጉዞ','journey.focus':'የምሰራበት ግብ','journey.goal1':'የAI ኢንጂነር መሆን','journey.goal1Text':'በAI እና በብልህ ስርዓቶች ጠንካራ መሠረት መገንባት።','journey.goal2':'እንደ ሶፍትዌር ኢንጂነር ማደግ','journey.goal2Text':'ከfrontend እስከ backend ድረስ አስተማማኝ ሶፍትዌር መንደፍ፣ ማሳደግ እና ማቅረብ።','journey.goal3':'በመገንባት መማርን መቀጠል','journey.goal3Text':'የዩኒቨርሲቲ ቲዎሪን ከተግባራዊ ፕሮጀክቶች እና የቡድን ስራ ጋር ማገናኘት።',
      'astu.index':'05 / ዩኒቨርሲቲ እና ትምህርት','astu.title':'በASTU እየተማርኩ።<br /><span class="muted-heading">ቀጣዩን እየገነባሁ።</span>','astu.intro':'የትምህርት ጉዞዬ በአዳማ ሳይንስና ቴክኖሎጂ ዩኒቨርሲቲ ነው። Computer Science &amp; Engineering እየተማርኩ በክፍል ውስጥ የተማርኩትን ከተግባራዊ የሶፍትዌር ፕሮጀክቶች ጋር አገናኛለሁ።','astu.artCaption':'ሳይንስ · ኢንጂነሪንግ · ፈጠራ','astu.userPhoto':'የካምፓስ ፎቶ','astu.academicLabel':'ዩኒቨርሲቲዬ','astu.location':'አዳማ፣ ኢትዮጵያ','astu.summary':'ASTU በአዳማ የሚገኝ በሳይንስና ቴክኖሎጂ ላይ ያተኮረ ዩኒቨርሲቲ ነው። የትምህርት መዋቅሩ የተግባር ሳይንስ፣ ኢንጂነሪንግ፣ ኮምፒውቲንግ፣ አርክቴክቸር እና ሰብአዊ ሳይንሶችን ያካትታል።','astu.website':'የዩኒቨርሲቲው ይፋዊ ድር ጣቢያ <span>↗</span>','astu.collegeLabel':'የትምህርት መስኬ','astu.collegeTitle':'College of Electrical Engineering and Computing','astu.collegeIntro':'ኮሌጁ ሶስት ዲፓርትመንቶችን እና በCSE ስር ያለ የSoftware Engineering ፕሮግራምን ያካትታል፦','astu.cseFull':'Computer Science and Engineering (CSE)','astu.eceFull':'Electronics and Communication Engineering (ECE)','astu.epceFull':'Electrical Power and Control Engineering (EPCE)','astu.seFull':'በCSE ስር ያለ የSoftware Engineering ፕሮግራም','astu.explorerLabel':'አጭር የቴክኖሎጂ መመሪያ','astu.autoExplore':'መስኮቹን ይመርምሩ','astu.tabCse':'CSE','astu.tabEce':'ECE','astu.tabEpce':'EPCE','astu.tabSe':'Software Eng.','astu.goalsNote':'የዩኒቨርሲቲ ትምህርት + ተግባራዊ ግንባታ',
      'collab.index':'06 / ለትብብር ዝግጁ','collab.title':'ጥሩ ሀሳቦች<br />በአንድነት <span class="gradient-text">ይሻላሉ።</span>','collab.text':'ተግባራዊ የድር መተግበሪያዎችን፣ በAI የሚሰሩ የትምህርት መሳሪያዎችን እና እውነተኛ ችግሮችን የሚፈቱ ፕሮጀክቶችን ለመገንባት ከገንቢዎች፣ ዲዛይነሮች እና ተማሪዎች ጋር መገናኘት እፈልጋለሁ።','collab.button':'ውይይት ጀምር <span>↗</span>','collab.topics':'አብረን የምንሰራባቸው','collab.topic1':'AI እና የትምህርት መሳሪያዎች <b>↗</b>','collab.topic2':'የድር መተግበሪያዎች <b>↗</b>','collab.topic3':'በተማሪዎች የሚመሩ ፕሮጀክቶች <b>↗</b>','collab.topic4':'የopen-source ትምህርት <b>↗</b>',
      'contact.index':'07 / አድራሻ','contact.title':'እንገናኝ<br/><span class="muted-heading">አዲስ ነገር እንፍጠር።</span>','contact.intro':'የፕሮጀክት ሀሳብ አለዎት? በትብብር መስራት ይፈልጋሉ? ወይም ስለ ሶፍትዌር እና AI መወያየት ይፈልጋሉ? በእነዚህ መንገዶች ያግኙኝ።','contact.copy':'ID ቅዳ','contact.languages':'ቋንቋዎች','contact.threeLanguages':'ሶስት ቋንቋዎች','contact.copied':'Discord ID ተቀድቷል','footer.note':'በጉጉት የተነደፈ እና የተገነባ።','footer.top':'ወደ ላይ ተመለስ ↑','footer.bottom':'ሶፍትዌር · AI · ችግር መፍታት',
      'dept.cse.title':'Computer Science &amp; Engineering','dept.cse.desc':'ፕሮግራሚንግ፣ algorithms፣ data structures፣ የሶፍትዌር ስርዓቶች እና ብልህ መተግበሪያዎች።','dept.ece.title':'Electronics &amp; Communication Engineering','dept.ece.desc':'የኤሌክትሮኒክስ መሳሪያዎች፣ የግንኙነት ስርዓቶች፣ ሲግናሎች እና የተገናኙ ቴክኖሎጂዎች።','dept.epce.title':'Electrical Power &amp; Control Engineering','dept.epce.desc':'የኤሌክትሪክ ኃይል ስርዓቶች፣ የኃይል ቴክኖሎጂዎች፣ አውቶሜሽን እና ቁጥጥር።','dept.se.title':'የSoftware Engineering ፕሮግራም','dept.se.desc':'በCSE ስር ያለ ፕሮግራም፤ የሶፍትዌር ስርዓቶችን በመገንባት፣ በመፈተሽ፣ በመጠበቅ እና በማሻሻል ላይ ያተኩራል።'
    }
  };

  const departmentInfo = {
    cse: { title: 'dept.cse.title', desc: 'dept.cse.desc', symbol: '{ }', progress: '25%' },
    ece: { title: 'dept.ece.title', desc: 'dept.ece.desc', symbol: '∿', progress: '50%' },
    epce: { title: 'dept.epce.title', desc: 'dept.epce.desc', symbol: 'ϟ', progress: '75%' },
    se: { title: 'dept.se.title', desc: 'dept.se.desc', symbol: '</>', progress: '100%' }
  };

  const languageSelect = document.getElementById('languageSelect');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  let currentLanguage = 'en';

  function applyLanguage(language) {
    currentLanguage = translations[language] ? language : 'en';
    const pack = translations[currentLanguage];
    document.documentElement.lang = currentLanguage === 'om' ? 'om' : currentLanguage;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      if (pack[key] !== undefined) element.textContent = pack[key].replaceAll('&amp;', '&');
    });
    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const key = element.getAttribute('data-i18n-html');
      if (pack[key] !== undefined) element.innerHTML = pack[key];
    });
    if (languageSelect) languageSelect.value = currentLanguage;
    try { localStorage.setItem('endrias-portfolio-language', currentLanguage); } catch (_) {}
  }

  let currentTheme = 'dark';
  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.body.dataset.theme = currentTheme;
    if (themeIcon) themeIcon.textContent = currentTheme === 'dark' ? '☼' : '☾';
    if (themeToggle) {
      const label = currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.title = label;
    }
    try { localStorage.setItem('endrias-portfolio-theme', currentTheme); } catch (_) {}
  }

  try {
    const savedLanguage = localStorage.getItem('endrias-portfolio-language');
    const savedTheme = localStorage.getItem('endrias-portfolio-theme');
    if (savedLanguage && translations[savedLanguage]) currentLanguage = savedLanguage;
    if (savedTheme) currentTheme = savedTheme;
  } catch (_) {}
  applyLanguage(currentLanguage);
  applyTheme(currentTheme);
  if (languageSelect) languageSelect.addEventListener('change', (event) => {
    applyLanguage(event.target.value);
    updateDepartment(activeDepartment, false);
  });
  if (themeToggle) themeToggle.addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));

  // Responsive navigation.
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Reveal sections as the visitor scrolls.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // A small department explainer: visitors can click a department or let it rotate.
  let activeDepartment = 'cse';
  const deptTitle = document.getElementById('astuDeptTitle');
  const deptDescription = document.getElementById('astuDeptDescription');
  const deptSymbol = document.getElementById('astuDeptSymbol');
  const deptProgress = document.getElementById('astuDeptProgress');
  const deptTabs = Array.from(document.querySelectorAll('.astu-dept-tab'));
  function updateDepartment(key, animate = true) {
    const item = departmentInfo[key] || departmentInfo.cse;
    activeDepartment = key in departmentInfo ? key : 'cse';
    const pack = translations[currentLanguage] || translations.en;
    if (deptTitle) deptTitle.innerHTML = pack[item.title] || translations.en[item.title];
    if (deptDescription) deptDescription.textContent = pack[item.desc] || translations.en[item.desc];
    if (deptSymbol) deptSymbol.textContent = item.symbol;
    if (deptProgress) deptProgress.style.width = item.progress;
    if (deptTitle && animate) {
      const info = deptTitle.closest('.astu-dept-info');
      if (info) { info.classList.remove('is-changing'); void info.offsetWidth; info.classList.add('is-changing'); }
    }
    deptTabs.forEach((tab) => {
      const selected = tab.dataset.dept === activeDepartment;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
  }
  deptTabs.forEach((tab) => tab.addEventListener('click', () => {
    updateDepartment(tab.dataset.dept);
    restartDepartmentRotation();
  }));
  let deptRotationTimer;
  function restartDepartmentRotation() {
    window.clearInterval(deptRotationTimer);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    deptRotationTimer = window.setInterval(() => {
      const keys = Object.keys(departmentInfo);
      const next = (keys.indexOf(activeDepartment) + 1) % keys.length;
      updateDepartment(keys[next]);
    }, 6500);
  }
  updateDepartment('cse', false);
  restartDepartmentRotation();
  const deptExplorer = document.querySelector('.astu-explorer-card');
  if (deptExplorer) {
    deptExplorer.addEventListener('mouseenter', () => window.clearInterval(deptRotationTimer));
    deptExplorer.addEventListener('mouseleave', restartDepartmentRotation);
    deptExplorer.addEventListener('focusin', () => window.clearInterval(deptRotationTimer));
    deptExplorer.addEventListener('focusout', restartDepartmentRotation);
  }

  // If the remote ASTU emblem cannot load, keep a clean ASTU fallback mark.
  document.querySelectorAll('.astu-logo').forEach((img) => {
    const wrap = img.closest('.astu-logo-wrap');
    const markLoaded = () => wrap && wrap.classList.add('logo-loaded');
    img.addEventListener('load', markLoaded);
    if (img.complete && img.naturalWidth > 0) markLoaded();
  });

  // Discord copy interaction with a visible status message.
  const copyButton = document.getElementById('copyDiscord');
  const copyLabel = document.getElementById('discordCopyLabel');
  const toast = document.getElementById('toast');
  let toastTimer;
  if (copyButton && copyLabel && toast) {
    copyButton.addEventListener('click', async () => {
      const value = copyButton.dataset.copy || 'kiyu84';
      try {
        await navigator.clipboard.writeText(value);
        copyLabel.textContent = currentLanguage === 'am' ? 'ተቀድቷል!' : (currentLanguage === 'om' ? 'Koppii ta’e!' : 'Copied!');
        toast.textContent = currentLanguage === 'am' ? 'Discord ID ተቀድቷል: ' + value : (currentLanguage === 'om' ? 'Discord ID kooppii ta’e: ' + value : 'Discord ID copied: ' + value);
      } catch (error) {
        copyLabel.textContent = value;
        toast.textContent = 'Discord ID: ' + value;
      }
      toast.classList.add('show');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove('show');
        copyLabel.textContent = translations[currentLanguage]['contact.copy'];
      }, 2400);
    });
  }
})();
