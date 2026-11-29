import { genericContent } from '@/content/markdown';
import { DefaultLayout } from '@/layouts';

export default async function Pages__about_us(): Promise<React.JSX.Element> {
	return (
		<DefaultLayout siteSection="about-us">
			<genericContent.AboutUs />
		</DefaultLayout>
	);
}
