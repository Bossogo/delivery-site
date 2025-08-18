'use client'
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const faqs = [
    {
      question: "How do I pay for the Basic or Premium plan?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tristique viverra aliquet lectus morbi suspendisse pellentesque facilisis et. Duis volutpat at iaculis vitae at ut ultrices."
    },
    {
      question: "How can I cancel my Premium or Pro Plan?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tristique viverra aliquet lectus morbi suspendisse pellentesque facilisis et. Duis volutpat at iaculis vitae at ut ultrices."
    },
    {
      question: "How do I pay for the Basic or Premium plan?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tristique viverra aliquet lectus morbi suspendisse pellentesque facilisis et. Duis volutpat at iaculis vitae at ut ultrices."
    },
    {
      question: "How do I pay for the Basic or Premium plan?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tristique viverra aliquet lectus morbi suspendisse pellentesque facilisis et. Duis volutpat at iaculis vitae at ut ultrices."
    },
    {
      question: "How do I pay for the Basic or Premium plan?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tristique viverra aliquet lectus morbi suspendisse pellentesque facilisis et. Duis volutpat at iaculis vitae at ut ultrices."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 px-4 bg-gray-50" id='faq'>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Question
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Question Header */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors duration-200"
              >
                <span className={`font-medium text-lg ${
                  openIndex === index ? 'text-orange-500' : 'text-gray-700'
                } transition-colors duration-200`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 ml-4 transition-colors duration-200 ${
                  openIndex === index ? 'text-orange-500' : 'text-gray-400'
                }`}>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </div>
              </button>

              {/* Answer Content */}
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-5 pt-0">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="text-center mt-16">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Still have a questions ?
          </h3>
          <p className="text-gray-600 mb-2">
            If you cannot find answer to your question in our FAQ, you can always
          </p>
          <p className="text-gray-600">
            <button className="text-orange-500 font-medium hover:text-orange-600 transition-colors duration-200">
              contact us
            </button>
            . We will answer to you shortly!
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;