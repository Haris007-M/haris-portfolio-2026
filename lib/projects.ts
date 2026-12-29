export type Featured = {
  title: string
  kind: string
  description: string
  href: string
  image: string
  /** For the narrower hero card, when `image` has text at the sides that would be cut off. */
  heroImage?: string
  /** Phone screenshot, shown on small screens. */
  phone: string
  alt: string
  /** Shows the 3D label on the card. */
  is3D?: boolean
}

export type Section = {
  id: string
  title: string
  intro: string
  /** The first project is on top of the stack. */
  projects: Featured[]
}

export const SECTIONS: Section[] = [
  {
    id: "3d-websites",
    title: "3D websites",
    intro: "Scenes and products that move as you scroll, drag and explore.",
    projects: [
      {
        title: "soomoo 3D",
        kind: "Fashion launch site",
        description: "Jackets float, open and split into layers as you scroll through the scene.",
        href: "https://soomoo-3d-website.vercel.app/",
        image: "/work/soomoo-3d-hero.jpg",
        heroImage: "/work/soomoo-3d.jpg",
        phone: "/work/phone/soomoo-3d.jpg",
        alt: "Olive bomber jacket floating in a sunlit 3D room",
        is3D: true,
      },
      {
        title: "soomoo Store",
        kind: "Fashion store",
        description: "Outerwear shop with a spinning lineup. Turn the models, then buy the look at the front.",
        href: "https://soomoo.vercel.app/",
        image: "/work/soomoo-look.jpg",
        phone: "/work/phone/soomoo-look.jpg",
        alt: "soomoo Try the Look section with three models in a rotating lineup",
        is3D: true,
      },
      {
        title: "LuxeState",
        kind: "Real estate website",
        description: "Property site where a tower rises through the headline, with listings to search and filter.",
        href: "https://3d-realstate-website.vercel.app/",
        image: "/work/luxestate.jpg",
        phone: "/work/phone/luxestate.jpg",
        alt: "LuxeState home page with a tall apartment tower in front of the headline Build Your Future",
        is3D: true,
      },
    ],
  },
  {
    id: "web-apps",
    title: "Web applications",
    intro: "Systems with logins, data and daily work behind them.",
    projects: [
      {
        title: "FitCore GYM",
        kind: "Gym automation system",
        description: "Memberships, payments, attendance and QR check-in, with a portal for members.",
        href: "https://gym-automation-system.vercel.app/",
        image: "/work/fitcore.jpg",
        phone: "/work/phone/fitcore.jpg",
        alt: "FitCore GYM home page with the headline Unleash your potential",
      },
      {
        title: "LexDesk",
        kind: "Law practice management",
        description: "Cases, hearing dates, documents, time and invoices for law firms, in English and Urdu.",
        href: "https://updated-lawmanagmentsystem.vercel.app/",
        image: "/work/lexdesk.jpg",
        phone: "/work/phone/lexdesk.jpg",
        alt: "LexDesk home page with a cause list dashboard",
      },
      {
        title: "Review Cards",
        kind: "Admin dashboard",
        description: "Admin tool for managing NFC and QR cards that link to Google reviews.",
        href: "https://qr-nfc-google-review-cards.vercel.app/",
        image: "/work/review-cards-form.jpg",
        phone: "/work/phone/review-cards.jpg",
        alt: "Review Cards admin sign-in form",
      },
      {
        title: "Trading CRM",
        kind: "CRM for trading",
        description: "Forex trading CRM with separate client and admin portals, interactive graphs and data views.",
        href: "https://trading-crm-six.vercel.app/auth/login",
        image: "/work/trading-crm-light.jpg",
        phone: "/work/phone/trading-crm.jpg",
        alt: "Trading CRM sign-in page beside a bull and bear illustration",
      },
    ],
  },
  {
    id: "websites",
    title: "Websites",
    intro: "Stores, company sites and trading brands.",
    projects: [
      {
        title: "COVR",
        kind: "Restaurant platform",
        description: "Product site for a restaurant system that brings WhatsApp orders, kitchen, till and stock together.",
        href: "https://hicovr.com/",
        image: "/work/covr.jpg",
        phone: "/work/phone/covr.jpg",
        alt: "COVR home page with the headline The operating system modern hospitality has been missing",
      },
      {
        title: "Nexaura Lab",
        kind: "Software company",
        description: "Company site for a CRM and trading software provider, with a moving wall of product screens.",
        href: "https://www.nexauralab.com/",
        image: "/work/nexaura.jpg",
        phone: "/work/phone/nexaura.jpg",
        alt: "Nexaura Lab home page with the headline Technology Built, Ready To Scale",
      },
      {
        title: "NACosmetics",
        kind: "Skincare store",
        description: "Korean skincare shop with a 3D product carousel you drag to spin through the shelf.",
        href: "https://nac-silk.vercel.app/",
        image: "/work/nac-hero.jpg",
        phone: "/work/phone/nac.jpg",
        alt: "NACosmetics home page with the headline Glass skin, made simple",
      },
      {
        title: "Fizmo FX",
        kind: "Forex website",
        description: "Broker site template with a dark, space-themed look and a clear path to opening an account.",
        href: "https://fizmo-template.vercel.app/",
        image: "/work/fizmo.jpg",
        phone: "/work/phone/fizmo.jpg",
        alt: "Fizmo FX Markets home page on a dark purple background",
      },
    ],
  },
]

