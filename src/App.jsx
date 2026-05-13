import { useState, useRef, useEffect } from "react";

// ══════════════════════════════════════════════════════════════════════════
//  CURRICULUM
// ══════════════════════════════════════════════════════════════════════════
const CUR = {
  "Class 1":  {icon:"①",col:"#c084fc",sub:{
    "English":    {book:"New Oxford Primary English 1",   ch:["Alphabet & Phonics","Simple Words","My Family","Animals","Colors & Shapes","Numbers 1–10","My School","Good Habits","Seasons","Simple Sentences"]},
    "Urdu":       {book:"Ibtidai Urdu 1",                 ch:["Haroof-e-Tahajji","Harakaat","Milana Likhna","Meri Maa","Mere Dost","Janawar","Rang","Ginti","Mausam","Choti Kahaniyan"]},
    "Mathematics":{book:"Maths Wise 1",                   ch:["Numbers 1–10","Number Names","Addition","Subtraction","Shapes","Measurement","Patterns","Money","Time","Graphs"]},
  }},
  "Class 2":  {icon:"②",col:"#f472b6",sub:{
    "English":    {book:"New Oxford Primary English 2",   ch:["Reading & Comprehension","Nouns","Verbs","Adjectives","Simple Stories","My Neighbourhood","Food & Health","Festivals","Transport","Creative Writing"]},
    "Urdu":       {book:"Ibtidai Urdu 2",                 ch:["Murakab Alfaaz","Jumle Banana","Kahani","Nazm","Meri Pasand","Sabziyan aur Phal","Pakistan","Hamare Hero","Qudrat","Imlaa"]},
    "Mathematics":{book:"Maths Wise 2",                   ch:["Numbers to 100","2-digit Addition","2-digit Subtraction","Multiplication","Division","Fractions","Geometry","Measurement","Time","Data Handling"]},
  }},
  "Class 3":  {icon:"③",col:"#fb923c",sub:{
    "English":    {book:"New Oxford Primary English 3",   ch:["Parts of Speech","Present Tense","Past Tense","Comprehension","Letter Writing","Story Writing","Punctuation","Dictionary Skills","Poems","Grammar Revision"]},
    "Urdu":       {book:"Ibtidai Urdu 3",                 ch:["Isam","Fail","Sifat","Muhavare","Qawaid","Kahaniyan","Nazmen","Inshaa","Khutoot","Imlaa"]},
    "Mathematics":{book:"Maths Wise 3",                   ch:["Numbers to 1000","4-digit Addition","4-digit Subtraction","Multiplication Tables","Long Division","Fractions","Decimals","Perimeter & Area","Time & Calendar","Data & Graphs"]},
    "General Science":{book:"Oxford Primary Science 3",  ch:["Living Things","Plants","Animals","Human Body","Water","Air","Weather","Materials","Forces","Earth & Space"]},
  }},
  "Class 4":  {icon:"④",col:"#facc15",sub:{
    "English":    {book:"New Oxford Primary English 4",   ch:["All Tenses","Passive Voice","Comprehension","Formal Letters","Paragraphs","Reported Speech","Synonyms & Antonyms","Idioms","Reading Skills","Creative Writing"]},
    "Urdu":       {book:"Ibtidai Urdu 4",                 ch:["Tarkeebi Jumla","Misralay aur Sher","Afsana","Sawaneh Umri","Muhavare","Qawaid Tafseeli","Inshaa Nigari","Khutoot","Nasr aur Nazm","Imlaa"]},
    "Mathematics":{book:"Maths Wise 4",                   ch:["Large Numbers","HCF & LCM","Fractions","Decimals","Percentage","Ratio","Geometry & Angles","Perimeter & Area","Volume","Statistics"]},
    "General Science":{book:"Oxford Primary Science 4",  ch:["Cells","Ecosystems","Food Chains","Human Body Systems","Rocks & Minerals","Simple Machines","Electricity","Magnetism","Solar System","Environment"]},
    "Social Studies":{book:"Oxford Social Studies 4",    ch:["My Country Pakistan","Provinces","Major Cities","Rivers & Mountains","Crops & Industries","Transport","Famous Personalities","Neighboring Countries","Festivals","Constitution"]},
  }},
  "Class 5":  {icon:"⑤",col:"#4ade80",sub:{
    "English":    {book:"New Oxford Primary English 5",   ch:["Advanced Tenses","Modal Verbs","Conditionals","Comprehension","Essay Writing","Letters","Clauses","Punctuation","Vocabulary","Précis Writing"]},
    "Urdu":       {book:"Ibtidai Urdu 5",                 ch:["Jadeed Nasr","Shayari Fahm","Mukammal Qawaid","Sawaneh Nigari","Maqala Nigari","Kahani Nigari","Sarkari Khat","Muhavare","Lughat Sazi","Imlaa"]},
    "Mathematics":{book:"Maths Wise 5",                   ch:["Number Operations","Fractions Advanced","Ratio & Proportion","Percentage","Algebra Intro","Geometry","Area & Volume","Statistics","Time & Speed","Problem Solving"]},
    "General Science":{book:"Oxford Primary Science 5",  ch:["Cell Structure","Photosynthesis","Digestive System","Circulatory System","Respiratory System","Nervous System","Genetics","Chemical Changes","Forces & Motion","Energy"]},
    "Social Studies":{book:"Oxford Social Studies 5",    ch:["Pakistan Geography","Climate Zones","Agriculture","Industry","Trade","Democracy","Human Rights","World Organizations","Asian Countries","Global Issues"]},
  }},
  "Class 6":  {icon:"⑥",col:"#22d3ee",sub:{
    "English":    {book:"Oxford Progressive English 6",   ch:["Reading & Comprehension","Parts of Speech","All Tenses","Active & Passive Voice","Direct & Indirect Speech","Letter Writing","Essay Types","Precis Writing","Synonyms & Antonyms","Vocabulary"]},
    "Urdu":       {book:"Urdu Lazmi 6",                   ch:["Nasr Parichay","Nazm Fahmi","Qawaid","Muhavare","Zarb ul Misal","Inshaa","Khat Nigari","Tashreeh","Lughat","Imlaa"]},
    "Mathematics":{book:"New Countdown Mathematics 6",   ch:["Whole Numbers","Factors & Multiples","Integers","Fractions","Decimals","Ratio & Rate","Percentage","Algebra Intro","Geometry","Statistics"]},
    "General Science":{book:"Punjab Textbook Science 6", ch:["Introduction to Science","Living Things","Cell — Unit of Life","Tissues & Organs","Photosynthesis","Respiration","Nutrition","Water","Air & Atmosphere","Environment"]},
    "Social Studies":{book:"Punjab Textbook Social Studies 6",ch:["Globe & Maps","Pakistan Land & People","Physical Features","Climate","Vegetation","Agriculture","Industries","Transport","History of Pakistan","Civics"]},
    "Islamiat":   {book:"Islamiat Lazmi 6",               ch:["Surah with Translation","Hadith Sharif","Seerat-un-Nabi ﷺ","Arkan-e-Islam","Wuzu & Namaz","Tawheed","Risalat","Akhirat","Islamic History","Islamic Ethics"]},
  }},
  "Class 7":  {icon:"⑦",col:"#818cf8",sub:{
    "English":    {book:"Oxford Progressive English 7",   ch:["Comprehension","Nouns & Pronouns","Verbs Advanced","Modals & Auxiliaries","Conditionals","Punctuation","Paragraph Writing","Descriptive Essay","Formal Letters","Story Writing"]},
    "Urdu":       {book:"Urdu Lazmi 7",                   ch:["Sabaq Nasr","Nazm Tashreeh","Maqala Nigari","Sawaneh Umri","Qissah Nigari","Muhavare","Qawaid Tafseeli","Khat","Imlaa","Adab Fahmi"]},
    "Mathematics":{book:"New Countdown Mathematics 7",   ch:["Sets","Rational Numbers","Exponents","Algebraic Expressions","Linear Equations","Lines & Angles","Triangles","Quadrilaterals","Perimeter & Area","Statistics"]},
    "General Science":{book:"Punjab Textbook Science 7", ch:["Scientific Method","Cell Biology","Microorganisms","Nutrition in Plants","Nutrition in Animals","Transport in Living Things","Respiration","Reproduction","Heredity","Environment"]},
    "Social Studies":{book:"Punjab Textbook Social Studies 7",ch:["World Geography","Continents","Oceans & Seas","Climate Regions","Natural Resources","Population","Major Civilizations","World Religions","International Organizations","Global Issues"]},
    "Islamiat":   {book:"Islamiat Lazmi 7",               ch:["Quran Tafseer","Hadith","Seerat Madani Period","Khulafa-e-Rashideen","Fiqh","Tawheed","Akhlaq","Islamic History","Muslim Scientists","Islam & Modern World"]},
  }},
  "Class 8":  {icon:"⑧",col:"#c084fc",sub:{
    "English":    {book:"Oxford Progressive English 8",   ch:["Advanced Comprehension","All Tenses","Voice","Reported Speech","Phrasal Verbs","Essay Types","Report Writing","Debate","Letters & Applications","Poetry"]},
    "Urdu":       {book:"Urdu Lazmi 8",                   ch:["Inshaa Advanced","Sabaq Fahmi","Tarjuma","Qawaid Advanced","Afsana Nigari","Sawaneh Umri","Khutoot","Muhavare","Zarb ul Amsal","Shabdkosh"]},
    "Mathematics":{book:"New Countdown Mathematics 8",   ch:["Real Numbers","Squares & Roots","Cubes & Roots","Polynomials","Simultaneous Equations","Matrices","Congruence","Pythagoras Theorem","Surface Area & Volume","Probability"]},
    "General Science":{book:"Punjab Textbook Science 8", ch:["Matter & States","Atoms & Molecules","Chemical Reactions","Acids Bases Salts","Metals & Non-Metals","Motion & Forces","Energy","Sound","Light","Universe & Space"]},
    "Social Studies":{book:"Punjab Textbook Social Studies 8",ch:["Constitutional History","Government Structure","Fundamental Rights","Provincial System","Foreign Policy","Economy","Agriculture & Industry","Natural Resources","Neighboring Countries","Current Issues"]},
    "Islamiat":   {book:"Islamiat Lazmi 8",               ch:["Selected Surahs","Hadith on Akhlaq","Seerat Ghazwaat","Islamic Law","Zakat & Hajj","Islamic Economics","Muslim Civilization","Women in Islam","Islam & Science","Contemporary Issues"]},
  }},
  "Class 9":  {icon:"⑨",col:"#f87171",sub:{
    "English":    {book:"Punjab Board English 9",         ch:["The Saviour of Mankind","Pakistanis The Nation","Media & Its Impact","All Is Not Lost","Quaid's Vision","Hunger & Poverty","Drug Addiction","Tenses Grammar","Comprehension & Précis","Composition & Letters"]},
    "Urdu":       {book:"Urdu Lazmi 9",                   ch:["Hamara Pyara Watan","Ilm aur Hunar","Mehnat ki Azmat","Maa ka Dil","Sehat aur Ghiza","Urdu Zaban","Adab ki Ahmiyat","Qawaid Nasar","Qawaid Nazm","Imlaa wa Inshaa"]},
    "Mathematics":{book:"Punjab Textbook Mathematics 9", ch:["Matrices & Determinants","Real & Complex Numbers","Logarithms","Algebraic Expressions","Factorization","Algebraic Manipulation","Linear Equations","Linear Inequalities","Coordinate Geometry","Practical Geometry"]},
    "Physics":    {book:"Punjab Textbook Physics 9",      ch:["Physical Quantities & Measurement","Kinematics","Dynamics","Turning Effect of Forces","Gravitation","Work & Energy","Properties of Matter","Thermal Properties","Transfer of Heat","Practical Skills"]},
    "Chemistry":  {book:"Punjab Textbook Chemistry 9",   ch:["Fundamentals of Chemistry","Structure of Atoms","Periodic Table","Structure of Molecules","Physical States of Matter","Solutions","Electrochemistry","Chemical Reactivity","Numericals","Revision & MCQs"]},
    "Biology":    {book:"Punjab Textbook Biology 9",      ch:["Introduction to Biology","Biological Problem","Biodiversity","Cells & Cell Cycle","Cell Division","Enzymes","Bioenergetics","Nutrition","Transport","Gaseous Exchange"]},
    "Computer Science":{book:"Punjab Textbook CS 9",     ch:["Introduction to Computer","Information & Communication","Number Systems","Boolean Algebra","Operating Systems","Word Processing","Spreadsheets","Presentation","Internet & Email","Ethics in Computing"]},
    "Islamiat":   {book:"Islamiat Lazmi 9",               ch:["Quran Ayaat Tafseer","10 Selected Hadith","Seerat-un-Nabi ﷺ","Khulafa-e-Rashideen","Quran aur Science","Islamic Social System","Islamic Economic System","Human Rights in Islam","Contemporary Challenges","Pakistan & Islam"]},
    "Pakistan Studies":{book:"Punjab Textbook Pak Studies 9",ch:["Land & Environment","Climate","Natural Resources","Agriculture","Minerals & Power","Industry","Transport & Communication","Trade & Commerce","Population","History 1940–47"]},
  }},
  "Class 10": {icon:"⑩",col:"#fb923c",sub:{
    "English":    {book:"Punjab Board English 10",        ch:["Teach the Children","Try Again","Leisure","Perseverance","Books","A Nation's Strength","My Country","Television","Pollution","Grammar & Composition"]},
    "Urdu":       {book:"Urdu Lazmi 10",                  ch:["Nazm: Hamd & Naat","Quaid aur Iqbal","Pakistan ki Tadmeer","Afsana","Maktoob Nigari","Maqala","Inshaa","Qawaid Advanced","Tarjuma","Final Revision"]},
    "Mathematics":{book:"Punjab Textbook Mathematics 10",ch:["Quadratic Equations","Theory of Quadratic Equations","Variations","Partial Fractions","Sets & Functions","Basic Statistics","Trigonometry","Projection of a Side","Chords of a Circle","Tangent to a Circle"]},
    "Physics":    {book:"Punjab Textbook Physics 10",     ch:["Simple Harmonic Motion","Sound","Geometrical Optics","Electrostatics","Current Electricity","Electromagnetism","Basic Electronics","Information & Communication","Atomic & Nuclear Physics","Revision & Numericals"]},
    "Chemistry":  {book:"Punjab Textbook Chemistry 10",  ch:["Chemical Equilibrium","Acids Bases & Salts","Organic Chemistry","Hydrocarbons","Biochemistry","Atmosphere","Water","Chemical Industry","Environmental Chemistry","Numericals & Revision"]},
    "Biology":    {book:"Punjab Textbook Biology 10",     ch:["Gaseous Exchange","Homeostasis","Coordination & Control","Support & Movement","Reproduction","Man & His Environment","Inheritance","Man & Microbes","Pharmacology","Biotechnology"]},
    "Computer Science":{book:"Punjab Textbook CS 10",    ch:["Problem Solving","Algorithm Design","Programming in C++","Conditional Statements","Loops","Arrays","Functions","Database Concepts","SQL Intro","Project & Revision"]},
    "Pakistan Studies":{book:"Punjab Textbook Pak Studies 10",ch:["Pakistan 1947–58","Ayub Era","Separation of East Pakistan","Bhutto Era","Zia-ul-Haq Era","Democratic Restoration","Economic Development","Foreign Policy","Social Development","National Integration"]},
  }},
  "Class 11": {icon:"⑪",col:"#a78bfa",sub:{
    "English":    {book:"Intermediate English Part-I",    ch:["Three Days to See","Using the Scientific Method","Media and Its Impact","Quaid's Vision","All Is Not Lost","Drug Addiction","Humility","Persecution","Into the Wild","Writing Skills"]},
    "Urdu":       {book:"Urdu Lazmi FSc Part-I",          ch:["Inshaa Nigari Types","Nasr Fahmi","Nazm Tashreeh","Muhavare aur Zarb","Sawaneh Nigari","Maqalat","Khat Nigari","Tarjuma","Qawaid Tafseeli","Exam Pattern"]},
    "Mathematics":{book:"Punjab Textbook Mathematics 11", ch:["Number Systems","Sets Functions & Groups","Matrices & Determinants","Quadratic Equations","Partial Fractions","Sequences & Series","Permutation & Combination","Mathematical Induction","Binomial Theorem","Trigonometric Functions"]},
    "Physics":    {book:"Punjab Textbook Physics 11",     ch:["Measurements","Vectors & Equilibrium","Motion & Force","Work & Energy","Circular Motion","Fluid Dynamics","Oscillations","Waves","Physical Optics","Optical Instruments"]},
    "Chemistry":  {book:"Punjab Textbook Chemistry 11",  ch:["Stoichiometry","Atomic Structure","Gases","Liquids & Solids","Chemical Bonding","Thermochemistry","Electrochemistry","Reaction Kinetics","Industrial Chemistry","Organic Chemistry"]},
    "Biology":    {book:"Punjab Textbook Biology 11",     ch:["Cell Biology","Biological Molecules","Enzymes","Bioenergetics","Nutrition","Gaseous Exchange","Transport","Thermoregulation","Homeostasis","Support & Movement"]},
    "Computer Science":{book:"Punjab Textbook CS 11",    ch:["Data Types & Variables","Operators","Control Structures","Functions","Arrays & Strings","Pointers","Structures","File Handling","OOP Intro","Problem Solving"]},
    "Economics":  {book:"Intermediate Economics Part-I", ch:["Basic Concepts","Demand","Supply","Market Equilibrium","Elasticity","Consumer Theory","Production","Cost Analysis","Market Structures","National Income"]},
    "Islamiat":   {book:"Islamiat Lazmi FSc Part-I",      ch:["Quran Selected Surahs","20 Selected Hadith","Seerat Comprehensive","Islamic Jurisprudence","Islamic Economic System","Islamic Political System","Social Ethics","Islamic Education","Contemporary Issues","Pakistan & Islam"]},
  }},
  "Class 12": {icon:"⑫",col:"#34d399",sub:{
    "English":    {book:"Intermediate English Part-II",   ch:["A Busy Day","Road Safety","Population Explosion","Girls Education","Technology","Sports & Health","Global Warming","Democracy","Pakistan","Final Exam Prep"]},
    "Urdu":       {book:"Urdu Lazmi FSc Part-II",         ch:["Iqbal ki Shayari","Manto ka Afsana","Classical Urdu Nasr","Comprehensive Qawaid","Tarjuma Advanced","Research Maqala","Comprehensive Inshaa","Mazameen","Akhbar Nigari","Board Exam Prep"]},
    "Mathematics":{book:"Punjab Textbook Mathematics 12", ch:["Functions & Limits","Differentiation","Integration","Analytic Geometry","Linear Programming","Conic Sections","Vectors","Revision Part-I","Revision Part-II","Past Papers"]},
    "Physics":    {book:"Punjab Textbook Physics 12",     ch:["Electrostatics","Current Electricity","Electromagnetism","Electromagnetic Induction","Alternating Current","Physics of Solids","Electronics","Dawn of Modern Physics","Atomic Spectra","Nuclear Physics"]},
    "Chemistry":  {book:"Punjab Textbook Chemistry 12",  ch:["Periodic Table","s-Block Elements","p-Block Elements","Transition Metals","Organic Principles","Hydrocarbons","Alkyl Halides","Alcohols Phenols Ethers","Aldehydes & Ketones","Carboxylic Acids"]},
    "Biology":    {book:"Punjab Textbook Biology 12",     ch:["Reproduction","Inheritance","Man & His Environment","Evolution","Kingdom Plantae","Kingdom Animalia","Microbes","Biotechnology","Man & Disease","Pharmacology"]},
    "Computer Science":{book:"Punjab Textbook CS 12",    ch:["Data Structures","Stacks & Queues","Linked Lists","Trees & Graphs","Sorting Algorithms","Searching Algorithms","Database Design","Normalization","SQL Advanced","Final Project"]},
    "Economics":  {book:"Intermediate Economics Part-II",ch:["International Trade","Balance of Payments","Exchange Rates","Public Finance","Money & Banking","Monetary Policy","Fiscal Policy","Economic Development","Pakistan Economy","Global Economy"]},
  }},
  "University": {icon:"🎓",col:"#fbbf24",sub:{
    "Calculus":   {book:"Thomas' Calculus",               ch:["Limits & Continuity","Derivatives","Applications of Derivatives","Integrals","Applications of Integration","Integration Techniques","Sequences & Series","Multivariable Calculus","Vector Calculus","Differential Equations"]},
    "Data Structures":{book:"CLRS / Goodrich",            ch:["Arrays & Linked Lists","Stacks & Queues","Trees","Binary Search Trees","Heaps","Hash Tables","Graphs","BFS & DFS","Sorting Algorithms","Dynamic Programming"]},
    "OOP":        {book:"Deitel / Stroustrup",            ch:["Classes & Objects","Constructors","Inheritance","Polymorphism","Encapsulation","Abstract Classes","Interfaces","Exception Handling","Templates","Design Patterns"]},
    "Database Systems":{book:"Ramakrishnan / Elmasri",    ch:["ER Model","Relational Model","SQL Basics","Advanced SQL","Normalization","Transactions","Concurrency Control","Recovery","Query Optimization","NoSQL"]},
    "Statistics": {book:"Walpole / Montgomery",           ch:["Probability Basics","Random Variables","Distributions","Normal Distribution","Sampling","Estimation","Hypothesis Testing","Regression","ANOVA","Bayesian Statistics"]},
    "Discrete Mathematics":{book:"Rosen / Epp",          ch:["Logic & Proofs","Sets & Relations","Functions","Algorithms","Number Theory","Induction","Counting","Probability","Graphs","Trees"]},
    "Accounting": {book:"Horngren / Warren",              ch:["Intro to Accounting","Journal Entries","Ledger","Trial Balance","Financial Statements","Adjusting Entries","Closing Entries","Cash Flow","Ratio Analysis","Cost Accounting"]},
  }},
};

