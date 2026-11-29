import { genericContent } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__the_test(): Promise<React.JSX.Element> {
	return (
		<DefaultLayout siteSection="the-test">
			<genericContent.TheTest />
		</DefaultLayout>
	);
}
