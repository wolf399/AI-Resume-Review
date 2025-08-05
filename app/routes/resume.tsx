import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Summary from '../components/summary';
import ATS from "~/components/ATS";
import Details from "~/components/details";
import { usePuterStore } from "~/Lib/puter";

// Enhanced Feedback Interface with AI-specific fields
export interface Feedback {
  positives: string[];
  negatives: string[];
  suggestions: string;
  ATS: {
    score: number;
    tips: Array<{
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }>;
  };
  toneAndStyle: {
    score: number;
    tips: Array<{
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }>;
  };
  content: {
    score: number;
    tips: Array<{
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }>;
  };
  structure: {
    score: number;
    tips: Array<{
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }>;
  };
  skills: {
    score: number;
    tips: Array<{
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }>;
  };
}

export const meta = () => {
  return [
    { title: 'Resumind | Review' },
    { name: 'description', content: 'Detailed overview of your resume' },
  ];
};

// AI Analysis Service (mock implementation)
const analyzeResumeWithAI = async (resumeText: string): Promise<Feedback> => {
  // In a real implementation, this would call your AI service/API
  // For now, we'll generate mock AI feedback based on the resume content
  
  // Simple content analysis
  const wordCount = resumeText.split(/\s+/).length;
  const hasSummary = /summary|profile|objective/i.test(resumeText);
  const hasQuantifiableAchievements = /\d+%|\$|\d+\+|\d+\s*(years|months)/i.test(resumeText);
  const actionVerbCount = (resumeText.match(/\b(developed|created|led|improved|managed|increased)\b/gi) || []).length;
  
  // Generate scores based on content analysis
  const baseScore = Math.min(100, 50 + 
    (wordCount > 300 ? 10 : 0) +
    (hasSummary ? 15 : 0) +
    (hasQuantifiableAchievements ? 20 : 0) +
    (actionVerbCount > 3 ? 15 : 0)
  );

  // Generate AI feedback
  return {
    positives: [
      hasSummary ? "Professional summary section is well-written" : "",
      hasQuantifiableAchievements ? "Includes quantifiable achievements" : "",
      actionVerbCount > 3 ? "Uses strong action verbs" : ""
    ].filter(Boolean),
    negatives: [
      wordCount < 200 ? "Resume is too short - consider adding more details" : "",
      !hasSummary ? "Missing professional summary section" : "",
      !hasQuantifiableAchievements ? "Could benefit from more quantifiable achievements" : ""
    ].filter(Boolean),
    suggestions: "Consider tailoring your resume more specifically to the job description by including relevant keywords.",
    ATS: {
      score: baseScore + 5, // ATS score is typically slightly higher
      tips: [
        {
          type: hasQuantifiableAchievements ? "good" : "improve",
          tip: hasQuantifiableAchievements 
            ? "Good use of quantifiable achievements" 
            : "Add more quantifiable achievements",
          explanation: hasQuantifiableAchievements 
            ? "Numbers help hiring managers understand your impact" 
            : "Include metrics like percentages, dollar amounts, or timeframes"
        },
        {
          type: actionVerbCount > 3 ? "good" : "improve",
          tip: actionVerbCount > 3 
            ? "Strong action verbs used effectively" 
            : "Use more action verbs",
          explanation: "Action verbs make your experience more dynamic and impressive"
        }
      ]
    },
    toneAndStyle: {
      score: baseScore - 5,
      tips: [
        {
          type: "good",
          tip: "Professional tone maintained",
          explanation: "Your resume maintains an appropriate professional tone throughout"
        }
      ]
    },
    content: {
      score: baseScore,
      tips: [
        {
          type: hasSummary ? "good" : "improve",
          tip: hasSummary ? "Effective summary section" : "Add a professional summary",
          explanation: "A strong summary helps recruiters quickly understand your value"
        }
      ]
    },
    structure: {
      score: baseScore - 10,
      tips: [
        {
          type: "improve",
          tip: "Consider better section organization",
          explanation: "Standard order is: Contact, Summary, Experience, Education, Skills"
        }
      ]
    },
    skills: {
      score: baseScore - 5,
      tips: [
        {
          type: "improve",
          tip: "Could better highlight technical skills",
          explanation: "Technical skills should be prominently displayed and relevant to the job"
        }
      ]
    }
  };
};

