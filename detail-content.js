const detailContext = {
  glass: {
    title: 'Как выбрать остекление', paragraphs: [
      'Для обзорных зон, входов и рабочих помещений требования различаются. На первом обсуждении полезно отметить, где нужен вид наружу, где важно ограничить блики, а где необходимы открывающиеся створки.',
      'Заполнение согласуют вместе с разбивкой фасада. Это влияет на рисунок остекления, примыкания к перекрытиям и возможность обслуживания отдельных элементов.'
    ],
    photos: [{image:'catalog-glass.jpg', alt:'Остекление фасада мастерских в Розенхайме', source:'https://www.jansen.com/de/building-systems-stahlprofilsysteme/referenzen/referenzuebersicht/detail/wendelstein-werkstaetten-rosenheim.html', credit:'Фасад мастерских в Розенхайме · Jansen'}]
  },
  vent: {
    title: 'Что влияет на раскладку', paragraphs: [
      'Раскладку облицовки удобно начинать с окон, входных групп и углов. Так можно заранее понять, где потребуется подрезка, где будут видимые швы и как панели встретятся с другими материалами.',
      'При сравнении вариантов имеет смысл сопоставить внешний вид, трудоёмкость монтажа и доступ к панелям при обслуживании.'
    ],
    photos: [
      {image:'catalog-vent.jpg', alt:'Облицовка учебного здания металлическими кассетами', source:'https://www.schrag-fassaden.de/referenzen/2018/j-f-schoellkopf-schule-kirchheim-unter-teck/', credit:'Кассетный фасад школы · SCHRAG Fassaden'},
      {image:'compare-porcelain.jpg', alt:'Навесная облицовка фасада керамическими плитами', source:'https://www.edilportale.com/prodotti/laminam/facciata-ventilata/adesivo-fissaggio-a-scomparsa_369355.html', credit:'Керамическая облицовка · Laminam / Edilportale'}
    ]
  },
  entry: {
    title: 'Вход как часть фасада', paragraphs: [
      'Разметка входа начинается с маршрутов: где подходят посетители, как проходят коляски и где размещается тамбур. На планах также стоит отметить зоны контроля доступа и места прокладки кабелей.',
      'Стойки витража, двери и наружная облицовка должны согласовываться по осям и высотам. Это особенно заметно на уровне первого этажа.'
    ],
    photos:[{image:'catalog-entry.jpg', alt:'Остеклённые двери со стальными профилями', source:'https://www.jansen.com/en/building-systems-profile-systems-steel/products/detail/jansen-art15.html', credit:'Стеклянный дверной блок · Jansen'}]
  },
  interior: {
    title: 'Свет, акустика и приватность', paragraphs: [
      'Для переговорной, коридора и общего зала может потребоваться разный уровень прозрачности. В интерьере можно комбинировать прозрачные и матовые участки с дверными блоками.',
      'Перед расчётом уточните тип потолка и чистого пола. Это поможет увязать перегородку с отделкой, а при необходимости — учесть требования к звукоизоляции.'
    ],
    photos:[{image:'catalog-partition.jpg', alt:'Стеклянные перегородки и двери в помещении', source:'https://www.jansen.com/en/building-systems-profile-systems-steel/references/overview-of-references/detail/wendelstein-workshops-rosenheim.html', credit:'Остекление интерьера · Jansen'}]
  },
  fire: {
    title: 'Как согласовать комплект', paragraphs: [
      'Для предварительного подбора нужны назначение проёма, требуемые характеристики из проектной документации и размеры. Для дверей важно сразу указать направление открывания и требования к фурнитуре.',
      'Профиль, стекло, крепления и дверная фурнитура рассматриваются в составе одной системы. Параметры внешнего референса нельзя переносить на другой объект без проверки документов.'
    ],
    photos:[{image:'catalog-fire.jpg', alt:'Стеклянные конструкции в атриуме Hôtel des Douanes', source:'https://www.vetrotech.com/case-study/hotel-des-douanes-bruxelles', credit:'Hôtel des Douanes · Vetrotech'}]
  },
  roof: {
    title: 'Верхний свет и эксплуатация', paragraphs: [
      'Положение фонаря определяет, куда попадает дневной свет. Для согласования удобно приложить план кровли, разрез через атриум и отметить помещения, которые нужно освещать.',
      'Ещё на стадии концепции стоит обсудить доступ для мойки, примыкания к кровле и сбор воды, чтобы эти задачи были учтены в проекте.'
    ],
    photos:[{image:'catalog-roof.jpg', alt:'Атриум AXICA со светопрозрачной кровлей', source:'https://www.axica.de/en/frank-owen-gehry/', credit:'Атриум AXICA · Frank Gehry / AXICA'}]
  },
  clever: {
    title:'Фасад на уровне улицы', paragraphs:['Во дворе особенно хорошо читается переход от крупного остекления первых этажей к повторяющимся оконным проёмам наверху. Архитектуру квартала можно рассмотреть с пешеходных маршрутов и из внутреннего двора.'],
    photos:[
      {image:'clever-court.jpg', alt:'Внутренний двор Clever Park и фасады жилых корпусов', source:'https://maximloskutov.com/clever-park-akons', credit:'Двор Clever Park · Максим Лоскутов'},
      {image:'clever-fibre.jpg', alt:'Общий вид корпусов Clever Park с фиброцементной облицовкой', source:'https://fasady.pro/arhitektory-objects/fibrocementnye-fasady-zhk-klever-park', credit:'Фиброцементные фасады · Фасады.pro'}
    ]
  },
  kandinsky: {
    title:'С улицы и изнутри', paragraphs:['У выступающих объёмов остекление видно с разных ракурсов: с тротуара, вдоль улицы и со стороны входа. Снимок лобби дополняет фасадные виды и показывает, как дневной свет работает внутри здания.'],
    photos:[{image:'kandinsky-lobby.jpg', alt:'Лобби жилого дома «Кандинский»', source:'https://prorus.ru/projects/interery-doma-kandinskij-v-ekaterinburge/', credit:'Лобби «Кандинского» · Проект Россия'}]
  },
  '1905': {
    title:'Вход и вертикальная разбивка', paragraphs:['Общий вид показывает, как узкие простенки чередуются с высокими оконными проёмами. В крупном плане заметны сопряжения облицовки со входным витражом и оформление нижних этажей.'],
    photos:[{image:'1905-side.webp', alt:'Дополнительный вид клубного дома «19/05»', source:'https://zhk-1905-ekb-i.cian.ru/', credit:'Клубный дом «19/05» · ЦИАН'}]
  },
  kazan: {
    title:'Объём башни', paragraphs:['В общем плане видно, как полосы остекления связывают разные части высотного здания. Уличный ракурс даёт масштаб и помогает рассмотреть переход от основания к основному объёму.'],
    photos:[{image:'kazan-street.jpg', alt:'Дополнительный ракурс комплекса «Лазурные Небеса»', source:'http://www.alfa-tec.ru/objects/jk_lazurnyie_nebesa_g_kazan', credit:'«Лазурные Небеса» · портфолио «АльфаТэк»'}]
  },
  lenina: {
    title:'Архитектура вечером', paragraphs:['После наступления темноты свет выделяет вход и глубину оконных проёмов. Фотографии светового проекта показывают, как меняется восприятие облицовки и нижних этажей в вечернем городе.'],
    photos:[{image:'lenina-night.jpg', alt:'Архитектурная подсветка клубного дома «Ленина 8»', source:'https://rslg.ru/lenina8', credit:'Вечерний ракурс · RSLG'}]
  },
  design: {
    title:'С чего начинается проектирование', paragraphs:[
      'Для первого разговора подойдут фасады, планы и разрезы здания, даже если материалы ещё обсуждаются. Отметьте сложные участки: углы, выходы на кровлю, витражи и примыкания к перекрытиям.',
      'По этим данным можно предварительно сравнить системы и определить, какие размеры или сведения об основании нужно уточнить до выпуска рабочей документации.'
    ]
  },
  production: {
    title:'Что согласуется до изготовления', paragraphs:[
      'До запуска подтверждают отделку, размеры, расположение видимых швов и комплектацию. Когда внешний вид принципиален, образец помогает согласовать оттенок и фактуру при реальном освещении.',
      'Разбивка на партии упрощает приёмку и подачу элементов на конкретный участок фасада.'
    ]
  },
  installation: {
    title:'Что подготовить на площадке', paragraphs:[
      'До начала работ важно согласовать доступ, места хранения и очередность монтажа. Готовность основания и зоны примыкания удобнее проверять по участкам.',
      'Порядок установки обсуждают вместе с графиком смежных работ. Это помогает вовремя согласовать переходы к кровле, цоколю и входным группам.'
    ]
  }
};

