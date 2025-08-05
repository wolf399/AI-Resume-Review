import React from 'react';

const ScoreBadge: React.FC<{ score: number }> = ({ score }) => {
  let badgeColor = '';
  let badgeText = '';

  if (score >= 70) {
    badgeColor = 'bg-green-100 text-green-600';
    badgeText = 'Strong';
  } else if (score >= 50) {
    badgeColor = 'bg-yellow-100 text-yellow-600';
    badgeText = 'Good Start';
  } else {
    badgeColor = 'bg-red-100 text-red-600';
    badgeText = 'Needs Work';
  }

  return (
    <div className={`px-3 py-1 rounded-full text-sm font-medium ${badgeColor}`}>
      {badgeText}
    </div>
  );
};

export default ScoreBadge;
