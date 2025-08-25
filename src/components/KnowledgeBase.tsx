import React from 'react';
import { BookOpen, Clock, ThumbsUp, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const articles = [
  {
    title: 'How to Load Mobile Credits',
    description: 'Step-by-step guide to loading prepaid mobile credits through our platform',
    category: 'E-Loading',
    readTime: '3 min read',
    likes: 142,
    isPopular: true
  },
  {
    title: 'Setting Up Your API Keys',
    description: 'Complete guide for developers to integrate Chrome Technology API',
    category: 'API',
    readTime: '5 min read',
    likes: 89,
    isPopular: true
  },
  {
    title: 'Payment Failed - What to Do',
    description: 'Troubleshooting guide for failed payment transactions',
    category: 'Payments',
    readTime: '2 min read',
    likes: 67,
    isPopular: false
  },
  {
    title: 'Account Security Best Practices',
    description: 'Keep your Chrome Technology account secure with these tips',
    category: 'Account',
    readTime: '4 min read',
    likes: 95,
    isPopular: true
  },
  {
    title: 'Understanding Transaction Fees',
    description: 'Learn about our transparent fee structure and pricing',
    category: 'Billing',
    readTime: '3 min read',
    likes: 73,
    isPopular: false
  },
  {
    title: 'Mobile App Troubleshooting',
    description: 'Common issues and solutions for our mobile application',
    category: 'Technical',
    readTime: '6 min read',
    likes: 124,
    isPopular: true
  }
];

const KnowledgeBase: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Knowledge Base</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive guides and documentation to help you get the most out of Chrome Technology
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
            Popular Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.filter(article => article.isPopular).map((article, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {article.category}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <ThumbsUp className="w-3 h-3 mr-1" />
                      {article.likes}
                    </div>
                  </div>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                    {article.title}
                  </CardTitle>
                  <CardDescription>
                    {article.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      {article.readTime}
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">All Articles</h3>
          <div className="space-y-4">
            {articles.map((article, index) => (
              <Card key={index} className="hover:shadow-md transition-all duration-300 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Badge variant="outline" className="text-xs mr-3">
                          {article.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          {article.readTime}
                        </div>
                      </div>
                      <h4 className="text-lg font-medium text-gray-900 mb-1 hover:text-blue-600 transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-gray-600 text-sm">{article.description}</p>
                    </div>
                    <div className="flex items-center ml-4">
                      <div className="flex items-center text-sm text-gray-500 mr-4">
                        <ThumbsUp className="w-3 h-3 mr-1" />
                        {article.likes}
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeBase;