export const shelfCopy = {
  papers: {
    title: "Papers &amp; ideas<br><em>that shaped my research direction.</em>",
    copy: "Reading across <em>human–AI interaction</em>, <em>AI in education</em>, and <em>personal, malleable interfaces</em>. Ideas I return to and questions I’m still following.",
  },
  courses: {
    title: "Courses that made<br><em>learning fun.</em>",
    copy: "Foundations I learned from, and new ideas I follow for the <em>joy of understanding</em>. From <strong>computer science and LLMs</strong> to learning how to listen to <em>music</em>.",
  },
  talks: {
    title: "Talks I keep<br><em>going back to.</em>",
    copy: "Sometimes a talk gives a question a new shape. The Stanford HCI Seminar is one of my favorite places to find those moments.",
  },
};
export const readings = {
  jelly: {
    category: "papers",
    thread: "interfaces",
    label: "Malleable interfaces",
    meta: "CHI 2025 · Cao, Jiang & Xia",
    title: "Jelly",
    fullTitle:
      "Generative and Malleable User Interfaces with Generative and Evolving Task-Driven Data Model",
    description:
      "Jelly lets people reshape a task-driven data model and its generated interface through language and direct manipulation.",
    url: "https://hci.ucsd.edu/papers/jelly.pdf",
    action: "Read the paper",
  },
  maru: {
    category: "papers",
    thread: "interfaces",
    label: "What an interface remembers",
    meta: "UIST 2026 · Kim and colleagues",
    title: "Maru",
    fullTitle:
      "Maru: Information Architecture as a Shared Language for Generating Aligned and Persistent User Interfaces",
    description:
      "Grouping, hierarchy, ordering, and vocabulary become editable rules that guide later interface generations.",
    url: "https://arxiv.org/abs/2608.25565",
    action: "Read the paper",
  },
  googlePaper: {
    category: "papers",
    thread: "interfaces",
    label: "Google Research · Generative UI",
    meta: "Google Research · 2025 research report · Preprint",
    title: "Generative UI: LLMs are Effective UI Generators",
    description:
      "Explores generating interactive experiences in response to prompts. Its preference evaluation favors generated interfaces over text when generation speed is excluded.",
    url: "https://generativeui.github.io/static/pdfs/paper.pdf",
    action: "Read the report",
  },
  lostMiddle: {
    category: "papers",
    thread: "context",
    label: "How models use context",
    meta: "TACL 2024 · Liu and colleagues",
    title: "Lost in the Middle",
    fullTitle: "Lost in the Middle: How Language Models Use Long Contexts",
    description:
      "In the evaluated models and tasks, relevant information in the middle of long inputs was often used less reliably than information near either end. A larger context window does not by itself establish reliable use. This paper concerns model inputs, rather than human task switching or long-term memory permissions.",
    url: "https://aclanthology.org/2024.tacl-1.9/",
    action: "Read the paper",
  },
  contexty: {
    category: "papers",
    thread: "context",
    label: "Inspectable personal context",
    meta: "UIST 2026 · Kim and colleagues",
    title: "Contexty",
    fullTitle:
      "Contexty: Capturing and Organizing In-situ Thoughts for Context-Aware AI Support",
    description:
      "Captures thoughts alongside information snippets and organizes AI context on a canvas that people can inspect and revise.",
    url: "https://contexty.kixlab.org/assets/contexty_paper.pdf",
    action: "Read the paper",
  },
  memolet: {
    category: "papers",
    thread: "context",
    label: "Memory people can manipulate",
    meta: "UIST 2024 · Ryan Yen & Jian Zhao",
    title: "Memolet",
    fullTitle: "Memolet: Reifying the Reuse of User-AI Conversational Memories",
    description:
      "Turns conversational memories into objects people can select and manipulate to guide what is reused and how.",
    url: "https://doi.org/10.1145/3654777.3676388",
    action: "Read the paper",
  },
  semanticCommit: {
    category: "papers",
    thread: "context",
    label: "Changing intent, reviewing consequences",
    meta: "UIST 2025 · Vaithilingam and colleagues",
    title: "Semantic Commit",
    fullTitle:
      "Semantic Commit: Helping Users Update Intent Specifications for AI Memory at Scale",
    description:
      "Helps users inspect and resolve conflicts when new intent changes an existing memory or requirements document. It makes the consequences of an update visible.",
    url: "https://glassmanlab.seas.harvard.edu/papers/semantic_commit.pdf",
    action: "Read the paper",
  },

  genui: {
    category: "papers",
    thread: "interfaces",
    label: "Google Research",
    meta: "Research blog · Google · 2025",
    title: "Generative UI",
    description:
      "Interfaces that respond to what someone is trying to do.",
    url: "https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/",
    action: "Open the article",
  },
  gpt: {
    category: "papers",
    thread: "foundations",
    label: "The foundations",
    meta: "Paper · Radford and colleagues · 2018",
    title: "The original GPT paper",
    description:
      "Improving Language Understanding by Generative Pre-Training. One of the foundations I loved reading as I learned about language models.",
    url: "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf",
    action: "Read the paper",
  },
  lived: {
    category: "papers",
    thread: "life",
    label: "Everyday life",
    meta: "CHI · Rooksby and colleagues · 2014",
    title: "Personal Tracking as Lived Informatics",
    description:
      "Personal tracking woven into everyday life, relationships, and changing purposes.",
    url: "https://johnrooksby.org/papers/livedinformatics.pdf",
    action: "Read the paper",
  },
  pcos: {
    category: "papers",
    thread: "life",
    label: "From lived experience",
    meta: "CHI · Kang and colleagues · 2025",
    title: "Towards Hormone Health",
    description:
      "An Autoethnography of Long-Term Holistic Tracking to Manage PCOS. A paper about lived experience, everyday tracking, and the work of making sense of it.",
    url: "https://doi.org/10.1145/3706598.3713619",
    action: "Read the paper",
  },
  cme295: {
    category: "courses",
    label: "Stanford · CME 295",
    meta: "Open course · Afshine Amidi & Shervine Amidi",
    title: "Transformers & Large Language Models",
    description:
      "Transformer architecture, LLM training, and how the pieces fit together. A course I enjoy following as I keep learning about language models.",
    url: "https://cme295.stanford.edu/",
    action: "Visit the course",
  },
  cs188: {
    category: "courses",
    label: "UC Berkeley · CS 188",
    meta: "Open course · University of California, Berkeley",
    title: "Introduction to Artificial Intelligence",
    description:
      "Search, reasoning, uncertainty, and learning. I love coming back to the ideas underneath the systems we build.",
    url: "https://inst.eecs.berkeley.edu/~cs188/",
    action: "Visit the course",
  },
  cs50: {
    category: "courses",
    label: "Harvard · CS50",
    meta: "Open course · David J. Malan",
    title: "CS50’s Introduction to Computer Science",
    description:
      "Computer science fundamentals and the craft of programming. A course I love returning to for the way it makes ideas understandable.",
    url: "https://cs50.harvard.edu/x/",
    action: "Visit the course",
  },
  ml: {
    category: "courses",
    label: "Andrew Ng · Machine learning",
    meta: "DeepLearning.AI & Stanford Online",
    title: "Machine Learning with Andrew Ng",
    description:
      "Foundations of supervised and unsupervised learning. The link leads to the current Machine Learning Specialization.",
    url: "https://www.deeplearning.ai/specializations/machine-learning",
    action: "Visit the course",
  },
  dl: {
    category: "courses",
    label: "Andrew Ng · Deep learning",
    meta: "DeepLearning.AI · Specialization",
    title: "Deep Learning Specialization",
    description:
      "Neural networks, optimization, and models for vision and language. Another set of courses I love learning from.",
    url: "https://www.deeplearning.ai/specializations/deep-learning",
    action: "Visit the course",
  },
  music112: {
    category: "courses",
    label: "Yale · MUSI 112",
    meta: "Open Yale Courses · Craig Wright · Fall 2008",
    title: "Listening to Music",
    description:
      "A different kind of listening practice. I love a course that gives me another way to hear something familiar.",
    url: "https://oyc.yale.edu/music/musi-112",
    action: "Visit the course",
  },
  hciSeries: {
    category: "talks",
    label: "Stanford · CS 547",
    meta: "Seminar on People, Computers, and Design",
    title: "Stanford Human-Computer Interaction Seminar",
    description:
      "A whole series worth keeping open. I love hearing how researchers frame problems, build interactive systems, and ask what technology could become. The archive is a place I return to for new research directions.",
    url: "https://hci.stanford.edu/courses/cs547/",
    action: "Explore the seminar series",
  },
  seminar: {
    category: "talks",
    label: "A talk to return to",
    meta: "Stanford HCI Seminar · Haijun Xia · 2025",
    title: "Generative, Malleable, and Personal User Interfaces",
    description:
      "New forms of personal computing and interfaces that people can shape. This is a research space I keep returning to.",
    url: "https://hci.cs.stanford.edu/courses/cs547/speaker.php?date=2025-01-31",
    action: "Open the seminar",
  },
};
