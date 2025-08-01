// Consider renaming this if it's for job descriptions
export interface JobPosting { // Added 'export' if you need to use this type elsewhere
  title: string;
  description: string;
  location: string;
  requiredSkills: string[];
}

export interface Resume { // Added 'export' so it can be imported in other files like ResumeCard.tsx
  id: string;
  companyName?: string;
  jobTitle?: string;
  imagePath: string; // This is correctly defined as a string here
  resumePath: string;
  feedback: Feedback;
}

export interface Feedback { // Added 'export' if you need to use this type elsewhere
  overallScore: number;
  ATS: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string;
    }[];
  };
  toneAndStyle: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }[];
  };
  content: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }[];
  };
  structure: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }[];
  };
  skills: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }[];
  };
}