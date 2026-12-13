// =====================================================================
//  All site content lives here. Edit this file, not index.html.
//  roles: "ds" = Data Scientist, "ai" = AI Engineer, "de" = Data Engineer
//    (only used by the hidden ?role=ds|ai|de link, which reorders emphasis;
//     there are no visible role buttons on the page)
//  tier:  1 = running in production, used every day
//         2 = reached thousands / organisation-wide
//         3 = delivered, presented or award-winning
//         4 = personal & academic builds
// =====================================================================

window.SITE = {
  name: "Adem Alperen Arda",
  title: "Data Scientist who ships ML to production",
  location: "Türkiye · open to remote",
  email: "alperen.arda.adem22@gmail.com",
  photo: "assets/img/portrait.jpg",
    links: {
    github: "https://github.com/anonymo2239",
    linkedin: "https://www.linkedin.com/in/ademalperen/",
    youtube: "https://www.youtube.com/@pncchannel2239",
    cv: "assets/Adem_Alperen_Arda_CV.pdf"
  },

  // Default intro + optional emphasis for the hidden ?role= links
  tagline: "Data Scientist · AI Engineer · Data Engineer · Builder",
  intro: {
    all: "I build machine learning and LLM systems end to end, from the SQL that pulls the data to the model that runs in production. Analytics and AI solutions experience at Turkish Airlines. Co-founder of PNC.",
    ds: "Data scientist turning operational data into models people use. I shipped NLP and forecasting models used every day at Turkish Technic, benchmarked ML, time-series and survival models for failure prediction, and won 1st place in Türkiye at TEKNOFEST with KOU Rover.",
    ai: "AI engineer building LLM and deep-learning systems that ship: a production NLP classifier at Turkish Airlines Technology, an LLM knowledge-graph chatbot at STM, an agentic RAG voice agent, and AI-made training watched by 1,000+ employees. Co-founder of PNC Channel and PNC Craft.",
    de: "Data engineer at heart: I wrote the warehouse SQL behind production ML at Turkish Airlines Technology, pulled data from AWS S3, and built end-to-end streaming pipelines with Kafka, Spark, Delta Lake and MLflow on Docker. 1st place in Türkiye at TEKNOFEST with KOU Rover."
  },

  stats: [
    { n: 2, suf: "", l: "ML systems I worked on, live in production and used daily at Turkish Technic", roles: ["ds","ai","de"] },
    { n: 1000, suf: "+", l: "airline employees watched the AI-produced Responsible AI training I made", roles: ["ai"] },
    { n: 1, suf: "st", l: "place in Türkiye at TEKNOFEST with the KOU Rover autonomous vehicle", roles: ["ds","ai","de"] },
    { n: 350, suf: "K+", l: "views on PNC Channel, the YouTube channel I co-run", roles: [] },
    { n: 2, suf: "", l: "organisation-wide training programmes on AI that I produced", roles: ["ai"] },
    { n: 20, suf: "+", l: "projects on this page, from production ML to robotics and mobile", roles: ["ds","ai","de"] }
  ],

  marquee: ["Python", "SQL", "PyTorch", "Scikit-learn", "LLMs", "RAG", "Neo4j", "Apache Spark", "Kafka", "Delta Lake", "MLflow", "Docker", "AWS S3", "Survival analysis", "Time series", "NLP", "ROS 2", "n8n", "Supabase"],

  experience: [
    {
      when: "Oct 2026 – present",
      title: "Operations & Digital Solutions Associate",
      org: "Arda Gıda · Food wholesale",
      logo: "assets/img/logos/arda.png",
      where: "Edirne",
      roles: ["de","ai"],
      bullets: [
        "Run day-to-day wholesale operations and accounting, from sales and inventory to end-of-day reconciliation.",
        "Designed and built a mid-sized internal app with AI-assisted, multi-agent development; it runs on the company's computers and automates end-of-day reconciliation on top of accounting exports.",
        "Cleaned up and digitized the online product catalogue."
      ]
    },
    {
      when: "Aug 2025 – Oct 2026",
      title: "Data Scientist",
      org: "Turkish Airlines Technology",
      logo: "assets/img/logos/thy.png",
      where: "Istanbul",
      roles: ["ds","ai","de"],
      bullets: [
        "End-to-end data science for Turkish Technic in the Technical Maintenance Analytical Solutions department: data extraction (SQL / DWH, AWS S3), EDA, modelling, deployment and monitoring.",
        "Trained and deployed a defect-code (ATA chapter & section) classifier across the Airbus and Boeing fleets, reaching up to 92% accuracy. Live in production on a scheduled pipeline.",
        "Contributed for two to three months to Project Turna, a parts purchasing / selling forecasting system that is live.",
        "Beyond modelling: produced AI-made Responsible AI and EU AI Act training watched by 1,000+ employees, and started and ran an AI bulletin for senior management."
      ]
    },
    {
      when: "Jul 2025 – Aug 2025",
      title: "Data Science Intern",
      org: "STM Defense Technologies Engineering",
      logo: "assets/img/logos/stm.png",
      where: "Ankara",
      roles: ["ai","ds"],
      bullets: [
        "LLM-based pipeline for extracting and analysing biographical data: named-entity recognition, relation extraction and vector embeddings.",
        "Modelled people and relationships in Neo4j and built a chatbot interface to query the knowledge graph in natural language."
      ]
    },
    {
      when: "Sep 2023 – Sep 2024",
      title: "Software Developer",
      org: "KOU Rover · Kocaeli University",
      logo: "assets/img/logos/kourover.png",
      where: "Kocaeli",
      roles: ["ai","ds","de"],
      bullets: [
        "Python, PyQt interface design, data analysis and ROS 2 on the team's 3rd-generation autonomous AGV.",
        "Team won 1st place in Türkiye at TEKNOFEST Digital Technologies in Industry."
      ]
    }
  ],

  projects: [
    // ---------------- Tier 1 ----------------
    {
      id: "rai", tier: 2, roles: ["ai"],
      pill: "1,000+ viewers",
      title: "Responsible AI Training Video",
      img: "assets/img/rai.jpg",
      org: "Turkish Airlines Technology",
      reach: "Watched by 1,000+ employees",
      problem: "Company-wide Responsible AI training had to reach a very large audience with no video team and no production budget.",
      did: "Owned it from idea to delivery: scripted with GPT, presenter video with HeyGen, visuals with Gamma and Midjourney, music with Suno. I then edited everything into the finished training film myself in video editing software. Designed the workflow so it could be repeated for other topics.",
      outcome: "Watched by more than 1,000 employees. The workflow was written up on Turkish Technology's official channel.",
      tags: ["GenAI", "Prompt engineering", "HeyGen", "Gamma", "Suno", "Workflow design"],
      links: [{ t: "Read the article", u: "https://www.linkedin.com/pulse/how-we-created-complete-training-video-using-ai-turkishtechnology-7ktve/" }]
    },
    {
      id: "euai", tier: 2, roles: ["ai"],
      title: "AI Literacy Training Series (EU AI Act)",
      img: "assets/img/euai.jpg", fit: true,
      org: "Turkish Airlines Technology",
      reach: "Organisation-wide rollout",
      problem: "Different staff groups needed different depth on AI risks, human oversight and legal obligations under the EU AI Act.",
      did: "Produced three AI-made training videos, one for each audience the organisation asked for (ground staff, managers and a specialist unit), covering human oversight, hallucination & accountability, data assets, deployer responsibilities, approved tools, security and more.",
      outcome: "Rolled out as assigned training at the same scale as the Responsible AI programme.",
      tags: ["AI governance", "EU AI Act", "GenAI video", "Instructional design"]
    },
    {
      id: "pnc", tier: 2, roles: [],
      pill: "350K+ views",
      title: "PNC Channel",
      org: "Co-founder",
      reach: "350,000+ views",
      plabel: "Why",
      problem: "No problem to solve, just passion. I love engineering and games and started the channel to share that.",
      did: "Co-founded and co-run the channel: ideas, scripting, editing, thumbnails and growth.",
      outcome: "350K+ total views, and now the launch pad for PNC Craft.",
      img: "assets/img/pnc.jpg", logo: "#8dcbfe",
      tags: ["Content", "Video", "Audience building"],
      links: [{ t: "YouTube", u: "https://www.youtube.com/@pncchannel2239" }]
    },

    // ---------------- Tier 2 ----------------
    {
      id: "ata", tier: 1, roles: ["ds","ai","de"],
      title: "ATA Chapter & Section Prediction",
      img: "assets/img/ata.jpg", fit: true,
      org: "Turkish Airlines Technology · for Turkish Technic",
      badge: "LIVE IN PRODUCTION",
      reach: "Used daily by a Turkish Technic team",
      problem: "Maintenance defects are written as free text and then hand-coded with an ATA chapter & section. Manual coding is slow and error-prone, and a wrong code sends the job to the wrong team and adds aircraft ground time.",
      did: "Multi-class text classification that predicts ATA chapter and section from the defect description. We trained six models across the Airbus and Boeing fleets on ~6M historical records. I worked across the full chain: DWH extraction in SQL, text cleaning, model training and selection, evaluation, and deployment as a cron-scheduled prediction flow with periodic trend reports.",
      outcome: "Up to 92% accuracy. Live and in active daily use.",
      tags: ["NLP", "Text classification", "Scikit-learn", "SQL / DWH", "Docker", "cron", "Linux"]
    },
    {
      id: "turna", tier: 1, roles: ["ds","de"],
      title: "Project Turna: Parts Demand Forecasting",
      img: "assets/img/turna.jpg",
      org: "Turkish Airlines Technology · for Turkish Technic",
      badge: "LIVE IN PRODUCTION",
      reach: "Contributor for 2–3 months",
      problem: "Aircraft parts must be bought and sold ahead of demand. Over-ordering ties up capital, under-ordering grounds aircraft.",
      did: "Wrote data-warehouse queries feeding the system and worked on preprocessing and features for the forecasting models.",
      outcome: "Live and used by a Turkish Technic team for inventory decisions.",
      tags: ["Time-series forecasting", "SQL / DWH", "Pandas", "Feature engineering"]
    },
    {
      id: "arda", tier: 1, roles: ["de","ai"],
      pill: "In daily use",
      title: "End-of-Day Reconciliation App",
      img: "assets/img/arda-app.jpg",
      org: "Arda Gıda · built with a multi-agent AI workflow",
      reach: "Used daily in the office",
      problem: "Every evening, someone had to check three sales reps' daily sales and collections against the accounting records and customer balances by hand, on a paper form. It took a long time and mistakes slipped through.",
      did: "A small local app that reads the accounting system's Excel exports, applies the business's cash / collection / credit rules (checked line by line against the handwritten form), prints the same A4 form, and archives each day in Supabase with login and row-level security. Built by directing AI coding agents, with me owning the rules, the data checks and the testing.",
      outcome: "Replaced the paper routine.",
      tags: ["Multi-agent AI dev", "JavaScript", "Supabase / Postgres", "Excel ETL", "Apps Script"]
    },

    // ---------------- Tier 3 ----------------
    {
      id: "bulletin", tier: 3, roles: ["ai","ds"],
      pill: "Ran it for 3 months",
      title: "AI Bulletin for Senior Management",
      img: "assets/img/bulletin.jpg",
      org: "Turkish Airlines",
      reach: "Started it, ran it, handed it over",
      problem: "Leadership needed a fast, reliable read on what is happening in AI and what it means for an airline.",
      did: "Created and produced a recurring executive AI bulletin covering model releases, industry moves and their implications for the airline.",
      outcome: "Ran it for about three months, then handed it over to a colleague when I left.",
      tags: ["AI research", "Executive communication"]
    },
    {
      id: "ife", tier: 3, roles: ["ds","de"],
      pill: "Presented to the business",
      title: "IFE Seat Failure Prediction",
      img: "assets/img/ife.jpg",
      org: "Turkish Airlines Technology · for Turkish Technic",
      reach: "Presented to the business unit",
      problem: "In-flight entertainment units fail seat by seat. Can failures be predicted early enough to fix them during scheduled checks?",
      did: "Extracted and preprocessed data from AWS S3, then benchmarked several model families against each other (supervised ML, time series, survival / time-to-event analysis) instead of committing to one up front.",
      outcome: "Trade-offs and results presented to the Turkish Technic business unit.",
      tags: ["Survival analysis", "Time series", "AWS S3", "Scikit-learn"]
    },
    {
      id: "stm", tier: 3, roles: ["ai","ds"],
      pill: "Working prototype",
      title: "Biographical Knowledge Graph & Chatbot",
      img: "assets/img/stm.jpg", fit: true,
      org: "STM Defense Technologies Engineering",
      reach: "Working prototype",
      problem: "Large volumes of unstructured biographical text hold entities and relationships that can't be queried.",
      did: "End-to-end LLM information-extraction pipeline: NER and relation extraction, vector embeddings for retrieval, entities and relations in Neo4j, and a chatbot on top for natural-language querying of the graph.",
      outcome: "Delivered as a working prototype at the end of the internship.",
      tags: ["LLMs", "NER", "Relation extraction", "Embeddings", "Neo4j", "RAG"]
    },
    {
      id: "rover", tier: 3, roles: ["ai","ds"],
      title: "Autonomous AGV · KOU Rover",
      org: "Kocaeli University · TEKNOFEST",
      badge: "1ST PLACE IN TÜRKİYE",
      img: "assets/img/agv-trophy.jpg",
      problem: "Build an autonomous vehicle that carries loads point to point in harsh factory conditions, with an operator-facing control layer.",
      did: "Software team: Python, ROS 2, a PyQt 6 control & monitoring interface with ROS 2 data transfer, data analysis, and a technical guide for the team.",
      outcome: "1st place, TEKNOFEST Digital Technologies in Industry.",
      tags: ["ROS 2", "PyQt 6", "Python", "Robotics"],
      links: [{ t: "Interface + guide", u: "https://github.com/anonymo2239/Designing-an-Interface-with-PYQT-6-and-Data-Transfer-with-ROS-2" }]
    },
    {
      id: "thesis", tier: 3, roles: ["ai","ds"],
      pill: "Graduation thesis, 2026",
      title: "Environmental Sound Classification",
      img: "assets/img/thesis.jpg", fit: true,
      org: "BSc thesis · Kocaeli University · 3-person team",
      reach: "Graduation thesis, 2026",
      problem: "Which model family handles environmental sounds best, and how does data augmentation change the answer?",
      did: "Compared a ResNet-based CNN with Transformer models (AST, ViT) and a training-free AST + kNN approach on ESC-50, each under four augmentation strategies (SpecAugment, time/pitch shift, noise injection, mixup), with Optuna hyper-parameter search.",
      outcome: "The ResNet CNN reached 94–97% test accuracy under three of the four augmentations, clearly ahead of the Transformers on this dataset. We reported these findings in our thesis.",
      tags: ["PyTorch", "Audio / spectrograms", "CNN", "Transformers", "Optuna"]
    },

    // ---------------- Tier 4 ----------------
    {
      id: "pnccraft", tier: 4, roles: [],
      pill: "Just launching",
      title: "PNC Craft",
      org: "Co-founder",
      problem: "Turn the channel's audience into a physical product line.",
      did: "Designing and 3D-printing functional products (organisers, console stands, LEGO-compatible planters and drawers) in CAD, from STEP files to multi-material prints.",
      outcome: "Launching.",
      img: "assets/img/pnccraft.jpg", logo: "#cfdce4",
      tags: ["3D printing", "CAD", "Product"]
    },
    {
      id: "ragvoice", tier: 4, roles: ["ai"],
      title: "Agentic RAG Voice Sales Agent",
      org: "Personal",
      img: "assets/img/rag-agent.jpg",
      problem: "An 'AI employee' that answers detailed product questions by voice, in real time, without stuffing the catalogue into the prompt.",
      did: "ElevenLabs owns the live conversation and calls an n8n workflow as a tool. n8n runs a RAG agent (Gemini) over a Supabase / pgvector knowledge base, fed by a separate ingest workflow (Google Sheet → chunk → OpenAI embeddings).",
      outcome: "Low-latency voice agent with a clean tool-calling architecture.",
      tags: ["RAG", "Agents", "ElevenLabs", "n8n", "pgvector", "Gemini"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/Agentic-RAG-Voice-Assistant" }]
    },
    {
      id: "climate", tier: 4, roles: ["de","ds"],
      title: "Daily Climate Big-Data Pipeline",
      org: "Big Data Analysis course",
      img: "assets/img/climate.jpg",
      problem: "Practise every layer of a big-data stack on real volume: 27.6M daily readings from 1,234 stations (1750–2023).",
      did: "Kafka producer → Spark Structured Streaming → Delta Lake Bronze / Silver / Gold, feature engineering, five Spark MLlib models tracked in MLflow, and a 5-tab Streamlit dashboard. Everything starts with one docker-compose.",
      outcome: "Fully reproducible end-to-end pipeline with a technical report.",
      tags: ["Kafka", "Spark", "Delta Lake", "MLflow", "Streamlit", "Docker"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/Daily-Climate-Big-Data" }]
    },
    {
      id: "multizoo", tier: 4, roles: ["ai","ds"],
      pill: "99.6% test accuracy",
      title: "MultiZoo Animal Classifier",
      org: "Personal",
      img: "assets/img/multizoo.jpg",
      problem: "Fine-grained image classification across 90+ animal classes for non-technical users.",
      did: "Fine-tuned DeiT-Base and SwinV2-Tiny with a custom PyTorch augmentation pipeline, wrapped in a Tkinter GUI with switchable models, top-3 predictions and a metrics viewer. Runs fully offline.",
      outcome: "99.6% test accuracy (precision / recall / F1 ≈ 99.6%).",
      tags: ["PyTorch", "Hugging Face", "Vision Transformers", "Tkinter"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/MultiZoo-Animal-Classifier" }]
    },
    {
      id: "anon", tier: 4, roles: ["ai","ds"],
      title: "Secure Document Anonymization System",
      org: "Software Lab",
      img: "assets/img/anonym.jpg",
      problem: "Blind peer review leaks identity through names, emails, affiliations and photos in the PDF.",
      did: "Django platform for authors, editors and referees. spaCy NER removes names, emails and affiliations, OpenCV blurs faces, and sensitive data is AES-encrypted.",
      outcome: "Working end-to-end review workflow.",
      tags: ["NLP", "spaCy", "OpenCV", "Django", "AES"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/Secure-Document-Anonymization-System" }]
    },
    {
      id: "kaggle", tier: 4, roles: ["ds"],
      pill: "87.33% accuracy",
      title: "Loan Approval Prediction (Kaggle)",
      img: "assets/img/kaggle.jpg",
      org: "Kaggle competition",
      problem: "Predict loan approval from applicant data.",
      did: "Feature engineering and gradient boosting with NumPy, Pandas, scikit-learn and XGBoost.",
      outcome: "87.33% accuracy.",
      tags: ["XGBoost", "Scikit-learn", "Pandas"]
    },
    {
      id: "domain", tier: 4, roles: ["de"],
      title: "Domain Collector",
      img: "assets/img/domain.png", logo: "#d4f25a",
      org: "Personal",
      problem: "Spotting expired domains worth buying takes hours of manual browsing.",
      did: "Selenium scraper that collects expired domains and filters them by metrics and market data, keeping those estimated above $150.",
      outcome: "Automated a manual research routine.",
      tags: ["Python", "Selenium", "Web scraping"]
    },
    {
      id: "wordmania", tier: 4, roles: [],
      title: "WordMania: Real-time Multiplayer Word Game",
      org: "Software Lab II",
      img: "assets/img/wordmania-logo.jpg", logo: "#f1e8d9",
      problem: "A Turkish word board game with live multiplayer, traps and power-ups.",
      did: "Flutter + Firebase real-time game: 15×15 board with multipliers, hidden mines and bonuses, Turkish dictionary validation, multiple time modes and player stats.",
      outcome: "Playable cross-platform mobile game.",
      tags: ["Flutter", "Firebase", "Realtime"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/Wordmania-Mobile-Game" }]
    },
    {
      id: "stock", tier: 4, roles: ["de"],
      title: "Stock Management Web App",
      org: "Programming Lab",
      img: "assets/img/stock.jpg",
      problem: "Manage inventory, orders and customer requests with fair prioritisation.",
      did: "Django + MSSQL app with priority-score-based threaded order processing, admin logging and stock visualisations.",
      outcome: "Working admin and customer panels.",
      tags: ["Django", "MSSQL", "Concurrency"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/Stock-Management-Web-Application" }]
    },
    {
      id: "recipe", tier: 4, roles: ["de"],
      title: "Recipe Guide with SQL Cost Analysis",
      img: "assets/img/recipe.jpg",
      org: "Programming Lab · 2-person team",
      problem: "Recipes, ingredients and stock with automatic cost per serving.",
      did: "C# WinForms + MSSQL with a normalised schema, ingredient stock tracking and SQL-based cost calculation.",
      outcome: "Desktop app with full CRUD and cost reports.",
      tags: ["C#", "MSSQL", "SQL"],
      links: [{ t: "GitHub", u: "https://github.com/anonymo2239/Recipe-Guide-Application-with-SQL-Data-Analysis-2" }]
    },
  ],

  moments: [
    { img: "assets/img/alperen.jpg", t: "Turkish Airlines Technology", s: "Data Scientist, 2025–2026" },
    { img: "assets/img/agv-ride.jpg", t: "Champions' ride", s: "" },
    { img: "assets/img/teknofest.jpg", t: "TEKNOFEST, 1st place", s: "With the KOU Rover team" },
    { img: "assets/img/agv.jpg", t: "The AGV and the trophy", s: "3rd-generation autonomous AGV" },
    { img: "assets/img/devfest.jpg", t: "Google DevFest 2023", s: "Generative AI talks" },
    { img: "assets/img/bogazici.jpg", t: "Data Camp", s: "Boğaziçi University" },
    { img: "assets/img/bmw.jpg", t: "Technical visit", s: "BMW Welt & Museum, Munich" }
  ],

  achievements: [
    { t: "1st place in Türkiye, TEKNOFEST Digital Technologies in Industry", s: "KOU Rover, autonomous AGV" },
    { t: "Production ML at Turkish Technic", s: "ATA defect-code classifier, live and used daily" },
    { t: "AI-produced training watched by 1,000+ employees", s: "Responsible AI & EU AI Act programmes" },
    { t: "Workflow article published by Turkish Technology", s: "How we created a complete training video using AI" },
    { t: "Kaggle certificates", s: "Intro to Machine Learning · Intro to Deep Learning · Pandas" }
  ],

  skills: [
    { g: "Machine Learning", roles: ["ds","ai"], items: ["PyTorch", "Scikit-learn", "XGBoost", "Hugging Face", "Pandas", "NumPy", "Optuna", "OpenCV", "CNN / ViT / AST", "Time series analysis", "Survival analysis", "A/B testing"] },
    { g: "AI & LLM Engineering", roles: ["ai"], items: ["LLMs", "RAG", "Agents & tool calling", "Prompt engineering", "Named entity recognition", "Relation extraction", "Vector embeddings", "Knowledge graphs", "Multi-agent coding workflows", "n8n", "ElevenLabs"] },
    { g: "Data & Big Data", roles: ["de","ds"], items: ["SQL", "MSSQL", "Data warehouse (DWH)", "Apache Spark", "Kafka", "Delta Lake", "Hadoop", "Neo4j", "MongoDB", "Supabase / Postgres", "AWS S3"] },
    { g: "Production & MLOps", roles: ["de","ai","ds"], items: ["Docker", "Docker Compose", "MLflow", "Git", "Linux", "Scheduled pipelines (cron, n8n)"] },
    { g: "Programming", roles: [], items: ["Python", "C#", "SQL", "Django", "Flutter", "PyQt", "ROS 2", "Web scraping (Selenium, Scrapy)"] },
    { g: "Visualisation", roles: [], items: ["Matplotlib", "Seaborn", "Streamlit", "Jupyter"] }
  ],

  education: {
    degree: "BSc Computer Engineering",
    school: "Kocaeli University",
    when: "2022 – 2026",
    gpa: "3.32 / 4.00",
    note: "Thesis: Environmental Sound Classification with Deep Learning. Coursework includes Artificial Intelligence, Big Data Analysis, Reinforcement Learning, Data Mining, Statistics and Image Processing."
  },

  languages: ["Turkish: native", "English: professional working proficiency"]
};
