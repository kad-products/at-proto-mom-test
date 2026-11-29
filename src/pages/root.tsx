import { DSCard } from '@/components/design-system';
import { genericContent, homeCards } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__root(): Promise<React.JSX.Element> {
	return (
		<DefaultLayout siteSection="root">
			<genericContent.HomeIntro />
			<div className="analogy-options">
				{homeCards.map(sect => {
					return (
						<DSCard key={sect.slug} title={sect.title}>
							<sect.Content />
						</DSCard>
					);
				})}
			</div>
			<genericContent.HomeOutro />
		</DefaultLayout>
	);
}
