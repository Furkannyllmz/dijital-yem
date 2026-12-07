export const GOLDEN_RULES = [
  {
    number: '1',
    title: 'Panik yapmayın ve acele etmeyin',
    description:
      '"Son gün bugün", "haciz başlatılacak" veya "2 saat içinde hakkınız yanacak" gibi korku ve telaş yaratan mesajlar karşısında sakin kalın.',
  },
  {
    number: '2',
    title: 'Mesaj içindeki bağlantılara tıklamayın',
    description:
      'Kısa mesajla gelen mavi yazılı internet adreslerine dokunmayın. Resmi işlemleri her zaman e-Devlet üzerinden veya kurumun kendi uygulamasından kontrol edin.',
  },
  {
    number: '3',
    title: 'Kurumu veya yakınınızı kendi bildiğiniz numaradan arayın',
    description:
      'Mesaj çocuğunuzdan, bir yakınınızdan veya bankanızdan geliyor gibi görünse bile mesajdaki numaraya güvenmeyin; rehberinizdeki kayıtlı numarayı veya resmi çağrı merkezini arayın.',
  },
  {
    number: '4',
    title: 'Şifre ve kart bilgilerinizi paylaşmayın',
    description:
      'Hiçbir resmi kurum, kargo şirketi veya banka kısa mesaj bağlantısı üzerinden kart numaranızı, kart şifrenizi veya onay kodunuzu istemez.',
  },
];

