import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  Palette,
  Code2,
  Headphones,
  Lock,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Real-Time Processing',
      description:
        'Process payments and account data instantly with sub-100ms API response times across all banking operations.',
      badge: 'Performance',
    },
    {
      icon: Shield,
      title: 'PCI DSS Compliant',
      description:
        'Level 1 PCI DSS certification with SOC 2 Type II compliance and multi-layer fraud protection.',
      badge: 'Compliance',
    },
    {
      icon: Smartphone,
      title: 'Mobile Banking APIs',
      description:
        'Native mobile SDKs for iOS and Android with biometric authentication and offline capabilities.',
      badge: 'Mobile',
    },
    {
      icon: Globe,
      title: 'Multi-Currency Support',
      description:
        'Process transactions in 150+ currencies with real-time exchange rates and regulatory compliance.',
      badge: 'Global',
    },
    {
      icon: BarChart3,
      title: 'Transaction Analytics',
      description:
        'Advanced fraud detection, spending insights, and regulatory reporting with machine learning.',
      badge: 'Intelligence',
    },
    {
      icon: Palette,
      title: 'White-Label Solution',
      description:
        'Fully customizable banking interface with your branding, colors, and user experience.',
      badge: 'Branding',
    },
    {
      icon: Code2,
      title: 'RESTful Banking APIs',
      description:
        'Comprehensive API suite for accounts, payments, cards, and lending with OpenAPI documentation.',
      badge: 'Integration',
    },
    {
      icon: Headphones,
      title: 'Banking Support Team',
      description:
        'Dedicated fintech specialists available 24/7 with average 2-minute response time.',
      badge: 'Support',
    },
    {
      icon: Lock,
      title: 'Data Sovereignty',
      description:
        'Your customer data remains in your region with zero-knowledge encryption and GDPR compliance.',
      badge: 'Privacy',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Banking Infrastructure
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Enterprise Banking APIs
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Built for Scale
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Power your fintech with OpenFlow's comprehensive banking infrastructure. From account
            management to payment processing, we handle the complexity.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Ready to transform your financial services?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Open Account
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Investment Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
