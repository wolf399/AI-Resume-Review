import React from 'react';

interface Suggestion {
    type: "good" | "improve";
    tip: string;
}

interface ATSProps {
    score: number;
    suggestions: Suggestion[];
}

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
    // Determine styling based on score
    const gradientClass = score > 75 
        ? 'from-green-100' 
        : score > 50 
        ? 'from-yellow-100' 
        : 'from-red-100';

    const scoreColor = score > 75 
        ? 'text-green-600' 
        : score > 50 
        ? 'text-yellow-600' 
        : 'text-red-600';

    // AI-generated feedback based on score
    const generateOverallFeedback = () => {
        if (score > 85) {
            return "Exceptional optimization! Your resume will perform excellently in most ATS systems. The formatting and keyword usage are nearly perfect.";
        } else if (score > 75) {
            return "Strong ATS compatibility. Your resume is well-optimized with good keyword placement and structure, though there's minor room for improvement.";
        } else if (score > 65) {
            return "Good foundation. Your resume will pass through most ATS filters, but some optimizations could significantly improve your visibility.";
        } else if (score > 50) {
            return "Moderate ATS compatibility. Your resume might get through some systems but needs work on structure, keywords, and formatting to be competitive.";
        } else {
            return "Substantial optimization needed. Your resume is likely to be filtered out by many ATS systems without significant improvements.";
        }
    };

    // AI-generated improvement strategy
    const generateImprovementStrategy = () => {
        const goodCount = suggestions.filter(s => s.type === "good").length;
        const improveCount = suggestions.filter(s => s.type === "improve").length;

        if (improveCount === 0) {
            return "Maintain your current practices. Your resume shows excellent ATS optimization with no critical issues found.";
        }

        let strategy = "Focus on these key areas: ";
        
        if (suggestions.some(s => s.tip.toLowerCase().includes("keyword"))) {
            strategy += "enhancing keyword optimization, ";
        }
        if (suggestions.some(s => s.tip.toLowerCase().includes("format"))) {
            strategy += "improving document formatting, ";
        }
        if (suggestions.some(s => s.tip.toLowerCase().includes("section"))) {
            strategy += "restructuring content sections, ";
        }

        return `${strategy.replace(/, $/, "")}. Prioritize these changes based on their potential impact on your ATS score.`;
    };

    return (
        <div className={`bg-gradient-to-b ${gradientClass} to-white rounded-2xl shadow-md w-full p-6`}>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800">ATS Optimization Report</h2>
                <div className="flex items-center mt-2">
                    <span className={`text-4xl font-bold ${scoreColor} mr-3`}>{score}</span>
                    <span className="text-gray-500">/100</span>
                </div>
                <div className="mt-4 p-4 bg-white bg-opacity-50 rounded-lg">
                    <p className="text-gray-700 font-medium">{generateOverallFeedback()}</p>
                    {score < 75 && (
                        <p className="mt-2 text-gray-600">{generateImprovementStrategy()}</p>
                    )}
                </div>
            </div>

            {/* Detailed suggestions */}
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {score > 75 ? "Maintain These Strengths" : "Key Optimization Opportunities"}
                </h3>
                <div className="space-y-3">
                    {suggestions.map((suggestion, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white bg-opacity-70 rounded-lg">
                            <img
                                src={suggestion.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
                                alt={suggestion.type === "good" ? "Check" : "Warning"}
                                className="w-5 h-5 mt-1 flex-shrink-0"
                            />
                            <div>
                                <p className={`font-medium ${suggestion.type === "good" ? "text-green-700" : "text-amber-700"}`}>
                                    {suggestion.type === "good" ? "Strength:" : "Recommendation:"}
                                </p>
                                <p className="text-gray-700">{suggestion.tip}</p>
                                {suggestion.type === "improve" && (
                                    <p className="mt-1 text-sm text-gray-500">
                                        {getAIDetailedAdvice(suggestion.tip)}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Closing summary */}
            <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Next Steps</h3>
                <p className="text-gray-600">
                    {score > 75 
                        ? "While your resume is well-optimized, consider periodic reviews as ATS algorithms evolve."
                        : "Implement these changes and rescan your resume to track your improvement. Focus on one section at a time."}
                </p>
                {score < 60 && (
                    <p className="mt-2 text-sm text-gray-500">
                        Pro Tip: Start with structural changes before fine-tuning keywords for maximum impact.
                    </p>
                )}
            </div>
        </div>
    );
};

// Helper function for generating detailed AI advice
const getAIDetailedAdvice = (tip: string): string => {
    if (tip.toLowerCase().includes("keyword")) {
        return "Try incorporating job description keywords naturally into your experience bullet points. Use variations to avoid repetition.";
    }
    if (tip.toLowerCase().includes("format")) {
        return "Stick to standard fonts (Arial, Times New Roman) between 10-12pt. Avoid headers/footers as they're often parsed incorrectly.";
    }
    if (tip.toLowerCase().includes("section")) {
        return "Ensure each section has clear headings. The standard order is: Contact Info, Summary, Experience, Education, Skills.";
    }
    if (tip.toLowerCase().includes("length")) {
        return "Ideal resume length is 1-2 pages. For <5 years experience, aim for 1 page. Remove outdated or irrelevant positions.";
    }
    return "This adjustment will significantly improve how ATS systems parse and rank your resume content.";
};

export default ATS;