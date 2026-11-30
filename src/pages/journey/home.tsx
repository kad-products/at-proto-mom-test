import type { RequestInfo } from 'rwsdk/worker';
import { genericContent, journey } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__journey__home({ request }: RequestInfo): Promise<React.JSX.Element> {
	const url = new URL(request.url);
	const slug = url.pathname.split('/')[2] ?? '00-overview';
	return (
		<DefaultLayout siteSection="journey">
			<nav className="journey-nav">
				<a href="/journey" className="active">
					Overview
				</a>
				{journey.map(entry => {
					return (
						<a key={entry.slug} href={`/journey/${entry.slug}/`} className={entry.slug === slug ? 'active' : ''}>
							{entry.title}
						</a>
					);
				})}
			</nav>
			<article className="journey-content">
				<genericContent.JourneyHome />
			</article>
		</DefaultLayout>
	);
}
