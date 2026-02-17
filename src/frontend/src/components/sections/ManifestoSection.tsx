import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

const manifestoPoints = [
  {
    title: 'Universal Healthcare',
    description: 'Establish a comprehensive public healthcare system ensuring free quality medical care for all citizens, with special focus on rural and underserved areas.'
  },
  {
    title: 'Education for All',
    description: 'Guarantee free, quality education from primary to higher education, with scholarships and support systems for economically disadvantaged students.'
  },
  {
    title: 'Employment & Livelihood',
    description: 'Create sustainable employment opportunities through skill development, entrepreneurship support, and fair labor practices ensuring living wages.'
  },
  {
    title: 'Social Security',
    description: 'Implement robust social security programs including pension schemes, unemployment benefits, and support for persons with disabilities.'
  },
  {
    title: 'Agricultural Reform',
    description: 'Empower farmers with fair pricing, modern technology, debt relief, and direct market access while ensuring food security for all.'
  },
  {
    title: 'Women Empowerment',
    description: 'Ensure gender equality through equal opportunities, safety measures, economic independence, and political representation for women.'
  },
  {
    title: 'Environmental Sustainability',
    description: 'Promote green energy, sustainable development, and environmental conservation while balancing economic growth with ecological responsibility.'
  },
  {
    title: 'Transparent Governance',
    description: 'Establish accountable, corruption-free governance with citizen participation, digital transparency, and efficient public service delivery.'
  }
];

export default function ManifestoSection() {
  return (
    <section id="manifesto" className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Our Manifesto
          </h2>
          <p className="text-lg text-muted-foreground">
            Our comprehensive policy framework addresses the critical challenges facing India today, with concrete solutions that prioritize the welfare of every citizen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {manifestoPoints.map((point, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{point.title}</h3>
                    <p className="text-sm text-muted-foreground">{point.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="text-muted-foreground italic">
            This manifesto represents our commitment to the people of India. Every policy is designed with the principle of "Development of the Last Person" at its core, ensuring that progress reaches those who need it most.
          </p>
        </div>
      </div>
    </section>
  );
}

