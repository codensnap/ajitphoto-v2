import Hero from '@/components/Hero';

export const metadata = {
  title: 'About Ajit Gokhale - Landscape Photographer',
  description: 'Award-winning landscape photographer Ajit Gokhale. Published in Life Magazine, exhibited at US Embassy New Delhi. Silicon Valley engineer turned full-time nature photographer.',
};

export default function AboutPage() {
  return (
    <div>
      <Hero
        title="About"
        subtitle="The photographer behind the lens"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg mx-auto">
            <h2>About Ajit Gokhale</h2>

            <p>
              A retired engineer with 35 years of experience in Silicon Valley, Ajit Gokhale
              now dedicates himself full-time to landscape photography, capturing the beauty
              of nature through a contemplative lens.
            </p>

            <h3>Photography Philosophy</h3>

            <p>
              "I strongly believe that photography is more about seeing rather than about technology."
              Ajit views landscape photography as contemplative, emphasizing solitude and communion
              with nature over technical prowess. His work reflects a deep appreciation for the
              natural world and the patience required to capture its most stunning moments.
            </p>

            <h3>Technical Approach</h3>

            <p>
              Ajit prefers film photography, believing it captures more image information than
              digital. He uses manual focus equipment and primarily shoots color slide film. His
              panoramic images are created by stitching multiple photographs together, with digital
              printing and post-processing done on his Mac computer.
            </p>

            <h3>Awards & Recognition</h3>

            <ul>
              <li>"Best of the Show" Award at the Los Altos Rotary Art Show</li>
              <li>Participated in the Saratoga Rotary Art Show for four years</li>
              <li>Two images won awards in a 2010 Unified Color Technologies contest</li>
            </ul>

            <h3>Publications & Exhibitions</h3>

            <p>
              Ajit's work has been published in <strong>Life Magazine (1972)</strong> and by the
              Himalayan Academy. His photographs have been exhibited at prestigious venues including:
            </p>

            <ul>
              <li>Bingham Gallery at the Fairmont Hotel in San Jose</li>
              <li>Galleries in Palo Alto</li>
              <li>Corporate locations including Agilent, Synopsys, and Harmonic</li>
              <li>
                <strong>US Embassy in New Delhi, India (2008)</strong> - A special solo exhibit
                of American Landscapes
              </li>
            </ul>

            <h3>Prints & Shows</h3>

            <p>
              Ajit's photographs are available as fine art prints in various sizes. For upcoming
              exhibitions and shows, please visit the{' '}
              <a href="/shows" className="text-blue-600 hover:underline">Shows page</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
