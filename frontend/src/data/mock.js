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

// Map region data - adjusted coordinates (moved diagonally left-bottom by 5 pixels)
export const mapRegions = [
  {
    id: "about",
    title: "About The Explorer",
    coords: "698,186,660,250,644,290,676,313,728,294,756,307,806,296,832,260,831,231,787,170",
    centerX: 738,
    centerY: 242
  },
  {
    id: "work",
    title: "Work Experience Bay",
    coords: "1162,578,1212,604,1228,644,1251,662,1281,677,1294,663,1327,663,1344,658,1353,637,1375,636,1379,623,1386,610,1406,590,1417,568,1197,559",
    centerX: 1290,
    centerY: 620
  },
  {
    id: "skills",
    title: "Isle of Skills",
    coords: "1032,811,980,829,990,871,1034,906,1083,921,1131,899,1180,864,1190,840,1105,808,1051,798",
    centerX: 1085,
    centerY: 860
  },
  {
    id: "projects",
    title: "Project Archipelago",
    coords: "524,552,554,541,583,500,611,526,650,491,694,530,774,583,720,594,728,616,745,620,729,631,710,633,711,644,714,652,722,662,728,666,698,665,679,663,667,662,660,671,650,677,641,685,627,688,616,690,606,690,593,688,576,684,559,682,549,674,540,669,532,663,521,647,511,637,494,636,486,636,477,632,486,621,481,602,496,591",
    centerX: 625,
    centerY: 595
  },
  {
    id: "legend",
    title: "Legend",
    coords: "75,498,336,689",
    isRect: true,
    centerX: 205,
    centerY: 593
  }
];