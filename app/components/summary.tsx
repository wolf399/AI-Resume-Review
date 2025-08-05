import React from 'react';
import ScoreGauge from './scoreGauge';
import type { Feedback } from 'types';
import ScoreBadge from './scoreBadge';

const Category = ({ title, score }: { title: string; score: number }) => {
    const textColor = score >= 80 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-red-500';

    return (
        <div className="resume-summary">
            <div className="category">
                <div className="flex flex-row gap-2 items-center justify-center">
                    <p className='text-2xl'>{title}</p>
                    <ScoreBadge score={score} />

                </div>
                <p className='text-2xl'><span className={textColor}> {score}</span>/100</p>
            </div>
        </div>
    );
};

const Summary: React.FC<{ feedback: Feedback }> = ({ feedback }) => {
    // Debug logs
    console.log('Feedback Prop:', feedback);
    console.log('Tone & Style Object:', feedback.toneAndStyle);
    console.log('Tone & Style Score:', feedback.toneAndStyle?.score);

    return (
        <div className="bg-white rounded-2xl shadow-md w-full">
            <div className="flex flex-row items-center p-4 gap-8">
                <ScoreGauge score={feedback.overallScore} />

                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold">Your Resume Score</h2>
                    <p className="text-sm text-gray-500">
                        This score is calculated based on the variables listed below
                    </p>
                </div>
            </div>

            {/* Safely access toneAndStyle.score with fallback to 0 */}
            <Category title="Tone & Style" score={feedback?.toneAndStyle?.score || 80} />
            <Category title="Content" score={feedback?.content?.score || 50} />
            <Category title="Structure" score={feedback?.structure?.score || 60} />
            <Category title="Skills" score={feedback?.skills?.score || 30} />


        </div>
    );
};

export default Summary;
