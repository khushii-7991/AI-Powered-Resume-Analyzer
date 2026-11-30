
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import { analyzeResume } from '../services/resumeService';
import './Analyze.css';

function Analyze({ onAnalysisComplete }) {

  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [error, setError] = useState('');

  // NEW: Loading state
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  // NEW: Navigation
  const navigate = useNavigate();


  // 1. Handle PDF selection
  function handleFileChange(e) {

    const file = e.target.files[0];

    setError('');
    setResume(null);

    if (!file) {
      return;
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please upload a PDF file only');
      e.target.value = '';
      return;
    }

    if (file.type && file.type !== 'application/pdf') {
      setError('Invalid file type');
      e.target.value = '';
      return;
    }

    if (file.size === 0) {
      setError('The selected file is empty');
      e.target.value = '';
      return;
    }

    if (file.size >= 5 * 1024 * 1024) {
      setError('File size must be below 5 MiB');
      e.target.value = '';
      return;
    }

    setResume(file);
  }


  // 2. Handle file removal
  function handleRemoveFile() {

    if (loading) return;

    setResume(null);
    setError('');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }


  // 3. NEW: Actual API submission
  async function handleSubmit(e) {

    e.preventDefault();

    if (loading) return;

    setError('');

    if (!resume) {
      setError('Please upload your resume');
      return;
    }

    const cleanJobDescription = jobDescription.trim();

    if (cleanJobDescription.length < 50) {
      setError('Please enter a detailed job description');
      return;
    }

    if (cleanJobDescription.length > 10000) {
      setError('Job description must not exceed 10000 characters');
      return;
    }

    if (
      new TextEncoder().encode(cleanJobDescription).length >= 20000
    ) {
      setError('Job description is too large');
      return;
    }

    try {

      // Start loading
      setLoading(true);

      // Create FormData
      const formData = new FormData();

      formData.append('resume', resume);

      formData.append(
        'jobDescription',
        cleanJobDescription
      );

      // Send actual request to backend
      const response = await analyzeResume(formData);

      // Retrieve AI analysis
      const analysis = response.data?.analysis;

      if (
        !response.success ||
        !analysis ||
        typeof analysis !== 'object' ||
        Array.isArray(analysis)
      ) {
        throw new Error('Invalid analysis response');
      }

      // Store analysis in App.jsx
      onAnalysisComplete(analysis);

      // Navigate to Dashboard
      navigate('/dashboard');

    } catch (error) {

      if (error.response?.status === 401) {

        setError(
          'Your session has expired. Please refresh and log in again.'
        );

      } else if (
        error.code === 'ECONNABORTED' ||
        error.code === 'ETIMEDOUT'
      ) {

        setError(
          'Analysis is taking too long. Please try again.'
        );

      } else if (error.code === 'ERR_NETWORK') {

        setError(
          'Unable to connect to the backend. Please try again.'
        );

      } else {

        setError(
          error.response?.data?.message ||
          error.message ||
          'Unable to analyze resume. Please try again.'
        );

      }

    } finally {

      setLoading(false);

    }
  }


  return (

    <div className="analyze-container">

      <h1>Analyze Your Resume</h1>

      <p>
        Upload your resume and enter a job description.
      </p>

      {error && (
        <p className="analyze-error" role="alert">
          {error}
        </p>
      )}

      <form
        className="analyze-form"
        onSubmit={handleSubmit}
      >

        <label htmlFor="resume">
          Upload Resume
        </label>

        <input
          id="resume"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          ref={fileInputRef}
          disabled={loading}
        />

        {resume && (

          <div className="selected-file">

            <div>

              <p>{resume.name}</p>

              <span>
                {(resume.size / 1024).toFixed(2)} KB
              </span>

            </div>

            <button
              type="button"
              className="remove-file"
              onClick={handleRemoveFile}
              disabled={loading}
            >
              Remove
            </button>

          </div>

        )}

        <label htmlFor="jobDescription">
          Job Description
        </label>

        <textarea
          id="jobDescription"
          placeholder="Paste the complete job description here..."
          rows={10}
          value={jobDescription}
          maxLength={10000}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
          disabled={loading}
          required
        />

        <p className="character-count">
          {jobDescription.length} / 10000 characters
        </p>

        {/* NEW: Loading button */}

        <button
          type="submit"
          className="analyze-submit-btn"
          disabled={loading}
        >

          {loading ? (

            <>
              <span
                className="analyze-spinner"
                aria-hidden="true"
              ></span>

              Analyzing Resume...
            </>

          ) : (

            'Analyze Resume'

          )}

        </button>

        {/* NEW: Loading information */}

        {loading && (

          <div
            className="analysis-loading"
            role="status"
          >

            <h3>AI analysis is in progress</h3>

            <p>
              Analyzing your resume, comparing job
              requirements and generating personalized
              recommendations and interview questions.
            </p>

            <p>Please keep this page open.</p>

          </div>

        )}

      </form>

    </div>

  );
}

export default Analyze;
