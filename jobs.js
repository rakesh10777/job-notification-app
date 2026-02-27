const jobTitles = [
    "SDE Intern", "Graduate Engineer Trainee", "Junior Backend Developer", 
    "Frontend Intern", "QA Intern", "Data Analyst Intern", 
    "Java Developer (0-1)", "Python Developer (Fresher)", "React Developer (1-3)",
    "Full Stack Developer (0-2)", "Software Engineer I", "Associate Software Engineer"
];

const companies = [
    "Infosys", "TCS", "Wipro", "Accenture", "Capgemini", "Cognizant",
    "IBM", "Oracle", "SAP", "Dell",
    "Amazon", "Flipkart", "Swiggy", "Razorpay", "PhonePe", "Paytm",
    "Zoho", "Freshworks", "Juspay", "CRED",
    "Zerodha", "Groww", "Postman", "BrowserStack",
    "TechMahindra", "HCLTech", "L&T Infotech", "Mindtree",
    "Innovaccer", "Darwinbox", "Khatabook", "Dunzo",
    "Meesho", "Ola", "Uber India", "Microsoft India"
];

const locations = [
    "Bengaluru", "Hyderabad", "Pune", "Chennai", "Mumbai", 
    "Gurugram", "Noida", "Delhi", "Kochi", "Thiruvananthapuram", 
    "Ahmedabad", "Kolkata"
];

const modes = ["Remote", "Hybrid", "Onsite"];
const experiences = ["Fresher", "0-1", "1-3", "3-5"];
const sources = ["LinkedIn", "Naukri", "Indeed"];

const skillsPool = [
    "Java", "Python", "JavaScript", "React", "Node.js", "C++", "SQL", 
    "AWS", "Docker", "Kubernetes", "TypeScript", "Spring Boot", 
    "Django", "Angular", "Vue.js", "MongoDB", "PostgreSQL", 
    "Git", "Linux", "Data Structures", "Algorithms", "HTML/CSS"
];

const salaryRanges = [
    "3–5 LPA", "6–10 LPA", "10–18 LPA", "₹15k–₹40k/month Internship", 
    "₹20k–₹30k/month Internship", "4–7 LPA", "8–12 LPA", "12–20 LPA"
];

function getRandomItems(arr, count) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateJob(id) {
    const title = getRandomItem(jobTitles);
    const company = getRandomItem(companies);
    const location = getRandomItem(locations);
    const mode = getRandomItem(modes);
    const experience = getRandomItem(experiences);
    const skills = getRandomItems(skillsPool, Math.floor(Math.random() * 4) + 3);
    const source = getRandomItem(sources);
    const postedDaysAgo = Math.floor(Math.random() * 11);
    
    let salaryRange = getRandomItem(salaryRanges);
    if (title.includes("Intern") && !salaryRange.includes("Internship")) {
        salaryRange = getRandomItem(salaryRanges.filter(s => s.includes("Internship")));
    } else if (!title.includes("Intern") && salaryRange.includes("Internship")) {
        salaryRange = getRandomItem(salaryRanges.filter(s => !s.includes("Internship")));
    }

    const applyUrl = `https://example.com/apply/${company.toLowerCase().replace(/[^a-z]/g, '')}/${id}`;
    
    const descriptions = [
        `We are looking for a highly motivated ${title} to join our growing engineering team at ${company}. You will be responsible for developing scalable server-side logic and interacting with front-end developers. A strong understanding of fundamental software engineering principles is required.`,
        `${company} is seeking an enthusiastic ${title}. In this role, you will collaborate with cross-functional teams to define, design, and ship new features. Experience with ${skills[0]} and ${skills[1]} is a strong plus. Join us to make an impact at scale.`,
        `Join ${company} as a ${title} and help us build the next generation of our core product. You will write clean, well-tested code and participate in code reviews. We offer a great working environment and strong mentorship.`,
        `As a ${title} at ${company}, you will be part of a dynamic team tackling complex technical challenges. You'll need to demonstrate proficiency in ${skills.slice(0, 3).join(", ")}. We value continuous learning and technical excellence.`
    ];

    return {
        id: `job-${id}`,
        title,
        company,
        location,
        mode,
        experience,
        skills,
        source,
        postedDaysAgo,
        salaryRange,
        applyUrl,
        description: getRandomItem(descriptions)
    };
}

const jobs = [];
for (let i = 1; i <= 60; i++) {
    jobs.push(generateJob(i));
}

// Ensure unique IDs and somewhat unique content (already handled by randomization and ID generation)
export default jobs;
