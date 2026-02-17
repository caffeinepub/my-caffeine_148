import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from 'lucide-react';

const updates = [
  {
    date: 'February 15, 2026',
    category: 'Policy',
    title: 'New Healthcare Initiative Announced',
    summary: 'Party leadership unveils comprehensive plan to establish primary health centers in 500 underserved villages across the nation, ensuring accessible healthcare for rural communities.'
  },
  {
    date: 'February 10, 2026',
    category: 'Event',
    title: 'National Convention on Education Reform',
    summary: 'Successful completion of three-day convention bringing together educators, students, and policymakers to discuss innovative approaches to inclusive education and skill development.'
  },
  {
    date: 'February 5, 2026',
    category: 'Campaign',
    title: 'Grassroots Outreach Program Launched',
    summary: 'Party volunteers begin door-to-door campaign in 100 constituencies, engaging directly with citizens to understand their concerns and share our vision for inclusive development.'
  },
  {
    date: 'January 28, 2026',
    category: 'Statement',
    title: 'Party Position on Agricultural Reforms',
    summary: 'Leadership releases detailed policy paper outlining commitment to farmer welfare, including fair pricing mechanisms, debt relief programs, and modernization of agricultural practices.'
  },
  {
    date: 'January 20, 2026',
    category: 'Announcement',
    title: 'Youth Leadership Program Inaugurated',
    summary: 'Launch of comprehensive training program for young leaders, focusing on political awareness, community organizing, and policy development to build the next generation of changemakers.'
  }
];

export default function UpdatesSection() {
  return (
    <section id="updates" className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Latest Updates
          </h2>
          <p className="text-lg text-muted-foreground">
            Stay informed about our activities, policy announcements, and initiatives working towards a better India.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {updates.map((update, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <Badge variant="secondary" className="w-fit">
                    {update.category}
                  </Badge>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{update.date}</span>
                  </div>
                </div>
                <CardTitle className="text-xl">{update.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{update.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