const CLASSES = Object.keys(CUR);

const SEC_TYPES = [
  {id:"mcq",   label:"Multiple Choice Questions", short:"MCQs",       marks:1,  icon:"◉"},
  {id:"tf",    label:"True / False",               short:"True/False", marks:1,  icon:"⊠"},
  {id:"fill",  label:"Fill in the Blanks",         short:"Fill Blanks",marks:1,  icon:"＿"},
  {id:"match", label:"Match the Column",           short:"Match Col",  marks:1,  icon:"↔"},
  {id:"def",   label:"Definitions / Key Terms",    short:"Definitions",marks:2,  icon:"📖"},
  {id:"short", label:"Short Questions",            short:"Short Qs",   marks:2,  icon:"✎"},
  {id:"num",   label:"Numericals",                 short:"Numericals", marks:5,  icon:"∑"},
  {id:"long",  label:"Long Questions",             short:"Long Qs",    marks:5,  icon:"≡"},
  {id:"essay", label:"Essay / Comprehension",      short:"Essay",      marks:10, icon:"✦"},
];

const DIFF = [
  {id:"easy",  label:"Easy",       desc:"Basic recall",          col:"#22c55e"},
  {id:"medium",label:"Medium",     desc:"Application level",     col:"#f59e0b"},
  {id:"hard",  label:"Hard",       desc:"Analysis & synthesis",  col:"#ef4444"},
  {id:"board", label:"Board Exam", desc:"Past paper pattern",    col:"#8b5cf6"},
];