const openProjectPhotos = {
  "clever": [
    {
      "image": "clever-commons.webp",
      "alt": "Clever Park со стороны города",
      "source": "https://commons.wikimedia.org/wiki/File:Clever_Park_%D0%B2_%D0%BF%D0%B0%D1%81%D0%BC%D1%83%D1%80%D0%BD%D1%83%D1%8E_%D0%BF%D0%BE%D0%B3%D0%BE%D0%B4%D1%83.jpg",
      "credit": "Alexander Yampolsky · Wikimedia Commons",
      "license": "https://creativecommons.org/licenses/by-sa/2.0/",
      "licenseName": "CC BY-SA 2.0"
    }
  ],
  "kandinsky": [
    {
      "image": "kandinsky-commons.webp",
      "alt": "Уличный ракурс дома «Кандинский»",
      "source": "https://commons.wikimedia.org/wiki/File:Kandinsky_building_%28Yekaterinburg%29.jpg",
      "credit": "Dmitry Pechenkov · Wikimedia Commons",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/",
      "licenseName": "CC BY-SA 4.0"
    }
  ],
  "kazan": [
    {
      "image": "entry-facade-2800.webp",
      "alt": "Вход в жилой комплекс «Лазурные Небеса»",
      "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D0%B7%D0%B0%D0%BD%D1%8C._%D0%92%D1%85%D0%BE%D0%B4_%D0%B2_%D0%B6%D0%B8%D0%BB%D0%BE%D0%B9_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%C2%AB%D0%9B%D0%B0%D0%B7%D1%83%D1%80%D0%BD%D1%8B%D0%B5_%D0%BD%D0%B5%D0%B1%D0%B5%D1%81%D0%B0%C2%BB_%281%29.JPG",
      "credit": "MarSaf · Wikimedia Commons",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/",
      "licenseName": "CC BY-SA 4.0"
    },
    {
      image: 'kazan-panorama-2800.webp',
      alt: 'Жилой комплекс «Лазурные Небеса» и панорама Казани',
      source: 'https://commons.wikimedia.org/wiki/File:Казань._Жилой_комплекс_«Лазурные_небеса»_(2).JPG',
      credit: 'MarSaf · Wikimedia Commons',
      license: 'https://creativecommons.org/licenses/by-sa/4.0/',
      licenseName: 'CC BY-SA 4.0'
    },
    {
      "image": "kazan-context-commons.webp",
      "alt": "Башня «Лазурные Небеса» в городской панораме",
      "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D0%B7%D0%B0%D0%BD%D1%8C._%D0%9C%D0%B5%D0%B6%D0%B4%D1%83%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9_%D0%BA%D0%BE%D0%BD%D0%BD%D0%BE-%D1%81%D0%BF%D0%BE%D1%80%D1%82%D0%B8%D0%B2%D0%BD%D1%8B%D0%B9_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%C2%AB%D0%9A%D0%B0%D0%B7%D0%B0%D0%BD%D1%8C%C2%BB_%D0%B8_%D0%B6%D0%B8%D0%BB%D0%BE%D0%B9_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%C2%AB%D0%9B%D0%B0%D0%B7%D1%83%D1%80%D0%BD%D1%8B%D0%B5_%D0%BD%D0%B5%D0%B1%D0%B5%D1%81%D0%B0%C2%BB.JPG",
      "credit": "MarSaf · Wikimedia Commons",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/",
      "licenseName": "CC BY-SA 4.0"
    }
  ]
};

