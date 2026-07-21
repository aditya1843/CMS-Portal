import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle, PhoneCall, Info } from 'lucide-react';

const faqData = [
  { category: 'General', question: 'How do I log in to the CMS Portal?', answer: 'Use your Student ID or Employee ID and the password provided by the college to log in to the portal.' },
  { category: 'General', question: 'What should I do if I forget my password?', answer: 'If you forget your password, please visit the CMS Manager or the college administration office. They will verify your identity and reset your password for you.' },
  { category: 'Student', question: 'How can I check my attendance?', answer: 'You can view your attendance records by navigating to the Attendance section on your dashboard.' },
  { category: 'Exams', question: 'Where can I view my exam schedule?', answer: 'Your exam schedule is available in the Exams section of the portal.' },
  { category: 'Student', question: 'How can I view my class timetable?', answer: 'Go to the Timetable section to view your daily and weekly class schedule.' },
  { category: 'Exams', question: 'How can I check my exam results?', answer: 'Once results are published by the examination department, you can view them in the Results/Exams section.' },
  { category: 'Fees', question: 'How can I check my fee payment status?', answer: 'You can view your paid fees, pending dues, and payment history in the Fees section.' },
  { category: 'Notifications', question: 'Where can I find college announcements and notices?', answer: 'All official announcements, circulars, and notices are available in the Notifications section.' },
  { category: 'Student', question: 'Can I send messages to faculty members?', answer: 'Yes. You can use the Messaging section to communicate with faculty members or receive official messages from the college.' },
  { category: 'Profile', question: 'How do I update my profile information?', answer: 'Open the Profile section and update the editable information. Some details may require approval from the college administration.' },
  { category: 'General', question: 'How can I download my timetable or other documents?', answer: 'If downloads are enabled, you can download your timetable and other available documents from their respective sections.' },
  { category: 'Attendance', question: 'What should I do if my attendance or marks are incorrect?', answer: 'Report the issue to your class coordinator, faculty member, or the CMS Manager so that the records can be verified and updated if necessary.' },
  { category: 'Technical', question: 'The portal is not loading or is showing an error. What should I do?', answer: 'Check your internet connection and refresh the page. If the problem continues, contact the CMS Manager or the college IT support team.' },
  { category: 'General', question: 'Who can access the CMS Portal?', answer: 'Only authorized students, faculty members, and administrators with valid login credentials can access the CMS Portal.' },
  { category: 'Technical', question: 'Who should I contact for technical support related to the CMS Portal?', answer: 'For any technical issues, account-related problems, or login assistance, please contact the CMS Manager or the College IT Support Team.' }
];

const categories = ['All', 'General', 'Student', 'Attendance', 'Exams', 'Fees', 'Notifications', 'Profile', 'Technical'];

const FAQAccordion = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`border rounded-xl transition-all duration-300 overflow-hidden bg-white hover:shadow-md ${isOpen ? 'border-blue-300 shadow-sm' : 'border-gray-200'}`}>
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none transition-colors hover:bg-gray-50"
      >
        <span className="font-medium text-gray-900">{question}</span>
        <ChevronDown 
          className={`text-gray-500 transition-transform duration-300 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} 
          size={20} 
        />
      </button>
      <div 
        className={`transition-all duration-300 ease-in-out px-5 overflow-hidden text-gray-600 ${isOpen ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="pt-2 border-t border-gray-100">
          {answer}
        </div>
      </div>
    </div>
  );
};

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAccordionClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in pb-12">
      {/* Header Section */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          <HelpCircle size={32} className="text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions (FAQs)</h2>
        </div>
        <p className="text-gray-600 text-lg">
          Find answers to common questions about the College CMS Portal.
        </p>
      </div>

      {/* Information Banner */}
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg shadow-sm mb-8 flex items-start gap-3">
        <Info className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
        <p className="text-blue-800 font-medium text-sm sm:text-base text-left">
          Need immediate assistance? Please contact the CMS Manager or the College Administration Office.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-10 space-y-6">
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-gray-400" size={20} />
          </div>
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setOpenIndex(null); // Reset open accordion on search
            }}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm text-gray-800 placeholder-gray-400 bg-white"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenIndex(null); // Reset open accordion on filter change
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordions */}
      <div className="space-y-4 min-h-[400px]">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => (
            <FAQAccordion
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => handleAccordionClick(index)}
            />
          ))
        ) : (
          <div className="text-center py-16 px-4 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
            <Search className="text-gray-300 mx-auto mb-3" size={40} />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No results found</h3>
            <p className="text-gray-500">We couldn't find any FAQs matching your search.</p>
          </div>
        )}
      </div>

      {/* Bottom Contact Section */}
      <div className="mt-16 bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Still Need Help?</h3>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          If your question is not listed above, please contact the CMS Manager or the College Administration Office for support regarding login issues, academic records, attendance, examinations, fee payments, or technical problems.
        </p>
        <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-md shadow-blue-600/20">
          <PhoneCall size={18} />
          Contact Support
        </button>
      </div>
    </div>
  );
}
