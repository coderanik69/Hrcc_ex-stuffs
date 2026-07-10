// Types for form configuration
export interface Question {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required: boolean;
  inputType?: string;
  pattern?: string;
  options?: Array<{ label: string; value: string | number }>;
  showForYears?: number[]; // New property for year-based filtering
  showForFields?: string[]; // New property for field-based filtering
}

export interface Step {
  id: string;
  title: string;
  questions: Question[];
}

export interface FormConfig {
  steps: Step[];
}

// Technical Domain Form Configuration
export const technicalFormConfig: FormConfig = {
  steps: [
    {
      id: "your-details",
      title: "Your Details",
      questions: [
        {
          id: "name",
          type: "input",
          label: "Full Name",
          placeholder: "Enter your full name",
          required: true,
          inputType: "text",
        },
        {
          id: "email",
          type: "input",
          label: "Personal Email",
          placeholder: "your.email@example.com",
          required: true,
          inputType: "email",
        },
        {
          id: "srmEmail",
          type: "input",
          label: "SRMIST Email",
          placeholder: "your.name@srmist.edu.in",
          required: true,
          inputType: "email",
        },
        {
          id: "phone",
          type: "input",
          label: "Phone Number",
          placeholder: "e.g., 9876543210",
          required: true,
          inputType: "tel",
          pattern: "^\\d{10}$",
        },
        {
          id: "regNo",
          type: "input",
          label: "Registration Number",
          placeholder: "e.g., RA2411033010060",
          required: true,
          inputType: "text",
        },
        {
          id: "branch",
          type: "input",
          label: "Branch",
          placeholder: "e.g., CSE Core , CSE AIML ...",
          required: true,
        },
        {
          id: "yearOfStudy",
          type: "select",
          label: "Year of Study",
          required: true,
          options: [
            { label: "1st Year", value: 1 },
            { label: "2nd Year", value: 2 },
          ],
        },
        {
          id: "department",
          type: "input",
          label: "Department",
          placeholder: "e.g., CINTEL,CTECH",
          required: true,
        },
        {
          id: "gender",
          type: "select",
          label: "Gender",
          placeholder: "Select your gender",
          required: true,
          options: [
            { label: "Male", value: "Male" },
            { label: "Female", value: "Female" },
          ],
        },
        {
          id: "linkedinLink",
          type: "input",
          label: "LinkedIn Profile (Optional)",
          placeholder: "https://linkedin.com/in/yourprofile",
          required: false,
          inputType: "url",
        },
      ],
    },
    {
      id: "basic-info",
      title: "Basic Information",
      questions: [
        {
          id: "programmingLanguages",
          type: "input",
          label:
            "What programming languages are you familiar with or learning?",
          placeholder: "e.g., JavaScript, Python, Java,  C++, HTML/CSS...",
          required: true,
          showForYears: [1, 2], // Show for 1st and 2nd year
        },
        {
          id: "frameworks",
          type: "input",
          label:
            "What frameworks, libraries, or technologies have you worked with?",
          placeholder:
            "e.g., React, Nextjs, Django, Flask, TailwindCSS, Git...",
          required: false,
          showForYears: [2], // Show only for 2nd year and above
        },
        {
          id: "experience",
          type: "textarea",
          label:
            "How long have you been programming? Describe your experience level.",
          placeholder:
            "Tell us about your programming journey, years of experience, and how you got started...",
          required: true,
          showForYears: [2], // Show only for 2nd year and above
        },
        {
          id: "learningStyle",
          type: "textarea",
          label: "What’s your preferred way of learning new technologies?",
          placeholder: "e.g., through documentation, tutorials, hands-on projects, or peer learning.",
          required: false,
          showForYears: [1, 2], // Show for 1st and 2nd year
        },
        {
          id: "challenges",
          type: "textarea",
          label: "What's the most challenging technical problem you've solved?",
          placeholder:
            "Describe the problem, your approach, and what you learned from it...",
          required: true,
          showForYears: [2], // Show only for 2nd year and above
        },
        {
          id: "projects",
          type: "textarea",
          label: "Describe one of your project that you are most proud of",
          placeholder:
            "Tell us about the projects you've built. What problems did they solve? What technologies did you use? What was your role? What challenges did you overcome?",
          required: true,
          showForYears: [2], // Show only for 2nd year and above
        },
        {
          id: "whyJoin",
          type: "textarea",
          label:
            "Why do you want to join the Technical team? What do you hope to achieve?",
          placeholder:
            "Tell us about your motivation, career goals, and how joining our technical team aligns with your aspirations. What unique perspective or skills can you bring?",
          required: true,
          showForYears: [1, 2], // Show for 1st and 2nd year
        },
      ],
    },
    {
      id: "application-review",
      title: "Application Review",
      questions: [],
    },
  ],
};

// Creatives Domain Form Configuration
export const creativesFormConfig = {
  steps: [
    {
      id: "your-details",
      title: "Your Details",
      questions: [
        {
          id: "name",
          type: "input",
          label: "Full Name",
          placeholder: "Enter your full name",
          required: true,
          inputType: "text",
        },
        {
          id: "registrationNumber",
          type: "input",
          label: "Registration Number",
          placeholder: "e.g., RA2411033010060",
          required: true,
          inputType: "text",
          pattern: "^RA\\d{13}$",
        },
        {
          id: "personalEmail",
          type: "input",
          label: "Personal Email ID",
          placeholder: "your.name@example.com",
          required: true,
          inputType: "email",
        },
        {
          id: "srmEmail",
          type: "input",
          label: "SRMIST Email",
          placeholder: "xy6934@srmist.edu.in",
          required: true,
          inputType: "email",
        },
        {
          id: "phone",
          type: "input",
          label: "Phone Number",
          placeholder: "e.g., 9876543210",
          required: true,
          inputType: "tel",
          pattern: "^\\d{10}$",
        },
        {
          id: "yearOfStudy",
          type: "select",
          label: "Year of Study",
          required: true,
          options: [
            { label: "1st Year", value: 1 },
            { label: "2nd Year", value: 2 },
          ],
        },
        {
          id: "branch",
          type: "input",
          label: "Branch",
          placeholder: "e.g., CSE, ECE, MECH..",
          required: true,
        },
        {
          id: "department",
          type: "input",
          label: "Department",
          placeholder: "e.g., CINTEL,CTECH",
          required: true,
        },
        {
          id: "gender",
          type: "select",
          label: "Gender",
          placeholder: "Select your gender",
          required: true,
          options: [
            { label: "Male", value: "Male" },
            { label: "Female", value: "Female" },
          ],
        },
        {
          id: "linkedinLink",
          type: "input",
          label: "LinkedIn Profile (Optional)",
          placeholder: "https://linkedin.com/in/yourprofile",
          required: false,
          inputType: "url",
        },
      ],
    },
    {
      id: "field-selection",
      title: "Field Selection",
      questions: [
        {
          id: "interestedFields",
          type: "checkbox",
          label:
            "Select your interested field(s) - you can apply for multiple:",
          required: true,
          options: [
            { label: "Web Designing", value: "web-design" },
            { label: "Graphic Designing", value: "graphic-design" },
            { label: "Photography, Videography & Editing", value: "photography-videography" },
          ],
        },
      ],
    },
    {
      id: "web-design-questions",
      title: "Web Design Questions",
      questions: [
        // 1st Year Questions
        {
          id: "webDesignInterest",
          type: "textarea",
          label:
            "Why are you interested in web design, and what excites you about joining our club?",
          placeholder:
            "Share your passion for web design and what motivates you to join...",
          required: true,
          showForYears: [1],
          showForFields: ["web-design"],
        },
        {
          id: "webDesignExperience",
          type: "textarea",
          label:
            "Have you created any simple websites or worked with tools like HTML, CSS, or website builders (WordPress, Wix)?",
          placeholder:
            "Describe any web development experience you have, even if it's basic...",
          required: true,
          showForYears: [1],
          showForFields: ["web-design"],
        },
        {
          id: "frontendBackendDifference",
          type: "textarea",
          label: "Do you know the difference between frontend and backend?",
          placeholder:
            "Explain your understanding of frontend vs backend development...",
          required: true,
          showForYears: [1],
          showForFields: ["web-design"],
        },
        {
          id: "landingPageDesign",
          type: "textarea",
          label:
            "If you were asked to design a landing page for our club, what key elements would you include?",
          placeholder:
            "Describe the essential elements you'd include in a club landing page...",
          required: true,
          showForYears: [1],
          showForFields: ["web-design"],
        },
        {
          id: "learningFrameworks",
          type: "textarea",
          label:
            "Are you open to learning new frameworks and technologies (like React, Bootstrap)?",
          placeholder:
            "Share your willingness and approach to learning new web technologies...",
          required: true,
          showForYears: [1],
          showForFields: ["web-design"],
        },
        // 2nd Year Questions
        {
          id: "webTechnologies",
          type: "textarea",
          label:
            "What web technologies have you worked with so far (HTML, CSS, JavaScript, React, etc.)?",
          placeholder:
            "List and describe your experience with various web technologies...",
          required: true,
          showForYears: [2],
          showForFields: ["web-design"],
        },
        {
          id: "designApproach",
          type: "textarea",
          label:
            "How do you approach designing a website that's both visually appealing and user-friendly?",
          placeholder:
            "Describe your design process and principles for creating effective websites...",
          required: true,
          showForYears: [2],
          showForFields: ["web-design"],
        },
        {
          id: "contentStructuring",
          type: "textarea",
          label:
            "If a club member provides content, how would you structure it on a webpage for clarity?",
          placeholder:
            "Explain your approach to organizing and presenting content effectively...",
          required: true,
          showForYears: [2],
          showForFields: ["web-design"],
        },
        {
          id: "stayingUpdated",
          type: "textarea",
          label:
            "How do you stay updated with the latest trends in web design?",
          placeholder:
            "Share your methods for keeping up with web design trends and best practices...",
          required: true,
          showForYears: [2],
          showForFields: ["web-design"],
        },
      ],
    },
    {
      id: "graphic-design-questions",
      title: "Graphic Design Questions",
      questions: [
        // 1st Year Questions
        {
          id: "graphicDesignAttraction",
          type: "textarea",
          label: "What attracted you to join our club as a graphic designer?",
          placeholder: "Share what draws you to graphic design and our club...",
          required: true,
          showForYears: [1],
          showForFields: ["graphic-design"],
        },
        {
          id: "designExperience",
          type: "textarea",
          label:
            "Have you tried designing before (posters, logos, social media posts)? If yes, can you describe your work?",
          placeholder:
            "Describe any design work you've done, even if it's basic or personal projects...",
          required: true,
          showForYears: [1],
          showForFields: ["graphic-design"],
        },
        {
          id: "designTools",
          type: "textarea",
          label:
            "Which design tools have you explored so far (e.g., Canva, Photoshop, Illustrator, Figma)?",
          placeholder:
            "List the design tools you've used and your comfort level with each...",
          required: true,
          showForYears: [1],
          showForFields: ["graphic-design"],
        },
        {
          id: "creativeIdeas",
          type: "textarea",
          label:
            "How do you usually get creative ideas (Pinterest, Instagram, YouTube, etc.)?",
          placeholder:
            "Share your sources of inspiration and how you generate creative ideas...",
          required: true,
          showForYears: [1],
          showForFields: ["graphic-design"],
        },
        {
          id: "learningNewTools",
          type: "textarea",
          label:
            "Are you open to learning new tools and styles as per the club's needs?",
          placeholder:
            "Express your willingness to adapt and learn new design tools and techniques...",
          required: true,
          showForYears: [1],
          showForFields: ["graphic-design"],
        },
        // 2nd Year Questions
        {
          id: "timeManagement",
          type: "textarea",
          label:
            "How do you manage your time between academics and design work?",
          placeholder:
            "Describe your approach to balancing studies with creative projects...",
          required: true,
          showForYears: [2],
          showForFields: ["graphic-design"],
        },
        {
          id: "creativityExample",
          type: "textarea",
          label:
            "Can you share an example where you applied creativity to make a simple idea stand out?",
          placeholder:
            "Describe a specific project where your creativity made a significant impact...",
          required: true,
          showForYears: [2],
          showForFields: ["graphic-design"],
        },
        {
          id: "handlingFeedback",
          type: "textarea",
          label:
            "If multiple people suggest different design directions, how do you handle it?",
          placeholder:
            "Explain your approach to managing conflicting feedback and design opinions...",
          required: true,
          showForYears: [2],
          showForFields: ["graphic-design"],
        },
        {
          id: "designPreference",
          type: "textarea",
          label:
            "Which type of design work do you enjoy most: social media creatives, posters, banners, or branding (logos, themes)?",
          placeholder:
            "Share your preferred design areas and explain why you enjoy them...",
          required: true,
          showForYears: [2],
          showForFields: ["graphic-design"],
        },
        {
          id: "designConsistency",
          type: "textarea",
          label:
            "How do you keep your designs consistent with a theme (colors, fonts, mood)?",
          placeholder:
            "Describe your process for maintaining visual consistency across designs...",
          required: true,
          showForYears: [2],
          showForFields: ["graphic-design"],
        },
      ],
    },
    {
      id: "photography-videography-questions",
      title: "Photography, Videography & Editing Questions",
      questions: [
        // 1st Year Questions
        {
          id: "photographyInterest",
          type: "textarea",
          label: "What made you interested in photography/videography/editing?",
          placeholder: "Tell us what sparked your interest in photography, videography, or editing...",
          required: true,
          showForYears: [1],
          showForFields: ["photography-videography"],
        },
        {
          id: "usualShootingSubjects",
          type: "textarea",
          label: "What do you usually shoot (nature, events, friends)?",
          placeholder: "Describe the types of subjects or scenes you typically photograph or film...",
          required: true,
          showForYears: [1],
          showForFields: ["photography-videography"],
        },
        {
          id: "editingSoftware",
          type: "textarea",
          label: "Which apps or software do you currently use for editing (if any)?",
          placeholder: "List any editing apps or software you've used, even if it's just basic phone apps...",
          required: true,
          showForYears: [1],
          showForFields: ["photography-videography"],
        },
        {
          id: "inspirationalWork",
          type: "textarea",
          label: "Whose work inspires you the most (a photographer, filmmaker, or editor you like)?",
          placeholder: "Share about photographers, filmmakers, or editors whose work you admire and why...",
          required: true,
          showForYears: [1],
          showForFields: ["photography-videography"],
        },
        {
          id: "openToLearning",
          type: "textarea",
          label: "Are you open to learning new techniques, cameras, and editing tools?",
          placeholder: "Tell us about your willingness to learn and adapt to new technologies and techniques...",
          required: true,
          showForYears: [1],
          showForFields: ["photography-videography"],
        },
        // 2nd Year Questions
        {
          id: "preferredPhotographyType",
          type: "textarea",
          label: "What type of photography/videography/editing do you enjoy the most (portraits, event coverage, cinematic edits, reels)?",
          placeholder: "Describe your preferred style or type of photography/videography work...",
          required: true,
          showForYears: [2],
          showForFields: ["photography-videography"],
        },
        {
          id: "shootApproach",
          type: "textarea",
          label: "How do you usually approach a shoot or edit — do you plan in advance or go with the flow?",
          placeholder: "Explain your creative process and approach to shoots or editing projects...",
          required: true,
          showForYears: [2],
          showForFields: ["photography-videography"],
        },
        {
          id: "cameraPreference",
          type: "textarea",
          label: "Do you prefer a camera to shoot or a phone?",
          placeholder: "Share your preference and reasoning for using cameras vs phones for photography/videography...",
          required: true,
          showForYears: [2],
          showForFields: ["photography-videography"],
        },
        {
          id: "creativeUnderPressure",
          type: "textarea",
          label: "Can you share a situation where you had to be creative under pressure (e.g., capturing a sudden moment or editing with limited time)?",
          placeholder: "Describe a challenging situation where you had to think quickly and creatively...",
          required: true,
          showForYears: [2],
          showForFields: ["photography-videography"],
        },
        {
          id: "skillImprovement",
          type: "textarea",
          label: "How do you improve your skills — do you follow tutorials, practice, get inspired by others' work?",
          placeholder: "Tell us about your learning methods and how you develop your photography/videography skills...",
          required: true,
          showForYears: [2],
          showForFields: ["photography-videography"],
        },
      ],
    },
    {
      id: "application-review",
      title: "Application Review",
      questions: [],
    },
  ],
};

