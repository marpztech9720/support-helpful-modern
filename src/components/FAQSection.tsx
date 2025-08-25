import React, { useState } from 'react';
import { ChevronDown, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqData = [
  {
    category: 'Account',
    question: 'How do I reset my password?',
    answer: 'You can reset your password by clicking the "Forgot Password" link on the login page. Enter your email address and we\'ll send you a reset link within minutes.'
  },
  {
    category: 'E-Loading',
    question: 'What mobile networks do you support?',
    answer: 'We support all major Philippine networks including Globe, Smart, TNT, Sun Cellular, and TM. Our platform covers prepaid and postpaid services.'
  },
  {
    category: 'Payments',
    question: 'Why was my payment declined?',
    answer: 'Payment declines can happen due to insufficient funds, expired cards, or bank security measures. Please check your payment details and try again, or contact your bank.'
  },
  {
    category: 'API',
    question: 'How do I get API access?',
    answer: 'API access is available for verified business accounts. Contact our sales team to discuss your integration needs and get your API credentials.'
  },
  {
    category: 'Technical',
    question: 'Is the platform available 24/7?',
    answer: 'Yes, our e-loading platform operates 24/7. However, scheduled maintenance windows are announced in advance on our status page.'
  },
  {
    category: 'Billing',
    question: 'How are transaction fees calculated?',
    answer: 'Transaction fees vary by service type and volume. Standard e-loading has a 2% fee, while bulk transactions have discounted rates. Check your dashboard for detailed pricing.'
  },
  {
    category: 'Account',
    question: 'Can I have multiple accounts?',
    answer: 'Each person or business can have one primary account. For multiple business units, contact support to discuss sub-account options.'
  },
  {
    category: 'E-Loading',
    question: 'What\'s the minimum and maximum load amount?',
    answer: 'Minimum load is ₱10, maximum is ₱1,000 per transaction. Daily limits depend on your account verification level.'
  }
];

const categories = ['All', 'Account', 'E-Loading', 'Payments', 'API', 'Technical', 'Billing'];

const FAQSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFAQs = selectedCategory === 'All' 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">
            Quick answers to common questions about Chrome Technology services
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Filter className="w-4 h-4 mr-2 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter by category:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-gray-200 rounded-lg px-6 py-2"
            >
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center justify-between w-full text-left">
                  <div className="flex items-center">
                    <Badge variant="secondary" className="mr-3 text-xs">
                      {faq.category}
                    </Badge>
                    <span className="font-medium text-gray-900">{faq.question}</span>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-2">
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No FAQs found for the selected category.</p>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Can't find what you're looking for?</p>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Contact Support Team
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;