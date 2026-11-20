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
		backHome: string;
		toggleTheme: string;
		startBoat: string;
		stopBoat: string;
		resumeBoat: string;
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
		backHome: 'Дамоў',
		toggleTheme: 'Змяніць тэму сайта',
		startBoat: 'Пачаць рух чоўна',
		stopBoat: 'Спыніць рух чоўна',
		resumeBoat: 'Працягнуць рух чоўна',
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
		backHome: 'На главную',
		toggleTheme: 'Сменить тему сайта',
		startBoat: 'Запустить лодку',
		stopBoat: 'Остановить лодку',
		resumeBoat: 'Продолжить движение лодки',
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
		backHome: 'Back to home',
		toggleTheme: 'Toggle site theme',
		startBoat: 'Start the boat',
		stopBoat: 'Stop the boat',
		resumeBoat: 'Resume the boat',
		navigation: {
			theory: 'Theory',
			practice: 'Practice',
			about: 'About me',
		},
	},
};