// Corporate Domain Form Configuration
export const corporateFormConfig = {
  steps: [
    {
      id: "your-details",
      title: "Your Details",
      questions: [
        {
          id: "name",
          type: "input",
          label: "Full Name",
          placeholder: "Enter your full name",
          required: true,
          inputType: "text",
        },
        {
          id: "registrationNumber",
          type: "input",
          label: "Registration Number",
          placeholder: "e.g., RA2411033010060",
          required: true,
          inputType: "text",
          pattern: "^RA\\d{13}$",
        },
        {
          id: "personalEmail",
          type: "input",
          label: "Personal Email ID",
          placeholder: "your.name@example.com",
          required: true,
          inputType: "email",
        },
        {
          id: "srmEmail",
          type: "input",
          label: "SRMIST Email",
          placeholder: "your.name@srmist.edu.in",
          required: true,
          inputType: "email",
        },
        {
          id: "phone",
          type: "input",
          label: "Phone Number",
          placeholder: "e.g., 9876543210",
          required: true,
          inputType: "tel",
          pattern: "^\\d{10}$",
        },
        {
          id: "yearOfStudy",
          type: "select",
          label: "Year of Study",
          required: true,
          options: [
            { label: "1st Year", value: 1 },
            { label: "2nd Year", value: 2 },
          ],
        },
        {
          id: "branch",
          type: "input",
          label: "Branch",
          placeholder: "e.g., CSE, ECE, MECH...",
          required: true,
        },
        {
          id: "department",
          type: "input",
          label: "Department",
          placeholder: "e.g., CINTEL,CTECH",
          required: true,
        },
        {
          id: "gender",
          type: "select",
          label: "Gender",
          placeholder: "Select your gender",
          required: true,
          options: [
            { label: "Male", value: "Male" },
            { label: "Female", value: "Female" },
          ],
        },
        {
          id: "linkedinLink",
          type: "input",
          label: "LinkedIn Profile (Optional)",
          placeholder: "https://linkedin.com/in/yourprofile",
          required: false,
          inputType: "url",
        },
      ],
    },
    {
      id: "corporate-questions",
      title: "Corporate Questions",
      questions: [
        // 1st Year Questions
        {
          id: "groupComfort",
          type: "textarea",
          label: "If you're working with people you've just met, what's one thing you'd do to make the group comfortable?",
          placeholder: "Describe your approach to building rapport and creating a comfortable environment with new people...",
          required: true,
          showForYears: [1],
        },
        {
          id: "taskDeadlineHandling",
          type: "textarea",
          label: "Suppose you're assigned a small task but realize you won't finish on time. How would you handle this?",
          placeholder: "Explain your approach to managing deadlines and communicating delays...",
          required: true,
          showForYears: [1],
        },
        {
          id: "organizationExample",
          type: "textarea",
          label: "Share an example of a time you managed/organized something (big or small). How did it go?",
          placeholder: "Describe any organizing or management experience you have, including the outcome and what you learned...",
          required: true,
          showForYears: [1, 2],
        },
        {
          id: "costCuttingIdeas",
          type: "textarea",
          label: "Suggest 2 cost-cutting ideas for a college event without compromising quality.",
          placeholder: "Provide practical suggestions for reducing event costs while maintaining quality...",
          required: true,
          showForYears: [1, 2],
        },
        // 2nd Year Questions
        {
          id: "guestCancellationCrisis",
          type: "textarea",
          label: "The Guest cancels one hour before a planned and paid event. How would you handle this crisis?",
          placeholder: "Describe your crisis management approach and steps you'd take to handle this situation...",
          required: true,
          showForYears: [2],
        },
        {
          id: "sponsorshipPitch",
          type: "textarea",
          label: "Suppose we are planning a hackathon and need funds. What 2–3 points would you highlight while pitching to a sponsor?",
          placeholder: "Outline the key points you'd emphasize to attract sponsors for a hackathon event...",
          required: true,
          showForYears: [2],
        },
      ],
    },
    {
      id: "application-review",
      title: "Application Review",
      questions: [],
    },
  ],
};