export const SCENARIOS = [
  {
    id: 'kargo-ptt',
    title: 'Kargo Teslimat Ücreti Tuzağı',
    category: 'Kargo / PTT',
    theme: 'odeme_ve_sahte_adres',
    isTrap: true,
    sender: '+90 538 412 89 04',
    senderType: 'phone',
    time: '11:14',
    message:
      'Sayin musterimiz, PTT kargonuz adres eksikligi nedeniyle teslim edilememistir. Geri iade olmamasi icin 14 TL guncelleme ucretini hemen odeyin: http://ptt-kargo-adresguncelle.xyz',
    link: 'http://ptt-kargo-adresguncelle.xyz',
    linkWarningDetail:
      'Bu adres gerçek PTT sayfası değildir. Açılan sahte ödeme ekranına kart bilgilerinizi girdiğinizde kartınızdan yüksek tutarlı çekim yapılabilir.',
    senderFlag: 'Şahsi cep numarasından gönderilmiş',
    highlightedPhrases: [
      '14 TL guncelleme ucretini hemen odeyin',
      'http://ptt-kargo-adresguncelle.xyz',
    ],
    clues: [
      {
        tag: 'Bilinmeyen Cep Numarası',
        tone: 'danger',
        text: 'Resmi kurumlar ve PTT gibi kargo kuruluşları şahsi cep telefonu numarasından ödeme mesajı göndermez.',
      },
      {
        tag: 'Sahte İnternet Adresi',
        tone: 'danger',
        text: 'İnternet adresinin sonu resmi devlet sitelerindeki ".gov.tr" yerine güvenilmez ".xyz" ile bitiyor.',
      },
      {
        tag: 'Düşük Tutarla Kart Tuzağı',
        tone: 'warning',
        text: '14 TL gibi küçük bir tutar bahane edilerek kredi veya banka kartı bilgileriniz çalınmak isteniyor.',
      },
    ],
  },
  {
    id: 'icra-uyap',
    title: 'İcra ve UYAP Panik Tuzağı',
    category: 'İcra / UYAP Panik',
    theme: 'panik_ve_aciliyet',
    isTrap: true,
    sender: 'HUKUK-BILGI',
    senderType: 'header',
    time: '09:38',
    message:
      'Adiniza acilmis icra takip dosyanizin son odeme gunu bugundur. Haciz islemi baslamadan indirimli kapama yapmak icin tiklayiniz: https://uyap-dosyasorgu-tr.com',
    link: 'https://uyap-dosyasorgu-tr.com',
    linkWarningDetail:
      'Bu bağlantı resmi UYAP veya e-Devlet sayfası değildir. Sahte sorgulama ekranı üzerinden e-Devlet şifrenizi veya para transferi yapmanızı ister.',
    senderFlag: 'Resmi kurum olmayan genel başlık',
    highlightedPhrases: [
      'son odeme gunu bugundur',
      'Haciz islemi baslamadan',
      'https://uyap-dosyasorgu-tr.com',
    ],
    clues: [
      {
        tag: 'Panik ve Korku Yaratma',
        tone: 'danger',
        text: '"Son ödeme günü bugündür" ve "haciz işlemi" ifadeleriyle korku yaratılıp düşünmeden tıklamanız hedefleniyor.',
      },
      {
        tag: 'Sahte İnternet Adresi',
        tone: 'danger',
        text: 'Gerçek UYAP ve mahkeme dosyası bilgileri yalnızca resmi e-Devlet adresi olan "turkiye.gov.tr" üzerinden kontrol edilir.',
      },
      {
        tag: 'Yanıltıcı Gönderici Adı',
        tone: 'warning',
        text: '"HUKUK-BILGI" adı resmi bir devlet kurumu değildir; ciddiyet izlenimi vermek için seçilmiştir.',
      },
    ],
  },
  {
    id: 'mhrs-randevu',
    title: 'MHRS Hastane Randevu Bilgilendirmesi',
    category: 'MHRS Randevu',
    theme: 'resmi_bilgilendirme',
    isTrap: false,
    sender: 'T.C. SAGLIK',
    senderType: 'official',
    time: '14:20',
    message:
      "Sayin vatandasimiz, 28.11.2026 saat 10:30 tarihinde Antalya Egitim ve Arastirma Hastanesi Dahiliye polikliniginde randevunuz bulunmaktadir. Iptal icin ALO 182'yi arayabilirsiniz.",
    link: null,
    linkWarningDetail: null,
    senderFlag: null,
    highlightedPhrases: ["ALO 182'yi arayabilirsiniz"],
    clues: [
      {
        tag: 'Şüpheli Bağlantı Yok',
        tone: 'safe',
        text: 'Mesajın içinde tıklamanız istenen herhangi bir internet bağlantısı yer almıyor.',
      },
      {
        tag: 'Para veya Şifre Talebi Yok',
        tone: 'safe',
        text: 'Kart bilgisi, ödeme veya şifre istenmiyor; yalnızca randevu tarihi ve poliklinik bilgisi paylaşılıyor.',
      },
      {
        tag: 'Resmi Telefon Numarası',
        tone: 'safe',
        text: 'İptal işlemi için Sağlık Bakanlığı resmi randevu hattı olan ALO 182 belirtilmiş.',
      },
    ],
  },
  {
    id: 'emekli-promosyon',
    title: 'Emekli Ek Promosyon Tuzağı',
    category: 'Emekli Promosyonu',
    theme: 'panik_ve_aciliyet',
    isTrap: true,
    sender: '+90 541 903 11 72',
    senderType: 'phone',
    time: '13:05',
    message:
      'Degerli emeklimiz! 2026 yili 18.500 TL ek promosyon hakkiniz tanimlanmistir. Hakkinizin yanmamasi icin 2 saat icinde basvurun: http://emekli-promosyon-al.net',
    link: 'http://emekli-promosyon-al.net',
    linkWarningDetail:
      'Bu bağlantı bankanızın gerçek internet şubesini taklit eder. Müşteri numaranızı ve şifrenizi girdiğinizde hesabınızdaki birikim tehlikeye girer.',
    senderFlag: 'Şahsi cep numarasından gönderilmiş',
    highlightedPhrases: [
      'Hakkinizin yanmamasi icin 2 saat icinde basvurun',
      'http://emekli-promosyon-al.net',
    ],
    clues: [
      {
        tag: 'Süre Baskısı',
        tone: 'danger',
        text: '"2 saat içinde" ve "hakkınızın yanmaması için" diyerek acele karar vermenize çalışılıyor.',
      },
      {
        tag: 'Bilinmeyen Cep Numarası',
        tone: 'danger',
        text: 'Bankalar emekli promosyonu başvurusu için şahsi cep telefonu numarasından bağlantı göndermez.',
      },
      {
        tag: 'Sahte İnternet Adresi',
        tone: 'warning',
        text: 'Resmi bir banka adı yerine "emekli-promosyon-al.net" gibi uydurma bir adres kullanılmış.',
      },
    ],
  },
  {
    id: 'aile-acil-iban',
    title: 'Aile ve Acil Durum Para İsteği',
    category: 'Aile / Acil Durum',
    theme: 'duygusal_ve_iban',
    isTrap: true,
    sender: '+90 552 674 33 18',
    senderType: 'phone',
    time: '16:47',
    message:
      "Anne/Baba telefonum dustu ekran kirildi, arkadasimin hattindan yaziyorum. Banka uygulamam acilmiyor, cok acil 4.500 TL lazim. Su IBAN'a hemen atabilir misin? TR42 0001 0099...",
    link: null,
    linkWarningDetail: null,
    senderFlag: 'Kayıtlı olmayan yabancı cep numarası',
    highlightedPhrases: [
      'arkadasimin hattindan yaziyorum',
      'cok acil 4.500 TL lazim',
      "Su IBAN'a hemen atabilir misin? TR42 0001 0099...",
    ],
    clues: [
      {
        tag: 'Duygusal Baskı',
        tone: 'danger',
        text: 'Çocuğunuzun telefonu kırılmış ve zor durumda kalmış gibi gösterilerek duygusal baskı kuruluyor.',
      },
      {
        tag: 'Acil IBAN ve Para Talebi',
        tone: 'danger',
        text: 'Tanımadığınız bir numaradan "çok acil" diyerek başka bir IBAN hesabına para isteniyor.',
      },
      {
        tag: 'Telefonla Doğrulama Şart',
        tone: 'warning',
        text: 'Para göndermeden önce mutlaka çocuğunuzu veya yakınınızı kendi rehberinizde kayıtlı numarasından arayıp sesini duymalısınız.',
      },
    ],
  },
  {
    id: 'banka-harcama',
    title: 'Banka Kart Harcama Bilgilendirmesi',
    category: 'Banka Bilgilendirme',
    theme: 'resmi_bilgilendirme',
    isTrap: false,
    sender: 'ZIRAATBANK',
    senderType: 'official',
    time: '12:18',
    message:
      '1234 ile biten kartinizla 25.11.2026 tarihinde 420,00 TL tutarinda market harcamasi yapilmistir. Islem bilginiz disindaysa bankamizin resmi musteri hizmetlerini arayiniz.',
    link: null,
    linkWarningDetail: null,
    senderFlag: null,
    highlightedPhrases: ['bankamizin resmi musteri hizmetlerini arayiniz'],
    clues: [
      {
        tag: 'İnternet Bağlantısı İçermiyor',
        tone: 'safe',
        text: 'Mesajın içinde tıklanacak herhangi bir internet adresi bulunmuyor.',
      },
      {
        tag: 'Şifre İstemiyor',
        tone: 'safe',
        text: 'Kart şifreniz veya kişisel bilgileriniz talep edilmiyor; yalnızca yapılan harcama haber veriliyor.',
      },
      {
        tag: 'Resmi Müşteri Hizmetleri Uyarısı',
        tone: 'safe',
        text: 'Şüpheli bir işlem varsa mesajdaki sahte bir numarayı değil, bankanın kendi resmi müşteri hizmetlerini aramanızı söylüyor.',
      },
    ],
  },
  {
    id: 'hgs-borc',
    title: 'Sahte HGS Geçiş Borcu Tuzağı',
    category: 'HGS Borç Tuzağı',
    theme: 'odeme_ve_sahte_adres',
    isTrap: true,
    sender: 'HGS-BILGI',
    senderType: 'header',
    time: '10:09',
    message:
      'Araciniza ait odenmemis 285 TL HGS gecis borcu bulunmaktadir. Yasal takip baslatilmamasi icin bugun odeyiniz: https://hgs-borcode-tr.org',
    link: 'https://hgs-borcode-tr.org',
    linkWarningDetail:
      'Bu bağlantı sahte bir ödeme sayfası açar. 285 TL ödediğinizi sanırken kart bilgileriniz ve telefonunuza gelen onay şifresi dolandırıcılara iletilir.',
    senderFlag: 'Resmi olmayan gönderici başlığı',
    highlightedPhrases: [
      'Yasal takip baslatilmamasi icin bugun odeyiniz',
      'https://hgs-borcode-tr.org',
    ],
    clues: [
      {
        tag: 'Sahte İnternet Adresi',
        tone: 'danger',
        text: 'Resmi devlet sitelerindeki ".gov.tr" yerine sonu ".org" ile biten sahte bir internet adresi kullanılmış.',
      },
      {
        tag: 'Yasal Takip Tehdidi',
        tone: 'danger',
        text: '"Yasal takip başlatılmaması için bugün ödeyiniz" ifadesiyle endişe yaratılıp hızlıca ödeme yapmanız isteniyor.',
      },
      {
        tag: 'Resmi Sorgulama Yöntemi',
        tone: 'warning',
        text: 'Gerçek HGS geçiş borçları yalnızca e-Devlet üzerinden veya PTT resmi uygulamasından sorgulanır.',
      },
    ],
  },
  {
    id: 'eczane-recete',
    title: 'E-Reçete Kodu Bilgilendirmesi',
    category: 'Eczane / Reçete Bilgi',
    theme: 'resmi_bilgilendirme',
    isTrap: false,
    sender: 'E-RECETE',
    senderType: 'official',
    time: '15:32',
    message:
      'Sayin hastamiz, doktorunuz tarafindan duzenlenen recete kodunuz: 4K9M2P. Ilaclarinizi bu kod ve kimliginiz ile herhangi bir eczaneden temin edebilirsiniz.',
    link: null,
    linkWarningDetail: null,
    senderFlag: null,
    highlightedPhrases: ['recete kodunuz: 4K9M2P'],
    clues: [
      {
        tag: 'Bağlantı Yok',
        tone: 'safe',
        text: 'Mesajda tıklanması istenen herhangi bir internet bağlantısı yer almıyor.',
      },
      {
        tag: 'Ödeme veya Bilgi Talebi Yok',
        tone: 'safe',
        text: 'Kart bilgisi, şifre veya ücret istenmiyor; yalnızca eczanede kullanacağınız reçete kodu paylaşılıyor.',
      },
    ],
  },
  {
    id: 'fatura-destek',
    title: '65 Yaş Üstü Fatura Desteği Tuzağı',
    category: 'Hediye / Devlet Desteği',
    theme: 'odeme_ve_sahte_adres',
    isTrap: true,
    sender: '+90 507 819 45 60',
    senderType: 'phone',
    time: '17:25',
    message:
      'Tebrikler! 65 yas ustu fatura destek yardimina hak kazandiniz. 3.000 TL destegin hesabiniza yatmasi icin kart bilgilerinizi onaylayin: http://fatura-destek-basvuru.site',
    link: 'http://fatura-destek-basvuru.site',
    linkWarningDetail:
      'Hesabınıza destek parası yatırmak için kart numaranız veya kart şifreniz asla gerekmez. Bu sayfa kartınızdan para çekmek için hazırlanmıştır.',
    senderFlag: 'Şahsi cep numarasından gönderilmiş',
    highlightedPhrases: [
      'kart bilgilerinizi onaylayin',
      'http://fatura-destek-basvuru.site',
    ],
    clues: [
      {
        tag: 'Yardım İçin Kart Bilgisi İstenmez',
        tone: 'danger',
        text: 'Devlet yardımları veya fatura destekleri için kısa mesaj bağlantısı üzerinden kesinlikle kart bilgisi istenmez.',
      },
      {
        tag: 'Sahte İnternet Adresi',
        tone: 'danger',
        text: 'Resmi kurum adresi yerine dolandırıcıların sıkça açtığı, sonu ".site" ile biten sahte bir adres kullanılmış.',
      },
      {
        tag: 'Bilinmeyen Cep Numarası',
        tone: 'warning',
        text: 'Kamu kurumları sosyal destek duyurularını şahsi cep telefonu numaralarından göndermez.',
      },
    ],
  },
  {
    id: 'enabiz-tahlil',
    title: 'e-Nabız Tahlil Sonucu Bilgilendirmesi',
    category: 'e-Nabız Tahlil Sonucu',
    theme: 'resmi_bilgilendirme',
    isTrap: false,
    sender: 'T.C. SAGLIK',
    senderType: 'official',
    time: '10:48',
    message:
      'Sayin vatandasimiz, laboratuvar tahlil sonuclariniz hazirlanmistir. Sonuclarinizi resmi e-Nabiz uzerinden inceleyebilirsiniz: https://enabiz.gov.tr',
    link: 'https://enabiz.gov.tr',
    linkWarningDetail: null,
    senderFlag: null,
    highlightedPhrases: ['https://enabiz.gov.tr'],
    clues: [
      {
        tag: 'Resmi Devlet Adresi (.gov.tr)',
        tone: 'safe',
        text: 'Gönderici resmi kurumdur ve mesajdaki adres yalnızca devlet kurumlarına verilen ".gov.tr" ile bitmektedir.',
      },
      {
        tag: 'Para veya Şifre İstemiyor',
        tone: 'safe',
        text: 'Panik yaratacak bir ifade yok ve herhangi bir ödeme veya şifre talep edilmiyor.',
      },
      {
        tag: 'En Sağlıklı Alışkanlık',
        tone: 'safe',
        text: 'Bağlantı resmi olsa bile, mesaj içindeki adrese dokunmak yerine e-Nabız uygulamasını telefonunuzdan kendiniz açmanız en güvenli yöntemdir.',
      },
    ],
  },
  {
    id: 'edevlet-belge',
    title: 'e-Devlet Belge Bilgilendirmesi',
    category: 'e-Devlet Belge Bilgilendirme',
    theme: 'resmi_bilgilendirme',
    isTrap: false,
    sender: 'E-DEVLET',
    senderType: 'official',
    time: '14:05',
    message:
      'Talep ettiginiz ikametgah belgesi olusturulmustur. Belgenize resmi kapi uzerinden ulasabilirsiniz: https://www.turkiye.gov.tr',
    link: 'https://www.turkiye.gov.tr',
    linkWarningDetail: null,
    senderFlag: null,
    highlightedPhrases: ['https://www.turkiye.gov.tr'],
    clues: [
      {
        tag: 'Resmi e-Devlet Adresi',
        tone: 'safe',
        text: 'Doğrudan resmi e-Devlet kapısı olan "turkiye.gov.tr" adresine yönlendirme yapılıyor.',
      },
      {
        tag: 'Korku veya Ödeme Talebi Yok',
        tone: 'safe',
        text: 'Acele ettiren veya korkutan bir dil kullanılmamış ve herhangi bir ücret talep edilmiyor.',
      },
      {
        tag: 'En Sağlıklı Alışkanlık',
        tone: 'safe',
        text: 'Mesajdaki bağlantıya dokunmak yerine telefonunuzdaki e-Devlet uygulamasını doğrudan kendiniz açmayı alışkanlık edinmeniz önerilir.',
      },
    ],
  },
];

export function shuffleScenarios(list = SCENARIOS) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
