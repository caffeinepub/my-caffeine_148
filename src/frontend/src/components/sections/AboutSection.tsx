import { Card, CardContent } from '@/components/ui/card';
import { Target, Heart, Scale } from 'lucide-react';

const highlights = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To ensure the holistic development of every citizen, with special focus on the most vulnerable sections of society.'
  },
  {
    icon: Heart,
    title: 'Our Commitment',
    description: 'Building a compassionate society where dignity, respect, and equal opportunities are guaranteed for all.'
  },
  {
    icon: Scale,
    title: 'Our Approach',
    description: 'Evidence-based policies, transparent governance, and inclusive decision-making that prioritizes the last person first.'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            About Us
          </h2>
          <p className="text-lg text-muted-foreground">
            भारत पुनर्विकास पार्टी (Bharat Punarvikas Party) is a political movement dedicated to the comprehensive reconstruction and development of India. We believe that true progress is measured not by the advancement of the privileged few, but by the upliftment of the last person in society.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto mt-12 prose prose-lg dark:prose-invert">
          <p className="text-muted-foreground">
            Founded on the principles of social justice and inclusive development, our party stands for a India where security is guaranteed, dignity is respected, equality is practiced, and rights are protected. We envision a nation where economic growth translates into improved quality of life for all citizens, where education and healthcare are accessible to everyone, and where governance is transparent and accountable.
          </p>
        </div>
      </div>
    </section>
  );
}

