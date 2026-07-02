import { Movie, Theater, SnackItem } from './types';

export const INITIAL_MOVIES: Movie[] = [
  {
    id: 'pushpa-2',
    title: 'Pushpa 2: The Rule',
    rating: 9.5,
    genre: 'Action • Drama',
    format: 'IMAX 2D',
    duration: '2h 45m',
    tag: 'Trending #1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdjbvY5w7QVD358cWXc_IlGOuK5MPIw6ubKxh-nr78v1ASuyR98S4qPqEIRsFKjlEQOF5fp7pa-BK0VdDi_qEnRbpKameU8Ip67SNFhXevBWQOp9EOykkhkRtooOEDoQXIePmeEuYAE_McrjrnF4qsb9aPf4e_kAgQjQcZ1QUFalCpJfSBxZ4vVKTcObit83rMFzuNtscdjne1VGlnWuzdLUv_jsARS5rR4sPAaSUjdC-h3tWK2Vveog',
    comingSoon: false,
    releaseDate: '15 Dec 2024',
    synopsis: 'Pushpa Raj rules the red sandalwood smuggling empire while battling physical and emotional wars from law enforcement and personal rivals in an explosive story of triumph.'
  },
  {
    id: 'salaar',
    title: 'Salaar: Part 1',
    rating: 9.1,
    genre: 'Action • Thriller',
    format: 'IMAX 2D',
    duration: '3h 02m',
    tag: 'Mega Blockbuster',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDP6De5HKxuINRRkvuf_UtC830hebWsF7_pC_iSXChA1JxJuYHDtZhLEFGB_QTrLGN0G5szT5lWJnqjf7Ho9jZ_mZadA6ykfxy84oN4k3DE0_F9MI6btGf9rnx3CJIVueYIjmkorwjkfR8SHzgOsBDmQNyVmpN6F3CxyiZSySt2un1BMJLOQ08g8hAJUqwJTC5wv2a7ePDM4lzqT9L0QBt6yVc-rIHgFsO-aOb32cOaJIGtjQMz5CIlGg',
    comingSoon: false,
    releaseDate: '22 Dec 2023',
    synopsis: 'A gang leader makes a promise to a dying friend and takes on other criminal gangs in a dark, high-octane city of Khansaar.'
  },
  {
    id: 'leo',
    title: 'Leo',
    rating: 9.2,
    genre: 'Action • Thriller',
    format: 'IMAX 2D',
    duration: '2h 44m',
    tag: 'Popular',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9SR7P146ixgqsJ-7EPFepTPRK_uBILDuXcddMfr6RU0-TU6isRGjw-BeMWFTJbWDUi5TtS2f03qFRqm4j-dcUI2qi6cc_jINZtJQkc0w9vZHrBS5HPe-AwNZ_aEztF3y_WtNOmbsNNhdHVCCc0LiqY6Yrk66iyEUjqZBYizUONMqfo08-VohsvH7QDiY_Ti_Y_j7xTQoI9x0DEh__NCqjpEVAwGdnzqRbKEXz6Il6uVh_2OGUtd25gA',
    comingSoon: false,
    releaseDate: '19 Oct 2023',
    synopsis: 'A mild-mannered cafe owner becomes a local hero, triggering ghosts of his past who are convinced he is a ruthless gangster.'
  },
  {
    id: 'last-act',
    title: 'The Last Act',
    rating: 8.7,
    genre: 'Drama • Mystery',
    format: '2D',
    duration: '2h 10m',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUtIuekTI7r3dT6_Cmkto1U33v7wgENP2GTGr5gdtE7eXq6C1W47ScTjw0Vh918mf7jh_JL3ORa1WNNTXmrq82skEU5g_H9CDlkwIeuCadXQhGRqCO_fVjDSFTcgv_s4ZPJJRThLSy46qrr62byqas-Op2LfNYEzYSTQUX-0zrazw0_cmMhSj2b76-CzudzTVOs0IerYdgU8oO8_cLwyVrkuISKHUDsKUxsDH4w_e7SFqNhNZeKtfCaA',
    comingSoon: false,
    releaseDate: '14 Oct 2024',
    synopsis: 'An emotional drama exploring the lives of stage artists and theater actors as they prepare for a production that holds secret answers to a decades-old mystery.'
  },
  {
    id: 'stellar-edge',
    title: 'Stellar Edge',
    rating: 9.0,
    genre: 'Sci-Fi • Adventure',
    format: 'IMAX 3D',
    duration: '2h 50m',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf4eiR_ovZnT4JIS9AgYFpdplREqwClqg6m9Ib7rFsADz_nrlmsqCioRjYKq8B4ZhwTAd9M7fQ1I1dKRz_y6q5dFsyf6gczv6rLXF3mv37-IJFG8161DRz1zo2P_KdgYS2-2kisW-1wP4zX4ayIMKM6K_2OwH7MWIPRW_r-jP8LAAGs3Gyh9TD10Ep0fudgpOGTFDh7KYWOZSxa09qwYtvnNJfg64GnNLIObMO-PMgbfvRSuf7B7JB6Q',
    comingSoon: false,
    releaseDate: '30 Sep 2024',
    synopsis: 'A team of explorers travel beyond the known boundaries of human spaceflight to retrieve quantum coordinates that could save humanity.'
  },
  {
    id: 'midnight-run',
    title: 'Midnight Run',
    rating: 0,
    genre: 'Suspense • Thriller',
    format: '2D',
    duration: '1h 55m',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApvfhwx3Xyiehbk5Eu88GBcTJ6yuK2fBy6WChNNx0M6Wmj-nFFOjZHAZLTQ07NE4cWJWsWXr8HGNWQFV7gHv3Hp9GTT3H0CY3eFAInIjlsvnZ9-9_4s9AJh8bgwv1-LepKRUX1EkrQLe4-LpdDNKT0sJC0xTwwbxDyeL2HRyAkIcv9vB8UcMoKqeUuRhOaXsdg_z7IeIorZ5u97TOTZ8qylBw2paT6RwK366abCrwB35S1aPlE2uc3nA',
    comingSoon: true,
    releaseDate: 'Nov 15',
    synopsis: 'When a critical system fails in a deep transit lab, a lone researcher must race against time through pitch-black tunnels, pursued by shadows.'
  },
  {
    id: 'happy-days',
    title: 'Happy Days',
    rating: 0,
    genre: 'Comedy • Romance',
    format: '2D',
    duration: '2h 15m',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBE-AuSjDVZmrFaiUJvDFdYjJL4RRshHZ7-5f0KnhxBLUtqZIz8oxZlBs_cxtLC2M4smMPqKA2-Pwcw6lx0H8KzwRKeSc51YV1gOuF_yjut0M7xAdgnmnBebkMigHum_lHpW8FMsWDphfZl3W5R_diL9Cv4pb4HfOxRMLdqJX4iP1OfwcXkCBcezRWwNqDKbvKoLMT8Jo65p_y46OubU3i--HL5xaERgALbO2vCJyQnGRr4e0Nft5dmIQ',
    comingSoon: true,
    releaseDate: 'Nov 24',
    synopsis: 'An upbeat coming-of-age story of college roommates navigating the funniest, most chaotic years of friendships, dreams, and early careers.'
  },
  {
    id: 'concrete-jungle',
    title: 'Concrete Jungle',
    rating: 0,
    genre: 'Crime • Noir',
    format: '2D',
    duration: '2h 20m',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATycK_MzmuA8FPLr6cpGGyZb824TEYIlg87VC_dVW5-Kk34Nn6nZzw3RK3GmhghWhbA60cW4cgLdsMvRzlLs0taANLTwK5kJQNQqcaAHhsvVOnpPb4Vt4xVlvHjWVnx8bF8Z2RX_GdpMrP7LDETjKS-Cq0xmL0gFyz21b9xHpMv6v9NYF76P2jBJj_St_TK9jBh6WM1EZQrYtdVWGmsgrTlLNL9H5bZyX1GThTk7yVMdfeWp8wkZd6Dg',
    comingSoon: true,
    releaseDate: 'Dec 05',
    synopsis: 'A hard-boiled detective uncovers layers of administrative fraud under a rain-slicked city lit by glowing high-contrast billboard signs.'
  },
  {
    id: 'kalki',
    title: 'Kalki 2898 AD',
    rating: 9.6,
    genre: 'Sci-Fi • Mythological',
    format: 'IMAX 3D',
    duration: '3h 01m',
    tag: 'Trending #2',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600',
    comingSoon: false,
    releaseDate: '27 Jun 2024',
    synopsis: 'A modern avatar of Vishnu, a mythical hero, battles a dark empire in a futuristic city, spanning centuries in an epic battle of survival.'
  },
  {
    id: 'devara',
    title: 'Devara: Part 1',
    rating: 9.3,
    genre: 'Action • Drama',
    format: '2D / 3D',
    duration: '2h 58m',
    tag: 'Mass Blockbuster',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600',
    comingSoon: false,
    releaseDate: '27 Sep 2024',
    synopsis: 'A coastal warrior fights ruthlessly against weapon smugglers to secure his homeland, leading to a legendary saga of power and honor.'
  }
];

