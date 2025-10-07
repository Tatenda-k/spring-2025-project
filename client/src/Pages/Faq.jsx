import React from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
const faqs = [
  {
    question: 'Can I cancel an event?',
    answer: 'Yes you can.'
  },
  {
    question: 'Will I be refunded for a cancelled event?',
    answer: 'Yes, we will send you refunds for cancelled events.'
  },
  {
    question: 'Are tickets refundable?',
    answer: 'No, tickets once bought are not refunded.'
  },
  {
    question: 'Can I change the details of an event?',
    answer: 'No, please make sure all details are correct, as you will have to cancel the event.'
  }
];

export default function FAQPage() {
  return (
    <div>
        <div className="min-h-[90vh] bg-gray-900 text-white">
        <Header />
        <main className="pt-20 px-auto mx-12">
        <h1 className="text-3xl font-extrabold text-white mb-6">Frequently Asked Questions</h1>
        <div className="space-y-4 text-white">
          {faqs.map((item, idx) => (
            <div key={idx} className="bg-gray-800 shadow-sm rounded-lg p-6">
              <h2 className="text-xl font-semibold ">{item.question}</h2>
              <p className="mt-2">{item.answer}</p>
            </div>
          ))}
        </div>
      </main>
     
    </div>
     <Footer />
    </div>
  );
}
