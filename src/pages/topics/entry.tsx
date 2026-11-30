import type { RequestInfo } from 'rwsdk/worker';
import { topics } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__topics__entry({ request }: RequestInfo): Promise<React.JSX.Element> {
	const url = new URL(request.url);
	const slug = url.pathname.split('/')[2];
	const thisEntry = topics.find(entry => entry.slug === slug);
	if (!thisEntry) {
		return (
			<DefaultLayout siteSection="none">
				<h2>Entry not found</h2>
				<p>We could not find an entry for the slug: {slug}</p>
			</DefaultLayout>
		);
	}
	return (
		<DefaultLayout siteSection="topics">
			<h2>{thisEntry.title}</h2>
			<thisEntry.Content />
		</DefaultLayout>
	);
}
