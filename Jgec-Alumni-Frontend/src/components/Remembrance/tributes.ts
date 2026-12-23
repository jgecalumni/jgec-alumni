export interface MemoryNote {
	author: string;
	batch?: string;
	title?: string;
	text: string;
}

export interface FeaturedTribute {
	id: string;
	name: string;
	department: string;
	departedDate: string;
	image: string;
	message: string;
	closing: string;
	memories: MemoryNote[];
}

// Add new tributes here — the latest departedDate automatically appears first.
export const FEATURED_TRIBUTES: FeaturedTribute[] = [
	{
		id: "aloke-kumar-basu",
		name: "Aloke Kumar Basu",
		department: "Electrical Engineering • JGEC Class of 1968",
		departedDate: "December 3, 2026",
		image: "/assets/remembrance/aloke-kumar-basu.jpg",
		message:
			"Homage to our beloved alumnus, Late Aloke Kumar Basu. We at JGEC are deeply grateful to Alok da for being a pathfinder—without his help, we could not have seen Kanchenjunga become a reality.",
		closing: "We Pray for Eternal Peace in his Heavenly Abode.",
		memories: [
			{
				author: "Supravat Chattopadhya",
				batch: "Batch of 1968",
				title: "Memoirs of Aloke Basu — A cherished classmate and friend",
				text: [
					"Aloke and I were classmates from 1954 to 1963 at Jalpaiguri Zilla School and from 1963 to 1968 at Jalpaiguri Government Engineering College.",
					"Born in Dacca before Independence, Aloke’s family moved to Jalpaiguri after Partition, when exchange of property was common. He was the fourth of eight children. His parents, Santosh Kumar Basu and Ashalata Basu, were well educated for their time. The family lived in a wooden house on a bigha of land at Old Police Line and owned several acres of paddy fields near Jorhdighi, in the Fatalukur area.",
					"Our friendship began in 1954, when we entered Class III at Zilla School. Although my home was in Hakimpara, we became friends. One incident from those early years has remained with me ever since.",
					"Less than two weeks before our annual examination, a man arrived in our classroom with the Headmaster and took Aloke away. A hush fell over the class. We soon learnt that his father had died in a road accident. We were still young to fully understand what such a loss meant, but we sensed the enormity of his sorrow.",
					"On the first day of the examination, Aloke returned. His head was shaven; he looked thinner and deeply saddened. We could not find words to speak to him, and he too remained silent. Yet he sat for the examination. When the results were announced, Aloke stood first in the class, while I stood third. He proved the proverb, “Morning shows the day.”",
				].join("\n\n"),
			},
		],
	},
];
