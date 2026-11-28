// One place for outbound links.
// This repository publishes one market; its sibling repository publishes the other on the same engine.
export const MARKET = 'equity';
export const SITE_URLS = {
  equity: 'https://alfajr666.github.io/stock-surveillance/',
  crypto: 'https://alfajr666.github.io/crypto-survelillance/',
};
export const SOURCE_URLS = {
  equity: 'https://github.com/alfajr666/stock-surveillance',
  crypto: 'https://github.com/alfajr666/crypto-survelillance',
};
export const CASE_STUDY_URLS = {
  equity: 'https://delomite.com/work/trade-surveillance-equity-simulator/',
  crypto: 'https://delomite.com/work/trade-surveillance-crypto-simulator/',
};
export const SOURCE_URL = SOURCE_URLS[MARKET];
export const HOME_URL = 'https://delomite.com';