export const INITIAL_THEATERS: Theater[] = [
  {
    id: 'pvr-next',
    name: 'PVR Next Galleria',
    location: 'Punjagutta',
    distance: '1.2 km away',
    isPopular: true,
    showtimes: [
      { id: 'p1', time: '10:30 AM', status: 'available', price: 350 },
      { id: 'p2', time: '01:45 PM', status: 'filling_fast', price: 350 },
      { id: 'p3', time: '05:00 PM', status: 'available', price: 350 },
      { id: 'p4', time: '09:30 PM', status: 'sold_out', price: 350 }
    ]
  },
  {
    id: 'amb-cinemas',
    name: 'AMB Cinemas',
    location: 'Gachibowli',
    distance: '8.4 km away',
    showtimes: [
      { id: 'a1', time: '11:00 AM', status: 'filling_fast', price: 350 },
      { id: 'a2', time: '02:30 PM', status: 'filling_fast', price: 350 },
      { id: 'a3', time: '06:15 PM', status: 'available', price: 350 },
      { id: 'a4', time: '07:30 PM', status: 'available', price: 350 }
    ]
  },
  {
    id: 'prasads-imax',
    name: 'Prasads IMAX',
    location: 'Necklace Road',
    distance: '3.1 km away',
    tags: ['IMAX 4K'],
    showtimes: [
      { id: 'pr1', time: '08:00 AM', status: 'sold_out', price: 350 },
      { id: 'pr2', time: '11:30 AM', status: 'filling_fast', price: 350 },
      { id: 'pr3', time: '03:00 PM', status: 'filling_fast', price: 350 }
    ]
  },
  {
    id: 'inox-gvk',
    name: 'INOX GVK One',
    location: 'Banjara Hills',
    distance: '0.8 km away',
    showtimes: [
      { id: 'i1', time: '10:00 AM', status: 'available', price: 350 },
      { id: 'i2', time: '01:30 PM', status: 'available', price: 350 }
    ]
  },
  {
    id: 'asian-lakshman',
    name: 'Asian Lakshman',
    location: 'Malkajgiri',
    distance: '12.0 km away',
    showtimes: [
      { id: 'al1', time: '02:15 PM', status: 'available', price: 350 },
      { id: 'al2', time: '06:00 PM', status: 'available', price: 350 },
      { id: 'al3', time: '09:45 PM', status: 'filling_fast', price: 350 }
    ]
  },
  {
    id: 'pvr-irrum-manzil',
    name: 'PVR Irrum Manzil',
    location: 'Khairatabad',
    distance: '2.5 km away',
    showtimes: [
      { id: 'pim1', time: '11:15 AM', status: 'available', price: 350 },
      { id: 'pim2', time: '02:45 PM', status: 'filling_fast', price: 350 },
      { id: 'pim3', time: '06:30 PM', status: 'available', price: 350 },
      { id: 'pim4', time: '10:00 PM', status: 'available', price: 350 }
    ]
  },
  {
    id: 'platinum-cinemas',
    name: 'Platinum Cinemas',
    location: 'Gachibowli',
    distance: '9.0 km away',
    isPopular: true,
    showtimes: [
      { id: 'plat1', time: '12:00 PM', status: 'available', price: 350 },
      { id: 'plat2', time: '03:30 PM', status: 'filling_fast', price: 350 },
      { id: 'plat3', time: '07:15 PM', status: 'available', price: 350 },
      { id: 'plat4', time: '10:45 PM', status: 'available', price: 350 }
    ]
  },
  {
    id: 'cinepolis-mantra',
    name: 'Cinepolis Mantra Mall',
    location: 'Attapur',
    distance: '7.8 km away',
    showtimes: [
      { id: 'cine1', time: '10:45 AM', status: 'available', price: 350 },
      { id: 'cine2', time: '01:50 PM', status: 'available', price: 350 },
      { id: 'cine3', time: '05:15 PM', status: 'filling_fast', price: 350 },
      { id: 'cine4', time: '08:45 PM', status: 'available', price: 350 }
    ]
  }
];