const EXAM_TYPES = ["Monthly Test","Weekly Test","Unit Test","Mid-Term Examination","Final Examination","Annual Board Examination","Practice Paper","Mock Examination","Surprise Test"];

// ── helpers ────────────────────────────────────────────────────────────────
function totalM(secs){ return secs.reduce((a,s)=>a+(s.count*(SEC_TYPES.find(t=>t.id===s.type)?.marks||1)),0); }
function abbr(s){const m={"English":"ENG","Urdu":"اردو","Mathematics":"MATH","Physics":"PHY","Chemistry":"CHEM","Biology":"BIO","Computer Science":"CS","General Science":"SCI","Social Studies":"SS","Islamiat":"ISL","Pakistan Studies":"PS","Economics":"ECO","Calculus":"CALC","Data Structures":"DS","OOP":"OOP","Database Systems":"DB","Statistics":"STATS","Discrete Mathematics":"DM","Accounting":"ACC"};return m[s]||s.slice(0,4).toUpperCase();}
function secInstr(id,m){const map={mcq:`Circle the correct option. Each question carries ${m} mark.`,tf:`Write True or False in the blank. Each question carries ${m} mark.`,fill:`Fill in the blanks with the correct word/phrase. Each blank carries ${m} mark.`,match:`Match the items in Column A with the correct items in Column B. Each correct match carries ${m} mark.`,def:`Define the following terms clearly. Each definition carries ${m} marks.`,short:`Answer the following questions briefly. Each question carries ${m} marks.`,num:`Solve the following numerical problems. Show all working. Each problem carries ${m} marks.`,long:`Answer the following questions in detail. Each question carries ${m} marks.`,essay:`Write a detailed essay/comprehension. Each question carries ${m} marks.`};return map[id]||`Attempt all questions. Each carries ${m} mark(s).`;}
async function ai(messages, system){
  try {
    const r = await fetch("/api/chat",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:900,system,messages})
    });
    const d = await r.json();
    if(d.error) throw new Error(d.error);
    return d.content?.map(b=>b.text||"").join("")||"";
  } catch(e){ console.error("AI error:",e); return ""; }
}

// ══════════════════════════════════════════════════════════════════════════
//  ROOT
// ══════════════════════════════════════════════════════════════════════════
export default function App(){
  const [scr, setScr] = useState("home");
  const [cfg, setCfg] = useState({cls:null,sub:null,chs:[],diff:"medium",topic:"",examType:"Monthly Test",school:"",teacher:"",year:new Date().getFullYear()});
  const [secs, setSecs] = useState([{type:"mcq",count:10},{type:"short",count:5},{type:"long",count:2}]);
  const [paper, setPaper] = useState(null);
  const [genState, setGenState] = useState({running:false,step:0,total:0,msg:""});
  const [quiz, setQuiz] = useState({qs:[],idx:0,ans:{},res:null});
  const [tutor, setTutor] = useState({msgs:[{role:"assistant",content:"Assalam-o-Alaikum! 👋  Main EduBot hoon — aapka AI Tutor.\n\nKoi bhi subject ka concept poochein, exam tips lein, ya practice problems solve karwayein.\n\nKya sikhna chahte hain aaj?"}],inp:"",busy:false});
  const chatRef = useRef(null);
  useEffect(()=>{ if(chatRef.current) chatRef.current.scrollTop=9999; },[tutor.msgs]);

  // ── Generate paper — ONE section at a time ───────────────────────────
  async function generate(){
    if(!cfg.cls||!cfg.sub||!cfg.chs.length||!secs.length) return;
    setPaper(null);
    setGenState({running:true,step:0,total:secs.length,msg:"Starting…"});
    setScr("loading");

    const bookName = CUR[cfg.cls]?.sub[cfg.sub]?.book || "";
    const chapStr  = cfg.chs.join(", ");
    const diffLabel= DIFF.find(d=>d.id===cfg.diff)?.label||"Medium";
    const LETTERS  = "ABCDEFGHI";
    const built    = [];

    for(let i=0;i<secs.length;i++){
      const sec = secs[i];
      const T   = SEC_TYPES.find(x=>x.id===sec.type);
      const L   = LETTERS[i]||String(i+1);
      setGenState({running:true,step:i+1,total:secs.length,msg:`Generating Section ${L} — ${T.label}…`});

      // Build minimal, unambiguous prompt
      let qShape = "";
      if(sec.type==="mcq")   qShape = `{"no":1,"q":"question text","opts":["A) opt1","B) opt2","C) opt3","D) opt4"],"ans":"A) opt1","exp":"brief reason"}`;
      else if(sec.type==="tf") qShape = `{"no":1,"q":"statement","opts":["A) True","B) False"],"ans":"A) True","exp":"brief reason"}`;
      else if(sec.type==="fill") qShape = `{"no":1,"q":"sentence with ______ here","ans":"missing word","exp":"brief reason"}`;
      else if(sec.type==="match") qShape = `{"no":1,"q":"Match the column","colA":["term1","term2","term3","term4"],"colB":["def1","def2","def3","def4"],"ans":"1-b,2-a,3-d,4-c","exp":"brief"}`;
      else qShape = `{"no":1,"q":"question","ans":"answer text","exp":"explanation"}`;

      const sys = `Pakistani board exam generator. Class:${cfg.cls} Subject:${cfg.sub} Book:${bookName} Chapters:${chapStr} Difficulty:${diffLabel}. Return ONLY a JSON object, no markdown.`;
      const prompt = `Generate exactly ${sec.count} ${T.label} questions for Section ${L} of a ${cfg.examType}.
${cfg.topic?`Focus on: ${cfg.topic}.`:""}
Return this exact JSON structure:
{"id":"${sec.type}","sectionLabel":"Section ${L}","title":"${T.label}","instructions":"${secInstr(sec.type,T.marks)}","totalMarks":${sec.count*T.marks},"questions":[${qShape}, ...${sec.count-1} more]}
Rules: Exactly ${sec.count} questions. Authentic Pakistani board style. Questions must relate to: ${chapStr}.`;

      let parsed = null;
      // Try up to 2 times
      for(let attempt=0;attempt<2;attempt++){
        try{
          const raw = await ai([{role:"user",content:prompt}], sys);
          const m = raw.match(/\{[\s\S]*\}/);
          if(!m) continue;
          parsed = JSON.parse(m[0]);
          if(parsed?.questions?.length) break;
        } catch(e){ /* retry */ }
      }

      // Fallback if both attempts fail
      if(!parsed||!parsed.questions?.length){
        parsed = {
          id:sec.type, sectionLabel:`Section ${L}`,
          title:T.label, instructions:secInstr(sec.type,T.marks),
          totalMarks:sec.count*T.marks,
          questions: Array.from({length:sec.count},(_,qi)=>({
            no:qi+1,
            q:`[${T.label} ${qi+1} — ${sec.type==="mcq"?"Circle the correct answer":sec.type==="tf"?"Write True or False":sec.type==="fill"?"Fill in the blank":"Answer the following"} from: ${chapStr}]`,
            opts:sec.type==="mcq"?["A) Option A","B) Option B","C) Option C","D) Option D"]:sec.type==="tf"?["A) True","B) False"]:undefined,
            ans:"Refer to textbook", exp:"See your textbook."
          }))
        };
      }
      built.push(parsed);
    }

    setGenState({running:false,step:secs.length,total:secs.length,msg:"Done!"});
    setPaper({sections:built, cfg:{...cfg}, secs:[...secs]});
    setScr("paper");
  }

  // ── Quiz from paper ──────────────────────────────────────────────────
  function startQuiz(){
    if(!paper?.sections) return;
    const qs = paper.sections.flatMap(s=>s.questions.map(q=>({...q,secId:s.id,secLabel:s.sectionLabel,secTitle:s.title})));
    setQuiz({qs,idx:0,ans:{},res:null});
    setScr("quiz");
  }

  // ── Submit quiz ──────────────────────────────────────────────────────
  function submitQuiz(){
    let ok=0;
    const fb = quiz.qs.map((q,i)=>{
      const u=(quiz.ans[i]||"").toLowerCase().trim();
      const c=(q.ans||"").toLowerCase().trim();
      const correct=u===c||(u[0]&&c[0]&&u[0]===c[0]&&/^[a-d]/.test(u));
      if(correct) ok++;
      return{...q,userAns:quiz.ans[i],correct};
    });
    setQuiz(v=>({...v,res:{ok,total:v.qs.length,pct:Math.round(ok/v.qs.length*100),fb}}));
    setScr("results");
  }

  // ── AI Tutor ─────────────────────────────────────────────────────────
  async function sendTutor(msg){
    if(!msg?.trim()) return;
    const um={role:"user",content:msg};
    const updated=[...tutor.msgs,um];
    setTutor(t=>({...t,msgs:updated,inp:"",busy:true}));
    const sys=`Expert AI tutor for Pakistani students (Punjab/Federal Board). Context: ${cfg.cls||"General"} | ${cfg.sub||"General"} | Chapters: ${cfg.chs.join(", ")||"General"}. Explain with numbered points, examples, board-exam tips. Encourage the student.`;
    const reply = await ai(updated,sys);
    setTutor(t=>({...t,msgs:[...updated,{role:"assistant",content:reply||"Main abhi jawab dene mein kuch masla hua. Dobara poochein!"}],busy:false}));
  }

  const go = s => setScr(s);
  function startWithClass(cls){ setCfg(c=>({...c,cls,sub:null,chs:[]})); go("config"); }

  if(scr==="home")    return <Home    onStart={()=>go("config")} onTutor={()=>go("tutor")} onSelectClass={startWithClass}/>;
  if(scr==="config")  return <Config  cfg={cfg} setCfg={setCfg} secs={secs} setSecs={setSecs} onGenerate={generate} onBack={()=>go("home")} onTutor={()=>go("tutor")}/>;
  if(scr==="loading") return <Loading genState={genState} cfg={cfg} onCancel={()=>go("config")}/>;
  if(scr==="paper")   return <Paper   paper={paper} cfg={cfg} onQuiz={startQuiz} onBack={()=>go("config")} onTutor={()=>go("tutor")} onHome={()=>go("home")} onRegenerate={generate}/>;
  if(scr==="quiz")    return <Quiz    quiz={quiz} setQuiz={setQuiz} onSubmit={submitQuiz} onBack={()=>go("paper")}/>;
  if(scr==="results") return <Results quiz={quiz} onRetry={()=>{setQuiz(v=>({...v,idx:0,ans:{},res:null}));go("quiz");}} onPaper={()=>go("paper")} onHome={()=>go("home")} onTutor={()=>go("tutor")} onNew={()=>go("config")}/>;
  if(scr==="tutor")   return <Tutor   tutor={tutor} setTutor={setTutor} onSend={sendTutor} chatRef={chatRef} cfg={cfg} setCfg={setCfg} onPaper={()=>go("config")} onHome={()=>go("home")}/>;
}

