/* ALL SITE CONTENT LIVES HERE. Edit this file, then run `npm run build`. */

export const person = {
  name: 'Prajwal Ghinmine',
  fullName: 'Prajwal Pralhad Ghinmine',
  headline: 'I build machine learning into apps people can use.',
  role: 'M.Tech student in AI & Data Science at IIT (ISM) Dhanbad, looking for machine learning engineer and data scientist roles.',
  summary:
    'I have built computer-vision systems, LLM-powered apps and end-to-end ML models in Python, and analysed business data with SQL, Power BI and Tableau. My thesis research is on TinyML and optimization for IoT networks.',
  email: 'prajwalghinmine@gmail.com',
  github: 'https://github.com/Prajwalghinmine',
  linkedin: 'https://www.linkedin.com/in/prajwal-pralhad-ghinmine-a13795255',
  resume: '/Prajwal-Ghinmine-Resume.pdf',
};

/* node: position of the project in the hero network, 0-100 across and down.
   flow: columns of the architecture diagram, left to right.
   repo / demo: leave empty to hide the link. */
export const missions = [
  {
    id: 'third-eye',
    fact: ['88', 'face parts to build a sketch from'],
    name: 'Third Eye',
    short: 'Forensic face sketches',
    title: 'Turn an eyewitness description into a face sketch, then search for a match',
    status: 'Working build',
    node: [30, 20],
    problem:
      'A witness remembers a face, but investigators need something they can search with. Matching a pencil sketch against photographs is hard, because the two look so different.',
    role: 'Built the web app: the sketch tools, the matching pipeline, the login security and the tests. It began as a 7th-semester Java project and was rebuilt in Python.',
    approach: [
      'Officers assemble a face from 88 parts on a drag-and-drop canvas, or describe it and let a Hugging Face model draw it.',
      'A local engine blends a face embedding with outline and texture features. It also turns each photo into a sketch before comparing.',
      'AWS Rekognition can search as a second engine. Results are ranked and exported as a PDF that calls them leads, not proof.',
    ],
    note: 'No accuracy figure yet: the evaluation script is written, but it still has to be run on a public benchmark.',
    stack: ['Python', 'Streamlit', 'OpenCV (YuNet, SFace)', 'AWS Rekognition & S3', 'Hugging Face', 'SQLite', 'pytest'],
    flow: [['Witness description'], ['Sketch canvas', 'AI sketch'], ['Local face engine', 'AWS Rekognition'], ['Ranked leads'], ['PDF report']],
    repo: 'https://github.com/Prajwalghinmine/third-eye-forensic-sketch',
    demo: '',
    shots: [
      { video: '/video/third-eye-demo.mp4', src: 'third-eye-demo', w: [640, 1280], size: [1280, 800], alt: 'Third Eye demo: a face is assembled in the sketch studio, then matched against fictional records', caption: 'Demo: build a sketch, then search for a match. Every person shown is fictional.' },
      { src: 'third-eye-studio', w: [640, 1140], size: [1140, 720], alt: 'Third Eye sketch studio with a library of head shapes beside a pencil face on the canvas', caption: 'Sketch studio' },
      { src: 'third-eye-records', w: [640, 1140], size: [1140, 720], alt: 'Third Eye records page showing composite faces of fictional people', caption: 'Records, filled with fictional demo profiles' },
    ],
  },
  {
    id: 'kairos',
    fact: ['3', 'layers of understanding: Groq, Cohere, then offline rules'],
    name: 'A.I. Kairos',
    short: 'Voice desktop assistant',
    title: 'A Windows assistant you talk to, that acts on your PC and answers out loud',
    status: 'Working build',
    node: [71, 15],
    problem:
      'Everyday computer tasks mean hopping between apps. Kairos takes one spoken or typed request, works out what you want, and does it.',
    role: 'Built the assistant: intent handling, desktop actions, voice in and out, storage and the interface.',
    approach: [
      'An LLM turns each request into commands. Groq answers first, Cohere is the backup, and a rules engine takes over if neither can be reached.',
      'It opens apps, controls volume and brightness, searches the web, sets reminders, and creates images and PowerPoint files.',
      'Chats and reminders are kept in MongoDB, with local files as a fallback when the database is down.',
    ],
    stack: ['Python', 'PyQt5', 'Groq & Cohere APIs', 'MongoDB', 'SpeechRecognition', 'Edge-TTS', 'pytest'],
    flow: [['Voice', 'Text'], ['Intent classifier'], ['Action dispatcher'], ['Desktop control', 'Chat & web search', 'Images & slides'], ['Spoken reply']],
    repo: 'https://github.com/Prajwalghinmine/AI-Kairos',
    demo: '',
    shots: [
      { video: '/video/kairos-demo.mp4', src: 'kairos-demo', w: [640, 1280], size: [1280, 800], alt: 'Kairos demo: a typed request is answered, then voice mode opens and replies', caption: 'Interface walkthrough with a scripted example.' },
      { src: 'kairos-chat', w: [640, 1280], size: [1280, 761], alt: 'Kairos chat window with neon panels, setting the volume and answering a maths question', caption: 'Two requests in one sentence' },
      { src: 'kairos-welcome', w: [640, 1280], size: [1280, 761], alt: 'Kairos start screen with suggested commands and a glowing ring', caption: 'Start screen' },
    ],
  },
  {
    id: 'thesis',
    fact: ['4', 'other optimizers it is compared with'],
    name: 'TinyML thesis',
    short: 'Energy-aware sensor networks',
    title: 'Help battery-powered sensor networks live longer by sending less, and sending smarter',
    status: 'In progress',
    node: [84, 50],
    problem:
      'Wireless sensors run on batteries, and radio transmission uses most of that energy. Nodes that relay for everyone else die first and leave a hole in the network.',
    role: 'M.Tech thesis research at IIT (ISM) Dhanbad: design, simulation and statistical testing.',
    approach: [
      'Cluster heads are chosen with the Draco Lizard Optimizer, weighing remaining energy, distance to the base station and distance inside the cluster.',
      'A tiny model on each node filters out routine readings before they are transmitted.',
      'The optimizer is benchmarked against four recent alternatives. Multi-hop and UAV data collection come next.',
    ],
    note: 'Results will be shared after the thesis is complete.',
    stack: ['Python', 'TensorFlow Lite', 'NumPy', 'SciPy', 'Metaheuristic optimization', 'pytest'],
    flow: [['Sensor nodes'], ['On-node TinyML filter'], ['Cluster heads picked by DLO'], ['Multi-hop / UAV (next)'], ['Base station']],
    repo: '',
    demo: '',
    visual: 'network',
  },
  {
    id: 'heart',
    fact: ['83.6%', 'accuracy after removing a data leak'],
    name: 'Heart disease',
    short: 'Leak-free prediction',
    title: 'Predict heart-disease risk, and report a number that can be trusted',
    status: 'Completed',
    node: [63, 82],
    problem:
      'An early version scored 88%, which looked great and was wrong. Test data had leaked into training, so the score was inflated.',
    role: 'ML intern at Academy of Skill Development. Handled cleaning, modelling, evaluation and the Streamlit app.',
    approach: [
      'Rebuilt preprocessing so every step learns from training data only.',
      'Compared 7 models with nested cross-validation on the UCI Cleveland dataset: 303 patients, 13 clinical features.',
      'Chose logistic regression, because it matched the complex models and every prediction can be explained.',
    ],
    note: 'Educational project, not a medical device.',
    metrics: [['0.92', 'ROC-AUC'], ['7', 'models compared'], ['61', 'held-out patients']],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'Streamlit', 'pytest'],
    flow: [['Patient data'], ['Clean & split'], ['Nested cross-validation'], ['Logistic regression'], ['Streamlit app']],
    repo: '',
    demo: '',
    shots: [
      { src: 'heart-form', w: [640, 1280], size: [1280, 800], alt: 'Heart disease prediction form with clinical inputs such as age and blood pressure', caption: 'Clinical inputs' },
      { src: 'heart-result', w: [640, 1280], size: [1280, 800], alt: 'Prediction for an example patient, with the model metrics table: accuracy 0.836 and ROC-AUC 0.923', caption: 'Example prediction and the model\'s test scores' },
    ],
  },
  {
    id: 'vendor',
    fact: ['$2.71M', 'found tied up in unsold stock'],
    name: 'Vendor analysis',
    short: 'Retail purchasing insights',
    title: 'Find which vendors earn their shelf space, and where cash is stuck',
    status: 'Completed',
    node: [22, 72],
    problem:
      'Sales, purchases, prices and invoices sat in separate files, so nobody could see which vendors were profitable or which stock was not moving.',
    role: 'Data pipeline, analysis, Power BI dashboard and the written recommendations.',
    approach: [
      'Python loads six CSV files into SQLite, and SQL joins them into one vendor summary table.',
      'Exploratory analysis, confidence intervals and a hypothesis test compare margins on high- and low-selling products.',
      'The report recommends spreading purchases across more vendors and clearing slow stock.',
    ],
    stack: ['Python', 'SQL', 'SQLite', 'Pandas', 'SciPy', 'Power BI'],
    flow: [['6 CSV files'], ['SQLite database'], ['SQL vendor summary'], ['Statistical analysis'], ['Power BI dashboard', 'PDF report']],
    repo: '',
    demo: '',
    visual: 'vendor',
  },
];

/* Places a skill can be proven besides the missions above. */
export const otherProof = [
  { id: 'gimatex', name: 'Gimatex traineeship', short: 'Sales dashboards' },
  { id: 'coursework', name: 'Coursework', short: 'B.Tech and M.Tech' },
];

/* hero: [x, y] puts the skill in the hero network. small: its name is always shown; others show it on hover. */
export const skillGroups = [
  { name: 'Languages', skills: [
    { id: 'python', name: 'Python', proof: ['third-eye', 'kairos', 'thesis', 'heart', 'vendor'], hero: [49, 46], small: true },
    { id: 'sql', name: 'SQL', proof: ['vendor', 'gimatex'], hero: [7, 88], small: true },
    { id: 'html-css', name: 'HTML/CSS', proof: ['third-eye', 'vendor'] },
    { id: 'cpp', name: 'C++', proof: ['coursework'] },
  ] },
  { name: 'Data science & ML', skills: [
    { id: 'scikit-learn', name: 'scikit-learn', proof: ['heart', 'thesis'], hero: [87, 76] },
    { id: 'xgboost', name: 'XGBoost', proof: ['heart'], hero: [83, 94] },
    { id: 'tensorflow', name: 'TensorFlow Lite', proof: ['thesis'], hero: [90, 31], small: true },
    { id: 'opencv', name: 'OpenCV', proof: ['third-eye'], hero: [10, 8], small: true },
    { id: 'pandas', name: 'Pandas', proof: ['heart', 'vendor', 'thesis'], hero: [42, 92] },
    { id: 'numpy', name: 'NumPy', proof: ['heart', 'thesis'] },
    { id: 'scipy', name: 'SciPy', proof: ['thesis', 'vendor'] },
    { id: 'plots', name: 'Matplotlib & Seaborn', proof: ['heart', 'vendor'] },
  ] },
  { name: 'AI & apps', skills: [
    { id: 'llm', name: 'LLM APIs', proof: ['kairos'], hero: [90, 6], small: true },
    { id: 'hugging-face', name: 'Hugging Face', proof: ['third-eye', 'kairos'], hero: [50, 5] },
    { id: 'streamlit', name: 'Streamlit', proof: ['third-eye', 'heart'], hero: [32, 48] },
    { id: 'pyqt5', name: 'PyQt5', proof: ['kairos'] },
  ] },
  { name: 'Databases', skills: [
    { id: 'sqlite', name: 'SQLite', proof: ['third-eye', 'vendor'], hero: [8, 48] },
    { id: 'mongodb', name: 'MongoDB', proof: ['kairos'], hero: [66, 34] },
    { id: 'mysql', name: 'MySQL', proof: ['coursework'] },
    { id: 'postgresql', name: 'PostgreSQL', proof: ['coursework'] },
  ] },
  { name: 'BI & visualization', skills: [
    { id: 'power-bi', name: 'Power BI', proof: ['vendor', 'gimatex'] },
    { id: 'tableau', name: 'Tableau', proof: ['gimatex'] },
    { id: 'excel', name: 'MS Excel', proof: ['gimatex'] },
  ] },
  { name: 'Cloud, web & tools', skills: [
    { id: 'aws', name: 'AWS S3 & Rekognition', proof: ['third-eye'], hero: [9, 30] },
    { id: 'pytest', name: 'pytest', proof: ['third-eye', 'kairos', 'heart', 'thesis'] },
    { id: 'git', name: 'Git & GitHub', proof: ['third-eye', 'kairos'] },
    { id: 'bootstrap', name: 'Bootstrap', proof: ['vendor'] },
    { id: 'laravel', name: 'Laravel', proof: ['coursework'] },
  ] },
];

/* kind: 'education' or 'work'. Newest first. */
export const timeline = [
  { when: '2025 – 2027', kind: 'education', title: 'M.Tech, Artificial Intelligence & Data Science', place: 'IIT (ISM) Dhanbad', detail: 'CGPA 8.08. Thesis on TinyML and optimization for IoT sensor networks.' },
  { when: 'Jan – Apr 2025', kind: 'work', title: 'ML Intern', place: 'Academy of Skill Development, remote', detail: 'Built and deployed a heart-disease prediction app, and fixed a data leak that had inflated its accuracy.' },
  { when: 'Jun – Jul 2024', kind: 'work', title: 'Data Analyst Trainee', place: 'Gimatex Industries, Wani', detail: 'Cleaned and validated sales data, then built Power BI and Tableau dashboards for the sales management team.' },
  { when: 'Dec 2023 – Jan 2024', kind: 'work', title: 'Industrial Trainee', place: 'Hinganghat Integrated Textile Park', detail: 'Documented ERP workflows and software requirements for production planning and supply chain.' },
  { when: '2021 – 2025', kind: 'education', title: 'B.Tech, Information Technology', place: 'Government College of Engineering, Aurangabad', detail: 'CGPA 8.399. Class representative for two years, and development team coordinator for the national-level WINGS 2024 event.' },
];