const Resume = () => {
  const { auth, isLoading, fs, kv } = usePuterStore();
  const { id } = useParams();
  const [imageUrl, setImageUrl] = useState<string>('');
  const [resumeUrl, setResumeUrl] = useState<string>('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading && !auth.isAuthenticated) {
      navigate(`/auth?next=/resume/${id}`);
    }
  }, [isLoading, auth.isAuthenticated, navigate, id]);

  useEffect(() => {
    const loadResume = async () => {
      try {
        setIsAnalyzing(true);
        const resume = await kv.get(`resume:${id}`);
        if (!resume) {
          console.error('No resume data found.');
          setFeedback({
            positives: [],
            negatives: ["No resume data found for this ID."],
            suggestions: "Please check the resume ID or upload a new resume.",
            ATS: { score: 0, tips: [] },
            toneAndStyle: { score: 0, tips: [] },
            content: { score: 0, tips: [] },
            structure: { score: 0, tips: [] },
            skills: { score: 0, tips: [] }
          });
          return;
        }

        const data = JSON.parse(resume);
        console.log('Loaded Resume Data:', data);

        // Load PDF for preview
        const resumeBlob = await fs.read(data.resumePath);
        if (resumeBlob) {
          const pdfBlob = new Blob([resumeBlob], { type: "application/pdf" });
          const pdfUrl = URL.createObjectURL(pdfBlob);
          setResumeUrl(pdfUrl);

          // Extract text from PDF for AI analysis
          const text = await extractTextFromPdf(pdfBlob);
          const aiFeedback = await analyzeResumeWithAI(text);
          setFeedback(aiFeedback);
        } else {
          console.error("Resume PDF blob not found.");
          setFeedback({
            positives: [],
            negatives: ["Resume PDF file not found."],
            suggestions: "Ensure the resume file exists.",
            ATS: { score: 0, tips: [] },
            toneAndStyle: { score: 0, tips: [] },
            content: { score: 0, tips: [] },
            structure: { score: 0, tips: [] },
            skills: { score: 0, tips: [] }
          });
        }

        // Load image if available
        if (data.imagePath) {
          const imageBlob = await fs.read(data.imagePath);
          if (imageBlob) {
            const imgUrl = URL.createObjectURL(new Blob([imageBlob]));
            setImageUrl(imgUrl);
          }
        }
      } catch (error) {
        console.error("Error loading resume:", error);
        setFeedback({
          positives: [],
          negatives: ["Error analyzing resume"],
          suggestions: "Please try again later.",
          ATS: { score: 0, tips: [] },
          toneAndStyle: { score: 0, tips: [] },
          content: { score: 0, tips: [] },
          structure: { score: 0, tips: [] },
          skills: { score: 0, tips: [] }
        });
      } finally {
        setIsAnalyzing(false);
      }
    };

    loadResume();

    return () => {
      if (resumeUrl) URL.revokeObjectURL(resumeUrl);
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [id, kv, fs]);

  // Mock PDF text extraction (in a real app, use a library like pdf-parse)
  const extractTextFromPdf = async (blob: Blob): Promise<string> => {
    // This is a mock implementation - replace with actual PDF parsing
    return "Mock resume text. Developed new features that increased user engagement by 30%. Managed a team of 5 developers. Created innovative solutions that reduced costs by $50,000 annually.";
  };

  return (
    <main className="!pt-0">
      <nav className="resume-nav">
        <Link to="/" className="back-button">
          <img src="/icons/back.svg" alt="Back" className="w-2.5 h-2.5" />
          <span className="text-gray-800 text-sm font-semibold">
            Back to Homepage
          </span>
        </Link>
      </nav>

      <div className="flex flex-row w-full max-lg:flex-col-reverse">
        <section className="feedback-section bg-[url('/images/bg-small.svg')] bg-cover h-[100vh] sticky top-0 flex items-center justify-center">
          {imageUrl && (
            <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-w-xl:h-fit w-fit">
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <img src={imageUrl} alt="Resume Preview" className="w-full h-full object-contain rounded-2xl" title="resume" />
              </a>
            </div>
          )}
        </section>

        <section className="feedback-details p-8 w-full max-lg:mt-8">
          <h2 className="text-xl font-bold mb-4">Resume review</h2>

          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center h-64">
              <img src="/images/resume-scan-2.gif" alt="Analyzing Resume" className="w-32 h-32" />
              <p className="mt-4 text-gray-600">AI is analyzing your resume...</p>
            </div>
          ) : feedback ? (
            <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
              <Summary feedback={feedback} />
              <ATS score={feedback.ATS.score} suggestions={feedback.ATS.tips} />
              <Details feedback={feedback} />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64">
              <p className="text-gray-600">No feedback available</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Resume;