// EDIT THIS FILE to update your portfolio. Keep quotes and commas intact.
// Empty optional URLs hide their links. Dates and publication statuses are explicit.
window.PORTFOLIO = {
  name: 'Amantha Mawathage',
  role: 'Ph.D. student & Graduate Research Assistant',
  institution: 'University of Virginia',
  location: 'Charlottesville, Virginia',
  email: 'nbu4pu@virginia.edu',
  github: 'https://github.com/AmanthaM99',
  linkedin: 'https://www.linkedin.com/in/amantha-mawathage',
  cvUrl: '', // Example: assets/Amantha-Mawathage-CV.pdf (upload a public CV first)
  portrait: '', // Example: assets/portrait.jpg
  headline: 'Understanding plasma. Advancing propulsion.',
  introduction: 'I study kinetic plasma physics and computational methods for electric propulsion. My work connects aerospace engineering with high-performance scientific computing.',
  about: 'I am a Ph.D. student and Graduate Research Assistant in Mechanical and Aerospace Engineering at the University of Virginia. My research focuses on computational plasma propulsion, including Vlasov and particle-in-cell methods, plasma instabilities, and parallel CPU/GPU simulations. Before UVA, I studied aeronautical engineering at the University of Moratuwa and worked across research, engineering education, aircraft design, and student engineering teams.',
  research: [
    {title:'Kinetic plasma simulation', tag:'PLASMA PHYSICS', description:'Comparing Vlasov and particle-in-cell approaches under equivalent physical and numerical conditions to understand kinetic phenomena relevant to electric propulsion.', topics:['Vlasov methods','Particle-in-cell','Plasma instabilities']},
    {title:'Scientific computing at scale', tag:'COMPUTATIONAL METHODS', description:'Running and post-processing parallel CPU and GPU simulations, with attention to numerical diagnostics and the behavior of computational models.', topics:['High-performance computing','MPI','Numerical diagnostics']},
    {title:'Dynamics of propulsion', tag:'AEROSPACE SYSTEMS', description:'Investigating thermoacoustic instabilities in rotating detonation engines using sparse identification of nonlinear dynamics (SINDy).', topics:['SINDy','Thermoacoustics','Rotating detonation']}
  ],
  publications: [
    {image:'',imageAlt:'',doi:'',year:2026,title:'Numerical Grid Instability in the Semi-Lagrangian Grid-based Vlasov Method: Comparisons with Momentum-Conserving PIC.',authors:'A. Mawathage and Chen Cui',venue:'Manuscript in preparation',status:'In preparation',url:''},
    {image:'',imageAlt:'',doi:'10.1016/j.measurement.2026.122285',year:2026,title:'Correcting Time Offsets and Enclosure-Induced Measurement Distortions in LiDAR-Camera Systems.',authors:'P. Ranasinghe, D. Patra, A. Mawathage, B. Banerjee, C. Ye, B. Nan, and S. Raval',venue:'Measurement',status:'Journal article',url:'https://doi.org/10.1016/j.measurement.2026.122285'},
    {image:'',imageAlt:'',doi:'10.1109/MERCon67903.2025.11217050',year:2025,title:'Enhancing Combustion Performance in KNSU Solid Rocket Propellants: Experimental Study of Coconut Shell Charcoal as a Sustainable Additive.',authors:'S. A. Mawathage, U. W. M. D. Dissanayaka, K. Yathushanan, and S. Jayasekara',venue:'Moratuwa Engineering Research Conference • IEEE co-sponsored',status:'Conference paper',note:'Best Paper Award nominee',url:'https://doi.org/10.1109/MERCon67903.2025.11217050'},
    {image:'',imageAlt:'',doi:'10.3844/ajeassp.2025.89.97',year:2025,title:'An Investigation of Mold Cavity Pressure of Self-Clamping Molds During Solid Tire Manufacturing.',authors:'S. A. Mawathage, J. A. I. Sanjeewa, and N. D. Jayaweera',venue:'American Journal of Engineering and Applied Sciences',status:'Journal article',url:'https://doi.org/10.3844/ajeassp.2025.89.97'},
    {image:'',imageAlt:'',doi:'',year:2025,title:'Finite Element Analysis of Self-Clamping Solid Tyre Manufacturing Moulds.',authors:'S. A. Mawathage, J. A. I. Sanjeewa, and N. D. Jayaweera',venue:'International Conference on Computational and Mathematical Modelling, University of Colombo',status:'Conference paper',url:''}
  ],
  projects: [
    {image:'',imageAlt:'',title:'Rocket motor & integrated test bench',category:'Propulsion',date:'2023–2024',summary:'Small-scale rocket-motor development and a test system for thrust measurement, data collection, and performance analysis.',detail:'Final-year project at the University of Moratuwa, supervised by Prof. Saliya Jayasekara and Dr. Nalaka Samaraweera. The design balanced cost, thrust, stability, and propellant performance for a target altitude of 10,000 ft; this is a design target, not a claimed achieved flight altitude.',url:''},
    {image:'',imageAlt:'',title:'Blended-wing-body aerodynamics',category:'Simulation',date:'2024',summary:'Computational exploration of a subsonic blended-wing-body aircraft, evaluated against available experimental data.',detail:'Reproduced a published CFD study, then used iterative model changes and sensitivity analysis to examine the influence of simulation settings on aerodynamic predictions.',url:''},
    {image:'',imageAlt:'',title:'Aircraft propeller design',category:'Design',date:'2024',summary:'Twin-bladed propeller design using blade-element theory, supported by MATLAB calculations and a SolidWorks model.',detail:'Designed for a prescribed operating condition, with hand calculations, an Excel/MATLAB calculation routine, user documentation, and a three-dimensional CAD model.',url:''},
    {image:'',imageAlt:'',title:'Mould pressure & structural analysis',category:'Simulation',date:'2024–2025',summary:'Numerical and experimental investigation of self-clamping mould assemblies for solid-tyre manufacturing.',detail:'Research at the University of Moratuwa with Prof. Nirosh Jayaweera. Derived generalized equations for mould-cavity pressure to support prediction of maximum pressure, fatigue loading, and clamping requirements.',url:''},
    {image:'',imageAlt:'',title:'Autonomous VTOL aircraft',category:'Leadership',date:'2021–2022',summary:'Led MORA Avions through autonomous aircraft design for the IMechE UAS Challenge 2022.',detail:'Managed task allocation, progress, external relations, and the image-processing subsystem. The team placed second in the virtual competition and received a GBP 250 RS Components UAS development grant.',url:''},
    {image:'',imageAlt:'',title:'Formula Student electric vehicle',category:'Leadership',date:'2023–2024',summary:'Chief Operations Officer of Team FalconE Racing, supporting Sri Lanka’s first Formula Student electric vehicle.',detail:'Coordinated operations, technical activities, stakeholder engagement, and sponsorship acquisition. Helped secure over LKR 3.5 million in support. The team finished 10th overall and won the Best Looking Car Award at Formula Bharat 2024.',url:''},
    {image:'',imageAlt:'',title:'Glider wing twist',category:'Simulation',date:'2025',summary:'Analytical and computational investigation of aerodynamic twist, stability, and the glider flight envelope.',detail:'Graduate research at the University of Moratuwa under Dr. Nalaka Samaraweera, January–May 2025.',url:''},
    {image:'',imageAlt:'',title:'Industrial powder feeding system',category:'Design',date:'2023–2024',summary:'Process optimization for the calcium carbonate powder feeding system at Lankem Paints PLC.',detail:'Analyzed production flow, operating constraints, and resource allocation. Presented an optimized process concept with a supporting financial plan, advised by Dr. J. R. Gamage and Prof. Himan Punchihewa.',url:''}
  ],
  experience: [
    {date:'May 2026–Present',title:'Graduate Research Assistant',organization:'University of Virginia',description:'Computational plasma propulsion • kinetic modelling • parallel CPU/GPU simulations.'},
    {date:'Oct 2025–Present',title:'Graduate Researcher',organization:'Thermoacoustic instabilities in rotating detonation engines',description:'SINDy-based modelling under the supervision of Shehara Perera, Ph.D. candidate at the University of Cambridge.'},
    {date:'Jan 2025–May 2026',title:'Temporary Lecturer (Teaching Assistant)',organization:'University of Moratuwa',description:'Supported lectures, laboratories, projects, and assessment across mechanics, thermodynamics, manufacturing, aircraft systems, structures, and computer-aided engineering.'},
    {date:'Aug 2025–May 2026',title:'Visiting Lecturer',organization:'ESOFT College of Engineering and Technology',description:'Taught computational fluid dynamics and finite element analysis for Pearson BTEC Levels 4 and 5 Higher National engineering programs.'},
    {date:'Aug 2024–Jan 2025',title:'Temporary Instructor',organization:'University of Moratuwa',description:'Laboratory instruction in aircraft propulsion, turbomachinery, aerodynamics, CFD, mechanics, and engineering design.'},
    {date:'Apr–Jul 2023',title:'Trainee Aeronautical Engineer',organization:'SriLankan Airlines',description:'Exposure to commercial-aircraft maintenance workshops and wide-body and narrow-body aircraft hangars.'},
    {date:'Dec 2022–Aug 2023',title:'Mechanical Design Engineer',organization:'Curacell Innovations (Private) Limited',description:'Part-time mechanical design using SolidWorks and AutoCAD, alongside additive manufacturing of PLA and ABS components.'}
  ],
  education: [
    {date:'May 2026–Present',title:'Ph.D., Mechanical and Aerospace Engineering',organization:'University of Virginia',description:'Computational plasma propulsion and high-performance scientific computing.'},
    {date:'Dec 2019–Jul 2024',title:'B.Sc. Engineering (Honours)',organization:'University of Moratuwa',description:'Aeronautical Engineering specialization • Dean’s List, semesters 2 and 8.'},
    {date:'Jan–Jun 2019',title:'Diploma in Web Engineering',organization:'ESOFT Metro College',description:'Pearson Assured • HTML, CSS, JavaScript, PHP, and MySQL.'}
  ],
  skills: [
    {title:'Code & computing',items:'Python · C++ · MATLAB · Arduino · Linux · SLURM · MPI · CPU/GPU simulations'},
    {title:'Modelling & analysis',items:'Kinetic plasma modelling · Vlasov · Particle-in-cell · CFD · Finite element analysis · Scientific visualization'},
    {title:'Engineering tools',items:'ANSYS · COMSOL Multiphysics · SolidWorks · AutoCAD · STAR-CCM+ · SimScale · Fusion 360'},
    {title:'Research & collaboration',items:'Scientific writing · Experimental design · Technical presentations · Undergraduate mentoring · Project coordination'}
  ],
  awards: ['Dean’s List, University of Moratuwa — semesters 2 and 8','Best Paper Award nominee, Moratuwa Engineering Research Conference — 2025','Formula Bharat: 10th overall & Best Looking Car Award — 2024 (team)','IMechE UAS Challenge: second in virtual competition — 2022 (team)','RS Components UAS development grant: GBP 250 (team)'],
  service: ['Local Organizing Chair and Main Contact, Engineering Research Unit Symposium, University of Moratuwa — 2024 & 2025','Director of Marketing, IESL Junior Inventor of the Year competition — 2021','Soyuru Sathkara educational seminars for rural Grade 11 students, Kalutara District — 2020','Community initiative supporting organic farming and waste reduction in Sri Lanka’s Western Province — 2022'],
  memberships: ['Associate Engineer, Engineering Council Sri Lanka — 2025–Present','Associate Member, Institution of Engineers Sri Lanka — 2025–Present','SGAC, Student Affiliate Member — 2024–2025','Royal Aeronautical Society, Student Member — 2023–2024','IMechE, Student Member — 2021–2024','IESL, Student Member — 2021–2024'],
  news: [], // Optional: {date:'2027-01', text:'Your update', url:''}
  updated: 'December 2026'
};
