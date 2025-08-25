import React from 'react';
import { 
  CreditCard, 
  Smartphone, 
  DollarSign, 
  Code, 
  AlertTriangle, 
  Activity,
  User,
  Wifi
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const categories = [
  {
    title: 'Account Issues',
    description: 'Login problems, password reset, profile updates',
    icon: User,
    count: '24 articles',
    color: 'bg-blue-50 text-blue-600',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ac650588655769ac8289fb_1756130907018_ed136605.webp'
  },
  {
    title: 'E-Loading Services',
    description: 'Mobile load, prepaid cards, transaction issues',
    icon: Smartphone,
    count: '31 articles',
    color: 'bg-green-50 text-green-600',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ac650588655769ac8289fb_1756130908894_fd41a998.webp'
  },
  {
    title: 'Payment Problems',
    description: 'Failed transactions, refunds, billing issues',
    icon: CreditCard,
    count: '18 articles',
    color: 'bg-purple-50 text-purple-600',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ac650588655769ac8289fb_1756130910762_a0ccd9ef.webp'
  },
  {
    title: 'API Integration',
    description: 'Developer docs, API keys, webhooks',
    icon: Code,
    count: '15 articles',
    color: 'bg-orange-50 text-orange-600',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ac650588655769ac8289fb_1756130912650_2a121007.webp'
  },
  {
    title: 'Bug Reports',
    description: 'Report issues, known bugs, troubleshooting',
    icon: AlertTriangle,
    count: '12 articles',
    color: 'bg-red-50 text-red-600',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ac650588655769ac8289fb_1756130914651_c55e822b.webp'
  },
  {
    title: 'System Status',
    description: 'Service outages, maintenance, updates',
    icon: Activity,
    count: '8 articles',
    color: 'bg-indigo-50 text-indigo-600',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ac650588655769ac8289fb_1756130916541_23860009.webp'
  }
];

const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers quickly by exploring our most popular support categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 hover:border-blue-200"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-3 rounded-lg ${category.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <img 
                      src={category.image} 
                      alt={category.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                    {category.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-600">{category.count}</span>
                    <span className="text-sm text-gray-500 group-hover:text-blue-600 transition-colors">
                      View articles →
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;