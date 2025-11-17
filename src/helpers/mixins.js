export const getMenuItems = (t, currentPath) => {
  // Determine the current locale
  const locale = currentPath.startsWith("/tr") ? "tr" : "en";

  // Base paths for the items
  const basePath = locale === "tr" ? "/tr" : "/en";

  return [
    { title: t("home"), link: `${basePath}/`, icon: "pi pi-home" },
    {
      title: t("corporate"),
      link: `${basePath}/about-us`,
      icon: "pi pi-briefcase",
    },
    {
      title: t("products"),
      link: `${basePath}/products`,
      icon: "pi pi-shopping-cart",
    },
    {
      title: t("sectors"),
      link: `${basePath}/sectors`,
      icon: "pi pi-briefcase",
      children: [
        {
          title: t("militaryElectronics"),
          link: `${basePath}/military-electronics`,
        },
        { title: t("aviationIndustry"), link: `${basePath}/aviation` },
        {
          title: t("telecommunications"),
          link: `${basePath}/telecommunications`,
        },
        { title: t("spaceResearch"), link: `${basePath}/space-research` },
        { title: t("transportation"), link: `${basePath}/transportation` },
        {
          title: t("sustainableEnergy"),
          link: `${basePath}/sustainable-energy`,
        },
        { title: t("industrial"), link: `${basePath}/industrial` },
        { title: t("medical"), link: `${basePath}/medical` },
      ],
    },
    { title: t("linecard"), link: `${basePath}/linecard`, icon: "pi pi-list" },
    {
      title: t("downloads"),
      link: `${basePath}/shipments`,
      icon: "pi pi-download",
    },
    { title: t("news"), link: `${basePath}/news`, icon: "pi pi-bell" },
    {
      title: t("contact"),
      link: `${basePath}/contact`,
      icon: "pi pi-envelope",
    },
  ];
};
export const getProductsData = (t) => [
  {
    title: t("active_electronic_components_title"),
    image: t("active_electronic_components_image"),
  },
  {
    title: t("passive_electronic_components_title"),
    image: t("passive_electronic_components_image"),
  },
  {
    title: t("electronic_circuit_elements_title"),
    image: t("electronic_circuit_elements_image"),
  },
  {
    title: t("connection_elements_title"),
    image: t("connection_elements_image"),
  },
  {
    title: t("test_and_measurement_instruments_title"),
    image: t("test_and_measurement_instruments_image"),
  },
  {
    title: t("sensors_title"),
    image: t("sensors_image"),
  },
  {
    title: t("crystal_and_oscillator_title"),
    image: t("crystal_and_oscillator_image"),
  },
  {
    title: t("optoelectronics_title"),
    image: t("optoelectronics_image"),
  },
  {
    title: t("inductors_title"),
    image: t("inductors_image"),
  },
  {
    title: t("transformers_title"),
    image: t("transformers_image"),
  },
  {
    title: t("filters_title"),
    image: t("filters_image"),
  },
  {
    title: t("fuses_and_circuit_breakers_title"),
    image: t("fuses_and_circuit_breakers_image"),
  },
  {
    title: t("tft_lcd_and_led_displays_title"),
    image: t("tft_lcd_and_led_displays_image"),
  },
  {
    title: t("hand_tools_title"),
    image: t("hand_tools_image"),
  },
  {
    title: t("development_kits_title"),
    image: t("development_kits_image"),
  },
  {
    title: t("pcb_solutions_title"),
    image: t("pcb_solutions_image"),
  },
  {
    title: t("wireless_and_iot_solutions_title"),
    image: t("wireless_and_iot_solutions_image"),
  },
  {
    title: t("military_grade_connectors_title"),
    image: t("military_grade_connectors_image"),
  },
  {
    title: t("cable_types_title"),
    image: t("cable_types_image"),
  },
  {
    title: t("sleeve_types_title"),
    image: t("sleeve_types_image"),
  },
];

