const interviewReport =
{
  "matchScore": 15,
  "technicalQuestions": [
    {
      "question": "The job description requires experience with Java Spring Boot and building scalable microservices. Your resume primarily highlights your skills in React and frontend development. Can you elaborate on any backend development experience you might have, particularly with Java or Spring Boot, even if it's from personal projects or academic work?",
      "intention": "To assess any existing backend knowledge or transferable skills relevant to the core backend requirements of the role, despite the resume's frontend focus.",
      "answer": "The candidate should ideally mention any exposure to Java or backend concepts, even if limited. They might discuss any backend interaction in projects (e.g., consuming APIs), or any online courses/personal projects where they experimented with backend languages or frameworks like Node.js (though Java is preferred for this role)."
    },
    {
      "question": "The role involves AI integration, specifically LLMs, RAG, and vector databases. Your resume doesn't explicitly mention these. Could you tell us about your understanding of these technologies and any attempts you've made to integrate them, perhaps in a personal project?",
      "intention": "To gauge the candidate's interest and foundational understanding of AI/ML backend concepts, particularly LLMs and related technologies, and their initiative to learn them.",
      "answer": "The candidate should express a keen interest in AI and LLMs. They might discuss concepts like how LLMs work, the purpose of RAG for context injection, or what vector databases are used for. If they have no practical experience, they should ideally mention online courses or tutorials they are following related to these topics."
    },
    {
      "question": "Scalability and cloud deployment (AWS/GCP, Docker, Kubernetes) are crucial for this role. While you have Git experience, can you describe your understanding of deploying applications in a cloud environment and managing them with tools like Docker?",
      "intention": "To understand the candidate's familiarity with essential DevOps and cloud infrastructure practices required for backend services.",
      "answer": "The candidate should ideally articulate basic concepts of cloud platforms (like AWS EC2 or S3, or GCP equivalents), the purpose of Docker for containerization, and the general idea behind Kubernetes for orchestration. If they have no direct experience, they should convey a willingness and ability to learn these quickly."
    }
  ],
  "behavioralQuestions": [
    {
      "question": "This role requires close collaboration with ML engineers and DevOps teams. Can you describe a time you had to work with individuals from different technical backgrounds or disciplines? What challenges did you face, and how did you ensure effective communication and collaboration?",
      "intention": "To assess collaboration skills, communication effectiveness, and the ability to work in a cross-functional team environment.",
      "answer": "The candidate should provide a specific example demonstrating teamwork. They should highlight how they bridged communication gaps, understood different perspectives, and contributed to a shared goal. Mentioning proactive communication and seeking clarification would be positive."
    },
    {
      "question": "We are working on cutting-edge AI applications. How do you typically approach learning new technologies or complex concepts, especially when they are outside your immediate area of expertise, like the AI technologies mentioned in the job description?",
      "intention": "To evaluate the candidate's learning agility, proactiveness, and adaptability, which are critical for staying current in a fast-evolving field like AI.",
      "answer": "The candidate should describe a structured approach to learning, such as utilizing online resources (documentation, tutorials, courses), hands-on experimentation (personal projects), seeking mentorship, and breaking down complex topics into smaller, manageable parts. Emphasizing self-motivation and curiosity is key."
    }
  ],
  "skillGaps": [
    {
      "skill": "Java",
      "severity": "High"
    },
    {
      "skill": "Spring Boot",
      "severity": "High"
    },
    {
      "skill": "Python",
      "severity": "Medium"
    },
    {
      "skill": "FastAPI",
      "severity": "Medium"
    },
    {
      "skill": "LangChain",
      "severity": "High"
    },
    {
      "skill": "RAG",
      "severity": "High"
    },
    {
      "skill": "Vector Databases",
      "severity": "High"
    },
    {
      "skill": "LLM Integration",
      "severity": "High"
    },
    {
      "skill": "AWS or GCP",
      "severity": "Medium"
    },
    {
      "skill": "Docker",
      "severity": "Medium"
    },
    {
      "skill": "Kubernetes",
      "severity": "Medium"
    },
    {
      "skill": "CI/CD Pipelines",
      "severity": "Medium"
    },
    {
      "skill": "PostgreSQL",
      "severity": "Low"
    },
    {
      "skill": "MongoDB",
      "severity": "Low"
    },
    {
      "skill": "Redis",
      "severity": "Low"
    },
    {
      "skill": "Microservices Architecture",
      "severity": "High"
    },
    {
      "skill": "Backend Scalability",
      "severity": "High"
    },
    {
      "skill": "Data Structures & Algorithms",
      "severity": "Low"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "Understanding Core Backend Concepts & Java Fundamentals",
      "tasks": [
        "Review Java syntax, OOP principles, and core libraries.",
        "Study fundamental backend concepts: HTTP, REST, client-server architecture.",
        "Complete introductory tutorials on Java programming.",
        "Read about microservices architecture: benefits, drawbacks, and common patterns."
      ]
    },
    {
      "day": 2,
      "focus": "Spring Boot & API Development",
      "tasks": [
        "Learn the basics of the Spring Boot framework.",
        "Build a simple RESTful API using Spring Boot.",
        "Understand dependency injection and Spring IoC.",
        "Practice creating endpoints for basic CRUD operations."
      ]
    },
    {
      "day": 3,
      "focus": "AI/ML Backend Integration Fundamentals",
      "tasks": [
        "Research LangChain: its purpose and basic usage.",
        "Understand the concept of Retrieval-Augmented Generation (RAG).",
        "Explore different types of Vector Databases (e.g., Pinecone, Weaviate, ChromaDB) and their use cases.",
        "Watch introductory videos on LLM integration patterns."
      ]
    },
    {
      "day": 4,
      "focus": "Cloud, DevOps & Databases",
      "tasks": [
        "Get familiar with AWS or GCP core services (e.g., EC2, S3, Lambda for AWS; Compute Engine, Cloud Storage, Cloud Functions for GCP).",
        "Learn Docker basics: Dockerfile, images, containers.",
        "Understand the purpose of Kubernetes.",
        "Review SQL basics (PostgreSQL) and NoSQL basics (MongoDB)."
      ]
    },
    {
      "day": 5,
      "focus": "Project Application & Practice",
      "tasks": [
        "Attempt to build a small project integrating a simple API with a Python (FastAPI) or Java backend.",
        "Try to incorporate a basic AI model or LLM call if resources allow.",
        "Practice writing unit tests for backend services.",
        "Simulate deploying a containerized application to a cloud environment (using free tiers if possible)."
      ]
    }
  ]
}
