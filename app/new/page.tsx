'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, MapPin, Image as ImageIcon, Loader2, Plus, X, FileText, CheckCircle } from 'lucide-react';

export default function NewPost() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    country: '',
    visitedDate: '',
    content: '',
    images: [] as string[],
  });
  const [preview, setPreview] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const post = await response.json();
        router.push(`/post/${post.id}`);
      } else {
        alert('Failed to create post. Please try again.');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value.trim();
    if (url) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, url],
      }));
      e.target.value = '';
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <section className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-extrabold gradient-text mb-6 leading-tight">
            Share Your Journey
          </h1>
          <p className="text-2xl text-gray-600 dark:text-gray-300 font-light">
            Tell the world about your incredible adventure.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-950 rounded-3xl shadow-xl overflow-hidden gradient-border">
            <div className="p-8 sm:p-12 space-y-12">
              {/* Trip Title */}
              <div className="space-y-3">
                <label htmlFor="title" className="block text-lg font-semibold text-gray-900 dark:text-white">
                  Trip Title
                </label>
                <input
                  type="text"
                  id="title"
                  required
                  className="w-full px-6 py-5 text-xl border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-900"
                  placeholder="My Amazing Adventure to..."
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              {/* Country and Date */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label htmlFor="country" className="flex items-center text-lg font-semibold text-gray-900 dark:text-white">
                    <MapPin className="w-5 h-5 mr-2 text-gray-600" />
                    Country
                  </label>
                  <input
                    type="text"
                    id="country"
                    required
                    className="w-full px-6 py-5 text-xl border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-900"
                    placeholder="France, Japan, Iceland..."
                    value={formData.country}
                    onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="visitedDate" className="flex items-center text-lg font-semibold text-gray-900 dark:text-white">
                    <Calendar className="w-5 h-5 mr-2 text-gray-600" />
                    Visit Date
                  </label>
                  <input
                    type="date"
                    id="visitedDate"
                    required
                    className="w-full px-6 py-5 text-xl border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-900"
                    value={formData.visitedDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, visitedDate: e.target.value }))}
                  />
                </div>
              </div>

              {/* Story Content */}
              <div className="space-y-3">
                <label htmlFor="content" className="flex items-center text-lg font-semibold text-gray-900 dark:text-white">
                  <FileText className="w-5 h-5 mr-2 text-gray-600" />
                  Your Story
                </label>
                <textarea
                  id="content"
                  required
                  rows={12}
                  className="w-full px-6 py-5 text-lg border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-900 leading-relaxed"
                  placeholder="Share the details of your adventure... What made this trip special? What did you discover? Who did you meet?"
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                />
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Tip: Use Markdown for rich formatting (**bold**, *italic*, # headings)
                </p>
                {preview && (
                  <div className="prose mt-4">
                    <div className="text-sm text-gray-500 mb-2">Live preview</div>
                    {/* simple client-side markdown render to mirror detail view */}
                    <div className="whitespace-pre-wrap">{formData.content}</div>
                  </div>
                )}
              </div>

              {/* Images */}
              <div className="space-y-6">
                <label className="flex items-center text-lg font-semibold text-gray-900 dark:text-white">
                  <ImageIcon className="w-5 h-5 mr-2 text-gray-600" />
                  Photo Gallery
                </label>
                
                <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6">
                  <div className="flex gap-3">
                    <input
                      type="url"
                      id="imageUrl"
                      className="flex-1 px-6 py-4 text-lg border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-white dark:bg-gray-950 dark:text-white"
                      placeholder="Paste image URL here..."
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleImageAdd(e as any);
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        const input = document.getElementById('imageUrl') as HTMLInputElement;
                        if (input.value) {
                          handleImageAdd({ target: input } as any);
                        }
                      }}
                      className="px-6 py-4 rounded-xl transition-all font-medium flex items-center gap-2 text-white bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] hover:opacity-95"
                    >
                      <Plus className="w-5 h-5" />
                      Add
                    </button>
                  </div>
                </div>
                
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {formData.images.map((url, index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
                          <img
                            src={url}
                            alt={`Photo ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Form Actions */}
            <div className="bg-gray-50 dark:bg-gray-900 px-8 sm:px-12 py-8 flex flex-col sm:flex-row gap-4 justify-end">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-8 py-4 text-gray-900 dark:text-white bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all font-medium text-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setPreview((v) => !v)}
                className="px-8 py-4 text-gray-900 dark:text-white bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all font-medium text-lg"
              >
                {preview ? 'Hide Preview' : 'Preview'}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 text-white rounded-xl transition-all font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 min-w-[160px] bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] hover:opacity-95"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Publish Story
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}