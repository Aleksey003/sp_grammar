// DGT · Circulación (A2) — уроки 19–27: граматика під час міської їзди на мотоциклі (permiso A2).
(function () {
  const TG = (q, a, b, c, tr, e) => ({ type: "gap", q, a, wrong: [b, c], tr, e });
  const TD = (q, a, b, c, tr, e, optionsTr) => ({
    type: "dialog",
    q,
    a,
    wrong: [b, c],
    tr,
    e,
    optionsTr,
  });

  (window.CIRC_PARTS = window.CIRC_PARTS || []).push({
    start: 19,
    lessons: [
      {
        level: "b",
        title: "Los verbos irregulares en presente (para principiantes)",
        rule: "У корені багатьох дієслів змінюється голосна: e→ie (empezar), o→ue (poder), e→i (pedir). Форми nosotros часто регулярні.",
        rules: [
          "По дорозі екзаменатор через pinganillo каже: puedes girar, empieza el ámbar, sigue el carril. У presente irregular змінюється корінь у yo, tú, él/ella/usted, ellos/ustedes, але часто не в nosotros: volvemos al punto de encuentro, pedimos otra vuelta.",
          "На мотоциклі A2 часто зустрічаємо poder (no puedo adelantar), querer (quiero aparcar legal), volver (vuelvo a la glorieta), cerrar (cierra el intermitente), medir (la calzada mide seis metros). Не вигадуйте форми на кшталт *podo чи *empeza.",
        ],
        compare: [
          "УКР: «Я можу об’їхати» — puedo adelantar; зміна o→ue лише в окремих особах, не в *podo.",
          "ENG: can → puedo (irregular stem); starts → empieza (e→ie), not empeza.",
        ],
        forms: [
          "дієслово|yo|él / ella / usted|nosotros",
          "poder|puedo|puede|podemos",
          "empezar|empiezo|empieza|empezamos",
          "volver|vuelvo|vuelve|volvemos",
          "pedir|pido|pide|pedimos",
          "seguir|sigo|sigue|seguimos",
        ],
        mistakes: [
          "Для yo у poder лише puedo, ніколи podo: «Puedo frenar antes del paso de peatones».",
          "Ustedes vuelven не змінює корінь у volver, але yo vuelvo — так; не плутайте vuelvo з volvo (бренд).",
        ],
        example: "Puedo circular por el carril derecho, pero no puedo adelantar aquí.",
        exampleTr: "Я можу їхати правою смугою, але тут не можу обганяти.",
        examples: [
          "El semáforo empieza en ámbar y yo reduzco la marcha sin acelerar hacia el cruce.",
          "El instructor pide que sigas la señal de ceda el paso en la glorieta pequeña.",
          "Nosotros volvemos al aparcamiento cuando termina la clase de circulación.",
        ],
        examplesTr: [
          "Світлофор переходить на жовтий, і я знижую передачу, не прискорюючи до перехрестя.",
          "Інструктор просить дотримуватися знака «Поступися дорогою» на малій кільцевій.",
          "Ми повертаємося на парковку, коли закінчується заняття з руху.",
        ],
        ex: [
          TG(
            "Yo no ___ adelantar en esta calle porque hay línea continua.",
            "puedo",
            "podo",
            "puede",
            "Я не можу обганяти на цій вулиці, бо є суцільна лінія.",
            "Yo + poder → puedo (o→ue).\nPodo не існує; puede — «він/вона»."
          ),
          TG(
            "El semáforo del cruce ___ en ámbar y el examinador pide calma.",
            "empieza",
            "empeza",
            "empiezo",
            "Світлофор на перехресті переходить на жовтий, і екзаменатор просить спокій.",
            "El semáforo (3ª одн.) → empieza (e→ie).\nEmpeza — помилкова форма; empiezo — «я»."
          ),
          TG(
            "Nosotros ___ al punto de encuentro después de practicar la glorieta.",
            "volvemos",
            "vuelvemos",
            "vuelvo",
            "Ми повертаємося до місця збору після відпрацювання кільцевої.",
            "Nosotros + volver → volvemos (регулярне -emos у цій формі).\nVuelvemos плутають із vuelvo."
          ),
          TG(
            "Tú ___ el intermitente derecho antes de salir del carril bus.",
            "cierras",
            "cierra",
            "cerramos",
            "Ти вимикаєш правий поворотник перед виїздом із автобусної смуги.",
            "Tú + cerrar → cierras (e→ie).\nCierra — «він»; cerramos — «ми»."
          ),
          TG(
            "La calzada estrecha ___ menos de seis metros en ese tramo urbano.",
            "mide",
            "mede",
            "miden",
            "Вузька проїжджа частина вимірює менше шести метрів на тій міській ділянці.",
            "La calzada → mide (e→i).\nMede не існує; miden — множина."
          ),
          TG(
            "¿Tú ___ las indicaciones del pinganillo al acercarte al stop?",
            "sigues",
            "sigo",
            "sigue",
            "Ти дотримуєшся вказівок із гарнітуры, під’їжджаючи до stop?",
            "Tú + seguir → sigues (e→i).\nSigo — yo; sigue — él."
          ),
          TG(
            "El peatón cruza y yo ___ a tiempo antes de la acera.",
            "freno",
            "frino",
            "frena",
            "Пішохід переходить, і я вчасно гальмую перед тротуаром.",
            "Yo + frenar → freno (регулярне).\nFrino — помилка; frena — «він»."
          ),
          TG(
            "Ellos ___ otra explicación sobre el ángulo muerto del camión.",
            "piden",
            "pido",
            "pedimos",
            "Вони просять ще пояснення щодо сліпої зони вантажівки.",
            "Ellos + pedir → piden (e→i).\nPido — yo; pedimos — nosotros."
          ),
          TG(
            "Yo ___ encender el motor sin calarme en el atasco del centro.",
            "quiero",
            "quero",
            "queremos",
            "Я хочу завести мотор, не заглохнувши в заторі в центрі.",
            "Querer: yo quiero (e→ie).\nQuero — португальський вплив; queremos — «ми»."
          ),
          TD(
            "Instructor: ¿Puedes girar a la derecha en el siguiente semáforo verde?",
            "Sí, puedo girar con el intermitente y sin invadir el carril contrario.",
            "Sí, podo girar con el intermitente y sin invadir el carril contrario.",
            "Sí, puede girar con el intermitente y sin invadir el carril contrario.",
            "Чи зможеш повернути праворуч на наступному зеленому світлофорі?",
            "Відповідь від yo → puedo.",
            [
              "Так, я можу повернути з поворотником і без виїзду на зустрічну смугу.",
              "Помилка: форма podo не існує в іспанській.",
              "Помилка: puede означає «він/вона/Ви», а не «я».",
            ]
          ),
          TD(
            "Instructor: ¿Seguís bien la ruta cuando hay muchas glorietas?",
            "Sí, seguimos el itinerario y no nos perdemos en el carril izquierdo.",
            "Sí, sigo el itinerario y no nos perdemos en el carril izquierdo.",
            "Sí, sigues el itinerario y no nos perdemos en el carril izquierdo.",
            "Чи добре ви тримаєте маршрут, коли багато кільцевих?",
            "Питання до групи → відповідь nosotros: seguimos.",
            [
              "Так, ми йдемо за маршрутом і не губимося на лівій смузі.",
              "Помилка: sigo — форма «я», а відповідає «ми».",
              "Помилка: sigues — форма «ти», не «ми».",
            ]
          ),
          TD(
            "Instructor: ¿Qué hace el alumno cuando el ámbar dura mucho?",
            "Él frena despacio y no acelera hacia el paso de peatones.",
            "Él frenas despacio y no acelera hacia el paso de peatones.",
            "Él freno despacio y no acelera hacia el paso de peatones.",
            "Що робить учень, коли жовтий триває довго?",
            "Підмет él → frena (3ª особа); yo → freno; tú → frenas.",
            [
              "Він гальмує повільно й не прискорює до пішохідного переходу.",
              "Помилка: frenas — форма «ти», підмет él.",
              "Помилка: freno — форма «я».",
            ]
          ),
        ],
      },
      {
        level: "b",
        title: "Los verbos reflexivos",
        rule: "Зворотні дієслова мають займенник me, te, se, nos, os, se: me pongo el casco, nos detenemos en el stop.",
        rules: [
          "Перед виїздом у місто ви кажете: me abrocho el casco, me subo a la moto por la izquierda, me coloco en el carril derecho. Дія спрямована на суб’єкта: levantarse la moto, caerse en la acera, detenerse en semáforo en rojo.",
          "У діалозі з examinador: ¿Te sientes seguro en la glorieta? — Me siento mejor cuando miro el retrovisor. Для nosotros: nos cruzamos con un autobús → nos detenemos. Не забувайте займенник: subo без me — неправильно, якщо дієслово reflexivo.",
        ],
        compare: [
          "УКР: «Я одягаю шолом» — me pongo el casco, не solo pongo без me для ponerse.",
          "ENG: put on (reflexive in Spanish) → me pongo; feel → me siento.",
        ],
        forms: [
          "особа|займенник|приклад",
          "yo|me|me detengo en el stop",
          "tú|te|te abrochas el casco",
          "él / ella / usted|se|se señaliza con el intermitente",
          "nosotros|nos|nos esperamos en la acera",
          "vosotros|os|os quitáis el guante un momento",
          "ellos / ustedes|se|se alejan del ángulo muerto",
        ],
        mistakes: [
          "Detengo en rojo без se, якщо маєте на увазі «зупиняюся»: me detengo / nos detenemos.",
          "Te siento bien для відповіді про себе — me siento; te стосується співрозмовника.",
        ],
        example: "Me pongo el casco homologado y me ajusto el retrovisor antes de arrancar.",
        exampleTr: "Я одягаю сертифікований шолом і регулюю дзеркало перед стартом.",
        examples: [
          "El alumno se cae a baja velocidad, pero se levanta sin dañar la moto.",
          "Nos preparamos en el aparcamiento y nos dirigimos hacia la ruta del examen.",
          "¿Te acuerdas de mirar el ángulo muerto antes de cambiar al carril izquierdo?",
        ],
        examplesTr: [
          "Учень падає на малій швидкості, але піднімається без пошкодження мотоцикла.",
          "Ми готуємося на парковці й рушаємо на маршрут іспиту.",
          "Ти пам’ятаєш подивитися в мертву зону перед переходом на ліву смугу?",
        ],
        ex: [
          TG(
            "Yo ___ pongo los guantes antes de entrar en la calzada mojada.",
            "me",
            "te",
            "se",
            "Я одягаю рукавички перед виїздом на мокру проїжджу частину.",
            "Yo + ponerse → me pongo.\nTe — «ти»; se — «він/вона»."
          ),
          TG(
            "Nosotros ___ detenemos cuando el semáforo está en rojo junto al cruce escolar.",
            "nos",
            "os",
            "se",
            "Ми зупиняємося, коли світлофор червоний біля шкільного переходу.",
            "Nosotros + detenerse → nos detenemos.\nOs — vosotros; se — ellos."
          ),
          TG(
            "El conductor del coche ___ acerca demasiado a nuestra moto en el atasco.",
            "se",
            "me",
            "te",
            "Водій легковика наближається надто близько до нашого мото в заторі.",
            "Él + acercarse → se acerca.\nMe/te не підходять до «він»."
          ),
          TG(
            "¿Tú ___ sientes inseguro al adelantar junto a la línea continua?",
            "te",
            "me",
            "se",
            "Тобі небезпечно почуваєтьсяся при обгіні біля суцільної лінії?",
            "Pregunta a tú → te sientes.\nMe — «я»; se — «він»."
          ),
          TG(
            "Vosotros ___ señalizáis tarde al salir de la glorieta interior.",
            "os",
            "nos",
            "se",
            "Ви пізно вмикаєте поворотник, виїжджаючи з внутрішньої кільцевої.",
            "Vosotros + señalizarse → os señalizáis.\nNos — mi; se — ellos."
          ),
          TG(
            "Ella ___ sube a la moto por el lado izquierdo del caballete.",
            "se",
            "me",
            "os",
            "Вона сідає на мотоцикл зліва від підніжки.",
            "Ella + subirse → se sube.\nMe/os — інші особи."
          ),
          TG(
            "Yo ___ acuerdo de bajar la velocidad en la zona de treinta.",
            "me",
            "te",
            "le",
            "Я пам’ятаю знизити швидкість у зоні тридцяти.",
            "Acordarse: me acuerdo.\nTe — ти; le — indirecto іншій особі."
          ),
          TG(
            "Ustedes ___ alejan del paso de peatones cuando el peatón ya cruza.",
            "se",
            "nos",
            "me",
            "Ви від’їжджаєте від пішохідного переходу, коли пішохід уже йде.",
            "Ustedes + alejarse → se alejan.\nNos/me — інші займенники."
          ),
          TG(
            "Nosotros ___ encontramos en la rampa del aparcamiento subterráneo.",
            "nos",
            "os",
            "se",
            "Ми зустрічаємося на рампі підземного паркінгу.",
            "Encontrarse: nos encontramos.\nOs/se — не для nosotros."
          ),
          TD(
            "Instructor: ¿Te abrochas bien el casco antes de cruzar la glorieta?",
            "Sí, me abrocho la correa y compruebo el retrovisor central.",
            "Sí, te abrocho la correa y compro el retrovisor central.",
            "Sí, se abrocho la correa y compro el retrovisor central.",
            "Чи добре застібнув шолом перед в’їздом на кільцеву?",
            "Відповідь від yo → me abrocho.",
            [
              "Так, застібую ремінь і перевіряю центральне дзеркало.",
              "Помилка: te abrocho — «я застібую тобі».",
              "Помилка: se abrocho — займенник «вона/він» для «я».",
            ]
          ),
          TD(
            "Instructor: ¿Os distraéis cuando habla el examinador por el pinganillo?",
            "No, nos centramos en la calzada y en el límite de cincuenta.",
            "No, os centramos en la calzada y en el límite de cincuenta.",
            "No, me centramos en la calzada y en el límite de cincuenta.",
            "Чи відволікаєтеся, коли екзаменатор говорить у гарнітуру?",
            "Vosotros → nos centramos у відповіді від групи.",
            [
              "Ні, зосереджуємося на проїжджій частині й обмеженні п’ятдесят.",
              "Помилка: os centramos — змішані особи.",
              "Помилка: me centramos — me не узгоджено з «ми».",
            ]
          ),
          TD(
            "Instructor: ¿Se detiene usted siempre en el stop de la esquina estrecha?",
            "Sí, me detengo por completo antes de ceder el paso a la derecha.",
            "Sí, te detienes por completo antes de ceder el paso a la derecha.",
            "Sí, se detienes por completo antes de ceder el paso a la derecha.",
            "Чи завжди зупиняєтеся на stop на вузькому розі?",
            "Usted із відповіддю від себе у розмові з інструктором → me detengo.",
            [
              "Так, повністю зупиняюся перед тим, як поступитися дорогою праворуч.",
              "Помилка: te detienes — звертання «ти».",
              "Помилка: se detienes — змішання se і форми tú.",
            ]
          ),
        ],
      },
      {
        level: "b",
        title: "Artículo + sustantivo + adjetivo",
        rule: "Порядок: артикль + іменник + прикметник. Рід і число мають збігатися: la moto roja, los cascos nuevos.",
        rules: [
          "На маршруті A2 називають la señal vertical pequeña, el semáforo en ámbar, la línea continua blanca, el carril izquierdo prohibido. Прикметник після іменника: un casco integral homologado, una falta eliminatoria grave.",
          "Множина: las luces de posición encendidas, los retrovisores bien ajustados. Чоловічий/жіночий рід: el cruce peligroso, la calzada estrecha, el ángulo muerto del camión.",
        ],
        compare: [
          "УКР: прикметник зазвичай перед іменником («червоний світлофор»); іспанською часто після: el semáforo rojo.",
          "ENG: a red traffic light → un semáforo rojo (adjective after noun).",
        ],
        forms: [
          "приклад|форма",
          "el casco integral|masc. sing.",
          "la moto ligera|fem. sing.",
          "los peatones atentos|masc. pl.",
          "las señales horizontales|fem. pl.",
          "una falta leve|fem. sing.",
        ],
        mistakes: [
          "La señal pequeña, не el señal: señal — жіночий рід.",
          "Carril izquierdo prohibido: carril чоловічий → izquierdo, не izquierda.",
        ],
        example: "Llevo un casco integral negro y unos guantes de verano homologados.",
        exampleTr: "Я маю чорний інтегральний шолом і сертифіковані літні рукавички.",
        examples: [
          "La señal de ceda el paso está clara junto a la glorieta nueva.",
          "El examinador anota una falta deficiente si no miras el retrovisor.",
          "Circulo por el carril derecho porque el izquierdo está reservado a buses.",
        ],
        examplesTr: [
          "Знак «Поступися дорогою» чіткий біля нової кільцевої.",
          "Екзаменатор фіксує серйозний недолік, якщо ти не дивишся в дзеркало.",
          "Їду правою смугою, бо ліва зарезервована для автобусів.",
        ],
        ex: [
          TG(
            "Veo la ___ roja fija en el semáforo del paso de peatones.",
            "luz",
            "luca",
            "luza",
            "Я бачу червоне постійне світло на світлофорі пішохідного переходу.",
            "Luz жін. одн. → la luz roja.\nLuca/luza — не існують."
          ),
          TG(
            "El alumno lleva un ___ integral ajustado bajo la barbilla.",
            "casco",
            "casca",
            "cascos",
            "Учень має щільно підігнаний інтегральний шолом під підборіддям.",
            "Un casco integral — чол. одн.\nCasca — помилка; cascos — множина."
          ),
          TG(
            "Hay una ___ continua entre los dos carriles urbanos.",
            "línea",
            "linea",
            "líneas",
            "Між двома міськими смугами є суцільна лінія.",
            "Una línea — жін. з наголосом.\nLinea без наголосу — орфографія; líneas — множина тут зайва з una."
          ),
          TG(
            "Los ___ esperan detrás de la línea antes de cruzar con el semáforo en verde.",
            "peatones",
            "peatona",
            "peatón",
            "Пішоходи чекають за лінією перед переходом на зелений світлофор.",
            "Los peatones — мн. чол.\nPeatona — одн.; peatón — без артикля мн."
          ),
          TG(
            "Necesito el ___ izquierdo solo para adelantar al autobús.",
            "carril",
            "carriles",
            "carrile",
            "Мені потрібна ліва смуга лише для обгону автобуса.",
            "El carril — чол. одн.\nCarriles — множина; carrile — не існує."
          ),
          TG(
            "Es una falta ___ por circular sin intermitente en la rotonda.",
            "leve",
            "leves",
            "levo",
            "Їзда без поворотника на кільцевій — легкий недолік.",
            "Una falta leve — жін. одн.\nLeves — мн.; levo — не прикметник."
          ),
          TG(
            "El ___ de velocidad en esta avenida es de cincuenta.",
            "límite",
            "límites",
            "limita",
            "Обмеження швидкості на цій авеніді — п’ятдесят.",
            "El límite — чол. одн.\nLímites — множина; limita — дієслово."
          ),
          TG(
            "La calzada ___ obliga a reducir marcha antes de la curva.",
            "mojada",
            "mojado",
            "mojadas",
            "Мокра проїжджа частина змушує знизити передачу перед поворотом.",
            "La calzada → mojada (fem.).\nMojado — чол.; mojadas — мн."
          ),
          TG(
            "Aparco la moto en una ___ libre cerca del bordillo.",
            "plaza",
            "plazo",
            "plazas",
            "Паркую мото на вільному місці біля бордюра.",
            "Una plaza (de aparcamiento) — жін.\nPlazo — строк; plazas — множина з una."
          ),
          TD(
            "Instructor: ¿Ves el retrovisor derecho bien orientado?",
            "Sí, veo el retrovisor derecho limpio y bien fijado.",
            "Sí, veo la retrovisor derecho limpio y bien fijado.",
            "Sí, veo los retrovisor derecho limpio y bien fijado.",
            "Чи бачиш праве дзеркало правильно налаштованим?",
            "Retrovisor чол. одн. → el retrovisor derecho.",
            [
              "Так, бачу праве дзеркало чистим і добре закріпленим.",
              "Помилка: la retrovisor — жіночий артикль до чоловічого іменника.",
              "Помилка: los retrovisor — множина й родова помилка.",
            ]
          ),
          TD(
            "Instructor: ¿Qué tipo de falta es no parar en el stop?",
            "Es una falta eliminatoria si compromete la seguridad del cruce.",
            "Es un falta eliminatoria si compromete la seguridad del cruce.",
            "Es una faltas eliminatoria si compromete la seguridad del cruce.",
            "Який тип недоліку — не зупинитися на stop?",
            "Falta жін. → una falta eliminatoria.",
            [
              "Це дискваліфікуючий недолік, якщо порушує безпеку перехрестя.",
              "Помилка: un falta — чоловічий артикль до жіночого іменника.",
              "Помилка: una faltas — не узгоджено число.",
            ]
          ),
          TD(
            "Instructor: ¿Circuláis con las luces de cruce encendidas de día?",
            "Sí, llevamos las luces de cruce encendidas en túnel y en lluvia ligera.",
            "Sí, llevo las luces de cruce encendidas en túnel y en lluvia ligera.",
            "Sí, lleváis las luces de cruce encendidas en túnel y en lluvia ligera.",
            "Чи їдете з увімкненим ближнім світлом удень?",
            "Питання vosotros → llevaos context: llevaMOS у відповіді групи nosotros.",
            [
              "Так, вмикаємо ближнє світло в тунелі й при легкому дощі.",
              "Помилка: llevo — «я», а відповідає «ми».",
              "Помилка: lleváis — друга особа мн., відповідь від «ми».",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Pretérito indefinido",
        rule: "Indefinido — завершена дія в минулому в конкретний момент: ayer frené, el examinador señaló una falta.",
        rules: [
          "Після уроку розповідаєте: ayer adelanté mal, me detuve tarde en el stop, el instructor corrigió mi posición en la glorieta. Закінчення -ar: -é, -aste, -ó; -er/-ir: -í, -iste, -ió.",
          "Не плутайте з imperfecto: учора один раз — indefinido (Pasé el semáforo en ámbar); звичка раніше — imperfecto. Маркери: ayer, el martes, hace un momento, la semana pasada.",
        ],
        compare: [
          "УКР: «Учора я зупинився» — ayer me detuve (завершено).",
          "ENG: stopped yesterday → me detuve / frené, not me detenía.",
        ],
        forms: [
          "особа|frenar (-ar)|circular (-ar)|pedir (-ir)",
          "yo|frené|circulé|pedí",
          "tú|frenaste|circulaste|pediste",
          "él / ella / usted|frenó|circuló|pidió",
          "nosotros|frenamos|circulamos|pedimos",
          "ellos / ustedes|frenaron|circulieron|pidieron",
        ],
        mistakes: [
          "Ayer circulo — теперішній час; потрібно circulé або circulé por el carril.",
          "Pidió з наголосом для él; pedio без наголосу — помилка.",
        ],
        example: "Ayer frené antes del paso de peatones y el examinador no anotó ninguna falta.",
        exampleTr: "Учора я загальмував перед пішохідним переходом, і екзаменатор не зафіксував жодного недоліку.",
        examples: [
          "El martes pasado giré mal en la glorieta exterior y perdí la orientación.",
          "Hace un momento el semáforo pasó a verde y arranqué sin calarme.",
          "La semana pasada aparqué la moto en doble fila y recibí una falta leve.",
        ],
        examplesTr: [
          "Минулий вівторок я неправильно повернув на зовнішній кільцевій і загубив орієнтир.",
          "Щойно світлофор став зеленим, і я тронувся, не заглохнувши.",
          "Минулого тижня припаркував мото в подвійний ряд і отримав легкий недолік.",
        ],
        ex: [
          TG(
            "Ayer yo ___ en seco cuando el coche frenó delante en el atasco.",
            "frené",
            "freno",
            "frenaba",
            "Учора я різко загальмував, коли авто зупинилося попереду в заторі.",
            "Ayer + yo → indefinido frené.\nFreno — presente; frenaba — imperfecto."
          ),
          TG(
            "El examinador ___ una falta deficiente por no señalizar en la rotonda.",
            "anotó",
            "anota",
            "anotaba",
            "Екзаменатор зафіксував серйозний недолік за відсутність сигналу на кільцевій.",
            "Завершена дія → anotó.\nAnota — зараз; anotaba — фон."
          ),
          TG(
            "Nosotros ___ la ruta completa el jueves sin entrar al carril bus.",
            "recorrimos",
            "recorremos",
            "recorríamos",
            "У четвер ми проїхали весь маршрут, не заїжджаючи на автобусну смугу.",
            "El jueves — маркер indefinido: recorrimos.\nRecorremos — тепер; recorríamos — звичка."
          ),
          TG(
            "Tú ___ demasiado cerca del bordillo en la calle estrecha ayer.",
            "circulaste",
            "circulas",
            "circulabas",
            "Учора ти їхав занадто близько до бордюра на вузькій вулиці.",
            "Ayer + tú → circulaste.\nCirculas — presente; circulabas — imperfecto."
          ),
          TG(
            "La moto ___ en el semáforo porque solté el embrague de golpe.",
            "se caló",
            "se cala",
            "se calaba",
            "Мото заглох на світлофорі, бо різко відпустив зчеплення.",
            "Одноразова подія → se caló.\nSe cala — зараз; se calaba — фон."
          ),
          TG(
            "Yo ___ el intermitente izquierdo antes de cambiar de carril la semana pasada.",
            "olvidé",
            "olvido",
            "olvidaba",
            "Минулого тижня я забув лівий поворотник перед зміною смуги.",
            "La semana pasada → olvidé.\nOlvido — тепер; olvidaba — звично."
          ),
          TG(
            "Ellos ___ el paso de peatones sin reducir en la avenida principal.",
            "cruzaron",
            "cruzan",
            "cruzaban",
            "Вони проїхали перехід без зниження швидкості на головній авеніді.",
            "Завершена подія → cruzaron.\nCruzan — зараз; cruzaban — опис фону."
          ),
          TG(
            "¿Tú ___ al examinador que no veías bien la señal de stop?",
            "pediste",
            "pides",
            "pedías",
            "Ти попросив екзаменатора, бо погано бачив знак stop?",
            "Питання про минулу дію → pediste.\nPides — теперішній; pedías — imperfecto."
          ),
          TG(
            "Hace un momento yo ___ el límite de cuarenta en la zona escolar.",
            "respeté",
            "respeto",
            "respetaba",
            "Щойно я дотримався обмеження сорок у школярській зоні.",
            "Hace un momento → respeté.\nRespeto — зараз; respetaba — звичка."
          ),
          TD(
            "Instructor: ¿Qué pasó ayer en la glorieta de la plaza mayor?",
            "Giré tarde y un turismo tocó la bocina, pero no chocamos.",
            "Giro tarde y un turismo tocó la bocina, pero no chocamos.",
            "Giraba tarde y un turismo tocó la bocina, pero no chocamos.",
            "Що сталося учора на кільцевій головної площі?",
            "Ayer — indefinido: Giré.",
            [
              "Повернув пізно, легковик посигналив, але зіткнення не було.",
              "Помилка: giro — теперішній час у розповіді про вчора.",
              "Помилка: giraba — тривала/звична дія, не разовий інцидент.",
            ]
          ),
          TD(
            "Instructor: ¿Adelantaste donde había línea continua el martes?",
            "No, no adelanté y esperé un tramo con línea discontinua.",
            "No, no adelanto y esperé un tramo con línea discontinua.",
            "No, no adelantaba y esperé un tramo con línea discontinua.",
            "Чи обганяв там, де була суцільна лінія, у вівторок?",
            "Negativa в минулому: no adelanté.",
            [
              "Ні, не обганяв і почекав ділянку з переривчастою лінією.",
              "Помилка: no adelanto — теперішній час.",
              "Помилка: no adelantaba — фон, не відмова в конкретний день.",
            ]
          ),
          TD(
            "Instructor: ¿Cómo terminó la prueba de aparcamiento en la semana pasada?",
            "Aparqué paralelo a la acera y el examinador dio por buena la maniobra.",
            "Aparco paralelo a la acera y el examinador dio por buena la maniobra.",
            "Aparcaré paralelo a la acera y el examinador dio por buena la maniobra.",
            "Як закінчилася вправа з паркування минулого тижня?",
            "La semana pasada → aparqué у першій частині.",
            [
              "Припаркував паралельно до тротуару, і екзаменатор зарахував маневр.",
              "Помилка: aparco — теперішній час.",
              "Помилка: aparcaré — майбутній час.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Pretérito perfecto compuesto",
        rule: "Perfecto: haber + participio. Результат або дія, пов’язана з теперішнім: hoy he frenado, esta mañana he aparcado bien.",
        rules: [
          "Після маршруту: hoy he respetado el límite, ya he completado la glorieta sin faltas, ¿has mirado el retrovisor? Participio: -ado/-ido; неправильні: hecho, visto, dicho.",
          "Маркери: hoy, esta semana, ya, todavía no, desde hace. На відміну від indefinido, якщо час ще «відкритий» сьогодні — often perfecto: Hoy he circulado por el centro.",
        ],
        compare: [
          "УКР: «Сьогодні я вже проїхав кільцеву» — Hoy ya he recorrido la glorieta.",
          "ENG: have + past participle → he circulado, not he circulo.",
        ],
        forms: [
          "особа|haber|приклад з participio",
          "yo|he|he frenado",
          "tú|has|has visto la señal",
          "él / ella / usted|ha|ha aparcado",
          "nosotros|hemos|hemos respetado el límite",
          "vosotros|habéis|habéis aprendido",
          "ellos / ustedes|han|han corregido",
        ],
        mistakes: [
          "Yo he freno — не можна indicativo після haber; лише participio: he frenado.",
          "Hemos visto — particpio visto, не *vedido.",
        ],
        example: "Hoy he circulado por el carril derecho y he evitado el carril bus.",
        exampleTr: "Сьогодні я їхав правою смугою й уникнув автобусної смуги.",
        examples: [
          "Esta mañana he aprendido a mirar el ángulo muerto antes de girar.",
          "Ya hemos terminado la vuelta de examen sin ninguna falta eliminatoria.",
          "¿Has comprobado el intermitente trasero antes de salir del aparcamiento?",
        ],
        examplesTr: [
          "Цього ранку я навчився дивитися в мертву зону перед поворотом.",
          "Ми вже завершили коло іспиту без дискваліфікуючих недоліків.",
          "Чи перевірив ти задній поворотник перед виїздом з парковки?",
        ],
        ex: [
          TG(
            "Hoy yo ___ respetado el límite de treinta en la calle residencial.",
            "he",
            "ha",
            "hemos",
            "Сьогодні я дотримувався обмеження тридцять на житловій вулиці.",
            "Yo + hoy → he respetado.\nHa — él; hemos — nosotros."
          ),
          TG(
            "¿Tú ya ___ mirado el retrovisor antes de abrir el intermitente?",
            "has",
            "he",
            "han",
            "Ти вже подивився в дзеркало перед увімкненням поворотника?",
            "Tú + ¿...? → has mirado.\nHe — yo; han — ellos."
          ),
          TG(
            "El examinador ___ señalado que la maniobra en la glorieta es correcta.",
            "ha",
            "he",
            "has",
            "Екзаменатор указав, що маневр на кільцевій правильний.",
            "El examinador → ha señalado.\nHe/has — інші особи."
          ),
          TG(
            "Nosotros ___ completado la ruta urbana sin pisar el paso de peatones.",
            "hemos",
            "habéis",
            "han",
            "Ми завершили міський маршрут, не наїхавши на пішохідний перехід.",
            "Nosotros → hemos completado.\nHabéis — vosotros; han — ellos."
          ),
          TG(
            "Esta tarde yo ___ visto un atasco largo junto al semáforo en ámbar.",
            "he",
            "has",
            "ha",
            "Цього вечора я бачив довгий затор біля світлофора на жовтому.",
            "Yo + esta tarde → he visto.\nHas/ha — не для yo."
          ),
          TG(
            "Vosotros ___ practicado el aparcamiento en batería dos veces hoy.",
            "habéis",
            "hemos",
            "han",
            "Ви сьогодні двічі відпрацьовували паркування в ряд.",
            "Vosotros → habéis practicado.\nHemos — nosotros; han — ellos."
          ),
          TG(
            "¿Usted ya ___ entregado la documentación del permiso A2?",
            "ha",
            "he",
            "has",
            "Ви вже подали документи на права A2?",
            "Usted → ha entregado.\nHe/has — yo/tú."
          ),
          TG(
            "Los alumnos ___ corregido la posición en el carril tras la falta leve.",
            "han",
            "ha",
            "habéis",
            "Учні виправили позицію на смузі після легкого недоліку.",
            "Los alumnos → han corregido.\nHa — одн.; habéis — vosotros."
          ),
          TG(
            "Todavía no ___ encontrado una plaza amplia para aparcar la moto.",
            "he",
            "ha",
            "hemos",
            "Я ще не знайшов просторого місця для паркування мото.",
            "За контекстом речення mono yo → he encontrado.\nHa — él; hemos — ми (можливо, але речення impersonal singular student)."
          ),
          TD(
            "Instructor: ¿Qué habéis hecho después del semáforo en rojo?",
            "Hemos arrancado suave y hemos señalizado al entrar en la glorieta.",
            "Hemos arrancado suave y señalizamos al entrar en la glorieta.",
            "Arrancamos suave y hemos señalizado al entrar en la glorieta.",
            "Що ви зробили після червоного світлофора?",
            "Питання про сьогоднішній результат → hemos + participios.",
            [
              "Ми м’яко тронулися й увімкнули поворотник при в’їзді на кільцеву.",
              "Помилка: señalizamos — indefinido/presente, не perfecto пара.",
              "Помилка: arrancamos — без haber у відповіді на «qué habéis hecho».",
            ]
          ),
          TD(
            "Instructor: ¿Has aprendido algo nuevo en la clase de hoy?",
            "Sí, he aprendido a frenar antes de la línea de detención del stop.",
            "Sí, aprendí a frenar antes de la línea de detención del stop.",
            "Sí, aprendía a frenar antes de la línea de detención del stop.",
            "Чи навчився чогось нового на сьогоднішньому занятті?",
            "Hoy / clase de hoy → perfecto: he aprendido.",
            [
              "Так, навчився гальмувати перед лінією зупинки на stop.",
              "Помилка: aprendí — завершена вчорашня дія, не прив’язка до сьогодні.",
              "Помилка: aprendía — imperfecto, не результат уроку сьогодні.",
            ]
          ),
          TD(
            "Instructor: ¿Han circulado ustedes ya por la autovía de acceso?",
            "Sí, hemos circulado a noventa respetando la señalización.",
            "Sí, circulamos a noventa respetando la señalización.",
            "Sí, circulábamos a noventa respetando la señalización.",
            "Чи вже їхали ви по в’їзній швидкісній дорозі?",
            "Ya + ustedes → hemos circulado у відповіді grupo.",
            [
              "Так, їхали дев’яносто, дотримуючись знаків.",
              "Помилка: circulamos — теперішній час.",
              "Помилка: circulábamos — минулий фон, не досвід «уже».",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Las preposiciones",
        rule: "Прийменники з’єднують слова: en la calzada, a la glorieta, de la acera, hacia el cruce, entre carriles.",
        rules: [
          "У місті: en el semáforo, en ámbar, a la derecha, de día, desde el aparcamiento hasta el cruce, entre la acera y la línea continua, sobre la calzada mojada, hacia la salida de la rotonda.",
          "En + місце дії: en el carril izquierdo. A + напрямок: voy a la glorieta. De + походження: salgo de la acera. Hasta + межа: hasta el paso de peatones. Entre + два об’єкти: entre dos turismos.",
        ],
        compare: [
          "УКР: «На світлофорі» — en el semáforo, не a el semáforo для статичного місця.",
          "ENG: at the traffic light → en el semáforo; toward the crossing → hacia el cruce.",
        ],
        forms: [
          "прийменник|приклад",
          "en|en el carril derecho",
          "a|giramos a la izquierda",
          "de|salimos de la rotonda",
          "desde|desde el stop hasta la glorieta",
          "hasta|hasta la señal vertical",
          "entre|entre el autobús y la acera",
          "sobre|sobre la línea discontinua",
          "hacia|hacia la salida de la autovía",
        ],
        mistakes: [
          "Giro a la derecha — a + напрям; не en la derecha для руху «куди».",
          "Desde el semáforo hasta el cruce — обидва потрібні для відрізка; не solo hasta без desde, коли описуєте ділянку.",
        ],
        example: "Circulo desde el aparcamiento hasta el cruce y giro a la derecha en la glorieta.",
        exampleTr: "Їду від парковки до перехрестя й повертаю праворуч на кільцевій.",
        examples: [
          "El examinador habla en el pinganillo durante la maniobra en la calzada estrecha.",
          "Hay que reducir la velocidad en la zona escolar entre las ocho y las diecisiete.",
          "Avanzamos hacia el paso de peatones con el semáforo en ámbar intermitente.",
        ],
        examplesTr: [
          "Екзаменатор говорить у гарнітурі під час маневру на вузькій проїжджій частині.",
          "Треба знизити швидкість у школярській зоні між восьмою й сімнадцятою.",
          "Рухаємося до пішохідного переходу з мигаючим жовтим на світлофорі.",
        ],
        ex: [
          TG(
            "Frenamos ___ la línea de detención antes del paso de peatones.",
            "en",
            "a",
            "hacia",
            "Гальмуємо на лінії зупинки перед пішохідним переходом.",
            "Статична точка на дорозі → en la línea.\nA/hacia — напрям, не позиція на лінії."
          ),
          TG(
            "Giramos ___ la izquierda al salir de la glorieta interior.",
            "a",
            "en",
            "de",
            "Повертаємо ліворуч, виїжджаючи з внутрішньої кільцевої.",
            "Напрям повороту → a la izquierda.\nEn — місце; de — звідки."
          ),
          TG(
            "Salimos ___ la acera solo cuando el examinador lo autoriza.",
            "de",
            "en",
            "a",
            "З’їжджаємо з тротуару лише коли екзаменатор дозволяє.",
            "Походження руху → de la acera.\nEn/a — не «зніманняся з»."
          ),
          TG(
            "Circulamos ___ el carril derecho mientras el izquierdo está ocupado.",
            "en",
            "a",
            "hacia",
            "Їдемо у правій смузі, поки ліва зайнята.",
            "Позиція на смузі → en el carril derecho.\nA/hacia — напрям, не «у смузі»."
          ),
          TG(
            "El curso urbano va desde el aparcamiento ___ la glorieta del hospital.",
            "hasta",
            "en",
            "de",
            "Міський курс іде від парковки до кільцевої біля лікарні.",
            "Pareja desde… hasta → hasta la glorieta.\nEn/de не закривають відрізок до цілі."
          ),
          TG(
            "Paramos ___ el semáforo en rojo sin invadir el cruce.",
            "en",
            "a",
            "hacia",
            "Зупиняємося на червоному світлофорі, не заїжджаючи на перехрестя.",
            "Зупинка в точці → en el semáforo.\nA/hacia — рух до, не стоянка на."
          ),
          TG(
            "Dejamos espacio ___ el turismo y la acera al aparcar en paralelo.",
            "entre",
            "en",
            "sobre",
            "Залишаємо місце між легковиком і тротуаром при паралельному паркуванні.",
            "Проміжок між двома об’єктами → entre.\nEn/sobre — не «між»."
          ),
          TG(
            "La moto avanza ___ el paso de peatones con el intermitente encendido.",
            "hacia",
            "de",
            "desde",
            "Мото рухається до пішохідного переходу з увімкненим поворотником.",
            "Напрям руху до точки → hacia.\nDe/desde — від, не до."
          ),
          TG(
            "No aparques ___ la línea amarilla que bordea la calzada.",
            "sobre",
            "en",
            "entre",
            "Не паркуй на жовтій лінії вздовж проїжджої частини.",
            "Фізично на лінії → sobre la línea.\nEn la línea рідше; entre не підходить."
          ),
          TD(
            "Instructor: ¿Por dónde entramos en la glorieta desde esta calle?",
            "Entramos por el carril derecho y salimos hacia la avenida principal.",
            "Entramos en el carril derecho y salimos en la avenida principal.",
            "Entramos a el carril derecho y salimos de la avenida principal.",
            "Куди в’їжджаємо на кільцеву з цієї вулиці?",
            "Entrada por carril → por; salida con напрям → hacia la avenida.",
            [
              "В’їжджаємо правою смугою й виїжджаємо на головну авеніду.",
              "Помилка: salimos en — потрібен напрям hacia/de hacia.",
              "Помилка: a el і de la avenida плутають напрямок виїзду.",
            ]
          ),
          TD(
            "Instructor: ¿Dónde esperáis al examinador antes de la ruta?",
            "Esperamos en la acera ancha junto al aparcamiento subterráneo.",
            "Esperamos a la acera ancha junto al aparcamiento subterráneo.",
            "Esperamos hacia la acera ancha junto al aparcamiento subterráneo.",
            "Де ви чекаєте екзаменатора перед маршрутом?",
            "Місце очікування → en la acera.",
            [
              "Чекаємо на широкому тротуарі біля підземного паркінгу.",
              "Помилка: a la acera — рух до, не перебування на.",
              "Помилка: hacia — напрям, не локація.",
            ]
          ),
          TD(
            "Instructor: ¿Hasta dónde seguimos el carril bus hoy?",
            "Seguimos en el carril bus hasta la señal que prohíbe motos.",
            "Seguimos por el carril bus en la señal que prohíbe motos.",
            "Seguimos desde el carril bus hasta la señal que prohíbe motos.",
            "Доки їдемо сьогодні автобусною смугою?",
            "Hasta + кінцева межа: hasta la señal; en el carril — позиція.",
            [
              "Їдемо автобусною смугою до знака, що забороняє мото.",
              "Помилка: en la señal замість hasta la señal для межі ділянки.",
              "Помилка: desde — початок, а питають про кінець.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Preposiciones",
        rule: "Por — шлях, причину, тривалість; para — мету, призначення, кінцевий строк: por la ciudad, para aprender.",
        rules: [
          "Por: circulo por el centro, por el túnel, freno por el semáforo en rojo (причина), voy a examen por la mañana (час). Para: casco para el examen, marcha para la glorieta, licencia para circular.",
          "На мото: paso por la glorieta (маршрутом через), paro para ceder el paso (мета зупинки), trabajo para sacar el permiso A2. Не міняйте: *para la calle cuando маєте на увазі маршрут → por la calle.",
        ],
        compare: [
          "УКР: «Їду містом» — circulo por la ciudad; «для іспиту» — para el examen.",
          "ENG: through / along → por; in order to / for → para.",
        ],
        forms: [
          "por|para",
          "lugar / camino|por la ruta urbana|para llegar al cruce",
          "motivo|freno por el atasco|para evitar una falta",
          "tiempo|por la tarde|para mañana a las ocho",
          "destino / fin|paso por la glorieta|salgo para la autovía",
        ],
        mistakes: [
          "Voy para Madrid коли описуєте щоденний маршрут іспиту в межах міста — частіше salgo hacia / circulo por, не para Madrid якщо це не далека ціль уроку.",
          "Para tres horas у значенні «протягом» → por tres horas, не para.",
        ],
        example: "Circulo por el barrio residencial para practicar el límite de treinta.",
        exampleTr: "Їду житловим кварталом, щоб відпрацювати обмеження тридцять.",
        examples: [
          "Pasamos por debajo del paso elevado antes de entrar en el carril de aceleración.",
          "Llevo chaleco reflectante para el examen de circulación de moto.",
          "El instructor repite la consigna por el pinganillo para que no te distraigas.",
        ],
        examplesTr: [
          "Проїжджаємо під естакадою перед виходом на смугу розгону.",
          "Маю світловідбивний жилет для іспиту з руху на мото.",
          "Інструктор повторює команду в гарнітурі, щоб ти не відволікався.",
        ],
        ex: [
          TG(
            "Hoy practicamos ___ la calle comercial sin adelantar en línea continua.",
            "por",
            "para",
            "a",
            "Сьогодні тренуємося комерційною вулицею без обгону на суцільній лінії.",
            "Маршрут через вулицю → por la calle.\nPara — мета; a — напрям без por."
          ),
          TG(
            "Reduzco la velocidad ___ respetar el límite junto al colegio.",
            "para",
            "por",
            "en",
            "Знижую швидкість, щоб дотриматися обмеження біля школи.",
            "Мета дії → para + infinitivo.\nPor respetar — причина інакше; en — не мета."
          ),
          TG(
            "El examinador vuelve ___ el pinganillo cada vez que te acercas al stop.",
            "por",
            "para",
            "hacia",
            "Екзаменатор знову говорить у гарнітурі щоразу, коли ти під’їжджаєш до stop.",
            "Канал зв’язку → por el pinganillo.\nPara — мета; hacia — напрям."
          ),
          TG(
            "Salimos temprano ___ no perder el turno de circulación.",
            "para",
            "por",
            "desde",
            "Виходимо рано, щоб не пропустити зміну з руху.",
            "Мета → para no perder.\nPor no perder нестандартно; desde — від."
          ),
          TG(
            "Ayer circulé ___ el túnel urbano con las luces de cruce encendidas.",
            "por",
            "para",
            "en",
            "Учора їхав міським тунелем з увімкненим ближнім світлом.",
            "Проїзд через тунель → por el túnel.\nPara — мета; en рідше для тунелю як траси."
          ),
          TG(
            "Esta plaza es ___ motos ligeras, no para turismos grandes.",
            "para",
            "por",
            "sobre",
            "Це місце для легких мото, не для великих легковиків.",
            "Призначення → para motos.\nPor motos — не «для»; sobre — на."
          ),
          TG(
            "No puedo hablar mucho ___ el ruido del escape en parado.",
            "por",
            "para",
            "a",
            "Не можу багато говорити через шум вихлопу на холостому ходу.",
            "Причина → por el ruido.\nPara — мета; a — напрям."
          ),
          TG(
            "Compré unas gafas nuevas ___ proteger los ojos del viento en ruta.",
            "para",
            "por",
            "entre",
            "Купив нові окуляри, щоб захистити очі від вітру на маршруті.",
            "Ціль покупки → para proteger.\nPor proteger — не мета; entre — між."
          ),
          TG(
            "Repetimos la glorieta tres veces ___ mejorar la señalización.",
            "para",
            "por",
            "hasta",
            "Повторили кільцеву три рази, щоб покращити сигналізацію.",
            "Мета повторення → para mejorar.\nPor mejorar — причина без цілі; hasta — до."
          ),
          TD(
            "Instructor: ¿Por qué paras antes del paso de peatones?",
            "Paro para que el peatón termine de cruzar con seguridad.",
            "Paro por que el peatón termine de cruzar con seguridad.",
            "Paro para el peatón termine de cruzar con seguridad.",
            "Чому зупиняєшся перед пішохідним переходом?",
            "Мета зупинки → para que + subjuntivo.",
            [
              "Зупиняюся, щоб пішохід безпечно закінчив перехід.",
              "Помилка: por que — не конструкція мети para que.",
              "Помилка: para + indicativo без que.",
            ]
          ),
          TD(
            "Instructor: ¿Vais por la avenida o por el parque paralelo?",
            "Vamos por la avenida porque el límite está mejor señalizado.",
            "Vamos para la avenida porque el límite está mejor señalizado.",
            "Vamos en la avenida porque el límite está mejor señalizado.",
            "Їдете авенідою чи паралельним парком?",
            "Вибір маршруту → por la avenida.",
            [
              "Їдемо авенідою, бо обмеження краще позначене.",
              "Помилка: para la avenida — мета, не шлях.",
              "Помилка: en la avenida можливо, але contrast por / para маршруту.",
            ]
          ),
          TD(
            "Instructor: ¿Cuánto tiempo practicasteis por la mañana en el atasco simulado?",
            "Practicamos por dos horas en calle real con semáforos.",
            "Practicamos para dos horas en calle real con semáforos.",
            "Practicamos durante por dos horas en calle real con semáforos.",
            "Скільки вранці тренувалися в імітованому заторі?",
            "Тривалість → por dos horas.",
            [
              "Тренувалися дві години на реальній вулиці зі світлофорами.",
              "Помилка: para dos horas — кінцевий термін, не тривалість.",
              "Помилка: durante por — подвійний маркер.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Pronombres de objeto directo e indirecto",
        rule: "OD: lo, la, los, las; OI: le, les. Перед іменником: lo veo en el retrovisor; дам te lo explico.",
        rules: [
          "Examinador: ¿Lo has visto? — el semáforo. Miro la señal → la miro. Explico la falta al alumno → le explico la falta / se la explico.",
          "На мото: ¿Ves el ángulo muerto? No lo veo bien. El instructor me lo señala en el mapa. Порядок: me lo, te la, se los. Не дублюйте іменник: *lo veo el semáforo — помилка.",
        ],
        compare: [
          "УКР: «Бачу його» (світлофор) — Lo veo; «Пояснює мені» — Me explica.",
          "ENG: I see it → lo veo; indirect me → me explica / me lo explica.",
        ],
        forms: [
          "тип|форма|приклад",
          "OD masc. sing.|lo|Lo respeto",
          "OD fem. sing.|la|La señalizo",
          "OD plural|los / las|Los miro en la glorieta",
          "OI|le / les|Le cedo el paso al autobús",
          "OI + OD|me lo / te la|Me lo repite el examinador",
        ],
        mistakes: [
          "Veo lo semáforo — замість lo veo або veo el semáforo.",
          "Le lo explico — подвійна le; правильно se lo explico (le→se перед lo).",
        ],
        example: "El examinador me lo repite: mira el retrovisor antes de señalizar.",
        exampleTr: "Екзаменатор повторює мені: подивись у дзеркало перед сигналом.",
        examples: [
          "¿Ves la señal de stop? Sí, la veo clara desde el carril derecho.",
          "El instructor nos las explica: las normas del carril bus en hora punta.",
          "No adelanto al camión; le dejo espacio por el ángulo muerto.",
        ],
        examplesTr: [
          "Бачиш знак stop? Так, бачу її чітко з правої смуги.",
          "Інструктор пояснює нам їх: правила автобусної смуги в годину пік.",
          "Не обганяю вантажівку; залишаю йому місце через сліпу зону.",
        ],
        ex: [
          TG(
            "¿Ves el semáforo en ámbar? Sí, ___ veo desde mi posición.",
            "lo",
            "le",
            "la",
            "Бачиш жовтий на світлофорі? Так, бачу його зі своєї позиції.",
            "Semáforo masc. → lo veo.\nLe — OI; la — жін. рід."
          ),
          TG(
            "La señal de ceda el paso está oculta, pero ___ localizo al girar.",
            "la",
            "lo",
            "les",
            "Знак поступися дорогою прихований, але я її помічаю при повороті.",
            "La señal fem. → la localizo.\nLo — чол.; les — OI мн."
          ),
          TG(
            "El examinador ___ explica la maniobra en la glorieta por el pinganillo.",
            "me",
            "lo",
            "la",
            "Екзаменатор пояснює мені маневр на кільцевій через гарнітур.",
            "OI a mí → me explica.\nLo/la — OD, не OI."
          ),
          TG(
            "¿Has revisado los retrovisores? Sí, ___ he revisado antes de adelantar.",
            "los",
            "les",
            "lo",
            "Перевірив дзеркала? Так, перевірив їх перед обгоном.",
            "Los retrovisores → los he revisado.\nLes — OI; lo — одн."
          ),
          TG(
            "El autobús espera; ___ cedo el paso antes de entrar en la rotonda.",
            "le",
            "lo",
            "la",
            "Автобус чекає; поступаюся йому дорогою перед в’їздом на кільцеву.",
            "Al conductor del bus → le cedo.\nLo/la — OD без OI сенсу."
          ),
          TG(
            "La falta leve no te elimina, pero el examinador ___ anota en el informe.",
            "la",
            "lo",
            "le",
            "Легкий недолік тебе не дискваліфікує, але екзаменатор заносить її в звіт.",
            "La falta fem. OD → la anota.\nLo — чол.; le — OI без дієслова anota з об’єктом."
          ),
          TG(
            "El instructor ___ da un recordatorio antes de cada adelantamiento en abierto.",
            "me",
            "lo",
            "la",
            "Інструктор дає мені нагадування перед кожним обгоном на відкритій ділянці.",
            "OI a mí → me da.\nLo/la — OD, не «мені»."
          ),
          TG(
            "¿Ves las marcas blancas del paso de peatones? Sí, ___ veo bien pintadas.",
            "las",
            "los",
            "le",
            "Бачиш білі смуги пішохідного переходу? Так, бачу їх добре розмальованими.",
            "Las marcas fem. pl. → las veo.\nLos — чол.; le — OI."
          ),
          TG(
            "A los peatones que cruzan ___ damos tiempo sin invadir el paso.",
            "les",
            "los",
            "la",
            "Пішоходам, що переходять, даємо час, не заїжджаючи на перехід.",
            "OI a ellos → les damos.\nLos — OD; la — однина."
          ),
          TD(
            "Instructor: ¿Has oído la consigna sobre el ángulo muerto?",
            "Sí, la he oído y la aplico antes de cambiar de carril.",
            "Sí, lo he oído y la aplico antes de cambiar de carril.",
            "Sí, le he oído y la aplico antes de cambiar de carril.",
            "Чи чув команду про мертву зону?",
            "La consigna fem. → la he oído y la aplico.",
            [
              "Так, чув і застосовую перед зміною смуги.",
              "Помилка: lo — чоловічий рід замість la consigna.",
              "Помилка: le he oído — OI замість OD.",
            ]
          ),
          TD(
            "Instructor: ¿Le explicas al alumno la falta deficiente?",
            "Sí, se la explico con calma junto a la acera.",
            "Sí, le la explico con calma junto a la acera.",
            "Sí, la le explico con calma junto a la acera.",
            "Пояснюєш учню серйозний недолік?",
            "le + la → se la explico.",
            [
              "Так, пояснюю її спокійно біля тротуару.",
              "Помилка: le la — потрібно se la.",
              "Помилка: la le — неправильний порядок займенників.",
            ]
          ),
          TD(
            "Instructor: ¿Nos los señalas en el mapa antes de la glorieta?",
            "Sí, os los señalo en rojo para que no os perdáis la salida.",
            "Sí, os le señalo en rojo para que no os perdáis la salida.",
            "Sí, os la señalo en rojo para que no os perdáis la salida.",
            "Позначаєш нам їх на карті перед кільцевою?",
            "Los giros / puntos masc. pl. → os los señalo.",
            [
              "Так, позначаю їх червоним, щоб ви не загубили виїзд.",
              "Помилка: os le — le не замінює OD.",
              "Помилка: os la — жіночий однина замість множини OD.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Grado comparativo",
        rule: "Порівняння: más … que, menos … que; irregular: mejor, peor, mayor, menor. У дорозі: más lento que, más estrecha que.",
        rules: [
          "Порівнюйте умови маршруту: esta calzada es más estrecha que la avenida; freno más pronto que ayer; el carril izquierdo es más peligroso que el derecho en hora punta.",
          "Irregular: mejor visibilidad que en el túnel, peor suelo que tras la lluvia, mayor distancia que un turismo al bordillo. Не подвоюйте más: *más mejor → mejor que.",
        ],
        compare: [
          "УКР: «Вужча, ніж» — más estrecha que; «краще, ніж» — mejor que, не más bueno.",
          "ENG: narrower than → más estrecha que; better than → mejor que.",
        ],
        forms: [
          "тип|форма|приклад",
          "superioridad|más + adj. + que|más rápido que el límite",
          "inferioridad|menos + adj. + que|menos ruidoso que el tráfico",
          "irregular (mejor)|mejor que|mejor señalizado que ayer",
          "irregular (peor)|peor que|peor visibilidad que en lluvia",
          "irregular (mayor)|mayor que|mayor distancia que al bordillo",
        ],
        mistakes: [
          "Más mejor — подвійне порівняння; лише mejor que.",
          "Más estrecho que esta calzada — calzada жін. → más estrecha que esta calzada.",
        ],
        example: "La glorieta nueva es más amplia que la del hospital y resulta más fácil de circular.",
        exampleTr: "Нова кільцева ширша за ту біля лікарні, і по ній легше їхати.",
        examples: [
          "Hoy voy más despacio que ayer porque el asfalto está más mojado.",
          "El carril bus es menos ancho que el carril general en esta avenida.",
          "La visibilidad en el túnel es peor que en la calle abierta con faros encendidos.",
        ],
        examplesTr: [
          "Сьогодні їду повільніше, ніж учора, бо асфальт більш мокрий.",
          "Автобусна смуга вужча за загальну на цій авеніді.",
          "Огляд у тунелі гірший, ніж на відкритій вулиці з увімкненими фарами.",
        ],
        ex: [
          TG(
            "Esta calle es ___ estrecha que la avenida donde practicamos ayer.",
            "más",
            "muy",
            "tan",
            "Ця вулиця вужча за авеніду, де ми тренувалися вчора.",
            "Comparativo → más … que.\nMuy/tan не вводять порівняння з que."
          ),
          TG(
            "Freno ___ pronto que al principio del curso urbano.",
            "más",
            "menos",
            "muy",
            "Гальмую раніше, ніж на початку міського курсу.",
            "Більший запас → más pronto que.\nMuy — не comparativo; menos змінило б сенс без контексту, але «al principio» іде про покращення."
          ),
          TG(
            "El asfalto mojado es ___ peligroso que el seco en la misma curva.",
            "más",
            "mucho",
            "tan",
            "Мокрий асфальт небезпечніший за сухий на тому самому повороті.",
            "Más peligroso que — стандарт.\nMucho/tan без que — не повне порівняння."
          ),
          TG(
            "La señal del stop está ___ visible desde el carril derecho que desde el izquierdo.",
            "menos",
            "más",
            "muy",
            "Знак stop менш видимий з правої смуги, ніж з лівої.",
            "Inferioridad → menos visible que.\nMás суперечить опису; muy не з que."
          ),
          TG(
            "Hoy la ruta me parece ___ que la del martes con tanto atasco.",
            "peor",
            "más peor",
            "peormente",
            "Сьогодні маршрут здається гіршим, ніж у вівторок із таким затором.",
            "Irregular → peor que.\nMás peor подвоєння; peormente — прислівник, не comparativo.",
          ),
          TG(
            "La distancia de seguridad es ___ que la de un turismo en ciudad.",
            "mayor",
            "más grande",
            "grande",
            "Дистанція безпеки більша, ніж у легковика в місті.",
            "Irregular mayor que.\nMás grande можливо, але mayor типовий для distancia.",
          ),
          TG(
            "Circulo ___ rápido que el límite de treinta en la zona escolar.",
            "menos",
            "más",
            "poco",
            "Їду повільніше за обмеження тридцять у школярській зоні.",
            "Нижче ліміту → menos rápido que.\nMás rápido — порушення; poco — не comparativo.",
          ),
          TG(
            "El aparcamiento de hoy está ___ señalizado que el de la semana pasada.",
            "mejor",
            "más mejor",
            "bueno",
            "Сьогоднішня парковка краще позначена, ніж минулого тижня.",
            "Irregular mejor que.\nMás mejor — подвійне; bueno без que."
          ),
          TG(
            "La glorieta interior es ___ complicada que la exterior para una moto A2.",
            "más",
            "menos",
            "tan",
            "Внутрішня кільцева складніша за зовнішню для мото A2.",
            "Más complicada que.\nMenos інвертує без підказки; tan потребує como.",
          ),
          TD(
            "Instructor: ¿Qué carril es más seguro en hora punta?",
            "El carril derecho es más seguro que el izquierdo porque hay más salidas.",
            "El carril derecho es muy seguro que el izquierdo porque hay más salidas.",
            "El carril derecho es tan seguro que el izquierdo porque hay más salidas.",
            "Яка смуга безпечніша в годину пік?",
            "Comparativo → más seguro que.",
            [
              "Права смуга безпечніша за ліву, бо більше виїздів.",
              "Помилка: muy seguro que — не comparativo.",
              "Помилка: tan seguro que — рівність, не «безпечніший».",
            ]
          ),
          TD(
            "Instructor: ¿Vas más despacio que el lunes en la misma avenida?",
            "Sí, voy más despacio porque el pavimento está más resbaladizo.",
            "Sí, voy muy despacio porque el pavimento está más resbaladizo.",
            "Sí, voy tan despacio que el pavimento está más resbaladizo.",
            "Чи їдеш повільніше, ніж у понеділок, тією самою авенідою?",
            "Порівняння швидкості → más despacio que (implícito el lunes).",
            [
              "Так, їду повільніше, бо покриття більш слизьке.",
              "Помилка: muy despacio — ступінь, не порівняння з понеділком.",
              "Помилка: tan despacio que — наслідок, не порівняння днів.",
            ]
          ),
          TD(
            "Instructor: ¿La visibilidad en lluvia es peor que con sol en el cruce?",
            "Sí, es peor y por eso amplío la distancia de frenado.",
            "Sí, es más peor y por eso amplío la distancia de frenado.",
            "Sí, es peormente que con sol y amplío la distancia de frenado.",
            "Чи огляд дощі гірший, ніж за сонця на перехресті?",
            "Irregular → peor que; sin más peor.",
            [
              "Так, гірший, тому збільшую гальмівну дистанцію.",
              "Помилка: más peor — подвоєння.",
              "Помилка: peormente que — неправильна форма порівняння.",
            ]
          ),
        ],
      },
    ],
  });
})();