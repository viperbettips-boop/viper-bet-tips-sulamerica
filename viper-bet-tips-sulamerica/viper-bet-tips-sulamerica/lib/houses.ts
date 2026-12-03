// =====================================================================
//  CASAS E LINKS DE AFILIADO
//  1) HOUSES: dados de cada casa (nome, grupo, sede)
//  2) COUNTRIES: quais casas aparecem em cada aba, o selo e o LINK
//     de afiliado daquele país. Troque cada "#" pelo seu link.
//     Para adicionar uma casa a um país, copie uma linha { house, badge, link }.
// =====================================================================

export type HouseId = "betano" | "bet365" | "stake";
export type HqId = "greece" | "uk" | "intl";
export type BadgeId = "leader" | "topLeaders" | "traffic" | "strong";
export type CountryCode = "br" | "ar" | "cl" | "co" | "pe";

export const HOUSES: Record<HouseId, { name: string; group?: string; hq: HqId }> = {
  betano: { name: "Betano", group: "Kaizen Gaming", hq: "greece" },
  bet365: { name: "bet365", hq: "uk" },
  stake: { name: "Stake", hq: "intl" },
};

export type Listing = { house: HouseId; badge: BadgeId; link: string };
export type Country = { code: CountryCode; flag: string; listings: Listing[] };

export const COUNTRIES: Country[] = [
  {
    code: "br",
    flag: "🇧🇷",
    listings: [
      { house: "betano", badge: "leader", link: "#" },
      { house: "bet365", badge: "traffic", link: "#" },
    ],
  },
  {
    code: "ar",
    flag: "🇦🇷",
    listings: [
      { house: "stake", badge: "strong", link: "#" },
      { house: "bet365", badge: "traffic", link: "#" },
    ],
  },
  {
    code: "cl",
    flag: "🇨🇱",
    listings: [
      { house: "betano", badge: "topLeaders", link: "#" },
      { house: "bet365", badge: "traffic", link: "#" },
    ],
  },
  {
    code: "co",
    flag: "🇨🇴",
    listings: [
      { house: "betano", badge: "topLeaders", link: "#" },
      { house: "stake", badge: "strong", link: "#" },
      { house: "bet365", badge: "traffic", link: "#" },
    ],
  },
  {
    code: "pe",
    flag: "🇵🇪",
    listings: [
      { house: "betano", badge: "topLeaders", link: "#" },
      { house: "bet365", badge: "traffic", link: "#" },
    ],
  },
];

export const HOUSE_IDS = Object.keys(HOUSES) as HouseId[];
export const getCountry = (code: string) => COUNTRIES.find((c) => c.code === code);

export const SOURCES = [
  { title: "Meio & Mensagem — As 20 maiores marcas de bets em operação no Brasil", url: "https://www.meioemensagem.com.br/marketing/as-20-maiores-marcas-de-bets-em-operacao-no-brasil" },
  { title: "Top100Bookmakers — Colombia", url: "https://www.top100bookmakers.com/countries/co.php" },
  { title: "BNLData — Bets: quais são as maiores empresas de apostas que atuam no Brasil", url: "https://bnldata.com.br/en/bets-quais-sao-as-maiores-empresas-de-apostas-que-atuam-no-brasil/" },
  { title: "Gamesbras — bet365 leads ranking of betting sites most sought after by Brazilians on Google", url: "https://www.gamesbras.com/english-version/2022/8/3/bet365-leads-ranking-of-betting-sites-most-sought-after-by-brazilians-on-google-31990.html" },
];
