import React from 'react';
import { Search, BookOpen, MessageSquare, FileText, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'faq' | 'guide';
  category: string;
  relevance: number;
  url: string;
}

const mockResults: SearchResult[] = [
  {
    id: '1',
    title: 'How to Load Mobile Credits',
    description: 'Complete step-by-step guide for loading prepaid mobile credits through Chrome Technology platform',
    type: 'guide',
    category: 'E-Loading',
    relevance: 95,
    url: '/guide/mobile-credits'
  },
  {
    id: '2',
    title: 'Payment Failed - What to Do',
    description: 'Troubleshooting steps when your payment transaction fails or gets declined',
    type: 'article',
    category: 'Payments',
    relevance: 88,
    url: '/article/payment-failed'
  },
  {
    id: '3',
    title: 'What mobile networks do you support?',
    description: 'We support all major Philippine networks including Globe, Smart, TNT, Sun Cellular, and TM',
    type: 'faq',
    category: 'E-Loading',
    relevance: 82,
    url: '/faq/supported-networks'
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'article':
      return <FileText className="w-4 h-4" />;
    case 'faq':
      return <MessageSquare className="w-4 h-4" />;
    case 'guide':
      return <BookOpen className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'article':
      return 'bg-blue-100 text-blue-800';
    case 'faq':
      return 'bg-green-100 text-green-800';
    case 'guide':
      return 'bg-purple-100 text-purple-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

interface SearchResultsProps {
  query: string;
  results?: SearchResult[];
}

const SearchResults: React.FC<SearchResultsProps> = ({ query, results = mockResults }) => {
  const filteredResults = results.filter(result => 
    result.title.toLowerCase().includes(query.toLowerCase()) ||
    result.description.toLowerCase().includes(query.toLowerCase()) ||
    result.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Search className="w-5 h-5 mr-2 text-gray-500" />
          <h1 className="text-2xl font-bold text-gray-900">
            Search Results for "{query}"
          </h1>
        </div>
        <p className="text-gray-600">
          Found {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''}
        </p>
      </div>

      {filteredResults.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or browse our categories below.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Browse Categories
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredResults
            .sort((a, b) => b.relevance - a.relevance)
            .map((result) => (
              <Card key={result.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge className={getTypeColor(result.type)}>
                        <div className="flex items-center space-x-1">
                          {getTypeIcon(result.type)}
                          <span className="capitalize">{result.type}</span>
                        </div>
                      </Badge>
                      <Badge variant="outline">{result.category}</Badge>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">{result.relevance}% match</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                  <CardTitle className="text-lg hover:text-blue-600 transition-colors">
                    {result.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {result.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Still can't find what you're looking for?</h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline">
            Contact Support
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Browse All Articles
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;