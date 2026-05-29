const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

const interviewReportSchema = {
    type: "object",
    properties: {
        matchScore: {
            type: "number",
            description:
                "A numeric percentage score between 0 and 100 representing how well the candidate's resume matches the provided job description. The score should consider technical skills, years of experience, projects, tools, frameworks, certifications, domain knowledge, and overall relevance of the candidate profile to the job role."
        },

        technicalQuestions: {
            type: "array",
            description:
                "A list of highly relevant technical interview questions tailored specifically to the candidate's resume and the target job description. Questions should focus on assessing practical knowledge, problem-solving ability, depth of understanding, real-world project experience, and technical decision-making skills.",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description:
                            "A realistic and role-specific technical interview question that an interviewer may ask the candidate during a real interview. The question should be based on the candidate's listed skills, technologies, frameworks, tools, or projects."
                    },

                    intention: {
                        type: "string",
                        description:
                            "A detailed explanation of what the interviewer is trying to evaluate through this question. This may include conceptual understanding, practical implementation knowledge, debugging ability, system design thinking, scalability understanding, optimization skills, or familiarity with industry best practices."
                    },

                    answer: {
                        type: "string",
                        description:
                            "A detailed outline of the ideal answer the candidate should provide. Include important technical concepts, practical examples, architecture decisions, trade-offs, best practices, and any relevant real-world considerations that demonstrate strong expertise."
                    }
                },

                required: ["question", "intention", "answer"]
            }
        },

        behavioralQuestions: {
            type: "array",
            description:
                "A collection of behavioral and HR interview questions designed to evaluate the candidate's communication skills, teamwork, leadership, adaptability, conflict resolution, time management, and professional attitude.",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description:
                            "A realistic behavioral or situational interview question commonly asked in professional interviews. Questions should relate to teamwork, leadership, challenges, deadlines, collaboration, learning ability, or handling difficult situations."
                    },

                    intention: {
                        type: "string",
                        description:
                            "A detailed explanation of the behavioral trait, soft skill, or professional competency the interviewer wants to assess through this question."
                    },

                    answer: {
                        type: "string",
                        description:
                            "Key points that should be included in a strong and professional answer. The response should ideally follow structured storytelling approaches such as STAR (Situation, Task, Action, Result) and demonstrate maturity, problem-solving ability, accountability, and positive outcomes."
                    }
                },

                required: ["question", "intention", "answer"]
            }
        },

        skillGaps: {
            type: "array",
            description:
                "A list of important skills, technologies, tools, or knowledge areas that are missing or insufficient in the candidate's profile when compared with the job description requirements.",
            items: {
                type: "object",
                properties: {
                    skill: {
                        type: "string",
                        description:
                            "The name of the missing or weak skill, technology, framework, tool, or domain knowledge area that is important for the target role."
                    },

                    severity: {
                        type: "string",
                        enum: ["Low", "Medium", "High"],
                        description:
                            "The importance level of the missing skill for the target role. 'High' means the skill is critical and may significantly impact selection chances. 'Medium' means the skill is important but can be learned quickly. 'Low' means the skill is optional or only slightly beneficial."
                    }
                },

                required: ["skill", "severity"]
            }
        },

        preparationPlan: {
            type: "array",
            description:
                "A structured multi-day interview preparation roadmap personalized for the candidate. The plan should help the candidate improve weak areas, revise important concepts, practice interview questions, and become more job-ready for the target role.",
            items: {
                type: "object",
                properties: {
                    day: {
                        type: "number",
                        description:
                            "The sequential day number in the preparation roadmap."
                    },

                    focus: {
                        type: "string",
                        description:
                            "The primary learning objective or preparation theme for that day, such as system design, DSA, Spring Boot, machine learning fundamentals, database optimization, communication practice, or mock interviews."
                    },

                    tasks: {
                        type: "array",
                        description:
                            "A list of actionable and practical tasks the candidate should complete on that day. Tasks should be specific, measurable, and directly aligned with interview preparation goals.",
                        items: {
                            type: "string"
                        }
                    }
                },

                required: ["day", "focus", "tasks"]
            }
        },

        title: {
            type: "string",
            description:
                "The exact job title or role for which the interview analysis report is being generated, such as 'Java Backend Developer', 'AI Engineer', 'Machine Learning Intern', or 'Full Stack Developer'."
        }
    },

    required: [
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlan",
        "title"
    ]
};

async function generateInterviewReport({resume, selfDescription, jobDescription}) {

    console.log("In the function")
    console.log("Resume : "+ resume)
    console.log("Self description :" + selfDescription)
    console.log("Job Description : "+ jobDescription)

    const prompt = `
    You are an expert technical interviewer, hiring manager, and career coach with deep experience in evaluating candidates for software engineering, AI/ML, backend, and full-stack development roles.

    Your task is to analyze the candidate's profile against the provided job description and generate a highly detailed, realistic, and professional interview preparation report.

    Instructions:
        1. Carefully analyze the candidate's resume, self-description, technical skills, projects, education, and experience.

        2. Compare the candidate profile with the job description requirements.

        3. Evaluate how well the candidate matches the role technically and professionally.

        4. Generate practical and realistic interview questions that are highly relevant to:
            - the technologies mentioned in the resume,
            - the candidate's projects,
            - the target job role,
            - and the job description requirements.

        5. For each interview question:
            - explain why the interviewer would ask it,
            - explain what skills or knowledge are being evaluated,
            - and provide key points expected in a strong answer.

        6. Identify important missing skills, weak areas, or knowledge gaps that may reduce the candidate's chances of selection.

        7. Create a structured preparation roadmap with actionable tasks that can help the candidate improve interview performance and job readiness.
        
        8. Behavioral questions should assess communication skills, teamwork, leadership, adaptability, problem-solving ability, and professional maturity.

        9. Keep all outputs highly specific and personalized. Avoid generic interview questions or vague suggestions.

        10. Ensure the final response strictly follows the provided JSON schema.

        11. Do not include markdown formatting, explanations, or additional text outside the JSON response.

            Candidate Resume:
            ${resume}

            Candidate Self Description:
            ${selfDescription}

            Job Description:
            ${jobDescription}`;

    

    if(!jobDescription){
        throw new Error("Job Description is missing");
        
    }

    const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewReportSchema,
        }
    });

    const parsed = JSON.parse(response.text);

    return parsed;


}

module.exports = { generateInterviewReport };