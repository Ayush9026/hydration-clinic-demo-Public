import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Hydration Clinic</h1>
        <p className="subtitle">
          Real-World Hydration and Rendering Patterns in Modern React Apps
        </p>
        <p className="conference">React Summit 2026</p>
      </header>

      <main className="home-content">
        <section className="intro">
          <p>
            This demo compares three versions of the same travel dashboard,
            showing how rendering decisions affect user experience, performance,
            and hydration behavior.
          </p>
        </section>

        <div className="versions-grid">
          <Link href="/dashboard/v1" className="version-card v1">
            <h2>Version 1</h2>
            <h3>Client-Side Waterfall</h3>
            <p>
              The old SPA pattern inside a modern framework. Entire page is
              &apos;use client&apos;, data fetching happens in useEffect after mount.
            </p>
            <ul className="characteristics">
              <li>❌ HTML → JS → data waterfall</li>
              <li>❌ User sees skeleton</li>
              <li>❌ Large client bundle</li>
              <li>❌ Everything hydrates</li>
            </ul>
            <span className="cta">View v1 →</span>
          </Link>

          <Link href="/dashboard/v2" className="version-card v2">
            <h2>Version 2</h2>
            <h3>Server-First Boundaries</h3>
            <p>
              Server Components by default, Client Components only for
              interactivity. Data fetching on the server.
            </p>
            <ul className="characteristics">
              <li>✅ HTML contains real content</li>
              <li>✅ Smaller client bundle</li>
              <li>✅ Intentional hydration</li>
              <li>⚠️ Still waits for all data</li>
            </ul>
            <span className="cta">View v2 →</span>
          </Link>

          <Link href="/dashboard/v3" className="version-card v3">
            <h2>Version 3</h2>
            <h3>Streaming with Suspense</h3>
            <p>
              Await only critical data, stream non-critical sections. Suspense
              boundaries let slow queries resolve independently.
            </p>
            <ul className="characteristics">
              <li>✅ Shell appears immediately</li>
              <li>✅ Progressive content reveal</li>
              <li>✅ Slow sections don&apos;t block shell</li>
              <li>✅ Best perceived performance</li>
            </ul>
            <span className="cta">View v3 →</span>
          </Link>
        </div>

        <section className="demo-notes">
          <h2>What to Watch</h2>
          <ul>
            <li>
              <strong>Network Tab:</strong> When does HTML arrive? When do API
              calls happen?
            </li>
            <li>
              <strong>Visual Timeline:</strong> When does content appear? Are
              there layout shifts?
            </li>
            <li>
              <strong>Console Logs:</strong> Data fetching and hydration timing
            </li>
            <li>
              <strong>First Interaction:</strong> How quickly can you click
              &quot;Save Trip&quot;?
            </li>
          </ul>
        </section>

        <section className="patterns">
          <h2>Key Patterns Demonstrated</h2>
          <div className="pattern-grid">
            <div className="pattern">
              <h3>Server-First Boundaries</h3>
              <p>
                Default to Server Components. Use &apos;use client&apos; only for state,
                effects, event handlers, and browser APIs.
              </p>
            </div>
            <div className="pattern">
              <h3>Streaming Without Waterfalls</h3>
              <p>
                Await only critical data. Start non-critical work early. Use
                Suspense boundaries for progressive rendering.
              </p>
            </div>
            <div className="pattern">
              <h3>Hydration Contract</h3>
              <p>
                Server HTML must match first client render. Use useEffect for
                browser-only values (time, localStorage).
              </p>
            </div>
            <div className="pattern">
              <h3>Boundary Discipline</h3>
              <p>
                Keep Client Component APIs small. Only pass what the client
                needs. Treat props as browser-visible.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>
          Demo by{' '}
          <a
            href="https://reactsummit.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            React Summit 2026
          </a>
        </p>
        <p className="tech-stack">
          React 19 • Next.js 15 • TypeScript • Server Components
        </p>
      </footer>
    </div>
  );
}
