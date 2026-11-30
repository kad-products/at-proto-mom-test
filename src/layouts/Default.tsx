import { StrictMode } from 'react';

export function DefaultLayout({ siteSection, children }: { siteSection: string; children: React.ReactNode }): React.ReactNode {
	return (
		<StrictMode>
			<header className="default-header">
				<div className="header-identity">
					<h1 className="header-title">AT Proto Takes the Mom Test</h1>
					<p className="header-subtext">Explaining a new way the internet can work, one mom at a time.</p>
				</div>
				<nav className="main-nav">
					<a href="/" className={siteSection === 'root' ? 'main-nav-active' : ''}>
						Intro
					</a>
					<a href="/the-test" className={siteSection === 'the-test' ? 'main-nav-active' : ''}>
						The Test
					</a>
					<a href="/journey" className={siteSection === 'journey' ? 'main-nav-active' : ''}>
						One Mom's Journey
					</a>
					<a href="/topics" className={siteSection === 'topics' ? 'main-nav-active' : ''}>
						Explore the Protocol
					</a>
					<a href="/about-us" className={siteSection === 'about-us' ? 'main-nav-active' : ''}>
						About Us
					</a>
				</nav>
			</header>
			<main className={`site-section-${siteSection}`}>{children}</main>
			<footer className="default-footer">
				<nav className="footer-nav">
					<a href="/bluesky">Bluesky</a>
					<a href="/github">GitHub</a>
				</nav>
			</footer>
		</StrictMode>
	);
}
