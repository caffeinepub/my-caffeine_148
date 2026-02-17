import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const leaders = [
  {
    name: 'Dr. Rajesh Kumar',
    role: 'Party President',
    initials: 'RK',
    bio: 'Former civil servant with 25 years of experience in public administration and social welfare programs.'
  },
  {
    name: 'Priya Sharma',
    role: 'General Secretary',
    initials: 'PS',
    bio: 'Social activist and advocate for women\'s rights with extensive grassroots organizing experience.'
  },
  {
    name: 'Amit Patel',
    role: 'Policy Director',
    initials: 'AP',
    bio: 'Economist and policy expert specializing in inclusive development and poverty alleviation strategies.'
  },
  {
    name: 'Dr. Meera Singh',
    role: 'Chief Spokesperson',
    initials: 'MS',
    bio: 'Journalist and communication expert committed to transparent and accessible political discourse.'
  },
  {
    name: 'Vikram Reddy',
    role: 'Youth Wing President',
    initials: 'VR',
    bio: 'Youth leader and entrepreneur focused on education reform and employment generation for young Indians.'
  },
  {
    name: 'Sunita Devi',
    role: 'Women\'s Wing President',
    initials: 'SD',
    bio: 'Community organizer working on women\'s empowerment, health, and economic independence initiatives.'
  }
];

export default function LeadershipSection() {
  return (
    <section id="leadership" className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Our Leadership
          </h2>
          <p className="text-lg text-muted-foreground">
            Our team comprises dedicated individuals with diverse backgrounds, united by a common vision of inclusive development and social justice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {leaders.map((leader, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-medium">
              <CardContent className="pt-6 text-center">
                <Avatar className="h-20 w-20 mx-auto mb-4 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                    {leader.initials}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold text-xl mb-1">{leader.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{leader.role}</p>
                <p className="text-sm text-muted-foreground">{leader.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

