// TODO: замініть на справжній номер телефону комплексу
export const PHONE_DISPLAY = "+38 (067) 286-69-99";
export const PHONE_RAW = "+380672866999";
export const TEL_LINK = `tel:${PHONE_RAW}`;
export const VIBER_LINK = `viber://chat?number=${encodeURIComponent(PHONE_RAW)}`;

export const LAT = 50.3439059;
export const LNG = 30.1833522;

export const MAP_LINK =
  "https://www.google.com/maps/place/%D0%90%D0%BB%D1%8C%D1%82%D0%B0%D0%BD%D0%BA%D0%B8+%C2%AB%D0%93%D1%80%D0%B5%D0%B1%D0%BB%D1%8F+%D0%91%D0%BE%D0%B1%D1%80%D0%B0%C2%BB+%2FALTANKY%2F%D0%91%D0%B5%D1%81%D0%B5%D0%B4%D0%BA%D0%B8+%D0%91%D0%BE%D0%B1%D1%80%D0%B8%D1%86%D1%8F%2F/@50.3439093,30.1807773,17z/data=!4m6!3m5!1s0x40d4b56b53b7f21f:0xc26000d40859e916!8m2!3d50.3439059!4d30.1833522!16s%2Fg%2F11vptcvndc";

export const ROUTE_LINK = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`;
export const MAP_EMBED = `https://www.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`;
