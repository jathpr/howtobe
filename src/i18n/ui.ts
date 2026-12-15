export const locales = ['be', 'ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export const languageNames: Record<Locale, string> = {
	be: 'Вітаю',
	ru: 'Здравствуй',
	en: 'Hello',
};

export const messages: Record<
	Locale,
	{
		title: string;
		description: string;
		intro: string;
		languageSelection: string;
		awarenessLink: string;
		videoUnavailable: string;
		videoPlaceholderSubtitle: string;
		breathingPlaceholderSubtitle: string;
		playVideo: string;
		contact: string;
		home: string;
		toggleTheme: string;
		navigation: {
			theory: string;
			practice: string;
			about: string;
		};
	}
> = {
	be: {
		title: 'Вітаю.',
		description: 'Асабісты сайт Міці.',
		intro: 'Гэта пачатак новага сайта.',
		languageSelection: 'Выбраць мову',
		awarenessLink: 'Прысутнасць',
		videoUnavailable: 'Відэа часова недаступнае.',
		videoPlaceholderSubtitle: 'Гэта навык быць. Тое, што ўжо ёсць у кожнага, але не кожны заўважае.',
		breathingPlaceholderSubtitle: 'Практыка назірання за дыханнем.',
		playVideo: 'Прайграць відэа',
		contact: 'Сувязь',
		home: 'Дамоў',
		toggleTheme: 'Змяніць тэму сайта',
		navigation: {
			theory: 'Тэорыя',
			practice: 'Практыка',
			about: 'Пра мяне',
		},
	},
	ru: {
		title: 'Здравствуй.',
		description: 'Личный сайт Мити.',
		intro: 'Это начало нового сайта.',
		languageSelection: 'Выбрать язык',
		awarenessLink: 'Присутствие',
		videoUnavailable: 'Видео временно недоступно.',
		videoPlaceholderSubtitle: 'Это навык быть. Он уже есть у каждого, но не каждый его замечает.',
		breathingPlaceholderSubtitle: 'Практика наблюдения за дыханием.',
		playVideo: 'Воспроизвести видео',
		contact: 'Связаться',
		home: 'Домой',
		toggleTheme: 'Сменить тему сайта',
		navigation: {
			theory: 'Теория',
			practice: 'Практика',
			about: 'Обо мне',
		},
	},
	en: {
		title: 'Hello.',
		description: 'Dzmitry’s personal website.',
		intro: 'A new site begins here.',
		languageSelection: 'Choose a language',
		awarenessLink: 'Awareness',
		videoUnavailable: 'The video is temporarily unavailable.',
		videoPlaceholderSubtitle: 'Presence is the ability to be. It is already here in everyone, though not everyone notices it.',
		breathingPlaceholderSubtitle: 'A practice of observing the breath.',
		playVideo: 'Play video',
		contact: 'Contact',
		home: 'Home',
		toggleTheme: 'Toggle site theme',
		navigation: {
			theory: 'Theory',
			practice: 'Practice',
			about: 'About me',
		},
	},
};