// ══════════════════════════════════════════════════════════════════════════
//  HOME
// ══════════════════════════════════════════════════════════════════════════
function Home({onStart,onTutor,onSelectClass}){
  return(
    <div style={S.page}>
      <Noise/><style>{CSS}</style>
      <nav style={S.nav}>
        <Brand/>
        <span style={S.navTag}>Pakistan Board Exam System</span>
        <button style={{...S.navBtn,color:"#c8a96e",borderColor:"#c8a96e33"}} onClick={onTutor}>AI Tutor</button>
      </nav>
      <div style={S.heroBox}>
        <div style={S.crest}><div style={S.crestRing}><span style={{fontSize:34}}>📐</span></div><div style={S.crestStem}/></div>
        <p style={S.eyebrow}>PUNJAB · FEDERAL BOARD · CAMBRIDGE</p>
        <h1 style={S.heroH1}>EduBot Pro</h1>
        <p style={S.heroItalic}>Professional Examination Paper Generator</p>
        <p style={S.heroBody}>Generate authentic, curriculum-aligned papers for Class 1 through University. Chapter-wise MCQs, Short Questions, Long Questions, Numericals, Definitions, Fill-in-blanks, Match Column & Essays — with full answer keys.</p>
        <div style={S.heroDivRow}><div style={S.divLine}/><div style={S.divDot}/><div style={S.divLine}/></div>
        <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginBottom:36}}>
          <Btn primary onClick={onStart}>Generate Examination Paper</Btn>
          <Btn onClick={onTutor}>AI Tutor Session</Btn>
        </div>
        <div style={S.statRow}>
          {[["Class 1–12","+ University"],["9","Section Types"],["60+","Subjects"],["600+","Chapters"]].map(([n,l])=>(
            <div key={l} style={S.statItem}><span style={S.statN}>{n}</span><span style={S.statL}>{l}</span></div>
          ))}
        </div>
      </div>

      <Divider label="SUPPORTED PAPER SECTIONS"/>
      <div style={{maxWidth:860,margin:"0 auto",padding:"0 18px 40px"}}>
        <div style={S.secTypeGrid}>
          {SEC_TYPES.map(t=>(
            <div key={t.id} style={S.secTypeCard}>
              <span style={S.secTypeLetter}>{t.icon}</span>
              <div><div style={S.secTypeName}>{t.label}</div><div style={S.secTypeMark}>{t.marks} mark{t.marks>1?"s":""} / question</div></div>
            </div>
          ))}
        </div>
      </div>

      <Divider label="TAP A CLASS TO BEGIN"/>
      <div style={{maxWidth:860,margin:"0 auto",padding:"0 18px 60px"}}>
        <div style={S.clsGrid}>
          {CLASSES.map(cls=>{const d=CUR[cls];return(
            <button key={cls} style={{...S.clsCard,borderColor:d.col+"40"}} onClick={()=>onSelectClass(cls)}>
              <span style={{color:d.col,fontSize:26}}>{d.icon}</span>
              <span style={{color:d.col,fontWeight:600,fontSize:12}}>{cls}</span>
              <span style={S.clsSub}>{Object.keys(d.sub).length} subjects</span>
            </button>
          );})}
        </div>
      </div>
      <footer style={S.footer}>EDUBOT PRO · PAKISTAN CURRICULUM EXAMINATION SYSTEM · CLASS I–XII & UNIVERSITY</footer>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  CONFIG  (5-step wizard)
