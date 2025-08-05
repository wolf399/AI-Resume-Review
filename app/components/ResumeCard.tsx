import { Link } from "react-router";
import ScoreCircle from "./scorecircle";
import { useEffect } from "react";

// Define the props interface for ResumeCard to explicitly type the 'resume' prop.
interface ResumeCardProps {
  resume: resume;
}

const ResumeCard = ({ resume }: ResumeCardProps) => {
  

  // Removed useEffect block as it referenced an undefined 'resumes' variable and is not needed for hardcoded images.
  // Function to determine the image source based on resume.id
  const getHardcodedImagePath = (id: string) => {
    switch (id) {
      case "1":
        return "/images/resume_01.png"; // Path for resume with id "1"
      case "2":
        return "/images/resume_02.png"; // Path for resume with id "2"
      case "3":
        return "/images/resume_03.png"; // Path for resume with id "3"
      default:
        return "/images/default_resume.png"; // A fallback default image if ID doesn't match
    }
  };

  const imageSrc = getHardcodedImagePath(resume.id);

  return (
    <Link to={`/resume/${resume.id}`} className="resume-card animate-in fade-in duration-1000 w-100">
      <div className="resume-card-header">
        <div className="flex flex-col gap-2">
          <h2 className="text-black font-bold break-words">
            {resume.companyName}
          </h2>
          <h3 className="text-lg break-words text-gray-500">
            {resume.jobTitle}
          </h3>
        </div>

        <div className="flex-shrink-0">
          <ScoreCircle score={resume.feedback.overallScore} />
        </div>
      </div>

      <div className="gradient-border animate-in fade-in duration-1000">
        <div className="w-full h-full">
          <img
            src={imageSrc} // Now using the hardcoded image source
            alt={`Resume for ${resume.jobTitle}`} // More descriptive alt text
            className="w-full h-[350px] max-sm:h-[200px] object-cover object-top"
          />
        </div>
      </div>
    </Link>
  );
};

export default ResumeCard;