/** Hero order: the first is in the centre, then right, left, right, left and so on. */
export const HERO = [
  "soomoo 3D",
  "FitCore GYM",
  "COVR",
  "soomoo Store",
  "NACosmetics",
  "LexDesk",
  "Nexaura Lab",
  "Trading CRM",
  "Fizmo FX",
].flatMap((title) => SECTIONS.flatMap((section) => section.projects).filter((project) => project.title === title))

/** The first six show straight away; the rest open with "Show all". */
export const MORE_WORK: { title: string; kind: string; href: string; image: string }[] = [
  { title: "Prime Security", kind: "Security Company", href: "https://www.primesecuritys.co.uk/", image: "/work/more/primesecuritys-co-uk.jpg" },
  { title: "VexaMarkets", kind: "Broker Website", href: "https://www.vexamarkets.com/", image: "/work/more/vexamarkets-com.jpg" },
  { title: "ItsAmir", kind: "Personal Website", href: "https://itsamir.vercel.app/", image: "/work/more/itsamir.jpg" },
  { title: "Tiger Capital FX", kind: "Forex Website", href: "https://tiger-capital-fx.vercel.app/", image: "/work/more/tiger-capital-fx.jpg" },
  { title: "Pipsio Global", kind: "Forex Website", href: "https://www.pipsioglobal.com/", image: "/work/more/pipsioglobal-com.jpg" },
  { title: "Confiance Capital Markets", kind: "Financial Website", href: "https://confiance-capital-markets.vercel.app/", image: "/work/more/confiance-capital-markets.jpg" },
  { title: "ACCAM FX", kind: "Forex Website", href: "https://demo-accamfx.vercel.app/", image: "/work/more/demo-accamfx.jpg" },
  { title: "BlueVox", kind: "Trading Platform", href: "https://copy-bluevox.vercel.app/", image: "/work/more/copy-bluevox.jpg" },
  { title: "STW Markets", kind: "Forex Website", href: "https://demo-stw-markets.vercel.app/", image: "/work/more/demo-stw-markets.jpg" },
  { title: "Smart Markets FX", kind: "Trading Website", href: "https://smart-markets-fx.vercel.app/", image: "/work/more/smart-markets-fx.jpg" },
  { title: "FXGO", kind: "Forex Platform", href: "https://fxgo-beta.vercel.app/", image: "/work/more/fxgo-beta.jpg" },
  { title: "MFX Trades", kind: "Trading Platform", href: "https://www.mfxtrades.com/", image: "/work/more/mfxtrades-com.jpg" },
  { title: "Majesty Forex", kind: "Forex Website", href: "https://majestyforex.vercel.app/", image: "/work/more/majestyforex.jpg" },
  { title: "MYGXG Trading", kind: "Trading Platform", href: "https://mygxg-trading.vercel.app/", image: "/work/more/mygxg-trading.jpg" },
  { title: "Aadinath Capital", kind: "Capital Markets", href: "https://aadinath-capital.vercel.app/", image: "/work/more/aadinath-capital.jpg" },
  { title: "Rumza FX Markets", kind: "Forex Website", href: "https://rumza-fx-markets.vercel.app/", image: "/work/more/rumza-fx-markets.jpg" },
  { title: "GXG Trading", kind: "Trading Platform", href: "https://gxg-trading.vercel.app/", image: "/work/more/gxg-trading.jpg" },
  { title: "MGlobal", kind: "Financial Website", href: "https://m-global.vercel.app/", image: "/work/more/m-global.jpg" },
  { title: "Quantix Markets", kind: "Trading Website", href: "https://quantix-markets.vercel.app/", image: "/work/more/quantix-markets.jpg" },
  { title: "TradesFX Pro", kind: "Forex Website", href: "https://tradesfxpro.vercel.app/", image: "/work/more/tradesfxpro.jpg" },
  { title: "Marketing", kind: "Digital Marketing", href: "https://marketing-six-puce.vercel.app/", image: "/work/more/marketing-six-puce.jpg" },
  { title: "London Wales", kind: "Corporate Website", href: "https://london-wales.vercel.app/", image: "/work/more/london-wales.jpg" },
  { title: "New Template 03", kind: "Website Template", href: "https://new-template-03.vercel.app/", image: "/work/more/new-template-03.jpg" },
  { title: "GXGFX Trading", kind: "Trading Website", href: "https://gxgfx-trading.vercel.app/", image: "/work/more/gxgfx-trading.jpg" },
  { title: "BePrime FX", kind: "Forex Platform", href: "https://beprime-fx.vercel.app/", image: "/work/more/beprime-fx.jpg" },
  { title: "CopyVolNex", kind: "Trading Platform", href: "https://copyvolnex.vercel.app/", image: "/work/more/copyvolnex.jpg" },
  { title: "BePrime FX 31AM", kind: "Forex Website", href: "https://beprime-fx-31am.vercel.app/", image: "/work/more/beprime-fx-31am.jpg" },
  { title: "GXG Pro FX", kind: "Forex Platform", href: "https://gxgprofx.com/", image: "/work/more/gxgprofx-com.jpg" },
  { title: "New Template 04", kind: "Website Template", href: "https://new-template-04.vercel.app/", image: "/work/more/new-template-04.jpg" },
  { title: "May Template", kind: "Website Template", href: "https://15-may-new-template.vercel.app/", image: "/work/more/15-may-new-template.jpg" },
  { title: "New Template 01", kind: "Website Template", href: "https://new-template-01.vercel.app/", image: "/work/more/new-template-01.jpg" },
  { title: "Template 02", kind: "Website Template", href: "https://template-02-three.vercel.app/", image: "/work/more/template-02-three.jpg" },
  { title: "Auxion FX", kind: "Forex Platform", href: "https://auxion-fx.vercel.app/", image: "/work/more/auxion-fx.jpg" },
  { title: "New Template", kind: "Website Template", href: "https://newtemplate-pied.vercel.app/", image: "/work/more/newtemplate-pied.jpg" },
  { title: "Signature Prime", kind: "Trading Platform", href: "https://signaturefxltd.vercel.app/", image: "/work/more/signaturefxltd.jpg" },
  { title: "Iqra Markets", kind: "Trading Website", href: "https://iqra-markets.vercel.app/", image: "/work/more/iqra-markets.jpg" },
  { title: "Globel MarketsFx", kind: "Forex Website", href: "https://globel-marketsfx-76.vercel.app/", image: "/work/more/globel-marketsfx-76.jpg" },
  { title: "Fury Holding", kind: "Trading Website", href: "https://furyholding-uk.vercel.app/", image: "/work/more/furyholding-uk.jpg" },
  { title: "Acanza", kind: "Website Template", href: "https://demo-website-acanza.vercel.app/", image: "/work/more/demo-website-acanza.jpg" },
  { title: "Aurelin Markets", kind: "Trading Website", href: "https://copy-pipzomarket.vercel.app/", image: "/work/more/copy-pipzomarket.jpg" },
]
