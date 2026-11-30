import type { RequestInfo } from 'rwsdk/worker';
import { journey } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__journey__entry({ request }: RequestInfo): Promise<React.JSX.Element> {
	const url = new URL(request.url);
	const slug = url.pathname.split('/')[2] ?? '00-overview';
	const thisEntry = journey.find(entry => entry.slug === slug);
	if (!thisEntry) {
		return (
			<DefaultLayout siteSection="none">
				<h2>Entry not found</h2>
				<p>We could not find an entry for the slug: {slug}</p>
			</DefaultLayout>
		);
	}
	return (
		<DefaultLayout siteSection="journey">
			<nav className="journey-nav">
				<a href="/journey">Overview</a>
				{journey.map(entry => {
					return (
						<a key={entry.slug} href={`/journey/${entry.slug}/`} className={entry.slug === slug ? 'active' : ''}>
							{entry.title}
						</a>
					);
				})}
			</nav>
			<article className="journey-content">
				<h2>{thisEntry.title}</h2>
				<thisEntry.Content />
			</article>
		</DefaultLayout>
	);
}
