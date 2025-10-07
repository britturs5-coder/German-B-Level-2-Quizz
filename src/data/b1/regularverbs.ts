import { commonLanguages as languages } from '../commonLanguages';

export const regularVerbs = [
  {
    deutsch: 'abholen',
    englisch: 'pick up / fetch',
    portugiesisch: 'buscar / apanhar',
    spanisch: 'recoger',
    franzoesisch: 'ramasser / venir chercher',
    italienisch: 'ritirare / andare a prendere',
    tuerkisch: 'almaya gitmek / almak',
    hindi: 'ले जाना / लेने जाना',
    urdu: 'لے جانا / لینے جانا',
    tamil: 'எடுத்து வர',
    conjugations: {
      ich: 'ich hole ab',
      du: 'du holst ab',
      er_sie_es: 'er/sie/es holt ab',
      wir: 'wir holen ab',
      ihr: 'ihr holt ab',
      Sie_sie: 'Sie/sie holen ab'
    }
  },
  {
    deutsch: 'ablehnen',
    englisch: 'refuse / reject',
    portugiesisch: 'recusar / rejeitar',
    spanisch: 'rechazar',
    franzoesisch: 'refuser',
    italienisch: 'rifiutare',
    tuerkisch: 'reddetmek',
    hindi: 'इंकार करना',
    urdu: 'انکار کرنا',
    tamil: 'நிராகரிக்க',
    conjugations: {
      ich: 'ich lehne ab',
      du: 'du lehnst ab',
      er_sie_es: 'er/sie/es lehnt ab',
      wir: 'wir lehnen ab',
      ihr: 'ihr lehnt ab',
      Sie_sie: 'Sie/sie lehnen ab'
    }
  },
  {
    deutsch: 'abmachen',
    englisch: 'arrange / agree on / settle',
    portugiesisch: 'acertar / combinar / acordar',
    spanisch: 'arreglar / acordar / convenir',
    franzoesisch: 'arranger / convenir',
    italienisch: 'accordare / stabilire',
    tuerkisch: 'kararlaştırmak / ayarlamak',
    hindi: 'तय करना / समझौता करना',
    urdu: 'معاہدہ کرنا / ترتیب دینا',
    tamil: 'ஒப்புக்கொள்ள',
    conjugations: {
      ich: 'ich mache ab',
      du: 'du machst ab',
      er_sie_es: 'er/sie/es macht ab',
      wir: 'wir machen ab',
      ihr: 'ihr macht ab',
      Sie_sie: 'Sie/sie machen ab'
    }
  },
  {
    deutsch: 'abonnieren',
    englisch: 'subscribe',
    portugiesisch: 'assinar / subscrever',
    spanisch: 'suscribirse',
    franzoesisch: 's\'abonner',
    italienisch: 'abbonarsi / sottoscrivere',
    tuerkisch: 'abone olmak',
    hindi: 'सदस्यता लेना',
    urdu: 'رکنیت لینا',
    tamil: 'சப்ஸ்கிரைப்ஸ்',
    conjugations: {
      ich: 'ich abonniere',
      du: 'du abonnierst',
      er_sie_es: 'er/sie/es abonniert',
      wir: 'wir abonnieren',
      ihr: 'ihr abonniert',
      Sie_sie: 'Sie/sie abonnieren'
    }
  },
  {
    deutsch: 'absagen',
    englisch: 'cancel / decline',
    portugiesisch: 'cancelar / recusar',
    spanisch: 'cancelar / rechazar',
    franzoesisch: 'annuler / décliner',
    italienisch: 'cancellare / rifiutare',
    tuerkisch: 'iptal etmek / reddetmek',
    hindi: 'रद्द करना / इनकार करना',
    urdu: 'منسوخ کرنا / انکار کرنا',
    tamil: 'ரத்து செய்ய',
    conjugations: {
      ich: 'ich sage ab',
      du: 'du sagst ab',
      er_sie_es: 'er/sie/es sagt ab',
      wir: 'wir sagen ab',
      ihr: 'ihr sagt ab',
      Sie_sie: 'Sie/sie sagen ab'
    }
  },
  {
    deutsch: 'abstimmen',
    englisch: 'vote / coordinate / harmonize',
    portugiesisch: 'votar / coordenar / harmonizar',
    spanisch: 'votar / coordinar / armonizar',
    franzoesisch: 'voter / coordonner',
    italienisch: 'votare / coordinare / armonizzare',
    tuerkisch: 'oy vermek / koordine etmek',
    hindi: 'मत देना / समन्वय करना',
    urdu: 'ووٹ کرنا / ہم آہنگ کرنا',
    tamil: 'வாக் கொள்ள',
    conjugations: {
      ich: 'ich stimme ab',
      du: 'du stimmst ab',
      er_sie_es: 'er/sie/es stimmt ab',
      wir: 'wir stimmen ab',
      ihr: 'ihr stimmt ab',
      Sie_sie: 'Sie/sie stimmen ab'
    }
  },
  {
    deutsch: 'abwaschen',
    englisch: 'wash up / wash dishes',
    portugiesisch: 'lavar / lavar louça',
    spanisch: 'lavar / lavar los platos',
    franzoesisch: 'laver / faire la vaisselle',
    italienisch: 'lavare / lavare i piatti',
    tuerkisch: 'yıkamak / bulaşık yıkamak',
    hindi: 'धोना / बर्तन धोना',
    urdu: 'دھونا / برتن دھونا',
    tamil: 'கொல்லுதல்',
    conjugations: {
      ich: 'ich wasche ab',
      du: 'du waschst ab',
      er_sie_es: 'er/sie/es wascht ab',
      wir: 'wir waschen ab',
      ihr: 'ihr wascht ab',
      Sie_sie: 'Sie/sie waschen ab'
    }
  },
  {
    deutsch: 'achten',
    englisch: 'pay attention / heed / respect',
    portugiesisch: 'prestar atenção / respeitar',
    spanisch: 'prestar atención / respetar',
    franzoesisch: 'faire attention / respecter',
    italienisch: 'prestare attenzione / rispettare',
    tuerkisch: 'dikkat etmek / saygı göstermek',
    hindi: 'ध्यान देना / सम्मान करना',
    urdu: 'توجہ دینا / احترام کرنا',
    tamil: 'கவனித்தல்',
    conjugations: {
      ich: 'ich achte',
      du: 'du achtest',
      er_sie_es: 'er/sie/es achtet',
      wir: 'wir achten',
      ihr: 'ihr achtet',
      Sie_sie: 'Sie/sie achten'
    }
  },
  {
    deutsch: 'achtgeben',
    englisch: 'be careful / pay heed',
    portugiesisch: 'ter cuidado / atentar',
    spanisch: 'tener cuidado / prestar atención',
    franzoesisch: 'faire attention / prêter attention',
    italienisch: 'fare attenzione / prestare attenzione',
    tuerkisch: 'dikkat etmek / önem vermek',
    hindi: 'सावधान होना / ध्यान देना',
    urdu: 'محتاط ہونا / توجہ دینا',
    tamil: 'கவனிக்க',
    conjugations: {
      ich: 'ich gebe acht',
      du: 'du gibst acht',
      er_sie_es: 'er/sie/es gibt acht',
      wir: 'wir geben acht',
      ihr: 'ihr gebt acht',
      Sie_sie: 'Sie/sie geben acht'
    }
  },
  {
    deutsch: 'akzeptieren',
    englisch: 'accept',
    portugiesisch: 'aceitar / aceitar',
    spanisch: 'aceptar',
    franzoesisch: 'accepter',
    italienisch: 'accettare',
    tuerkisch: 'kabul etmek',
    hindi: 'स्वीकार करना',
    urdu: 'قبول کرنا',
    tamil: 'ஏற்க',
    conjugations: {
      ich: 'ich akzeptiere',
      du: 'du akzeptierst',
      er_sie_es: 'er/sie/es akzeptiert',
      wir: 'wir akzeptieren',
      ihr: 'ihr akzeptiert',
      Sie_sie: 'Sie/sie akzeptieren'
    }
  },
  {
    deutsch: 'analysieren',
    englisch: 'analyze / analyse',
    portugiesisch: 'analisar',
    spanisch: 'analizar',
    franzoesisch: 'analyser',
    italienisch: 'analizzare',
    tuerkisch: 'analiz etmek',
    hindi: 'विश्लेषण करना',
    urdu: 'تجزیہ کرنا',
    tamil: 'விசாரணை',
    conjugations: {
      ich: 'ich analysiere',
      du: 'du analysierst',
      er_sie_es: 'er/sie/es analysiert',
      wir: 'wir analysieren',
      ihr: 'ihr analysiert',
      Sie_sie: 'Sie/sie analysieren'
    }
  },
  {
    deutsch: 'anklicken',
    englisch: 'click / click on',
    portugiesisch: 'clicar / clicar em',
    spanisch: 'hacer clic / clicar en',
    franzoesisch: 'cliquer / cliquer sur',
    italienisch: 'cliccare',
    tuerkisch: 'tıklamak / üzerine tıklamak',
    hindi: 'क्लिक करना / क्लिक करना पर',
    urdu: 'کلک کرنا / کلک کرنا پر',
    tamil: 'கிளிக்',
    conjugations: {
      ich: 'ich klicke an',
      du: 'du klickst an',
      er_sie_es: 'er/sie/es klickt an',
      wir: 'wir klicken an',
      ihr: 'ihr klickt an',
      Sie_sie: 'Sie/sie klicken an'
    }
  },
  {
    deutsch: 'ankündigen',
    englisch: 'announce / proclaim',
    portugiesisch: 'anunciar / proclamar',
    spanisch: 'anunciar / proclamar',
    franzoesisch: 'annoncer / proclamer',
    italienisch: 'annunciare / proclamare',
    tuerkisch: 'duyurmak / ilan etmek',
    hindi: 'घोषणा करना',
    urdu: 'اعلان کرنا',
    tamil: 'அறிவித்தல்',
    conjugations: {
      ich: 'ich kündige an',
      du: 'du kündigst an',
      er_sie_es: 'er/sie/es kündigt an',
      wir: 'wir kündigen an',
      ihr: 'ihr kündigt an',
      Sie_sie: 'Sie/sie kündigen an'
    }
  },
  {
    deutsch: 'anmelden',
    englisch: 'register / sign up / log in',
    portugiesisch: 'registrar / inscrever-se / logar',
    spanisch: 'registrar / inscribirse / iniciar sesión',
    franzoesisch: 's\'inscrire / enregistrer / se connecter',
    italienisch: 'registrarsi / iscriversi / accedere',
    tuerkisch: 'kayıt olmak / giriş yapmak',
    hindi: 'पंजीकरण करना / साइन अप करना',
    urdu: 'رجسٹر کرنا / سائن اپ کرنا',
    tamil: 'பதிவு செய்',
    conjugations: {
      ich: 'ich melde an',
      du: 'du meldest an',
      er_sie_es: 'er/sie/es meldet an',
      wir: 'wir melden an',
      ihr: 'ihr meldet an',
      Sie_sie: 'Sie/sie melden an'
    }
  },
  {
    deutsch: 'anreden',
    englisch: 'address (someone) / speak to',
    portugiesisch: 'dirigir-se a / dirigir',
    spanisch: 'dirigirse a / hablar con',
    franzoesisch: 's\'adresser à / appeler',
    italienisch: 'rivolgersi a / indirizzare',
    tuerkisch: 'hitap etmek / seslenmek',
    hindi: 'उद्दिष्ट करना / संबोधित करना',
    urdu: 'خطاب کرنا / بلا کرنا',
    tamil: 'சமர்ப்பி',
    conjugations: {
      ich: 'ich rede an',
      du: 'du redest an',
      er_sie_es: 'er/sie/es redet an',
      wir: 'wir reden an',
      ihr: 'ihr redet an',
      Sie_sie: 'Sie/sie reden an'
    }
  },
  {
    deutsch: 'anschaffen',
    englisch: 'acquire / procure / get',
    portugiesisch: 'adquirir / comprar',
    spanisch: 'adquirir / comprar',
    franzoesisch: 'acquérir / procurer',
    italienisch: 'acquisire / procurarsi',
    tuerkisch: 'edinmek / satın almak',
    hindi: 'प्राप्त करना / खरीदना',
    urdu: 'حاصل کرنا / خریدنا',
    tamil: 'பெற்று கொள்',
    conjugations: {
      ich: 'ich schaffe an',
      du: 'du schaffst an',
      er_sie_es: 'er/sie/es schafft an',
      wir: 'wir schaffen an',
      ihr: 'ihr schafft an',
      Sie_sie: 'Sie/sie schaffen an'
    }
  },
  {
    deutsch: 'anschließen',
    englisch: 'connect / join / attach',
    portugiesisch: 'conectar / juntar / anexar',
    spanisch: 'conectar / unir / adjuntar',
    franzoesisch: 'brancher / connecter / joindre',
    italienisch: 'collegare / connettere / unire',
    tuerkisch: 'bağlamak / katılmak / eklemek',
    hindi: 'जोड़ना / मिलाना',
    urdu: 'جوڑنا / منسلک کرنا',
    tamil: 'இணை',
    conjugations: {
      ich: 'ich schließe an',
      du: 'du schließst an',
      er_sie_es: 'er/sie/es schließt an',
      wir: 'wir schließen an',
      ihr: 'ihr schließt an',
      Sie_sie: 'Sie/sie schließen an'
    }
  },
  {
    deutsch: 'anschnallen',
    englisch: 'fasten / buckle up / strap on',
    portugiesisch: 'afivelar / prender / apertar',
    spanisch: 'abrochar / abrocharse',
    franzoesisch: 'attacher / boucler / sangler',
    italienisch: 'allacciare / fissare / mettere la cintura',
    tuerkisch: 'kemer takmak / bağlamak',
    hindi: 'बाँधना / बेल्ट बाँधना',
    urdu: 'باندھنا / باندھنا بیلٹ',
    tamil: 'பெட்டி',
    conjugations: {
      ich: 'ich schnalle an',
      du: 'du schnallst an',
      er_sie_es: 'er/sie/es schnallt an',
      wir: 'wir schnallen an',
      ihr: 'ihr schnallt an',
      Sie_sie: 'Sie/sie schnallen an'
    }
  },
  {
    deutsch: 'anstellen',
    englisch: 'employ / hire / turn on',
    portugiesisch: 'empregar / contratar / ligar',
    spanisch: 'emplear / contratar / encender',
    franzoesisch: 'employer / engager / allumer',
    italienisch: 'assumere / ingaggiare / attivare',
    tuerkisch: 'işe almak / çalıştırmak / açmak',
    hindi: 'नियुक्त करना / काम देना / शुरू करना',
    urdu: 'ملازم رکھنا / کام پر رکھنا / چلانا',
    tamil: 'வேலைக்குப் போடு',
    conjugations: {
      ich: 'ich stelle an',
      du: 'du stellst an',
      er_sie_es: 'er/sie/es stellt an',
      wir: 'wir stellen an',
      ihr: 'ihr stellt an',
      Sie_sie: 'Sie/sie stellen an'
    }
  },
  {
    deutsch: 'antworten',
    englisch: 'answer / respond',
    portugiesisch: 'responder / responder',
    spanisch: 'responder / contestar',
    franzoesisch: 'répondre',
    italienisch: 'rispondere',
    tuerkisch: 'cevap vermek / yanıtlamak',
    hindi: 'उत्तर देना / जवाब देना',
    urdu: 'جواب دینا / رد کرنا',
    tamil: 'பதில்',
    conjugations: {
      ich: 'ich antworte',
      du: 'du antwortest',
      er_sie_es: 'er/sie/es antwortet',
      wir: 'wir antworten',
      ihr: 'ihr antwortet',
      Sie_sie: 'Sie/sie antworten'
    }
  },
  {
    deutsch: 'anwenden',
    englisch: 'apply / use / employ',
    portugiesisch: 'aplicar / usar / empregar',
    spanisch: 'aplicar / usar / emplear',
    franzoesisch: 'appliquer / utiliser / employer',
    italienisch: 'applicare / usare / impiegare',
    tuerkisch: 'uygulamak / kullanmak',
    hindi: 'लागू करना / उपयोग करना',
    urdu: 'لاگو کرنا / استعمال کرنا',
    tamil: 'விண்ணப்பி',
    conjugations: {
      ich: 'ich wende an',
      du: 'du wendest an',
      er_sie_es: 'er/sie/es wendet an',
      wir: 'wir wenden an',
      ihr: 'ihr wendet an',
      Sie_sie: 'Sie/sie wenden an'
    }
  },
  {
    deutsch: 'arbeiten',
    englisch: 'work',
    portugiesisch: 'trabalhar',
    spanisch: 'trabajar',
    franzoesisch: 'travailler',
    italienisch: 'lavorare',
    tuerkisch: 'çalışmak',
    hindi: 'काम करना / मेहनत करना',
    urdu: 'کام کرنا',
    tamil: 'பணி செய்',
    conjugations: {
      ich: 'ich arbeite',
      du: 'du arbeitest',
      er_sie_es: 'er/sie/es arbeitet',
      wir: 'wir arbeiten',
      ihr: 'ihr arbeitet',
      Sie_sie: 'Sie/sie arbeiten'
    }
  },
  {
    deutsch: 'atmen',
    englisch: 'breathe',
    portugiesisch: 'respirar',
    spanisch: 'respirar',
    franzoesisch: 'respirer',
    italienisch: 'respirare',
    tuerkisch: 'nefes almak',
    hindi: 'साँस लेना',
    urdu: 'سانس لینا',
    tamil: 'மூச்சு விடு',
    conjugations: {
      ich: 'ich atme',
      du: 'du atmest',
      er_sie_es: 'er/sie/es atmet',
      wir: 'wir atmen',
      ihr: 'ihr atmet',
      Sie_sie: 'Sie/sie atmen'
    }
  },
  {
    deutsch: 'auffordern',
    englisch: 'request / urge / call on',
    portugiesisch: 'solicitar / instar',
    spanisch: 'instar / requerir / exhortar',
    franzoesisch: 'exiger / inviter',
    italienisch: 'richiedere / sollecitare',
    tuerkisch: 'talep etmek / çağırmak',
    hindi: 'अनुरोध करना / आग्रह करना',
    urdu: 'درخواست کرنا / تاکید کرنا',
    tamil: 'அரசு கேள்',
    conjugations: {
      ich: 'ich fordere auf',
      du: 'du forderst auf',
      er_sie_es: 'er/sie/es fordert auf',
      wir: 'wir forderen auf',
      ihr: 'ihr fordert auf',
      Sie_sie: 'Sie/sie forderen auf'
    }
  },
  {
    deutsch: 'einkaufen',
    englisch: 'shop / buy',
    portugiesisch: 'comprar / fazer compras',
    spanisch: 'comprar / hacer compras',
    franzoesisch: 'acheter / faire des courses',
    italienisch: 'comprare / fare la spesa',
    tuerkisch: 'alışveriş yapmak / satın almak',
    hindi: 'खरीदना / खरीददारी करना',
    urdu: 'خریدنا / خریداری کرنا',
    tamil: 'வாங்க',
    conjugations: {
      ich: 'ich kaufe ein',
      du: 'du kaufst ein',
      er_sie_es: 'er/sie/es kauft ein',
      wir: 'wir kaufen ein',
      ihr: 'ihr kauft ein',
      Sie_sie: 'Sie/sie kaufen ein'
    }
  },
  {
    deutsch: 'einpacken',
    englisch: 'pack up / wrap / pack',
    portugiesisch: 'embalar / empacotar',
    spanisch: 'empaquetar / envolver',
    franzoesisch: 'emballer / empaqueter',
    italienisch: 'impacchettare / avvolgere',
    tuerkisch: 'paketlemek / sarmak',
    hindi: 'बाँधना / पैक करना',
    urdu: 'بند کرنا / پیک کرنا',
    tamil: 'பேக் செய்',
    conjugations: {
      ich: 'ich packe ein',
      du: 'du packst ein',
      er_sie_es: 'er/sie/es packt ein',
      wir: 'wir packen ein',
      ihr: 'ihr packt ein',
      Sie_sie: 'Sie/sie packen ein'
    }
  },
  {
    deutsch: 'einrichten',
    englisch: 'furnish / set up / establish',
    portugiesisch: 'instalar / configurar / mobiliar',
    spanisch: 'equipar / instalar / establecer',
    franzoesisch: 'installer / aménager / établir',
    italienisch: 'arredare / configurare / stabilire',
    tuerkisch: 'kurmak / donatmak',
    hindi: 'स्थापित करना / व्यवस्थित करना',
    urdu: 'قائم کرنا / ترتیب دینا',
    tamil: 'நிறுவ',
    conjugations: {
      ich: 'ich richte ein',
      du: 'du richtest ein',
      er_sie_es: 'er/sie/es richtet ein',
      wir: 'wir richten ein',
      ihr: 'ihr richtet ein',
      Sie_sie: 'Sie/sie richten ein'
    }
  },
  {
    deutsch: 'einschalten',
    englisch: 'switch on / turn on',
    portugiesisch: 'ligar / acender',
    spanisch: 'encender / activar',
    franzoesisch: 'allumer / activer',
    italienisch: 'accendere / attivare',
    tuerkisch: 'açmak / etkinleştirmek',
    hindi: 'चालू करना / ऑन करना',
    urdu: 'چالو کرنا / آن کرنا',
    tamil: 'ஓன் செய்',
    conjugations: {
      ich: 'ich schalte ein',
      du: 'du schaltest ein',
      er_sie_es: 'er/sie/es schaltet ein',
      wir: 'wir schalten ein',
      ihr: 'ihr schaltet ein',
      Sie_sie: 'Sie/sie schalten ein'
    }
  },
  {
    deutsch: 'einsetzen',
    englisch: 'insert / use / deploy',
    portugiesisch: 'inserir / usar / empregar',
    spanisch: 'insertar / usar / emplear',
    franzoesisch: 'insérer / utiliser / déployer',
    italienisch: 'inserire / usare / impiegare',
    tuerkisch: 'yerleştirmek / kullanmak',
    hindi: 'सम्मिलित करना / उपयोग करना',
    urdu: 'داخل کرنا / استعمال کرنا',
    tamil: 'உள்ளீடு செய்',
    conjugations: {
      ich: 'ich setze ein',
      du: 'du setzst ein',
      er_sie_es: 'er/sie/es setzt ein',
      wir: 'wir setzen ein',
      ihr: 'ihr setzt ein',
      Sie_sie: 'Sie/sie setzen ein'
    }
  },
  {
    deutsch: 'einstellen',
    englisch: 'adjust / set / employ',
    portugiesisch: 'ajustar / definir / empregar',
    spanisch: 'ajustar / establecer / emplear',
    franzoesisch: 'ajuster / régler / employer',
    italienisch: 'regolare / impostare / assumere',
    tuerkisch: 'ayarlamak / ayarlamak / işe almak',
    hindi: 'समायोजित करना / सेट करना',
    urdu: 'ایڈجسٹ کرنا / ترتیب دینا',
    tamil: 'சரிசெய்',
    conjugations: {
      ich: 'ich stelle ein',
      du: 'du stellst ein',
      er_sie_es: 'er/sie/es stellt ein',
      wir: 'wir stellen ein',
      ihr: 'ihr stellt ein',
      Sie_sie: 'Sie/sie stellen ein'
    }
  },
  {
    deutsch: 'eintragen',
    englisch: 'enter / record / register',
    portugiesisch: 'inserir / registrar',
    spanisch: 'introducir / registrar',
    franzoesisch: 'inscrire / enregistrer',
    italienisch: 'inserire / registrare',
    tuerkisch: 'girmek / kaydetmek',
    hindi: 'दर्ज करना / पंजीकृत करना',
    urdu: 'داخل کرنا / رجسٹر کرنا',
    tamil: 'உள்ளிடு',
    conjugations: {
      ich: 'ich trage ein',
      du: 'du tragst ein',
      er_sie_es: 'er/sie/es tragt ein',
      wir: 'wir tragen ein',
      ihr: 'ihr tragt ein',
      Sie_sie: 'Sie/sie tragen ein'
    }
  },
  {
    deutsch: 'einzahlen',
    englisch: 'deposit / pay in',
    portugiesisch: 'depositar / pagar',
    spanisch: 'depositar / ingresar',
    franzoesisch: 'verser / déposer',
    italienisch: 'versare / depositare',
    tuerkisch: 'yatırmak / yatırmak',
    hindi: 'जमा करना / भुगतान करना',
    urdu: 'جمع کرنا / ادائیگی کرنا',
    tamil: 'நிறுவ',
    conjugations: {
      ich: 'ich zahle ein',
      du: 'du zahlst ein',
      er_sie_es: 'er/sie/es zahlt ein',
      wir: 'wir zahlen ein',
      ihr: 'ihr zahlt ein',
      Sie_sie: 'Sie/sie zahlen ein'
    }
  },
  {
    deutsch: 'enden',
    englisch: 'end / finish / conclude',
    portugiesisch: 'terminar / finalizar / concluir',
    spanisch: 'terminar / finalizar / concluir',
    franzoesisch: 'finir / terminer / conclure',
    italienisch: 'finire / terminare / concludere',
    tuerkisch: 'sona ermek / bitirmek',
    hindi: 'समाप्त होना / खत्म करना',
    urdu: 'ختم کرنا / اختتام کرنا',
    tamil: 'முடி',
    conjugations: {
      ich: 'ich ende',
      du: 'du endest',
      er_sie_es: 'er/sie/es endet',
      wir: 'wir enden',
      ihr: 'ihr endet',
      Sie_sie: 'Sie/sie enden'
    }
  },
  {
    deutsch: 'entdecken',
    englisch: 'discover / find out',
    portugiesisch: 'descobrir / encontrar',
    spanisch: 'descubrir / encontrar',
    franzoesisch: 'découvrir / trouver',
    italienisch: 'scoprire / trovare',
    tuerkisch: 'keşfetmek / ortaya çıkarmak',
    hindi: 'खोजना / पता लगाना',
    urdu: 'دریافت کرنا / معلوم کرنا',
    tamil: 'கண்டுபிடி',
    conjugations: {
      ich: 'ich entdecke',
      du: 'du entdeckst',
      er_sie_es: 'er/sie/es entdeckt',
      wir: 'wir entdecken',
      ihr: 'ihr entdeckt',
      Sie_sie: 'Sie/sie entdecken'
    }
  },
  {
    deutsch: 'entfernen',
    englisch: 'remove / delete / distance',
    portugiesisch: 'remover / eliminar / afastar',
    spanisch: 'eliminar / remover / apartar',
    franzoesisch: 'retirer / supprimer / écarter',
    italienisch: 'rimuovere / eliminare / allontanare',
    tuerkisch: 'kaldırmak / silmek / uzaklaştırmak',
    hindi: 'हटाना / निकालना',
    urdu: 'ہٹانا / حذف کرنا',
    tamil: 'அகற்று',
    conjugations: {
      ich: 'ich entferne',
      du: 'du entfernst',
      er_sie_es: 'er/sie/es entfernt',
      wir: 'wir entfernen',
      ihr: 'ihr entfernt',
      Sie_sie: 'Sie/sie entfernen'
    }
  },
  {
    deutsch: 'entlassen',
    englisch: 'dismiss / release / discharge',
    portugiesisch: 'demitir / liberar / dispensar',
    spanisch: 'despedir / liberar / dar de baja',
    franzoesisch: 'licencier / libérer / congédier',
    italienisch: 'licenziare / liberare',
    tuerkisch: 'işten çıkarmak / serbest bırakmak',
    hindi: 'बर्खास्त करना / निकालना',
    urdu: 'فارغ کرنا / ریلیز کرنا',
    tamil: 'விடு',
    conjugations: {
      ich: 'ich entlasse',
      du: 'du entlassst',
      er_sie_es: 'er/sie/es entlasst',
      wir: 'wir entlassen',
      ihr: 'ihr entlasst',
      Sie_sie: 'Sie/sie entlassen'
    }
  },
  {
    deutsch: 'entsorgen',
    englisch: 'dispose / discard / throw away',
    portugiesisch: 'descartar / eliminar / dispor',
    spanisch: 'desechar / eliminar',
    franzoesisch: 'se débarrasser / jeter',
    italienisch: 'smaltire / eliminare',
    tuerkisch: 'bertaraf etmek / atmak',
    hindi: 'निरस्त करना / फेंकना',
    urdu: 'مٹانا / پھینک دینا',
    tamil: 'கழி',
    conjugations: {
      ich: 'ich entsorge',
      du: 'du entsorgst',
      er_sie_es: 'er/sie/es entsorgt',
      wir: 'wir entsorgen',
      ihr: 'ihr entsorgt',
      Sie_sie: 'Sie/sie entsorgen'
    }
  },
  {
    deutsch: 'enttäuschen',
    englisch: 'disappoint / let down',
    portugiesisch: 'desapontar / decepcionar',
    spanisch: 'decepcionar / defraudar',
    franzoesisch: 'décevoir / désappointé',
    italienisch: 'deludere / deludersi',
    tuerkisch: 'hayal kırıklığına uğratmak',
    hindi: 'निराश करना',
    urdu: 'مایوس کرنا',
    tamil: 'மறைய',
    conjugations: {
      ich: 'ich enttäusche',
      du: 'du enttäuschst',
      er_sie_es: 'er/sie/es enttäuscht',
      wir: 'wir enttäuschen',
      ihr: 'ihr enttäuscht',
      Sie_sie: 'Sie/sie enttäuschen'
    }
  },
  {
    deutsch: 'entwickeln',
    englisch: 'develop / evolve / grow',
    portugiesisch: 'desenvolver / evoluir',
    spanisch: 'desarrollar / evolucionar',
    franzoesisch: 'développer / évoluer',
    italienisch: 'sviluppare / evolvere',
    tuerkisch: 'geliştirmek / evrimleşmek',
    hindi: 'विकसित करना / विकसित होना',
    urdu: 'ترقی دینا / نشوونما کرنا',
    tamil: 'வளர',
    conjugations: {
      ich: 'ich entwickele',
      du: 'du entwickelst',
      er_sie_es: 'er/sie/es entwickelt',
      wir: 'wir entwickelen',
      ihr: 'ihr entwickelt',
      Sie_sie: 'Sie/sie entwickelen'
    }
  },
  {
    deutsch: 'erfinden',
    englisch: 'invent / devise / create',
    portugiesisch: 'inventar / criar',
    spanisch: 'inventar / idear / crear',
    franzoesisch: 'inventer / créer',
    italienisch: 'inventare / creare',
    tuerkisch: 'icat etmek / bulmak',
    hindi: 'आविष्कार करना',
    urdu: 'ایجاد کرنا',
    tamil: 'கண்டுபிடி',
    conjugations: {
      ich: 'ich erfinde',
      du: 'du erfindest',
      er_sie_es: 'er/sie/es erfindet',
      wir: 'wir erfinden',
      ihr: 'ihr erfindet',
      Sie_sie: 'Sie/sie erfinden'
    }
  },
  {
    deutsch: 'erfordern',
    englisch: 'require / necessitate',
    portugiesisch: 'exigir / requerer',
    spanisch: 'requerir / necesitar',
    franzoesisch: 'exiger / nécessiter',
    italienisch: 'richiedere / necessitare',
    tuerkisch: 'gerektirmek / talep etmek',
    hindi: 'आवश्यक करना / ज़रूरत होना',
    urdu: 'درکار کرنا / ضرورت ہونا',
    tamil: 'தேவை',
    conjugations: {
      ich: 'ich erfordere',
      du: 'du erforderst',
      er_sie_es: 'er/sie/es erfordert',
      wir: 'wir erforderen',
      ihr: 'ihr erfordert',
      Sie_sie: 'Sie/sie erforderen'
    }
  },
  {
    deutsch: 'erfüllen',
    englisch: 'fulfill / satisfy / accomplish',
    portugiesisch: 'cumprir / satisfazer / realizar',
    spanisch: 'cumplir / satisfacer / realizar',
    franzoesisch: 'remplir / satisfaire',
    italienisch: 'soddisfare / adempiere',
    tuerkisch: 'karşılamak / yerine getirmek',
    hindi: 'पूरी करना / संतुष्ट करना',
    urdu: 'پوری کرنا / مطمئن کرنا',
    tamil: 'நிறை',
    conjugations: {
      ich: 'ich erfülle',
      du: 'du erfüllst',
      er_sie_es: 'er/sie/es erfüllt',
      wir: 'wir erfüllen',
      ihr: 'ihr erfüllt',
      Sie_sie: 'Sie/sie erfüllen'
    }
  },
  {
    deutsch: 'ergänzen',
    englisch: 'complement / supplement / add',
    portugiesisch: 'complementar / suplementar / adicionar',
    spanisch: 'complementar / suplementar / añadir',
    franzoesisch: 'compléter / ajouter',
    italienisch: 'completare / aggiungere',
    tuerkisch: 'tamamlamak / eklemek',
    hindi: 'पूरा करना / जोड़ना',
    urdu: 'تکمیل کرنا / اضافہ کرنا',
    tamil: 'முழுமை செய்',
    conjugations: {
      ich: 'ich ergänze',
      du: 'du ergänzst',
      er_sie_es: 'er/sie/es ergänzt',
      wir: 'wir ergänzen',
      ihr: 'ihr ergänzt',
      Sie_sie: 'Sie/sie ergänzen'
    }
  },
  {
    deutsch: 'erhöhen',
    englisch: 'increase / raise / elevate',
    portugiesisch: 'aumentar / elevar / erguer',
    spanisch: 'aumentar / elevar / subir',
    franzoesisch: 'augmenter / élever',
    italienisch: 'aumentare / elevare',
    tuerkisch: 'artırmak / yükseltmek',
    hindi: 'बढ़ाना / बढ़ जाना',
    urdu: 'بڑھانا / بلند کرنا',
    tamil: 'வளர்ச்சிசெய்',
    conjugations: {
      ich: 'ich erhöhe',
      du: 'du erhöhst',
      er_sie_es: 'er/sie/es erhöht',
      wir: 'wir erhöhen',
      ihr: 'ihr erhöht',
      Sie_sie: 'Sie/sie erhöhen'
    }
  },
  {
    deutsch: 'erinnern',
    englisch: 'remember / remind',
    portugiesisch: 'lembrar / recordar',
    spanisch: 'recordar / acordarse',
    franzoesisch: 'se souvenir / rappeler',
    italienisch: 'ricordare / ricordarsi',
    tuerkisch: 'hatırlamak / anımsatmak',
    hindi: 'याद करना / याद दिलाना',
    urdu: 'یاد کرنا / یاد دلانا',
    tamil: 'நினைவுசெய்',
    conjugations: {
      ich: 'ich erinnere',
      du: 'du erinnerst',
      er_sie_es: 'er/sie/es erinnert',
      wir: 'wir erinneren',
      ihr: 'ihr erinnert',
      Sie_sie: 'Sie/sie erinneren'
    }
  },
  {
    deutsch: 'erklären',
    englisch: 'explain / clarify / declare',
    portugiesisch: 'explicar / esclarecer / declarar',
    spanisch: 'explicar / aclarar / declarar',
    franzoesisch: 'expliquer / clarifier / déclarer',
    italienisch: 'spiegare / chiarire / dichiarare',
    tuerkisch: 'açıklamak / izah etmek',
    hindi: 'समझाना / स्पष्ट करना / बताना',
    urdu: 'بیان کرنا / وضاحت کرنا',
    tamil: 'விளக்கு',
    conjugations: {
      ich: 'ich erkläre',
      du: 'du erklärst',
      er_sie_es: 'er/sie/es erklärt',
      wir: 'wir erklären',
      ihr: 'ihr erklärt',
      Sie_sie: 'Sie/sie erklären'
    }
  },
  {
    deutsch: 'erlauben',
    englisch: 'allow / permit',
    portugiesisch: 'permitir / autorizar',
    spanisch: 'permitir / autorizar',
    franzoesisch: 'permettre / autoriser',
    italienisch: 'permettere / autorizzare',
    tuerkisch: 'izin vermek / müsaade etmek',
    hindi: 'अनुमति देना / अनुमति देना',
    urdu: 'اجازت دینا / اجازت دینا',
    tamil: 'அனுமதிக்க',
    conjugations: {
      ich: 'ich erlaube',
      du: 'du erlaubst',
      er_sie_es: 'er/sie/es erlaubt',
      wir: 'wir erlauben',
      ihr: 'ihr erlaubt',
      Sie_sie: 'Sie/sie erlauben'
    }
  },
  {
    deutsch: 'erleben',
    englisch: 'experience / live through',
    portugiesisch: 'viver / experimentar',
    spanisch: 'vivir / experimentar',
    franzoesisch: 'vivre / expérimenter',
    italienisch: 'vivere / sperimentare',
    tuerkisch: 'deneyimlemek / yaşamak',
    hindi: 'अनुभव करना / जीना',
    urdu: 'تجربہ کرنا / جینا',
    tamil: 'சாக',
    conjugations: {
      ich: 'ich erlebe',
      du: 'du erlebst',
      er_sie_es: 'er/sie/es erlebt',
      wir: 'wir erleben',
      ihr: 'ihr erlebt',
      Sie_sie: 'Sie/sie erleben'
    }
  },
  {
    deutsch: 'sich amüsieren',
    englisch: 'have fun / amuse oneself',
    portugiesisch: 'divertir-se',
    spanisch: 'divertirse',
    franzoesisch: 's\'amuser',
    italienisch: 'divertirsi',
    tuerkisch: 'eğlenmek / hoş vakit geçirmek',
    hindi: 'मज़ा करना / आनंद लेना',
    urdu: 'تفریح کرنا / لطف اندوز ہونا',
    tamil: 'உகந்த விருந்தினராக இரு',
    conjugations: {
      ich: 'ich amüsiere mich',
      du: 'du amüsierst dich',
      er_sie_es: 'er/sie/es amüsiert sich',
      wir: 'wir amüsieren uns',
      ihr: 'ihr amüsiert euch',
      Sie_sie: 'Sie/sie amüsieren sich'
    }
  },
  {
    deutsch: 'sich anstrengen',
    englisch: 'make an effort / strive / exert oneself',
    portugiesisch: 'esforçar-se / empenhar-se',
    spanisch: 'esforzarse / hacer un esfuerzo',
    franzoesisch: 's\'efforcer / faire un effort',
    italienisch: 'sforzarsi / fare uno sforzo',
    tuerkisch: 'çabalamak / gayret etmek',
    hindi: 'प्रयास करना / संघर्ष करना',
    urdu: 'کوشش کرنا / جدوجہد کرنا',
    tamil: 'முயற்சி செய்',
    conjugations: {
      ich: 'ich strenge mich an',
      du: 'du strengst dich an',
      er_sie_es: 'er/sie/es strengt sich an',
      wir: 'wir strengen uns an',
      ihr: 'ihr strengt euch an',
      Sie_sie: 'Sie/sie strengen sich an'
    }
  },
  {
    deutsch: 'sich ärgern',
    englisch: 'get angry / be annoyed',
    portugiesisch: 'irritar-se / zangar-se',
    spanisch: 'enojarse / molestarse',
    franzoesisch: 'se fâcher / être ennuyé',
    italienisch: 'arrabbiarsi / essere infastidito',
    tuerkisch: 'kızmak / sinirlenmek',
    hindi: 'गुस्सा होना / नाराज़ होना',
    urdu: 'غصہ ہونا / ناراض ہونا',
    tamil: 'கோபம் கொள்ள',
    conjugations: {
      ich: 'ich ärgere mich',
      du: 'du ärgerst dich',
      er_sie_es: 'er/sie/es ärgert sich',
      wir: 'wir sich ärgeren',
      ihr: 'ihr ärgert euch',
      Sie_sie: 'Sie/sie sich ärgeren'
    }
  },
  {
    deutsch: 'sich entschuldigen',
    englisch: 'apologize / excuse oneself',
    portugiesisch: 'desculpar-se / pedir desculpas',
    spanisch: 'disculparse / pedir perdón',
    franzoesisch: 's\'excuser / présenter ses excuses',
    italienisch: 'scusarsi',
    tuerkisch: 'özür dilemek',
    hindi: 'माफ़ी माँगना',
    urdu: 'معافی مانگنا',
    tamil: 'மன்னிக்க',
    conjugations: {
      ich: 'ich entschuldige mich',
      du: 'du entschuldigst dich',
      er_sie_es: 'er/sie/es entschuldigt sich',
      wir: 'wir entschuldigen uns',
      ihr: 'ihr entschuldigt euch',
      Sie_sie: 'Sie/sie entschuldigen sich'
    }
  },
  {
    deutsch: 'sich erholen',
    englisch: 'recover / rest / recuperate',
    portugiesisch: 'recuperar / descansar / restabelecer',
    spanisch: 'recuperar / descansar / recuperarse',
    franzoesisch: 'se rétablir / se reposer',
    italienisch: 'recuperare / riposare',
    tuerkisch: 'iyileşmek / dinlenmek',
    hindi: 'सुधारना / विश्राम करना',
    urdu: 'بہتری کرنا / آرام کرنا',
    tamil: 'மீள',
    conjugations: {
      ich: 'ich erhole mich',
      du: 'du erholst dich',
      er_sie_es: 'er/sie/es erholt sich',
      wir: 'wir erholen uns',
      ihr: 'ihr erholt euch',
      Sie_sie: 'Sie/sie erholen sich'
    }
  },
  {
    deutsch: 'sich erkälten',
    englisch: 'catch a cold / get cold',
    portugiesisch: 'resfriar-se / pegar um resfriado',
    spanisch: 'resfriarse / coger un resfriado',
    franzoesisch: 'attraper froid / prendre froid',
    italienisch: 'raffreddarsi / prendere freddo',
    tuerkisch: 'soğuk almak / üşütmek',
    hindi: 'सर्दी लगाना / शीत लगना',
    urdu: 'نزلہ لگنا / سردی ہونا',
    tamil: 'சளி கொள்ள',
    conjugations: {
      ich: 'ich erkälte mich',
      du: 'du erkältest dich',
      er_sie_es: 'er/sie/es erkältet sich',
      wir: 'wir erkälten uns',
      ihr: 'ihr erkältet euch',
      Sie_sie: 'Sie/sie erkälten sich'
    }
  },
  {
    deutsch: 'sich erkundigen',
    englisch: 'inquire / ask / find out',
    portugiesisch: 'informar-se / perguntar / descobrir',
    spanisch: 'informarse / preguntar / averiguar',
    franzoesisch: 'se renseigner / demander',
    italienisch: 'informarsi / chiedere / scoprire',
    tuerkisch: 'bilgi almak / sormak',
    hindi: 'पूछताछ करना / पता करना',
    urdu: 'معلومات لینا / پوچھنا',
    tamil: 'விசாரி',
    conjugations: {
      ich: 'ich erkundige mich',
      du: 'du erkundigst dich',
      er_sie_es: 'er/sie/es erkundigt sich',
      wir: 'wir erkundigen uns',
      ihr: 'ihr erkundigt euch',
      Sie_sie: 'Sie/sie erkundigen sich'
    }
  },
  {
    deutsch: 'erledigen',
    englisch: 'take care of / deal with / accomplish',
    portugiesisch: 'resolvar / cuidar / realizar',
    spanisch: 'realizar / ocuparse / terminar',
    franzoesisch: 'réaliser / s\'occuper de',
    italienisch: 'gestire / occuparsi di / realizzare',
    tuerkisch: 'halletmek / ilgilenmek',
    hindi: 'निपटाना / पूरा करना',
    urdu: 'نمٹانا / مکمل کرنا',
    tamil: 'நிறை',
    conjugations: {
      ich: 'ich erledige',
      du: 'du erledigst',
      er_sie_es: 'er/sie/es erledigt',
      wir: 'wir erledigen',
      ihr: 'ihr erledigt',
      Sie_sie: 'Sie/sie erledigen'
    }
  },
  {
    deutsch: 'erleichtern',
    englisch: 'facilitate / ease',
    portugiesisch: 'facilitar / suavizar',
    spanisch: 'facilitar / aligerar',
    franzoesisch: 'faciliter / alléger',
    italienisch: 'facilitare / alleviare',
    tuerkisch: 'hafifletmek / kolaylaştırmak',
    hindi: 'सुगम बनाना / आसान करना',
    urdu: 'آسان کرنا / سہل کرنا',
    tamil: 'எளிதாக்க',
    conjugations: {
      ich: 'ich erleichtere',
      du: 'du erleichterst',
      er_sie_es: 'er/sie/es erleichtert',
      wir: 'wir erleichteren',
      ihr: 'ihr erleichtert',
      Sie_sie: 'Sie/sie erleichteren'
    }
  },
  {
    deutsch: 'ernähren',
    englisch: 'nourish / feed',
    portugiesisch: 'nutrir / alimentar',
    spanisch: 'nutrir / alimentar',
    franzoesisch: 'nourrir / alimenter',
    italienisch: 'nutrire / alimentare',
    tuerkisch: 'beslemek / gıda sağlamak',
    hindi: 'पोषित करना / खाना देना',
    urdu: 'غذائیت دینا / کھلانا',
    tamil: 'போஷ் செய்',
    conjugations: {
      ich: 'ich ernähre',
      du: 'du ernährst',
      er_sie_es: 'er/sie/es ernährt',
      wir: 'wir ernähren',
      ihr: 'ihr ernährt',
      Sie_sie: 'Sie/sie ernähren'
    }
  },
  {
    deutsch: 'eröffnen',
    englisch: 'open / inaugurate / start',
    portugiesisch: 'inaugurar / abrir / iniciar',
    spanisch: 'inaugurar / abrir / empezar',
    franzoesisch: 'ouvrir / inaugurer',
    italienisch: 'inaugurare / aprire / iniziare',
    tuerkisch: 'açmak / başlatmak / açılış yapmak',
    hindi: 'खोलना / उद्घाटित करना / शुरू करना',
    urdu: 'کھولنا / افتتاح کرنا / شروع کرنا',
    tamil: 'திற',
    conjugations: {
      ich: 'ich eröffne',
      du: 'du eröffnest',
      er_sie_es: 'er/sie/es eröffnet',
      wir: 'wir eröffnen',
      ihr: 'ihr eröffnet',
      Sie_sie: 'Sie/sie eröffnen'
    }
  },
  {
    deutsch: 'erreichen',
    englisch: 'reach / attain / achieve',
    portugiesisch: 'alcançar / atingir / obter',
    spanisch: 'alcanzar / lograr / conseguir',
    franzoesisch: 'atteindre / parvenir à',
    italienisch: 'raggiungere / ottenere',
    tuerkisch: 'ulaşmak / erişmek',
    hindi: 'पहुँचना / प्राप्त करना / हासिल करना',
    urdu: 'پہنچنا / حاصل کرنا',
    tamil: 'அடை',
    conjugations: {
      ich: 'ich erreiche',
      du: 'du erreichst',
      er_sie_es: 'er/sie/es erreicht',
      wir: 'wir erreichen',
      ihr: 'ihr erreicht',
      Sie_sie: 'Sie/sie erreichen'
    }
  },
  {
    deutsch: 'ersetzen',
    englisch: 'replace / substitute',
    portugiesisch: 'substituir / substituir',
    spanisch: 'reemplazar / sustituir',
    franzoesisch: 'remplacer / substituer',
    italienisch: 'sostituire / rimpiazzare',
    tuerkisch: 'yerine koymak / ikame etmek',
    hindi: 'प्रतिस्थापित करना / बदलना',
    urdu: 'متبادل کرنا / تبدیل کرنا',
    tamil: 'மாற்று',
    conjugations: {
      ich: 'ich ersetze',
      du: 'du ersetzst',
      er_sie_es: 'er/sie/es ersetzt',
      wir: 'wir ersetzen',
      ihr: 'ihr ersetzt',
      Sie_sie: 'Sie/sie ersetzen'
    }
  },
  {
    deutsch: 'erstellen',
    englisch: 'create / generate / produce',
    portugiesisch: 'criar / gerar / produzir',
    spanisch: 'crear / generar / producir',
    franzoesisch: 'créer / générer / produire',
    italienisch: 'creare / generare / produrre',
    tuerkisch: 'oluşturmak / üretmek',
    hindi: 'बनाना / उत्पन्न करना',
    urdu: 'بنانا / پیدا کرنا',
    tamil: 'உருவாக்க',
    conjugations: {
      ich: 'ich erstelle',
      du: 'du erstellst',
      er_sie_es: 'er/sie/es erstellt',
      wir: 'wir erstellen',
      ihr: 'ihr erstellt',
      Sie_sie: 'Sie/sie erstellen'
    }
  },
  {
    deutsch: 'erwarten',
    englisch: 'expect / await',
    portugiesisch: 'esperar / aguardar',
    spanisch: 'esperar / aguardar',
    franzoesisch: 'attendre / s\'attendre à',
    italienisch: 'aspettare / aspettarsi',
    tuerkisch: 'beklemek / ummak',
    hindi: 'उम्मीद करना / प्रतीक्षा करना',
    urdu: 'امید کرنا / انتظار کرنا',
    tamil: 'எதிர்',
    conjugations: {
      ich: 'ich erwarte',
      du: 'du erwartest',
      er_sie_es: 'er/sie/es erwartet',
      wir: 'wir erwarten',
      ihr: 'ihr erwartet',
      Sie_sie: 'Sie/sie erwarten'
    }
  },
  {
    deutsch: 'erzählen',
    englisch: 'tell / narrate / relate',
    portugiesisch: 'contar / narrar / relatar',
    spanisch: 'contar / narrar / relatar',
    franzoesisch: 'raconter / narrer',
    italienisch: 'raccontare / narrare',
    tuerkisch: 'anlatmak / aktarmak',
    hindi: 'सुनाना / वर्णन करना',
    urdu: 'بتانا / بیان کرنا',
    tamil: 'க்காண',
    conjugations: {
      ich: 'ich erzähle',
      du: 'du erzählst',
      er_sie_es: 'er/sie/es erzählt',
      wir: 'wir erzählen',
      ihr: 'ihr erzählt',
      Sie_sie: 'Sie/sie erzählen'
    }
  },
  {
    deutsch: 'erziehen',
    englisch: 'educate / raise / bring up',
    portugiesisch: 'educar / criar',
    spanisch: 'educar / criar',
    franzoesisch: 'éduquer / élever',
    italienisch: 'educare / crescere',
    tuerkisch: 'eğitmek / büyütmek',
    hindi: 'पालना / शिक्षा देना',
    urdu: 'پالنا / تعلیم دینا',
    tamil: 'வோழ்க்க',
    conjugations: {
      ich: 'ich erziehe',
      du: 'du erziehst',
      er_sie_es: 'er/sie/es erzieht',
      wir: 'wir erziehen',
      ihr: 'ihr erzieht',
      Sie_sie: 'Sie/sie erziehen'
    }
  },
  {
    deutsch: 'faulenzen',
    englisch: 'laze / laze about / idle',
    portugiesisch: 'preguiçar / repousar',
    spanisch: 'holgazanear / holgazanear',
    franzoesisch: 'paresser / flâner',
    italienisch: 'oziare / bighellonare',
    tuerkisch: 'tembellik yapmak / aylaklık etmek',
    hindi: 'आलस्य करना / आराम करना',
    urdu: 'جلد باز ہونا / سستی کرنا',
    tamil: 'ஆலசியமாய் இரு',
    conjugations: {
      ich: 'ich faulenze',
      du: 'du faulenzst',
      er_sie_es: 'er/sie/es faulenzt',
      wir: 'wir faulenzen',
      ihr: 'ihr faulenzt',
      Sie_sie: 'Sie/sie faulenzen'
    }
  },
  {
    deutsch: 'fehlen',
    englisch: 'lack / be missing / be absent',
    portugiesisch: 'faltar / ausentar-se',
    spanisch: 'faltar / estar ausente',
    franzoesisch: 'manquer / faire défaut',
    italienisch: 'mancare / essere assente',
    tuerkisch: 'eksik olmak / yok olmak',
    hindi: 'अभाव होना / अनुपस्थित होना',
    urdu: 'کمی ہونا / غائب ہونا',
    tamil: 'குறை',
    conjugations: {
      ich: 'ich fehle',
      du: 'du fehlst',
      er_sie_es: 'er/sie/es fehlt',
      wir: 'wir fehlen',
      ihr: 'ihr fehlt',
      Sie_sie: 'Sie/sie fehlen'
    }
  },
  {
    deutsch: 'feiern',
    englisch: 'celebrate',
    portugiesisch: 'celebrar / festejar',
    spanisch: 'celebrar',
    franzoesisch: 'fêter / célébrer',
    italienisch: 'festeggiare / celebrare',
    tuerkisch: 'kutlamak / kutlama yapmak',
    hindi: 'मनाना / जश्न करना',
    urdu: 'منانا / جشن منانا',
    tamil: 'குடியொழி',
    conjugations: {
      ich: 'ich feiere',
      du: 'du feierst',
      er_sie_es: 'er/sie/es feiert',
      wir: 'wir feieren',
      ihr: 'ihr feiert',
      Sie_sie: 'Sie/sie feieren'
    }
  },
  {
    deutsch: 'finanzieren',
    englisch: 'finance / fund',
    portugiesisch: 'financiar / custear',
    spanisch: 'financiar',
    franzoesisch: 'financer',
    italienisch: 'finanziare / finanziare',
    tuerkisch: 'finanse etmek / fon sağlamak',
    hindi: 'वित्तपोषण करना / फंड देना',
    urdu: 'مالی اعانت کرنا / فنڈ دینا',
    tamil: 'நிதியமை',
    conjugations: {
      ich: 'ich finanziere',
      du: 'du finanzierst',
      er_sie_es: 'er/sie/es finanziert',
      wir: 'wir finanzieren',
      ihr: 'ihr finanziert',
      Sie_sie: 'Sie/sie finanzieren'
    }
  },
  {
    deutsch: 'folgen',
    englisch: 'follow / ensue',
    portugiesisch: 'seguir / succeder',
    spanisch: 'seguir / continuar',
    franzoesisch: 'suivre / succéder',
    italienisch: 'seguire / succedere',
    tuerkisch: 'takip etmek / izlemek',
    hindi: 'अनुसरण करना / पीछे जाना',
    urdu: 'پیروی کرنا / پیچھے جانا',
    tamil: 'பின்',
    conjugations: {
      ich: 'ich folge',
      du: 'du folgst',
      er_sie_es: 'er/sie/es folgt',
      wir: 'wir folgen',
      ihr: 'ihr folgt',
      Sie_sie: 'Sie/sie folgen'
    }
  },
  {
    deutsch: 'fordern',
    englisch: 'demand / require / claim',
    portugiesisch: 'exigir / demandar',
    spanisch: 'exigir / demandar',
    franzoesisch: 'exiger / réclamer',
    italienisch: 'esigere / domandare',
    tuerkisch: 'talep etmek / istemek',
    hindi: 'मांगना / आवश्यक करना',
    urdu: 'مطالبہ کرنا / تقاضا کرنا',
    tamil: 'கூறு',
    conjugations: {
      ich: 'ich fordere',
      du: 'du forderst',
      er_sie_es: 'er/sie/es fordert',
      wir: 'wir forderen',
      ihr: 'ihr fordert',
      Sie_sie: 'Sie/sie forderen'
    }
  },
  {
    deutsch: 'fördern',
    englisch: 'promote / support / foster',
    portugiesisch: 'promover / apoiar / fomentar',
    spanisch: 'promover / apoyar / fomentar',
    franzoesisch: 'promouvoir / soutenir',
    italienisch: 'promuovere / sostenere',
    tuerkisch: 'desteklemek / teşvik etmek',
    hindi: 'प्रोत्साहित करना / समर्थन करना',
    urdu: 'ترغیب دینا / حمایت کرنا',
    tamil: 'ஊக்குவி',
    conjugations: {
      ich: 'ich fördere',
      du: 'du förderst',
      er_sie_es: 'er/sie/es fördert',
      wir: 'wir förderen',
      ihr: 'ihr fördert',
      Sie_sie: 'Sie/sie förderen'
    }
  },
  {
    deutsch: 'hageln',
    englisch: 'hail',
    portugiesisch: 'caçar / chover granizo',
    spanisch: 'granizar',
    franzoesisch: 'grêler',
    italienisch: 'grandine / grandinare',
    tuerkisch: 'dolu yağmak',
    hindi: 'ओले पड़ना',
    urdu: 'بوراں ہونا',
    tamil: 'ஓலைய',
    conjugations: {
      ich: '-',
      du: '-',
      er_sie_es: 'es hagelt',
      wir: '-',
      ihr: '-',
      Sie_sie: '-'
    }
  },
  {
    deutsch: 'hören',
    englisch: 'hear / listen',
    portugiesisch: 'ouvir / escutar',
    spanisch: 'oír / escuchar',
    franzoesisch: 'entendre / écouter',
    italienisch: 'sentire / ascoltare',
    tuerkisch: 'duymak / dinlemek',
    hindi: 'सुनना',
    urdu: 'سننا',
    tamil: 'கேள்',
    conjugations: {
      ich: 'ich höre',
      du: 'du hörst',
      er_sie_es: 'er/sie/es hört',
      wir: 'wir hören',
      ihr: 'ihr hört',
      Sie_sie: 'Sie/sie hören'
    }
  },
  {
    deutsch: 'hupen',
    englisch: 'honk / beep',
    portugiesisch: 'buzinar / buzinar',
    spanisch: 'tocar bocina / pitar',
    franzoesisch: 'klaxonner',
    italienisch: 'suonare il clacson',
    tuerkisch: 'korna çalmak',
    hindi: 'हॉर्न बजाना',
    urdu: 'ہارن بجانا',
    tamil: 'குரல்',
    conjugations: {
      ich: 'ich hupe',
      du: 'du hupst',
      er_sie_es: 'er/sie/es hupt',
      wir: 'wir hupen',
      ihr: 'ihr hupt',
      Sie_sie: 'Sie/sie hupen'
    }
  },
  {
    deutsch: 'hüten',
    englisch: 'guard / watch / shepherd',
    portugiesisch: 'guardar / vigiar / pastorear',
    spanisch: 'cuidar / vigilar / pastorear',
    franzoesisch: 'garder / veiller / paître',
    italienisch: 'custodire / sorvegliare / pascolare',
    tuerkisch: 'korumak / gözetmek',
    hindi: 'रक्षा करना / देखभाल करना',
    urdu: 'حفاظت کرنا / نگرانی کرنا',
    tamil: 'பாதிப்பு',
    conjugations: {
      ich: 'ich hüte',
      du: 'du hütest',
      er_sie_es: 'er/sie/es hütet',
      wir: 'wir hüten',
      ihr: 'ihr hütet',
      Sie_sie: 'Sie/sie hüten'
    }
  },
  {
    deutsch: 'importieren',
    englisch: 'import',
    portugiesisch: 'importar',
    spanisch: 'importar',
    franzoesisch: 'importer',
    italienisch: 'importare',
    tuerkisch: 'ithal etmek',
    hindi: 'आयात करना',
    urdu: 'درآمد کرنا',
    tamil: 'இறக்குமதி',
    conjugations: {
      ich: 'ich importiere',
      du: 'du importierst',
      er_sie_es: 'er/sie/es importiert',
      wir: 'wir importieren',
      ihr: 'ihr importiert',
      Sie_sie: 'Sie/sie importieren'
    }
  },
  {
    deutsch: 'sich informieren',
    englisch: 'inform oneself / get informed',
    portugiesisch: 'informar-se / obter informação',
    spanisch: 'informarse',
    franzoesisch: 's\'informer',
    italienisch: 'informarsi',
    tuerkisch: 'bilgi edinmek / kendini bilgilendirmek',
    hindi: 'जानकारी लेना / सूचित होना',
    urdu: 'معلومات حاصل کرنا',
    tamil: 'தகவல் சேர்',
    conjugations: {
      ich: 'ich informiere mich',
      du: 'du informierst dich',
      er_sie_es: 'er/sie/es informiert sich',
      wir: 'wir informieren uns',
      ihr: 'ihr informiert euch',
      Sie_sie: 'Sie/sie informieren sich'
    }
  },
  {
    deutsch: 'installieren',
    englisch: 'install / set up',
    portugiesisch: 'instalar / configurar',
    spanisch: 'instalar / configurar',
    franzoesisch: 'installer / configurer',
    italienisch: 'installare / configurare',
    tuerkisch: 'kurmak / yüklemek',
    hindi: 'स्थापित करना / सेटअप करना',
    urdu: 'تنصیب کرنا / ترتیب دینا',
    tamil: 'நிறுவ',
    conjugations: {
      ich: 'ich installiere',
      du: 'du installierst',
      er_sie_es: 'er/sie/es installiert',
      wir: 'wir installieren',
      ihr: 'ihr installiert',
      Sie_sie: 'Sie/sie installieren'
    }
  },
  {
    deutsch: 'integrieren',
    englisch: 'integrate / incorporate',
    portugiesisch: 'integrar / incorporar',
    spanisch: 'integrar / incorporar',
    franzoesisch: 'intégrer',
    italienisch: 'integrare / incorporare',
    tuerkisch: 'entegrate etmek / dahil etmek',
    hindi: 'समाहित करना / एकीकृत करना',
    urdu: 'شامل کرنا / یکجا کرنا',
    tamil: 'ஒருங்கிணை',
    conjugations: {
      ich: 'ich integriere',
      du: 'du integrierst',
      er_sie_es: 'er/sie/es integriert',
      wir: 'wir integrieren',
      ihr: 'ihr integriert',
      Sie_sie: 'Sie/sie integrieren'
    }
  },
  {
    deutsch: 'sich interessieren',
    englisch: 'be interested / take interest',
    portugiesisch: 'interessar-se / ter interesse',
    spanisch: 'interesarse',
    franzoesisch: 's\'intéresser',
    italienisch: 'interessarsi',
    tuerkisch: 'ilgi duymak',
    hindi: 'रुचि लेना / रुचि होना',
    urdu: 'دلچسپی لینا / دلچسپی ہونا',
    tamil: 'ஆய்வு செய்',
    conjugations: {
      ich: 'ich interessiere mich',
      du: 'du interessierst dich',
      er_sie_es: 'er/sie/es interessiert sich',
      wir: 'wir interessieren uns',
      ihr: 'ihr interessiert euch',
      Sie_sie: 'Sie/sie interessieren sich'
    }
  },
  {
    deutsch: 'sich irren',
    englisch: 'be mistaken / err',
    portugiesisch: 'errar / enganar-se',
    spanisch: 'equivocarse',
    franzoesisch: 'se tromper',
    italienisch: 'sbagliare / sbagliarsi',
    tuerkisch: 'yanılmak',
    hindi: 'भूल होना / गलती करना',
    urdu: 'غلطی ہونا / بھول جانا',
    tamil: 'தவறு செய்',
    conjugations: {
      ich: 'ich irre mich',
      du: 'du irrst dich',
      er_sie_es: 'er/sie/es irrt sich',
      wir: 'wir irren uns',
      ihr: 'ihr irrt euch',
      Sie_sie: 'Sie/sie irren sich'
    }
  },
  {
    deutsch: 'jobben',
    englisch: 'piece-job / do odd jobs',
    portugiesisch: 'trabalhar part-time / fazer bico',
    spanisch: 'trabajar como extra / hacer chapuzas',
    franzoesisch: 'faire des petits boulots',
    italienisch: 'fare lavoretti / lavori occasionali',
    tuerkisch: 'geçici iş yapmak',
    hindi: 'अस्थायी काम करना',
    urdu: 'عارضی کام کرنا',
    tamil: 'தற்காலிக வேலை செய்',
    conjugations: {
      ich: 'ich jobbe',
      du: 'du jobbst',
      er_sie_es: 'er/sie/es jobbt',
      wir: 'wir jobben',
      ihr: 'ihr jobbt',
      Sie_sie: 'Sie/sie jobben'
    }
  },
  {
    deutsch: 'kaufen',
    englisch: 'buy / purchase',
    portugiesisch: 'comprar / adquirir',
    spanisch: 'comprar / adquirir',
    franzoesisch: 'acheter',
    italienisch: 'comprare / acquistare',
    tuerkisch: 'satın almak',
    hindi: 'खरीदना',
    urdu: 'خریدنا',
    tamil: 'வாங்க',
    conjugations: {
      ich: 'ich kaufe',
      du: 'du kaufst',
      er_sie_es: 'er/sie/es kauft',
      wir: 'wir kaufen',
      ihr: 'ihr kauft',
      Sie_sie: 'Sie/sie kaufen'
    }
  },
  {
    deutsch: 'kehren',
    englisch: 'sweep / turn / return',
    portugiesisch: 'varrer / voltar',
    spanisch: 'barrer / volver',
    franzoesisch: 'balayer / revenir',
    italienisch: 'spazzare / tornare',
    tuerkisch: 'süpürmek / dönmek',
    hindi: 'झाडू लगाना / लौटना',
    urdu: 'جھاڑنا / لوٹنا',
    tamil: 'சுத்தப்படுத்த',
    conjugations: {
      ich: 'ich kehre',
      du: 'du kehrst',
      er_sie_es: 'er/sie/es kehrt',
      wir: 'wir kehren',
      ihr: 'ihr kehrt',
      Sie_sie: 'Sie/sie kehren'
    }
  },
  {
    deutsch: 'kennenlernen',
    englisch: 'get to know / become acquainted',
    portugiesisch: 'conhecer / conhecer melhor',
    spanisch: 'conocer / familiarizarse',
    franzoesisch: 'faire connaissance / connaître',
    italienisch: 'conoscere / fare conoscenza',
    tuerkisch: 'tanışmak / öğrenmek',
    hindi: 'जानना / परिचित होना',
    urdu: 'ملاقات کرنا / جاننا',
    tamil: 'அறிமுகம்',
    conjugations: {
      ich: 'ich kennenlerne',
      du: 'du kennenlernst',
      er_sie_es: 'er/sie/es kennenlernt',
      wir: 'wir kennenlernen',
      ihr: 'ihr kennenlernt',
      Sie_sie: 'Sie/sie kennenlernen'
    }
  },
  {
    deutsch: 'klettern',
    englisch: 'climb',
    portugiesisch: 'escalar / subir',
    spanisch: 'escalar / trepar',
    franzoesisch: 'grimper / escalader',
    italienisch: 'scalare / arrampicarsi',
    tuerkisch: 'tırmanmak',
    hindi: 'चढ़ना',
    urdu: 'چڑھنا',
    tamil: 'ஏறு',
    conjugations: {
      ich: 'ich klettere',
      du: 'du kletterst',
      er_sie_es: 'er/sie/es klettert',
      wir: 'wir kletteren',
      ihr: 'ihr klettert',
      Sie_sie: 'Sie/sie kletteren'
    }
  },
  {
    deutsch: 'kränken',
    englisch: 'offend / hurt feelings',
    portugiesisch: 'ofender / magoar sentimentos',
    spanisch: 'ofender / herir sentimientos',
    franzoesisch: 'blesser / offenser',
    italienisch: 'offendere / ferire',
    tuerkisch: 'incitmek / kırmak',
    hindi: 'अपमानित करना',
    urdu: 'دل آزاری کرنا',
    tamil: 'மறத்து',
    conjugations: {
      ich: 'ich kränke',
      du: 'du kränkst',
      er_sie_es: 'er/sie/es kränkt',
      wir: 'wir kränken',
      ihr: 'ihr kränkt',
      Sie_sie: 'Sie/sie kränken'
    }
  },
  {
    deutsch: 'sich krankmelden',
    englisch: 'call in sick / report sick',
    portugiesisch: 'avisar que está doente / reportar doença',
    spanisch: 'avisar enfermedad / coger baja',
    franzoesisch: 'se déclarer malade',
    italienisch: 'comunicare malattia',
    tuerkisch: 'hastalık bildirimi yapmak',
    hindi: 'बीमार होने की सूचना देना',
    urdu: 'بیمار ہونے کی اطلاع دینا',
    tamil: 'நோய்வகை தெரிவி',
    conjugations: {
      ich: 'ich melde mich krank',
      du: 'du meldest dich krank',
      er_sie_es: 'er/sie/es meldet sich krank',
      wir: 'wir melden uns krank',
      ihr: 'ihr meldet euch krank',
      Sie_sie: 'Sie/sie melden sich krank'
    }
  },
  {
    deutsch: 'krempeln',
    englisch: 'roll up (sleeves) / fold / turn up',
    portugiesisch: 'arregaçar / dobrar',
    spanisch: 'arremangar / doblar',
    franzoesisch: 'remonter (manches) / replier',
    italienisch: 'rimboccare / piegare',
    tuerkisch: 'kıvırmak / yuvarlamak',
    hindi: 'बधना / मोड़ना',
    urdu: 'اڑھنا / مروڑنا',
    tamil: 'மோடு',
    conjugations: {
      ich: 'ich krempele',
      du: 'du krempelst',
      er_sie_es: 'er/sie/es krempelt',
      wir: 'wir krempelen',
      ihr: 'ihr krempelt',
      Sie_sie: 'Sie/sie krempelen'
    }
  },
  {
    deutsch: 'kritisieren',
    englisch: 'criticize / criticise',
    portugiesisch: 'criticar / criticar',
    spanisch: 'criticar',
    franzoesisch: 'critiquer',
    italienisch: 'criticare',
    tuerkisch: 'eleştirmek',
    hindi: 'आलोचना करना',
    urdu: 'تنقید کرنا',
    tamil: 'விமர்சிக்க',
    conjugations: {
      ich: 'ich kritisiere',
      du: 'du kritisierst',
      er_sie_es: 'er/sie/es kritisiert',
      wir: 'wir kritisieren',
      ihr: 'ihr kritisiert',
      Sie_sie: 'Sie/sie kritisieren'
    }
  },
  {
    deutsch: 'kühlen',
    englisch: 'cool / chill / refrigerate',
    portugiesisch: 'resfriar / esfriar',
    spanisch: 'enfriar / refrigerar',
    franzoesisch: 'refroidir / rafraîchir',
    italienisch: 'raffreddare / refrigerare',
    tuerkisch: 'soğutmak / serinletmek',
    hindi: 'ठंडा करना',
    urdu: 'ٹھنڈا کرنا',
    tamil: 'குளிர் செய்',
    conjugations: {
      ich: 'ich kühle',
      du: 'du kühlst',
      er_sie_es: 'er/sie/es kühlt',
      wir: 'wir kühlen',
      ihr: 'ihr kühlt',
      Sie_sie: 'Sie/sie kühlen'
    }
  },
  {
    deutsch: 'sich kümmern',
    englisch: 'take care / look after / concern oneself',
    portugiesisch: 'cuidar / preocupar-se',
    spanisch: 'cuidar / ocuparse',
    franzoesisch: 's\'occuper / prendre soin',
    italienisch: 'occuparsi / prendersi cura',
    tuerkisch: 'ilgilenmek / bakmak',
    hindi: 'देखभाल करना / खुद को लेना',
    urdu: 'دیکھ بھال کرنا / خود کرنا',
    tamil: 'பாரு',
    conjugations: {
      ich: 'ich kümmere mich',
      du: 'du kümmerst dich',
      er_sie_es: 'er/sie/es kümmert sich',
      wir: 'wir sich kümmeren',
      ihr: 'ihr kümmert euch',
      Sie_sie: 'Sie/sie sich kümmeren'
    }
  },
  {
    deutsch: 'küssen',
    englisch: 'kiss',
    portugiesisch: 'beijar',
    spanisch: 'besar',
    franzoesisch: 'embrasser',
    italienisch: 'baciare',
    tuerkisch: 'öpmek',
    hindi: 'चुंबन करना',
    urdu: 'چومنا',
    tamil: 'முத்தம்',
    conjugations: {
      ich: 'ich küsse',
      du: 'du küssst',
      er_sie_es: 'er/sie/es küsst',
      wir: 'wir küssen',
      ihr: 'ihr küsst',
      Sie_sie: 'Sie/sie küssen'
    }
  },
  {
    deutsch: 'lächeln',
    englisch: 'smile',
    portugiesisch: 'sorrir',
    spanisch: 'sonreír',
    franzoesisch: 'sourire',
    italienisch: 'sorridere',
    tuerkisch: 'gülümsemek',
    hindi: 'मुस्कुराना',
    urdu: 'مسکرانا',
    tamil: 'புன்னகை',
    conjugations: {
      ich: 'ich lächele',
      du: 'du lächelst',
      er_sie_es: 'er/sie/es lächelt',
      wir: 'wir lächelen',
      ihr: 'ihr lächelt',
      Sie_sie: 'Sie/sie lächelen'
    }
  },
  {
    deutsch: 'leben',
    englisch: 'live',
    portugiesisch: 'viver / morar',
    spanisch: 'vivir',
    franzoesisch: 'vivre',
    italienisch: 'vivere',
    tuerkisch: 'yaşamak',
    hindi: 'जीना',
    urdu: 'جینا',
    tamil: 'வாழ',
    conjugations: {
      ich: 'ich lebe',
      du: 'du lebst',
      er_sie_es: 'er/sie/es lebt',
      wir: 'wir leben',
      ihr: 'ihr lebt',
      Sie_sie: 'Sie/sie leben'
    }
  },
  {
    deutsch: 'legen',
    englisch: 'lay / put / place',
    portugiesisch: 'colocar / pôr',
    spanisch: 'poner / colocar',
    franzoesisch: 'poser / mettre',
    italienisch: 'posare / mettere',
    tuerkisch: 'koymak / yerleştirmek',
    hindi: 'रखना / रखना',
    urdu: 'رکھنا / رکھنا',
    tamil: 'வைத்து',
    conjugations: {
      ich: 'ich lege',
      du: 'du legst',
      er_sie_es: 'er/sie/es legt',
      wir: 'wir legen',
      ihr: 'ihr legt',
      Sie_sie: 'Sie/sie legen'
    }
  },
  {
    deutsch: 'leiden',
    englisch: 'suffer / endure',
    portugiesisch: 'sofrer / aguentar',
    spanisch: 'sufrir / padecer',
    franzoesisch: 'souffrir',
    italienisch: 'soffrire',
    tuerkisch: 'acı çekmek / ızdırap çekmek',
    hindi: 'पीड़ित होना / सहना',
    urdu: 'تکلیف اٹھانا / بھگتنا',
    tamil: 'வேதனை அனு',
    conjugations: {
      ich: 'ich leide',
      du: 'du leidest',
      er_sie_es: 'er/sie/es leidet',
      wir: 'wir leiden',
      ihr: 'ihr leidet',
      Sie_sie: 'Sie/sie leiden'
    }
  },
  {
    deutsch: 'lernen',
    englisch: 'learn / study',
    portugiesisch: 'aprender / estudar',
    spanisch: 'aprender / estudiar',
    franzoesisch: 'apprendre / étudier',
    italienisch: 'imparare / studiare',
    tuerkisch: 'öğrenmek / ders çalışmak',
    hindi: 'सीखना / अध्ययन करना',
    urdu: 'سیکھنا / مطالعہ کرنا',
    tamil: 'கற்று',
    conjugations: {
      ich: 'ich lerne',
      du: 'du lernst',
      er_sie_es: 'er/sie/es lernt',
      wir: 'wir lernen',
      ihr: 'ihr lernt',
      Sie_sie: 'Sie/sie lernen'
    }
  },
  {
    deutsch: 'liegen',
    englisch: 'lie / be located / lie down',
    portugiesisch: 'situar-se / estar deitado',
    spanisch: 'yacer / estar',
    franzoesisch: 'être couché / se trouver',
    italienisch: 'giacere / essere situato',
    tuerkisch: 'yatmak / bulunmak',
    hindi: 'लेटना / स्थित होना / पड़ा होना',
    urdu: 'لیٹنا / واقع ہونا',
    tamil: 'பட்டு',
    conjugations: {
      ich: 'ich liege',
      du: 'du liegst',
      er_sie_es: 'er/sie/es liegt',
      wir: 'wir liegen',
      ihr: 'ihr liegt',
      Sie_sie: 'Sie/sie liegen'
    }
  },
  {
    deutsch: 'lösen',
    englisch: 'solve / loosen / resolve',
    portugiesisch: 'resolver / soltar',
    spanisch: 'resolver / soltar',
    franzoesisch: 'résoudre / détacher',
    italienisch: 'risolvere / sciogliere',
    tuerkisch: 'çözmek / gevşetmek',
    hindi: 'समाधान करना / ढीला करना',
    urdu: 'حل کرنا / ڈھیلا کرنا',
    tamil: 'தீர்',
    conjugations: {
      ich: 'ich löse',
      du: 'du lösst',
      er_sie_es: 'er/sie/es löst',
      wir: 'wir lösen',
      ihr: 'ihr löst',
      Sie_sie: 'Sie/sie lösen'
    }
  },
  {
    deutsch: 'lügen',
    englisch: 'lie (tell falsehood)',
    portugiesisch: 'mentir',
    spanisch: 'mentir',
    franzoesisch: 'mentir',
    italienisch: 'mentire',
    tuerkisch: 'yalan söylemek',
    hindi: 'झूठ बोलना',
    urdu: 'جھوٹ بولنا',
    tamil: 'பொய்',
    conjugations: {
      ich: 'ich lüge',
      du: 'du lügst',
      er_sie_es: 'er/sie/es lügt',
      wir: 'wir lügen',
      ihr: 'ihr lügt',
      Sie_sie: 'Sie/sie lügen'
    }
  },
  {
    deutsch: 'machen',
    englisch: 'make / do / create',
    portugiesisch: 'fazer / criar',
    spanisch: 'hacer / crear',
    franzoesisch: 'faire / créer',
    italienisch: 'fare / creare',
    tuerkisch: 'yapmak / oluşturmak',
    hindi: 'करना / बनाना',
    urdu: 'کرنا / بنانا',
    tamil: 'செய்',
    conjugations: {
      ich: 'ich mache',
      du: 'du machst',
      er_sie_es: 'er/sie/es macht',
      wir: 'wir machen',
      ihr: 'ihr macht',
      Sie_sie: 'Sie/sie machen'
    }
  },
  {
    deutsch: 'malen',
    englisch: 'paint / draw',
    portugiesisch: 'pintar / desenhar',
    spanisch: 'pintar / dibujar',
    franzoesisch: 'peindre / dessiner',
    italienisch: 'dipingere / disegnare',
    tuerkisch: 'boyamak / çizmek',
    hindi: 'पेंट करना / चित्र बनाना',
    urdu: 'رنگ کرنا / تصویر بنانا',
    tamil: 'வரை',
    conjugations: {
      ich: 'ich male',
      du: 'du malst',
      er_sie_es: 'er/sie/es malt',
      wir: 'wir malen',
      ihr: 'ihr malt',
      Sie_sie: 'Sie/sie malen'
    }
  },
  {
    deutsch: 'nachsprechen',
    englisch: 'repeat / echo / say after',
    portugiesisch: 'repetir / ecoar / repetir após',
    spanisch: 'repetir / decir después',
    franzoesisch: 'répéter / répéter après',
    italienisch: 'ripetere / dire dopo',
    tuerkisch: 'tekrar etmek / peşinden söylemek',
    hindi: 'दोहराना / दुहराना',
    urdu: 'دہرانا / دوہرانا',
    tamil: 'மீண்டும் சொல்',
    conjugations: {
      ich: 'ich spreche nach',
      du: 'du sprechst nach',
      er_sie_es: 'er/sie/es sprecht nach',
      wir: 'wir sprechen nach',
      ihr: 'ihr sprecht nach',
      Sie_sie: 'Sie/sie sprechen nach'
    }
  },
  {
    deutsch: 'navigieren',
    englisch: 'navigate / steer',
    portugiesisch: 'navegar / dirigir',
    spanisch: 'navegar / dirigir',
    franzoesisch: 'naviguer / diriger',
    italienisch: 'navigare / dirigere',
    tuerkisch: 'navigasyon yapmak / yönlendirmek',
    hindi: 'नेविगेट करना / मार्गदर्शन करना',
    urdu: 'ہمراست کرنا / راہ دکھانا',
    tamil: 'வழிச்செல்',
    conjugations: {
      ich: 'ich navigiere',
      du: 'du navigierst',
      er_sie_es: 'er/sie/es navigiert',
      wir: 'wir navigieren',
      ihr: 'ihr navigiert',
      Sie_sie: 'Sie/sie navigieren'
    }
  },
  {
    deutsch: 'nicken',
    englisch: 'nod',
    portugiesisch: 'acenar com a cabeça / assentir',
    spanisch: 'asentir con la cabeza',
    franzoesisch: 'hocher la tête',
    italienisch: 'annuiscere / fare sì con la testa',
    tuerkisch: 'başını sallamak / onaylamak',
    hindi: 'सिर हिलाना',
    urdu: 'سر ہلانا',
    tamil: 'தலையிழுக்க',
    conjugations: {
      ich: 'ich nicke',
      du: 'du nickst',
      er_sie_es: 'er/sie/es nickt',
      wir: 'wir nicken',
      ihr: 'ihr nickt',
      Sie_sie: 'Sie/sie nicken'
    }
  },
  {
    deutsch: 'niesen',
    englisch: 'sneeze',
    portugiesisch: 'espirrar',
    spanisch: 'estornudar',
    franzoesisch: 'éternuer',
    italienisch: 'starnutire',
    tuerkisch: 'hapşırmak',
    hindi: 'छींकना',
    urdu: 'چھینکنا',
    tamil: 'தும்ம',
    conjugations: {
      ich: 'ich niese',
      du: 'du niesst',
      er_sie_es: 'er/sie/es niest',
      wir: 'wir niesen',
      ihr: 'ihr niest',
      Sie_sie: 'Sie/sie niesen'
    }
  },
  {
    deutsch: 'nützen',
    englisch: 'benefit / be useful',
    portugiesisch: 'ser útil / beneficiar',
    spanisch: 'beneficiar / ser útil',
    franzoesisch: 'servir / être utile',
    italienisch: 'giovare / essere utile',
    tuerkisch: 'fayda sağlamak',
    hindi: 'लाभ देना / उपयोगी होना',
    urdu: 'فائدہ ہونا / مفید ہونا',
    tamil: 'நன்மை',
    conjugations: {
      ich: 'ich nütze',
      du: 'du nützst',
      er_sie_es: 'er/sie/es nützt',
      wir: 'wir nützen',
      ihr: 'ihr nützt',
      Sie_sie: 'Sie/sie nützen'
    }
  },
  {
    deutsch: 'nutzen',
    englisch: 'use / utilize',
    portugiesisch: 'utilizar / usar',
    spanisch: 'usar / utilizar',
    franzoesisch: 'utiliser / employer',
    italienisch: 'utilizzare / usare',
    tuerkisch: 'kullanmak / yararlanmak',
    hindi: 'उपयोग करना',
    urdu: 'استعمال کرنا',
    tamil: 'பயன்படுத்து',
    conjugations: {
      ich: 'ich nutze',
      du: 'du nutzst',
      er_sie_es: 'er/sie/es nutzt',
      wir: 'wir nutzen',
      ihr: 'ihr nutzt',
      Sie_sie: 'Sie/sie nutzen'
    }
  },
  {
    deutsch: 'notieren',
    englisch: 'note / jot down / record',
    portugiesisch: 'notar / anotar / registrar',
    spanisch: 'notar / anotar / registrar',
    franzoesisch: 'noter / inscrire',
    italienisch: 'notare / annotare',
    tuerkisch: 'not almak / kaydetmek',
    hindi: 'नोट करना / लिख लेना',
    urdu: 'نوٹ کرنا / تحریر کرنا',
    tamil: 'குறிக்க',
    conjugations: {
      ich: 'ich notiere',
      du: 'du notierst',
      er_sie_es: 'er/sie/es notiert',
      wir: 'wir notieren',
      ihr: 'ihr notiert',
      Sie_sie: 'Sie/sie notieren'
    }
  },
  {
    deutsch: 'nötigen',
    englisch: 'necessitate / oblige / force',
    portugiesisch: 'obrigar / necessitar',
    spanisch: 'obligar / necesitar',
    franzoesisch: 'nécessiter / obliger',
    italienisch: 'necessitare / obbligare',
    tuerkisch: 'zorunlu kılmak / mecbur etmek',
    hindi: 'अनिवार्य करना / बाध्य करना',
    urdu: 'لازم کرنا / مجبور کرنا',
    tamil: 'வாய்ப்புறு',
    conjugations: {
      ich: 'ich nötige',
      du: 'du nötigst',
      er_sie_es: 'er/sie/es nötigt',
      wir: 'wir nötigen',
      ihr: 'ihr nötigt',
      Sie_sie: 'Sie/sie nötigen'
    }
  },
  {
    deutsch: 'nähen',
    englisch: 'sew / stitch',
    portugiesisch: 'costurar / coser',
    spanisch: 'coser',
    franzoesisch: 'coudre',
    italienisch: 'cucire',
    tuerkisch: 'dikmek / dikiş',
    hindi: 'सीना / सिलना',
    urdu: 'سلائی کرنا',
    tamil: 'தைய',
    conjugations: {
      ich: 'ich nähe',
      du: 'du nähst',
      er_sie_es: 'er/sie/es näht',
      wir: 'wir nähen',
      ihr: 'ihr näht',
      Sie_sie: 'Sie/sie nähen'
    }
  },
  {
    deutsch: 'sich nähern',
    englisch: 'approach / come closer',
    portugiesisch: 'aproximar-se / se aproximar',
    spanisch: 'acercarse / aproximarse',
    franzoesisch: 's\'approcher / venir plus près',
    italienisch: 'avvicinarsi / avvicinare',
    tuerkisch: 'yaklaşmak / yaklaşmak',
    hindi: 'नज़दीक जाना / पास आना',
    urdu: 'قریب آنا / قریب ہونا',
    tamil: 'அரிம ',
    conjugations: {
      ich: 'ich nähere mich',
      du: 'du näherst dich',
      er_sie_es: 'er/sie/es nähert sich',
      wir: 'wir sich näheren',
      ihr: 'ihr nähert euch',
      Sie_sie: 'Sie/sie sich näheren'
    }
  },
  {
    deutsch: 'nagen',
    englisch: 'gnaw / nibble',
    portugiesisch: 'roer / roer',
    spanisch: 'roer / roer',
    franzoesisch: 'ronger / ronger',
    italienisch: 'rosicchiare / rodere',
    tuerkisch: 'kemirmek / ısırmak',
    hindi: 'काटना / चबाना',
    urdu: 'کھانا / چبانا',
    tamil: 'கண்ட',
    conjugations: {
      ich: 'ich nage',
      du: 'du nagst',
      er_sie_es: 'er/sie/es nagt',
      wir: 'wir nagen',
      ihr: 'ihr nagt',
      Sie_sie: 'Sie/sie nagen'
    }
  },
  {
    deutsch: 'necken',
    englisch: 'tease / mock / provoke',
    portugiesisch: 'provocar / brincar',
    spanisch: 'tomar el pelo / bromear',
    franzoesisch: 'taquiner / taquinerie',
    italienisch: 'stuzzicare / prendere in giro',
    tuerkisch: 'alay etmek / takılmak',
    hindi: 'चिढ़ाना / छेड़ना',
    urdu: 'چھیڑنا / چھیچنا',
    tamil: 'கேவல்பட',
    conjugations: {
      ich: 'ich necke',
      du: 'du neckst',
      er_sie_es: 'er/sie/es neckt',
      wir: 'wir necken',
      ihr: 'ihr neckt',
      Sie_sie: 'Sie/sie necken'
    }
  },
  {
    deutsch: 'nerven',
    englisch: 'annoy / get on one\'s nerves',
    portugiesisch: 'irritar / perturbar',
    spanisch: 'molestar / irritar',
    franzoesisch: 'irriter / agacer',
    italienisch: 'irritare / infastidire',
    tuerkisch: 'sinirlendirmek / rahatsız etmek',
    hindi: 'परेशान करना / तंग करना',
    urdu: 'تنگ کرنا / پریشان کرنا',
    tamil: 'பீதி செய்',
    conjugations: {
      ich: 'ich nerve',
      du: 'du nervst',
      er_sie_es: 'er/sie/es nervt',
      wir: 'wir nerven',
      ihr: 'ihr nervt',
      Sie_sie: 'Sie/sie nerven'
    }
  },
  {
    deutsch: 'öffnen',
    englisch: 'open',
    portugiesisch: 'abrir / abrir',
    spanisch: 'abrir',
    franzoesisch: 'ouvrir',
    italienisch: 'aprire',
    tuerkisch: 'açmak',
    hindi: 'खोलना',
    urdu: 'کھولنا',
    tamil: 'திற',
    conjugations: {
      ich: 'ich öffne',
      du: 'du öffnest',
      er_sie_es: 'er/sie/es öffnet',
      wir: 'wir öffnen',
      ihr: 'ihr öffnet',
      Sie_sie: 'Sie/sie öffnen'
    }
  },
  {
    deutsch: 'operieren',
    englisch: 'operate / perform surgery',
    portugiesisch: 'operar / realizar cirurgia',
    spanisch: 'operar / realizar cirugía',
    franzoesisch: 'opérer / pratiquer une chirurgie',
    italienisch: 'operare / fare un\'operazione',
    tuerkisch: 'ameliyat yapmak / çalışmak',
    hindi: 'ऑपरेशन करना / सर्जरी करना',
    urdu: 'آپریشن کرنا / جراحی کرنا',
    tamil: 'சிகிச்சை செய்',
    conjugations: {
      ich: 'ich operiere',
      du: 'du operierst',
      er_sie_es: 'er/sie/es operiert',
      wir: 'wir operieren',
      ihr: 'ihr operiert',
      Sie_sie: 'Sie/sie operieren'
    }
  },
  {
    deutsch: 'ordnen',
    englisch: 'order / arrange / sort',
    portugiesisch: 'ordenar / arrumar / organizar',
    spanisch: 'ordenar / arreglar / organizar',
    franzoesisch: 'ordonner / organiser',
    italienisch: 'ordinare / sistemare / organizzare',
    tuerkisch: 'düzenlemek / sıralamak / düzen',
    hindi: 'क्रमबद्ध करना / व्यवस्थित करना',
    urdu: 'ترتیب دینا / ترتیب کرنا',
    tamil: 'வரிசைப்படுத்த',
    conjugations: {
      ich: 'ich ordne',
      du: 'du ordnst',
      er_sie_es: 'er/sie/es ordnt',
      wir: 'wir ordnen',
      ihr: 'ihr ordnt',
      Sie_sie: 'Sie/sie ordnen'
    }
  },
  {
    deutsch: 'organisieren',
    englisch: 'organize / arrange / coordinate',
    portugiesisch: 'organizar / arranjar / coordenar',
    spanisch: 'organizar / arreglar / coordinar',
    franzoesisch: 'organiser / arranger / coordonner',
    italienisch: 'organizzare / sistemare / coordinare',
    tuerkisch: 'organize etmek / düzenlemek / koordine etmek',
    hindi: 'आयोजन करना / व्यवस्थित करना',
    urdu: 'منظم کرنا / ترتیب دینا',
    tamil: 'செயல்படுத்த',
    conjugations: {
      ich: 'ich organisiere',
      du: 'du organisierst',
      er_sie_es: 'er/sie/es organisiert',
      wir: 'wir organisieren',
      ihr: 'ihr organisiert',
      Sie_sie: 'Sie/sie organisieren'
    }
  },
  {
    deutsch: 'packen',
    englisch: 'pack / pack up / grab',
    portugiesisch: 'embalar / empacotar / agarrar',
    spanisch: 'empacar / hacer la maleta / agarrar',
    franzoesisch: 'emballer / empaqueter / attraper',
    italienisch: 'impacchettare / confezionare / prendere',
    tuerkisch: 'paketlemek / toparlamak / kapmak',
    hindi: 'पैक करना / समेटना / पकड़ना',
    urdu: 'بند کرنا / پیک کرنا / پکڑنا',
    tamil: 'பேக்',
    conjugations: {
      ich: 'ich packe',
      du: 'du packst',
      er_sie_es: 'er/sie/es packt',
      wir: 'wir packen',
      ihr: 'ihr packt',
      Sie_sie: 'Sie/sie packen'
    }
  },
  {
    deutsch: 'parken',
    englisch: 'park',
    portugiesisch: 'estacionar / estacionar',
    spanisch: 'aparcar / estacionar',
    franzoesisch: 'stationner / garer',
    italienisch: 'parcheggiare',
    tuerkisch: 'park etmek',
    hindi: 'पार्क करना',
    urdu: 'پارک کرنا',
    tamil: 'நிறுத்த',
    conjugations: {
      ich: 'ich parke',
      du: 'du parkst',
      er_sie_es: 'er/sie/es parkt',
      wir: 'wir parken',
      ihr: 'ihr parkt',
      Sie_sie: 'Sie/sie parken'
    }
  },
  {
    deutsch: 'passen',
    englisch: 'fit / suit / match',
    portugiesisch: 'caber / servir / adequar',
    spanisch: 'quedar bien / convenir',
    franzoesisch: 'aller / convenir',
    italienisch: 'andare bene / adattarsi',
    tuerkisch: 'uygun olmak / yakışmak',
    hindi: 'फिट होना / उपयुक्त होना',
    urdu: 'مناسب ہونا / میل کھانا',
    tamil: 'போக்க',
    conjugations: {
      ich: 'ich passe',
      du: 'du passst',
      er_sie_es: 'er/sie/es passt',
      wir: 'wir passen',
      ihr: 'ihr passt',
      Sie_sie: 'Sie/sie passen'
    }
  },
  {
    deutsch: 'passieren',
    englisch: 'happen / occur / pass',
    portugiesisch: 'acontecer / passar',
    spanisch: 'pasar / ocurrir',
    franzoesisch: 'passer / arriver',
    italienisch: 'succedere / passare',
    tuerkisch: 'olmak / geçmek',
    hindi: 'होना / गुज़रना',
    urdu: 'ہونا / گزرنا',
    tamil: 'நட',
    conjugations: {
      ich: 'ich passiere',
      du: 'du passierst',
      er_sie_es: 'er/sie/es passiert',
      wir: 'wir passieren',
      ihr: 'ihr passiert',
      Sie_sie: 'Sie/sie passieren'
    }
  },
  {
    deutsch: 'pflanzen',
    englisch: 'plant',
    portugiesisch: 'planta / plantar',
    spanisch: 'plantar',
    franzoesisch: 'planter',
    italienisch: 'piantare',
    tuerkisch: 'dikmek',
    hindi: 'रोपना / लगाना',
    urdu: 'پودا لگانا',
    tamil: 'நட்டு',
    conjugations: {
      ich: 'ich pflanze',
      du: 'du pflanzst',
      er_sie_es: 'er/sie/es pflanzt',
      wir: 'wir pflanzen',
      ihr: 'ihr pflanzt',
      Sie_sie: 'Sie/sie pflanzen'
    }
  },
  {
    deutsch: 'pflegen',
    englisch: 'care for / maintain / tend',
    portugiesisch: 'cuidar / manter',
    spanisch: 'cuidar / mantener',
    franzoesisch: 'soigner / entretenir',
    italienisch: 'curare / mantenere',
    tuerkisch: 'bakım yapmak / sürdürmek',
    hindi: 'देखभाल करना / कायम रखना',
    urdu: 'نگہداشت کرنا / برقرار رکھنا',
    tamil: 'பராமரி',
    conjugations: {
      ich: 'ich pflege',
      du: 'du pflegst',
      er_sie_es: 'er/sie/es pflegt',
      wir: 'wir pflegen',
      ihr: 'ihr pflegt',
      Sie_sie: 'Sie/sie pflegen'
    }
  },
  {
    deutsch: 'planen',
    englisch: 'plan / intend / schedule',
    portugiesisch: 'planejar / programar',
    spanisch: 'planear / programar',
    franzoesisch: 'planifier / prévoir',
    italienisch: 'pianificare',
    tuerkisch: 'planlamak / tasarlamak',
    hindi: 'योजना बनाना / नियोजित करना',
    urdu: 'منصوبہ بنانا / شیڈول کرنا',
    tamil: 'திட்டமிடு',
    conjugations: {
      ich: 'ich plane',
      du: 'du planst',
      er_sie_es: 'er/sie/es plant',
      wir: 'wir planen',
      ihr: 'ihr plant',
      Sie_sie: 'Sie/sie planen'
    }
  },
  {
    deutsch: 'praktizieren',
    englisch: 'practice / perform / carry out',
    portugiesisch: 'praticar / exercer',
    spanisch: 'practicar / ejercer',
    franzoesisch: 'pratiquer / exercer',
    italienisch: 'praticare / esercitare',
    tuerkisch: 'uygulamak / pratik yapmak',
    hindi: 'अभ्यास करना / करना',
    urdu: 'عمل کرنا / مشق کرنا',
    tamil: 'பயிற்சி செய்',
    conjugations: {
      ich: 'ich praktiziere',
      du: 'du praktizierst',
      er_sie_es: 'er/sie/es praktiziert',
      wir: 'wir praktizieren',
      ihr: 'ihr praktiziert',
      Sie_sie: 'Sie/sie praktizieren'
    }
  },
  {
    deutsch: 'prüfen',
    englisch: 'check / test / examine',
    portugiesisch: 'verificar / testar',
    spanisch: 'verificar / probar / examinar',
    franzoesisch: 'vérifier / tester / examiner',
    italienisch: 'verificare / testare / esaminare',
    tuerkisch: 'kontrol etmek / test etmek',
    hindi: 'जांचना / परखना',
    urdu: 'چیک کرنا / جانچنا',
    tamil: 'தர',
    conjugations: {
      ich: 'ich prüfe',
      du: 'du prüfst',
      er_sie_es: 'er/sie/es prüft',
      wir: 'wir prüfen',
      ihr: 'ihr prüft',
      Sie_sie: 'Sie/sie prüfen'
    }
  },
  {
    deutsch: 'programmieren',
    englisch: 'program / code / develop',
    portugiesisch: 'programar / codificar',
    spanisch: 'programar / codificar',
    franzoesisch: 'programmer / coder',
    italienisch: 'programmare / codificare',
    tuerkisch: 'programlamak / kodlamak',
    hindi: 'प्रोग्राम करना / कोड करना',
    urdu: 'پروگرام کرنا / کوڈ کرنا',
    tamil: 'ப்ரோகிராம் செய்',
    conjugations: {
      ich: 'ich programmiere',
      du: 'du programmierst',
      er_sie_es: 'er/sie/es programmiert',
      wir: 'wir programmieren',
      ihr: 'ihr programmiert',
      Sie_sie: 'Sie/sie programmieren'
    }
  },
  {
    deutsch: 'protestieren',
    englisch: 'protest / object / complain',
    portugiesisch: 'protestar / opor-se / queixar-se',
    spanisch: 'protestar / oponerse / quejarse',
    franzoesisch: 'protester / s\'opposer / se plaindre',
    italienisch: 'protestare / opporsi / lamentarsi',
    tuerkisch: 'protesto etmek / itiraz etmek',
    hindi: 'प्रदर्शन करना / विरोध करना',
    urdu: 'مظاہرہ کرنا / احتجاج کرنا',
    tamil: 'எதிர்ப்பு தெரிவி',
    conjugations: {
      ich: 'ich protestiere',
      du: 'du protestierst',
      er_sie_es: 'er/sie/es protestiert',
      wir: 'wir protestieren',
      ihr: 'ihr protestiert',
      Sie_sie: 'Sie/sie protestieren'
    }
  },
  {
    deutsch: 'putzen',
    englisch: 'clean / wipe / polish',
    portugiesisch: 'limpar / polir',
    spanisch: 'limpiar / pulir',
    franzoesisch: 'nettoyer / polir',
    italienisch: 'pulire / lucidare',
    tuerkisch: 'temizlemek / silmek / parlatmak',
    hindi: 'साफ करना / पॉलिश करना / पोंछना',
    urdu: 'صاف کرنا / پالش کرنا / صفا کرنا',
    tamil: 'தூய்மை செய்',
    conjugations: {
      ich: 'ich putze',
      du: 'du putzst',
      er_sie_es: 'er/sie/es putzt',
      wir: 'wir putzen',
      ihr: 'ihr putzt',
      Sie_sie: 'Sie/sie putzen'
    }
  },
  {
    deutsch: 'quälen',
    englisch: 'torture / torment / plague',
    portugiesisch: 'torturar / atormentar / afligir',
    spanisch: 'torturar / atormentar / afligir',
    franzoesisch: 'torturer / tourmenter',
    italienisch: 'torturare / tormentare',
    tuerkisch: 'azap çekmek / eziyet etmek',
    hindi: 'यंत्रणा देना / कष्ट देना',
    urdu: 'عذاب دینا / ستانا',
    tamil: 'வலியுறுத்த',
    conjugations: {
      ich: 'ich quäle',
      du: 'du quälst',
      er_sie_es: 'er/sie/es quält',
      wir: 'wir quälen',
      ihr: 'ihr quält',
      Sie_sie: 'Sie/sie quälen'
    }
  },
  {
    deutsch: 'rauchen',
    englisch: 'smoke / puff',
    portugiesisch: 'fumar / defumar',
    spanisch: 'fumar / echar humo',
    franzoesisch: 'fumer',
    italienisch: 'fumare',
    tuerkisch: 'sigara içmek / duman çıkarmak',
    hindi: 'धूम्रपान करना',
    urdu: 'تمباکو کش کرنا',
    tamil: 'புகை',
    conjugations: {
      ich: 'ich rauche',
      du: 'du rauchst',
      er_sie_es: 'er/sie/es raucht',
      wir: 'wir rauchen',
      ihr: 'ihr raucht',
      Sie_sie: 'Sie/sie rauchen'
    }
  },
  {
    deutsch: 'reagieren',
    englisch: 'react / respond',
    portugiesisch: 'reagir / responder',
    spanisch: 'reaccionar / responder',
    franzoesisch: 'réagir / répondre',
    italienisch: 'reagire / rispondere',
    tuerkisch: 'tepki vermek / cevap vermek',
    hindi: 'प्रतिक्रिया देना / जवाब देना',
    urdu: 'ردعمل کرنا / جواب دینا',
    tamil: 'பதில் செய்',
    conjugations: {
      ich: 'ich reagiere',
      du: 'du reagierst',
      er_sie_es: 'er/sie/es reagiert',
      wir: 'wir reagieren',
      ihr: 'ihr reagiert',
      Sie_sie: 'Sie/sie reagieren'
    }
  },
  {
    deutsch: 'rechnen',
    englisch: 'calculate / count / compute',
    portugiesisch: 'calcular / contar',
    spanisch: 'calcular / contar',
    franzoesisch: 'calculer / compter',
    italienisch: 'calcolare / contare',
    tuerkisch: 'hesaplamak / saymak',
    hindi: 'गणना करना / हिसाब करना',
    urdu: 'حساب کرنا / گننا',
    tamil: 'கணக்கிடு',
    conjugations: {
      ich: 'ich rechne',
      du: 'du rechnest',
      er_sie_es: 'er/sie/es rechnet',
      wir: 'wir rechnen',
      ihr: 'ihr rechnet',
      Sie_sie: 'Sie/sie rechnen'
    }
  },
  {
    deutsch: 'reden',
    englisch: 'talk / speak / address',
    portugiesisch: 'falar / discursar',
    spanisch: 'hablar / conversar',
    franzoesisch: 'parler / s\'adresser',
    italienisch: 'parlare / discorrere',
    tuerkisch: 'konuşmak / söylemek',
    hindi: 'बोलना / बातचीत करना',
    urdu: 'بات کرنا / خطاب کرنا',
    tamil: 'பேச',
    conjugations: {
      ich: 'ich rede',
      du: 'du redest',
      er_sie_es: 'er/sie/es redet',
      wir: 'wir reden',
      ihr: 'ihr redet',
      Sie_sie: 'Sie/sie reden'
    }
  },
  {
    deutsch: 'regnen',
    englisch: 'rain',
    portugiesisch: 'chover',
    spanisch: 'llover',
    franzoesisch: 'pleuvoir',
    italienisch: 'piovere',
    tuerkisch: 'yağmur yağmak',
    hindi: 'बारिश होना',
    urdu: 'بارش ہونا',
    tamil: 'மழை பெய்',
    conjugations: {
      ich: '-',
      du: '-',
      er_sie_es: 'es regnet',
      wir: '-',
      ihr: '-',
      Sie_sie: '-'
    }
  },
  {
    deutsch: 'reichen',
    englisch: 'reach / hand / suffice',
    portugiesisch: 'alcançar / dar / bastar',
    spanisch: 'alcanzar / dar / bastar',
    franzoesisch: 'atteindre / tendre / suffire',
    italienisch: 'raggiungere / tendere / bastare',
    tuerkisch: 'uzatmak / erişmek / yetmek',
    hindi: 'पहुंचना / देना / पर्याप्त होना',
    urdu: 'پہنچانا / دینا / کافی ہونا',
    tamil: 'தாங்கள்',
    conjugations: {
      ich: 'ich reiche',
      du: 'du reichst',
      er_sie_es: 'er/sie/es reicht',
      wir: 'wir reichen',
      ihr: 'ihr reicht',
      Sie_sie: 'Sie/sie reichen'
    }
  },
  {
    deutsch: 'reinigen',
    englisch: 'clean / purify',
    portugiesisch: 'limpar / purificar',
    spanisch: 'limpiar / purificar',
    franzoesisch: 'nettoyer / purifier',
    italienisch: 'pulire / purificare',
    tuerkisch: 'temizlemek / arındırmak',
    hindi: 'साफ करना / शुद्ध करना',
    urdu: 'صاف کرنا / پاک کرنا',
    tamil: 'தூய்மை செய்',
    conjugations: {
      ich: 'ich reinige',
      du: 'du reinigst',
      er_sie_es: 'er/sie/es reinigt',
      wir: 'wir reinigen',
      ihr: 'ihr reinigt',
      Sie_sie: 'Sie/sie reinigen'
    }
  },
  {
    deutsch: 'reisen',
    englisch: 'travel / journey',
    portugiesisch: 'viajar / percorrer',
    spanisch: 'viajar / recorrer',
    franzoesisch: 'voyager / parcourir',
    italienisch: 'viaggiare / percorrere',
    tuerkisch: 'seyahat etmek / gezmek',
    hindi: 'यात्रा करना / भ्रमण करना',
    urdu: 'سفر کرنا / گھومنا',
    tamil: 'பயணம் செய்',
    conjugations: {
      ich: 'ich reise',
      du: 'du reisst',
      er_sie_es: 'er/sie/es reist',
      wir: 'wir reisen',
      ihr: 'ihr reist',
      Sie_sie: 'Sie/sie reisen'
    }
  },
  {
    deutsch: 'reparieren',
    englisch: 'repair / fix / mend',
    portugiesisch: 'reparar / consertar',
    spanisch: 'reparar / arreglar',
    franzoesisch: 'réparer / corriger',
    italienisch: 'riparare / aggiustare',
    tuerkisch: 'tamir etmek / onarmak',
    hindi: 'मरम्मत करना / ठीक करना',
    urdu: 'مرمت کرنا / ٹھیک کرنا',
    tamil: 'மரம்பிடி',
    conjugations: {
      ich: 'ich repariere',
      du: 'du reparierst',
      er_sie_es: 'er/sie/es repariert',
      wir: 'wir reparieren',
      ihr: 'ihr repariert',
      Sie_sie: 'Sie/sie reparieren'
    }
  },
  {
    deutsch: 'reduzieren',
    englisch: 'reduce / decrease',
    portugiesisch: 'reduzir / diminuir',
    spanisch: 'reducir / disminuir',
    franzoesisch: 'réduire / diminuer',
    italienisch: 'ridurre / diminuire',
    tuerkisch: 'azaltmak / düşürmek',
    hindi: 'कम करना / घटाना',
    urdu: 'کم کرنا / گھٹانا',
    tamil: 'இழி',
    conjugations: {
      ich: 'ich reduziere',
      du: 'du reduzierst',
      er_sie_es: 'er/sie/es reduziert',
      wir: 'wir reduzieren',
      ihr: 'ihr reduziert',
      Sie_sie: 'Sie/sie reduzieren'
    }
  },
  {
    deutsch: 'reformieren',
    englisch: 'reform / reformulate / change',
    portugiesisch: 'reformar / reformular / mudar',
    spanisch: 'reformar / reformular / cambiar',
    franzoesisch: 'réformer / reformuler',
    italienisch: 'riformare / riformulare',
    tuerkisch: 'reform yapmak / değiştirmek',
    hindi: 'सुधार करना / पुनर्परिभाषित करना',
    urdu: 'اصلاح کرنا / نئے سرے سے تشکیل دینا',
    tamil: 'மறுசீரமை',
    conjugations: {
      ich: 'ich reformiere',
      du: 'du reformierst',
      er_sie_es: 'er/sie/es reformiert',
      wir: 'wir reformieren',
      ihr: 'ihr reformiert',
      Sie_sie: 'Sie/sie reformieren'
    }
  },
  {
    deutsch: 'regeln',
    englisch: 'regulate / rule / manage',
    portugiesisch: 'regulamentar / regular / gerir',
    spanisch: 'regular / regir / gobernar',
    franzoesisch: 'réglementer / régir / gérer',
    italienisch: 'regolare / gestire',
    tuerkisch: 'düzenlemek / yönetmek',
    hindi: 'नियंत्रित करना / प्रबंधित करना',
    urdu: 'منظم کرنا / انتظام کرنا',
    tamil: 'ஒழுங்கு செய்',
    conjugations: {
      ich: 'ich regele',
      du: 'du regelst',
      er_sie_es: 'er/sie/es regelt',
      wir: 'wir regelen',
      ihr: 'ihr regelt',
      Sie_sie: 'Sie/sie regelen'
    }
  },
  {
    deutsch: 'reizen',
    englisch: 'irritate / excite / tempt',
    portugiesisch: 'irritar / excitar / atrair',
    spanisch: 'incitar / excitar / provocar',
    franzoesisch: 'irriter / exciter / tenter',
    italienisch: 'irritare / eccitare / tentare',
    tuerkisch: 'rahatsız etmek / uyarmak / cezbetmek',
    hindi: 'उत्तेजित करना / आकर्षित करना / चिढ़ाना',
    urdu: 'خراب کرنا / متوجہ کرنا / چھیڑنا',
    tamil: 'உற்சாகப்படு',
    conjugations: {
      ich: 'ich reize',
      du: 'du reizst',
      er_sie_es: 'er/sie/es reizt',
      wir: 'wir reizen',
      ihr: 'ihr reizt',
      Sie_sie: 'Sie/sie reizen'
    }
  },
  {
    deutsch: 'reklamieren',
    englisch: 'complain / claim / protest',
    portugiesisch: 'reclamar / queixar-se / reivindicar',
    spanisch: 'reclamar / quejarse / reclamar',
    franzoesisch: 'réclamer / protester / réclamer',
    italienisch: 'reclamare / protestare',
    tuerkisch: 'şikâyet etmek / talep etmek',
    hindi: 'शिकायत करना / दावा करना',
    urdu: 'شکایت کرنا / دعوی کرنا',
    tamil: 'புகார் செய்',
    conjugations: {
      ich: 'ich reklamiere',
      du: 'du reklamierst',
      er_sie_es: 'er/sie/es reklamiert',
      wir: 'wir reklamieren',
      ihr: 'ihr reklamiert',
      Sie_sie: 'Sie/sie reklamieren'
    }
  },
  {
    deutsch: 'respektieren',
    englisch: 'respect / honor / esteem',
    portugiesisch: 'respeitar / honrar',
    spanisch: 'respetar / honrar',
    franzoesisch: 'respecter / honorer',
    italienisch: 'rispettare / onorare',
    tuerkisch: 'saygı göstermek / onurlandırmak',
    hindi: 'सम्मान करना / आदर करना',
    urdu: 'عزت کرنا / وقار دینا',
    tamil: 'மரியாதை',
    conjugations: {
      ich: 'ich respektiere',
      du: 'du respektierst',
      er_sie_es: 'er/sie/es respektiert',
      wir: 'wir respektieren',
      ihr: 'ihr respektiert',
      Sie_sie: 'Sie/sie respektieren'
    }
  },
  {
    deutsch: 'richten',
    englisch: 'direct / judge / align',
    portugiesisch: 'dirigir / julgar / alinhar',
    spanisch: 'dirigir / juzgar / alinear',
    franzoesisch: 'diriger / juger / aligner',
    italienisch: 'dirigere / giudicare / allineare',
    tuerkisch: 'yönlendirmek / yargılamak / hizalamak',
    hindi: 'निर्देश करना / निर्णय करना / संरेखित करना',
    urdu: 'ہدایت کرنا / فیصلہ کرنا / ترتیب دینا',
    tamil: 'திசை',
    conjugations: {
      ich: 'ich richte',
      du: 'du richtest',
      er_sie_es: 'er/sie/es richtet',
      wir: 'wir richten',
      ihr: 'ihr richtet',
      Sie_sie: 'Sie/sie richten'
    }
  },
  {
    deutsch: 'riskieren',
    englisch: 'risk / gamble / take a chance',
    portugiesisch: 'arriscar / arriscar-se',
    spanisch: 'arriesgar / arriesgarse',
    franzoesisch: 'risquer / prendre le risque',
    italienisch: 'rischiare / correre il rischio',
    tuerkisch: 'riske atmak / göze almak',
    hindi: 'जोखिम उठाना / खतरा लेना',
    urdu: 'خطرہ مول لینا / رسک کرنا',
    tamil: 'ஆபத்தில் ஈடுபடு',
    conjugations: {
      ich: 'ich riskiere',
      du: 'du riskierst',
      er_sie_es: 'er/sie/es riskiert',
      wir: 'wir riskieren',
      ihr: 'ihr riskiert',
      Sie_sie: 'Sie/sie riskieren'
    }
  },
  {
    deutsch: 'rutschen',
    englisch: 'slide / slip / glide',
    portugiesisch: 'escorregar / deslizar',
    spanisch: 'deslizar / resbalar',
    franzoesisch: 'glisser / glisser / glisser',
    italienisch: 'scivolare / slittare',
    tuerkisch: 'kaymak / sürüklenmek',
    hindi: 'फिसलना / सरकना',
    urdu: 'پھسلنا / سرکنا',
    tamil: 'வருமாறு',
    conjugations: {
      ich: 'ich rutsche',
      du: 'du rutschst',
      er_sie_es: 'er/sie/es rutscht',
      wir: 'wir rutschen',
      ihr: 'ihr rutscht',
      Sie_sie: 'Sie/sie rutschen'
    }
  },
  {
    deutsch: 'sagen',
    englisch: 'say / tell / state',
    portugiesisch: 'dizer / falar / afirmar',
    spanisch: 'decir / hablar / afirmar',
    franzoesisch: 'dire / déclarer',
    italienisch: 'dire / affermare',
    tuerkisch: 'söylemek / demek',
    hindi: 'कहना / बताना',
    urdu: 'کہنا / بیان کرنا',
    tamil: 'சொல்',
    conjugations: {
      ich: 'ich sage',
      du: 'du sagst',
      er_sie_es: 'er/sie/es sagt',
      wir: 'wir sagen',
      ihr: 'ihr sagt',
      Sie_sie: 'Sie/sie sagen'
    }
  },
  {
    deutsch: 'sammeln',
    englisch: 'collect / gather / accumulate',
    portugiesisch: 'coletar / reunir / acumular',
    spanisch: 'recoger / reunir / acumular',
    franzoesisch: 'collecter / rassembler / accumuler',
    italienisch: 'raccogliere / collezionare / accumulare',
    tuerkisch: 'toplamak / biriktirmek',
    hindi: 'इकट्ठा करना / संग्रह करना',
    urdu: 'جمع کرنا / اکٹھا کرنا',
    tamil: 'சேகரி',
    conjugations: {
      ich: 'ich sammele',
      du: 'du sammelst',
      er_sie_es: 'er/sie/es sammelt',
      wir: 'wir sammelen',
      ihr: 'ihr sammelt',
      Sie_sie: 'Sie/sie sammelen'
    }
  },
  {
    deutsch: 'schaffen',
    englisch: 'create / accomplish / manage',
    portugiesisch: 'criar / realizar / conseguir',
    spanisch: 'crear / lograr / administrar',
    franzoesisch: 'créer / accomplir / réussir',
    italienisch: 'creare / realizzare / gestire',
    tuerkisch: 'yaratmak / başarmak / üstesinden gelmek',
    hindi: 'पैदा करना / पूरा करना / प्रबंध करना',
    urdu: 'پیدا کرنا / مکمل کرنا / انتظام کرنا',
    tamil: 'உருவாக்க',
    conjugations: {
      ich: 'ich schaffe',
      du: 'du schaffst',
      er_sie_es: 'er/sie/es schafft',
      wir: 'wir schaffen',
      ihr: 'ihr schafft',
      Sie_sie: 'Sie/sie schaffen'
    }
  },
  {
    deutsch: 'schauen',
    englisch: 'look / watch / see',
    portugiesisch: 'olhar / ver / assistir',
    spanisch: 'mirar / ver / observar',
    franzoesisch: 'regarder / voir',
    italienisch: 'guardare / vedere',
    tuerkisch: 'bakmak / izlemek / görmek',
    hindi: 'देखना / निहारना',
    urdu: 'دیکھنا / نگاہ کرنا',
    tamil: 'பார்',
    conjugations: {
      ich: 'ich schaue',
      du: 'du schaust',
      er_sie_es: 'er/sie/es schaut',
      wir: 'wir schauen',
      ihr: 'ihr schaut',
      Sie_sie: 'Sie/sie schauen'
    }
  },
  {
    deutsch: 'schätzen',
    englisch: 'estimate / appreciate / value',
    portugiesisch: 'estimar / apreciar / valorar',
    spanisch: 'estimar / apreciar / valorar',
    franzoesisch: 'évaluer / apprécier / estimer',
    italienisch: 'stimare / apprezzare / valutare',
    tuerkisch: 'tahmin etmek / takdir etmek / değer biçmek',
    hindi: 'अनुमान लगाना / सराहना / मूल्य देना',
    urdu: 'اندازہ لگانا / قدر کرنا / قیمت دینا',
    tamil: 'மதிப்பிடு',
    conjugations: {
      ich: 'ich schätze',
      du: 'du schätzst',
      er_sie_es: 'er/sie/es schätzt',
      wir: 'wir schätzen',
      ihr: 'ihr schätzt',
      Sie_sie: 'Sie/sie schätzen'
    }
  },
  {
    deutsch: 'scheinen',
    englisch: 'shine / seem / appear',
    portugiesisch: 'brilhar / parecer / aparecer',
    spanisch: 'brillar / parecer / aparecer',
    franzoesisch: 'briller / sembler / apparaître',
    italienisch: 'splendere / sembrare / apparire',
    tuerkisch: 'parlamak / görünmek / belirmek',
    hindi: 'चमकना / लगना / प्रकट होना',
    urdu: 'چمکنا / لگنا / ظاہر ہونا',
    tamil: 'ஒளிர்',
    conjugations: {
      ich: 'ich scheine',
      du: 'du scheinst',
      er_sie_es: 'er/sie/es scheint',
      wir: 'wir scheinen',
      ihr: 'ihr scheint',
      Sie_sie: 'Sie/sie scheinen'
    }
  },
  {
    deutsch: 'schenken',
    englisch: 'gift / give as present',
    portugiesisch: 'presentear / dar de presente',
    spanisch: 'regalar / obsequiar',
    franzoesisch: 'offrir / donner en cadeau',
    italienisch: 'regalare / donare',
    tuerkisch: 'hediye vermek',
    hindi: 'उपहार देना / देना',
    urdu: 'تحفہ دینا',
    tamil: 'பரிசு',
    conjugations: {
      ich: 'ich schenke',
      du: 'du schenkst',
      er_sie_es: 'er/sie/es schenkt',
      wir: 'wir schenken',
      ihr: 'ihr schenkt',
      Sie_sie: 'Sie/sie schenken'
    }
  },
  {
    deutsch: 'schieben',
    englisch: 'push / shove / slide',
    portugiesisch: 'empurrar / empurrar / deslizar',
    spanisch: 'empujar / deslizar',
    franzoesisch: 'pousser / glisser',
    italienisch: 'spingere / far scivolare',
    tuerkisch: 'itmek / sürüklemek',
    hindi: 'धक्का देना / सरकाना',
    urdu: 'دھکنا / سرکانا',
    tamil: 'தள்ள',
    conjugations: {
      ich: 'ich schiebe',
      du: 'du schiebst',
      er_sie_es: 'er/sie/es schiebt',
      wir: 'wir schieben',
      ihr: 'ihr schiebt',
      Sie_sie: 'Sie/sie schieben'
    }
  },
  {
    deutsch: 'schminken',
    englisch: 'make up / put on makeup',
    portugiesisch: 'maquiar / maquiar-se',
    spanisch: 'maquillar / maquillarse',
    franzoesisch: 'maquiller',
    italienisch: 'truccare / truccarsi',
    tuerkisch: 'makyaj yapmak',
    hindi: 'मेकअप करना / श्रृंगार करना',
    urdu: 'میک اپ کرنا / سجاوٹ کرنا',
    tamil: 'மயக்க',
    conjugations: {
      ich: 'ich schminke',
      du: 'du schminkst',
      er_sie_es: 'er/sie/es schminkt',
      wir: 'wir schminken',
      ihr: 'ihr schminkt',
      Sie_sie: 'Sie/sie schminken'
    }
  },
  {
    deutsch: 'schneien',
    englisch: 'snow / snowing',
    portugiesisch: 'nevar / nevar',
    spanisch: 'nevar',
    franzoesisch: 'neiger',
    italienisch: 'nevicare',
    tuerkisch: 'kar yağmak',
    hindi: 'बर्फ गिरना',
    urdu: 'برف پڑنا',
    tamil: 'மணி',
    conjugations: {
      ich: '-',
      du: '-',
      er_sie_es: 'es schneit',
      wir: '-',
      ihr: '-',
      Sie_sie: '-'
    }
  },
  {
    deutsch: 'schnupfen',
    englisch: 'have a cold / sniffle',
    portugiesisch: 'ter resfriado / fungar',
    spanisch: 'resfriarse / olfatear',
    franzoesisch: 'être enrhumé / renifler',
    italienisch: 'raffreddarsi / annusare',
    tuerkisch: 'nezle olmak / sümkürmek',
    hindi: 'सर्दी होना / सुंघना',
    urdu: 'زکام ہونا / سونگھنا',
    tamil: 'மருந்து',
    conjugations: {
      ich: 'ich schnupfe',
      du: 'du schnupfst',
      er_sie_es: 'er/sie/es schnupft',
      wir: 'wir schnupfen',
      ihr: 'ihr schnupft',
      Sie_sie: 'Sie/sie schnupfen'
    }
  },
  {
    deutsch: 'schützen',
    englisch: 'protect / guard / shield',
    portugiesisch: 'proteger / guardar',
    spanisch: 'proteger / guardar',
    franzoesisch: 'protéger / garder',
    italienisch: 'proteggere / custodire',
    tuerkisch: 'korumak / muhafaza etmek',
    hindi: 'सुरक्षित करना / रक्षा करना',
    urdu: 'تحفظ کرنا / حفاظت کرنا',
    tamil: 'பாதுது',
    conjugations: {
      ich: 'ich schütze',
      du: 'du schützst',
      er_sie_es: 'er/sie/es schützt',
      wir: 'wir schützen',
      ihr: 'ihr schützt',
      Sie_sie: 'Sie/sie schützen'
    }
  },
  {
    deutsch: 'schwitzen',
    englisch: 'sweat / perspire',
    portugiesisch: 'suar / transpirar',
    spanisch: 'sudar / transpirar',
    franzoesisch: 'suer / transpirer',
    italienisch: 'sudare / traspirare',
    tuerkisch: 'terlemek',
    hindi: 'पसीना आना / पसीना बहना',
    urdu: 'پسینہ آنا / پسینہ بہنا',
    tamil: 'வியர்க்க',
    conjugations: {
      ich: 'ich schwitze',
      du: 'du schwitzst',
      er_sie_es: 'er/sie/es schwitzt',
      wir: 'wir schwitzen',
      ihr: 'ihr schwitzt',
      Sie_sie: 'Sie/sie schwitzen'
    }
  },
  {
    deutsch: 'senden',
    englisch: 'send / transmit / dispatch',
    portugiesisch: 'enviar / transmitir',
    spanisch: 'enviar / transmitir',
    franzoesisch: 'envoyer / transmettre',
    italienisch: 'inviare / trasmettere',
    tuerkisch: 'göndermek / iletmek',
    hindi: 'भेजना / प्रसारित करना',
    urdu: 'بھیجنا / منتقل کرنا',
    tamil: 'அனுப்பு',
    conjugations: {
      ich: 'ich sende',
      du: 'du sendest',
      er_sie_es: 'er/sie/es sendet',
      wir: 'wir senden',
      ihr: 'ihr sendet',
      Sie_sie: 'Sie/sie senden'
    }
  },
  {
    deutsch: 'senken',
    englisch: 'lower / reduce / drop',
    portugiesisch: 'afundar / diminuir',
    spanisch: 'bajar / reducir / disminuir',
    franzoesisch: 'abaisser / réduire',
    italienisch: 'abbassare / ridurre',
    tuerkisch: 'indirmek / azaltmak',
    hindi: 'नीचे करना / घटाना',
    urdu: 'نیچے کرنا / کم کرنا',
    tamil: 'இழி',
    conjugations: {
      ich: 'ich senke',
      du: 'du senkst',
      er_sie_es: 'er/sie/es senkt',
      wir: 'wir senken',
      ihr: 'ihr senkt',
      Sie_sie: 'Sie/sie senken'
    }
  },
  {
    deutsch: 'setzen',
    englisch: 'set / place / put',
    portugiesisch: 'colocar / pôr',
    spanisch: 'poner / colocar',
    franzoesisch: 'placer / mettre',
    italienisch: 'posizionare / mettere',
    tuerkisch: 'koymak / yerleştirmek',
    hindi: 'रखना / स्थापित करना',
    urdu: 'رکھنا / قائم کرنا',
    tamil: 'வைத்து',
    conjugations: {
      ich: 'ich setze',
      du: 'du setzst',
      er_sie_es: 'er/sie/es setzt',
      wir: 'wir setzen',
      ihr: 'ihr setzt',
      Sie_sie: 'Sie/sie setzen'
    }
  },
  {
    deutsch: 'sichern',
    englisch: 'secure / insure / safeguard',
    portugiesisch: 'assegurar / garantir / proteger',
    spanisch: 'asegurar / garantizar',
    franzoesisch: 'sécuriser / garantir / sauvegarder',
    italienisch: 'assicurare / garantire',
    tuerkisch: 'güvenceye almak / güvence sağlamak',
    hindi: 'सुरक्षित करना / सुनिश्चित करना',
    urdu: 'محفوظ کرنا / یقین دہانی کرنا',
    tamil: 'பாதுகாப்பு',
    conjugations: {
      ich: 'ich sichere',
      du: 'du sicherst',
      er_sie_es: 'er/sie/es sichert',
      wir: 'wir sicheren',
      ihr: 'ihr sichert',
      Sie_sie: 'Sie/sie sicheren'
    }
  },
  {
    deutsch: 'siegen',
    englisch: 'win / triumph / prevail',
    portugiesisch: 'vencer / triunfar',
    spanisch: 'vencer / triunfar',
    franzoesisch: 'vaincre / triompher',
    italienisch: 'vincere / trionfare',
    tuerkisch: 'galip gelmek / zafer kazanmak',
    hindi: 'जीतना / विजय प्राप्त करना',
    urdu: 'جیتنا / کامیابی حاصل کرنا',
    tamil: 'வெற்றி',
    conjugations: {
      ich: 'ich siege',
      du: 'du siegst',
      er_sie_es: 'er/sie/es siegt',
      wir: 'wir siegen',
      ihr: 'ihr siegt',
      Sie_sie: 'Sie/sie siegen'
    }
  },
  {
    deutsch: 'singen',
    englisch: 'sing',
    portugiesisch: 'cantar',
    spanisch: 'cantar',
    franzoesisch: 'chanter',
    italienisch: 'cantare',
    tuerkisch: 'şarkı söylemek',
    hindi: 'गाना / गीत गाना',
    urdu: 'گانا / سر گانا',
    tamil: 'பாடு',
    conjugations: {
      ich: 'ich singe',
      du: 'du singst',
      er_sie_es: 'er/sie/es singt',
      wir: 'wir singen',
      ihr: 'ihr singt',
      Sie_sie: 'Sie/sie singen'
    }
  },
  {
    deutsch: 'speichern',
    englisch: 'save / store / preserve',
    portugiesisch: 'salvar / armazenar',
    spanisch: 'guardar / almacenar',
    franzoesisch: 'enregistrer / stocker',
    italienisch: 'salvare / archiviare',
    tuerkisch: 'kaydetmek / saklamak',
    hindi: 'सहेजना / संग्रह करना',
    urdu: 'محفوظ کرنا / ذخیرہ کرنا',
    tamil: 'சேமி',
    conjugations: {
      ich: 'ich speichere',
      du: 'du speicherst',
      er_sie_es: 'er/sie/es speichert',
      wir: 'wir speicheren',
      ihr: 'ihr speichert',
      Sie_sie: 'Sie/sie speicheren'
    }
  },
  {
    deutsch: 'spielen',
    englisch: 'play',
    portugiesisch: 'jogar / tocar',
    spanisch: 'jugar / tocar',
    franzoesisch: 'jouer / jouer de',
    italienisch: 'giocare / suonare',
    tuerkisch: 'oynamak / çalmak',
    hindi: 'खेलना / बजाना',
    urdu: 'کھیلنا / بجانا',
    tamil: 'விளையாடு',
    conjugations: {
      ich: 'ich spiele',
      du: 'du spielst',
      er_sie_es: 'er/sie/es spielt',
      wir: 'wir spielen',
      ihr: 'ihr spielt',
      Sie_sie: 'Sie/sie spielen'
    }
  },
  {
    deutsch: 'spülen',
    englisch: 'rinse / wash up / flush',
    portugiesisch: 'enxaguar / lavar / dar descarga',
    spanisch: 'enjuagar / lavar / descargar',
    franzoesisch: 'rincer / laver / vider',
    italienisch: 'risciacquare / lavare',
    tuerkisch: 'durulamak / yıkamak',
    hindi: 'धोना / कुल्ला करना',
    urdu: 'کُھونا / دھونا',
    tamil: 'நீராட்',
    conjugations: {
      ich: 'ich spüle',
      du: 'du spülst',
      er_sie_es: 'er/sie/es spült',
      wir: 'wir spülen',
      ihr: 'ihr spült',
      Sie_sie: 'Sie/sie spülen'
    }
  },
  {
    deutsch: 'spüren',
    englisch: 'feel / sense / perceive',
    portugiesisch: 'sentir / perceber',
    spanisch: 'sentir / percibir',
    franzoesisch: 'sentir / percevoir',
    italienisch: 'sentire / percepire',
    tuerkisch: 'hissetmek / algılamak',
    hindi: 'अनुभव करना / महसूस करना',
    urdu: 'محسوس کرنا / ادراک کرنا',
    tamil: 'அனுபவிக்க',
    conjugations: {
      ich: 'ich spüre',
      du: 'du spürst',
      er_sie_es: 'er/sie/es spürt',
      wir: 'wir spüren',
      ihr: 'ihr spürt',
      Sie_sie: 'Sie/sie spüren'
    }
  },
  {
    deutsch: 'stammen',
    englisch: 'originate / stem from',
    portugiesisch: 'provenir / originar',
    spanisch: 'provenir / originarse',
    franzoesisch: 'provenir / venir de',
    italienisch: 'provenire / derivare',
    tuerkisch: 'kaynaklanmak / köken almak',
    hindi: 'मूल होना / उत्पन्न होना',
    urdu: 'ذرائع سے ہونا / ماخذ ہونا',
    tamil: 'பிற',
    conjugations: {
      ich: 'ich stamme',
      du: 'du stammst',
      er_sie_es: 'er/sie/es stammt',
      wir: 'wir stammen',
      ihr: 'ihr stammt',
      Sie_sie: 'Sie/sie stammen'
    }
  },
  {
    deutsch: 'starten',
    englisch: 'start / launch / begin',
    portugiesisch: 'iniciar / lançar',
    spanisch: 'iniciar / lanzar',
    franzoesisch: 'démarrer / lancer',
    italienisch: 'avviare / lanciare',
    tuerkisch: 'başlatmak / başlamak',
    hindi: 'शुरू करना / शुरुआत करना',
    urdu: 'شروع کرنا / آغاز کرنا',
    tamil: 'தொடங்கு',
    conjugations: {
      ich: 'ich starte',
      du: 'du startest',
      er_sie_es: 'er/sie/es startet',
      wir: 'wir starten',
      ihr: 'ihr startet',
      Sie_sie: 'Sie/sie starten'
    }
  },
  {
    deutsch: 'stecken',
    englisch: 'put / stick / plunge',
    portugiesisch: 'colocar / enfiar',
    spanisch: 'poner / meter / atornillar',
    franzoesisch: 'mettre / enficher',
    italienisch: 'mettere / ficcare',
    tuerkisch: 'koymak / sokmak / saplamak',
    hindi: 'रखना / घुसाना',
    urdu: 'رکھنا / داخل کرنا',
    tamil: 'இடுக்க',
    conjugations: {
      ich: 'ich stecke',
      du: 'du steckst',
      er_sie_es: 'er/sie/es steckt',
      wir: 'wir stecken',
      ihr: 'ihr steckt',
      Sie_sie: 'Sie/sie stecken'
    }
  },
  {
    deutsch: 'steigern',
    englisch: 'increase / enhance / boost',
    portugiesisch: 'aumentar / elevar',
    spanisch: 'incrementar / mejorar',
    franzoesisch: 'augmenter / accentuer',
    italienisch: 'aumentare / potenziare',
    tuerkisch: 'artırmak / geliştirmek',
    hindi: 'बढ़ाना / सुधारना',
    urdu: 'بڑھانا / بہتر کرنا',
    tamil: 'வளர',
    conjugations: {
      ich: 'ich steigere',
      du: 'du steigerst',
      er_sie_es: 'er/sie/es steigert',
      wir: 'wir steigeren',
      ihr: 'ihr steigert',
      Sie_sie: 'Sie/sie steigeren'
    }
  },
  {
    deutsch: 'stellen',
    englisch: 'place / set / put',
    portugiesisch: 'colocar / pôr',
    spanisch: 'colocar / poner',
    franzoesisch: 'placer / mettre',
    italienisch: 'porre / mettere / collocare',
    tuerkisch: 'koymak / yerleştirmek',
    hindi: 'रखना / स्थापित करना',
    urdu: 'رکھنا / قائم کرنا',
    tamil: 'வைத்து',
    conjugations: {
      ich: 'ich stelle',
      du: 'du stellst',
      er_sie_es: 'er/sie/es stellt',
      wir: 'wir stellen',
      ihr: 'ihr stellt',
      Sie_sie: 'Sie/sie stellen'
    }
  },
  {
    deutsch: 'streiken',
    englisch: 'strike / protest',
    portugiesisch: 'greve / protestar',
    spanisch: 'huelga / protestar',
    franzoesisch: 'faire grève / protester',
    italienisch: 'scioperare / protestare',
    tuerkisch: 'grev yapmak / protesto etmek',
    hindi: 'हड़तال करना / विरोध करना',
    urdu: 'ہڑتال کرنا / احتجاج کرنا',
    tamil: 'விடு',
    conjugations: {
      ich: 'ich streike',
      du: 'du streikst',
      er_sie_es: 'er/sie/es streikt',
      wir: 'wir streiken',
      ihr: 'ihr streikt',
      Sie_sie: 'Sie/sie streiken'
    }
  },
  {
    deutsch: 'sich streiten',
    englisch: 'argue / quarrel / fight',
    portugiesisch: 'discutir / brigar',
    spanisch: 'discutir / pelear',
    franzoesisch: 'se disputer / argumenter',
    italienisch: 'litigare / discutere',
    tuerkisch: 'tartışmak / kavga etmek',
    hindi: 'बहस करना / लड़ना',
    urdu: 'مباحثہ کرنا / لڑنا',
    tamil: 'போராட',
    conjugations: {
      ich: 'ich streite mich',
      du: 'du streitest dich',
      er_sie_es: 'er/sie/es streitet sich',
      wir: 'wir streiten uns',
      ihr: 'ihr streitet euch',
      Sie_sie: 'Sie/sie streiten sich'
    }
  },
  {
    deutsch: 'studieren',
    englisch: 'study / major / research',
    portugiesisch: 'estudar / especializar-se',
    spanisch: 'estudiar / especializarse',
    franzoesisch: 'étudier',
    italienisch: 'studiare',
    tuerkisch: 'ders çalışmak / okumak',
    hindi: 'पढ़ना / अध्ययन करना',
    urdu: 'مطالعہ کرنا',
    tamil: 'படிக்க',
    conjugations: {
      ich: 'ich studiere',
      du: 'du studierst',
      er_sie_es: 'er/sie/es studiert',
      wir: 'wir studieren',
      ihr: 'ihr studiert',
      Sie_sie: 'Sie/sie studieren'
    }
  },
  {
    deutsch: 'stürzen',
    englisch: 'fall / plunge / topple',
    portugiesisch: 'cair / mergulhar / tombar',
    spanisch: 'caer / precipitar / derribar',
    franzoesisch: 'tomber / précipiter',
    italienisch: 'cadere / precipitare',
    tuerkisch: 'düşmek / çakılmak',
    hindi: 'गिरना / धकेलना',
    urdu: 'گرنا / گرنا',
    tamil: ' विژு',
    conjugations: {
      ich: 'ich stürze',
      du: 'du stürzst',
      er_sie_es: 'er/sie/es stürzt',
      wir: 'wir stürzen',
      ihr: 'ihr stürzt',
      Sie_sie: 'Sie/sie stürzen'
    }
  },
  {
    deutsch: 'suchen',
    englisch: 'search / look for',
    portugiesisch: 'procurar / buscar',
    spanisch: 'buscar / procurar',
    franzoesisch: 'chercher / rechercher',
    italienisch: 'cercare / cercare',
    tuerkisch: 'aramak / aramak',
    hindi: 'खोजना / तलाश करना',
    urdu: 'تلاش کرنا / ڈھونڈنا',
    tamil: 'தேடு',
    conjugations: {
      ich: 'ich suche',
      du: 'du suchst',
      er_sie_es: 'er/sie/es sucht',
      wir: 'wir suchen',
      ihr: 'ihr sucht',
      Sie_sie: 'Sie/sie suchen'
    }
  },
  {
    deutsch: 'tanken',
    englisch: 'refuel / tank',
    portugiesisch: 'abastecer / encher',
    spanisch: 'echar combustible / repostar',
    franzoesisch: 'faire le plein / ravitailler',
    italienisch: 'rifornire / fare il pieno',
    tuerkisch: 'yakıt almak / doldurmak',
    hindi: 'ईंधन भरना / टैंक करना',
    urdu: 'ایندھن بھرنا / ٹینک کرنا',
    tamil: 'எரிபொருள் நிரப்பு',
    conjugations: {
      ich: 'ich tanke',
      du: 'du tankst',
      er_sie_es: 'er/sie/es tankt',
      wir: 'wir tanken',
      ihr: 'ihr tankt',
      Sie_sie: 'Sie/sie tanken'
    }
  },
  {
    deutsch: 'tauchen',
    englisch: 'dive / submerge',
    portugiesisch: 'mergulhar / mergulhar',
    spanisch: 'bucear / sumergir',
    franzoesisch: 'plonger / submerger',
    italienisch: 'immergere / tuffarsi',
    tuerkisch: 'dalmak / su altına girmek',
    hindi: 'डुबकी लगाना / डुब जाना',
    urdu: 'غوطہ کرنا / غار ہونا',
    tamil: 'மூழ்க',
    conjugations: {
      ich: 'ich tauche',
      du: 'du tauchst',
      er_sie_es: 'er/sie/es taucht',
      wir: 'wir tauchen',
      ihr: 'ihr taucht',
      Sie_sie: 'Sie/sie tauchen'
    }
  },
  {
    deutsch: 'tauschen',
    englisch: 'exchange / swap / trade',
    portugiesisch: 'trocar / mudar',
    spanisch: 'intercambiar / cambiar',
    franzoesisch: 'échanger / troquer',
    italienisch: 'scambiare / scambiare',
    tuerkisch: 'takas etmek / değiştirmek',
    hindi: 'बदलना / विनिमय करना',
    urdu: 'تبادل کرنا / بدلنا',
    tamil: 'மாற்று',
    conjugations: {
      ich: 'ich tausche',
      du: 'du tauschst',
      er_sie_es: 'er/sie/es tauscht',
      wir: 'wir tauschen',
      ihr: 'ihr tauscht',
      Sie_sie: 'Sie/sie tauschen'
    }
  },
  {
    deutsch: 'töten',
    englisch: 'kill',
    portugiesisch: 'matar / assassinar',
    spanisch: 'matar',
    franzoesisch: 'tuer',
    italienisch: 'uccidere',
    tuerkisch: 'öldürmek',
    hindi: 'मारना / हत्या करना',
    urdu: 'قتل کرنا',
    tamil: 'கொலை செய்',
    conjugations: {
      ich: 'ich töte',
      du: 'du tötest',
      er_sie_es: 'er/sie/es tötet',
      wir: 'wir töten',
      ihr: 'ihr tötet',
      Sie_sie: 'Sie/sie töten'
    }
  },
  {
    deutsch: 'träumen',
    englisch: 'dream',
    portugiesisch: 'sonhar',
    spanisch: 'soñar',
    franzoesisch: 'rêver',
    italienisch: 'sognare',
    tuerkisch: 'hayal kurmak',
    hindi: 'सपना देखना',
    urdu: 'خواب دیکھنا',
    tamil: 'கனவு காண',
    conjugations: {
      ich: 'ich träume',
      du: 'du träumst',
      er_sie_es: 'er/sie/es träumt',
      wir: 'wir träumen',
      ihr: 'ihr träumt',
      Sie_sie: 'Sie/sie träumen'
    }
  },
  {
    deutsch: 'trauen',
    englisch: 'trust / dare',
    portugiesisch: 'confiar / ousar',
    spanisch: 'confiar / atreverse',
    franzoesisch: 'faire confiance / oser',
    italienisch: 'fidarsi / osare',
    tuerkisch: 'güvenmek / cesaret etmek',
    hindi: 'विश्वास करना / साहस करना',
    urdu: 'اعتماد کرنا / جرات کرنا',
    tamil: 'நம்பு / துணிவு செய்',
    conjugations: {
      ich: 'ich traue',
      du: 'du traust',
      er_sie_es: 'er/sie/es traut',
      wir: 'wir trauen',
      ihr: 'ihr traut',
      Sie_sie: 'Sie/sie trauen'
    }
  },
  {
    deutsch: 'wählen',
    englisch: 'choose / elect',
    portugiesisch: 'escolher / eleger',
    spanisch: 'elegir / escoger',
    franzoesisch: 'choisir / élire',
    italienisch: 'scegliere / eleggere',
    tuerkisch: 'seçmek / oy vermek',
    hindi: 'चुनना / मतदान करना',
    urdu: 'چننا / ووٹ دینا',
    tamil: 'தேர்வு செய்',
    conjugations: {
      ich: 'ich wähle',
      du: 'du wählst',
      er_sie_es: 'er/sie/es wählt',
      wir: 'wir wählen',
      ihr: 'ihr wählt',
      Sie_sie: 'Sie/sie wählen'
    }
  },
  {
    deutsch: 'wachsen',
    englisch: 'grow',
    portugiesisch: 'crescer',
    spanisch: 'crecer',
    franzoesisch: 'grandir / croître',
    italienisch: 'crescere',
    tuerkisch: 'büyümek',
    hindi: 'बढ़ना / उगना',
    urdu: 'بڑھنا / نشوونما ہونا',
    tamil: 'வளர',
    conjugations: {
      ich: 'ich wachse',
      du: 'du wachsst',
      er_sie_es: 'er/sie/es wachst',
      wir: 'wir wachsen',
      ihr: 'ihr wachst',
      Sie_sie: 'Sie/sie wachsen'
    }
  },
  {
    deutsch: 'wandern',
    englisch: 'hike / wander / trek',
    portugiesisch: 'fazer trilha / caminhar',
    spanisch: 'caminar / hacer senderismo',
    franzoesisch: 'randonnée / marcher',
    italienisch: 'camminare / fare escursioni',
    tuerkisch: 'yürümek / doğa yürüyüşü yapmak',
    hindi: 'पैदल यात्रा करना / घूमना',
    urdu: 'پیدل چلنا / سفر کرنا',
    tamil: 'நடைபயணம் செய்',
    conjugations: {
      ich: 'ich wandere',
      du: 'du wanderst',
      er_sie_es: 'er/sie/es wandert',
      wir: 'wir wanderen',
      ihr: 'ihr wandert',
      Sie_sie: 'Sie/sie wanderen'
    }
  },
  {
    deutsch: 'warten',
    englisch: 'wait',
    portugiesisch: 'esperar',
    spanisch: 'esperar',
    franzoesisch: 'attendre',
    italienisch: 'aspettare',
    tuerkisch: 'beklemek',
    hindi: 'इंतज़ार करना / प्रतीक्षा करना',
    urdu: 'انتظار کرنا',
    tamil: 'காத்திரு',
    conjugations: {
      ich: 'ich warte',
      du: 'du wartest',
      er_sie_es: 'er/sie/es wartet',
      wir: 'wir warten',
      ihr: 'ihr wartet',
      Sie_sie: 'Sie/sie warten'
    }
  },
  {
    deutsch: 'wechseln',
    englisch: 'change / swap',
    portugiesisch: 'mudar / trocar',
    spanisch: 'cambiar / cambiar',
    franzoesisch: 'changer / échanger',
    italienisch: 'cambiare / scambiare',
    tuerkisch: 'değiştirmek / değiştirmek',
    hindi: 'बदलना / परिवर्तन करना',
    urdu: 'بدلنا / تبدیلی کرنا',
    tamil: 'மாற்று',
    conjugations: {
      ich: 'ich wechsele',
      du: 'du wechselst',
      er_sie_es: 'er/sie/es wechselt',
      wir: 'wir wechselen',
      ihr: 'ihr wechselt',
      Sie_sie: 'Sie/sie wechselen'
    }
  },
  {
    deutsch: 'wegfahren',
    englisch: 'drive away / depart',
    portugiesisch: 'ir embora / partir',
    spanisch: 'irse / partir',
    franzoesisch: 'partir / s\'en aller',
    italienisch: 'andarsene / partire',
    tuerkisch: 'yola çıkmak / ayrılmak',
    hindi: 'चल देना / रवाना होना',
    urdu: 'جانا / روانہ ہونا',
    tamil: 'போ',
    conjugations: {
      ich: 'ich fahre weg',
      du: 'du fahrst weg',
      er_sie_es: 'er/sie/es fahrt weg',
      wir: 'wir fahren weg',
      ihr: 'ihr fahrt weg',
      Sie_sie: 'Sie/sie fahren weg'
    }
  },
  {
    deutsch: 'weggehen',
    englisch: 'go away / leave',
    portugiesisch: 'ir embora / sair',
    spanisch: 'irse / salir',
    franzoesisch: 'partir / s\'en aller',
    italienisch: 'andarsene / uscire',
    tuerkisch: 'gitmek / uzaklaşmak',
    hindi: 'चला जाना / बाहर जाना',
    urdu: 'چل جانا / نکل جانا',
    tamil: 'போ',
    conjugations: {
      ich: 'ich gehe weg',
      du: 'du gehst weg',
      er_sie_es: 'er/sie/es geht weg',
      wir: 'wir gehen weg',
      ihr: 'ihr geht weg',
      Sie_sie: 'Sie/sie gehen weg'
    }
  },
  {
    deutsch: 'wegwerfen',
    englisch: 'throw away / discard',
    portugiesisch: 'jogar fora / descartar',
    spanisch: 'tirar / desechar',
    franzoesisch: 'jeter / jeter',
    italienisch: 'gettare / scartare',
    tuerkisch: 'atmak / fırlatmak',
    hindi: 'फेंकना / त्यागना',
    urdu: 'پھینکنا / ترک کرنا',
    tamil: 'விட்டு',
    conjugations: {
      ich: 'ich werfe weg',
      du: 'du werfst weg',
      er_sie_es: 'er/sie/es werft weg',
      wir: 'wir werfen weg',
      ihr: 'ihr werft weg',
      Sie_sie: 'Sie/sie werfen weg'
    }
  },
  {
    deutsch: 'weinen',
    englisch: 'cry / weep',
    portugiesisch: 'chorar / chorar',
    spanisch: 'llorar',
    franzoesisch: 'pleurer',
    italienisch: 'piangere',
    tuerkisch: 'ağlamak',
    hindi: 'रोना',
    urdu: 'رونا',
    tamil: 'அழு',
    conjugations: {
      ich: 'ich weine',
      du: 'du weinst',
      er_sie_es: 'er/sie/es weint',
      wir: 'wir weinen',
      ihr: 'ihr weint',
      Sie_sie: 'Sie/sie weinen'
    }
  },
  {
    deutsch: 'weiterfahren',
    englisch: 'continue driving / drive on',
    portugiesisch: 'continuar dirigindo / seguir viagem',
    spanisch: 'continuar conduciendo / seguir adelante',
    franzoesisch: 'continuer de conduire / poursuivre',
    italienisch: 'continuare a guidare / proseguire',
    tuerkisch: 'sürmeye devam etmek',
    hindi: 'आगे ड्राइव करना / जारी रखना',
    urdu: 'گاڑی چلانا / جاری رکھنا',
    tamil: 'எலையுள்ள',
    conjugations: {
      ich: 'ich fahre weiter',
      du: 'du fahrst weiter',
      er_sie_es: 'er/sie/es fahrt weiter',
      wir: 'wir fahren weiter',
      ihr: 'ihr fahrt weiter',
      Sie_sie: 'Sie/sie fahren weiter'
    }
  },
  {
    deutsch: 'weitergehen',
    englisch: 'go on / continue walking',
    portugiesisch: 'continuar andando / seguir em frente',
    spanisch: 'seguir caminando / continuar',
    franzoesisch: 'continuer / poursuivre',
    italienisch: 'continuare / proseguire',
    tuerkisch: 'yürümeye devam etmek / devam etmek',
    hindi: 'आगे जाना / जारी रखना',
    urdu: 'چلتے رہنا / جاری رکھنا',
    tamil: 'தொடர்',
    conjugations: {
      ich: 'ich gehe weiter',
      du: 'du gehst weiter',
      er_sie_es: 'er/sie/es geht weiter',
      wir: 'wir gehen weiter',
      ihr: 'ihr geht weiter',
      Sie_sie: 'Sie/sie gehen weiter'
    }
  },
  {
    deutsch: 'weiterleiten',
    englisch: 'forward / route / relay',
    portugiesisch: 'encaminhar / encaminhar adiante',
    spanisch: 'reenviar / transmitir',
    franzoesisch: 'transférer / relayer',
    italienisch: 'inoltrare / trasmettere',
    tuerkisch: 'iletmek / yönlendirmek',
    hindi: 'आगे भेजना / मार्ग देना',
    urdu: 'آگے بھیجنا / راستہ دینا',
    tamil: 'முன்னன envoyer',
    conjugations: {
      ich: 'ich leite weiter',
      du: 'du leitest weiter',
      er_sie_es: 'er/sie/es leitet weiter',
      wir: 'wir leiten weiter',
      ihr: 'ihr leitet weiter',
      Sie_sie: 'Sie/sie leiten weiter'
    }
  },
  {
    deutsch: 'weitermachen',
    englisch: 'continue / go on / proceed',
    portugiesisch: 'continuar / prosseguir',
    spanisch: 'continuar / seguir adelante',
    franzoesisch: 'continuer / poursuivre',
    italienisch: 'continuare / procedere',
    tuerkisch: 'devam etmek / sürdürmek',
    hindi: 'जारी रखना',
    urdu: 'جاری رکھنا',
    tamil: 'தொடர்',
    conjugations: {
      ich: 'ich mache weiter',
      du: 'du machst weiter',
      er_sie_es: 'er/sie/es macht weiter',
      wir: 'wir machen weiter',
      ihr: 'ihr macht weiter',
      Sie_sie: 'Sie/sie machen weiter'
    }
  },
  {
    deutsch: 'verfügen',
    englisch: 'have at one\'s disposal / command',
    portugiesisch: 'dispor / ter à disposição',
    spanisch: 'disponer / tener a disposición',
    franzoesisch: 'disposer / avoir à disposition',
    italienisch: 'disporre / avere a disposizione',
    tuerkisch: 'emretmek / tasarruf etmek',
    hindi: 'उपलब्ध होना / आदेश देना',
    urdu: 'استعمال کرنا / حکم کرنا',
    tamil: 'கட்டளை',
    conjugations: {
      ich: 'ich verfüge',
      du: 'du verfügst',
      er_sie_es: 'er/sie/es verfügt',
      wir: 'wir verfügen',
      ihr: 'ihr verfügt',
      Sie_sie: 'Sie/sie verfügen'
    }
  },
  {
    deutsch: 'vergrößern',
    englisch: 'enlarge / magnify / expand',
    portugiesisch: 'ampliar / aumentar',
    spanisch: 'agrandar / ampliar',
    franzoesisch: 'agrandir / élargir',
    italienisch: 'ingrandire / ampliare',
    tuerkisch: 'büyütmek / genişletmek',
    hindi: 'बड़ा करना / विस्तृत करना',
    urdu: 'بڑھانا / وسعت دینا',
    tamil: 'விரிவாக்க',
    conjugations: {
      ich: 'ich vergrößere',
      du: 'du vergrößerst',
      er_sie_es: 'er/sie/es vergrößert',
      wir: 'wir vergrößeren',
      ihr: 'ihr vergrößert',
      Sie_sie: 'Sie/sie vergrößeren'
    }
  },
  {
    deutsch: 'verhindern',
    englisch: 'prevent / hinder / stop',
    portugiesisch: 'impedir / evitar',
    spanisch: 'impedir / evitar',
    franzoesisch: 'empêcher / prévenir',
    italienisch: 'impedire / prevenire',
    tuerkisch: 'önlemek / engellemek',
    hindi: 'रोकना / अवरुद्ध करना',
    urdu: 'روکنا / روک تھام کرنا',
    tamil: 'தடுக்க',
    conjugations: {
      ich: 'ich verhindere',
      du: 'du verhinderst',
      er_sie_es: 'er/sie/es verhindert',
      wir: 'wir verhinderen',
      ihr: 'ihr verhindert',
      Sie_sie: 'Sie/sie verhinderen'
    }
  },
  {
    deutsch: 'verkaufen',
    englisch: 'sell / vend',
    portugiesisch: 'vender',
    spanisch: 'vender',
    franzoesisch: 'vendre',
    italienisch: 'vendere',
    tuerkisch: 'satmak',
    hindi: 'बेचना',
    urdu: 'بیچنا',
    tamil: 'விற்று',
    conjugations: {
      ich: 'ich verkaufe',
      du: 'du verkaufst',
      er_sie_es: 'er/sie/es verkauft',
      wir: 'wir verkaufen',
      ihr: 'ihr verkauft',
      Sie_sie: 'Sie/sie verkaufen'
    }
  },
  {
    deutsch: 'verlangen',
    englisch: 'demand / require / ask for',
    portugiesisch: 'exigir / demandar',
    spanisch: 'exigir / demandar',
    franzoesisch: 'exiger / demander',
    italienisch: 'esigere / chiedere',
    tuerkisch: 'talep etmek / istemek',
    hindi: 'मांगना / अपेक्षा करना',
    urdu: 'مطالبه کرنا / مانگنا',
    tamil: 'கோர',
    conjugations: {
      ich: 'ich verlange',
      du: 'du verlangst',
      er_sie_es: 'er/sie/es verlangt',
      wir: 'wir verlangen',
      ihr: 'ihr verlangt',
      Sie_sie: 'Sie/sie verlangen'
    }
  },
  {
    deutsch: 'verpacken',
    englisch: 'pack / package / wrap',
    portugiesisch: 'embalar / empacotar',
    spanisch: 'empaquetar / embalar',
    franzoesisch: 'emballer / conditionner',
    italienisch: 'imballare / confezionare',
    tuerkisch: 'paketlemek / ambalajlamak',
    hindi: 'पैक करना / ढकना',
    urdu: 'پیک کرنا / لپیٹنا',
    tamil: 'அடகு',
    conjugations: {
      ich: 'ich verpacke',
      du: 'du verpackst',
      er_sie_es: 'er/sie/es verpackt',
      wir: 'wir verpacken',
      ihr: 'ihr verpackt',
      Sie_sie: 'Sie/sie verpacken'
    }
  },
  {
    deutsch: 'verpassen',
    englisch: 'miss / fail to catch / lose',
    portugiesisch: 'perder / deixar passar',
    spanisch: 'perder / no alcanzar',
    franzoesisch: 'manquer / rater',
    italienisch: 'perdere / mancare',
    tuerkisch: 'kaçırmak / fırsat kaçırmak',
    hindi: 'चूकना / खोना',
    urdu: 'کھونا / ضائع کرنا',
    tamil: 'கழிவு',
    conjugations: {
      ich: 'ich verpasse',
      du: 'du verpassst',
      er_sie_es: 'er/sie/es verpasst',
      wir: 'wir verpassen',
      ihr: 'ihr verpasst',
      Sie_sie: 'Sie/sie verpassen'
    }
  },
  {
    deutsch: 'verpflegen',
    englisch: 'cater / look after / supply food',
    portugiesisch: 'alimentar / sustentar',
    spanisch: 'alimentar / sostener',
    franzoesisch: 'nourrir / entretenir',
    italienisch: 'provvedere / nutrire',
    tuerkisch: 'bakım sağlamak / beslemek',
    hindi: 'ख़्याल रखना / खाना देना',
    urdu: 'خوراک فراہم کرنا / دیکھ بھال کرنا',
    tamil: 'பராமரி',
    conjugations: {
      ich: 'ich verpflege',
      du: 'du verpflegst',
      er_sie_es: 'er/sie/es verpflegt',
      wir: 'wir verpflegen',
      ihr: 'ihr verpflegt',
      Sie_sie: 'Sie/sie verpflegen'
    }
  },
  {
    deutsch: 'verreisen',
    englisch: 'travel / go away',
    portugiesisch: 'viajar / partir',
    spanisch: 'viajar / partir',
    franzoesisch: 'voyager / partir',
    italienisch: 'viaggiare / partire',
    tuerkisch: 'seyahat etmek / yola çıkmak',
    hindi: 'यात्रा करना / प्रस्थान करना',
    urdu: 'سفر کرنا / روانہ ہونا',
    tamil: 'பயணம் செய்',
    conjugations: {
      ich: 'ich verreise',
      du: 'du verreisst',
      er_sie_es: 'er/sie/es verreist',
      wir: 'wir verreisen',
      ihr: 'ihr verreist',
      Sie_sie: 'Sie/sie verreisen'
    }
  },
  {
    deutsch: 'versichern',
    englisch: 'insure / assure / guarantee',
    portugiesisch: 'assegurar / garantir / segurar',
    spanisch: 'asegurar / asegurar / garantizar',
    franzoesisch: 'assurer / garantir / assurer',
    italienisch: 'assicurare / garantire',
    tuerkisch: 'sigortalamak / temin etmek / garanti vermek',
    hindi: 'बीमा करना / आश्वस्त करना / गारंटी करना',
    urdu: 'بیمہ کرنا / یقین دلانا / گارنٹی کرنا',
    tamil: 'அடை மாற்று',
    conjugations: {
      ich: 'ich versichere',
      du: 'du versicherst',
      er_sie_es: 'er/sie/es versichert',
      wir: 'wir versicheren',
      ihr: 'ihr versichert',
      Sie_sie: 'Sie/sie versicheren'
    }
  },
  {
    deutsch: 'versorgen',
    englisch: 'provide / supply / care for',
    portugiesisch: 'fornecer / suprir / cuidar de',
    spanisch: 'proveer / suministrar / cuidar',
    franzoesisch: 'approvisionner / fournir / soigner',
    italienisch: 'fornire / provvedere / curare',
    tuerkisch: 'sağlamak / tedarik etmek / bakmak',
    hindi: 'प्रदान करना / आपूर्ति करना / देखभाल करना',
    urdu: 'فراہم کرنا / پہنچانا / دیکھ بھال کرنا',
    tamil: 'வழங்க',
    conjugations: {
      ich: 'ich versorge',
      du: 'du versorgst',
      er_sie_es: 'er/sie/es versorgt',
      wir: 'wir versorgen',
      ihr: 'ihr versorgt',
      Sie_sie: 'Sie/sie versorgen'
    }
  },
  {
    deutsch: 'sich verständigen',
    englisch: 'communicate / reach an understanding',
    portugiesisch: 'comunicar-se / entender-se',
    spanisch: 'comunicarse / entenderse',
    franzoesisch: 'se communiquer / se comprendre',
    italienisch: 'comunicarsi / intendersi',
    tuerkisch: 'anlaşmak / iletişim kurmak',
    hindi: 'समझना / संवाद करना',
    urdu: 'بات چیت کرنا / سمجھانا',
    tamil: 'புரிதல',
    conjugations: {
      ich: 'ich verständige mich',
      du: 'du verständigst dich',
      er_sie_es: 'er/sie/es verständigt sich',
      wir: 'wir verständigen uns',
      ihr: 'ihr verständigt euch',
      Sie_sie: 'Sie/sie verständigen sich'
    }
  },
  {
    deutsch: 'verteilen',
    englisch: 'distribute / allocate / spread',
    portugiesisch: 'distribuir / alocar / espalhar',
    spanisch: 'distribuir / repartir',
    franzoesisch: 'distribuer / répartir',
    italienisch: 'distribuire / allocare',
    tuerkisch: 'dağıtmak / yaymak',
    hindi: 'वितरित करना / फैलाना',
    urdu: 'تقسیم کرنا / پھیلانا',
    tamil: 'பங்கிடு',
    conjugations: {
      ich: 'ich verteile',
      du: 'du verteilst',
      er_sie_es: 'er/sie/es verteilt',
      wir: 'wir verteilen',
      ihr: 'ihr verteilt',
      Sie_sie: 'Sie/sie verteilen'
    }
  },
  {
    deutsch: 'vertreten',
    englisch: 'represent / stand in for / advocate',
    portugiesisch: 'representar / representar / advogar',
    spanisch: 'representar / sustituir / abogar',
    franzoesisch: 'représenter / suppléer / défendre',
    italienisch: 'rappresentare / sostituire / difendere',
    tuerkisch: 'temsil etmek / vekâlet etmek / savunmak',
    hindi: 'प्रतिनिधित्व करना / समर्थन करना',
    urdu: 'نمائندگی کرنا / وکالت کرنا',
    tamil: 'நேர்த்துக் கொள்',
    conjugations: {
      ich: 'ich vertrete',
      du: 'du vertretest',
      er_sie_es: 'er/sie/es vertretet',
      wir: 'wir vertreten',
      ihr: 'ihr vertretet',
      Sie_sie: 'Sie/sie vertreten'
    }
  },
  {
    deutsch: 'verurteilen',
    englisch: 'condemn / sentence / judge',
    portugiesisch: 'condenar / sentenciar',
    spanisch: 'condenar / sentenciar',
    franzoesisch: 'condamner / juger',
    italienisch: 'condannare / giudicare',
    tuerkisch: 'mahkum etmek / hüküm vermek',
    hindi: 'निंदा करना / दोष देना',
    urdu: 'مقتابل کرنا / سزا دینا',
    tamil: 'தண்டிய',
    conjugations: {
      ich: 'ich verurteile',
      du: 'du verurteilst',
      er_sie_es: 'er/sie/es verurteilt',
      wir: 'wir verurteilen',
      ihr: 'ihr verurteilt',
      Sie_sie: 'Sie/sie verurteilen'
    }
  },
  {
    deutsch: 'verwalten',
    englisch: 'manage / administer / govern',
    portugiesisch: 'gerenciar / administrar / governar',
    spanisch: 'gestionar / administrar / gobernar',
    franzoesisch: 'gérer / administrer / gouverner',
    italienisch: 'gestire / amministrare / governare',
    tuerkisch: 'yönetmek / idare etmek',
    hindi: 'प्रबंध करना / शासित करना',
    urdu: 'انتظام کرنا / حکومت کرنا',
    tamil: 'நிர்வகி',
    conjugations: {
      ich: 'ich verwalte',
      du: 'du verwaltest',
      er_sie_es: 'er/sie/es verwaltet',
      wir: 'wir verwalten',
      ihr: 'ihr verwaltet',
      Sie_sie: 'Sie/sie verwalten'
    }
  },
  {
    deutsch: 'verwechseln',
    englisch: 'confuse / mix up / mistake',
    portugiesisch: 'confundir / enganar',
    spanisch: 'confundir / mezclar',
    franzoesisch: 'confondre / méprendre',
    italienisch: 'confondere / scambiare',
    tuerkisch: 'karıştırmak / yanılmak',
    hindi: 'भ्रमित करना / चुटकी लेना',
    urdu: 'الجھن کرنا / غلط کرنا',
    tamil: 'கலப்பு',
    conjugations: {
      ich: 'ich verwechsele',
      du: 'du verwechselst',
      er_sie_es: 'er/sie/es verwechselt',
      wir: 'wir verwechselen',
      ihr: 'ihr verwechselt',
      Sie_sie: 'Sie/sie verwechselen'
    }
  },
  {
    deutsch: 'verwenden',
    englisch: 'use / employ / apply',
    portugiesisch: 'usar / empregar / aplicar',
    spanisch: 'usar / emplear / aplicar',
    franzoesisch: 'utiliser / employer / appliquer',
    italienisch: 'usare / impiegare / applicare',
    tuerkisch: 'kullanmak / uygulamak',
    hindi: 'उपयोग करना / लागू करना',
    urdu: 'استعمال کرنا / اطلاق کرنا',
    tamil: 'பயன்படுத்து',
    conjugations: {
      ich: 'ich verwende',
      du: 'du verwendest',
      er_sie_es: 'er/sie/es verwendet',
      wir: 'wir verwenden',
      ihr: 'ihr verwendet',
      Sie_sie: 'Sie/sie verwenden'
    }
  },
  {
    deutsch: 'verwirklichen',
    englisch: 'realize / actualize / make real',
    portugiesisch: 'realizar / concretizar',
    spanisch: 'realizar / concretar',
    franzoesisch: 'réaliser / concrétiser',
    italienisch: 'realizzare / concretizzare',
    tuerkisch: 'gerçekleştirmek / gerçekleştir',
    hindi: 'साकार करना / महसूस करना',
    urdu: 'حقیق کرنا / عملی بنانا',
    tamil: 'நூறுபடுத்த',
    conjugations: {
      ich: 'ich verwirkliche',
      du: 'du verwirklichst',
      er_sie_es: 'er/sie/es verwirklicht',
      wir: 'wir verwirklichen',
      ihr: 'ihr verwirklicht',
      Sie_sie: 'Sie/sie verwirklichen'
    }
  },
  {
    deutsch: 'verzichten',
    englisch: 'renounce / give up / forgo',
    portugiesisch: 'renunciar / desistir / abdicar',
    spanisch: 'renunciar / abandonar',
    franzoesisch: 'renoncer / abandonner',
    italienisch: 'rinunciare / abbandonare',
    tuerkisch: 'vazgeçmek / feragat etmek',
    hindi: 'त्याग देना / परित्याग करना',
    urdu: 'چھوڑ دینا / مسترد کرنا',
    tamil: 'விலக்கு',
    conjugations: {
      ich: 'ich verzichte',
      du: 'du verzichtest',
      er_sie_es: 'er/sie/es verzichtet',
      wir: 'wir verzichten',
      ihr: 'ihr verzichtet',
      Sie_sie: 'Sie/sie verzichten'
    }
  },
  {
    deutsch: 'verzögern',
    englisch: 'delay / postpone / slow down',
    portugiesisch: 'atrasar / retardar',
    spanisch: 'retrasar / demorar',
    franzoesisch: 'retarder / différer',
    italienisch: 'ritardare / posticipare',
    tuerkisch: 'geciktirmek / ertelemek',
    hindi: 'देरी करना / स्थगित करना',
    urdu: 'تاخیر کرنا / مؤخر کرنا',
    tamil: 'தாமதப்படுத்த',
    conjugations: {
      ich: 'ich verzögere',
      du: 'du verzögerst',
      er_sie_es: 'er/sie/es verzögert',
      wir: 'wir verzögeren',
      ihr: 'ihr verzögert',
      Sie_sie: 'Sie/sie verzögeren'
    }
  },
  {
    deutsch: 'verzweifeln',
    englisch: 'despair / lose hope',
    portugiesisch: 'desesperar / perder a esperança',
    spanisch: 'desesperar / perder la esperanza',
    franzoesisch: 'se désespérer / perdre espoir',
    italienisch: 'disperare / perdere la speranza',
    tuerkisch: 'ümidini yitirmek / umutsuzluğa düşmek',
    hindi: 'निराश होना / आशा खोना',
    urdu: 'مایوس ہونا / امید کھونا',
    tamil: 'விலக',
    conjugations: {
      ich: 'ich verzweifele',
      du: 'du verzweifelst',
      er_sie_es: 'er/sie/es verzweifelt',
      wir: 'wir verzweifelen',
      ihr: 'ihr verzweifelt',
      Sie_sie: 'Sie/sie verzweifelen'
    }
  },
  {
    deutsch: 'vorbereiten',
    englisch: 'prepare / get ready / set up',
    portugiesisch: 'preparar / preparar-se',
    spanisch: 'preparar / alistarse',
    franzoesisch: 'préparer / mettre en place',
    italienisch: 'preparare / predisporre',
    tuerkisch: 'hazırlamak / hazırlamak',
    hindi: 'तैयार करना / तैयार होना',
    urdu: 'تیار کرنا / خود کو تیار کرنا',
    tamil: 'தயார் செய்',
    conjugations: {
      ich: 'ich bereite vor',
      du: 'du bereitest vor',
      er_sie_es: 'er/sie/es bereitet vor',
      wir: 'wir bereiten vor',
      ihr: 'ihr bereitet vor',
      Sie_sie: 'Sie/sie bereiten vor'
    }
  },
  {
    deutsch: 'vorgehen',
    englisch: 'proceed / act / move forward',
    portugiesisch: 'proceder / agir',
    spanisch: 'proceder / actuar',
    franzoesisch: 'procéder / agir',
    italienisch: 'procedere / agire',
    tuerkisch: 'ilerlemek / hareket etmek',
    hindi: 'आगे बढ़ना / काम करना',
    urdu: 'آگے بڑھنا / عمل کرنا',
    tamil: 'முன்னேறு',
    conjugations: {
      ich: 'ich gehe vor',
      du: 'du gehst vor',
      er_sie_es: 'er/sie/es geht vor',
      wir: 'wir gehen vor',
      ihr: 'ihr geht vor',
      Sie_sie: 'Sie/sie gehen vor'
    }
  },
  {
    deutsch: 'vorschlagen',
    englisch: 'suggest / propose / recommend',
    portugiesisch: 'sugerir / propor',
    spanisch: 'sugerir / proponer',
    franzoesisch: 'suggérer / proposer',
    italienisch: 'suggerire / proporre',
    tuerkisch: 'önermek / teklif etmek',
    hindi: 'सुझाव देना / प्रस्ताव करना',
    urdu: 'تجویز کرنا / پیش کرنا',
    tamil: 'பரிந்துரைக்க',
    conjugations: {
      ich: 'ich schlage vor',
      du: 'du schlagst vor',
      er_sie_es: 'er/sie/es schlagt vor',
      wir: 'wir schlagen vor',
      ihr: 'ihr schlagt vor',
      Sie_sie: 'Sie/sie schlagen vor'
    }
  },
  {
    deutsch: 'vorschreiben',
    englisch: 'prescribe / dictate / stipulate',
    portugiesisch: 'prescrever / ditar',
    spanisch: 'prescribir / dictar',
    franzoesisch: 'prescrire / dicter',
    italienisch: 'prescrivere / dettare',
    tuerkisch: 'yazmak / dikte etmek / reçete yazmak',
    hindi: 'निर्दिष्ट करना / आदेश देना',
    urdu: 'نسخہ لکھنا / حکم دینا',
    tamil: 'கட்டளை',
    conjugations: {
      ich: 'ich schreibe vor',
      du: 'du schreibst vor',
      er_sie_es: 'er/sie/es schreibt vor',
      wir: 'wir schreiben vor',
      ihr: 'ihr schreibt vor',
      Sie_sie: 'Sie/sie schreiben vor'
    }
  },
  {
    deutsch: 'sich vorstellen',
    englisch: 'introduce oneself / imagine / conceive',
    portugiesisch: 'apresentar-se / imaginar / conceber',
    spanisch: 'presentarse / imaginar / concebir',
    franzoesisch: 'se présenter / imaginer',
    italienisch: 'presentarsi / immaginare',
    tuerkisch: 'kendini tanıtmak / hayal etmek',
    hindi: 'खुद को पहचानना / कल्पना करना',
    urdu: 'خود کو پیش کرنا / تصور کرنا',
    tamil: 'அறிமுகம் செய்ய',
    conjugations: {
      ich: 'ich stelle mich vor',
      du: 'du stellst dich vor',
      er_sie_es: 'er/sie/es stellt sich vor',
      wir: 'wir stellen uns vor',
      ihr: 'ihr stellt euch vor',
      Sie_sie: 'Sie/sie stellen sich vor'
    }
  },
  {
    deutsch: 'vorziehen',
    englisch: 'prefer / favor / choose',
    portugiesisch: 'preferir / dar preferência',
    spanisch: 'preferir / dar preferencia',
    franzoesisch: 'préférer / privilégier',
    italienisch: 'preferire / scegliere',
    tuerkisch: 'tercih etmek / öne çıkarmak',
    hindi: 'प्राथमिकता देना / पसंद करना',
    urdu: 'ترجیح دینا / پسند کرنا',
    tamil: 'மேலிடு',
    conjugations: {
      ich: 'ich ziehe vor',
      du: 'du ziehst vor',
      er_sie_es: 'er/sie/es zieht vor',
      wir: 'wir ziehen vor',
      ihr: 'ihr zieht vor',
      Sie_sie: 'Sie/sie ziehen vor'
    }
  },
  {
    deutsch: 'zugänglich machen',
    englisch: 'make accessible / provide access',
    portugiesisch: 'tornar acessível / disponibilizar',
    spanisch: 'hacer accesible / poner a disposición',
    franzoesisch: 'rendre accessible / donner accès',
    italienisch: 'rendere accessibile / mettere a disposizione',
    tuerkisch: 'erişilebilir hale getirmek / erişim sağlamak',
    hindi: 'पहुंच योग्य बनाना / उपलब्ध कराना',
    urdu: 'دستیاب بنانا / رسائی فراہم کرنا',
    tamil: 'எனக்கு அணுகலை வழங்கு',
    conjugations: {
      ich: 'ich mache zugänglich',
      du: 'du machst zugänglich',
      er_sie_es: 'er/sie/es macht zugänglich',
      wir: 'wir machen zugänglich',
      ihr: 'ihr macht zugänglich',
      Sie_sie: 'Sie/sie machen zugänglich'
    }
  },
  {
    deutsch: 'zertifizieren',
    englisch: 'certify',
    portugiesisch: 'certificar',
    spanisch: 'certificar',
    franzoesisch: 'certifier',
    italienisch: 'certificare',
    tuerkisch: 'sertifikalandırmak / belgelemek',
    hindi: 'प्रमाणित करना / प्रमाणपत्र देना',
    urdu: 'سرٹیفائی کرنا / تصدیق کرنا',
    tamil: 'சான்றிதழ் கொடு',
    conjugations: {
      ich: 'ich zertifiziere',
      du: 'du zertifizierst',
      er_sie_es: 'er/sie/es zertifiziert',
      wir: 'wir zertifizieren',
      ihr: 'ihr zertifiziert',
      Sie_sie: 'Sie/sie zertifizieren'
    }
  },
  {
    deutsch: 'zahlen',
    englisch: 'pay',
    portugiesisch: 'pagar',
    spanisch: 'pagar',
    franzoesisch: 'payer',
    italienisch: 'pagare',
    tuerkisch: 'ödemek',
    hindi: 'भुगतान करना',
    urdu: 'ادائیگی کرنا',
    tamil: 'செலுத்த',
    conjugations: {
      ich: 'ich zahle',
      du: 'du zahlst',
      er_sie_es: 'er/sie/es zahlt',
      wir: 'wir zahlen',
      ihr: 'ihr zahlt',
      Sie_sie: 'Sie/sie zahlen'
    }
  },
  {
    deutsch: 'zeigen',
    englisch: 'show',
    portugiesisch: 'mostrar',
    spanisch: 'mostrar',
    franzoesisch: 'montrer',
    italienisch: 'mostrare',
    tuerkisch: 'göstermek',
    hindi: 'दिखाना',
    urdu: 'دکھانا',
    tamil: 'காட்டு',
    conjugations: {
      ich: 'ich zeige',
      du: 'du zeigst',
      er_sie_es: 'er/sie/es zeigt',
      wir: 'wir zeigen',
      ihr: 'ihr zeigt',
      Sie_sie: 'Sie/sie zeigen'
    }
  },
  {
    deutsch: 'ziehen',
    englisch: 'pull',
    portugiesisch: 'puxar',
    spanisch: 'tirar',
    franzoesisch: 'tirer',
    italienisch: 'tirare',
    tuerkisch: 'çekmek',
    hindi: 'खींचना',
    urdu: 'کھینچنا',
    tamil: 'இழு',
    conjugations: {
      ich: 'ich ziehe',
      du: 'du ziehst',
      er_sie_es: 'er/sie/es zieht',
      wir: 'wir ziehen',
      ihr: 'ihr zieht',
      Sie_sie: 'Sie/sie ziehen'
    }
  },
  {
    deutsch: 'zuwenden',
    englisch: 'turn towards / devote',
    portugiesisch: 'voltar-se para / dedicar',
    spanisch: 'volverse hacia / dedicar',
    franzoesisch: 'se tourner vers / consacrer',
    italienisch: 'rivolgersi a / dedicare',
    tuerkisch: 'yönelmek / adamak',
    hindi: 'की ओर मुड़ना / समर्पित करना',
    urdu: 'کی طرف مڑنا / وقف کرنا',
    tamil: 'முகம் திரும்பு / அர்ப்பணிக்க',
    conjugations: {
      ich: 'ich wende zu',
      du: 'du wendest zu',
      er_sie_es: 'er/sie/es wendet zu',
      wir: 'wir wenden zu',
      ihr: 'ihr wendet zu',
      Sie_sie: 'Sie/sie wenden zu'
    }
  },
  {
    deutsch: 'zuweisen',
    englisch: 'assign / allocate',
    portugiesisch: 'atribuir / alocar',
    spanisch: 'asignar',
    franzoesisch: 'attribuer',
    italienisch: 'assegnare',
    tuerkisch: 'atamak / tahsis etmek',
    hindi: 'सौंपना / आवंटित करना',
    urdu: 'تفویض کرنا / مختص کرنا',
    tamil: 'ஒதுக்க',
    conjugations: {
      ich: 'ich weise zu',
      du: 'du weisst zu',
      er_sie_es: 'er/sie/es weist zu',
      wir: 'wir weisen zu',
      ihr: 'ihr weist zu',
      Sie_sie: 'Sie/sie weisen zu'
    }
  }
];