export const getSectorsData = (t, currentPath) => {
  // Determine the current locale
  const locale = currentPath.startsWith("/tr") ? "tr" : "en";

  // Base paths for the items
  const basePath = locale === "tr" ? "/tr" : "/en";
  return [
    {
      id: 1,
      title: t("sectors.military_electronics_title"),
      description: t("sectors.military_electronics_description"),
      image: t("sectors.military_electronics_image"),
      button: t("sectors.military_electronics_button"),
      link: `${basePath}/military-electronics`,
    },
    {
      id: 2,
      title: t("sectors.aviation_title"),
      description: t("sectors.aviation_description"),
      image: t("sectors.aviation_image"),
      button: t("sectors.aviation_button"),
      link: `${basePath}/aviation`,
    },
    {
      id: 3,
      title: t("sectors.telecommunications_title"),
      description: t("sectors.telecommunications_description"),
      image: t("sectors.telecommunications_image"),
      button: t("sectors.telecommunications_button"),
      link: `${basePath}/telecommunications`,
    },
    {
      id: 4,
      title: t("sectors.space_research_title"),
      description: t("sectors.space_research_description"),
      image: t("sectors.space_research_image"),
      button: t("sectors.space_research_button"),
      link: `${basePath}/space-research`,
    },
    {
      id: 5,
      title: t("sectors.transportation_title"),
      description: t("sectors.transportation_description"),
      image: t("sectors.transportation_image"),
      button: t("sectors.transportation_button"),
      link: `${basePath}/transportation`,
    },
    {
      id: 6,
      title: t("sectors.sustainable_energy_title"),
      description: t("sectors.sustainable_energy_description"),
      image: t("sectors.sustainable_energy_image"),
      button: t("sectors.sustainable_energy_button"),
      link: `${basePath}/sustainable-energy`,
    },
    {
      id: 7,
      title: t("sectors.industrial_title"),
      description: t("sectors.industrial_description"),
      image: t("sectors.industrial_image"),
      button: t("sectors.industrial_button"),
      link: `${basePath}/industrial`,
    },
    {
      id: 8,
      title: t("sectors.medical_title"),
      description: t("sectors.medical_description"),
      image: t("sectors.medical_image"),
      button: t("sectors.medical_button"),
      link: `${basePath}/medical`,
    },
  ];
};

export const getNewsData = (t, currentPath) => {
  // Determine the current locale
  const locale = currentPath.startsWith("/tr") ? "tr" : "en";

  // Base paths for the items
  const basePath = locale === "tr" ? "/tr" : "/en";

  return [
    {
      id: 1,
      slug: "haber-1",
      title: t("news_title1"),
      description: t("desc1"),
      image: t("news_title1_image"),
      date: t("news_date1"),
      button: t("news_button1"),
      link: `${basePath}/news/${t("news_title1")}`,
    },
    {
      id: 2,
      slug: "haber-2",
      title: t("news_title2"),
      description: t("desc2"),
      image: t("news_title2_image"),
      date: t("news_date2"),
      button: t("news_button2"),
      link: `${basePath}/news/haber-2`,
    },
    {
      id: 3,
      slug: "haber-3",
      title: t("news_title3"),
      description: t("desc3"),
      image: t("news_title3_image"),
      date: t("news_date3"),
      button: t("news_button3"),
      link: `${basePath}/news/haber-3`,
    },
    {
      id: 4,
      slug: "haber-4",
      title: t("news_title4"),
      description: t("desc4"),
      image: t("news_title4_image"),
      date: t("news_date4"),
      button: t("news_button4"),
      link: `${basePath}/news/haber-4`,
    },
  ];
};

export const toRotate = (t, currentPath) => {
  // Determine the current locale
  const locale = currentPath.startsWith("/tr") ? "tr" : "en";

  // Base paths for the items
  const basePath = locale === "tr" ? "/tr" : "/en";
  return [
    {
      title: t("homepage_highlight_title1"),
      description: t("homepage_highlight_text1"),
      image: t("homepage_highlight_image1"),
      button: t("homepage_button1"),
      link: `${basePath}/contact`,
    },
    {
      title: t("homepage_highlight_title2"),
      description: t("homepage_highlight_text2"),
      image: t("homepage_highlight_image2"),
      button: t("homepage_button2"),
      link: `${basePath}/contact`,
    },
    {
      title: t("homepage_highlight_title3"),
      description: t("homepage_highlight_text3"),
      image: t("homepage_highlight_image3"),
      button: t("homepage_button3"),
      link: `${basePath}/contact`,
    },
  ];
};

export const missionVision = (t) => {
  return [
    {
      key: "first",
      title: t("mission_title"),
      description: t("mission_descr"),
    },
    {
      key: "second",
      title: t("vision_title"),
      description: t("vision_descr"),
    },
  ];
};

export const getShipmentsData = (t) => {
  return [
    {
      title: t("shipment_country1"),
      image: t("shipment_country1_image"),
    },
    {
      title: t("shipment_country2"),
      image: t("shipment_country2_image"),
    },
    {
      title: t("shipment_country3"),
      image: t("shipment_country3_image"),
    },
  ];
};

export const getAboutData = (t) => {
  return [
    {
      title: t("about_title"),
      description: t("about_desc"),
    },
    {
      title: t("solutions_title"),
      description: t("solutions_desc"),
    },
    {
     
    },
  ];
};

export const getSideBarItems = (t, currentPath) => {
  // Determine the current locale
  const locale = currentPath.startsWith("/tr") ? "tr" : "en";

  // Base paths for the items
  const basePath = locale === "tr" ? "/tr" : "en";

  return [
    {
      id: "about",
      label: t("about"),
      path: `${basePath}/about-us`,
    },
    {
      id: "mission",
      label: t("mission_title"),
      path: `${basePath}/mission`,
    },
    {
      id: "vision",
      label: t("vision_title"),
      path: `${basePath}/vision`,
    },
    {
      id: "solutions",
      label: t("solutions"),
      path: `${basePath}/solutions`,
    },
   
  ];
};
