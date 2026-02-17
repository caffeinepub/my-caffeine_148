import { Card, CardContent } from '@/components/ui/card';
import ValuesIcon from '@/components/ValuesIcon';

const values = [
  {
    iconType: 'shield' as const,
    title: 'Security',
    description: 'Ensuring physical, economic, and social security for every citizen, with special emphasis on protecting the vulnerable and marginalized.'
  },
  {
    iconType: 'handshake' as const,
    title: 'Dignity',
    description: 'Upholding the inherent dignity of every individual, regardless of caste, creed, gender, or economic status.'
  },
  {
    iconType: 'equality' as const,
    title: 'Equality',
    description: 'Promoting equal opportunities and fair treatment for all, dismantling systemic barriers that perpetuate inequality.'
  },
  {
    iconType: 'rights' as const,
    title: 'Rights',
    description: 'Protecting and expanding fundamental rights, ensuring every citizen can exercise their constitutional freedoms without fear.'
  }
];

export default function VisionValuesSection() {
  return (
    <section id="vision" className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Our Vision & Values
          </h2>
          <p className="text-lg text-muted-foreground">
            We are guided by four fundamental pillars that shape our policies, actions, and commitment to the people of India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-medium">
              <CardContent className="pt-6 text-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <ValuesIcon type={value.iconType} className="h-10 w-10" />
                </div>
                <h3 className="font-semibold text-xl mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-16 p-8 bg-primary/5 rounded-lg border-2 border-primary/20">
          <h3 className="font-display font-bold text-2xl mb-4 text-center">Our Vision</h3>
          <p className="text-lg text-center text-muted-foreground">
            A prosperous, inclusive, and just India where the development of the last person is the measure of our success. We envision a nation where every citizen has access to quality education, healthcare, employment, and a life of dignity—where no one is left behind.
          </p>
        </div>
      </div>
    </section>
  );
}
