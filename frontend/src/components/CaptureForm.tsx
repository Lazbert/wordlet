"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CaptureFormProps {
  onCapture: () => number; // Returns current timestamp
  videoUrl: string;
  videoTitle: string;
}

export const CaptureForm: React.FC<CaptureFormProps> = ({
  onCapture,
  videoUrl,
  videoTitle,
}) => {
  const [term, setTerm] = useState('');
  const [definition, setDefinition] = useState('');
  const [contextSentence, setContextSentence] = useState('');
  const [tone, setTone] = useState('neutral');
  const [grammarNote, setGrammarNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!term || !definition) {
      alert('Term and Definition are required!');
      return;
    }

    setIsSubmitting(true);

    // Get timestamp from video player
    const currentTime = onCapture();
    const timestampedUrl = `${videoUrl}${videoUrl.includes('?') ? '&' : '?'}t=${Math.floor(currentTime)}`;

    const payload = {
      term,
      definition,
      context_sentence: contextSentence,
      video_url: timestampedUrl,
      video_title: videoTitle,
      tone,
      grammar_note: grammarNote,
    };

    try {
      const response = await fetch('http://localhost:8000/api/create_word.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        // Success!
        setShowSuccess(true);
        setTerm('');
        setDefinition('');
        setContextSentence('');
        setGrammarNote('');
        
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        alert(`Error: ${data.message || 'Failed to save word'}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to connect to the backend');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-full bg-surface border-l-2 border-border p-6 overflow-y-auto">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-text-primary" style={{ fontFamily: 'var(--font-serif)' }}>
          Capture Vocabulary
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Term Input */}
          <div className="animate-slide-up">
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Term *
            </label>
            <input
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all text-xl"
              style={{ fontFamily: 'var(--font-serif)' }}
              placeholder="e.g., Serendipity"
              required
            />
          </div>

          {/* Definition */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Definition *
            </label>
            <textarea
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all resize-none"
              rows={3}
              placeholder="Your understanding of the term..."
              required
            />
          </div>

          {/* Context Sentence */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Context Sentence
            </label>
            <textarea
              value={contextSentence}
              onChange={(e) => setContextSentence(e.target.value)}
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all resize-none"
              rows={2}
              placeholder="How was it used in the video?"
            />
          </div>

          {/* Tone Selector */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Tone
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all bg-white"
            >
              <option value="neutral">Neutral</option>
              <option value="approving">Approving</option>
              <option value="disapproving">Disapproving</option>
              <option value="formal">Formal</option>
              <option value="slang">Slang</option>
            </select>
          </div>

          {/* Grammar Note */}
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Grammar Note (Optional)
            </label>
            <input
              type="text"
              value={grammarNote}
              onChange={(e) => setGrammarNote(e.target.value)}
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all"
              placeholder="e.g., noun, adjective"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-accent-blue text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 active:scale-95 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSubmitting ? 'Saving...' : 'Capture Word'}
          </motion.button>
        </form>

        {/* Success Message */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6 p-4 bg-success/10 border-2 border-success rounded-lg text-center"
            >
              <p className="text-success font-semibold text-lg">✓ Word Saved!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