const facadePhotoCredits = [{
  image: 'vent-facade-1440.webp',
  alt: 'Алюминиевые панели фасада RMIT в Мельбурне',
  source: 'https://commons.wikimedia.org/wiki/File:Exterior_Panels.jpg',
  credit: 'AAM123 · Wikimedia Commons',
  license: 'https://creativecommons.org/licenses/by-sa/3.0/',
  licenseName: 'CC BY-SA 3.0'
}, {
  image: 'compare-travertine.webp',
  alt: 'Травертиновая облицовка фасада в Штутгарте',
  source: 'https://commons.wikimedia.org/wiki/File:Travertine_facade_sample_2014_05.jpg',
  credit: 'Julian Herzog · Wikimedia Commons',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  licenseName: 'CC BY 4.0'
}];

function projectPhotos(item) {
  const {image, alt, source, credit} = item;
  const photos = [
    {image,alt,source,credit},
    ...(item.gallery || []).map(photo => ({source,credit,...photo})),
    ...(detailContext[item.id]?.photos || []),
    ...(openProjectPhotos[item.id] || [])
  ];
  return [...new Map(photos.map(photo => [photo.image, photo])).values()];
}

function projectPhotoFigure(photo) {
  return `<figure><a href="assets/${photo.image}" target="_blank" rel="noopener" aria-label="Открыть крупнее: ${photo.alt}"><img src="assets/${photo.image}" alt="${photo.alt}" loading="lazy" decoding="async"></a>
    <figcaption><a href="${photo.license ? 'photo-credits.html#'+photo.image : photo.source}">${photo.license ? 'Автор фото' : photo.credit}</a></figcaption></figure>`;
}
