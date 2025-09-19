import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Edit } from 'lucide-react';
import Button from '../../components/UI/Button';
import { Question } from '../../types';

const AddQuestion: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    question: '',
    options: {
      A: '',
      B: '',
      C: '',
      D: ''
    },
    correctOption: 'A' as 'A' | 'B' | 'C' | 'D',
    explanations: '',
    status: 'draft' as Question['status']
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subjects = ['Mathematics', 'Science', 'History', 'English', 'Physics', 'Chemistry', 'Biology'];
  const difficulties = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.question.trim()) newErrors.question = 'Question is required';
    if (!formData.options.A.trim()) newErrors.optionA = 'Option A is required';
    if (!formData.options.B.trim()) newErrors.optionB = 'Option B is required';
    if (!formData.options.C.trim()) newErrors.optionC = 'Option C is required';
    if (!formData.options.D.trim()) newErrors.optionD = 'Option D is required';
    if (!formData.explanations.trim()) newErrors.explanations = 'Explanation is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent, action: 'save' | 'saveAndContinue' | 'saveAndAdd') => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newQuestion: Question = {
        id: `Q${Date.now().toString().slice(-3)}`,
        ...formData,
        date: new Date(),
        number: '',
        createdBy: '',
        questionDate: null,
        reviewer: ''
      };

      console.log('New question created:', newQuestion);

      if (action === 'save') {
        navigate('/dashboard/questions');
      } else if (action === 'saveAndAdd') {
        // Reset form for "Save & Add Another"
        setFormData({
          subject: '',
          difficulty: 'medium',
          question: '',
          options: { A: '', B: '', C: '', D: '' },
          correctOption: 'A',
          explanations: '',
          status: 'draft'
        });
      }
      // For "saveAndContinue", stay on same page with same data
    } catch (error) {
      console.error('Error creating question:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    if (field.startsWith('option')) {
      const optionKey = field.replace('option', '') as keyof typeof formData.options;
      setFormData(prev => ({
        ...prev,
        options: { ...prev.options, [optionKey]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      draft: 'bg-gray-100 text-gray-800',
      submitted: 'bg-blue-100 text-blue-800',
      review: 'bg-orange-100 text-orange-800',
      approved: 'bg-purple-100 text-purple-800',
      live: 'bg-green-100 text-green-800'
    };
    return colors[status as keyof typeof colors] || colors.draft;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/dashboard/questions')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Question</h1>
          <p className="mt-1 text-sm text-gray-600">
            Create a new question for the question bank
          </p>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg border border-gray-200">
        <form className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject *
              </label>
              <select
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${
                  errors.subject
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                }`}
              >
                <option value="">Select a subject</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => handleInputChange('difficulty', e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:border-blue-500 focus:ring-blue-500"
              >
                {difficulties.map((diff) => (
                  <option key={diff.value} value={diff.value}>
                    {diff.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question *
              </label>
              <textarea
                value={formData.question}
                onChange={(e) => handleInputChange('question', e.target.value)}
                rows={3}
                className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${
                  errors.question
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                }`}
                placeholder="Enter the question..."
              />
              {errors.question && (
                <p className="mt-1 text-sm text-red-600">{errors.question}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Answer Options *
              </label>
              <div className="space-y-4">
                {(['A', 'B', 'C', 'D'] as const).map((option) => (
                  <div key={option} className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="correctOption"
                        value={option}
                        checked={formData.correctOption === option}
                        onChange={(e) => handleInputChange('correctOption', e.target.value)}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <label className="ml-2 text-sm font-medium text-gray-700">
                        {option}
                      </label>
                    </div>
                    <input
                      type="text"
                      value={formData.options[option]}
                      onChange={(e) => handleInputChange(`option${option}`, e.target.value)}
                      className={`flex-1 px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${
                        errors[`option${option}`]
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                          : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                      }`}
                      placeholder={`Enter option ${option}...`}
                    />
                  </div>
                ))}
                <p className="text-xs text-gray-500">Select the correct answer by clicking the radio button</p>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Explanation *
              </label>
              <textarea
                value={formData.explanations}
                onChange={(e) => handleInputChange('explanations', e.target.value)}
                rows={3}
                className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${
                  errors.explanations
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                }`}
                placeholder="Explain why this is the correct answer..."
              />
              {errors.explanations && (
                <p className="mt-1 text-sm text-red-600">{errors.explanations}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="draft">Draft</option>
                <option value="submitted">Submitted</option>
                <option value="review">Review</option>
                <option value="approved">Approved</option>
                <option value="live">Live</option>
              </select>
              <div className="mt-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(formData.status)}`}>
                  {formData.status}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/dashboard/questions')}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={(e) => handleSubmit(e, 'saveAndContinue')}
              isLoading={isLoading}
            >
              <Edit className="w-4 h-4 mr-2" />
              Save & Continue Editing
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={(e) => handleSubmit(e, 'saveAndAdd')}
              isLoading={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              Save & Add Another
            </Button>
            <Button
              type="button"
              onClick={(e) => handleSubmit(e, 'save')}
              isLoading={isLoading}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Question
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddQuestion;