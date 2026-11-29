export const SITE_URL = 'https://www.chandanc.me';
export const SITE_NAME = 'Chandan Chengalvala';
export const DEFAULT_DESCRIPTION =
	"Hey, I'm Chandan Chengalvala. I build and ship high-impact products across web, mobile, robotics, and APIs.";
export const OG_IMAGE = `${SITE_URL}/og.png`;

export const LINKEDIN_URL = 'https://www.linkedin.com/in/murali-sri-chandan-chengalvala-a31501288/';
export const GITHUB_URL = 'https://github.com/TechnoTalksDev';

const person = {
	'@type': 'Person',
	'@id': `${SITE_URL}/#person`,
	name: 'Chandan Chengalvala',
	alternateName: ['Murali Sri Chandan Chengalvala', 'Chandan C.', 'TechnoTalksDev'],
	url: `${SITE_URL}/`,
	image: OG_IMAGE,
	email: 'mailto:chandanc@uw.edu',
	description:
		'Computer science student at the University of Washington and full-stack developer building web, mobile, robotics, and API products.',
	jobTitle: 'Full-stack developer',
	alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Washington' },
	knowsAbout: [
		'Full-stack development',
		'Web development',
		'Mobile app development',
		'Robotics',
		'SvelteKit',
		'TypeScript',
		'Flutter',
		'React',
		'C++'
	],
	sameAs: [
		GITHUB_URL,
		LINKEDIN_URL,
		'https://zapp.chandanc.me',
		'https://glass.chandanc.me',
		'https://simeo.app'
	]
};

export function jsonLd(path: string, title: string, description: string) {
	const url = SITE_URL + path;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			person,
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				url: `${SITE_URL}/`,
				name: SITE_NAME,
				publisher: { '@id': `${SITE_URL}/#person` }
			},
			{
				'@type': 'ProfilePage',
				'@id': `${url}#webpage`,
				url,
				name: title,
				description,
				isPartOf: { '@id': `${SITE_URL}/#website` },
				mainEntity: { '@id': `${SITE_URL}/#person` }
			}
		]
	};
}
