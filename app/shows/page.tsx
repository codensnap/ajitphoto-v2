import Hero from '@/components/Hero';

interface Show {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  status: 'upcoming' | 'past';
}

const shows: Show[] = [
  {
    id: '1',
    title: 'Nature Through the Lens',
    date: 'March 15-30, 2026',
    location: 'Gallery Name, City, State',
    description: 'A solo exhibition featuring 25 landscape photographs from various locations.',
    status: 'upcoming',
  },
  {
    id: '2',
    title: 'Landscape Photography Collective',
    date: 'February 1-14, 2026',
    location: 'Art Center, City, State',
    description: 'Group exhibition featuring works from acclaimed landscape photographers.',
    status: 'past',
  },
];

export const metadata = {
  title: 'Shows & Exhibitions - Ajit Photography',
  description: 'Upcoming and past photography exhibitions and shows',
};

export default function ShowsPage() {
  const upcomingShows = shows.filter((show) => show.status === 'upcoming');
  const pastShows = shows.filter((show) => show.status === 'past');

  return (
    <div>
      <Hero
        title="Shows & Exhibitions"
        subtitle="Where to see the work in person"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Upcoming Shows */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Upcoming Shows</h2>
            {upcomingShows.length > 0 ? (
              <div className="space-y-6">
                {upcomingShows.map((show) => (
                  <div
                    key={show.id}
                    className="p-6 bg-white shadow-lg rounded-lg border-l-4 border-blue-600"
                  >
                    <h3 className="text-2xl font-bold mb-2">{show.title}</h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <span>📅</span>
                        <span>{show.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>{show.location}</span>
                      </div>
                    </div>
                    <p className="text-gray-700">{show.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center p-8 bg-gray-50 rounded-lg">
                No upcoming shows scheduled at this time. Check back soon!
              </p>
            )}
          </div>

          {/* Past Shows */}
          {pastShows.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Past Exhibitions</h2>
              <div className="space-y-6">
                {pastShows.map((show) => (
                  <div
                    key={show.id}
                    className="p-6 bg-gray-50 shadow-md rounded-lg border-l-4 border-gray-400"
                  >
                    <h3 className="text-xl font-bold mb-2">{show.title}</h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <span>📅</span>
                        <span>{show.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>{show.location}</span>
                      </div>
                    </div>
                    <p className="text-gray-600">{show.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info Box */}
          <div className="mt-12 p-6 bg-blue-50 rounded-lg">
            <h3 className="font-bold mb-2">Interested in exhibiting my work?</h3>
            <p className="text-gray-700 mb-4">
              I'm always open to new exhibition opportunities. If you'd like to feature my
              photography at your gallery or event, please get in touch.
            </p>
            <a
              href="/contact"
              className="inline-block bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 text-center p-6 bg-gray-100 rounded-lg">
            <p className="text-gray-700 text-sm">
              📝 Update the shows array in this file to add/modify exhibition information.
              Keep this page current to drive in-person viewership.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
