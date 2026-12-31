import {
	BookOpen,
	Camera,
	Code2,
	GraduationCap,
	Lightbulb,
	PenTool,
	Rocket,
	Send,
	Users,
	type LucideIcon,
} from 'lucide-react';

export const heroTiles = [
	{
		image: '3184436',
		title: 'Learn together',
		subtitle: 'Skills and sessions',
		alt: 'People learning together',
	},
	{
		image: '3184663',
		title: 'Build together',
		subtitle: 'Projects and ideas',
		alt: 'People working on a project',
	},
	{
		image: '3184291',
		title: 'Grow together',
		subtitle: 'People and progress',
		alt: 'A team sharing ideas',
	},
];

export const features: [LucideIcon, string, string, string][] = [
	[
		Users,
		'Meaningful Connections',
		'Meet people who share your interests, values, and ambitions. Build relationships beyond simple introductions.',
		'lg:col-span-2',
	],
	[
		Send,
		'Share Your Journey',
		"Share projects, achievements, questions, ideas, and the things you're currently learning or building.",
		'',
	],
	[
		GraduationCap,
		'Learn and Teach',
		'Discover people willing to share their knowledge, learn new skills, and explore mentorship opportunities.',
		'',
	],
	[
		Rocket,
		'Create Opportunities',
		'Find potential collaborators, exchange ideas, build projects together, and discover opportunities through your connections.',
		'lg:col-span-2',
	],
];

export const whyPoints = [
	'Meet people with shared interests.',
	'Exchange knowledge and experiences.',
	'Find encouragement and meaningful connections.',
	'Discover opportunities to learn and collaborate.',
];

export const audience: [LucideIcon, string, string][] = [
	[
		Code2,
		'Developers',
		'Building technology, creating applications, and solving problems.',
	],
	[
		PenTool,
		'Designers',
		'Creating visual experiences, exploring creativity, and bringing ideas to life.',
	],
	[
		Lightbulb,
		'Entrepreneurs and Makers',
		'Building businesses, developing products, and exploring new ideas.',
	],
	[
		BookOpen,
		'Learners',
		'Exploring interests, discovering passions, and developing new skills.',
	],
	[
		Camera,
		'Creatives',
		'Writers, photographers, artists, content creators, and other creative individuals.',
	],
];

export const communityHighlights = [
	'Share your progress and experiences.',
	'Participate in conversations around shared interests.',
	'Join smaller communities built around specific interests.',
	'Connect with people and build genuine relationships.',
	'Encourage and learn from one another.',
];

export const learningPaths = [
	{
		title: 'For Learners',
		action: 'Explore Learning',
		from: '/learning-hub',
		items: [
			"Find people with knowledge in areas you're interested in.",
			'Explore available mentorship sessions.',
			'Learn through guided sessions.',
			'Develop your skills with support.',
		],
	},
	{
		title: 'For Mentors',
		action: 'Become a Mentor',
		from: '/mentor-application',
		items: [
			'Share your knowledge and experience.',
			'Apply to become an approved mentor.',
			'Guide others through their learning journey.',
			'Earn through eligible learning sessions.',
		],
	},
];
