const yle = (id) => `https://yle.fi/rss/t/${id}/fi`;

const localFeeds = [
  { name: "Kaleva", url: "https://kaleva.fi/feedit/rss/managed-listing/rss-uusimmat/" },
  { name: "Kaleva Oulun seutu", url: "https://kaleva.fi/feedit/rss/managed-listing/oulun-seutu/" },
  { name: "Kaleva Pohjois-Suomi", url: "https://kaleva.fi/feedit/rss/managed-listing/pohjois-suomi/" },
  { name: "Etelä-Suomen Sanomat", url: "https://www.ess.fi/feed/" },
  { name: "Keskisuomalainen", url: "https://www.ksml.fi/feed/" },
  { name: "Savon Sanomat", url: "https://www.savonsanomat.fi/feed/" },
  { name: "Karjalainen", url: "https://www.karjalainen.fi/feed/" },
  { name: "Vasabladet", url: "https://www.vasabladet.fi/feed/" },
  { name: "Suomenmaa", url: "https://www.suomenmaa.fi/feed/" },
];

module.exports = {
  tabs: [
    {
      id: "national",
      label: "Etusivu",
      feeds: [
        { name: "Yle Uutiset", url: "https://feeds.yle.fi/uutiset/v1/recent.rss?publisherIds=YLE_UUTISET" },
        { name: "Yle Pääuutiset", url: "https://feeds.yle.fi/uutiset/v1/majorHeadlines/YLE_UUTISET.rss" },
        { name: "Helsingin Sanomat", url: "https://www.hs.fi/rss/tuoreimmat.xml" },
        { name: "Ilta-Sanomat", url: "https://www.is.fi/rss/tuoreimmat.xml" },
        { name: "Iltalehti", url: "https://www.iltalehti.fi/rss/uutiset.xml" },
        { name: "Verkkouutiset", url: "https://www.verkkouutiset.fi/feed/" },
        { name: "Suomen Kuvalehti", url: "https://www.suomenkuvalehti.fi/feed/" },
        ...localFeeds,
      ],
    },
    {
      id: "uusimaa",
      label: "Uusimaa",
      feeds: [
        { name: "Yle Uusimaa", url: yle("18-147345") },
        { name: "Helsingin Sanomat", url: "https://www.hs.fi/rss/tuoreimmat.xml" },
        { name: "Hufvudstadsbladet", url: "https://www.hbl.fi/rss/" },
      ],
    },
    {
      id: "varsinais-suomi",
      label: "Varsinais-Suomi",
      feeds: [{ name: "Yle Varsinais-Suomi", url: yle("18-135507") }],
    },
    {
      id: "satakunta",
      label: "Satakunta",
      feeds: [{ name: "Yle Satakunta", url: yle("18-139772") }],
    },
    {
      id: "kanta-hame",
      label: "Kanta-Häme",
      feeds: [{ name: "Yle Kanta-Häme", url: yle("18-138727") }],
    },
    {
      id: "pirkanmaa",
      label: "Pirkanmaa",
      feeds: [{ name: "Yle Pirkanmaa", url: yle("18-146831") }],
    },
    {
      id: "paijat-hame",
      label: "Päijät-Häme",
      feeds: [
        { name: "Yle Päijät-Häme", url: yle("18-141401") },
        { name: "Etelä-Suomen Sanomat", url: "https://www.ess.fi/feed/" },
      ],
    },
    {
      id: "kymenlaakso",
      label: "Kymenlaakso",
      feeds: [{ name: "Yle Kymenlaakso", url: yle("18-131408") }],
    },
    {
      id: "etela-karjala",
      label: "Etelä-Karjala",
      feeds: [{ name: "Yle Etelä-Karjala", url: yle("18-141372") }],
    },
    {
      id: "etela-savo",
      label: "Etelä-Savo",
      feeds: [{ name: "Yle Etelä-Savo", url: yle("18-141852") }],
    },
    {
      id: "pohjois-savo",
      label: "Pohjois-Savo",
      feeds: [
        { name: "Yle Pohjois-Savo", url: yle("18-141764") },
        { name: "Savon Sanomat", url: "https://www.savonsanomat.fi/feed/" },
      ],
    },
    {
      id: "pohjois-karjala",
      label: "Pohjois-Karjala",
      feeds: [
        { name: "Yle Pohjois-Karjala", url: yle("18-141936") },
        { name: "Karjalainen", url: "https://www.karjalainen.fi/feed/" },
      ],
    },
    {
      id: "keski-suomi",
      label: "Keski-Suomi",
      feeds: [
        { name: "Yle Keski-Suomi", url: yle("18-148148") },
        { name: "Keskisuomalainen", url: "https://www.ksml.fi/feed/" },
      ],
    },
    {
      id: "etela-pohjanmaa",
      label: "Etelä-Pohjanmaa",
      feeds: [{ name: "Yle Etelä-Pohjanmaa", url: yle("18-146311") }],
    },
    {
      id: "pohjanmaa",
      label: "Pohjanmaa",
      feeds: [
        { name: "Yle Pohjanmaa", url: yle("18-148149") },
        { name: "Vasabladet", url: "https://www.vasabladet.fi/feed/" },
      ],
    },
    {
      id: "keski-pohjanmaa",
      label: "Keski-Pohjanmaa",
      feeds: [{ name: "Yle Keski-Pohjanmaa", url: yle("18-135629") }],
    },
    {
      id: "pohjois-pohjanmaa",
      label: "Pohjois-Pohjanmaa",
      feeds: [
        { name: "Yle Pohjois-Pohjanmaa", url: yle("18-148154") },
        { name: "Kaleva", url: "https://kaleva.fi/feedit/rss/managed-listing/rss-uusimmat/" },
        { name: "Kaleva Oulun seutu", url: "https://kaleva.fi/feedit/rss/managed-listing/oulun-seutu/" },
      ],
    },
    {
      id: "kainuu",
      label: "Kainuu",
      feeds: [{ name: "Yle Kainuu", url: yle("18-141399") }],
    },
    {
      id: "lappi",
      label: "Lappi",
      feeds: [{ name: "Yle Lappi", url: yle("18-148152") }],
    },
    {
      id: "ahvenanmaa",
      label: "Ahvenanmaa",
      feeds: [
        { name: "Suomenmaa", url: "https://www.suomenmaa.fi/feed/" },
        { name: "Vasabladet", url: "https://www.vasabladet.fi/feed/" },
      ],
    },
  ],
};