export const INITIAL_SNACKS: SnackItem[] = [
  {
    id: 'weekly-special',
    name: 'Mega Movie Combo Pack',
    category: 'Combos',
    price: 749,
    originalPrice: 999,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb8rO5ifxyPkrddZmiwfWDgwsdhWFxqH2epU5xjOTM8ov0-qH6aBOxcIyCbX9BrdbK7e3u5X60jeRAH70BOJNPnm_ZPM1_l2ZFKmLT4YXvM13PVaIX-gXAwiwgIygyBg-apCZPXBt_eClVN3W4uJcceU6krosIbQlalVFs14g3zutGu5zN0_cVHBqbiPQVMG8J_qM6tDuTdIfTQNTzUbA_xEFxUfWFxSSGncb4tWOuQ6pSxz4MEjntcg',
    description: 'A cinematic large tub of buttered popcorn next to two tall chilled glasses of dark soda and a tray of golden nachos with melted cheese.',
    isSpecial: true
  },
  {
    id: 'cheese-popcorn',
    name: 'Cheese Popcorn (Large)',
    category: 'Popcorn',
    price: 280,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBND4DrtJhjEM1QTYgVrX2JWV__Q_Xg-zp6jRobxOQLC3IdEX3aJqaHEEhGxvtLCMThsdMTJSLanW-owgXkcySv2ks7xj9FlR8uicoyojJGxmo_ESIm7lkizmstAkIELfOOzJB2xRgZT-DuBELmiM_0PQCgRrry95QuvPFOF6AWYHcmk4o93XVB4Ioa1pgGKkIqh3_E4DqqbG71ZfvBvEpK94n2uKWEnsvGW4Tyz-a3TsNfxkFEY1xcWQ',
    description: 'Freshly popped warm kernels coated in a rich, vibrant cheddar seasoning glowing under amber lights.'
  },
  {
    id: 'caramel-popcorn',
    name: 'Caramel Popcorn',
    category: 'Popcorn',
    price: 260,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPj8aG3H4a9lPanhvjAja5WRhTOskkVk7gwMBwf0-DT9v0eSq7Z118emmP_WMiamIQaZozaOzIGvhDNJp5ysZQM1La6kIMTCI1BkEdt2_LoQhM8NDs0cKyHvL57BFAeDp9vEX2fg6rra21N52rik7EXCwRFa7nhzgyNCRheWF7cMkXQ1YMp-hVJn7yUFu3p7gG7Fz30JOOCVHbjuLK6kds77jYco0oy3c86j2TebqCamSbFCH-ClWCCg',
    description: 'Crisp popped kernels coated in rich, glossy dark sugar caramel glaze.'
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'Sides',
    price: 190,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQuQR7p_NKO-RSefSr5vPn7xn9arFUw-7aiaVPTrAGv-qm1n7H_hRSx4e6Idm--igoeI4bSZF_RFD3MvwNiKmJtGXQ5SrVVIKQQrPXgqc4ZKNhHMTFxpyV4K1XfjvC7bpTPjVW4liu1qRVqfgMkl6JpuV-7QAsVkyRyEm4eND23FesHVR8M8loV_qjKSb6j8DGLxJ0SrnODhp1cFqcS65f7N-4USsziX5Wv3ZLBrf8F7m3bn0A6bIHsg',
    description: 'Golden fries dusted with red chili flakes and peri peri spices, with a side of creamy white dip.'
  },
  {
    id: 'chilled-pepsi',
    name: 'Chilled Pepsi',
    category: 'Beverages',
    price: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhn2wcGtH4h4M65vwWtT7RwFD8D9oOMAiViqm-ycvyY4tNtp0Qi55HiPzuI9gwG55y_zIlSw7LKN_2cs81VMIpiOhkZziHUTaMZ-Qdqf0_z_y1gQNh3kivwn1vOxAQa17F_AjeJd7m2gxoEwCK8hYC3KRaSNblyv-6YWDB0d7rMo1d74fVdkX8vOYySxG_9nsoXYXOxyNH7Gf6vYdvjYOOW1f0H0uVKrUASMd7LYha8psqGRtfa-Jp-Q',
    description: 'Ice-cold carbonated refreshing Pepsi with ice cubes in a tall theater cup.'
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'Beverages',
    price: 210,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiO0CvC3exnpc5kBzhKcu5yLMt3IQedouUAZ5TI9h2iHbb4ObPzxGlS0g-wHZ8iKJU5PM5ndzATZQ51nuI7WtsGBhqWqWLrpW5228qTTIcLe8G8lBlPEV6oW6fBeqY_DzGdbeEGoMGMbmdR1gsfgd-QGvqq1HvSsCs0mKD5Karz0PR5qDhl1tAHIt9PF3RX2na817PCzpnfDAMPMnkTitnRBGpSdNTuz-LyluTcGg-YzR2WQwJnKhDDA',
    description: 'Creamy dark coffee topped with chocolate sauce in a transparent dome lid cup.'
  },
  {
    id: 'fresh-lime',
    name: 'Fresh Lime Soda',
    category: 'Beverages',
    price: 110,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD4j9cyZlk2LX7rBgTZ7Z-SEOIhDf9m4Mv5V1nPkLHjr99fIlzbLdQUoNAZOa_WjaVZlXdcaobLljdwpbnNkU9M7YXlABM_gfwobLupdrhlj9Hir70TsWG7nWzgMYQuv13H6KlZHI-hD8j2gpSqvDwNjvzreOF9hroEiOsqdlN16aVmI9TU7bSteAei4kkgkbFkHup8GMZ7RA2w2AzJGN5ae-zXxoa77tbRfzvDL4lRJjcEtZ4iJQjPw',
    description: 'Zesty glass of fresh lime carbonation with mint leaves and crisp ice blocks.'
  },
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    category: 'Sides',
    price: 240,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFMLO22IDx75iBCfeGfFmIL0cHANqUH4WMD6UgRnZMviJ9MySJtIardnln0xr1JBv4MMMs5uURPbeN1IYqny0QrVRavVRHkup_I74R5pq-6lbmbrAwWZDyxiPvROEupNnRl5qb4i5pVNTNWF-_oX0ipFcZ_L31-TojMMG0mJE914zoKncl410GKWsyfd_qHYj697wUEub5Y3D7J5zTmiP5FmjK4FXOrIj0Y-iAO2T8DiXrj5exLk4Gug',
    description: 'Grilled chicken patty with melting cheese slice, fresh lettuce and rich mayonnaise sauce.'
  },
  {
    id: 'veg-combo',
    name: 'Veg Combo',
    category: 'Combos',
    price: 420,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgvkZqM-5osLE8ZxCY6BKtcdp_iZbo00HCeS0db8Xl63INu3Dk0yXq_oU6dOOiul1YuVWbibUfHUohe02WhOrc_CMilNPL8Hyrxf_gAuY1jSMZ_S2u2j7QwlOtni-a7w6AnTU5cq03INlLKonvqyT-JbD02UQg2nOsNaJAFIOau3YUkrDOvrd3M2Gr6bHbO9YOQnjmrPSxggrJtAsGU39WqKkusp99bpCkMDHwEp3Yw-GCsNJF_9qZNA',
    description: 'Perfect meal combo featuring crisp veggie patty burger, portion of salted fries and orange juice.'
  },
  {
    id: 'loaded-nachos',
    name: 'Loaded Nachos',
    category: 'Nachos',
    price: 220,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC4cE4_4VBP3_bhl15pPb_B8S3PRla2G7lyBGH8n4BZALuXh9vd9HArftusPjssB1fLoLTP4h8w3QUwduPrtqiVyLhYiF3MhVZ6dpKj_vs3TuDFjZQWK1amigIbSwvdJWnkW9u86mx0kh4ZAxJlyADCSkH6bshOu882K3VtJ_L5SjNY5_2wxJtgtLnidCo92MhXXLN_MSiAzq6XceG6qFMetksHLuApKnbX9MZDAsax92Twd0pgF154g',
    description: 'Salted crunchy corn tortilla chips topped with sliced jalapeños and warm cheddar cheese sauce dip.'
  },
  {
    id: 'classic-hotdog',
    name: 'Classic Hot Dog',
    category: 'Sides',
    price: 180,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR8VjEkkgmMStpv0FWp-0LdCZtAUDzm6vrG512zGDwd73_CVDZ5yxYNCbpkMTjPk1KLthXpFvm7_B4kfHH3zANW6FCCChBxRwPonyhdG1mICv1GUdk0lLtRbaIZmgHMy3-GG18WdYcN_xQjfh-i2fjA-tyfPT3ZY09upXXH4iNm57KQI5qQ2SYeTZJJH7jyZp41W1WETo_NaRt_h0sZMoZpcLDyMU5rHOYTY6AaMQrIOJ9iwW5OtQSWg',
    description: 'Hot steamed premium sausage nestled inside a soft warm bun with mustard and tomato ketchup swirl.'
  },
  {
    id: 'spicy-tacos',
    name: 'Spicy Tacos',
    category: 'Sides',
    price: 310,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACoIhvS0wJJwPrjHE80SDJ_SHV_HpFKqE36KAqKpKmUXQyfJDYu0pIQ4hCBpoh1-17C2mO9hUzMBlKN7k38I7xpW5vT1f3yXV4Oe30uBTTwmilL_0RmfizNUfP7HQI-Q-ktbqOh23LRbvDXFyds1MIp4YUAHQkuGHBHbm5xX7Dan5fXbY8iwC6xYVwRNPS2gptYqJtPnfTHBOw8Vrr0YGP_dV9r7_ORQtf5pyRshnLj0LtNNMk39wYBQ',
    description: 'Crisp corn shells loaded with spiced proteins, fresh shredded lettuce, onions and salsa.'
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    category: 'Sides',
    price: 150,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQkXGM3GNSWEvOIjciQC_K_zOb9xzWwSleaLOHTi2MUZ9ROGFKmi-HiD2e5cTOhIbQbEsZpLbzbMW3U3XZtDzWDp2O0C8S7-jjmwI6kDK57eV8y7wtHIj-_SHpQceE8ugOEXCDLQd6pJkEnUgGgASGcvhN6cSBjLinMoQ9yJB4g0G4sQ0Rv81x7gb2wY1afHQj84BbS-dSUA5osuPwd8gzBteQ6QM5nGtV6IB1GKdlIJj0r9A1etd_Q',
    description: 'Crisp breaded deep-fried onion rings served hot with a side of tasty ranch dip.'
  },
  {
    id: 'vanilla-shake',
    name: 'Vanilla Shake',
    category: 'Beverages',
    price: 220,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZa-7yl_eCAOljt7rch4412mqH5J4G3J6fkQ_yuztYYKklqBjYOcJbHiH-lYANMeXElWeRDoEZyvLhiqbvSquIURStu5xYYIAYG73nW2midS9Ymj8doY5Or_xMeHylWGJ1FpdauVFdsKFRkrH0E113E4sX1JKxebemim1XSg_eTBhX8XW_dykp1lmZiFLbuKKz1wpYZX0gXPWPm61XcR--5JO6Osdj4sNIw2fJ6rgJ1ngVrjy9Hv_NKw',
    description: 'Smooth, creamy traditional vanilla shake topped with whipped cream swirl and cherry.'
  },
  {
    id: 'pepperoni-slice',
    name: 'Pepperoni Slice',
    category: 'Sides',
    price: 170,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVZKJgCGCPdsFZhuctO-EkIBJZUe6iqBdODSmXZVug3ttGuqTzKQdvjNwyASaStpZljSUvm721u7d8nk_UxlaCoH14zcNstFu20PxJr4D1WA1Nlt4SbYJ5ukJoNCVe8JRaUazSvTyhvlR9-_kOvL2AAH3o9L9Sw0TTQ7m8R_iNwzNjurgQSN_nYX12lCUCeM7olLatz1eA8VV-4S7h57rxzuPuk1cOyshkSTwZ96YAXhR2GdKFPHMn1w',
    description: 'Huge slice of hand-tossed pizza loaded with savory cheese and hot pepperoni slices.'
  },
  {
    id: 'choco-brownie',
    name: 'Choco Brownie',
    category: 'Sides',
    price: 140,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3v_qHy1HAMwH503Ipcr0C4vGWGVCODzb7Jj5iKCkVYnJLfo3hdxIo8YooACLUC75vhlojzzhnicUESnWFdwSCZAUV1QgL5FCNlurPqNO9EVF68W8uJ0Is9fkH_KEb2RV6WAMAJw5U3BFuSJHn_-ALIXgGm-YjDanBEdodTxHCApsMd_m9xDdVeuFSowHlHmI7uLXk9O_-aXvAKfx4CR6kxMSoHdOh2JgMjCT0i4FkCDibmMof3vMhqQ',
    description: 'Warm fudgy dark chocolate brownie drizzled with hot rich chocolate fudge syrup.'
  },
  {
    id: 'spring-water',
    name: 'Spring Water',
    category: 'Beverages',
    price: 60,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCF0mucpSyA6jquo8llLtwg7_aqP53b8seX1Q86mdi9mBT1ZMzKnyDm-WxFXeWTWk-HZd4cIVyGssjnIU2OjfOIFJpZQmUGxjQjZOmmdn_yaP74wP1fUUEohj8vi_M48KWp-ip1bmt2MV9AtjWKGiKGA_pixngYOTlUlxfdRp5JSxV8Z_pls59mprojU4Kzt8w1d7JaZCcw5qNB1LUue7SVqBFIW1d3Emqy53N2FeyURih4SiMXYTeIpQ',
    description: 'Pure, chilled premium mountain spring water bottle covered in condensation droplets.'
  },
  {
    id: 'chicken-strips',
    name: 'Chicken Strips',
    category: 'Sides',
    price: 280,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCE4zbgD4Q1Ne5ao4C10ivB0ldftP5B-LB4qwDIHlZoKAgwwT1ADJoqN9P2uVM8VsiXlN3TacaLOyA8SL5wtQ-klqQYs5IuVDDcDY6HnQqkRw0LFEBS8sJ7xESGHwmSuNxAqSryJvTEEEJCARLP8IWiUM-BLrXcHu8L76MGYeLcI5pa26rX96f4c5Et9HBjV3RcZOdyXKzQDc7an-RNs4XamA2Xu7-tEk4vp85_uQhetsRFlesVWD-mug',
    description: 'Four crispy tender breaded chicken strips served hot with zesty honey mustard cup.'
  },
  {
    id: 'choco-gems',
    name: 'Choco Gems Box',
    category: 'Sides',
    price: 90,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuYpE6wprqrgtN9BaIQPzhovvTaPOazgDTLCU4MCwlxtKXyKznSBs_PLYSC7vIiyroZXuVvLWa-RkxUVTq5f1YAhgNlVWkxYvoL0v-qzV3A6C9qAAkhU4k3gFpGHy4chkC9kuJxadIK_30SozByzhahWqJJ1n_EqFpAZE6iOcn2XOL6CiNuwNpb-jEsEKj6aesKHN14R2bRX8jajN7imBMXjghqRRBA5kI_lu-tzSNMeJyYFS4c43Lhg',
    description: 'A pocket-sized box filled with classic multi-colored sugar shell chocolate gems.'
  },
  {
    id: 'roasted-nuts',
    name: 'Roasted Nuts',
    category: 'Sides',
    price: 350,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSOQHdhxZ2Eb6naKrG7Zzibc6Sj5j6j8i2UEdT6hYFgtA3rVvXav-efvl7fm_7ok81J_1BU4svk_hBXdZJlwK0OzoYHcIv5I3mlX48jsp3DkycEeJA_Kmr25frjpg3eGC7NygHpxWbPywFhF8n-KgNM5IuIS4ebDg55prETXubbCNBunzQK0p3XLcYuyu9jVoL3EGsQftKfa8hEYPkSy25P-dWbcC81TRCvyAhAQ8XKTvJWVko3tkdWA',
    description: 'A premium golden box filled with hot salted roasted cashews and almonds.'
  }
];
