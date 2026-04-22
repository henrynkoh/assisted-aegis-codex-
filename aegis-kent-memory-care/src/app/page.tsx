import ProformaCalculator from '@/components/ProformaCalculator';
import SidebarNav from '@/components/SidebarNav';

const sectionLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'community', label: 'Community Profile' },
  { id: 'pricing', label: 'Pricing & Reputation' },
  { id: 'startup', label: 'Startup Cost Paths' },
  { id: 'operations', label: 'Operating Expenses' },
  { id: 'proforma', label: 'Interactive Pro Forma' },
  { id: 'marketing', label: 'Marketing Deliverables' },
  { id: 'actions', label: 'Action Checklist' },
];

const marketingChannels = [
  'Facebook Ads',
  'Instagram Ads',
  'Threads',
  'Blogger',
  'Naver Blog',
  'Tistory',
  'WordPress',
  'Newsletter',
  'Email Campaigns',
];

export default function Home() {
  return (
    <main className="landing-layout">
      <aside>
        <SidebarNav sections={sectionLinks} />
      </aside>

      <div className="content-shell">
        <section id="overview" className="hero">
          <p className="eyebrow">Aegis Living Kent Intelligence Hub</p>
          <h1>Modern memory care planning dashboard for families, operators, and investors.</h1>
          <p>
            A visual, interactive landing page that combines profile details, pricing context, startup economics,
            operating benchmarks, and a live 48-bed pro forma model in one place.
          </p>
          <div className="pill-row">
            <span>Boutique scale: ~48 beds</span>
            <span>Market lens: Kent / Auburn (ZIP 98092)</span>
            <span>Care focus: Alzheimer&apos;s & dementia</span>
          </div>
        </section>

        <section id="community">
          <h2>Community Profile</h2>
          <div className="grid cols-2 cards">
            <article className="color-card blue">
              <h3>Location & Contact</h3>
              <p>10421 SE 248th St, Kent, WA 98030</p>
              <p>(253) 243-0054 · GM: (253) 520-8400</p>
              <a href="https://www.aegisliving.com/locations/aegis-living-kent-wa/" target="_blank" rel="noreferrer">
                Official website ↗
              </a>
            </article>
            <article className="color-card purple">
              <h3>Care Model</h3>
              <ul>
                <li>Exclusive memory care programming</li>
                <li>Secure design + wandering safeguards</li>
                <li>24/7 trained staffing and routines</li>
                <li>Life-enrichment, meals, housekeeping, respite</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="pricing">
          <h2>Pricing & Reputation Snapshot</h2>
          <div className="grid cols-2 cards">
            <article className="color-card green">
              <h3>Pricing context</h3>
              <p>Typical reported range: $4,350–$10,000 monthly.</p>
              <p>Average reference point: about $7,175 monthly.</p>
              <p className="small">Final rates depend on care level, room type, and personalized assessment.</p>
            </article>
            <article className="color-card orange">
              <h3>Reputation context</h3>
              <ul>
                <li>Strong feedback on compassionate staff and clean environment</li>
                <li>Positive marks for activities, safety, and meals</li>
                <li>Some mixed industry-standard staffing concerns in public forums</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="startup">
          <h2>Startup Cost Paths (48-Bed Target)</h2>
          <table>
            <thead>
              <tr>
                <th>Path</th>
                <th>Estimated One-Time Capital</th>
                <th>Timeline</th>
                <th>Summary</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Acquire existing</td>
                <td>$7M–$12M+</td>
                <td>3–9 months</td>
                <td>Lower capital, faster launch, off-market sourcing likely.</td>
              </tr>
              <tr>
                <td>Ground-up development</td>
                <td>$18M–$30M+</td>
                <td>18–36 months</td>
                <td>Highest customization, highest entitlement/construction risk.</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section id="operations">
          <h2>Annual Operating Expense Framework</h2>
          <div className="kpi-strip">
            <div className="kpi">
              <span>Total OpEx range</span>
              <strong>$3.5M–$5.0M</strong>
            </div>
            <div className="kpi">
              <span>Staffing share</span>
              <strong>40–60%</strong>
            </div>
            <div className="kpi">
              <span>Target occupancy lens</span>
              <strong>~90%</strong>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Estimate</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Staffing</td>
                <td>$2.5M–$3.5M</td>
                <td>Most significant driver for memory care operations.</td>
              </tr>
              <tr>
                <td>Food + dietary</td>
                <td>$400k–$600k</td>
                <td>Chef-driven menus and therapeutic nutrition support.</td>
              </tr>
              <tr>
                <td>Utilities + maintenance + housekeeping</td>
                <td>$200k–$400k</td>
                <td>24/7 systems and secure-community infrastructure.</td>
              </tr>
              <tr>
                <td>Insurance + admin/compliance</td>
                <td>$450k–$800k combined</td>
                <td>Higher risk profile and regulatory overhead.</td>
              </tr>
            </tbody>
          </table>
        </section>

        <div id="proforma">
          <ProformaCalculator />
        </div>

        <section id="marketing">
          <h2>Marketing Assets Included</h2>
          <div className="channel-grid">
            {marketingChannels.map((channel) => (
              <div key={channel} className="channel-chip">
                {channel}
              </div>
            ))}
          </div>
        </section>

        <section id="actions">
          <h2>Action Checklist</h2>
          <ol>
            <li>Book a tour or virtual visit and verify current availability.</li>
            <li>Request care-level breakdowns and fee inclusions in writing.</li>
            <li>Stress-test base/downside/upside scenarios in the calculator.</li>
            <li>Validate licensing, staffing model, and escalation assumptions.</li>
          </ol>
          <p className="small">
            Educational planning support only. Validate decisions with licensed professionals and local experts.
          </p>
        </section>
      </div>

      <a className="github-fab" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Open GitHub">
        View on GitHub ↗
      </a>
    </main>
  );
}
