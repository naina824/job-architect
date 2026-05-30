const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/suggestions", (req, res) => {
  const { skills } = req.body;

  const skillList = skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const suggestions = `
Resume Architecture

1. Professional Summary
2. Technical Skills
3. Academic Projects
4. Certifications
5. Achievements
6. Contact Information


Your Skills
${skillList.map((s) => `• ${s}`).join("\n")}


Recommended Skills
• Git / GitHub
• REST APIs
• Problem Solving
• Team Collaboration


Industry-Level Project Ideas

1. AI Resume Assistant
Build an assistant that analyzes resumes and suggests improvements.

2. Smart Job Recommendation Platform
Recommend roles based on skillsets and resume content.

3. Interview Preparation Chatbot
AI chatbot for interview questions and learning guidance.


Learning Roadmap

Month 1
• Strengthen fundamentals
• Build mini projects

Month 2
• Create portfolio projects
• Improve GitHub

Month 3
• Resume polishing
• Internship/job applications
`;

  res.json({
    suggestions,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});