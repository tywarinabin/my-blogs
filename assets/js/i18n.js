// assets/js/i18n.js
// Bilingual English / Nepali (नेपाली) dictionary & DOM translator for Inside Nepal portal.

(function () {
  const UI_STRINGS = {
    en: {
      portalHome: 'Portal Home',
      allDirectory: 'All Directory',
      helpHub: 'Help Hub',
      searchPlaceholder: 'Search docs, .com.np, news, culture... (/)',
      portalIndex: 'Portal Index',
      pagesSuffix: 'Pages',
      filterPages: 'Filter pages or tags...',
      portalOverview: 'Portal Overview',
      completeDirectory: 'Complete Directory',
      onThisPage: 'On This Page',
      sectionOverview: 'Section overview',
      quickNepalLinks: 'Quick Nepal Links',
      languageLabel: 'Language',
      noMatches: 'No matching guides or pages found.',
      previous: 'Previous',
      next: 'Next',
      read: 'Read',
      open: 'Open',
      updated: 'Updated',
      all: 'All',
      allTags: 'All Tags',
      tagsLabel: 'Tags:',
      openSection: 'Open section',
      breadcrumbPortal: 'Portal',
      breadcrumbOverview: 'Overview & Documentation Index',
      featuredTitle: 'Featured Help Guides & Technical Docs',
      featuredSub: 'High-demand workflows for domains, business registration, payments, and Nepal tech infrastructure.',
      allHelpGuides: 'All Help Guides →',
      sectionsTitle: 'Portal Sections Directory',
      sectionsSub: 'Modular content spaces covering Help Guides, Tech Docs, News, Culture, Research, Blogs, and Achievements.',
      filterByTag: 'Filter by Tag →',
      scopeTitle: 'Portal Scope & Citation Standards',
      communitySupport: 'Community Support',
      requestTitle: 'Request a Guide or Report a Tech Issue',
      requestSub: 'Need help with a domain rejection, company registration step, payment gateway error, or want a cultural topic documented?',
      prepareRequest: 'Prepare Request',
      relatedEntries: 'Related Entries',
      viewDirectory: 'View Directory →',
      emptyTitle: 'No matching entries found.',
      emptyHint: 'Try clearing your search keyword or switching topic and tag filters.',
      resetFilters: 'Clear Filters',
      emptySectionHint: 'No items published in this section yet.'
    },
    np: {
      portalHome: 'मुख्य पोर्टल',
      allDirectory: 'सम्पूर्ण सूची',
      helpHub: 'सहायता केन्द्र',
      searchPlaceholder: 'डोमेन, कम्पनी दर्ता, प्रविधि खोज्नुहोस्... (/)',
      portalIndex: 'पोर्टल सूची',
      pagesSuffix: 'पृष्ठहरू',
      filterPages: 'पृष्ठ वा ट्याग छान्नुहोस्...',
      portalOverview: 'पोर्टल सारांश',
      completeDirectory: 'सम्पूर्ण निर्देशिका',
      onThisPage: 'यस पृष्ठमा',
      sectionOverview: 'खण्ड सारांश',
      quickNepalLinks: 'द्रुत नेपाल लिङ्कहरू',
      languageLabel: 'भाषा',
      noMatches: 'कुनै मिल्दो निर्देशिका वा पृष्ठ फेला परेन।',
      previous: 'अघिल्लो',
      next: 'अर्को',
      read: 'पढ्नुहोस्',
      open: 'खोल्नुहोस्',
      updated: 'अद्यावधिक',
      all: 'सबै',
      allTags: 'सबै ट्याग',
      tagsLabel: 'ट्याग:',
      openSection: 'खण्ड खोल्नुहोस्',
      breadcrumbPortal: 'पोर्टल',
      breadcrumbOverview: 'सारांश र दस्तावेज सूची',
      featuredTitle: 'प्रमुख सहायता निर्देशिका र प्राविधिक दस्तावेज',
      featuredSub: 'डोमेन दर्ता, कम्पनी स्थापना, भुक्तानी र नेपालको प्रविधि पूर्वाधारका मुख्य प्रक्रियाहरू।',
      allHelpGuides: 'सबै सहायता निर्देशिका →',
      sectionsTitle: 'पोर्टल खण्ड निर्देशिका',
      sectionsSub: 'सहायता, प्राविधिक दस्तावेज, समाचार, संस्कृति, अनुसन्धान, ब्लग र उपलब्धिहरू।',
      filterByTag: 'ट्याग अनुसार छान्नुहोस् →',
      scopeTitle: 'पोर्टलको दायरा र मापदण्ड',
      communitySupport: 'समुदाय सहायता',
      requestTitle: 'निर्देशिका अनुरोध वा प्राविधिक समस्या रिपोर्ट',
      requestSub: 'डोमेन अस्वीकृत, कम्पनी दर्ता प्रक्रिया, पेमेन्ट गेटवे त्रुटि वा सांस्कृतिक विषयमा सहायता चाहिन्छ?',
      prepareRequest: 'अनुरोध तयार गर्नुहोस्',
      relatedEntries: 'सम्बन्धित सामग्रीहरू',
      viewDirectory: 'सम्पूर्ण सूची हेर्नुहोस् →',
      emptyTitle: 'कुनै मिल्दो सामग्री फेला परेन।',
      emptyHint: 'खोज शब्द हटाएर वा अर्को ट्याग र विषय छनौट गरी पुनः प्रयास गर्नुहोस्।',
      resetFilters: 'फिल्टर हटाउनुहोस्',
      emptySectionHint: 'यस खण्डमा हाल कुनै सामग्री प्रकाशित गरिएको छैन।'
    }
  };

  const CATEGORY_NP = {
    guides: {
      name: 'सहायता तथा दर्ता निर्देशिका',
      shortName: 'सहायता र निर्देशिका',
      description: 'नेपालमा .com.np डोमेन दर्ता, OCR कम्पनी दर्ता, PAN/VAT र अन्तर्राष्ट्रिय भुक्तानीसम्बन्धी चरणबद्ध निर्देशिका।',
      overviewPoints: [
        'निःशुल्क .com.np / .org.np / .edu.np डोमेन दर्ता र DNS सेटअप',
        'OCR मा IT कम्पनी दर्ता, IRD PAN/VAT र स्थानीय वडा प्रक्रिया',
        'USD डलर कार्ड, क्लाउड बिलिङ र SWIFT रेमिट्यान्स प्रक्रिया'
      ]
    },
    docs: {
      name: 'प्राविधिक दस्तावेज',
      shortName: 'प्राविधिक कागजात',
      description: 'नेपाल ISP DNS समस्या, पेमेन्ट गेटवे वेबहूक र पोर्टल संरचनासम्बन्धी प्राविधिक समाधान।',
      overviewPoints: [
        'ISP DNS क्यासिङ, CDN राउटिङ र गेटवे कलब्याक समाधान',
        'स्थिर पोर्टल संरचना, सुरक्षा र SEO/AI खोज अनुकूलन'
      ]
    },
    news: {
      name: 'प्रविधि समाचार तथा अपडेट',
      shortName: 'प्रविधि समाचार',
      description: 'नेपाल र विश्व प्रविधि क्षेत्रका महत्वपूर्ण पूर्वाधार, डोमेन र डेभलपर अपडेटहरू।',
      overviewPoints: [
        'पूर्वाधार, डोमेन रजिस्ट्री र क्लाउड उपलब्धता अपडेट',
        'ट्याग नभएका समाचार स्वतः "others" ट्यागमा वर्गीकृत'
      ]
    },
    culture: {
      name: 'संस्कृति तथा सम्पदा',
      shortName: 'संस्कृति',
      description: 'नेपाली चाडपर्व, ५० हिन्दू संस्कार/पूजा र मन्दिर सम्पदासम्बन्धी प्रामाणिक सन्दर्भ।',
      overviewPoints: [
        'नेपाली हिन्दू पूजा, संस्कार र पारिवारिक अनुष्ठान सन्दर्भ',
        'दशैं, तिहार, छठ, ल्होसार र ऐतिहासिक मन्दिर परिचय'
      ]
    },
    research: {
      name: 'अनुसन्धान तथा प्लेबुक',
      shortName: 'अनुसन्धान',
      description: 'नेपाली डेभलपरका लागि रिमोट कार्य रणनीति, AWS VPC नेटवर्किङ र प्रणाली अध्ययन।',
      overviewPoints: [
        '.NET, Angular र Azure मा रिमोट/फ्रिल्यान्स कार्य प्लेबुक',
        'AWS VPC सबनेटिङ, राउटिङ र क्लाउड सुरक्षा'
      ]
    },
    blogs: {
      name: 'ब्लग तथा लेखहरू',
      shortName: 'ब्लग',
      description: 'UI इन्जिनियरिङ, यात्रा अनुभव, पाककला र कार्यशैलीसम्बन्धी लेखहरू।',
      overviewPoints: [
        'आधुनिक वेब इन्टरफेस र दस्तावेज प्रणाली लेखहरू',
        'यात्रा विवरण र न्यूनतम जीवनशैली अभ्यास'
      ]
    },
    achievements: {
      name: 'उपलब्धि तथा कोसेढुङ्गा',
      shortName: 'उपलब्धि',
      description: 'परियोजना शुभारम्भ, प्राविधिक प्रमाणपत्र र ओपन-सर्स उपलब्धि अभिलेख।',
      overviewPoints: [
        'पोर्टल निर्माण, ओपन-सर्स योगदान र प्रमुख कोसेढुङ्गा'
      ]
    }
  };

  const ITEM_NP = {
    'com-np-domain-registration-guide': {
      title: 'नेपालमा निःशुल्क .com.np डोमेन दर्ता गर्ने तरिका',
      excerpt: 'Mercantile (.np) डोमेन योग्यता, निवेदन पत्र ढाँचा, DNS नेमसर्भर र GitHub Pages CNAME सेटअपको पूर्ण निर्देशिका।'
    },
    'it-company-registration-nepal': {
      title: 'नेपालमा IT कम्पनी दर्ता: OCR, PAN/VAT र अनुपालन',
      excerpt: 'OCR मा नाम स्वीकृति, प्रबन्धपत्र/नियमावली, IRD PAN/VAT, वडा दर्ता र सफ्टवेयर निर्यात तयारीको विस्तृत गाइड।'
    },
    'nepal-tech-payments-compliance': {
      title: 'नेपालमा अन्तर्राष्ट्रिय भुक्तानी, डलर कार्ड र क्लाउड बिलिङ',
      excerpt: 'नेपाली डेभलपर र स्टार्टअपका लागि AWS/GCP बिलिङ, USD प्रिपेड कार्ड र SWIFT रेमिट्यान्स व्यावहारिक निर्देशिका।'
    },
    'nepal-tech-issues-faq': {
      title: 'नेपाल प्रविधि समस्या र पूर्वाधार समाधान केन्द्र',
      excerpt: 'ISP DNS समस्या, CDN गति, स्थानीय पेमेन्ट गेटवे वेबहूक र SMS OTP समस्याको प्राविधिक समाधान।'
    },
    'portal-modular-architecture': {
      title: 'पोर्टल संरचना: ब्लग, दस्तावेज, समाचार र उपलब्धि थप्ने तरिका',
      excerpt: 'content/data/ मोड्युल, स्वतः "others" ट्याग र SEO/AI फाइल प्रयोग गर्ने निर्देशिका।'
    },
    'np-dns-tls-best-practices-2026': {
      title: '.np डोमेनका लागि TLS र DNS प्रोपागेसन सुधार नोट',
      excerpt: 'DNSSEC, Cloudflare CNAME र GitHub Pages HTTPS सेटअपसम्बन्धी प्राविधिक जानकारी।'
    },
    'nepal-dev-ecosystem-digest': {
      title: 'नेपाली डेभलपर इकोसिस्टम: सामान्य प्रविधि सारांश',
      excerpt: 'क्लाउड प्रयोग, रिमोट इन्जिनियरिङ र स्थिर दस्तावेज पोर्टल प्रवृत्तिको सारांश।'
    },
    'nepal-hindu-ritual-reference01': {
      title: 'नेपाल हिन्दू पूजा र संस्कार सन्दर्भ (५० अनुष्ठान)',
      excerpt: 'नेपाली हिन्दू परम्परासँग सम्बन्धित ५० पूजा, पर्व र जीवन-चक्र संस्कारहरूको सूची।'
    },
    'nepali-festivals-calendar-guide': {
      title: 'नेपालका प्रमुख चाडपर्व र सांस्कृतिक शिष्टाचार गाइड',
      excerpt: 'दशैं, तिहार, छठ, ल्होसार र जात्राहरूको सांस्कृतिक महत्व र शिष्टाचार।'
    },
    'temples-of-nepal-to-visit': {
      title: 'नेपालका पवित्र मन्दिर र सम्पदा स्थलहरू',
      excerpt: 'नेपालका प्रमुख हिन्दू र बौद्ध सम्पदा स्थलहरूको ऐतिहासिक र भ्रमण गाइड।'
    },
    'remote-work-guide-nepal': {
      title: 'नेपाली डेभलपरका लागि पार्ट-टाइम रिमोट कार्य प्लेबुक',
      excerpt: '.NET, Angular र Azure मा वैध पार्ट-टाइम तथा फ्रिल्यान्स काम खोज्ने कार्ययोजना।'
    },
    'vpc-cloud-networking': {
      title: 'VPC बुझ्नुहोस्: क्लाउड नेटवर्किङ आधारभूत सिद्धान्त',
      excerpt: 'Virtual Private Cloud संरचना, CIDR सबनेटिङ, राउटिङ टेबल र सुरक्षा समूह गाइड।'
    },
    'future-of-agi': {
      title: 'AGI को भविष्य: संरचना र सुरक्षा सीमा',
      excerpt: 'Artificial General Intelligence निर्माणका प्राविधिक सम्भावना र चुनौतीहरू।'
    },
    'ddc-outlet': {
      title: 'DDC आउटलेट: वितरण र आपूर्ति प्रणाली अध्ययन',
      excerpt: 'DDC आउटलेट मोडेलको वितरण, खुद्रा संरचना र कोल्ड-चेन व्यवस्थापन अध्ययन।'
    },
    'global-nepal-knowledge-portal-launch': {
      title: 'Inside Nepal प्रविधि, संस्कृति र सहायता पोर्टल शुभारम्भ',
      excerpt: 'blog.nabin-tiwari.com.np लाई मोड्युलर ज्ञान पोर्टलमा रूपान्तरण गरिएको कोसेढुङ्गा।'
    },
    'nepal-cricket-icc-guide': {
      title: 'नेपाल क्रिकेट र ICC प्रतियोगिता गाइड: NRR, नेपाली समय र आधिकारिक स्रोत',
      excerpt: 'ICC विश्वकप छनोट, NRR सूत्र, नेपाली समय (+05:45) र आधिकारिक स्कोर पोर्टल गाइड।'
    },
    'india-cricket-ipl-nepal-guide': {
      title: 'नेपाली दर्शकका लागि भारत क्रिकेट, IPL र एसिया कप गाइड',
      excerpt: 'IPL प्लेअफ प्रणाली, BCCI खेलहरूको नेपाली समय (+05:45) र आधिकारिक क्रिकेट स्रोतहरू।'
    },
    'nepali-calendar-panchang-festivals': {
      title: 'नेपाली पात्रो, पञ्चाङ्ग, साइत र धार्मिक पर्व गाइड',
      excerpt: 'विक्रम संवत्, तिथि र नक्षत्र, शुभ साइत र नेपालका प्रमुख धार्मिक पर्वहरूको सन्दर्भ।'
    },
    'nepal-exams-results-portals': {
      title: 'नेपाल परीक्षा तथा नतिजा पोर्टल गाइड: SEE, NEB र लोकसेवा',
      excerpt: 'SEE, NEB (+2) नतिजा, लोकसेवा आयोग विज्ञापन र प्रवेशपत्र हेर्ने आधिकारिक गाइड।'
    },
    'nepal-telecom-guide-foreigners': {
      title: 'विदेशीहरूका लागि नेपाल दूरसञ्चार रिपोर्ट: सिम, रिचार्ज, डेटा/भ्वाइस प्याक, नाइट प्लान र USSD कोड',
      excerpt: 'पर्यटक र विदेशी यात्रीहरूका लागि NTC (नमस्ते) र Ncell सिम, रिचार्ज तरिका, लोकप्रिय डेटा/भ्वाइस/नाइट प्याक, दर र ब्यालेन्स जाँच कोडहरूको विशेष रिपोर्ट।'
    },
    'nepal-civic-digital-services': {
      title: 'नेपालका डिजिटल नागरिक सेवा: ई-पासपोर्ट, राष्ट्रिय परिचयपत्र र लाइसेन्स',
      excerpt: 'राष्ट्रिय परिचयपत्र (NID), ई-पासपोर्ट, DoTM लाइसेन्स र DoFE सेवाको तयारी सूची।'
    }
  };

  function getLang() {
    const stored = localStorage.getItem('siteLang');
    return stored === 'np' ? 'np' : 'en';
  }

  function t(key, fallback = '') {
    const lang = getLang();
    return (UI_STRINGS[lang] && UI_STRINGS[lang][key]) || UI_STRINGS.en[key] || fallback || key;
  }

  function catText(cat, field) {
    const lang = getLang();
    if (lang === 'np' && CATEGORY_NP[cat.id] && CATEGORY_NP[cat.id][field]) {
      return CATEGORY_NP[cat.id][field];
    }
    return cat[field];
  }

  function itemText(item, field) {
    const lang = getLang();
    if (lang === 'np' && ITEM_NP[item.id] && ITEM_NP[item.id][field]) {
      return ITEM_NP[item.id][field];
    }
    return item[field];
  }

  function applyDOMTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang === 'np' ? 'ne' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (UI_STRINGS[lang] && UI_STRINGS[lang][key]) {
        el.textContent = UI_STRINGS[lang][key];
      }
    });

    document.querySelectorAll('[data-lang-en]').forEach(el => {
      const npText = el.getAttribute('data-lang-np');
      const enText = el.getAttribute('data-lang-en');
      el.textContent = lang === 'np' && npText ? npText : enText;
    });
  }

  function setLang(nextLang) {
    const normalized = nextLang === 'np' ? 'np' : 'en';
    localStorage.setItem('siteLang', normalized);
    applyDOMTranslations();
    if (window.PortalShell && typeof window.PortalShell.remount === 'function') {
      window.PortalShell.remount();
    }
  }

  window.PortalI18n = {
    getLang,
    setLang,
    t,
    catText,
    itemText,
    applyDOMTranslations
  };
})();
