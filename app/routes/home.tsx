import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import { resumes } from "constants"; // Make sure this export is correct
import { usePuterStore } from "~/Lib/puter"; // Ensure this import is correct

export default function Home() {
    const { auth } = usePuterStore();
    const navigate = useNavigate();

    // Redirect authenticated users to dashboard or any other page
     useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate('/auth?next=/');
    }
  }, [auth.isAuthenticated, navigate]);
  

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
            <Navbar />

            <section className="main-section py-12 px-6 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Track your Applications & Resume Ratings</h1>
                    <h2 className="text-lg text-gray-500">Review your submissions and check AI-powered feedback</h2>
                </div>

                {Array.isArray(resumes) && resumes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resumes.map((resume) => (
                            <ResumeCard key={resume.id} resume={resume} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-400">No resumes found.</p>
                )}
            </section>
        </main>
    );
}