// ══════════════════════════════════════════════════════════════════════════
function Config({cfg,setCfg,secs,setSecs,onGenerate,onBack,onTutor}){
  const [step,setStep]=useState(cfg.cls?1:0);
  const clsData = cfg.cls?CUR[cfg.cls]:null;
  const subData  = cfg.sub&&clsData?clsData.sub[cfg.sub]:null;

  function toggleCh(ch){ setCfg(c=>({...c,chs:c.chs.includes(ch)?c.chs.filter(x=>x!==ch):[...c.chs,ch]})); }
  function addSec(id){ if(!secs.find(s=>s.type===id)){ const T=SEC_TYPES.find(x=>x.id===id); setSecs(p=>[...p,{type:id,count:id==="essay"?1:["long","num"].includes(id)?2:["short","def"].includes(id)?5:10}]); } }
  function delSec(id){ setSecs(p=>p.filter(s=>s.type!==id)); }
  function setN(id,v){ setSecs(p=>p.map(s=>s.type===id?{...s,count:Math.max(1,Math.min(30,+v))}:s)); }

  const tm = totalM(secs);

  return(
    <div style={S.page}>
      <Noise/><style>{CSS}</style>
      <nav style={S.nav}>
        <button style={S.navBtn} onClick={onBack}>← Home</button>
        <Brand/>
        <button style={{...S.navBtn,color:"#c8a96e",borderColor:"#c8a96e33"}} onClick={onTutor}>Tutor</button>
      </nav>

      {/* Progress bar */}
      <div style={S.progBar}>
        {["Class","Subject","Chapters","Sections","Settings"].map((l,i)=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:4}}>
            <button style={{...S.progNode,...(i===step?S.progActive:i<step?S.progDone:{})}} onClick={()=>i<step&&setStep(i)}>
              {i<step?"✓":i+1}
            </button>
            <span style={{fontSize:10,letterSpacing:"0.06em",color:i===step?"#c8a96e":i<step?"#22c55e":"#1e2e1e"}}>{l.toUpperCase()}</span>
            {i<4&&<div style={{width:16,height:1,background:"#1a2a1a",margin:"0 2px"}}/>}
          </div>
        ))}
      </div>

      <div style={S.configBody}>

        {/* STEP 0 — Class */}
        {step===0&&<>
          <StepHead n={1} title="Select Your Class" sub="Class 1 se University tak"/>
          <div style={S.clsGrid2}>
            {CLASSES.map(cls=>{const d=CUR[cls];const sel=cfg.cls===cls;return(
              <button key={cls} style={{...S.clsCard2,...(sel?{borderColor:d.col,background:d.col+"12"}:{})}} onClick={()=>{setCfg(c=>({...c,cls,sub:null,chs:[]}));setStep(1);}}>
                <span style={{color:d.col,fontSize:24}}>{d.icon}</span>
                <span style={{color:sel?d.col:"#8a9a8a",fontWeight:600,fontSize:12}}>{cls}</span>
                <span style={S.clsSub}>{Object.keys(d.sub).length} sub</span>
              </button>
            );})}
          </div>
        </>}

        {/* STEP 1 — Subject */}
        {step===1&&clsData&&<>
          <StepHead n={2} title={`${cfg.cls} — Select Subject`} sub={`${Object.keys(clsData.sub).length} subjects available`}/>
          <div style={S.subGrid}>
            {Object.keys(clsData.sub).map(sub=>{const sel=cfg.sub===sub;return(
              <button key={sub} style={{...S.subCard,...(sel?{borderColor:clsData.col,background:clsData.col+"10"}:{})}} onClick={()=>{setCfg(c=>({...c,sub,chs:[]}));setStep(2);}}>
                <span style={{...S.subAbbr,color:sel?clsData.col:"#3a5a3a",borderColor:sel?clsData.col+"50":"#1e2e1e"}}>{abbr(sub)}</span>
                <div>
                  <div style={{color:sel?clsData.col:"#b8c8b8",fontWeight:500,fontSize:13}}>{sub}</div>
                  <div style={{color:"#2a3a2a",fontSize:11,marginTop:2}}>{clsData.sub[sub].book}</div>
                </div>
              </button>
            );})}
          </div>
          <Back onClick={()=>setStep(0)}/>
        </>}

        {/* STEP 2 — Chapters */}
        {step===2&&subData&&<>
          <StepHead n={3} title="Select Chapters" sub={subData.book}/>
          <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
            <Pill onClick={()=>setCfg(c=>({...c,chs:subData.ch.slice()}))}>Select All</Pill>
            <Pill onClick={()=>setCfg(c=>({...c,chs:[]}))}>Clear All</Pill>
            <span style={{color:"#2a4a2a",fontSize:12}}>{cfg.chs.length}/{subData.ch.length} selected</span>
          </div>
          <div style={S.chapGrid}>
            {subData.ch.map((ch,i)=>{const sel=cfg.chs.includes(ch);return(
              <button key={ch} style={{...S.chapCard,...(sel?S.chapSel:{})}} onClick={()=>toggleCh(ch)}>
                <span style={{color:sel?"#c8a96e":"#2a3a2a",fontSize:11,fontWeight:600,minWidth:32}}>Ch.{i+1}</span>
                <span style={{color:sel?"#e2d9c8":"#4a6a4a",fontSize:12}}>{ch}</span>
                {sel&&<span style={{marginLeft:"auto",color:"#c8a96e",fontSize:11}}>✓</span>}
              </button>
            );})}
          </div>
          <div style={{marginTop:12}}>
            <FL>SPECIFIC TOPIC / FOCUS (OPTIONAL)</FL>
            <input style={S.inp} placeholder="e.g. Newton's Laws, Photosynthesis, Quadratic Formula…" value={cfg.topic} onChange={e=>setCfg(c=>({...c,topic:e.target.value}))}/>
          </div>
          <FL>DIFFICULTY</FL>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
            {DIFF.map(d=>(
              <button key={d.id} style={{...S.diffBtn,...(cfg.diff===d.id?{borderColor:d.col,color:d.col,background:d.col+"12"}:{})}} onClick={()=>setCfg(c=>({...c,diff:d.id}))}>
                <span style={{fontWeight:600,fontSize:12}}>{d.label}</span>
                <span style={{fontSize:10,color:"#2a4a2a"}}>{d.desc}</span>
              </button>
            ))}
          </div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <Back onClick={()=>setStep(1)}/>
            <Btn primary disabled={!cfg.chs.length} onClick={()=>cfg.chs.length&&setStep(3)}>
              {cfg.chs.length?`Continue (${cfg.chs.length} ch.) →`:"Select at least 1 chapter"}
            </Btn>
          </div>
        </>}

        {/* STEP 3 — Sections builder */}
        {step===3&&<>
          <StepHead n={4} title="Build Paper Structure" sub="Add sections & set question counts"/>
          <FL>ADD SECTIONS</FL>
          <div style={S.addGrid}>
            {SEC_TYPES.map(t=>{const added=secs.find(s=>s.type===t.id);return(
              <button key={t.id} style={{...S.addCard,...(added?S.addCardActive:{})}} onClick={()=>added?delSec(t.id):addSec(t.id)}>
                <span style={{fontSize:18}}>{t.icon}</span>
                <span style={{fontSize:11,fontWeight:500,color:added?"#c8a96e":"#4a6a4a"}}>{t.short}</span>
                <span style={{fontSize:10,color:"#2a3a2a"}}>{t.marks}m each</span>
                {added&&<span style={{fontSize:9,color:"#22c55e"}}>✓ Added</span>}
              </button>
            );})}
          </div>
          {secs.length>0&&<>
            <FL>CONFIGURE QUESTIONS PER SECTION</FL>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {secs.map(sec=>{const T=SEC_TYPES.find(x=>x.id===sec.type);return(
                <div key={sec.type} style={S.secRow}>
                  <span style={S.secRowIcon}>{T.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{color:"#8a9a8a",fontSize:12,fontWeight:500}}>{T.label}</div>
                    <div style={{color:"#2a4a2a",fontSize:11}}>{sec.count} × {T.marks}m = <span style={{color:"#c8a96e"}}>{sec.count*T.marks}m</span></div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <button style={S.cntBtn} onClick={()=>setN(sec.type,sec.count-1)}>−</button>
                    <span style={S.cntVal}>{sec.count}</span>
                    <button style={S.cntBtn} onClick={()=>setN(sec.type,sec.count+1)}>+</button>
                    <button style={{...S.cntBtn,borderColor:"#7f1d1d40",color:"#ef4444"}} onClick={()=>delSec(sec.type)}>✕</button>
                  </div>
                </div>
              );})}
            </div>
            <div style={S.totalBox}>
              <span style={S.totalLbl}>TOTAL PAPER MARKS</span>
              <span style={S.totalVal}>{tm}</span>
            </div>
          </>}
          <div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap"}}>
            <Back onClick={()=>setStep(2)}/>
            <Btn primary disabled={!secs.length} onClick={()=>secs.length&&setStep(4)}>Settings & Preview →</Btn>
          </div>
        </>}

        {/* STEP 4 — Settings */}
        {step===4&&<>
          <StepHead n={5} title="Paper Settings" sub="Final details before generating"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:4}}>
            <div><FL>SCHOOL / INSTITUTION</FL><input style={S.inp} placeholder="e.g. Govt. High School, Lahore" value={cfg.school} onChange={e=>setCfg(c=>({...c,school:e.target.value}))}/></div>
            <div><FL>TEACHER NAME</FL><input style={S.inp} placeholder="e.g. Mr. Ahmad Khan" value={cfg.teacher} onChange={e=>setCfg(c=>({...c,teacher:e.target.value}))}/></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:4}}>
            <div>
              <FL>EXAMINATION TYPE</FL>
              <select style={S.sel} value={cfg.examType} onChange={e=>setCfg(c=>({...c,examType:e.target.value}))}>
                {EXAM_TYPES.map(x=><option key={x}>{x}</option>)}
              </select>
            </div>
            <div><FL>SESSION YEAR</FL><input style={S.inp} type="number" min={2020} max={2035} value={cfg.year} onChange={e=>setCfg(c=>({...c,year:e.target.value}))}/></div>
          </div>

          {/* Summary */}
          <div style={S.summBox}>
            <div style={S.summTitle}>PAPER SUMMARY</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 12px",marginBottom:10}}>
              {[["Class",cfg.cls],["Subject",cfg.sub],["Chapters",`${cfg.chs.length} selected`],["Exam Type",cfg.examType],["Difficulty",DIFF.find(d=>d.id===cfg.diff)?.label],["Total Marks",totalM(secs)]].map(([k,v])=>(
                <div key={k} style={{padding:"4px 0",borderBottom:"1px solid #0f1f0f"}}>
                  <div style={{color:"#1e3e1e",fontSize:9,letterSpacing:"0.1em",textTransform:"uppercase"}}>{k}</div>
                  <div style={{color:"#6a8a6a",fontSize:12,marginTop:1}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{borderTop:"1px solid #0f1f0f",paddingTop:8}}>
              {secs.map(sec=>{const T=SEC_TYPES.find(x=>x.id===sec.type);return(
                <div key={sec.type} style={{display:"flex",justifyContent:"space-between",fontSize:11,padding:"2px 0",color:"#2a4a2a"}}>
                  <span>{T.icon} {T.label}</span><span style={{color:"#c8a96e"}}>{sec.count}×{T.marks}m = {sec.count*T.marks}m</span>
                </div>
              );})}
            </div>
          </div>
          <Btn primary style={{width:"100%",fontSize:15,padding:"14px",marginTop:12}} onClick={onGenerate}>
            Generate Examination Paper
          </Btn>
          <Back onClick={()=>setStep(3)} style={{width:"100%",marginTop:8}}/>
        </>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  LOADING
// ══════════════════════════════════════════════════════════════════════════
function Loading({genState,cfg,onCancel}){
  const pct = genState.total>0 ? Math.round((genState.step/genState.total)*100) : 0;
  return(
    <div style={{...S.page,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}>
      <Noise/><style>{CSS}</style>
      <div style={S.loadCrest}><div style={S.loadRing}/><span style={{fontSize:34,zIndex:1,position:"relative"}}>📐</span></div>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:"#e2d9c8",margin:"0 0 6px"}}>Generating Paper</h2>
      <p style={{color:"#2a4a2a",fontSize:13,margin:"0 0 6px"}}>{cfg.cls} · {cfg.sub}</p>
      <p style={{color:"#3a5a3a",fontSize:12,margin:"0 0 20px",fontStyle:"italic"}}>{genState.msg}</p>
      <div style={{width:260,height:4,background:"#0f1f0f",borderRadius:4,overflow:"hidden",marginBottom:8}}>
        <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#c8a96e,#a07840)",transition:"width .6s ease",borderRadius:4}}/>
      </div>
      <p style={{color:"#1a2a1a",fontSize:11}}>Section {genState.step} of {genState.total}</p>
      <button style={{marginTop:24,background:"none",border:"1px solid #1a2a1a",color:"#2a4a2a",padding:"6px 18px",borderRadius:6,cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:12}} onClick={onCancel}>← Cancel & Reconfigure</button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  PAPER VIEW — authentic exam paper
// ══════════════════════════════════════════════════════════════════════════
function Paper({paper,cfg,onQuiz,onBack,onTutor,onHome,onRegenerate}){
  const [showKey,setShowKey]=useState(false);
  if(!paper?.sections) return <div style={{...S.page,display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}><Noise/><p style={{color:"#ef4444"}}>⚠ No paper data. Go back and try again.</p></div>;
  const tm = paper.sections.reduce((a,s)=>a+(s.totalMarks||0),0);
  const totalQ = paper.sections.reduce((a,s)=>a+(s.questions?.length||0),0);
  const now = new Date();

  return(
    <div style={S.page}>
      <Noise/><style>{CSS}</style>
      <nav style={S.nav}>
        <div style={{display:"flex",gap:6}}>
          <button style={S.navBtn} onClick={onHome}>🏠 Home</button>
          <button style={S.navBtn} onClick={onBack}>← Edit</button>
        </div>
        <Brand/>
        <div style={{display:"flex",gap:6}}>
          <button style={{...S.navBtn,color:"#c8a96e",borderColor:"#c8a96e33"}} onClick={()=>setShowKey(k=>!k)}>{showKey?"Hide Key":"Answer Key"}</button>
          <button style={{...S.navBtn,color:"#22c55e",borderColor:"#22c55e33"}} onClick={onQuiz}>▶ Quiz</button>
          <button style={S.navBtn} onClick={onTutor}>Tutor</button>
        </div>
      </nav>

      <div style={S.paperOuter}>
        <div style={S.paperDoc}>
          {/* Watermark */}
          <div style={S.wm}>EDUBOT PRO</div>

          {/* Top Header */}
          <div style={S.paperTop}>
            <div style={S.paperBoardTxt}>BOARD OF INTERMEDIATE &amp; SECONDARY EDUCATION</div>
            <div style={S.paperBoardTxt2}>PUNJAB · FEDERAL BOARD · {cfg.year}</div>
            <h1 style={S.paperTitle}>{(cfg.examType||"EXAMINATION").toUpperCase()}</h1>
            <h2 style={S.paperSubject}>{(cfg.sub||"").toUpperCase()}</h2>
            {cfg.school&&<p style={S.paperSchool}>{cfg.school}</p>}
          </div>

          {/* Meta table */}
          <div style={S.metaTable}>
            {[["CLASS / GRADE",cfg.cls],["SESSION",cfg.year],["TOTAL MARKS",tm],["TIME ALLOWED",tm>80?"3 Hours":tm>40?"2 Hours":"1 Hour 30 Min"]].map(([k,v])=>(
              <div key={k} style={S.metaCell}>
                <span style={S.metaK}>{k}</span>
                <span style={S.metaV}>{v}</span>
              </div>
            ))}
          </div>

          {/* Student fields */}
          <div style={S.studFields}>
            <div style={S.studRow}>
              <span style={S.studField}>Student Name: <span style={S.blank}>___________________________________</span></span>
              <span style={S.studField}>Roll No: <span style={S.blank}>___________</span></span>
            </div>
            <div style={S.studRow}>
              <span style={S.studField}>Class / Section: <span style={S.blank}>__________</span></span>
              <span style={S.studField}>Date: <span style={S.blank}>______________</span></span>
              <span style={S.studField}>Marks: <span style={S.blank}>______</span> / {tm}</span>
            </div>
          </div>

          {/* Chapters */}
          <div style={S.chapBanner}>
            <span style={{color:"#1e3e1e",fontSize:10,letterSpacing:"0.1em"}}>SYLLABUS: </span>
            <span style={{color:"#3a5a3a",fontSize:11}}>{cfg.chs.join(" · ")}</span>
          </div>

          {/* Instructions */}
          <div style={S.instrBox}>
            <div style={S.instrHead}>GENERAL INSTRUCTIONS</div>
            <ol style={S.instrList}>
              <li>Attempt all questions unless otherwise instructed.</li>
              <li>Write clearly with blue or black ink only.</li>
              <li>Show complete working for numerical &amp; mathematical questions.</li>
              <li>Mobile phones and electronic devices are strictly prohibited.</li>
              <li>Do not write on the question paper except where directed.</li>
            </ol>
          </div>

          <GoldRule/>

          {/* Sections */}
          {paper.sections.map((sec,si)=>{
            const T = SEC_TYPES.find(t=>t.id===sec.id)||{icon:"•"};
            return(
              <div key={si} style={S.paperSec}>
                {/* Section header */}
                <div style={S.secHdr}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:12}}>
                    <span style={S.secBadge}>{sec.sectionLabel||`Section ${String.fromCharCode(65+si)}`}</span>
                    <div>
                      <div style={S.secHdrTitle}>{sec.title}</div>
                      {sec.instructions&&<div style={S.secHdrInstr}>{sec.instructions}</div>}
                    </div>
                  </div>
                  <div style={S.secMarksBadge}>{sec.totalMarks||0} Marks</div>
                </div>

                {/* Questions */}
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {(sec.questions||[]).map((q,qi)=>(
                    <div key={qi} style={S.qBlock}>
                      <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                        <span style={S.qNum}>{q.no||qi+1}</span>
                        <div style={{flex:1}}>
                          <p style={S.qTxt}>{q.q}</p>

                          {/* MCQ / TF opts */}
                          {q.opts&&sec.id!=="match"&&(
                            <div style={sec.id==="tf"?{display:"flex",gap:12,marginTop:6}:S.optsGrid}>
                              {q.opts.map((opt,oi)=>(
                                <div key={oi} style={{...S.optItem,...(showKey&&opt===q.ans?S.optRight:{})}}>
                                  <span style={S.optCirc}>{String.fromCharCode(65+oi)}</span>
                                  <span>{opt.replace(/^[A-D]\)\s*/,"")}</span>
                                  {showKey&&opt===q.ans&&<span style={{marginLeft:"auto",color:"#22c55e",fontSize:11,flexShrink:0}}>✓</span>}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Match column */}
                          {sec.id==="match"&&q.colA&&q.colB&&(
                            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:10}}>
                              <div style={S.matchCol}><div style={S.matchHead}>COLUMN A</div>{q.colA.map((x,i)=><div key={i} style={S.matchItem}><span style={{color:"#c8a96e",minWidth:16}}>{i+1}.</span>{x}</div>)}</div>
                              <div style={S.matchCol}><div style={S.matchHead}>COLUMN B</div>{q.colB.map((x,i)=><div key={i} style={S.matchItem}><span style={{color:"#c8a96e",minWidth:16}}>{String.fromCharCode(97+i)}.</span>{x}</div>)}</div>
                            </div>
                          )}

                          {/* Answer lines */}
                          {["short","def"].includes(sec.id)&&<div style={{marginTop:8}}>{[1,2,3].map(l=><div key={l} style={S.ansLine}/>)}</div>}
                          {["long","num","essay"].includes(sec.id)&&<div style={{marginTop:8}}>{[1,2,3,4,5,6].map(l=><div key={l} style={S.ansLine}/>)}</div>}

                          {/* Key */}
                          {showKey&&<div style={S.keyBox}><span style={{color:"#22c55e",fontWeight:700}}>KEY: </span><span style={{color:"#a8c8a8"}}>{q.ans}</span>{q.exp&&<span style={{color:"#3a5a3a",marginLeft:8,fontStyle:"italic"}}>— {q.exp}</span>}</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <GoldRule/>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:10}}>
            <span style={{color:"#1a2a1a",fontSize:10,fontFamily:"'Crimson Pro',serif"}}>Generated by EduBot Pro AI · {cfg.cls} · {cfg.sub} · {now.toLocaleDateString()}</span>
            <span style={{color:"#1a2a1a",fontSize:10,fontFamily:"'Crimson Pro',serif"}}>Total Questions: {totalQ} · Total Marks: {tm}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  QUIZ
// ══════════════════════════════════════════════════════════════════════════
function Quiz({quiz,setQuiz,onSubmit,onBack}){
  const {qs,idx,ans} = quiz;
  if(!qs.length) return null;
  const q=qs[idx], pct=((idx+1)/qs.length)*100, answered=Object.keys(ans).length;
  return(
    <div style={S.page}>
      <Noise/><style>{CSS}</style>
      <nav style={S.nav}>
        <button style={S.navBtn} onClick={onBack}>← Paper</button>
        <span style={{fontFamily:"'Playfair Display',serif",fontSize:14,color:"#8a9a8a"}}>Quiz Mode · {answered}/{qs.length} answered</span>
        <span style={{color:"#2a4a2a",fontSize:12}}>Q{idx+1}/{qs.length}</span>
      </nav>
      <div style={{height:3,background:"#0a140a"}}><div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#c8a96e,#a07840)",transition:"width .4s"}}/></div>
      <div style={S.quizBody}>
        <div style={S.qNav}>
          {qs.map((_,i)=>(
            <button key={i} style={{...S.qDot,...(i===idx?S.qDotCur:ans[i]!==undefined?S.qDotDone:{})}} onClick={()=>setQuiz(v=>({...v,idx:i}))}>{i+1}</button>
          ))}
        </div>
        <div style={S.quizCard}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
            <span style={S.qTypTag}>{(q.secId||"").toUpperCase()}</span>
            <span style={{color:"#1e3e1e",fontSize:11}}>{q.secLabel}</span>
          </div>
          <p style={S.quizQTxt}>{q.q}</p>
          {(q.secId==="mcq"||q.secId==="tf")&&q.opts&&(
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {q.opts.map((opt,i)=>(
                <button key={i} style={{...S.quizOpt,...(ans[idx]===opt?S.quizOptSel:{})}} onClick={()=>setQuiz(v=>({...v,ans:{...v.ans,[idx]:opt}}))}>
                  <span style={S.quizOptL}>{String.fromCharCode(65+i)}</span>
                  <span>{opt.replace(/^[A-D]\)\s*/,"")}</span>
                </button>
              ))}
            </div>
          )}
          {!["mcq","tf"].includes(q.secId)&&(
            <textarea style={S.quizTA} rows={["long","essay","num"].includes(q.secId)?6:3} placeholder="Write your answer here…"
              value={ans[idx]||""} onChange={e=>setQuiz(v=>({...v,ans:{...v.ans,[idx]:e.target.value}}))}/>
          )}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:18,gap:10}}>
            <Btn disabled={idx===0} onClick={()=>setQuiz(v=>({...v,idx:v.idx-1}))}>← Prev</Btn>
            {idx<qs.length-1
              ?<Btn primary onClick={()=>setQuiz(v=>({...v,idx:v.idx+1}))}>Next →</Btn>
              :<Btn primary style={{background:"#14532d",borderColor:"#22c55e",color:"#86efac"}} onClick={onSubmit}>Submit ✓</Btn>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  RESULTS
// ══════════════════════════════════════════════════════════════════════════
function Results({quiz,onRetry,onPaper,onHome,onTutor,onNew}){
  const {res} = quiz;
  if(!res) return null;
  const {ok,total,pct,fb}=res;
  const grade=pct>=90?"A+":pct>=80?"A":pct>=70?"B+":pct>=60?"B":pct>=50?"C":"F";
  const gc=pct>=70?"#22c55e":pct>=50?"#f59e0b":"#ef4444";
  return(
    <div style={S.page}>
      <Noise/><style>{CSS}</style>
      <nav style={S.nav}><button style={S.navBtn} onClick={onHome}>🏠 Home</button><Brand/><button style={{...S.navBtn,color:"#c8a96e",borderColor:"#c8a96e33"}} onClick={onTutor}>Tutor</button></nav>
      <div style={S.resBody}>
        <div style={S.scoreCard}>
          <div style={{color:"#1e3e1e",fontSize:10,letterSpacing:"0.14em",marginBottom:16}}>RESULT CARD</div>
          <div style={{...S.gradeRing,borderColor:gc,color:gc}}>{grade}</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:28,color:"#e2d9c8",margin:"10px 0 4px"}}>{ok} / {total}</div>
          <div style={{color:gc,fontSize:20,fontWeight:600}}>{pct}%</div>
          <p style={{color:"#2a4a2a",fontSize:13,fontStyle:"italic",marginTop:8}}>{pct>=80?"Outstanding — Bohat acha kiya!":pct>=60?"Satisfactory — Keep improving.":"Needs improvement — AI Tutor se help lo."}</p>
          <div style={{height:5,background:"#0a140a",borderRadius:3,overflow:"hidden",marginTop:14}}>
            <div style={{height:"100%",width:`${pct}%`,background:gc,borderRadius:3,transition:"width 1.2s ease"}}/>
          </div>
        </div>
        <div style={{color:"#1e3e1e",fontSize:10,letterSpacing:"0.12em",margin:"24px 0 10px"}}>QUESTION-WISE ANALYSIS</div>
        {fb.map((q,i)=>(
          <div key={i} style={{...S.fbCard,borderColor:q.correct?"#14532d40":"#7f1d1d40"}}>
            <div style={{display:"flex",gap:10}}>
              <span style={{fontSize:15,flexShrink:0}}>{q.correct?"✅":"❌"}</span>
              <div style={{flex:1}}>
                <div style={{color:"#1e3e1e",fontSize:10,marginBottom:3}}>{q.secLabel}</div>
                <p style={{color:"#6a8a6a",fontSize:13,lineHeight:1.6,margin:0}}>{q.q}</p>
                {!q.correct&&<div style={{marginTop:5,fontSize:12}}><span style={{color:"#ef4444"}}>Your: <strong>{q.userAns||"(blank)"}</strong></span><span style={{color:"#22c55e",marginLeft:12}}>Correct: <strong>{q.ans}</strong></span></div>}
                {q.exp&&<p style={{color:"#2a4a2a",fontSize:11,marginTop:4,fontStyle:"italic"}}>💡 {q.exp}</p>}
              </div>
            </div>
          </div>
        ))}
        <div style={{display:"flex",gap:8,marginTop:20,flexWrap:"wrap"}}>
          <Btn primary style={{flex:1}} onClick={onRetry}>🔄 Retry Quiz</Btn>
          <Btn style={{flex:1}} onClick={onPaper}>📄 View Paper</Btn>
          <Btn style={{flex:1}} onClick={onTutor}>🧠 AI Tutor</Btn>
          <Btn style={{flex:1}} onClick={onNew}>📝 New Paper</Btn>
          <Btn style={{flex:1}} onClick={onHome}>🏠 Home</Btn>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  TUTOR
// ══════════════════════════════════════════════════════════════════════════
function Tutor({tutor,setTutor,onSend,chatRef,cfg,setCfg,onPaper,onHome}){
  const quick=["Explain this chapter in detail","Important exam questions?","Key formulas & definitions","Solve a practice problem","Common mistakes to avoid","Exam preparation tips","Explain in simple Urdu","Compare with previous chapter"];
  return(
    <div style={{...S.page,display:"flex",flexDirection:"column",height:"100vh",overflow:"hidden"}}>
      <Noise/><style>{CSS}</style>
      <nav style={S.nav}>
        <button style={S.navBtn} onClick={onHome}>← Home</button>
        <Brand label="EduBot Tutor"/>
        <button style={{...S.navBtn,color:"#c8a96e",borderColor:"#c8a96e33"}} onClick={onPaper}>Paper →</button>
      </nav>
      {/* Class bar */}
      <div style={S.strip}>
        {CLASSES.slice(0,8).map(cls=>{const d=CUR[cls];return(
          <button key={cls} style={{...S.chip,...(cfg.cls===cls?{borderColor:d.col,color:d.col,background:d.col+"15"}:{})}} onClick={()=>setCfg(c=>({...c,cls,sub:null,chs:[]}))}>
            {d.icon} {cls}
          </button>
        );})}
      </div>
      {cfg.cls&&(
        <div style={{...S.strip,borderTopColor:"transparent",padding:"5px 12px"}}>
          {Object.keys(CUR[cfg.cls].sub).map(sub=>(
            <button key={sub} style={{...S.chip,fontSize:10,...(cfg.sub===sub?{borderColor:"#c8a96e",color:"#c8a96e",background:"#c8a96e12"}:{})}} onClick={()=>setCfg(c=>({...c,sub}))}>
              {abbr(sub)} {sub}
            </button>
          ))}
        </div>
      )}
      <div ref={chatRef} style={S.chatArea}>
        {tutor.msgs.map((m,i)=>(
          <div key={i} style={{...S.msgRow,justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            {m.role==="assistant"&&<span style={S.ava}>✦</span>}
            <div style={{...S.bub,...(m.role==="user"?S.bubU:S.bubA)}}>
              {m.content.split("\n").map((l,j)=><p key={j} style={{margin:"2px 0",lineHeight:1.75}}>{l||<br/>}</p>)}
            </div>
          </div>
        ))}
        {tutor.busy&&(
          <div style={{...S.msgRow,justifyContent:"flex-start"}}>
            <span style={S.ava}>✦</span>
            <div style={S.bubA}><div style={{display:"flex",gap:4}}>{[0,1,2].map(i=><span key={i} style={{width:7,height:7,borderRadius:"50%",background:"#c8a96e",display:"block",animation:`bounce 1.2s ${i*.2}s infinite`}}/>)}</div></div>
          </div>
        )}
      </div>
      {tutor.msgs.length<=1&&(
        <div style={S.quickRow}>{quick.map(p=><button key={p} style={S.quickBtn} onClick={()=>setTutor(t=>({...t,inp:p}))}>{p}</button>)}</div>
      )}
      <div style={S.chatRow}>
        <input style={S.chatInp} placeholder="Koi bhi sawal poochein…" value={tutor.inp}
          onChange={e=>setTutor(t=>({...t,inp:e.target.value}))}
          onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&onSend(tutor.inp)}/>
        <button style={S.sendBtn} disabled={tutor.busy||!tutor.inp.trim()} onClick={()=>onSend(tutor.inp)}>→</button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MICRO COMPONENTS
// ══════════════════════════════════════════════════════════════════════════
function Noise(){return <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",mixBlendMode:"overlay"}}/>;}
function Brand({label}){return <span style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#e2d9c8"}}>{label||"EduBot"} <span style={{color:"#c8a96e"}}>Pro</span></span>;}
function Divider({label}){return <div style={{display:"flex",alignItems:"center",gap:12,maxWidth:860,margin:"8px auto 16px",padding:"0 18px"}}><div style={{flex:1,height:1,background:"#1a2a1a"}}/><span style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.16em",color:"#2a3a2a",whiteSpace:"nowrap"}}>{label}</span><div style={{flex:1,height:1,background:"#1a2a1a"}}/></div>;}
function GoldRule(){return <div style={{height:1,background:"linear-gradient(90deg,transparent,#c8a96e30,transparent)",margin:"14px 0"}}/>;}
function StepHead({n,title,sub}){return <div style={{marginBottom:22}}><span style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.16em",color:"#1e3e1e"}}>STEP {n} OF 5</span><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:"#e2d9c8",margin:"5px 0 3px",fontWeight:600}}>{title}</h2><p style={{color:"#2a4a2a",fontSize:13,margin:0}}>{sub}</p></div>;}
function FL({children}){return <p style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.14em",color:"#1e3e1e",textTransform:"uppercase",margin:"16px 0 6px"}}>{children}</p>;}
function Pill({children,onClick}){return <button style={{background:"#0c140c",border:"1px solid #1a2a1a",color:"#4a6a4a",borderRadius:5,padding:"4px 12px",fontSize:11,cursor:"pointer",fontFamily:"'Crimson Pro',serif"}} onClick={onClick}>{children}</button>;}
function Back({onClick,style}){return <button style={{...{background:"none",border:"1px solid #1a2a1a",color:"#2a4a2a",padding:"8px 18px",borderRadius:7,cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:12},...style}} onClick={onClick}>← Back</button>;}
function Btn({children,primary,onClick,disabled,style}){return <button style={{...{background:primary?"linear-gradient(135deg,#1a3a1a,#243324)":"transparent",color:primary?"#c8d8b8":"#4a6a4a",border:primary?"1px solid #c8a96e40":"1px solid #1a2a1a",borderRadius:7,padding:"10px 22px",fontSize:13,cursor:disabled?"not-allowed":"pointer",fontFamily:"'Crimson Pro',serif",letterSpacing:"0.03em",opacity:disabled?0.4:1},...style}} onClick={disabled?null:onClick}>{children}</button>;}

// ══════════════════════════════════════════════════════════════════════════
//  STYLES
// ══════════════════════════════════════════════════════════════════════════
const S = {
  page:{minHeight:"100vh",background:"#080d08",color:"#c8d8c8",fontFamily:"'Crimson Pro',Georgia,serif",position:"relative",overflowX:"hidden"},
  nav:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 22px",borderBottom:"1px solid #0f1f0f",background:"rgba(8,13,8,0.98)",backdropFilter:"blur(20px)",position:"sticky",top:0,zIndex:100},
  navBtn:{background:"none",border:"1px solid #1a2a1a",color:"#3a5a3a",padding:"5px 13px",borderRadius:6,cursor:"pointer",fontSize:11,fontFamily:"'Crimson Pro',serif",letterSpacing:"0.04em"},
  navTag:{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:"0.1em",color:"#1e3e1e"},

  heroBox:{maxWidth:760,margin:"0 auto",padding:"52px 22px 36px",textAlign:"center",position:"relative",zIndex:1},
  crest:{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:22},
  crestRing:{width:70,height:70,borderRadius:"50%",border:"1px solid #c8a96e30",display:"flex",alignItems:"center",justifyContent:"center",background:"#0d160d",boxShadow:"0 0 32px #c8a96e0a"},
  crestStem:{width:1,height:14,background:"#c8a96e25",marginTop:7},
  eyebrow:{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.2em",color:"#1e3e1e",textTransform:"uppercase",margin:"0 0 10px"},
  heroH1:{fontFamily:"'Playfair Display',serif",fontSize:"clamp(34px,7vw,70px)",lineHeight:1.08,margin:"0 0 6px",color:"#ede8dc",fontWeight:700},
  heroItalic:{fontFamily:"'Playfair Display',serif",fontSize:"clamp(13px,2vw,18px)",color:"#c8a96e",fontStyle:"italic",margin:"0 0 18px",letterSpacing:"0.02em"},
  heroBody:{color:"#2a4a2a",fontSize:14,lineHeight:1.85,maxWidth:520,margin:"0 auto 26px"},
  heroDivRow:{display:"flex",alignItems:"center",justifyContent:"center",gap:10,margin:"20px 0"},
  divLine:{width:50,height:1,background:"#c8a96e25"},
  divDot:{width:5,height:5,borderRadius:"50%",background:"#c8a96e40"},
  statRow:{display:"flex",gap:28,justifyContent:"center",flexWrap:"wrap"},
  statItem:{display:"flex",flexDirection:"column",alignItems:"center"},
  statN:{fontFamily:"'Playfair Display',serif",fontSize:15,color:"#c8a96e",fontWeight:600},
  statL:{fontSize:10,color:"#1e3e1e",marginTop:2,letterSpacing:"0.04em"},

  secTypeGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:8},
  secTypeCard:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:7,padding:"10px 12px",display:"flex",alignItems:"center",gap:10},
  secTypeLetter:{fontSize:18,color:"#c8a96e",minWidth:22},
  secTypeName:{color:"#4a6a4a",fontSize:12,fontWeight:500},
  secTypeMark:{color:"#1e3e1e",fontSize:10,marginTop:2},

  clsGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8},
  clsCard:{background:"#0c140c",border:"1px solid",borderRadius:10,padding:"13px 8px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:5,fontFamily:"'Crimson Pro',serif"},
  clsSub:{fontSize:10,color:"#1e3e1e"},
  footer:{textAlign:"center",padding:"22px 18px",color:"#1a2a1a",fontSize:10,borderTop:"1px solid #0f1f0f",fontFamily:"'Crimson Pro',serif",letterSpacing:"0.08em",position:"relative",zIndex:1},

  progBar:{display:"flex",alignItems:"center",padding:"12px 20px",borderBottom:"1px solid #0f1f0f",overflowX:"auto",gap:4,position:"sticky",top:50,background:"rgba(8,13,8,0.98)",zIndex:99,backdropFilter:"blur(20px)"},
  progNode:{width:24,height:24,borderRadius:"50%",background:"#0c140c",border:"1px solid #1a2a1a",color:"#1e3e1e",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,cursor:"default",fontFamily:"'Playfair Display',serif",flexShrink:0},
  progActive:{background:"#c8a96e14",border:"2px solid #c8a96e",color:"#c8a96e"},
  progDone:{background:"#14301412",border:"1px solid #22c55e40",color:"#22c55e",cursor:"pointer"},

  configBody:{maxWidth:720,margin:"0 auto",padding:"26px 18px 60px",position:"relative",zIndex:1},
  clsGrid2:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:8},
  clsCard2:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:10,padding:"13px 8px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:5,fontFamily:"'Crimson Pro',serif",transition:"all .15s"},
  subGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:8},
  subCard:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:9,padding:"12px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:10,fontFamily:"'Crimson Pro',serif",textAlign:"left",transition:"all .15s"},
  subAbbr:{fontFamily:"'Playfair Display',serif",fontSize:11,fontWeight:700,minWidth:34,height:26,borderRadius:4,border:"1px solid",display:"flex",alignItems:"center",justifyContent:"center"},
  chapGrid:{display:"flex",flexDirection:"column",gap:5},
  chapCard:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:6,padding:"8px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:9,fontFamily:"'Crimson Pro',serif",textAlign:"left"},
  chapSel:{background:"#1a2a0a",border:"1px solid #c8a96e30"},
  inp:{width:"100%",background:"#0c140c",border:"1px solid #1a2a1a",color:"#e2d9c8",borderRadius:7,padding:"9px 12px",fontSize:13,fontFamily:"'Crimson Pro',serif",outline:"none",boxSizing:"border-box"},
  sel:{width:"100%",background:"#0c140c",border:"1px solid #1a2a1a",color:"#6a8a6a",borderRadius:7,padding:"9px 12px",fontSize:12,fontFamily:"'Crimson Pro',serif",outline:"none"},
  diffBtn:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:7,padding:"8px 14px",cursor:"pointer",display:"flex",flexDirection:"column",gap:2,fontFamily:"'Crimson Pro',serif"},
  addGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(95px,1fr))",gap:6,marginBottom:14},
  addCard:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:8,padding:"10px 6px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,fontFamily:"'Crimson Pro',serif"},
  addCardActive:{background:"#1a2a0a",border:"1px solid #c8a96e35"},
  secRow:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:8,padding:"10px 13px",display:"flex",alignItems:"center",gap:10},
  secRowIcon:{fontSize:18,color:"#c8a96e",minWidth:20},
  cntBtn:{background:"#070d07",border:"1px solid #1a2a1a",color:"#4a6a4a",width:25,height:25,borderRadius:5,cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Crimson Pro',serif"},
  cntVal:{fontFamily:"'Playfair Display',serif",fontSize:13,color:"#c8a96e",minWidth:26,textAlign:"center"},
  totalBox:{display:"flex",justifyContent:"space-between",alignItems:"center",background:"#0c140c",border:"1px solid #c8a96e18",borderRadius:8,padding:"11px 15px",marginTop:9},
  totalLbl:{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.14em",color:"#1e3e1e",textTransform:"uppercase"},
  totalVal:{fontFamily:"'Playfair Display',serif",fontSize:26,color:"#c8a96e",fontWeight:600},
  summBox:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:9,padding:"16px 18px"},
  summTitle:{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.14em",color:"#1e3e1e",textTransform:"uppercase",marginBottom:10},

  loadCrest:{width:86,height:86,borderRadius:"50%",border:"1px solid #c8a96e25",display:"flex",alignItems:"center",justifyContent:"center",background:"#0d160d",position:"relative",marginBottom:22},
  loadRing:{position:"absolute",inset:-3,borderRadius:"50%",border:"2px solid transparent",borderTopColor:"#c8a96e",animation:"spin 1.1s linear infinite"},

  paperOuter:{maxWidth:860,margin:"0 auto",padding:"18px 14px 56px",position:"relative",zIndex:1},
  paperDoc:{background:"#0d160d",border:"1px solid #1e2e1e",borderRadius:3,padding:"38px 36px 28px",position:"relative",boxShadow:"0 6px 48px rgba(0,0,0,.7),inset 0 1px 0 #1e2e1e",overflow:"hidden"},
  wm:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%) rotate(-35deg)",fontSize:76,fontFamily:"'Playfair Display',serif",color:"#c8a96e03",fontWeight:700,letterSpacing:"0.12em",pointerEvents:"none",userSelect:"none",zIndex:0,whiteSpace:"nowrap"},
  paperTop:{borderBottom:"3px double #c8a96e28",paddingBottom:14,marginBottom:14,textAlign:"center",position:"relative",zIndex:1},
  paperBoardTxt:{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:"0.18em",color:"#1e3e1e",textTransform:"uppercase",marginBottom:3},
  paperBoardTxt2:{fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:"0.14em",color:"#1a2a1a",marginBottom:8},
  paperTitle:{fontFamily:"'Playfair Display',serif",fontSize:24,color:"#e2d9c8",margin:"0 0 4px",letterSpacing:"0.06em",fontWeight:700},
  paperSubject:{fontFamily:"'Playfair Display',serif",fontSize:16,color:"#c8a96e",fontStyle:"italic",margin:"0 0 4px",fontWeight:400},
  paperSchool:{fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#2a4a2a",margin:0},
  metaTable:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",border:"1px solid #1a2a1a",borderRadius:3,overflow:"hidden",marginBottom:10,position:"relative",zIndex:1},
  metaCell:{padding:"8px 12px",borderRight:"1px solid #0f1f0f",display:"flex",flexDirection:"column"},
  metaK:{fontFamily:"'Crimson Pro',serif",fontSize:8,letterSpacing:"0.14em",color:"#1e3e1e",textTransform:"uppercase",marginBottom:2},
  metaV:{fontFamily:"'Playfair Display',serif",fontSize:12,color:"#6a8a6a"},
  studFields:{background:"#0a120a",border:"1px solid #1a2a1a",borderRadius:3,padding:"9px 13px",marginBottom:9,position:"relative",zIndex:1},
  studRow:{display:"flex",gap:20,marginBottom:3,flexWrap:"wrap"},
  studField:{fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#2a4a2a"},
  blank:{display:"inline-block",borderBottom:"1px solid #1e3e1e",minWidth:90},
  chapBanner:{background:"#0a120a",border:"1px solid #1a2a1a",borderRadius:3,padding:"6px 13px",marginBottom:9,position:"relative",zIndex:1},
  instrBox:{background:"#0a120a",border:"1px solid #1a2a1a",borderRadius:3,padding:"9px 13px",marginBottom:12,position:"relative",zIndex:1},
  instrHead:{fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:"0.14em",color:"#1e3e1e",textTransform:"uppercase",marginBottom:5},
  instrList:{margin:0,paddingLeft:16,color:"#2a4a2a",fontSize:11,fontFamily:"'Crimson Pro',serif",lineHeight:1.9},
  paperSec:{marginBottom:22,position:"relative",zIndex:1},
  secHdr:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,paddingBottom:9,borderBottom:"1px solid #1a2a1a"},
  secBadge:{fontFamily:"'Playfair Display',serif",fontSize:11,color:"#c8a96e",border:"1px solid #c8a96e28",borderRadius:3,padding:"2px 9px",whiteSpace:"nowrap",flexShrink:0},
  secHdrTitle:{fontFamily:"'Playfair Display',serif",fontSize:14,color:"#e2d9c8",fontWeight:600},
  secHdrInstr:{fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#2a4a2a",marginTop:2,fontStyle:"italic"},
  secMarksBadge:{background:"#1a2a0a",border:"1px solid #c8a96e20",color:"#c8a96e",borderRadius:3,padding:"3px 10px",fontSize:11,fontFamily:"'Crimson Pro',serif",whiteSpace:"nowrap",flexShrink:0},
  qBlock:{background:"#0a120a",border:"1px solid #0f1f0f",borderRadius:4,padding:"11px 13px"},
  qNum:{fontFamily:"'Playfair Display',serif",fontSize:11,color:"#c8a96e",minWidth:20,flexShrink:0,marginTop:1},
  qTxt:{fontFamily:"'Crimson Pro',serif",fontSize:14,color:"#8aaa8a",lineHeight:1.72,margin:"0 0 9px"},
  optsGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},
  optItem:{background:"#070d07",border:"1px solid #1a2a1a",borderRadius:4,padding:"6px 10px",fontSize:12,fontFamily:"'Crimson Pro',serif",color:"#3a5a3a",display:"flex",alignItems:"center",gap:7},
  optRight:{background:"#14301412",border:"1px solid #22c55e28",color:"#86efac"},
  optCirc:{width:18,height:18,borderRadius:"50%",border:"1px solid #1a2a1a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,flexShrink:0,color:"#1e3e1e"},
  matchCol:{background:"#070d07",border:"1px solid #1a2a1a",borderRadius:4,padding:"9px 11px"},
  matchHead:{fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:"0.1em",color:"#1e3e1e",textTransform:"uppercase",marginBottom:5},
  matchItem:{display:"flex",gap:7,fontSize:11,fontFamily:"'Crimson Pro',serif",color:"#3a5a3a",padding:"2px 0"},
  ansLine:{height:1,background:"#1a2a1a",margin:"7px 0",borderRadius:1},
  keyBox:{background:"#0f1f0a",border:"1px solid #22c55e18",borderRadius:4,padding:"6px 10px",marginTop:8,fontSize:11,fontFamily:"'Crimson Pro',serif"},

  quizBody:{maxWidth:680,margin:"0 auto",padding:"18px 14px 48px",position:"relative",zIndex:1},
  qNav:{display:"flex",gap:5,flexWrap:"wrap",marginBottom:14},
  qDot:{width:26,height:26,borderRadius:"50%",border:"1px solid #1a2a1a",background:"#0c140c",color:"#1e3e1e",fontSize:10,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Crimson Pro',serif"},
  qDotCur:{border:"2px solid #c8a96e",color:"#c8a96e",background:"#c8a96e10"},
  qDotDone:{border:"1px solid #22c55e30",color:"#22c55e",background:"#14301410"},
  quizCard:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:10,padding:22},
  qTypTag:{fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:"0.14em",color:"#c8a96e",border:"1px solid #c8a96e28",borderRadius:3,padding:"2px 8px"},
  quizQTxt:{fontFamily:"'Playfair Display',serif",fontSize:16,color:"#e2d9c8",lineHeight:1.65,margin:"12px 0 18px"},
  quizOpt:{background:"#070d07",border:"1px solid #1a2a1a",color:"#4a6a4a",borderRadius:7,padding:"10px 13px",cursor:"pointer",display:"flex",alignItems:"center",gap:9,fontSize:13,fontFamily:"'Crimson Pro',serif"},
  quizOptSel:{background:"#1a2a0a",border:"1px solid #c8a96e38",color:"#e2d9c8"},
  quizOptL:{width:20,height:20,borderRadius:"50%",border:"1px solid #1a2a1a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,flexShrink:0},
  quizTA:{width:"100%",background:"#070d07",border:"1px solid #1a2a1a",color:"#b8c8b8",borderRadius:7,padding:"10px 13px",fontSize:13,fontFamily:"'Crimson Pro',serif",resize:"vertical",outline:"none",boxSizing:"border-box"},

  resBody:{maxWidth:680,margin:"0 auto",padding:"20px 14px 56px",position:"relative",zIndex:1},
  scoreCard:{background:"#0c140c",border:"1px solid #1a2a1a",borderRadius:10,padding:"26px 20px",textAlign:"center",marginBottom:22},
  gradeRing:{width:74,height:74,borderRadius:"50%",border:"4px solid",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:700,margin:"0 auto 8px",fontFamily:"'Playfair Display',serif"},
  fbCard:{background:"#0c140c",border:"1px solid",borderRadius:8,padding:"11px 13px",marginBottom:7},

  strip:{display:"flex",gap:5,padding:"7px 12px",overflowX:"auto",borderBottom:"1px solid #0f1f0f",flexShrink:0},
  chip:{background:"#0c140c",border:"1px solid #1a2a1a",color:"#1e3e1e",borderRadius:14,padding:"4px 11px",fontSize:11,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,fontFamily:"'Crimson Pro',serif"},
  chatArea:{flex:1,overflowY:"auto",padding:"13px 14px",display:"flex",flexDirection:"column",gap:10,position:"relative",zIndex:1},
  msgRow:{display:"flex",gap:7,alignItems:"flex-end"},
  ava:{fontFamily:"'Playfair Display',serif",fontSize:13,color:"#c8a96e",width:22,height:22,borderRadius:"50%",border:"1px solid #c8a96e28",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},
  bub:{maxWidth:"80%",borderRadius:11,padding:"10px 14px",fontSize:13,fontFamily:"'Crimson Pro',serif"},
  bubU:{background:"#1a2a0a",border:"1px solid #c8a96e28",color:"#e2d9c8",borderBottomRightRadius:3},
  bubA:{background:"#0c140c",border:"1px solid #1a2a1a",color:"#6a8a6a",borderBottomLeftRadius:3},
  quickRow:{padding:"5px 11px",display:"flex",gap:5,overflowX:"auto",borderTop:"1px solid #0f1f0f",flexShrink:0},
  quickBtn:{background:"#0c140c",border:"1px solid #1a2a1a",color:"#2a4a2a",borderRadius:14,padding:"4px 12px",fontSize:10,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,fontFamily:"'Crimson Pro',serif"},
  chatRow:{display:"flex",gap:7,padding:"8px 11px",borderTop:"1px solid #0f1f0f",flexShrink:0},
  chatInp:{flex:1,background:"#0c140c",border:"1px solid #1a2a1a",color:"#e2d9c8",borderRadius:20,padding:"9px 16px",fontSize:13,fontFamily:"'Crimson Pro',serif",outline:"none"},
  sendBtn:{background:"linear-gradient(135deg,#1a3a1a,#243324)",color:"#c8a96e",border:"1px solid #c8a96e28",borderRadius:"50%",width:36,height:36,fontSize:15,cursor:"pointer",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},
};

const CSS = `
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes bounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
button:hover{opacity:.82}
input::placeholder,textarea::placeholder{color:#1e3e1e}
select option{background:#0c140c}
::-webkit-scrollbar{width:3px;height:3px}
::-webkit-scrollbar-track{background:#0c140c}
::-webkit-scrollbar-thumb{background:#1a2a1a;border-radius:2px}
`;
