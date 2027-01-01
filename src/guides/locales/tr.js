// Turkish (Türkçe) words for the guide pages. The keys match en.js.
export default {
  code: 'tr',
  name: 'Türkçe',
  tag: 'tr',
  store: 'tr',

  units: {
    gb: '{n} GB',
    mb: '{n} MB',
    billion: '{n} milyar',
    tokens: '{n} token',
    bits: '{n} bit',
  },

  fit: {
    excellent: 'Mükemmel uyum',
    good: 'İyi uyum',
    poor: 'Zayıf uyum',
    wontRun: 'Çalışmaz',
  },

  style: { A: 'Hızlı ve hafif', B: 'Dengeli', C: 'En kapsamlı' },

  chrome: {
    skipLink: 'İçeriğe geç',
    homeLabel: 'Witlet ana sayfası',
    home: 'Ana Sayfa',
    guides: 'Rehberler',
    privacy: 'Gizlilik',
    support: 'Destek',
    privacyPolicy: 'Gizlilik politikası',
    terms: 'Kullanım koşulları',
    englishOnly: 'İngilizce',
    cta: 'Uygulamayı indirin',
    menuOpen: 'Menüyü aç',
    menuClose: 'Menüyü kapat',
    mainNav: 'Ana menü',
    breadcrumbs: 'Buradasınız',
    languages: 'Bu sayfanın diğer dilleri',
    tagline: 'Zaten sahip olduğunuz Mac için özel yapay zekâ.',
    trademark: 'Mac, macOS, iPhone ve iPad, Apple Inc. şirketinin ticari markalarıdır.',
    factsTitle: 'Temel bilgiler',
    howTitle: 'Witlet’te nasıl yapılır',
    faqTitle: 'Sorular ve yanıtlar',
    relatedTitle: 'İlgili rehberler',
    allGuides: 'Tüm rehberler',
    checked: 'Bilgilerin Witlet kataloğuyla karşılaştırılarak denetlendiği tarih: {date}.',
    getTitle: 'Witlet’i indirin',
    getText:
      'App Store’dan ücretsiz indirilir. macOS 14 Sonoma veya daha yenisini çalıştıran Apple silicon’lu (M1 veya daha yeni) bir Mac ya da iOS veya iPadOS 17 veya daha yenisini çalıştıran bir iPhone veya iPad gerektirir. Hesap oluşturmanız gerekmez.',
    storeCta: 'App Store’da görüntüle',
    wrongNote: 'Yanıtlar aygıtınızda çalışan bir modelden gelir. Yanlış olabilirler; önemli olan her şeyi kontrol edin.',
  },

  notFound: {
    metaTitle: 'Sayfa bulunamadı — Witlet',
    description: 'Böyle bir sayfa yok. Witlet ana sayfasına ya da rehber listesine gidin.',
    title: 'Bu sayfa burada değil',
    text: 'Adres yanlış yazılmış ya da sayfa taşınmış olabilir.',
    home: 'Ana sayfaya gidin',
    guides: 'Tüm rehberleri görün',
  },

  home: {
    metaTitle: 'Witlet — Mac’iniz için özel, çevrimdışı yapay zekâ sohbeti',
    description:
      'Witlet Mac’inizi denetler, uygun yapay zekâ modellerini gösterip birini kurar. Çevrimdışı sohbet, PDF ve diğer belgelere soru, dikte, her uygulamadan soru.',
    eyebrow: 'Mac, iPhone ve iPad için',
    title: 'Zaten sahip olduğunuz Mac’te çalışan özel yapay zekâ',
    subtitle:
      'Witlet Mac’inizi denetler, yapmak istediğiniz işe hangi yapay zekâ modellerinin uygun olduğunu gösterir ve birini kurar. Bir kez indirdikten sonra sohbet çevrimdışı çalışır ve yazdıklarınız Mac’inizde kalır.',
    pointsTitle: 'Witlet ne yapar',
    points: [
      {
        title: 'Uygun bir model seçer',
        text: 'Siz hiçbir şey indirmeden önce her model, Mac’inize göre “Mükemmel uyum”dan “Çalışmaz”a kadar sade sözcüklerle derecelendirilir.',
      },
      {
        title: 'Çevrimdışı çalışır',
        text: 'Model Mac’inizde çalışır. Uçak modunu açın ve sohbete devam edin.',
      },
      {
        title: 'Belgelerinizi okur',
        text: 'PDF’ler, Word dosyaları, hesap tabloları ve daha fazlasını ekleyin. Bunlar Mac’inizde okunur ve yanıtlar, alındıkları sayfayı gösterir.',
      },
      {
        title: 'Yanıtları dosyalarınızda bulur',
        text: 'Kitaplık’a klasör ekleyin ve hepsine birden soru sorun. Yanıtlar, alındıkları dosyayı ve yeri gösterir.',
      },
      {
        title: 'Toplantı notları tutar',
        text: 'Mac’inizde bir toplantı kaydedin. Durdurduğunuzda Witlet bir özet, kararlar ve yapılacaklar yazar.',
      },
      {
        title: 'Her uygulamadan yanıt verir',
        text: 'Metni seçip Servisler menüsünden Witlet’e Sor’u seçin ya da Kontrol-Option-Komut-Boşluk tuşlarına basın.',
      },
      {
        title: 'Dinler ve bakar',
        text: 'Mesajınızı Mac’inizde dikte edin. Görebilen bir modelle en fazla dört resim ekleyin.',
      },
      {
        title: 'Sohbetler sizde kalır',
        text: 'Hesap yok. Sohbetler Mac’inizde kalır; bunları düz metin, Markdown veya PDF olarak dışa aktarabilirsiniz.',
      },
    ],
    needsTitle: 'Neler gerekir',
    needs: [
      'Apple silicon’lu (M1 veya daha yeni) bir Mac.',
      'macOS 14 Sonoma veya daha yenisi.',
      '8 GB bellek küçük modelleri çalıştırır. 16 GB veya daha fazlası daha rahattır.',
      'Ya da iOS veya iPadOS 17 veya daha yenisini çalıştıran bir iPhone veya iPad.',
    ],
    guidesTitle: 'Rehberler',
    guidesText: 'Her model, Mac bellek boyutu, görev, belge türü ve özellik için bilgiler ve adımlar.',
    guidesCta: 'Tüm rehberleri görün',
    fullSite: 'Gizlilik politikasını, koşulları ve destek yanıtlarını içeren tam Witlet sitesi İngilizcedir.',
    fullSiteCta: 'İngilizce siteyi açın',
  },

  directory: {
    metaTitle: 'Witlet rehberleri: modeller, Mac’ler, belgeler ve özellikler',
    description:
      'Tüm Witlet rehberleri tek listede: Mac’te çalışan yapay zekâ modelleri, her bellek boyutuna uygun olanlar, görevler, belge türleri ve özellikler.',
    title: 'Witlet rehberleri',
    intro:
      'Her rehber temel bilgilerle başlar, sonra işin Witlet’te nasıl yapılacağını gösterir, ardından sık sorulan soruları yanıtlar. Model bilgileri, uygulamanın kendi kullandığı katalogdan gelir.',
    sections: {
      models: { title: 'Yapay zekâ modelleri', text: 'Her modelin neye ihtiyaç duyduğu ve hangi Mac’lere uygun olduğu.' },
      memory: { title: 'Mac belleğine göre', text: '8, 16, 24, 32 veya 64 GB bellekli bir Mac neleri çalıştırabilir.' },
      use: { title: 'Görevler', text: 'Witlet’te yerleşik altı asistan.' },
      documents: { title: 'Belgeler', text: 'Witlet’in Mac’inizde okuduğu dosya türleri.' },
      features: { title: 'Özellikler', text: 'Uygulamanın yaptığı diğer işler ve nasıl yapıldıkları.' },
    },
  },

  model: {
    metaTitle: '{name} Mac’te çevrimdışı çalışır — Witlet',
    description:
      'Mac için Witlet’te {name}: indirme boyutu {size}, çalışırken yaklaşık {memory} bellek. Hangi Mac’lere uygun, nasıl kurulur.',
    title: '{name} modelini Mac’inizde çevrimdışı çalıştırın',
    intro:
      '{name}, Witlet’in Apple silicon’lu bir Mac’e indirip çalıştırabildiği yapay zekâ modellerinden biridir. İndirme bittikten sonra internet bağlantısı olmadan yanıt verir ve yazdıklarınız Mac’inizde kalır.',
    introVision: 'Metin okumanın yanı sıra resimlere de bakabilir.',
    listLabel: '{name}: {size} indirme',
    rows: {
      model: 'Model',
      type: 'Tür',
      size: 'İndirme boyutu',
      memory: 'Çalışırken bellek',
      parameters: 'Parametreler',
      bits: 'Ağırlık başına bit',
      context: 'En uzun konuşma',
      licence: 'Lisans',
      source: 'Dosyaların kaynağı',
      picks: 'Witlet’te yıldızlı olduğu Mac’ler',
    },
    typeText: 'Yalnızca metin',
    typeVision: 'Metin ve resimler',
    memoryValue: 'Yaklaşık {memory}; uzun bir gündelik konuşma için tahmin edilen değer',
    parametersActive: '{total}; bunların {active} kadarı aynı anda kullanılır',
    licenceAccept: 'Witlet, indirmeden önce bu lisansı ve kabul edilebilir kullanım politikasını kabul etmenizi ister.',
    sourceValue: 'Hugging Face; sabit bir sürüme bağlıdır ve indirildikten sonra denetlenir',
    picksValue: '{sizes} bellekli Mac’ler',
    picksNone: 'Yıldızlı seçimlerden biri değil. Tam model listesinde yer alır.',
    fitTitle: 'Hangi Mac’ler {name} modelini çalıştırabilir?',
    fitIntro:
      'Bu derecelendirmeler, her bellek boyutundaki tipik bir Mac için Witlet’in kendi bellek formülünü kullanır. Uygulama sizin Mac’inizi ölçer; boş bellek azsa ya da çip okuma hızınızdan yavaş yazacaksa derecelendirmeyi düşürebilir.',
    fitColumns: { memory: 'Mac’teki bellek', fit: 'Belleğe göre uyum' },
    fitRow: '{n} GB bellekli Mac',
    howTitle: '{name} modeli Witlet’te nasıl çalıştırılır',
    steps: [
      'Witlet’i Mac App Store’dan indirip açın. Kurulum, Mac’inizin çipini, belleğini ve depolama alanını denetler.',
      'İstediğiniz yardım türünü seçin. Model listesinde, gerçek model adlarının görünmesi için Teknik Ayrıntılar’ı açın.',
      '{name} modelini seçip indirmeyi başlatın ({size}). Witlet, dosyalar ulaştığında onları denetler.',
      'İndirme bitince sohbet açılır. O andan itibaren çevrimdışı çalışır.',
      'Witlet’i zaten kullanıyor musunuz? Pencere ▸ Modeller’i açın (Shift-Komut-M), {name} modelini bulup indirin. Siz sohbete devam ederken arka planda iner.',
    ],
    faq: {
      memoryQ: '{name} modeli ne kadar bellek gerektirir?',
      memoryA:
        'Witlet, uzun bir gündelik konuşmayı yürütürken yaklaşık {memory} bellek gerekeceğini tahmin eder. Tipik bir Mac’te “İyi uyum” veya daha iyi bir dereceye ilk kez {n} GB bellekle ulaşır.',
      sizeQ: '{name} modelinin indirme boyutu ne kadar?',
      sizeA:
        '{size}. Witlet, hiçbir şey başlamadan önce boyutu gösterir, dosyalar ulaştığında onları denetler ve indirme kesilirse kaldığı yerden devam eder.',
      picturesQ: '{name} modeli resimlere bakabilir mi?',
      picturesYes:
        'Evet. Her mesaja en fazla dört resim ekleyebilir, yapıştırabilir veya sürükleyip bırakabilirsiniz. Resimler Mac’inizde küçültülür ve sohbetle birlikte kaydedilir.',
      picturesNo:
        'Hayır. Yalnızca metin okur ve yazar. Yine de belgelerle ilgili soruları yanıtlayabilir, çünkü Witlet PDF’leri, Word dosyalarını ve hesap tablolarını Mac’inizde metne dönüştürür. Resimler için “Metin ve resimler” olarak işaretlenmiş bir model seçin.',
      offlineQ: '{name} modeli internet olmadan çalışır mı?',
      offlineA:
        'Evet, indirme bittikten sonra. Model Mac’inizde çalışır; bu yüzden sohbet uçak modunda da çalışmayı sürdürür.',
    },
  },

  memory: {
    metaTitle: '{n} GB Mac için çevrimdışı yapay zekâ modelleri — Witlet',
    description:
      '{n} GB bellekli bir Mac çevrimdışı neleri çalıştırabilir: Witlet’in yıldızladığı üç model, indirme boyutları ve katalogdaki her modelin uyumu.',
    title: '{n} GB bellekli Mac için yapay zekâ modelleri',
    intro:
      '{n} GB bellekli bir Mac’te Witlet, yaklaşık {reserved} belleğin macOS’e ve günlük uygulamalara kalacağını varsayar. Geriye kalan, hangi yapay zekâ modellerinin iyi çalışacağını belirler. Aşağıda önce Witlet’in bu boyut için yıldızladığı üç model, sonra sunduğu tüm modeller yer alıyor.',
    listLabel: '{n} GB bellekli Mac’ler',
    rows: {
      memory: 'Mac’teki bellek',
      reserved: 'macOS ve uygulamalar için ayrılan',
      limit: 'Bir modelin kullanabileceği en fazla bellek',
      picks: 'Yıldızlı modeller',
    },
    about: 'Yaklaşık {value}',
    picksTitle: 'Yıldızlı üç model',
    picksColumns: { option: 'Seçim', model: 'Model', size: 'İndirme', memory: 'Çalışırken bellek', fit: 'Belleğe göre uyum' },
    allTitle: '{n} GB bellekli bir Mac’te tüm modeller',
    allIntro:
      'Derecelendirmeler, bu boyuttaki tipik bir Mac için Witlet’in kendi bellek formülünü kullanır. Uygulama sizin Mac’inizi ölçer; boş bellek azsa ya da çip okuma hızınızdan yavaş yazacaksa derecelendirmeyi düşürebilir.',
    allColumns: { model: 'Model', type: 'Tür', size: 'İndirme', fit: 'Belleğe göre uyum' },
    steps: [
      'Mac’inizde ne kadar bellek olduğundan emin değil misiniz? Elma menüsünü açıp Bu Mac Hakkında’yı seçin.',
      'Witlet’i açın. Kurulum çipi, belleği ve depolama alanını okur, sonra bu Mac’in neleri çalıştırabileceğini tek cümleyle söyler.',
      'İstediğiniz yardım türünü, ardından yıldızlı modellerden birini seçip indirin.',
      'Çevrimdışı sohbet edin. Daha sonra model eklemek veya kaldırmak için Pencere ▸ Modeller’i açın (Shift-Komut-M).',
    ],
    faq: {
      pickQ: '{n} GB bellekli bir Mac’te hangi yapay zekâ modelini seçmeliyim?',
      pickA:
        'Witlet üç modeli yıldızlar. Hızlı ve hafif seçim: {a}. Dengeli seçim: {b}. En kapsamlı seçim: {c}. Uygulamada bunlar sade sözcüklerle anlatılır; Teknik Ayrıntılar açıkken adları da görünür.',
      otherQ: 'Mac’imde farklı miktarda bellek var. Hangi rehber geçerli?',
      otherA:
        'Witlet; 8, 16, 24, 32 ve 64 GB değerlerinden Mac’inizde bulunan en büyüğüne göre plan yapar. 18 GB bellekli bir Mac 16 GB, 96 GB bellekli bir Mac ise 64 GB olarak planlanır.',
      freezeQ: 'Bir model {n} GB bellekli bir Mac’i dondurabilir mi?',
      freezeA:
        'Witlet, macOS’in vereceğinden ya da şu anda boş olandan daha fazla bellek gerektiren bir modeli yüklemez. Bunun yerine sade bir mesaj görürsünüz. Diğer uygulamaları kapatmak, ucu ucuna sığan bir model için yeterli belleği boşaltabilir.',
      macsQ: 'Witlet hangi Mac’leri destekler?',
      macsA:
        'macOS 14 Sonoma veya daha yenisini çalıştıran Apple silicon’lu (M1 veya daha yeni) Mac’ler. Intel Mac’ler desteklenmez. Küçük modeller için 8 GB bellek yeterlidir; 16 GB veya daha fazlası daha rahattır.',
    },
  },

  use: {
    rows: {
      assistant: 'Witlet’teki asistan',
      purpose: 'Ne işe yarar',
      behaviour: 'Nasıl yanıt verir',
      models: 'Birlikte çalıştığı modeller',
      limits: 'Bilmeniz gerekenler',
    },
    modelsValue: 'Witlet’teki tüm modeller. Hepsinde belge eklenebilir.',
    steps: [
      'Kurulum sırasında “Göreviniz” adlı adımda “{label}” seçeneğini seçin.',
      'Daha sonra yeni bir sohbet başlatın, araç çubuğundaki asistan düğmesini tıklayın (Option-Komut-A) ve “{label}” asistanını seçin.',
      'Mesajınızı yazın ya da Shift-Komut-D ile dikte edin. Sorunuz bir belgeyle ilgiliyse Shift-Komut-A ile belgeyi ekleyin.',
      'Başka bir uygulamadayken metni seçin, Kontrol tuşuna basarak tıklayın ve Servisler ▸ Witlet’e Sor’u seçin.',
    ],
    items: {
      write: {
        label: 'Yaz ve yeniden yaz',
        metaTitle: 'Mac için çevrimdışı yapay zekâ yazma asistanı — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeliyle e-posta, mektup ve gönderi yazın, yeniden yazın. Witlet çevrimdışı çalışır; yazdıklarınız Mac’inizde kalır.',
        title: 'Mac’iniz için çevrimdışı bir yazma asistanı',
        intro:
          '“Yaz ve yeniden yaz”, Witlet’te yerleşik altı asistandan biridir. E-postalarda, mektuplarda ve gönderilerde yardımcı olur; Mac’inizde çalıştığı için taslaklarınız orada kalır.',
        purpose: 'E-postalar, mektuplar ve gönderiler, kendi üslubunuzla',
        behaviour: 'Ona sıcak ve anlaşılır olması, anlamınızı ve üslubunuzu koruması söylenir.',
        limits:
          '8 GB bellekli bir Mac’teki küçük bir model, 16 GB veya daha fazla bellekli bir Mac’teki büyük bir modele göre daha kısa ve daha basit metinler yazar.',
        faq: [
          {
            q: 'Yazdıklarım bir yere gönderiliyor mu?',
            a: 'Hayır. Model Mac’inizde çalışır ve sohbet orada saklanır. Model indirildikten sonra yazma işi internet bağlantısı olmadan yürür.',
          },
          {
            q: 'Kendi üslubumu korur mu?',
            a: 'Asistana anlamınızı ve üslubunuzu koruması söylenir. Sonucu göndermeden önce okuyun. Yanıtlar yanlış olabilir ya da size benzemeyebilir.',
          },
          {
            q: 'Mail’in ya da başka bir uygulamanın içinde kullanabilir miyim?',
            a: 'Evet. Herhangi bir uygulamada metni seçin, Kontrol tuşuna basarak tıklayın ve Servisler ▸ Witlet’e Sor’u seçin ya da Kontrol-Option-Komut-Boşluk tuşlarına basın. Panelde “Yanıt taslağı yaz” eylemi bulunur.',
          },
        ],
      },
      summarise: {
        label: 'Belgeleri özetle',
        metaTitle: 'Mac’te belgeleri çevrimdışı özetleme — Witlet',
        description:
          'Uzun raporların ve makalelerin önemli noktalarını Mac’inizdeki yapay zekâ modelinden alın. Witlet PDF, Word ve hesap tablolarını karşıya yüklemeden okur.',
        title: 'Belgeleri Mac’inizde çevrimdışı özetleyin',
        intro:
          '“Belgeleri özetle”, Witlet’te yerleşik altı asistandan biridir. Bir rapor ya da makale ekleyin ve önemli noktalarını isteyin. Dosya Mac’inizde okunur ve karşıya yüklenmez.',
        purpose: 'Uzun raporların ve makalelerin önemli noktaları',
        behaviour: 'Ona doğru, kısa ve sade bir dille özetlemesi söylenir.',
        limits:
          'Uzun bir belge parçalara bölünür ve modele yalnızca her soruyla en iyi eşleşen parçalar gider. 8 GB bellekli bir Mac’te en iyi sonucu kısa belgeler verir.',
        faq: [
          {
            q: 'Ne kadar uzun bir belgeyi özetleyebilir?',
            a: 'Bir mesaj, her biri en fazla 25 MB olan en fazla üç belge taşıyabilir. Uzun bir belge parçalara bölünür ve yalnızca sorunuzla en iyi eşleşen parçalar kullanılır; bu yüzden uzun bir dosyada her seferinde tek bir konuyu sorun.',
          },
          {
            q: 'Hangi dosyaları ekleyebilirim?',
            a: 'Taranmış olanlar dahil PDF’ler; Word, RTF, HTML, Markdown, düz metin ve kod dosyaları; Excel, CSV ve TSV hesap tabloları. Numbers dosyaları ve eski .xls biçimi okunamaz.',
          },
          {
            q: 'Belge karşıya yükleniyor mu?',
            a: 'Hayır. Witlet belgeyi Mac’inizde metne dönüştürür. Sohbet dosyanın kendisini değil, o metni saklar.',
          },
        ],
      },
      study: {
        label: 'Çalış ve açıkla',
        metaTitle: 'Mac için çevrimdışı yapay zekâ ders yardımcısı — Witlet',
        description:
          'Yeni konuların adım adım, açık anlatımını Mac’inizde çalışan bir yapay zekâ modelinden alın. Witlet çevrimdışı çalışır; sinyal yokken de yardımcı olur.',
        title: 'Mac’iniz için çevrimdışı bir çalışma yardımcısı',
        intro:
          '“Çalış ve açıkla”, Witlet’te yerleşik altı asistandan biridir. Ondan bir konuyu adım adım açıklamasını isteyin. Mac’inizde çalıştığı için sinyal olmadığında da çalışır.',
        purpose: 'Yeni konuların adım adım, açık anlatımı',
        behaviour: 'Ona sabırlı bir öğretmen olması, adım adım açıklaması ve anlayıp anlamadığınızı kontrol etmesi söylenir.',
        limits: 'Witlet sınavlar için resmî bir kaynak değildir. Önemli olan her şeyi ders materyalinizle karşılaştırın.',
        faq: [
          {
            q: 'İnternet bağlantısı olmadan çalışabilir miyim?',
            a: 'Evet. Model indirildikten sonra sohbet, uçak modu dahil, Mac’inizde çalışır.',
          },
          {
            q: 'Kendi notlarım ya da bir ders kitabı bölümü hakkında soru sorabilir miyim?',
            a: 'Evet. Her mesaja PDF ya da Word dosyası gibi en fazla üç belge ekleyin. Yanıtlar, alındıkları sayfayı ya da bölümü gösterir.',
          },
          {
            q: 'Açıklamalara güvenebilir miyim?',
            a: 'Körü körüne değil. Yanıtlar Mac’inizde çalışan bir modelden gelir; yanlış ya da eksik olabilirler. Sınavda sorulacak her şeyi kontrol edin.',
          },
        ],
      },
      translate: {
        label: 'Çevir',
        metaTitle: 'Mac’te yapay zekâ ile çevrimdışı metin çevirisi — Witlet',
        description:
          'Metinleri Mac’inizde çalışan bir yapay zekâ modeliyle çevirin. Witlet çevrimdışı çalışır ve bir çeviri hizmetine hiçbir şey göndermez.',
        title: 'Metinleri Mac’inizde çevrimdışı çevirin',
        intro:
          '“Çevir”, Witlet’te yerleşik altı asistandan biridir. Metni yapıştırın ya da dikte edin ve başka bir dilde isteyin. Model Mac’inizde çalıştığı için metin bir çeviri hizmetine gönderilmez.',
        purpose: 'Diller arasında doğal çeviriler',
        behaviour: 'Ona aslına sadık ve doğal biçimde çevirmesi, adları ve sayıları değiştirmemesi söylenir.',
        limits:
          'Hangi dillerin iyi sonuç verdiği, seçtiğiniz modele bağlıdır. Witlet her model için dil listesi vermez; bu yüzden önce kısa bir metinle deneyin.',
        faq: [
          {
            q: 'Hangi dilleri çevirebilir?',
            a: 'Bu, modele bağlıdır. Witlet her model için bir dil listesi yayımlamaz. Kontrol edebileceğiniz kısa bir metinle deneyin; sonuç zayıfsa daha büyük bir modele geçin.',
          },
          {
            q: 'Metnim bir çeviri hizmetine gönderiliyor mu?',
            a: 'Hayır. Model Mac’inizde çalışır. İndirme bittikten sonra çeviri internet bağlantısı olmadan çalışır.',
          },
          {
            q: 'Bütün bir belgeyi çevirebilir mi?',
            a: 'Bir belge ekleyip bölümlerini başka bir dilde isteyebilirsiniz. Uzun bir belge parçalara bölünür ve her soru için yalnızca bazıları kullanılır; bu yüzden Witlet, bir dosyanın tamamını sayfa sayfa çevirmeye yarayan bir araç değildir.',
          },
        ],
      },
      brainstorm: {
        label: 'Fikir üret ve planla',
        metaTitle: 'Mac’te çevrimdışı yapay zekâyla fikir ve plan üretme — Witlet',
        description:
          'Fikirler, adlar, ana hatlar ve planları Mac’inizde çalışan bir yapay zekâ modelinden alın. Witlet çevrimdışı çalışır; bitmemiş fikirler Mac’inizde kalır.',
        title: 'Mac’inizde çevrimdışı fikir üretin ve planlayın',
        intro:
          '“Fikir üret ve planla”, Witlet’te yerleşik altı asistandan biridir. Ondan fikir, ad, ana hat ya da bir plan isteyin. Mac’inizde çalıştığı için ilk fikirleriniz gizli kalır.',
        purpose: 'Fikirler, adlar, ana hatlar ve planlar',
        behaviour: 'Ona yaratıcı bir ortak olması, çeşitli ve uygulanabilir fikirler sunması söylenir.',
        limits:
          'Model, eğitiminden sonrasına dair hiçbir şey bilmez ve internette hiçbir şeye bakamaz. Bilgileri, tarihleri ve fiyatları kendiniz kontrol edin.',
        faq: [
          {
            q: 'Fikir bulmak için web’de arama yapabilir mi?',
            a: 'Hayır. Witlet web’de gezinmez. Fikirler Mac’inizdeki modelden gelir; bu yüzden bilgileri, tarihleri ve fiyatları kendiniz kontrol edin.',
          },
          {
            q: 'Birbiriyle ilgili sohbetleri bir arada tutabilir miyim?',
            a: 'Evet. Bunları bir projeye, yani kenar çubuğundaki adlandırılmış bir klasöre koyun. Bir projenin yeni sohbetler için kendi asistanı olabilir.',
          },
          {
            q: 'Yazdığı bir planı kaydedebilir miyim?',
            a: 'Evet. Sohbeti düz metin, Markdown veya PDF olarak dışa aktarın ya da son yanıtı Shift-Komut-C ile kopyalayın.',
          },
        ],
      },
      code: {
        label: 'Kod yardımı',
        metaTitle: 'Mac için çevrimdışı yapay zekâ kodlama yardımcısı — Witlet',
        description:
          'Mac’inizdeki bir yapay zekâ modeliyle kod açıklayın, düzeltin, yazın. Witlet çevrimdışı çalışır, yanıtlarda kodu renklendirir; kaynağınız Mac’inizde kalır.',
        title: 'Mac’iniz için çevrimdışı bir kodlama yardımcısı',
        intro:
          '“Kod yardımı”, Witlet’te yerleşik altı asistandan biridir. Kodu yapıştırın ve açıklamasını, düzeltmesini ya da bir şey yazmasını isteyin. Model Mac’inizde çalıştığı için kaynak kodunuz hiçbir yere gönderilmez.',
        purpose: 'Kodu açıkla, düzelt ve yaz',
        behaviour: 'Ona dikkatli olması, düzeltmeleri kısaca açıklaması ve kodu göstermesi söylenir.',
        limits:
          '8 GB bellekli bir Mac’te kısa kod parçaları için yeterlidir. Daha büyük kod parçaları için 16 GB veya daha fazlası daha iyidir. Witlet kodu çalıştırmaz ve test etmez.',
        faq: [
          {
            q: 'Kodum bir sunucuya gönderiliyor mu?',
            a: 'Hayır. Model Mac’inizde çalışır ve sohbet orada saklanır.',
          },
          {
            q: 'Kaynak dosyalarımı okuyabilir mi?',
            a: 'Evet. Her mesaja, her biri en fazla 25 MB olan en fazla üç dosya ekleyin. Kaynak kodu, JSON ve günlük dosyaları metin olarak okunur.',
          },
          {
            q: 'Hangi programlama dillerini bilir?',
            a: 'Bu, seçtiğiniz modele bağlıdır. Witlet her model için dil listesi vermez. Yanıtlardaki kod, diline göre renklendirilir.',
          },
        ],
      },
    },
  },

  documents: {
    rows: {
      files: 'Dosya türleri',
      perMessage: 'Bir mesajda',
      models: 'Birlikte çalıştığı modeller',
      read: 'Nerede okunur',
      cites: 'Yanıtların gösterdiği yer',
      kept: 'Sohbetin sakladığı',
      cannot: 'Okuyamadıkları',
    },
    perMessageValue: 'En fazla {count} belge; her biri en çok {mb} MB',
    modelsValue: 'Tüm modeller; yalnızca görebilenler değil',
    readValue: 'Mac’inizde. Hiçbir şey karşıya yüklenmez.',
    keptValue: 'Dosya değil, okuduğu metin',
    cites: { page: 'Sayfa', section: 'Bölüm', row: 'Çalışma sayfası ve satır' },
    steps: [
      'Witlet’te bir sohbet açın.',
      'Mesaj kutusundaki ataşı tıklayın (Shift-Komut-A), dosyayı mesaj kutusuna sürükleyip bırakın ya da Finder’da kopyalayıp yapıştırın.',
      'Sorunuzu sorun. Ek sorular da belgeyi kullanmayı sürdürür.',
      'Finder’da dosyaları seçip Kontrol tuşuna basarak tıklayabilir ve Servisler ▸ Dosyalar Hakkında Witlet’e Sor’u da seçebilirsiniz.',
    ],
    commonFaq: [
      {
        q: 'Dosyam karşıya yükleniyor mu?',
        a: 'Hayır. Witlet dosyayı Mac’inizde metne dönüştürür; yanıt veren model de Mac’inizde çalışır. Sohbet dosyayı değil, metni saklar.',
      },
      {
        q: 'Belge ne kadar uzun olabilir?',
        a: 'Bir dosya en fazla 25 MB olabilir ve bir mesaj en fazla üç dosya taşıyabilir. Uzun bir belge parçalara bölünür ve modele yalnızca her soruyla en iyi eşleşen parçalar gider. Bağlam göstergesi bunun ne zaman olduğunu gösterir.',
      },
    ],
    items: {
      pdf: {
        label: 'PDF',
        metaTitle: 'Mac’te PDF ile çevrimdışı sohbet — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeline PDF hakkında sorular sorun. Witlet yerelde okur, hiçbir şeyi karşıya yüklemez ve yanıtlarda sayfayı gösterir.',
        title: 'Mac’inizde bir PDF ile çevrimdışı sohbet edin',
        intro:
          'Witlet bir PDF’i Mac’inizde okur ve onunla ilgili sorular sormanızı sağlar. Dosya karşıya yüklenmez ve yanıtlar, alındıkları sayfayı gösterir.',
        cannot: 'Parolayla korunan PDF’ler. Parolayı kaldırıp dosyayı yeniden ekleyin.',
        faq: [
          {
            q: 'Taranmış bir PDF’i okuyabilir mi?',
            a: 'Evet. Taranmış sayfalar Mac’inizde metin tanıma ile okunur. Hiçbir sözcük seçilemezse Witlet bunu söyler.',
          },
          {
            q: 'Parolalı bir PDF’i açabilir mi?',
            a: 'Hayır. Önce parolayı kaldırın, sonra dosyayı yeniden ekleyin.',
          },
        ],
      },
      'scanned-pdf': {
        label: 'Taranmış PDF',
        metaTitle: 'Mac’te taranmış PDF’e çevrimdışı soru sorma — Witlet',
        description:
          'Witlet taranmış PDF sayfalarını Mac’inizde metin tanıma ile okur, sonra yerel bir yapay zekâ modeliyle soruları yanıtlar. Hiçbir şey karşıya yüklenmez.',
        title: 'Taranmış bir PDF hakkında çevrimdışı soru sorun',
        intro:
          'Taranmış bir PDF metin değil, sayfa resimleri içerir. Witlet sözcükleri Mac’inizde tanır, sonra onlarla ilgili sorular sormanızı sağlar. Bir tanıma hizmetine hiçbir şey gönderilmez.',
        cannot: 'Boş sayfalar ya da yazı içermeyen resimler gibi, hiçbir sözcüğün seçilemediği taramalar. Witlet bunu söyler.',
        faq: [
          {
            q: 'Tarama bir tanıma hizmetine gönderiliyor mu?',
            a: 'Hayır. Sözcükler Mac’inizde tanınır.',
          },
          {
            q: 'Görebilen bir model gerekir mi?',
            a: 'Hayır. Taranmış sayfalar önce metne dönüşür; bu yüzden her modelle çalışır.',
          },
        ],
      },
      word: {
        label: 'Word',
        metaTitle: 'Mac’te Word belgesiyle çevrimdışı sohbet — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeline Word dosyası (.docx veya .doc) hakkında sorular sorun. Witlet onu yerelde okur, yanıtlarda bölümü gösterir.',
        title: 'Mac’inizde bir Word belgesiyle çevrimdışı sohbet edin',
        intro:
          'Witlet hem .docx hem de eski .doc biçimindeki Word dosyalarını Mac’inizde okur ve onlarla ilgili sorular sormanızı sağlar. Bunun için Word’ün yüklü olması gerekmez ve dosya karşıya yüklenmez.',
        cannot: 'Word dosyaları için bildirilen bir kısıt yok. Okunacak metni olmayan dosya bildirilir.',
        faq: [
          {
            q: 'Microsoft Word’ün yüklü olması gerekir mi?',
            a: 'Hayır. Witlet dosyayı kendisi okur.',
          },
          {
            q: 'Belgemi değiştirir mi?',
            a: 'Hayır. Witlet dosyayı yalnızca okur. Bir yanıtı kullanmak için kopyalayıp belgenize yapıştırın.',
          },
        ],
      },
      excel: {
        label: 'Excel',
        metaTitle: 'Mac’te Excel dosyasına çevrimdışı soru sorma — Witlet',
        description:
          'Mac’inizdeki bir yapay zekâ modeline Excel çalışma kitabı (.xlsx) hakkında soru sorun. Witlet her sayfayı tablo olarak okur; yanıtlar satırı gösterebilir.',
        title: 'Bir Excel dosyası hakkında çevrimdışı soru sorun',
        intro:
          'Witlet bir Excel çalışma kitabını (.xlsx) Mac’inizde, her çalışma sayfası bir tablo olacak şekilde okur ve onunla ilgili sorular sormanızı sağlar. Yanıtlar, alındıkları çalışma sayfasını ve satırı gösterebilir.',
        cannot:
          'Eski .xls biçimi ve Numbers dosyaları. .xls dosyasını .xlsx veya CSV olarak kaydedin. Numbers’da Dosya ▸ Şuraya Aktar ▸ Excel ya da CSV’yi seçin.',
        faq: [
          {
            q: '.xls ya da Numbers dosyalarını okuyabilir mi?',
            a: 'Hayır. .xls dosyasını Excel Çalışma Kitabı (.xlsx) veya CSV olarak kaydedin. Numbers’da Dosya ▸ Şuraya Aktar ▸ Excel ya da CSV’yi seçin, sonra o dosyayı ekleyin.',
          },
          {
            q: 'Hesapları benim yerime yapabilir mi?',
            a: 'Tabloyla ilgili soruları yanıtlayabilir, ama bir model aritmetikte hata yapabilir. Toplamları hesap tablonuzda kontrol edin.',
          },
        ],
      },
      csv: {
        label: 'CSV',
        metaTitle: 'Mac’te CSV dosyasına çevrimdışı soru sorma — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeline CSV veya TSV dosyası hakkında sorular sorun. Witlet onu yerelde tablo olarak okur; yanıtlar satırı gösterebilir.',
        title: 'Bir CSV dosyası hakkında çevrimdışı soru sorun',
        intro:
          'Witlet CSV ve TSV dosyalarını Mac’inizde tablo olarak okur ve onlarla ilgili sorular sormanızı sağlar. Yanıtlar, alındıkları satırı gösterebilir ve dosya karşıya yüklenmez.',
        cannot: 'CSV ve TSV dosyaları için bildirilen bir kısıt yok. Okunacak metni olmayan dosya bildirilir.',
        faq: [
          {
            q: 'Sekmeyle ayrılmış dosyaları da okur mu?',
            a: 'Evet. Hem virgülle ayrılmış (.csv) hem de sekmeyle ayrılmış (.tsv) dosyalar tablo olarak okunur.',
          },
          {
            q: 'Hesapları benim yerime yapabilir mi?',
            a: 'Tabloyla ilgili soruları yanıtlayabilir, ama bir model aritmetikte hata yapabilir. Toplamları bir hesap tablosunda kontrol edin.',
          },
        ],
      },
      markdown: {
        label: 'Markdown',
        metaTitle: 'Mac’te Markdown notlarıyla çevrimdışı sohbet — Witlet',
        description:
          'Mac’inizdeki yapay zekâ modeline Markdown dosyaları hakkında soru sorun. Witlet .md dosyalarını yerelde okur, sohbetleri Markdown olarak da dışa aktarır.',
        title: 'Mac’inizde Markdown notlarıyla çevrimdışı sohbet edin',
        intro:
          'Witlet Markdown dosyalarını (.md ve .markdown) Mac’inizde okur ve onlarla ilgili sorular sormanızı sağlar. Yanıtlar biçimlendirilmiş metinle yazılır ve bir sohbet Markdown olarak dışa aktarılabilir.',
        cannot: 'Markdown dosyaları için bildirilen bir kısıt yok. Okunacak metni olmayan dosya bildirilir.',
        faq: [
          {
            q: 'Yanıtı Markdown olarak geri alabilir miyim?',
            a: 'Evet. Sohbeti Shift-Komut-E ile Markdown olarak dışa aktarın. Dosyada başlığı, modeli ve tarihleri içeren bir YAML front matter bölümü bulunur.',
          },
          {
            q: 'Kaç Markdown dosyası ekleyebilirim?',
            a: 'Mesaj başına, her biri en fazla 25 MB olan en fazla üç dosya.',
          },
        ],
      },
      text: {
        label: 'Düz metin',
        metaTitle: 'Mac’te metin ve günlük dosyasıyla çevrimdışı sohbet — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeline düz metin ve günlük dosyaları hakkında sorular sorun. Witlet onları yerelde okur; hiçbir şey karşıya yüklenmez.',
        title: 'Bir metin ya da günlük dosyasıyla çevrimdışı sohbet edin',
        intro:
          'Witlet düz metin ve günlük dosyalarını Mac’inizde okur ve onlarla ilgili sorular sormanızı sağlar. Hiçbir şey karşıya yüklenmez; böylece özel ayrıntılar içeren bir günlük Mac’inizde kalır.',
        cannot: 'Metin dosyaları için bildirilen bir kısıt yok. Okunacak metni olmayan dosya bildirilir.',
        faq: [
          {
            q: 'Çok uzun bir günlük dosyasını okuyabilir mi?',
            a: 'Bir dosya en fazla 25 MB olabilir. Uzun bir dosya parçalara bölünür ve modele yalnızca sorunuzla en iyi eşleşen parçalar gider; bu yüzden sorduğunuz hatayı ya da zamanı belirtin.',
          },
          {
            q: 'Dosya olmadan metin yapıştırabilir miyim?',
            a: 'Evet. Metni mesaj kutusuna yapıştırın ya da başka bir uygulamada seçip Servisler ▸ Witlet’e Sor’u seçin.',
          },
        ],
      },
      code: {
        label: 'Kod ve JSON',
        metaTitle: 'Mac’te kod ve JSON dosyalarına çevrimdışı soru sorma — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeline kaynak kodu ve JSON dosyaları hakkında soru sorun. Witlet onları yerelde okur; kodunuz hiçbir yere gönderilmez.',
        title: 'Kod ve JSON dosyaları hakkında çevrimdışı soru sorun',
        intro:
          'Witlet kaynak kodu ve JSON dosyalarını Mac’inizde metin olarak okur ve onlarla ilgili sorular sormanızı sağlar. Model yerelde çalıştığı için kodunuz bir sunucuya gönderilmez.',
        cannot: 'Witlet kodu okur. Çalıştırmaz ve test etmez.',
        faq: [
          {
            q: 'Kaç dosya ekleyebilirim?',
            a: 'Mesaj başına, her biri en fazla 25 MB olan en fazla üç dosya.',
          },
          {
            q: 'Yanıtlardaki kod vurgulanır mı?',
            a: 'Evet. Yanıtlardaki kod diline göre renklendirilir ve kopyalamak için bir düğme bulunur.',
          },
        ],
      },
      html: {
        label: 'HTML',
        metaTitle: 'Mac’te HTML dosyasıyla çevrimdışı sohbet — Witlet',
        description:
          'Mac’inizdeki bir yapay zekâ modeline kaydedilmiş bir web sayfası hakkında soru sorun. Witlet HTML dosyasının metnini yerelde okur, hiçbir şey yüklemez.',
        title: 'Mac’inizde bir HTML dosyasıyla çevrimdışı sohbet edin',
        intro:
          'Witlet kaydedilmiş bir HTML dosyasının metnini Mac’inizde okur ve onunla ilgili sorular sormanızı sağlar. Betikler ve stiller dışarıda bırakılır; yanıtların gösterdiği bölümleri başlıklar belirler.',
        cannot: 'Web adresleri. Witlet web sayfalarını kendisi açmaz; bu yüzden önce sayfayı dosya olarak kaydedin.',
        faq: [
          {
            q: 'Ona bir web adresi verebilir miyim?',
            a: 'Hayır. Witlet web sayfalarını açmaz. Sayfayı HTML dosyası olarak kaydedin ya da tarayıcınızda metni seçip Servisler ▸ Witlet’e Sor’u seçin.',
          },
          {
            q: 'Sayfadaki resimleri okur mu?',
            a: 'Hayır. HTML dosyasının metnini okur.',
          },
        ],
      },
      rtf: {
        label: 'RTF',
        metaTitle: 'Mac’te RTF belgesiyle çevrimdışı sohbet — Witlet',
        description:
          'Mac’inizde çalışan bir yapay zekâ modeline RTF ve RTFD belgeleri hakkında sorular sorun. Witlet onları yerelde okur; hiçbir şey karşıya yüklenmez.',
        title: 'Mac’inizde bir RTF belgesiyle çevrimdışı sohbet edin',
        intro:
          'Witlet zengin metin belgelerini (.rtf ve .rtfd) Mac’inizde okur ve onlarla ilgili sorular sormanızı sağlar. Dosya karşıya yüklenmez.',
        cannot: 'RTF dosyaları için bildirilen bir kısıt yok. Okunacak metni olmayan dosya bildirilir.',
        faq: [
          {
            q: '.rtfd dosyalarını da okur mu?',
            a: 'Evet. Witlet hem .rtf hem de .rtfd belgelerini okur.',
          },
          {
            q: 'Belgemi değiştirir mi?',
            a: 'Hayır. Witlet dosyayı yalnızca okur.',
          },
        ],
      },
    },
  },

  features: {
    items: {
      'quick-ask': {
        label: 'Quick Ask',
        metaTitle: 'Mac uygulamalarından çevrimdışı yapay zekâ: Quick Ask — Witlet',
        description:
          'Herhangi bir Mac uygulamasında metni seçin ve Servisler menüsünden ya da bir kestirmeyle Witlet’e sorun. Küçük bir panel Mac’inizde yanıt verir.',
        title: 'Quick Ask ile her Mac uygulamasından sorun',
        intro:
          'Quick Ask, içinde bulunduğunuz uygulamanın üzerinde açılan küçük bir paneldir. Metni seçin, bir soru sorun ya da hızlı bir eylem seçin; Mac’inizdeki model yanıt verir. Siz istemedikçe paneldeki hiçbir şey kaydedilmez.',
        rows: [
          ['Nasıl açılır', 'Kontrol-Option-Komut-Boşluk ile, her yerden, tam ekran uygulamaların üzerinde bile'],
          ['Seçili metinden', 'Servisler ▸ Witlet’e Sor ya da Servisler ▸ Witlet ile Özetle'],
          ['Finder’daki dosyalardan', 'Servisler ▸ Dosyalar Hakkında Witlet’e Sor'],
          ['Hızlı eylemler', 'Özetle, Açıkla, Önemli noktalar, Yanıt taslağı yaz (Komut-1 ile Komut-4 arası)'],
          ['Kaydedilen', 'Witlet’te Devam Et’i seçmedikçe hiçbir şey. Panel 10 dakika gizli kaldıktan sonra temizlenir.'],
          ['İzinler', 'Ek izin gerekmez'],
        ],
        steps: [
          'Mail’de, Safari’de ya da başka bir uygulamada metni seçin.',
          'Seçimi Kontrol tuşuna basarak tıklayın ve Servisler ▸ Witlet’e Sor’u seçin ya da Kontrol-Option-Komut-Boşluk tuşlarına basın.',
          'Bir soru yazın ya da “Özetle” veya “Yanıt taslağı yaz” gibi hızlı bir eylem seçin.',
          'Yanıtı Shift-Komut-C ile kopyalayın ya da kayıtlı bir sohbet olarak saklamak için Witlet’te Devam Et’i seçin.',
        ],
        faq: [
          {
            q: 'Klavye kestirmesini değiştirebilir miyim?',
            a: 'Evet. Değiştirmek ya da kapatmak için Witlet ▸ Ayarlar ▸ Quick Ask’i açın. Tuşlar zaten kullanılıyorsa Witlet bunu söyler ve eskilerini korur.',
          },
          {
            q: 'Witlet’in açık olması gerekir mi?',
            a: 'Kestirme açıkken Witlet, son penceresi kapandıktan sonra da çalışmayı sürdürür. Ayarlar ▸ Quick Ask’te, oturum açtığınızda açılmasını da sağlayabilirsiniz.',
          },
          {
            q: 'Seçili metin bir yere gönderiliyor mu?',
            a: 'Hayır. macOS seçimi Mac’inizde Witlet’e verir; yanıt veren model de orada çalışır.',
          },
        ],
      },
      dictation: {
        label: 'Dikte',
        metaTitle: 'Mac’te çevrimdışı yapay zekâ sohbetine dikte — Witlet',
        description:
          'Mac için Witlet’te mesajınızı söyleyin. Konuşma yalnızca Mac’inizde tanınır, sunucuya başvurulmaz ve siz mesajı gönderene kadar hiçbir şey gönderilmez.',
        title: 'Mesajınızı Mac’inizde dikte edin',
        intro:
          'Witlet’te mesajınızı söyleyebilir, sözcüklerin siz konuştukça mesaj kutusunda belirdiğini görebilirsiniz. Konuştuğunuz dili seçer ve bir kez indirirsiniz. Ardından konuşma Mac’inizde tanınır ve ses hiçbir yere gönderilmez.',
        rows: [
          ['Nasıl başlar', 'Mesaj kutusundaki mikrofonla ya da Shift-Komut-D ile'],
          ['Tanıma', 'Yalnızca Mac’inizde'],
          ['Diller', '95 dil ve değişke, her biri bir kez indirilir (yaklaşık 35 MB)'],
          ['Sözcükler nereye gider', 'Siz konuştukça mesaj kutusuna, imlecin bulunduğu yere'],
          ['Saklanan', 'Gönderdiğiniz metin. Ses kaydı saklanmaz.'],
          ['Vazgeçme', 'Esc tuşu dikte edilen sözcükleri geri alır'],
          ['Seçenekler', 'Başka bir mikrofonu, dili ya da Kaydetmek için basılı tut’u seçmek için mikrofonu çift tıklayın'],
          ['İzinler', 'macOS ilk seferde mikrofon için izin ister'],
        ],
        steps: [
          'Mesaj kutusundaki mikrofonu tıklayın ya da Shift-Komut-D tuşlarına basın.',
          'İlk seferde konuştuğunuz dili seçip indirin, sonra macOS sorduğunda mikrofona izin verin.',
          'Konuşun. Sözcükler siz konuştukça mesaj kutusunda belirir; aynı anda yazabilirsiniz de.',
          'Durdurmak için mikrofonu yeniden tıklayın ya da Return tuşuna basın. İsterseniz sözcükleri düzenleyin, sonra gönderin.',
        ],
        faq: [
          {
            q: 'Sesim bir sunucuya gönderiliyor mu?',
            a: 'Hayır. Konuşma Mac’inizde tanınır ve sunucuya başvurulmaz. İnternet yalnızca dili indirmek için bir kez kullanılır.',
          },
          {
            q: 'Hangi dillerde dikte edebilirim?',
            a: '95 dil ve değişkede. Dilinizi Ayarlar ▸ Ses bölümünde değiştirebilir, indirilenleri de orada silebilirsiniz. Konuşma, Tagalogca ve Haiti Kreyolu için kullanılamaz.',
          },
          {
            q: 'Ses kaydı saklanıyor mu?',
            a: 'Hayır. Sözcükler mesaj kutusuna gider ve ses saklanmaz.',
          },
          {
            q: 'Dikte başlamıyor. Neyi kontrol etmeliyim?',
            a: 'Ayarlar ▸ Ses bölümünde bir konuşulan dil seçtiğinizi ve Sistem Ayarları’nda Witlet’in mikrofonu kullanmasına izin verildiğini kontrol edin. Mikrofon kapalıysa mesaj kutusu bunu söyler ve Sistem Ayarları’nı açabilir.',
          },
        ],
      },
      'voice-mode': {
        label: 'Ses Modu',
        metaTitle: 'Mac, iPhone ve iPad’de çevrimdışı yapay zekâyla konuşma — Witlet',
        description:
          'Witlet’te bir yapay zekâ modeliyle eller serbest konuşun. Dinler, sesli yanıt verir ve araya girdiğinizde durur. Sesiniz aygıtınızda kalır.',
        title: 'Modelinizle eller serbest konuşun',
        intro:
          'Ses Modu’nda yazmak yerine modelle konuşursunuz. Witlet dinler, duraksadığınızda söylediklerinizi gönderir ve yanıtı yazılırken sesli okur. Her şey yalnızca aygıtınızda olur.',
        rows: [
          ['Nasıl başlar', 'Mesaj kutusundaki ses dalgası düğmesiyle ya da Mac’te Kontrol-Komut-V ile'],
          ['Nerede çalışır', 'Mac, iPhone ve iPad'],
          ['Diller', '95 dil ve değişke, her biri bir kez indirilir (yaklaşık 35 MB)'],
          ['Araya girme', 'Yanıt sırasında konuşun, yanıt durur'],
          ['Saklanan', 'Sözcükler, sohbette. Ses kaydı saklanmaz.'],
          ['Ayarlar', 'Ayarlar ▸ Ses: dil, ses ve konuşma hızı'],
        ],
        steps: [
          'Bir sohbet açıp ses dalgası düğmesine basın ya da Mac’te Sohbet ▸ Sesli Sohbet Başlat’ı seçin.',
          'İlk seferde konuştuğunuz dili seçin, indirin ve mikrofona izin verin.',
          'Konuşun. Duraksadığınızda Witlet söylediklerinizi gönderir ve yanıtı sesli okur.',
          'Araya girmek için konuşmanız yeter. Bitirdiğinizde konuşmanın tamamı sohbettedir.',
        ],
        faq: [
          {
            q: 'Sesim bir sunucuya gönderiliyor mu?',
            a: 'Hayır. Konuşma aygıtınızda metne dönüştürülür, yanıtı da Apple’ın seslerinden biri aygıtınızda okur. Ses kaydı saklanmaz.',
          },
          {
            q: 'Ses Modu çevrimdışı çalışır mı?',
            a: 'Evet, bir model ve diliniz indirildikten sonra çalışır.',
          },
          {
            q: 'Konuşmayı bırakırsam ne olur?',
            a: 'Yaklaşık 30 saniyelik sessizlikten sonra Witlet duraklar ve mikrofonu kapatır. Hazır olduğunuzda yeniden başlatın.',
          },
        ],
      },
      'iphone-ipad': {
        label: 'iPhone ve iPad',
        metaTitle: 'iPhone ve iPad’de özel, çevrimdışı yapay zekâ — Witlet',
        description:
          'Witlet ile iPhone’unuzda ya da iPad’inizde yapay zekâ modeli çalıştırın. Çevrimdışı sohbet edin; fotoğraf, tarama ve dosyaları sorun. Hesap gerekmez.',
        title: 'iPhone ve iPad’de Witlet',
        intro:
          'Witlet, yapay zekâ modellerini iPhone ve iPad’de de Mac’teki gibi çalıştırır. Kurulum aygıtı denetler, belleğine uyan modelleri önerir ve seçtiğinizi indirir. Ardından sohbet çevrimdışı çalışır.',
        rows: [
          ['Gereken', 'iOS ya da iPadOS 17 veya daha yenisi. Aygıt model çalıştıramıyorsa kurulum bunu söyler.'],
          ['Sohbetler', 'iPhone’da listeyi açmak için sohbeti kaydırın. iPad’de liste sohbetin yanında durabilir.'],
          ['Ekleme', 'Fotoğraflar, kamerayla çektikleriniz, taranan belgeler ve dosyalar'],
          ['Konuşma', 'Dikte için mikrofona dokunun ya da basılı tutup bitince bırakın'],
          ['Okuyamadığı', 'Word dosyaları. Önce PDF olarak dışa aktarın.'],
          ['Yalnızca Mac’te', 'Kitaplık, Toplantılar, Quick Ask, Kestirmeler ve yerel sunucu'],
        ],
        steps: [
          'iPhone’unuzda ya da iPad’inizde Witlet’i App Store’dan indirip açın.',
          'Kurulumun aygıtı denetlemesini bekleyin, sonra istediğiniz yardım türünü seçin.',
          'Önerilen bir modeli seçip indirin. Uygulamadan çıksanız da indirme sürer.',
          'Yazın, dikte edin ya da sesli sohbet başlatın. Uçak modunda da çalışır.',
        ],
        faq: [
          {
            q: 'Sohbetlerim Mac’imle eşzamanlanır mı?',
            a: 'Hayır. Sohbetler yazdığınız aygıtta kalır. Bir sohbeti kendiniz dışa aktarabilir ya da paylaşabilirsiniz.',
          },
          {
            q: 'iPhone’um hangi modelleri çalıştırabilir?',
            a: 'Bu, iOS’in Witlet’e kullandırdığı belleğe bağlıdır. 4 GB’lık aygıtlara yalnızca en küçük modeller sunulur. Her model, indirmeden önce ne kadar uyduğunu gösterir.',
          },
          {
            q: 'Yanıt sırasında uygulamadan çıkarsam ne olur?',
            a: 'iOS arka planda modeli durdurur. Yazılanlar saklanır ve döndüğünüzde yanıtı sürdürebilirsiniz.',
          },
        ],
      },
      pictures: {
        label: 'Resimler',
        metaTitle: 'Mac’te çevrimdışı yapay zekâya resimle soru sorma — Witlet',
        description:
          'Mac için Witlet’te, görebilen bir modelle her mesaja en fazla dört resim ekleyin. Resimler Mac’inizde küçültülüp kaydedilir, asla karşıya yüklenmez.',
        title: 'Görebilen bir modele resimler hakkında soru sorun',
        intro:
          'Witlet’teki modellerin bazıları metin okumanın yanı sıra resimlere de bakabilir. Bir fotoğraf, ekran görüntüsü ya da şema ekleyip onunla ilgili soru sorun. Resim Mac’inizde kalır.',
        rows: [
          ['Gereken', 'Model listesinde “Metin ve resimler” olarak işaretlenmiş bir model'],
          ['Bir mesajda', 'En fazla 4 resim'],
          ['Nasıl eklenir', 'Ataşla (Shift-Komut-A), yapıştırarak ya da mesaj kutusuna bırakarak'],
          ['Hazırlık', 'Mac’inizde küçültülür ve sohbetle birlikte küçük JPEG’ler olarak kaydedilir'],
          ['Karşıya yükleme', 'Asla'],
        ],
        steps: [
          'Pencere ▸ Modeller’i açın (Shift-Komut-M) ve “Metin ve resimler” olarak işaretlenmiş bir model indirin.',
          'Bu modeli kullanan bir sohbette ataşı tıklayın ya da resmi mesaj kutusuna yapıştırın veya bırakın.',
          'Resimle ilgili sorunuzu sorun.',
        ],
        faq: [
          {
            q: 'Hangi modeller resimleri görebilir?',
            a: 'Model listesinde “Metin ve resimler” olarak işaretlenmiş olanlar. Bu sitedeki model rehberleri, her modelin görüp göremediğini belirtir.',
          },
          {
            q: 'Yalnızca metinle çalışan bir modelde ne olur?',
            a: 'Yalnızca metinle çalışan bir model resimlere bakamaz. Bunun yerine Witlet, belgelerde yaptığı gibi resimdeki sözcükleri Mac’inizde metne dönüştürür; böylece onlar hakkında yine soru sorabilirsiniz.',
          },
          {
            q: 'Resimlerim karşıya yükleniyor mu?',
            a: 'Hayır. Mac’inizde küçültülür ve o sohbetle birlikte kaydedilir.',
          },
        ],
      },
      tables: {
        label: 'Resimlerden tablolar',
        metaTitle: 'Mac’te resimdeki tabloyu Excel’e dönüştürme — Witlet',
        description:
          'Mac için Witlet, fotoğraf ya da ekran görüntüsündeki tabloyu bulup ızgara olarak gösterir. Denetleyin, düzeltin, kopyalayın, CSV ya da Excel kaydedin.',
        title: 'Bir tablonun resmini hesap tablosuna dönüştürün',
        intro:
          'Witlet’e basılı bir tablonun fotoğrafını ya da ekran görüntüsünü verin; tabloyu resmin yanında bir ızgara olarak gösterir. Denetleyin, gerekeni düzeltin, sonra kopyalayın ya da dosya olarak kaydedin. Resim Mac’inizde kalır.',
        rows: [
          ['Nasıl başlar', 'Sohbetteki bir resimde Tabloyu Çıkar ya da Dosya ▸ Resimden Tablo Çıkar'],
          ['Ne okur', 'Basılı metni; el yazısını ya da grafikleri okumaz'],
          ['Emin olmadığı hücreler', 'Önce onları denetleyebilmeniz için renkli gösterilir'],
          ['Neleri değiştirebilirsiniz', 'Her hücreyi, satır ve sütunları, ilk satırın başlık olup olmadığını'],
          ['Kopyalama', 'Numbers, Excel ya da Pages için tablo olarak veya Markdown olarak'],
          ['Kaydetme biçimi', 'CSV ya da Excel'],
          ['Karşıya yükleme', 'Asla. Tablo Mac’inizde bulunur.'],
        ],
        steps: [
          'Mesaj kutusundaki ya da sohbetteki bir resmi Kontrol tuşuna basarak tıklayın ve Tabloyu Çıkar’ı seçin. Resim bir dosyadaysa Dosya ▸ Resimden Tablo Çıkar’ı seçin.',
          'Renkli hücrelerden başlayarak ızgarayı resimle karşılaştırın. Bir hücreyi düzeltmek için çift tıklayın.',
          'Gerekirse satır ve sütun ekleyin ya da silin ve ilk satırın başlık olup olmadığını belirtin.',
          'Tabloyu Komut-C ile kopyalayın, CSV ya da Excel olarak kaydedin veya sohbette soru sormak için Bu Tablo Hakkında Sor’u seçin.',
        ],
        faq: [
          {
            q: 'Ne kadar doğru?',
            a: 'Hata yapabilir. Bir karakteri yanlış okuyabilir (örneğin 0 yerine O), iki sütunu birleştirebilir ya da birini bölebilir. Güvenmeden önce ızgarayı resimle karşılaştırın.',
          },
          {
            q: 'Resimleri görebilen bir model gerekir mi?',
            a: 'Hayır. Tabloyu model değil, Mac’inizdeki metin tanıma bulur.',
          },
          {
            q: 'Ne kadar sürer?',
            a: 'Genellikle birkaç saniye. Witlet bir yanıt yazarken çok daha uzun sürebilir ve pencere bunu söyler.',
          },
          {
            q: 'Witlet tablo bulamazsa ne olur?',
            a: 'Bunu söyler ve onun yerine resimdeki metni sunar.',
          },
        ],
      },
      library: {
        label: 'Kitaplık',
        metaTitle: 'Mac’te dosyalarınızda çevrimdışı arayın ve sorun — Witlet',
        description:
          'Mac için Witlet’te Kitaplığa klasör ekleyin, dosyalarınızın metninde arama yapın ve onlara soru sorun. Yanıtlar dosyayı ve yerini gösterir.',
        title: 'Klasörlerinizde arayın ve onlara soru sorun',
        intro:
          'Kitaplığa klasör ekleyin; Witlet dosyalarındaki metni Mac’inizde okur. Ardından siz yazarken hepsinde arama yapabilir ya da sohbette bir soru sorup hangi dosyalardan geldiğini gösteren bir yanıt alabilirsiniz.',
        rows: [
          ['Nerede ayarlanır', 'Ayarlar ▸ Kitaplık ▸ Klasör Ekle'],
          ['Ne okur', 'PDF, Word, RTF, metin, Markdown, kod, HTML, Excel ve CSV dosyaları ile resimlerdeki metin'],
          ['Arama', 'Dosya ▸ Kitaplıkta Ara (Shift-Komut-F)'],
          ['Soru sorma', 'Mesaj kutusundaki kitaplar düğmesi: Kitaplığım ya da tek bir klasör'],
          ['Yanıtların gösterdiği', 'Numaralı kaynaklar; her birinde dosya ve dosyadaki yeri'],
          [
            'Dışarıda kalanlar',
            'Diğerlerinin yanı sıra 25 MB’tan büyük dosyalar, parola korumalı dosyalar ve Mac’inizde bulunmayan iCloud dosyaları. Atlanan Dosyaları Göster her birinin nedenini söyler.',
          ],
          ['Dosyalarınız', 'Asla değiştirilmez ve karşıya yüklenmez'],
        ],
        steps: [
          'Witlet ▸ Ayarlar ▸ Kitaplık’ı açın, Klasör Ekle’yi tıklayın ve bir klasör seçin. Witlet dosyalarını arka planda okur.',
          'Bir şey bulmak için Dosya ▸ Kitaplıkta Ara’yı (Shift-Komut-F) seçin ve yazın. Eşleşmenin çevresindeki metni görmek için bir sonuç seçin.',
          'Soru sormak için mesaj kutusundaki kitaplar düğmesini tıklayın, Kitaplığım’ı ya da bir klasörü seçin ve sorunuzu gönderin.',
          'Yanıtın geldiği bölümü okumak için altındaki bir kaynağı tıklayın. Dosyayı oradan açabilirsiniz.',
        ],
        faq: [
          {
            q: 'Dosyalarım değişince ne olur?',
            a: 'Witlet açıkken eklediğiniz, düzenlediğiniz, adını değiştirdiğiniz ya da sildiğiniz bir dosya birkaç saniye sonra Kitaplıkta güncellenir. Witlet kapalıyken yapılan değişiklikler bir sonraki açılışta işlenir.',
          },
          {
            q: 'Yanıt dosyalarımda yoksa ne olur?',
            a: 'Kitaplıkta eşleşen bir şey yoksa Witlet, modelin ezberden yanıt vermesine izin vermek yerine bunu söyler. O zaman Kitaplık Olmadan Sor’u seçebilirsiniz.',
          },
          {
            q: 'Aynı fikri başka sözcüklerle bulabilir mi?',
            a: 'Evet, Ayarlar ▸ Kitaplık ▸ Anlama Göre Arama bölümünde sunulan 252 MB’lık bir indirmeyle. Witlet o zaman aynı şeyi başka sözcüklerle ya da başka bir dilde söyleyen bölümleri de bulur. Dosyalarınız yine yalnızca Mac’inizde okunur.',
          },
          {
            q: 'Kitaplık, Notlar’ı ya da Mail’i okuyabilir mi?',
            a: 'Doğrudan okuyamaz. Bir notu PDF olarak dışa aktarın ya da bir e-postayı zengin metin veya düz metin olarak, Kitaplığınızda bulunan bir klasöre kaydedin.',
          },
        ],
      },
      meetings: {
        label: 'Toplantılar',
        metaTitle: 'Mac’te toplantıları çevrimdışı kaydetme ve yazıya dökme — Witlet',
        description:
          'Mac için Witlet’te toplantı kaydedin ve sözcükleri duyuldukça görün. Metin dökümü ve notlar Mac’inizde hazırlanır ve orada kalır.',
        title: 'Toplantı kaydedin, notları Mac’inizde alın',
        intro:
          'Witlet bir toplantıyı ya da sesli notu mikrofondan kaydeder ve sözcükleri duyuldukça gösterir. Durdurduğunuzda Mac’inizdeki model notları yazar. Kayıt, metin dökümü ve notlar Mac’inizde kalır.',
        rows: [
          ['Nasıl başlar', 'Dosya ▸ Yeni Kayıt ya da Kontrol-Komut-R'],
          ['Ne kaydeder', 'Mikrofonu. Diğer uygulamaların çaldığı ses kaydedilmez.'],
          ['Metin dökümü', 'Yalnızca Mac’inizde tanınır'],
          [
            'Notlar',
            'Özet, önemli noktalar, kararlar, işaretlenebilen yapılacaklar ve açık sorular; her birinde söylendiği zaman',
          ],
          ['Dışa aktarma', 'Markdown, PDF ya da düz metin veya Notları Kopyala'],
          ['Gereken alan', 'Saatte yaklaşık 30 MB'],
          ['Silme', 'Yalnızca kayıt ya da toplantının tamamı'],
          ['Dil', 'Başlamadan önce, Yeni Kayıt’ın yanındaki düğmeyle seçilir. Her biri bir kez indirilir.'],
          ['İzinler', 'macOS ilk seferde mikrofon için izin ister'],
        ],
        steps: [
          'Yeni Kayıt’ın yanındaki düğmeyle toplantının dilini seçin. Sonra Dosya ▸ Yeni Kayıt’ı seçin ya da Kontrol-Komut-R tuşlarına basın ve macOS ilk seferde sorduğunda mikrofona izin verin.',
          'Konuşun. Sözcükler duyuldukça görünür ve istediğiniz an duraklatabilirsiniz.',
          'Durdurmak için yeniden Kontrol-Komut-R tuşlarına basın. Ardından sohbetinizin kullandığı model notları yazar.',
          'Kaydı bir yerden dinlemek için notlardaki ya da metin dökümündeki zamanı tıklayın. Notlar yanlış olabilir; denetleyin ve gerekeni düzenleyin.',
          'Toplantıyı dışa aktarın ya da sohbette soru sormak için Bu Toplantı Hakkında Sor’u seçin.',
        ],
        faq: [
          {
            q: 'Bir aramanın iki tarafını da kaydedebilir mi?',
            a: 'Yalnızca mikrofonun duyduğunu kaydeder. Aramayı Mac’inizin hoparlörlerinden çalın; iki tarafı da duyar. Kulaklık takılıyken yalnızca siz duyulursunuz.',
          },
          {
            q: 'İnsanları kaydetmek için izin gerekir mi?',
            a: 'Bulunduğunuz yerde başkalarını kaydetmek için onların onayı gerekebilir. Witlet, ilk kaydınızda bunu hatırlatır.',
          },
          {
            q: 'Kayıt bir yere gönderiliyor mu?',
            a: 'Hayır. Konuşma Mac’inizde tanınır, notlar da orada yazılır. Yalnızca seçtiğiniz dil bir kez indirilir.',
          },
          {
            q: 'Kayıt sırasında Witlet kapanırsa ne olur?',
            a: 'Yalnızca son anlar kaybolur. Toplantılar’ı bir sonraki açışınızda kayıt kurtarılmış olarak listelenir ve Kaydı Metne Dönüştür, metin dökümünü yeniden oluşturur.',
          },
        ],
      },
      shortcuts: {
        label: 'Kestirmeler, Spotlight ve Siri',
        metaTitle: 'Mac’te Kestirmeler ve Siri ile çevrimdışı yapay zekâ — Witlet',
        description:
          'Witlet’i Mac’inizdeki Kestirmeler uygulamasında kullanın: soru sorun, metin özetleyin ya da dosyalar hakkında sorun. Spotlight ve Siri ile de çalışır.',
        title: 'Witlet’i Kestirmeler, Spotlight ve Siri’de kullanın',
        intro:
          'Witlet, Kestirmeler uygulamasına kendi eylemlerini ekler; böylece bir kestirme Mac’inizdeki modele soru sorup yanıtı bir sonraki adımda kullanabilir. Bunların birkaçı, kestirme oluşturmadan Spotlight ve Siri ile de çalışır.',
        rows: [
          ['Witlet’e Sor', 'Soru sorar; isterseniz bir asistan ve bir metinle'],
          ['Hızlı Eylemi Çalıştır', 'Bir metin üzerinde Özetle, Açıkla, Önemli noktalar ya da Yanıt taslağı yaz'],
          ['Dosyalar Hakkında Witlet’e Sor', 'En fazla 3 belge ve bir soru; soruyu boş bırakırsanız özet'],
          ['Kestirmeler’de ayrıca', 'Quick Ask’i Aç, Yeni Sohbet ve Kaydı Başlat'],
          ['Spotlight ve Siri’de', 'Witlet’e Sor, Hızlı Eylemi Çalıştır, Quick Ask’i Aç ve Kaydı Başlat'],
          ['Yanıtın uzunluğu', 'Yaklaşık 2.000 karaktere kadar'],
          ['Yanıtlar nerede yazılır', 'Yalnızca Mac’inizde'],
        ],
        steps: [
          'Kestirmeler uygulamasını açın ve yeni bir kestirme oluşturun.',
          'Eylemler arasında Witlet’i bulun ve birini ekleyin, örneğin Witlet’e Sor.',
          'Soruyu yazın ya da önceki bir eylemden gelen metni kullanın. İsterseniz bir asistan seçin.',
          'Yanıtı kullanan bir eylem ekleyin, örneğin panoya kopyalama, ve kestirmeyi çalıştırın.',
          'Kestirme olmadan sormak için Spotlight’a “Witlet’e Sor” yazın ya da Siri’ye “Witlet uygulamasına sor” deyin.',
        ],
        faq: [
          {
            q: 'Witlet’in açık olması gerekir mi?',
            a: 'Hayır. Witlet’e Sor, Hızlı Eylemi Çalıştır ve Dosyalar Hakkında Witlet’e Sor, Witlet çalışmıyorken bile penceresini açmadan çalışır. Kurulumun tamamlanmış ve bir modelin indirilmiş olması gerekir.',
          },
          {
            q: 'Witlet o sırada bir yanıt yazıyorsa ne olur?',
            a: 'Kestirme bir dakikaya kadar bekler. Sohbetteki ya da Quick Ask’teki bir yanıtı asla durdurmaz.',
          },
          {
            q: 'Bir şey ters giderse ne olur?',
            a: 'Kestirme ne olduğunu sade sözcüklerle söyler; örneğin model yoksa, bellek yetersizse ya da bir dosya okunamıyorsa.',
          },
        ],
      },
      export: {
        label: 'Paylaşma ve dışa aktarma',
        metaTitle: 'Sohbeti Markdown, PDF veya metin olarak dışa aktarma — Witlet',
        description:
          'Witlet sohbetini düz metin, Markdown veya sayfalı PDF olarak kaydedin ya da paylaşın; tüm sohbetleri tek dosyaya aktarın. Dışa aktarma Mac’inizde yapılır.',
        title: 'Sohbeti Markdown, PDF veya düz metin olarak dışa aktarın',
        intro:
          'Witlet bir sohbeti yalnızca siz istediğinizde paylaşır ya da dışa aktarır. Tek bir sohbet için düz metin, Markdown veya PDF’i seçin ya da tüm sohbetleri tek dosyaya kaydedin.',
        rows: [
          ['Biçimler', 'Düz metin, Markdown ve PDF'],
          ['Kestirme', 'Shift-Komut-E sohbeti Markdown olarak dışa aktarır'],
          ['Dışa aktarılan dosyada bulunanlar', 'Başlık, model, tarihler ve mesaj sayısı'],
          ['Markdown', 'YAML front matter bölümü ve isterseniz dosyanın içinde resimler'],
          ['PDF', 'Sayfalara bölünmüş (bölgeye göre Letter veya A4); biçimlendirilmiş yanıtlar, renklendirilmiş kod, resimler ve sayfa numaralarıyla'],
          ['Hepsi birden', 'Dosya ▸ Tüm Sohbetleri Dışa Aktar, tüm sohbetleri tek bir .witletexport dosyasına kaydeder'],
        ],
        steps: [
          'Saklamak istediğiniz sohbeti açın.',
          'Araç çubuğundaki Paylaş düğmesini tıklayın ya da Sohbet ▸ Sohbeti Dışa Aktar’ı seçin.',
          'Düz metin, Markdown veya PDF’i, ardından nereye kaydedileceğini ya da kiminle paylaşılacağını seçin.',
          'Her şeyin bir kopyası için Dosya ▸ Tüm Sohbetleri Dışa Aktar’ı seçin.',
        ],
        faq: [
          {
            q: 'Dışa aktarılan sohbet nereye gider?',
            a: 'Dışa aktarma, seçtiğiniz yere bir dosya kaydeder. Paylaşma, sohbeti macOS paylaşma menüsünde seçtiğiniz uygulamaya ya da kişiye verir. İkisi de Witlet’e ulaşmaz.',
          },
          {
            q: 'Yanıt yazılırken dışa aktarabilir miyim?',
            a: 'Yanıtın bitmesini bekleyin. Sonra sohbet dışa aktarılabilir.',
          },
          {
            q: 'Tüm sohbetlerimi yedekleyebilir miyim?',
            a: 'Evet. Dosya ▸ Tüm Sohbetleri Dışa Aktar, tüm sohbetleri resimleri ve belgelerinin metniyle birlikte tek bir dosyaya kaydeder.',
          },
        ],
      },
      assistants: {
        label: 'Kendi asistanlarınız',
        metaTitle: 'Mac’te kendi çevrimdışı yapay zekâ asistanınızı yapın — Witlet',
        description:
          'Mac için Witlet’te dilediğiniz kadar asistan oluşturun; her birinin adı, simgesi ve sizin talimatlarınız olur. İndirilmiş her modelle Mac’inizde çalışır.',
        title: 'Witlet’te kendi asistanınızı oluşturun',
        intro:
          'Witlet, yerleşik altı asistanının yanı sıra kendi asistanlarınızı oluşturmanıza da olanak tanır. Birine ad, simge ve talimatlar verin ve onu bir sohbet için seçin. Witlet, talimatlarınıza her zaman kendi güvenlik yönergelerini ekler.',
        rows: [
          ['Kaç tane', 'Dilediğiniz kadar'],
          ['Her birinde bulunanlar', 'Bir ad, bir simge ve sizin talimatlarınız'],
          ['Nerede', 'Ayarlar ▸ Asistanlar ya da sohbetteki Yeni Asistan'],
          ['Birini seçme', 'Yeni bir sohbetin araç çubuğundaki asistan düğmesi ya da Option-Komut-A'],
          ['Başlangıç noktası', 'Yerleşik olanlar dahil her asistan çoğaltılabilir'],
          ['Her zaman eklenen', 'Witlet’in güvenlik yönergeleri'],
          ['Paylaşma', 'Küçük bir .witletassistant dosyası olarak, Ayarlar ▸ Asistanlar’daki ⋯ düğmesiyle'],
        ],
        steps: [
          'Witlet ▸ Ayarlar ▸ Asistanlar’ı açın ve Yeni Asistan’ı seçin.',
          'Ona bir ad ve bir simge verin, ne yapmasını istediğinizi yazın.',
          'Yeni bir sohbet başlatın, araç çubuğundaki asistan düğmesini tıklayın ve onu seçin.',
          'İlk mesaj, o sohbetin asistanını sabitler. Bu asistan, yeni sohbetler ve Quick Ask için de varsayılan olur.',
        ],
        faq: [
          {
            q: 'Bir asistanı düzenlersem ya da silersem sohbetlere ne olur?',
            a: 'Bir asistanı düzenlemek, onu kullanan tüm sohbetlerdeki sonraki yanıtlarını değiştirir. Bir asistanı silmek sohbetlerini korur; bu sohbetlerde artık varsayılan asistan yanıt verir.',
          },
          {
            q: 'Yerleşik bir asistandan başlayabilir miyim?',
            a: 'Evet. Yerleşik altı asistandan herhangi birini çoğaltın ve kopyayı değiştirin.',
          },
          {
            q: 'Talimatlarım Mac’imden çıkar mı?',
            a: 'Hayır. Asistanlar sohbetlerinizle birlikte Mac’inizde saklanır. Bir asistan ancak onu paylaşır ya da dışa aktarırsanız Mac’inizden çıkar.',
          },
          {
            q: 'Bir asistanı başkasıyla paylaşabilir miyim?',
            a: 'Evet. Ayarlar ▸ Asistanlar’da asistanın yanındaki ⋯ düğmesini tıklayın ve Paylaş’ı ya da Dışa Aktar’ı seçin. Dosyada yalnızca adı, simgesi ve talimatları bulunur. Dosyayı Witlet’te açan kişi önce bunların hepsini görür; asistan ancak Asistanı Ekle’yi tıklarsa eklenir.',
          },
        ],
      },
      projects: {
        label: 'Projeler',
        metaTitle: 'Mac’te yapay zekâ sohbetlerini projelerde düzenleme — Witlet',
        description:
          'İlgili Witlet sohbetlerini projelerde bir arada tutun: kenar çubuğunda kendi simgesi ve isterseniz yeni sohbetler için kendi asistanı olan adlı klasörler.',
        title: 'Sohbetleri projelerde düzenleyin',
        intro:
          'Proje, Witlet kenar çubuğunda birbiriyle ilgili sohbetler için adlandırılmış bir klasördür. Sabitlenen sohbetlerinizle tarihe göre sıralananlar arasında durur ve yeni sohbetler için kendi asistanı olabilir.',
        rows: [
          ['Bir projede bulunanlar', 'Bir ad, bir simge ve isteğe bağlı olarak yeni sohbetlerinin başlayacağı asistan'],
          ['Oluşturma', 'Yeni Proje (Kontrol-Komut-N) ya da kenar çubuğundaki klasör düğmesi'],
          ['Sohbeti taşıma', 'Sohbetin menüsündeki Projeye Taşı (Option-Komut-P) ya da sohbeti bir projenin üzerine sürükleme'],
          ['Geri alma', 'Her taşıma geri alınabilir'],
          ['Silme', 'Projenin sohbetlerini tutun ya da projeyle birlikte silin'],
        ],
        steps: [
          'Kontrol-Komut-N tuşlarına basın ya da kenar çubuğundaki klasör düğmesini tıklayın.',
          'Projeye bir ad ve bir simge verin. İsterseniz yeni sohbetleri için bir asistan seçin.',
          'Sohbetleri projenin üzerine sürükleyin ya da bir sohbetin menüsündeki Projeye Taşı’yı kullanın.',
          'Proje başlığındaki artı düğmesiyle projenin içinde bir sohbet başlatın.',
        ],
        faq: [
          {
            q: 'Bir projeyi sildiğimde sohbetlere ne olur?',
            a: 'Siz seçersiniz. Projeyi silip sohbetlerini tutabilirsiniz (bu geri alınabilir) ya da sohbetleri de projeyle birlikte silebilirsiniz.',
          },
          {
            q: 'Arama, bir projedeki sohbetleri de bulur mu?',
            a: 'Evet. Arama, eşleşme içeren projeleri açar; bir projenin adı ise o projedeki tüm sohbetleri bulur.',
          },
          {
            q: 'Sabitlenen ya da arşivlenen sohbetler projesini kaybeder mi?',
            a: 'Hayır. Sabitlenen ve arşivlenen sohbetler projesinde kalır.',
          },
        ],
      },
      offline: {
        label: 'Çevrimdışı ve gizli',
        metaTitle: 'Mac için çevrimdışı yapay zekâ sohbeti, uçak modunda — Witlet',
        description:
          'Bir kez model indirdikten sonra Witlet, Mac’inizde internet olmadan sohbet eder. Sohbetler, belgeler, resimler ve dikte Mac’inizde kalır. Hesap yok.',
        title: 'Mac’inizde çevrimdışı çalışan yapay zekâ sohbeti',
        intro:
          'Witlet bir yapay zekâ modelini bir kez indirir, sonra onu Mac’inizde çalıştırır. Uçak modunu açın; sohbet yanıt vermeyi sürdürür. Sohbetleriniz, belgeleriniz, resimleriniz ve dikteleriniz Mac’inizde kalır ve hesap yoktur.',
        rows: [
          ['Sohbet', 'Uçak modu dahil, Mac’inizde çalışır'],
          ['Hesap', 'Yok'],
          ['Mac’inizde kalanlar', 'Sohbetler, belgeler, resimler, diğer uygulamalardan gönderilen metinler ve dikte'],
          ['Ağı ne için kullanır', 'Seçtiğiniz modeli indirmek ve günde en fazla bir kez küçük, imzalı bir model listesi almak için; ayrıca kullandığınızda Yardım ve Destek için'],
          ['Modellerin kaynağı', 'Hugging Face; sabit bir sürüme bağlıdır ve indirildikten sonra denetlenir'],
          ['Her şeyi silme', 'Ayarlar ▸ Genel ▸ Tüm Verileri Sil; önce sohbetlerinizi dışa aktarmayı önerir'],
        ],
        steps: [
          'Witlet’i Mac App Store’dan indirin ve bir model indiren kurulumu tamamlayın.',
          'Wi-Fi’yi kapatın ya da uçak modunu açın.',
          'Sohbete devam edin. Sohbette “Çevrimdışı” yazar; Mac’inizden hiçbir şey çıkmaz.',
        ],
        faq: [
          {
            q: 'Witlet interneti ne zaman kullanır?',
            a: 'Seçtiğiniz bir modeli indirmek için ve çevrimiçiyseniz günde en fazla bir kez, küçük ve imzalı bir model listesi almak için. Bu istek sizinle ya da Mac’inizle ilgili hiçbir şey göndermez. Gizlilik politikası, koşullar ve destek sayfası bağlantıları tarayıcınızda açılır. Yardım ve Destek, siz açtığınızda bildiriminizi göndermek ve yanıtları almak için çevrimiçi olur.',
          },
          {
            q: 'Bunun çevrimiçi bir sohbet robotundan farkı ne?',
            a: 'Çevrimiçi bir sohbet robotu başkasının bilgisayarlarında çalışır; bu yüzden yazdıklarınız Mac’inizden çıkar. Witlet modeli Mac’inizde çalıştırır ve indirme bittikten sonra bağlantı olmadan çalışır.',
          },
          {
            q: 'Sohbetlerim nerede saklanır?',
            a: 'Mac’inizde, uygulamanın içinde. Witlet bunları karşıya yüklemez ve eşzamanlamaz. Bir sohbeti silmek onu uygulamadan kaldırır.',
          },
        ],
      },
    },
  },
};
