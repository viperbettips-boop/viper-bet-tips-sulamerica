// Textos de todos os idiomas. Para editar um texto, altere aqui.
import type { BadgeId, CountryCode, HouseId, HqId } from "./houses";

export const LOCALES = ["pt","es","en","fr","de","it","nl","pl","sv","ro","ja","zh"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export type Dict = {
  name: string; htmlLang: string; site: string; kicker: string; sub: string;
  betsIn: string; // {c} = nome do país
  houses: string; hq: string; btn: string; overview: string; house: string; sources: string; country: string;
  rgTitle: string; rg: string; disc: string; contact: string; lang: string;
  badges: Record<BadgeId, string>; names: Record<CountryCode, string>; hqs: Record<HqId, string>; desc: Record<HouseId, string>;
};

export const DICTS: Record<Locale, Dict> = {
  "pt": {
    "name": "Português",
    "htmlLang": "pt-BR",
    "rgTitle": "Jogue com responsabilidade",
    "rg": "Apostas são proibidas para menores de 18 anos. Defina limites, aposte apenas o que pode perder e procure ajuda se o jogo deixar de ser diversão.",
    "disc": "Podemos receber comissão quando você se cadastra por nossos links. Isso não altera nossas avaliações.",
    "contact": "Fale conosco no Telegram",
    "lang": "Idioma",
    "site": "Top Bets da América do Sul",
    "kicker": "Seleção América do Sul",
    "betsIn": "Bets {c}",
    "sub": "As casas de apostas mais fortes de cada país e o que faz cada uma se destacar.",
    "houses": "Casas recomendadas",
    "hq": "Sede",
    "btn": "Apostar agora",
    "overview": "Onde cada casa se destaca",
    "house": "Casa",
    "sources": "Fontes",
    "country": "País",
    "badges": {
      "leader": "Líder de mercado",
      "topLeaders": "Entre as líderes",
      "traffic": "Alto volume de buscas",
      "strong": "Forte presença"
    },
    "names": {
      "br": "Brasil",
      "ar": "Argentina",
      "cl": "Chile",
      "co": "Colômbia",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Grécia",
      "uk": "Reino Unido",
      "intl": "Internacional"
    },
    "desc": {
      "betano": "Maior faturamento individual e participação de mercado no Brasil (mais de US$ 1,4 bilhão), e uma das líderes no Peru, Chile e Colômbia.",
      "bet365": "Uma das maiores marcas de apostas do mundo e historicamente uma das plataformas com maior volume de buscas e tráfego na América do Sul.",
      "stake": "Marca global considerada a maior em acessos mundiais de cassino e apostas esportivas, com forte presença na Colômbia e na Argentina."
    }
  },
  "es": {
    "name": "Español",
    "htmlLang": "es",
    "rgTitle": "Juega con responsabilidad",
    "rg": "Las apuestas son solo para mayores de 18 años. Fija límites, apuesta solo lo que puedas permitirte perder y busca ayuda si el juego deja de ser diversión.",
    "disc": "Podemos recibir una comisión cuando te registras a través de nuestros enlaces. Esto no afecta a nuestras valoraciones.",
    "contact": "Contáctanos en Telegram",
    "lang": "Idioma",
    "site": "Top casas de apuestas de Sudamérica",
    "kicker": "Selección Sudamérica",
    "betsIn": "Casas de apuestas en {c}",
    "sub": "Las casas de apuestas más fuertes de cada país y lo que hace destacar a cada una.",
    "houses": "Casas recomendadas",
    "hq": "Sede",
    "btn": "Apostar ahora",
    "overview": "Dónde destaca cada casa",
    "house": "Casa",
    "sources": "Fuentes",
    "country": "País",
    "badges": {
      "leader": "Líder del mercado",
      "topLeaders": "Entre las líderes",
      "traffic": "Gran volumen de búsquedas",
      "strong": "Fuerte presencia"
    },
    "names": {
      "br": "Brasil",
      "ar": "Argentina",
      "cl": "Chile",
      "co": "Colombia",
      "pe": "Perú"
    },
    "hqs": {
      "greece": "Grecia",
      "uk": "Reino Unido",
      "intl": "Internacional"
    },
    "desc": {
      "betano": "La mayor facturación individual y cuota de mercado en Brasil (más de US$ 1.400 millones) y una de las líderes en Perú, Chile y Colombia.",
      "bet365": "Una de las mayores marcas de apuestas del mundo e históricamente una de las plataformas con más búsquedas y tráfico en Sudamérica.",
      "stake": "Marca global considerada la mayor en visitas mundiales de casino y apuestas deportivas, con fuerte presencia en Colombia y Argentina."
    }
  },
  "en": {
    "name": "English",
    "htmlLang": "en",
    "rgTitle": "Play responsibly",
    "rg": "Betting is only for adults aged 18+. Set limits, only stake what you can afford to lose, and seek help if gambling stops being fun.",
    "disc": "We may earn a commission when you sign up through our links. This does not affect our reviews.",
    "contact": "Contact us on Telegram",
    "lang": "Language",
    "site": "Top Betting Sites in South America",
    "kicker": "South America Selection",
    "betsIn": "Betting sites in {c}",
    "sub": "The strongest bookmakers in each country and what makes each one stand out.",
    "houses": "Recommended bookmakers",
    "hq": "Headquarters",
    "btn": "Bet now",
    "overview": "Where each bookmaker stands out",
    "house": "Bookmaker",
    "sources": "Sources",
    "country": "Country",
    "badges": {
      "leader": "Market leader",
      "topLeaders": "Among the leaders",
      "traffic": "High search volume",
      "strong": "Strong presence"
    },
    "names": {
      "br": "Brazil",
      "ar": "Argentina",
      "cl": "Chile",
      "co": "Colombia",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Greece",
      "uk": "United Kingdom",
      "intl": "International"
    },
    "desc": {
      "betano": "Highest individual revenue and market share in Brazil (over US$1.4 billion), and one of the leaders in Peru, Chile and Colombia.",
      "bet365": "One of the biggest betting brands in the world and historically one of the most searched and visited platforms in South America.",
      "stake": "Global brand considered the largest by worldwide casino and sportsbook traffic, with a strong presence in Colombia and Argentina."
    }
  },
  "fr": {
    "name": "Français",
    "htmlLang": "fr",
    "rgTitle": "Jouez de manière responsable",
    "rg": "Les paris sont réservés aux personnes majeures (18 ans et plus). Fixez-vous des limites, ne misez que ce que vous pouvez vous permettre de perdre et demandez de l'aide si le jeu n'est plus un plaisir.",
    "disc": "Nous pouvons percevoir une commission lorsque vous vous inscrivez via nos liens. Cela n'influence pas nos avis.",
    "contact": "Contactez-nous sur Telegram",
    "lang": "Langue",
    "site": "Meilleurs sites de paris d'Amérique du Sud",
    "kicker": "Sélection Amérique du Sud",
    "betsIn": "Sites de paris — {c}",
    "sub": "Les bookmakers les plus solides de chaque pays et ce qui fait la différence pour chacun.",
    "houses": "Bookmakers recommandés",
    "hq": "Siège",
    "btn": "Parier maintenant",
    "overview": "Où chaque bookmaker se distingue",
    "house": "Bookmaker",
    "sources": "Sources",
    "country": "Pays",
    "badges": {
      "leader": "Leader du marché",
      "topLeaders": "Parmi les leaders",
      "traffic": "Fort volume de recherches",
      "strong": "Forte présence"
    },
    "names": {
      "br": "Brésil",
      "ar": "Argentine",
      "cl": "Chili",
      "co": "Colombie",
      "pe": "Pérou"
    },
    "hqs": {
      "greece": "Grèce",
      "uk": "Royaume-Uni",
      "intl": "International"
    },
    "desc": {
      "betano": "Le plus gros chiffre d'affaires individuel et la plus grande part de marché au Brésil (plus de 1,4 milliard de dollars US), et l'un des leaders au Pérou, au Chili et en Colombie.",
      "bet365": "L'une des plus grandes marques de paris au monde et, historiquement, l'une des plateformes les plus recherchées et visitées en Amérique du Sud.",
      "stake": "Marque mondiale considérée comme la première en audience mondiale pour le casino et les paris sportifs, très présente en Colombie et en Argentine."
    }
  },
  "de": {
    "name": "Deutsch",
    "htmlLang": "de",
    "rgTitle": "Verantwortungsvoll spielen",
    "rg": "Wetten nur ab 18 Jahren. Setze dir Limits, setze nur, was du dir leisten kannst zu verlieren, und hol dir Hilfe, wenn das Spielen keinen Spaß mehr macht.",
    "disc": "Wir erhalten ggf. eine Provision, wenn du dich über unsere Links registrierst. Das beeinflusst unsere Bewertungen nicht.",
    "contact": "Schreib uns auf Telegram",
    "lang": "Sprache",
    "site": "Top-Wettanbieter Südamerikas",
    "kicker": "Auswahl Südamerika",
    "betsIn": "Wettanbieter in {c}",
    "sub": "Die stärksten Wettanbieter jedes Landes und was jeden einzelnen auszeichnet.",
    "houses": "Empfohlene Anbieter",
    "hq": "Hauptsitz",
    "btn": "Jetzt wetten",
    "overview": "Wo jeder Anbieter stark ist",
    "house": "Anbieter",
    "sources": "Quellen",
    "country": "Land",
    "badges": {
      "leader": "Marktführer",
      "topLeaders": "Unter den Marktführern",
      "traffic": "Hohes Suchvolumen",
      "strong": "Starke Präsenz"
    },
    "names": {
      "br": "Brasilien",
      "ar": "Argentinien",
      "cl": "Chile",
      "co": "Kolumbien",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Griechenland",
      "uk": "Vereinigtes Königreich",
      "intl": "International"
    },
    "desc": {
      "betano": "Höchster Einzelumsatz und größter Marktanteil in Brasilien (über 1,4 Mrd. US-Dollar) sowie einer der Marktführer in Peru, Chile und Kolumbien.",
      "bet365": "Eine der größten Wettmarken der Welt und traditionell eine der meistgesuchten und meistbesuchten Plattformen in Südamerika.",
      "stake": "Globale Marke, die als weltweit größte nach Casino- und Sportwetten-Traffic gilt, mit starker Präsenz in Kolumbien und Argentinien."
    }
  },
  "it": {
    "name": "Italiano",
    "htmlLang": "it",
    "rgTitle": "Gioca responsabilmente",
    "rg": "Le scommesse sono riservate ai maggiorenni (18+). Stabilisci dei limiti, punta solo ciò che puoi permetterti di perdere e chiedi aiuto se il gioco smette di essere un divertimento.",
    "disc": "Potremmo ricevere una commissione quando ti registri tramite i nostri link. Questo non influisce sulle nostre valutazioni.",
    "contact": "Contattaci su Telegram",
    "lang": "Lingua",
    "site": "Top siti di scommesse del Sud America",
    "kicker": "Selezione Sud America",
    "betsIn": "Scommesse in {c}",
    "sub": "I bookmaker più forti di ogni paese e ciò che rende speciale ciascuno.",
    "houses": "Bookmaker consigliati",
    "hq": "Sede",
    "btn": "Scommetti ora",
    "overview": "Dove si distingue ogni bookmaker",
    "house": "Bookmaker",
    "sources": "Fonti",
    "country": "Paese",
    "badges": {
      "leader": "Leader di mercato",
      "topLeaders": "Tra i leader",
      "traffic": "Alto volume di ricerche",
      "strong": "Forte presenza"
    },
    "names": {
      "br": "Brasile",
      "ar": "Argentina",
      "cl": "Cile",
      "co": "Colombia",
      "pe": "Perù"
    },
    "hqs": {
      "greece": "Grecia",
      "uk": "Regno Unito",
      "intl": "Internazionale"
    },
    "desc": {
      "betano": "Il fatturato individuale e la quota di mercato più alti in Brasile (oltre 1,4 miliardi di dollari USA) e uno dei leader in Perù, Cile e Colombia.",
      "bet365": "Uno dei più grandi marchi di scommesse al mondo e storicamente una delle piattaforme più cercate e visitate in Sud America.",
      "stake": "Marchio globale considerato il più grande per traffico mondiale su casinò e scommesse sportive, con una forte presenza in Colombia e Argentina."
    }
  },
  "nl": {
    "name": "Nederlands",
    "htmlLang": "nl",
    "rgTitle": "Speel verantwoord",
    "rg": "Wedden is alleen voor volwassenen van 18 jaar en ouder. Stel limieten in, zet alleen in wat je kunt missen en zoek hulp als gokken niet meer leuk is.",
    "disc": "We kunnen een commissie ontvangen als je je via onze links aanmeldt. Dit heeft geen invloed op onze beoordelingen.",
    "contact": "Neem contact op via Telegram",
    "lang": "Taal",
    "site": "Top wedsites van Zuid-Amerika",
    "kicker": "Selectie Zuid-Amerika",
    "betsIn": "Wedsites in {c}",
    "sub": "De sterkste bookmakers per land en wat elk van hen onderscheidt.",
    "houses": "Aanbevolen bookmakers",
    "hq": "Hoofdkantoor",
    "btn": "Nu wedden",
    "overview": "Waar elke bookmaker uitblinkt",
    "house": "Bookmaker",
    "sources": "Bronnen",
    "country": "Land",
    "badges": {
      "leader": "Marktleider",
      "topLeaders": "Bij de marktleiders",
      "traffic": "Hoog zoekvolume",
      "strong": "Sterke aanwezigheid"
    },
    "names": {
      "br": "Brazilië",
      "ar": "Argentinië",
      "cl": "Chili",
      "co": "Colombia",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Griekenland",
      "uk": "Verenigd Koninkrijk",
      "intl": "Internationaal"
    },
    "desc": {
      "betano": "Hoogste individuele omzet en marktaandeel in Brazilië (meer dan US$ 1,4 miljard) en een van de leiders in Peru, Chili en Colombia.",
      "bet365": "Een van de grootste wedmerken ter wereld en van oudsher een van de meest gezochte en bezochte platforms in Zuid-Amerika.",
      "stake": "Wereldwijd merk dat geldt als het grootste qua wereldwijd casino- en sportsbookverkeer, met een sterke aanwezigheid in Colombia en Argentinië."
    }
  },
  "pl": {
    "name": "Polski",
    "htmlLang": "pl",
    "rgTitle": "Graj odpowiedzialnie",
    "rg": "Zakłady są przeznaczone wyłącznie dla osób pełnoletnich (18+). Ustal limity, stawiaj tylko tyle, ile możesz stracić, i szukaj pomocy, jeśli gra przestaje być rozrywką.",
    "disc": "Możemy otrzymać prowizję, gdy zarejestrujesz się przez nasze linki. Nie wpływa to na nasze oceny.",
    "contact": "Napisz do nas na Telegramie",
    "lang": "Język",
    "site": "Najlepsi bukmacherzy Ameryki Południowej",
    "kicker": "Wybór: Ameryka Południowa",
    "betsIn": "Bukmacherzy — {c}",
    "sub": "Najsilniejsi bukmacherzy w każdym kraju i to, co wyróżnia każdego z nich.",
    "houses": "Polecani bukmacherzy",
    "hq": "Siedziba",
    "btn": "Obstaw teraz",
    "overview": "Gdzie wyróżnia się każdy bukmacher",
    "house": "Bukmacher",
    "sources": "Źródła",
    "country": "Kraj",
    "badges": {
      "leader": "Lider rynku",
      "topLeaders": "W czołówce",
      "traffic": "Duża liczba wyszukiwań",
      "strong": "Silna obecność"
    },
    "names": {
      "br": "Brazylia",
      "ar": "Argentyna",
      "cl": "Chile",
      "co": "Kolumbia",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Grecja",
      "uk": "Wielka Brytania",
      "intl": "Międzynarodowa"
    },
    "desc": {
      "betano": "Najwyższe indywidualne przychody i udział w rynku w Brazylii (ponad 1,4 mld USD) oraz jeden z liderów w Peru, Chile i Kolumbii.",
      "bet365": "Jedna z największych marek bukmacherskich na świecie i od lat jedna z najczęściej wyszukiwanych i odwiedzanych platform w Ameryce Południowej.",
      "stake": "Globalna marka uznawana za największą pod względem światowego ruchu w kasynie i zakładach sportowych, z silną pozycją w Kolumbii i Argentynie."
    }
  },
  "sv": {
    "name": "Svenska",
    "htmlLang": "sv",
    "rgTitle": "Spela ansvarsfullt",
    "rg": "Spel är endast för personer över 18 år. Sätt gränser, spela bara för pengar du har råd att förlora och sök hjälp om spelandet slutar vara roligt.",
    "disc": "Vi kan få provision när du registrerar dig via våra länkar. Det påverkar inte våra recensioner.",
    "contact": "Kontakta oss på Telegram",
    "lang": "Språk",
    "site": "Sydamerikas bästa spelbolag",
    "kicker": "Urval Sydamerika",
    "betsIn": "Spelbolag i {c}",
    "sub": "De starkaste spelbolagen i varje land och vad som får vart och ett att sticka ut.",
    "houses": "Rekommenderade spelbolag",
    "hq": "Huvudkontor",
    "btn": "Spela nu",
    "overview": "Där varje spelbolag sticker ut",
    "house": "Spelbolag",
    "sources": "Källor",
    "country": "Land",
    "badges": {
      "leader": "Marknadsledare",
      "topLeaders": "Bland de ledande",
      "traffic": "Hög sökvolym",
      "strong": "Stark närvaro"
    },
    "names": {
      "br": "Brasilien",
      "ar": "Argentina",
      "cl": "Chile",
      "co": "Colombia",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Grekland",
      "uk": "Storbritannien",
      "intl": "Internationellt"
    },
    "desc": {
      "betano": "Högst enskild omsättning och marknadsandel i Brasilien (över 1,4 miljarder US-dollar) och en av de ledande i Peru, Chile och Colombia.",
      "bet365": "Ett av världens största spelvarumärken och historiskt en av de mest sökta och besökta plattformarna i Sydamerika.",
      "stake": "Globalt varumärke som anses vara störst sett till världsomspännande kasino- och sportsbooktrafik, med stark närvaro i Colombia och Argentina."
    }
  },
  "ro": {
    "name": "Română",
    "htmlLang": "ro",
    "rgTitle": "Joacă responsabil",
    "rg": "Pariurile sunt permise doar persoanelor de peste 18 ani. Stabilește limite, pariază doar cât îți permiți să pierzi și cere ajutor dacă jocul nu mai este o distracție.",
    "disc": "Putem primi un comision atunci când te înregistrezi prin linkurile noastre. Acest lucru nu ne influențează evaluările.",
    "contact": "Contactează-ne pe Telegram",
    "lang": "Limbă",
    "site": "Top case de pariuri din America de Sud",
    "kicker": "Selecție America de Sud",
    "betsIn": "Case de pariuri din {c}",
    "sub": "Cele mai puternice case de pariuri din fiecare țară și ce le face să iasă în evidență.",
    "houses": "Case de pariuri recomandate",
    "hq": "Sediu",
    "btn": "Pariază acum",
    "overview": "Unde se remarcă fiecare casă",
    "house": "Casa de pariuri",
    "sources": "Surse",
    "country": "Țară",
    "badges": {
      "leader": "Lider de piață",
      "topLeaders": "Printre lideri",
      "traffic": "Volum mare de căutări",
      "strong": "Prezență puternică"
    },
    "names": {
      "br": "Brazilia",
      "ar": "Argentina",
      "cl": "Chile",
      "co": "Columbia",
      "pe": "Peru"
    },
    "hqs": {
      "greece": "Grecia",
      "uk": "Regatul Unit",
      "intl": "Internațional"
    },
    "desc": {
      "betano": "Cea mai mare cifră de afaceri individuală și cotă de piață din Brazilia (peste 1,4 miliarde USD) și unul dintre liderii din Peru, Chile și Columbia.",
      "bet365": "Una dintre cele mai mari mărci de pariuri din lume și, istoric, una dintre cele mai căutate și vizitate platforme din America de Sud.",
      "stake": "Marcă globală considerată cea mai mare după traficul mondial de cazino și pariuri sportive, cu o prezență puternică în Columbia și Argentina."
    }
  },
  "ja": {
    "name": "日本語",
    "htmlLang": "ja",
    "rgTitle": "責任あるプレイを",
    "rg": "ベッティングは18歳以上の方のみ利用できます。上限を決め、失っても問題ない金額だけを賭け、楽しめなくなったら支援を求めてください。",
    "disc": "当サイトのリンクから登録された場合、報酬を受け取ることがあります。評価には影響しません。",
    "contact": "Telegramでお問い合わせ",
    "lang": "言語",
    "site": "南米のおすすめブックメーカー",
    "kicker": "南米特集",
    "betsIn": "{c}のブックメーカー",
    "sub": "各国で最も強いブックメーカーと、それぞれの強みを紹介します。",
    "houses": "おすすめのブックメーカー",
    "hq": "本社",
    "btn": "今すぐベット",
    "overview": "各ブックメーカーが強い国",
    "house": "ブックメーカー",
    "sources": "出典",
    "country": "国",
    "badges": {
      "leader": "市場シェア首位",
      "topLeaders": "トップクラス",
      "traffic": "検索数が多い",
      "strong": "存在感が大きい"
    },
    "names": {
      "br": "ブラジル",
      "ar": "アルゼンチン",
      "cl": "チリ",
      "co": "コロンビア",
      "pe": "ペルー"
    },
    "hqs": {
      "greece": "ギリシャ",
      "uk": "イギリス",
      "intl": "国際"
    },
    "desc": {
      "betano": "ブラジルで単独ブランドとして最大の売上と市場シェア（14億米ドル超）を誇り、ペルー、チリ、コロンビアでもトップクラス。",
      "bet365": "世界最大級のベッティングブランドの一つで、南米では長年にわたり検索数・アクセス数が最も多いプラットフォームの一つ。",
      "stake": "カジノとスポーツベットの世界的なアクセス数で最大とされるグローバルブランド。コロンビアとアルゼンチンで特に強い存在感。"
    }
  },
  "zh": {
    "name": "中文",
    "htmlLang": "zh-CN",
    "rgTitle": "理性投注",
    "rg": "博彩仅限18岁及以上成年人。请设定限额，只投注您能承受损失的金额；如果博彩不再是娱乐，请寻求帮助。",
    "disc": "当您通过我们的链接注册时，我们可能获得佣金。这不会影响我们的评价。",
    "contact": "通过Telegram联系我们",
    "lang": "语言",
    "site": "南美顶级博彩网站",
    "kicker": "南美精选",
    "betsIn": "{c}博彩网站",
    "sub": "各国实力最强的博彩公司，以及它们各自的优势。",
    "houses": "推荐博彩公司",
    "hq": "总部",
    "btn": "立即投注",
    "overview": "各博彩公司的优势市场",
    "house": "博彩公司",
    "sources": "资料来源",
    "country": "国家",
    "badges": {
      "leader": "市场领导者",
      "topLeaders": "领先品牌之一",
      "traffic": "搜索量高",
      "strong": "影响力强"
    },
    "names": {
      "br": "巴西",
      "ar": "阿根廷",
      "cl": "智利",
      "co": "哥伦比亚",
      "pe": "秘鲁"
    },
    "hqs": {
      "greece": "希腊",
      "uk": "英国",
      "intl": "国际"
    },
    "desc": {
      "betano": "在巴西拥有最高的单一品牌收入和市场份额（超过14亿美元），也是秘鲁、智利和哥伦比亚的领先品牌之一。",
      "bet365": "全球最大的博彩品牌之一，长期以来是南美搜索量和访问量最高的平台之一。",
      "stake": "全球性品牌，被认为是全球赌场和体育博彩访问量最大的平台，在哥伦比亚和阿根廷影响力尤其强。"
    }
  }
};

export const betsIn = (t: Dict, code: CountryCode) => t.betsIn.replace("{c}", t.names[code]);
