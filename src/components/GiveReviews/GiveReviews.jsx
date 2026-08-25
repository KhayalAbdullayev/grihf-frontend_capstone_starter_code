import React, { useState } from 'react';
import axios from 'axios';

const GiveReviews = ({ doctorId }) => {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!feedback.trim()) {
      setError('Please provide your feedback');
      return;
    }

    try {
      const reviewData = {
        doctorId,
        rating,
        feedback
      };

      const response = await axios.post('http://localhost:5000/api/reviews', reviewData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authtoken')}`
        }
      });

      if (response.data.success) {
        setSubmitted(true);
        alert('Thank you for your review!');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div className="card">
        <h3>Review Submitted</h3>
        <p style={{ color: '#28a745', marginTop: '10px' }}>
          Thank you for your feedback!
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 style={{ marginBottom: '20px' }}>Write a Review</h3>
      
      {error && (
        <div style={{
          backgroundColor: '#dc3545',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '15px'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(parseInt(e.target.value))}
            disabled={submitted}
          >
            <option value={5}>⭐⭐⭐⭐⭐ - Excellent</option>
            <option value={4}>⭐⭐⭐⭐ - Very Good</option>
            <option value={3}>⭐⭐⭐ - Good</option>
            <option value={2}>⭐⭐ - Fair</option>
            <option value={1}>⭐ - Poor</option>
          </select>
        </div>

        <div className="form-group">
          <label>Your Feedback</label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Share your experience with this doctor..."
            rows={4}
            required
            disabled={submitted}
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={submitted}
        >
          {submitted ? 'Review Submitted' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default GiveReviews;
