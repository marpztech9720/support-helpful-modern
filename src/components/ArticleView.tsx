import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ThumbsUp, 
  ThumbsDown, 
  Share2, 
  Bookmark, 
  Clock, 
  User,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const ArticleView: React.FC = () => {
  const [isHelpful, setIsHelpful] = useState<boolean | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const article = {
    title: 'How to Load Mobile Credits',
    category: 'E-Loading',
    author: 'Chrome Tech Support',
    publishDate: 'December 15, 2024',
    readTime: '3 min read',
    lastUpdated: 'December 20, 2024',
    content: `
      Loading mobile credits through Chrome Technology is simple and secure. Follow these steps to complete your transaction successfully.

      ## Prerequisites
      Before you begin, make sure you have:
      - An active Chrome Technology account
      - Sufficient balance in your wallet
      - The correct mobile number to load

      ## Step-by-Step Instructions

      ### 1. Access the E-Loading Service
      - Log into your Chrome Technology dashboard
      - Navigate to the "E-Loading" section
      - Select "Mobile Load" from the options

      ### 2. Enter Transaction Details
      - Input the mobile number you want to load
      - Select the network provider (Globe, Smart, TNT, etc.)
      - Choose the load amount from available denominations

      ### 3. Review and Confirm
      - Double-check the mobile number and amount
      - Review the transaction fee
      - Click "Proceed" to continue

      ### 4. Complete Payment
      - Your wallet balance will be debited automatically
      - You'll receive a confirmation message
      - The recipient will get an SMS notification

      ## Important Notes
      - Transactions are processed instantly during business hours
      - Keep your transaction reference number for support inquiries
      - Contact support if the load doesn't reflect within 5 minutes

      ## Troubleshooting
      If you encounter issues:
      1. Verify the mobile number is correct
      2. Ensure sufficient wallet balance
      3. Check if the network is currently supported
      4. Contact our 24/7 support team for assistance
    `,
    helpful: 142,
    notHelpful: 8,
    views: 2847
  };

  const handleFeedback = (helpful: boolean) => {
    setIsHelpful(helpful);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Knowledge Base
        </Button>
        
        <div className="flex items-center space-x-2 mb-4">
          <Badge variant="secondary">{article.category}</Badge>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-500">{article.readTime}</span>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-500">{article.views} views</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              {article.author}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              Published {article.publishDate}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => setIsBookmarked(!isBookmarked)}>
              <Bookmark className={`w-4 h-4 mr-1 ${isBookmarked ? 'fill-current' : ''}`} />
              {isBookmarked ? 'Saved' : 'Save'}
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </Button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-blue-800 font-medium">Last updated: {article.lastUpdated}</span>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="prose prose-lg max-w-none">
            {article.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              } else if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              } else if (paragraph.trim() === '') {
                return <br key={index} />;
              } else {
                return (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              }
            })}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8">
        <Separator className="mb-6" />
        
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Was this article helpful?</h3>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Button
              variant={isHelpful === true ? "default" : "outline"}
              onClick={() => handleFeedback(true)}
              className={isHelpful === true ? "bg-green-600 hover:bg-green-700" : ""}
            >
              <ThumbsUp className="w-4 h-4 mr-2" />
              Yes ({article.helpful})
            </Button>
            <Button
              variant={isHelpful === false ? "default" : "outline"}
              onClick={() => handleFeedback(false)}
              className={isHelpful === false ? "bg-red-600 hover:bg-red-700" : ""}
            >
              <ThumbsDown className="w-4 h-4 mr-2" />
              No ({article.notHelpful})
            </Button>
          </div>
          
          {isHelpful !== null && (
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-600 mb-4">
                {isHelpful 
                  ? "Great! We're glad this article was helpful." 
                  : "We're sorry this wasn't helpful. Please let us know how we can improve."
                }
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Contact Support
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleView;