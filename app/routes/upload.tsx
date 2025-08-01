// File: /types/index.ts

export type ResumeData = {
  name: string;
  email: string;
  phone?: string;
  skills: string[];
  experience: string;
  education: string;
};

export type Feedback = {
  positives: string[];
  negatives: string[];
  suggestions: string;
};

// File: /app/routes/upload.tsx

import { useState, type FormEvent } from "react";
import FileUploader from "~/components/fileuploader";
import { useNavigate } from "react-router-dom";
import Navbar from "~/components/Navbar";
import type { PdfConversionResult } from "~/Lib/pdf2image";
import { convertPdfToImage } from "~/Lib/pdf2image";
import { usePuterStore } from "~/Lib/puter";
import { generateUUID } from "~/Lib/utils";
import type { Feedback } from "~/types/index";
import { prepareInstructions } from "constants";

const Upload = () => {
  const { auth, isLoading, fs, ai, kv } = usePuterStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [statusText, setStatusText] = useState<string | null>(null);

  const handleFileSelect = (selectedFile: File | null): void => {
    setFile(selectedFile);
  };

  const handleAnalyze = async ({ companyName, jobTitle, jobDescription, file }: { companyName: string; jobTitle: string; jobDescription: string; file: File; }): Promise<void> => {
    try {
      setIsProcessing(true);
      setStatusText('Uploading the file');

      const uploadedFile = await fs.upload([file]);
      if (!uploadedFile) throw new Error('Failed to upload file');

      setStatusText('Converting to image...');
      const imageFile: PdfConversionResult = await convertPdfToImage(file);
      if (!imageFile.file) throw new Error('Failed to convert PDF to image');

      setStatusText('Uploading the image');
      const uploadedImage = await fs.upload([imageFile.file]);
      if (!uploadedImage) throw new Error('Failed to upload image');

      setStatusText('Preparing data...');
      const uuid = generateUUID();
      const data = {
        id: uuid,
        resumePath: uploadedFile.path,
        imagePath: uploadedImage.path,
        companyName,
        jobTitle,
        jobDescription,
        feedback: ''
      };

      await kv.set(`resume:${uuid}`, JSON.stringify(data));
      setStatusText('Analyzing...');

      const feedbackResponse = await ai.feedback(
        uploadedFile.path,
        prepareInstructions({ jobTitle, jobDescription })
      );

      if (!feedbackResponse) throw new Error('Failed to analyze');

      const feedbackText = typeof feedbackResponse.message.content === 'string'
        ? feedbackResponse.message.content
        : feedbackResponse.message.content[0].text;

      data.feedback = JSON.parse(feedbackText);
      await kv.set(`resume:${uuid}`, JSON.stringify(data));

      setStatusText('Analysis complete, redirecting ...');
      console.log({ message: data });

      navigate(`/results/${uuid}`);
    } catch (error: any) {
      setStatusText(error.message || 'An unexpected error occurred');
      setIsProcessing(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const companyName = formData.get('company-name') as string;
    const jobTitle = formData.get('job-title') as string;
    const jobDescription = formData.get('job-description') as string;

    if (!file) {
      setStatusText('Please upload a resume file');
      return;
    }

    handleAnalyze({ companyName, jobTitle, jobDescription, file });
  };

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
      <Navbar />
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Smart feedback for your dream job</h1>

          {isProcessing ? (
            <>
              <h2>{statusText || 'Processing your upload...'}</h2>
              <img src="/images/resume-scan.gif" className="w-full" alt="Processing" />
            </>
          ) : (
            <>
              <h2>Upload your resume to get started</h2>
            </>
          )}

          {!isProcessing && (
            <form id="upload-form" onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
              <div className="form-div">
                <label htmlFor="company-name">Company Name</label>
                <input type="text" name="company-name" placeholder="Company Name" id="company-name" required />
              </div>
              <div className="form-div">
                <label htmlFor="job-title">Job Title</label>
                <input type="text" name="job-title" placeholder="Job Title" id="job-title" required />
              </div>
              <div className="form-div">
                <label htmlFor="job-description">Job Description</label>
                <textarea rows={5} name="job-description" placeholder="Job Description" id="job-description" required />
              </div>
              <div className="form-div">
                <label htmlFor="uploader">Upload Resume</label>
                <FileUploader onFileSelect={handleFileSelect} />
              </div>
              <button className="primary-button" type="submit">
                Analyze Resume
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};

export default Upload;

// File: tsconfig.json
/*
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "~/*": ["./*"],
      "types/*": ["types/*"]
    }
  }
}
*/
