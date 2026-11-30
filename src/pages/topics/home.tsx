import { KADCard } from '@kad-products/sofrito';
import { genericContent, topics } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__topics__home(): Promise<React.JSX.Element> {
	return (
		<DefaultLayout siteSection="topics">
			<genericContent.TopicsHome />
			{topics.map(entry => {
				return (
					<KADCard
						key={entry.slug}
						title={entry.title}
						body={entry.short}
						actions={[
							{
								label: 'Read more',
								href: `/topics/${entry.slug}/`,
								requiredPermission: 'topics:read',
							},
						]}
						userPermissions={['topics:read']}
					/>
				);
			})}
		</DefaultLayout>
	);
}
