import React from 'react';
import { CheckCircle, AlertCircle, XCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const services = [
  {
    name: 'E-Loading API',
    status: 'operational',
    uptime: '99.9%',
    lastChecked: '2 minutes ago'
  },
  {
    name: 'Payment Gateway',
    status: 'operational',
    uptime: '99.8%',
    lastChecked: '1 minute ago'
  },
  {
    name: 'Mobile App',
    status: 'degraded',
    uptime: '98.5%',
    lastChecked: '3 minutes ago'
  },
  {
    name: 'Web Dashboard',
    status: 'operational',
    uptime: '99.9%',
    lastChecked: '1 minute ago'
  },
  {
    name: 'SMS Notifications',
    status: 'maintenance',
    uptime: '95.2%',
    lastChecked: '5 minutes ago'
  },
  {
    name: 'Customer Database',
    status: 'operational',
    uptime: '99.9%',
    lastChecked: '2 minutes ago'
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'operational':
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'degraded':
      return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    case 'outage':
      return <XCircle className="w-5 h-5 text-red-500" />;
    case 'maintenance':
      return <Clock className="w-5 h-5 text-blue-500" />;
    default:
      return <AlertCircle className="w-5 h-5 text-gray-500" />;
  }
};

const getStatusBadge = (status: string) => {
  const variants = {
    operational: 'bg-green-100 text-green-800',
    degraded: 'bg-yellow-100 text-yellow-800',
    outage: 'bg-red-100 text-red-800',
    maintenance: 'bg-blue-100 text-blue-800'
  };
  
  const labels = {
    operational: 'Operational',
    degraded: 'Degraded Performance',
    outage: 'Major Outage',
    maintenance: 'Scheduled Maintenance'
  };

  return (
    <Badge className={variants[status as keyof typeof variants]}>
      {labels[status as keyof typeof labels]}
    </Badge>
  );
};

const SystemStatus: React.FC = () => {
  const overallStatus = services.every(s => s.status === 'operational') ? 'operational' : 'issues';

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">System Status</h2>
          <p className="text-lg text-gray-600 mb-6">
            Real-time status of Chrome Technology services and infrastructure
          </p>
          
          <div className="flex items-center justify-center space-x-3">
            {getStatusIcon(overallStatus === 'operational' ? 'operational' : 'degraded')}
            <span className="text-xl font-semibold text-gray-900">
              {overallStatus === 'operational' ? 'All Systems Operational' : 'Some Systems Experiencing Issues'}
            </span>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Service Status Overview</CardTitle>
            <CardDescription>
              Current status of all Chrome Technology services and components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    {getStatusIcon(service.status)}
                    <div>
                      <h4 className="font-medium text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-500">Last checked: {service.lastChecked}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{service.uptime}</p>
                      <p className="text-xs text-gray-500">30-day uptime</p>
                    </div>
                    {getStatusBadge(service.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Response Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">142ms</div>
              <p className="text-sm text-gray-600">Average API response time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Uptime</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">99.8%</div>
              <p className="text-sm text-gray-600">30-day average uptime</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
              <p className="text-sm text-gray-600">Resolved this month</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Subscribe to status updates to get notified of any service disruptions
          </p>
          <div className="flex justify-center space-x-4">
            <Badge variant="outline" className="px-4 py-2">
              Last updated: Just now
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Next check: In 30 seconds
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemStatus;