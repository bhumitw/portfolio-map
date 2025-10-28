// Mock data extracted from resume
export const portfolioData = {
  about: {
    name: "Bhumit Wadhwani",
    title: "AI/ML Engineer & Data Scientist",
    tagline: "Charting New Territories in AI & Machine Learning",
    bio: "An explorer of the digital realm, navigating through the vast seas of data and artificial intelligence. With a Master's degree from UW-Milwaukee (GPA 3.97/4.00) and battle-tested experience from Teradata, I've charted courses through complex data landscapes, built intelligent systems, and discovered treasures in the form of insights and innovations.",
    location: "Milwaukee, WI",
    phone: "414-308-5088",
    email: "wbhumit@gmail.com",
    linkedin: "linkedin.com/in/bhumit-wadhwani",
    github: "github.com/wbhumit"
  },
  
  skills: {
    languages: ["Python (Advanced)", "R", "SQL", "Shell Scripting"],
    aiml: ["TensorFlow", "PyTorch", "scikit-learn", "Transformers", "FAISS", "MLflow", "YOLOv5", "Whisper", "LLaMA"],
    dataCloud: ["Azure (OpenAI, Custom Vision)", "Teradata Cloud", "PostgreSQL", "Power BI", "Docker"],
    domains: ["Computer Vision", "NLP", "GenAI", "Predictive Modeling", "MLOps", "RAG", "Time Series Analysis"]
  },
  
  workExperience: [
    {
      company: "University of Wisconsin-Milwaukee",
      role: "AI Research Assistant",
      period: "Mar 2025 - Present",
      location: "Milwaukee, WI",
      achievements: [
        "Developing state-of-the-art video-to-story AI system achieving 71.3% accuracy on topic classification (vs 57.5% baseline)",
        "Engineered multimodal pipeline integrating YOLOv8, Whisper, BLIP-2, and GPT-3.5/Llama for video understanding tasks",
        "Achieved 35% improvement over baselines on 8/9 long-form video understanding benchmarks without any model training",
        "Performed downstream tasks from curated dataset of 1,002 annotated video advertisements for persuasion strategy identification"
      ]
    },
    {
      company: "Sabhya Technologies",
      role: "Machine Learning Engineer",
      period: "Mar 2025 - Present",
      location: "Milwaukee, WI",
      achievements: [
        "Led development and productionization of $50K AI chatbot project for Woodway Treadmills",
        "Built RAG pipeline using Groq API (Llama-4), FAISS vector database, and semantic search",
        "Developed full-stack solution with FastAPI backend, PostgreSQL, and Epicor ERP integration",
        "Implemented NLU based intent classification and intelligent routing system"
      ]
    },
    {
      company: "Teradata",
      role: "Database Administrator & Release Management Engineer",
      period: "Aug 2018 - Jan 2023",
      location: "Pune, India",
      achievements: [
        "Managed 406 TB (Unilever) and 84 TB (Commonwealth Bank) databases with 99.9% uptime",
        "Achieved 90%+ reduction in reporting time by automating workflows with Python and Shell",
        "Improved query efficiency by 28% via statistical analysis and index optimization",
        "Orchestrated migration of Unilever's on-premise system to Azure Vantage, reducing query latency by 35%",
        "Awarded Employee of the Quarter, 3 Spot Awards, and 3 Best Project Awards"
      ]
    }
  ],
  
  projects: [
    {
      name: "AI-Driven Video Indexing Pipeline",
      date: "Dec 2024",
      technologies: ["Python", "YOLOv5", "Whisper", "CLIP", "LLaMA 3.1", "OpenCV"],
      description: "Built multimodal pipeline fusing speech-to-text, visual embeddings, and semantic analysis for intelligent video tagging. Implemented temporal consensus algorithm for robust OCR and automated keyframe extraction."
    },
    {
      name: "Enterprise Chatbot Platform",
      date: "Nov 2024",
      technologies: ["Python", "Azure OpenAI", "Flask", "RAG", "PostgreSQL"],
      description: "Developed RAG chatbot using GPT-3.5 reducing help desk workload by 120+ hours/month. Designed scalable architecture supporting session continuity and real-time analytics dashboard."
    },
    {
      name: "Predictive Sales & Income Modeling",
      date: "Sep 2024",
      technologies: ["XGBoost", "RandomForest", "Python"],
      description: "Built ML models achieving 92% accuracy for Walmart sales forecasting and census-based income prediction."
    }
  ],
  
  education: [
    {
      degree: "Master of Science in Data Science",
      university: "University of Wisconsin-Milwaukee",
      gpa: "3.97/4.00",
      graduation: "Dec 2024",
      location: "Milwaukee, WI",
      note: "Northwestern Mutual Data Science Institute Center of Excellence Scholarship"
    },
    {
      degree: "Bachelor of Engineering in Information Technology",
      university: "International Institute of Information Technology (Pune University)",
      graduation: "2018",
      location: "Pune, India",
      note: "First Class with Distinction"
    }
  ]
};

// Map region data - adjusted coordinates
// Legend moved left-bottom by 5px
// All other polygons moved down by 5px
export const mapRegions = [
  {
    id: "about",
    title: "About The Explorer",
    coords: "698,191,660,255,644,295,676,318,728,299,756,312,806,301,832,265,831,236,787,175",
    centerX: 738,
    centerY: 247
  },
  {
    id: "work",
    title: "Work Experience Bay",
    coords: "1162,583,1212,609,1228,649,1251,667,1281,682,1294,668,1327,668,1344,663,1353,642,1375,641,1379,628,1386,615,1406,595,1417,573,1197,564",
    centerX: 1290,
    centerY: 625
  },
  {
    id: "skills",
    title: "Isle of Skills",
    coords: "1032,816,980,834,990,876,1034,911,1083,926,1131,904,1180,869,1190,845,1105,813,1051,803",
    centerX: 1085,
    centerY: 865
  },
  {
    id: "projects",
    title: "Project Archipelago",
    coords: "524,557,554,546,583,505,611,531,650,496,694,535,774,588,720,599,728,621,745,625,729,636,710,638,711,649,714,657,722,667,728,671,698,670,679,668,667,667,660,676,650,682,641,690,627,693,616,695,606,695,593,693,576,689,559,687,549,679,540,674,532,668,521,652,511,642,494,641,486,641,477,637,486,626,481,607,496,596",
    centerX: 625,
    centerY: 600
  },
  {
    id: "legend",
    title: "Legend",
    coords: "70,503,331,694",
    isRect: true,
    centerX: 200,
    centerY: 598
  }
];