import React, { useState } from 'react';
import { Star, ShieldCheck, MapPin, ThumbsUp, PlusCircle, X } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
  onAddReview: (review: { author: string; city: string; rating: number; comment: string }) => Promise<boolean>;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, onAddReview }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !newAuthor) return;

    setIsSubmitting(true);
    const success = await onAddReview({
      author: newAuthor,
      city: newCity || 'Pakistan',
      rating: newRating,
      comment: newComment
    });

    setIsSubmitting(false);
    if (success) {
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowAddModal(false);
        setNewAuthor('');
        setNewCity('');
        setNewComment('');
      }, 1500);
    }
  };

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-[#080B08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Verified Buyer Experience</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-[#D4A72C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4A72C]" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#F1D477]">4.9 out of 5.0 Rating</span>
              <span className="text-xs text-[#B9B5A8]">({reviews.length} Verified Reviews)</span>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="btn-zarvique-outline px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4 text-[#D4A72C]" />
            <span>WRITE A REVIEW</span>
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#151A12] border border-[#D4A72C]/20 p-6 rounded-2xl flex flex-col justify-between hover:border-[#D4A72C]/50 transition-all shadow-lg"
            >
              <div>
                {/* Stars Row & Date */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-[#D4A72C]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4A72C]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#B9B5A8]">{rev.date}</span>
                </div>

                {/* Review Comment Text */}
                <p className="text-sm text-[#B9B5A8] leading-relaxed mb-4 italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Review Author & Verification Badge */}
              <div className="pt-3 border-t border-[#080B08] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#F1D477]">{rev.author}</h4>
                  <div className="flex items-center gap-1 text-[11px] text-[#B9B5A8] mt-0.5">
                    <MapPin className="w-3 h-3 text-[#D4A72C]" />
                    <span>{rev.city}, Pakistan</span>
                  </div>
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#25D366] bg-[#25D366]/10 px-2 py-1 rounded-md border border-[#25D366]/20">
                    <ShieldCheck className="w-3 h-3" /> Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add Review Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B08]/85 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[#151A12] border border-[#D4A72C] rounded-2xl max-w-md w-full p-6 relative shadow-2xl space-y-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 text-[#B9B5A8] hover:text-[#F5F1E6] p-1 text-lg font-bold"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-serif font-bold text-[#F1D477]">
                Share Your ZARVIQUE Experience
              </h3>

              {submitSuccess ? (
                <div className="bg-[#536B32]/30 border border-[#25D366] text-[#25D366] p-4 rounded-xl text-center text-sm font-bold">
                  ✓ Review submitted successfully! Thank you.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 text-left">
                  <div>
                    <label className="text-xs font-bold text-[#F1D477] block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g. Saima Khan"
                      className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-lg px-3 py-2 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#F1D477] block mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      placeholder="e.g. Lahore / Khushab"
                      className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-lg px-3 py-2 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#F1D477] block mb-1">Rating</label>
                    <div className="flex gap-2 text-[#D4A72C]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1"
                        >
                          <Star className={`w-6 h-6 ${star <= newRating ? 'fill-[#D4A72C]' : 'text-[#B9B5A8]'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#F1D477] block mb-1">Your Review *</label>
                    <textarea
                      required
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Tell us how ZARVIQUE Hair Growth Oil worked for your scalp..."
                      className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-lg px-3 py-2 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-zarvique-gold py-3 text-xs font-bold uppercase tracking-wider mt-2"
                  >
                    {isSubmitting ? 'Submitting...' : 'SUBMIT REVIEW'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
