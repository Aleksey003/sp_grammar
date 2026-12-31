// Уроки граматики для теми «DGT · Теоретичний іспит (письмовий)».
// Усі правила, приклади й діалоги стосуються адміністративного процесу складання теорії в DGT.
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

  window.TEORIA_LESSONS = [
    // ---------- Початківець (6) ----------
    {
      level: "b",
      title: "Ser y estar (документи й аудиторія)",
      rule: "Ser описує суть, роль і вимоги. Estar описує місцезнаходження аудиторії та стан документа (en vigor / caducado).",
      rules: [
        "Дієслова ser і estar обидва означають «бути», але в адміністративних ситуаціях у DGT їх не можна плутати. Ser називає суть, роль людини, тип іспиту чи правило (Soy aspirante, El examen es escrito, El documento de identidad original es obligatorio).",
        "Estar називає місце (El aula está en la segunda planta, El documento está sobre la mesa) та актуальний стан документа чи людини (Mi documento está en vigor, El pasaporte está caducado, Estoy en la lista).",
      ],
      compare: [
        "УКР: у теперішньому часі зв'язку «є» зазвичай пропускають («Мій NIE чинний», «Аудиторія на другому поверсі»). В іспанській дієслово потрібне завжди: Mi NIE está en vigor, El aula está en la segunda planta.",
        "ENG: в англійській одне to be (is / are) для обох випадків: «My ID is valid» → está en vigor, «The ID is mandatory» → es obligatorio.",
      ],
      forms: [
        "особа|ser (суть / правило)|estar (місце / стан)",
        "yo (я)|soy|estoy",
        "tú (ти)|eres|estás",
        "él / ella / usted|es|está",
        "nosotros (ми)|somos|estamos",
        "ellos / ustedes|son|están",
      ],
      mistakes: [
        "Місце аудиторії чи центру іспитів завжди передає estar: «El aula está aquí», а не «es aquí».",
        "Стан документа (en vigor, caducado, firmado, relleno) передає estar, а не ser.",
        "На іспит приносять documento de identidad (DNI, TIE або pasaporte); NIE — це номер на документі іноземця, а не назва самого документа.",
      ],
      example: "Soy aspirante. El aula de examen está en la segunda planta.",
      exampleTr: "Я кандидат. Екзаменаційна аудиторія розташована на другому поверсі.",
      examples: [
        "Mi documento de identidad está en vigor y está sobre la mesa.",
        "El examen teórico es escrito y es obligatorio traer un bolígrafo azul o negro.",
        "El número de NIE figura en mi TIE, pero traigo el documento original.",
      ],
      examplesTr: [
        "Мій документ, що посвідчує особу, чинний і лежить на столі.",
        "Теоретичний іспит письмовий, і обов'язково принести синю або чорну ручку.",
        "Номер NIE зазначений у моїй TIE, але я приношу оригінал документа.",
      ],
      ex: [
        TG(
          "El aula de examen ___ en la segunda planta.",
          "está",
          "es",
          "son",
          "Екзаменаційна аудиторія розташована на другому поверсі.",
          "Розташування будь-якого приміщення в іспанській завжди передає estar: está.\nФорма es описує суть, а son — множина від ser."
        ),
        TG(
          "Mi documento de identidad ___ en vigor.",
          "está",
          "es",
          "estoy",
          "Мій документ, що посвідчує особу, чинний.",
          "Чинність чи простроченість документа (en vigor / caducado) — це його стан, тому беремо estar: está.\nФорма es не поєднується з en vigor, а estoy — це форма для «я»."
        ),
        TG(
          "El DNI o NIE original ___ obligatorio para entrar al aula.",
          "es",
          "está",
          "están",
          "Оригінал DNI або NIE є обов'язковим для входу в аудиторію.",
          "Постійна вимога й правило DGT передаються через ser: es obligatorio.\nEstar описує тимчасовий стан або місце, а están — множина."
        ),
        TG(
          "Yo ___ aspirante del permiso B por libre.",
          "soy",
          "estoy",
          "es",
          "Я кандидат на отримання прав категорії B самостійно.",
          "Роль чи статус людини («кандидат») передає ser: yo soy.\nEstoy означало б стан або місце, а es — форма третьої особи."
        ),
        TG(
          "Las tasas de examen ya ___ pagadas.",
          "están",
          "son",
          "está",
          "Збір за іспит уже сплачено.",
          "Результат дії («вже сплачені» — pagadas) для множини las tasas потребує estar у множині: están.\nSon описує постійну ознаку, а está — однина."
        ),
        TG(
          "Hoy el examen teórico ___ en papel, no por ordenador.",
          "es",
          "está",
          "somos",
          "Сьогодні теоретичний іспит на папері, не на комп'ютері.",
          "Формат або тип події («іспит є письмовим / на папері») передає ser: es.\nEstar не використовується для визначення формату іспиту."
        ),
        TG(
          "La hoja de respuestas ___ encima de mi mesa.",
          "está",
          "es",
          "son",
          "Бланк відповідей лежить на моєму столі.",
          "Місцезнаходження предмета (encima de mi mesa) завжди потребує estar: está."
        ),
        TG(
          "Nosotros ___ en la sala de espera antes del llamamiento.",
          "estamos",
          "somos",
          "están",
          "Ми перебуваємо в залі очікування перед перекличкою.",
          "Місцезнаходження для nosotros («ми») — estamos.\nSomos означало б «ми є (ким?)», а están — «вони»."
        ),
        TG(
          "El pasaporte de este candidato ___ caducado.",
          "está",
          "es",
          "estás",
          "Паспорт цього кандидата прострочений.",
          "Стан документа (caducado — «прострочений») передає estar: está.\nEstás — форма для «ти»."
        ),
        TG(
          "La señora de la primera mesa ___ la examinadora de la DGT.",
          "es",
          "está",
          "soy",
          "Жінка за першим столом — екзаменаторка DGT.",
          "Професія й посада людини (la examinadora) передається дієсловом ser: es."
        ),
        TD(
          "Funcionario: ¿Dónde está su puesto asignado?",
          "Mi puesto está en la segunda fila, mesa doce.",
          "Mi puesto es en la segunda fila, mesa doce.",
          "Mi puesto estoy en la segunda fila, mesa doce.",
          "Де розташоване ваше призначене місце?",
          "Для розташування місця в залі потрібне estar у 3-й особі однини: está.",
          [
            "Моє місце у другому ряду, стіл дванадцять.",
            "Помилка: ser (es) не вживається для фізичного розташування стола.",
            "Помилка: estoy — форма для «я», а підмет — mi puesto.",
          ]
        ),
        TD(
          "Examinador: ¿Su NIE está en vigor?",
          "Sí, señor, está en vigor y es el documento original.",
          "Sí, señor, es en vigor y está el documento original.",
          "Sí, señor, estoy en vigor y soy el documento original.",
          "Ваш NIE чинний?",
          "Стан документа — está en vigor; суть предмета («це оригінал») — es el documento original.",
          [
            "Так, пане, він чинний і це оригінал документа.",
            "Помилка: ser і estar поміняні місцями.",
            "Помилка: estoy і soy стосуються «я», а не документа.",
          ]
        ),
      ],
    },
    {
      level: "b",
      title: "Tener y hay (документи й правила залу)",
      rule: "Tener показує, що має конкретна людина. Hay показує, що щось існує або є в певному місці чи в іспиті.",
      rules: [
        "Дієслово tener («мати») завжди вимагає власника — хто саме має документ, ручку чи сумнів: Tengo el NIE original, Tiene cita a las nueve, Tenemos treinta minutos.",
        "Безособове слово hay («є, наявне») НЕ змінюється за числом і описує, що є в аудиторії, у бланку чи в іспиті: En el examen hay treinta preguntas, En el aula hay silencio.",
      ],
      compare: [
        "УКР: українська каже «є» в обох випадках («У мене є ручка» і «В іспиті є 30 питань»). Іспанська суворо розділяє: «у мене є» → tengo, «у залі / тесті є» → hay.",
        "ENG: tener = have / has («I have my NIE»), hay = there is / there are («There are 30 questions»).",
      ],
      forms: [
        "особа|tener (мати)|hay (наявність)",
        "yo|tengo|hay (завжди одна форма)",
        "tú|tienes|hay",
        "él / ella / usted|tiene|hay",
        "nosotros|tenemos|hay",
        "ellos / ustedes|tienen|hay",
      ],
      mistakes: [
        "Не кажіть «Hay mi NIE» замість «Tengo mi NIE» — власник документа вимагає tener.",
        "Не змінюйте hay у множині: завжди «Hay treinta preguntas», ніколи не «hays» чи «tienen».",
      ],
      example: "Tengo el justificante de pago. En el cuadernillo hay treinta preguntas.",
      exampleTr: "У мене є квитанція про оплату. У буклеті є тридцять питань.",
      examples: [
        "¿Tiene usted bolígrafo azul o negro?",
        "En el aula no hay descanso durante la prueba.",
        "Hay tres funcionarios en la mesa de entrada del centro.",
      ],
      examplesTr: [
        "У вас є синя чи чорна ручка?",
        "В аудиторії немає перерви під час іспиту.",
        "Біля входу в центр за столом сидять троє працівників.",
      ],
      ex: [
        TG(
          "Yo ___ el NIE original y el justificante de las tasas.",
          "tengo",
          "hay",
          "tiene",
          "У мене є оригінал NIE та квитанція про оплату держмита.",
          "Є конкретний власник («я» — yo), тому потрібне дієслово tener у формі tengo."
        ),
        TG(
          "En el examen teórico común ___ treinta preguntas tipo test.",
          "hay",
          "tiene",
          "tienen",
          "У загальному теоретичному іспиті є тридцять тестових питань.",
          "Повідомляємо про наявність у певному місці/іспиті без власника — незмінне hay."
        ),
        TG(
          "¿___ usted una duda sobre la hoja de respuestas?",
          "Tiene",
          "Hay",
          "Tienes",
          "У вас є питання щодо бланка відповідей?",
          "Ввічливе звертання usted вимагає форми 3-ї особи однини від tener: Tiene."
        ),
        TG(
          "En la sala de espera ___ muchos aspirantes del primer turno.",
          "hay",
          "tienen",
          "tenemos",
          "У залі очікування є багато кандидатів першої зміни.",
          "Йдеться про присутність людей у приміщенні («там є»), тому беремо безособове hay."
        ),
        TG(
          "Nosotros ___ treinta minutos para completar la prueba.",
          "tenemos",
          "hay",
          "tienen",
          "У нас є тридцять хвилин, щоб завершити іспит.",
          "Підмет nosotros («ми») вимагає дієслова tener у формі tenemos."
        ),
        TG(
          "En la hoja de respuestas ___ una casilla para la firma.",
          "hay",
          "tengo",
          "tienes",
          "У бланку відповідей є графа для підпису.",
          "Наявність поля на бланку передається через hay."
        ),
        TG(
          "Disculpe, ___ una duda sobre el código de examen.",
          "tengo",
          "hay",
          "tiene",
          "Вибачте, у мене є питання щодо коду іспиту.",
          "Вираз «мати сумнів/питання» для «я» — tengo una duda."
        ),
        TG(
          "Los candidatos ___ derecho a dos convocatorias por tasa.",
          "tienen",
          "hay",
          "tiene",
          "Кандидати мають право на дві спроби за одне держмито.",
          "Підмет los candidatos (множина, «вони») вимагає форми tienen."
        ),
        TG(
          "Hoy no ___ exámenes por ordenador en este centro.",
          "hay",
          "tiene",
          "tengo",
          "Сьогодні в цьому центрі немає іспитів на комп'ютері.",
          "Заперечення наявності в певному місці — no hay."
        ),
        TG(
          "¿___ tú el bolígrafo azul en la mochila?",
          "Tienes",
          "Tiene",
          "Hay",
          "У тебе є синя ручка в рюкзаку?",
          "Звертання на «ти» (tú) потребує форми tienes."
        ),
        TD(
          "Examinador: ¿Tiene usted su documento de identidad?",
          "Sí, aquí tengo mi NIE original.",
          "Sí, aquí hay mi NIE original.",
          "Sí, aquí tienes mi NIE original.",
          "У вас є документ, що посвідчує особу?",
          "Відповідь про свій документ: tengo mi NIE. Hay не вживається з присвійним mi.",
          [
            "Так, ось у мене є мій оригінал NIE.",
            "Помилка: hay не поєднується з присвійним mi.",
            "Помилка: tienes означає «ти маєш».",
          ]
        ),
        TD(
          "Funcionario: ¿Cuántas preguntas hay en este cuadernillo?",
          "Hay treinta preguntas y solo una respuesta correcta en cada una.",
          "Tiene treinta preguntas y solo hay una respuesta correcta.",
          "Tengo treinta preguntas en el cuadernillo.",
          "Скільки питань у цьому буклеті?",
          "На питання з hay відповідаємо тим самим безособовим hay: Hay treinta preguntas.",
          [
            "Є тридцять питань і лише одна правильна відповідь у кожному.",
            "Помилка: форма tiene без підмета не замінює hay.",
            "Помилка: tengo означає «у мене є» замість «у буклеті є».",
          ]
        ),
      ],
    },
    {
      level: "b",
      title: "Artículos y género (бланки й документи)",
      rule: "Кожен іменник в іспанській має рід (чоловічий el/un або жіночий la/una). Артикль узгоджується з родом і числом.",
      rules: [
        "Іменники на -o зазвичай чоловічого роду (el formulario, el bolígrafo, el documento), а на -a, -ción, -dad — жіночого (la hoja, la firma, la casilla, la citación, la nacionalidad).",
        "Особливий виняток у темі іспиту: слово aula починається з наголошеного «a», тому в однині кажемо EL aula, але рід залишається жіночим (las aulas, el aula está llena). Слово examen — чоловічого роду (el examen, los exámenes).",
      ],
      compare: [
        "УКР: рід в українській часто не збігається з іспанським — «анкета» (ж.р.) → el formulario (ч.р.), «іспит» (ч.р.) → el examen (ч.р.), «підпис» (ч.р.) → la firma (ж.р.), «держмито» (с.р.) → la tasa (ж.р.).",
        "ENG: в англійській the і a/an не змінюються за родом і числом, а в іспанській потрібно вибрати el / la / los / las або un / una.",
      ],
      forms: [
        "рід і число|означений артикль|неозначений артикль|приклад із DGT",
        "чол. однина|el|un|el formulario / un bolígrafo",
        "жін. однина|la|una|la hoja / una casilla",
        "чол. множина|los|unos|los datos / los fallos",
        "жін. множина|las|unas|las tasas / las respuestas",
      ],
      mistakes: [
        "Кажіть «la firma» (ж.р.) і «la tasa» (ж.р.), а не «el firma».",
        "Кажіть «el aula» в однині (для милозвучності), але «las aulas» у множині.",
      ],
      example: "Rellena el formulario y marca una casilla en la hoja de respuestas.",
      exampleTr: "Заповни анкету й познач одну клітинку в бланку відповідей.",
      examples: [
        "Los datos personales y las respuestas se escriben con bolígrafo.",
        "La solicitud y el justificante están en la carpeta.",
        "Una casilla en blanco cuenta como un fallo en el teórico común.",
      ],
      examplesTr: [
        "Персональні дані та відповіді пишуться ручкою.",
        "Заява та квитанція лежать у папці.",
        "Порожня клітинка зараховується як помилка в загальній теорії.",
      ],
      ex: [
        TG(
          "Por favor, entregue ___ hoja de respuestas al terminar.",
          "la",
          "el",
          "las",
          "Будь ласка, здайте бланк відповідей після завершення.",
          "Слово hoja («аркуш, бланк») — жіночого роду в однині, тому артикль la."
        ),
        TG(
          "Necesito ___ bolígrafo azul para rellenar el impreso.",
          "un",
          "una",
          "unos",
          "Мені потрібна синя ручка, щоб заповнити бланк.",
          "Bolígrafo — чоловічого роду в однині, тому неозначений артикль un."
        ),
        TG(
          "___ datos personales aparecen arriba en el formulario.",
          "Los",
          "Las",
          "El",
          "Персональні дані зазначені вгорі в анкеті.",
          "Datos — чоловічий рід у множині (el dato → los datos), тому Los."
        ),
        TG(
          "No olvide poner ___ firma al final del documento.",
          "la",
          "el",
          "los",
          "Не забудьте поставити підпис наприкінці документа.",
          "Firma («підпис») в іспанській жіночого роду, хоча в українській чоловічого: la firma."
        ),
        TG(
          "___ examen teórico dura treinta minutos.",
          "El",
          "La",
          "Los",
          "Теоретичний іспит триває тридцять хвилин.",
          "Examen — чоловічого роду в однині: El examen."
        ),
        TG(
          "Debe pagar ___ tasas de examen antes de pedir cita.",
          "las",
          "los",
          "la",
          "Ви повинні сплатити збір за іспит перед записом.",
          "Tasas — жіночий рід у множині (la tasa → las tasas), тому las."
        ),
        TG(
          "___ aula número tres está al final del pasillo.",
          "El",
          "La",
          "Las",
          "Аудиторія номер три розташована в кінці коридору.",
          "Перед іменником жіночого роду в однині з наголошеним початковим a- (aula) ставиться артикль el: El aula."
        ),
        TG(
          "Marque solo ___ casilla en cada pregunta.",
          "una",
          "un",
          "unas",
          "Позначте лише одну клітинку в кожному питанні.",
          "Casilla — жіночий рід в однині, тому una."
        ),
        TG(
          "Traiga ___ documento de identidad original.",
          "el",
          "la",
          "los",
          "Принесіть оригінал документа, що посвідчує особу.",
          "Documento — чоловічого роду в однині: el documento."
        ),
        TG(
          "___ solicitud debe incluir su fecha de nacimiento.",
          "La",
          "El",
          "Las",
          "Заява повинна містити вашу дату народження.",
          "Іменники на -tud (la solicitud) належать до жіночого роду в однині: La solicitud."
        ),
        TD(
          "Examinador: ¿Qué necesita para empezar el examen escrito?",
          "Necesito el cuadernillo, la hoja de respuestas y un bolígrafo.",
          "Necesito la cuadernillo, el hoja de respuestas y una bolígrafo.",
          "Necesito los cuadernillo, las hoja de respuestas y un bolígrafo.",
          "Що вам потрібно, щоб почати письмовий іспит?",
          "Правильні роди: el cuadernillo (ч.р.), la hoja (ж.р.), un bolígrafo (ч.р.).",
          [
            "Мені потрібен буклет, бланк відповідей і ручка.",
            "Помилка: неправильні роди всіх трьох артиклів.",
            "Помилка: артиклі множини перед іменниками в однині.",
          ]
        ),
        TD(
          "Funcionario: ¿Dónde pongo mi mochila?",
          "Ponga la mochila debajo de la mesa.",
          "Ponga el mochila debajo de el mesa.",
          "Ponga las mochila debajo de las mesa.",
          "Куди мені покласти мій рюкзак?",
          "І mochila, і mesa — іменники жіночого роду в однині: la mochila, la mesa.",
          [
            "Покладіть рюкзак під стіл.",
            "Помилка: el перед іменниками жіночого роду.",
            "Помилка: множина las перед одниною.",
          ]
        ),
      ],
    },
    {
      level: "b",
      title: "Presente de indicativo (дії на іспиті)",
      rule: "Теперішній час описує стандартну процедуру іспиту в DGT і те, що ви робите зараз.",
      rules: [
        "Більшість адміністративних дієслів правильні й закінчуються на -ar: rellenar (заповнювати), firmar (підписувати), entregar (здавати), esperar (чекати), comprobar (перевіряти), marcar (позначати), apagar (вимикати).",
        "Для yo закінчення -o (relleno, firmo, entrego), для usted / él / ella — -a (rellena, firma, entrega), для nosotros — -amos (esperamos), для ustedes / ellos — -an (firman, entregan).",
      ],
      compare: [
        "УКР: як і в українській, теперішній час описує і поточну дію («Я підписую бланк»), і загальний порядок («Екзаменатор перевіряє документи»).",
        "ENG: відповідає Present Simple («I fill out the form», «The examiner checks the ID»).",
      ],
      forms: [
        "особа|-ar (firmar)|-er (leer)|-ir (escribir)",
        "yo|firmo|leo|escribo",
        "tú|firmas|lees|escribes",
        "él / ella / usted|firma|lee|escribe",
        "nosotros|firmamos|leemos|escribimos",
        "ellos / ustedes|firman|leen|escriben",
      ],
      mistakes: [
        "Не плутайте usted (3-тя особа однини: firma, escribe) з tú (firmas, escribes).",
        "Дієслово venir («приходити») у 1-й особі має форму vengo: «Vengo a hacer el examen».",
      ],
      example: "Relleno el formulario, firmo abajo y entrego la hoja.",
      exampleTr: "Я заповнюю анкету, підписую внизу й здаю бланк.",
      examples: [
        "El examinador comprueba la identidad y pasa lista.",
        "Escribimos los apellidos en mayúsculas.",
        "El funcionario explica las normas antes de dar la señal.",
      ],
      examplesTr: [
        "Екзаменатор перевіряє особу й робить перекличку.",
        "Ми пишемо прізвища великими літерами.",
        "Працівник пояснює правила перед тим, як дати сигнал.",
      ],
      ex: [
        TG(
          "Yo ___ mi nombre y apellidos en mayúsculas.",
          "escribo",
          "escribe",
          "escribes",
          "Я пишу своє ім'я та прізвища великими літерами.",
          "Для yo («я») дієслово escribir має закінчення -o: escribo."
        ),
        TG(
          "El examinador ___ la identidad de cada aspirante en la puerta.",
          "comprueba",
          "compruebo",
          "comprueban",
          "Екзаменатор перевіряє особу кожного кандидата біля дверей.",
          "El examinador — 3-тя особа однини, тому comprueba (від comprobar)."
        ),
        TG(
          "Antes de entrar, nosotros ___ el móvil por completo.",
          "apagamos",
          "apagan",
          "apago",
          "Перед входом ми повністю вимикаємо телефон.",
          "Для nosotros («ми») дієслово apagar має закінчення -amos: apagamos."
        ),
        TG(
          "Los candidatos ___ en silencio en la sala de espera.",
          "esperan",
          "espera",
          "esperamos",
          "Кандидати чекають у тиші в залі очікування.",
          "Los candidatos (множина, «вони») вимагає форми esperan."
        ),
        TG(
          "Al terminar el test, yo ___ el cuadernillo y la hoja.",
          "entrego",
          "entrega",
          "entregamos",
          "Після завершення тесту я здаю буклет і бланк.",
          "Для yo дієслово entregar має форму entrego."
        ),
        TG(
          "La funcionaria ___ las hojas de respuestas una por una.",
          "recoge",
          "recojo",
          "recogen",
          "Працівниця DGT збирає бланки відповідей один за одним.",
          "La funcionaria (3-тя особа однини) потребує форми recoge (від recoger)."
        ),
        TG(
          "Buenos días, ___ a hacer el examen teórico del permiso B.",
          "vengo",
          "viene",
          "venimos",
          "Доброго ранку, я прийшов складати теоретичний іспит на категорію B.",
          "Дієслово venir у 1-й особі однини (yo) має неправильну форму vengo."
        ),
        TG(
          "Usted ___ la casilla correcta con bolígrafo azul.",
          "marca",
          "marcas",
          "marco",
          "Ви позначаєте правильну клітинку синьою ручкою.",
          "Звертання usted узгоджується з 3-ю особою однини: marca."
        ),
        TG(
          "Antes de entregar, yo siempre ___ todas mis respuestas.",
          "reviso",
          "revisa",
          "revisas",
          "Перед здачею я завжди перевіряю всі свої відповіді.",
          "Для yo («я») — reviso (від revisar)."
        ),
        TG(
          "¿A qué hora ___ el segundo turno de examen?",
          "empieza",
          "empiezo",
          "empiezan",
          "О котрій годині починається друга зміна іспиту?",
          "El segundo turno (однина) вимагає форми 3-ї особи однини: empieza."
        ),
        TD(
          "Funcionario: ¿A qué viene hoy a la Jefatura?",
          "Vengo a hacer el examen teórico escrito.",
          "Viene a hacer el examen teórico escrito.",
          "Venimos a hacer el examen teórico escrito.",
          "Навіщо ви сьогодні прийшли до управління?",
          "Відповідь від себе («я прийшов»): Vengo a hacer el examen.",
          [
            "Я прийшов складати письмовий теоретичний іспит.",
            "Помилка: viene означає «він/вона/Ви приходите».",
            "Помилка: venimos означає «ми приходимо», хоча питають одну особу.",
          ]
        ),
        TD(
          "Examinador: ¿Cómo rellena usted sus datos?",
          "Relleno el formulario en mayúsculas y firmo al final.",
          "Rellena el formulario en mayúsculas y firma al final.",
          "Rellenas el formulario en mayúsculas y firmas al final.",
          "Як ви заповнюєте свої дані?",
          "У відповіді про себе переходимо на yo: Relleno ... y firmo.",
          [
            "Я заповнюю анкету великими літерами й підписую в кінці.",
            "Помилка: 3-тя особа замість 1-ї.",
            "Помилка: форма «ти» замість «я».",
          ]
        ),
      ],
    },
    {
      level: "b",
      title: "Preguntas y cortesía (спілкування з DGT)",
      rule: "У DGT до працівників звертаються на usted. Питальні слова завжди мають знак наголосу (¿Dónde?, ¿Cuándo?, ¿Cómo?, ¿Cuál?).",
      rules: [
        "Щоб поставити ввічливе питання екзаменатору чи працівнику DGT, починайте з «Disculpe» або «Perdone» («Вибачте / Перепрошую») та використовуйте форму usted (¿Puede repetir?, Aquí tiene mi NIE).",
        "Основні питальні слова для іспиту: ¿Dónde? (де), ¿Cuándo? (коли), ¿A qué hora? (о котрій), ¿Cómo? (як), ¿Cuál? (який/котрий із вибору), ¿Qué? (що).",
      ],
      compare: [
        "УКР: українське ввічливе «Ви» відповідає іспанському usted (3-тя особа однини дієслова), а не vosotros.",
        "ENG: «Excuse me, where do I sign?» → «Disculpe, ¿dónde firmo?» або «¿dónde tengo que firmar?».",
      ],
      forms: [
        "питальне слово|значення|приклад у DGT",
        "¿Dónde?|Де?|¿Dónde está el aula de examen?",
        "¿Cuándo?|Коли?|¿Cuándo salen los resultados?",
        "¿Cómo?|Як?|¿Cómo se corrige una casilla?",
        "¿Cuál?|Який / котрий?|¿Cuál es mi puesto?",
        "¿Qué?|Що?|¿Qué documentos necesito?",
      ],
      mistakes: [
        "Не плутайте ¿Qué? і ¿Cuál?: перед дієсловом ser для вибору (місце, номер, код) зазвичай ставлять ¿Cuál?: «¿Cuál es mi puesto?».",
        "У питальних словах обов'язковий графічний наголос: dónde, cuándo, cómo, cuál.",
      ],
      example: "Disculpe, ¿dónde tengo que firmar la hoja de respuestas?",
      exampleTr: "Вибачте, де мені потрібно підписати бланк відповідей?",
      examples: [
        "Perdone, ¿cuál es mi número de puesto?",
        "¿Cuándo se publican las notas en la web de la DGT?",
        "¿Puedo dejar el abrigo en la sala de espera?",
      ],
      examplesTr: [
        "Перепрошую, який мій номер місця?",
        "Коли публікують оцінки на сайті DGT?",
        "Чи можу я залишити пальто в залі очікування?",
      ],
      ex: [
        TG(
          "Disculpe, ¿___ está el aula de examen número cuatro?",
          "dónde",
          "cuándo",
          "cómo",
          "Вибачте, де розташована екзаменаційна аудиторія номер чотири?",
          "Питання про місцезнаходження вимагає питального слова dónde («де»)."
        ),
        TG(
          "Perdone, ¿___ salen los resultados del examen escrito?",
          "cuándo",
          "dónde",
          "quién",
          "Перепрошую, коли виходять результати письмового іспиту?",
          "Питання про час вимагає cuándo («коли»)."
        ),
        TG(
          "¿___ es el código de este modelo de examen?",
          "Cuál",
          "Dónde",
          "Cómo",
          "Який код цього варіанта іспиту?",
          "Перед ser, коли запитуємо конкретний номер, код чи місце, ставимо Cuál."
        ),
        TG(
          "Disculpe, ¿___ se corrige una casilla marcada por error?",
          "cómo",
          "cuál",
          "cuándo",
          "Вибачте, як виправляється клітинка, позначена помилково?",
          "Питання про спосіб дії вимагає cómo («як»)."
        ),
        TG(
          "¿___ documentos necesito presentar en la entrada?",
          "Qué",
          "Quién",
          "Dónde",
          "Які документи мені потрібно пред'явити на вході?",
          "Безпосередньо перед іменником (documentos) ставиться Qué («які»)."
        ),
        TG(
          "Buenos días, aquí ___ mi NIE original.",
          "tiene",
          "tienes",
          "tengo",
          "Доброго ранку, ось мій оригінал NIE (тримайте).",
          "Ввічлива формула подачі документа на usted: «Aquí tiene...» («Ось, будь ласка»)."
        ),
        TG(
          "___, ¿puede repetir la instrucción sobre la firma?",
          "Disculpe",
          "Disculpas",
          "Disculpo",
          "Вибачте, чи можете повторити інструкцію щодо підпису?",
          "Ввічливе звертання на usted — Disculpe (або Perdone)."
        ),
        TG(
          "¿A ___ hora empieza el llamamiento del segundo turno?",
          "qué",
          "cuál",
          "cómo",
          "О котрій годині починається перекличка другої зміни?",
          "Стала конструкція для питання про годину — ¿A qué hora...?"
        ),
        TG(
          "¿___ fallos se permiten en el examen teórico común?",
          "Cuántos",
          "Cuánto",
          "Cuál",
          "Скільки помилок допускається в загальному теоретичному іспиті?",
          "Fallos — іменник чоловічого роду в множині, тому Cuántos."
        ),
        TG(
          "Perdone, ¿___ entregar ya el cuadernillo y salir?",
          "puedo",
          "puede",
          "puedes",
          "Перепрошую, чи можу я вже здати буклет і вийти?",
          "Прохання про дозвіл для себе («чи можу я»): ¿puedo + інфінітив?"
        ),
        TD(
          "Funcionario: ¿En qué puedo ayudarle?",
          "Disculpe, ¿dónde está la sala de espera para el examen teórico?",
          "Disculpa, ¿cuándo está la sala de espera?",
          "Disculpe, ¿cómo es la sala de espera?",
          "Чим я можу вам допомогти?",
          "Ввічливе питання про місце залу очікування: Disculpe, ¿dónde está...?",
          [
            "Вибачте, де розташований зал очікування для теоретичного іспиту?",
            "Помилка: cuándo («коли») замість dónde («де»).",
            "Помилка: ¿cómo es? питає «який на вигляд?», а не «де?».",
          ]
        ),
        TD(
          "Examinador: ¿Tiene alguna pregunta antes de empezar?",
          "Sí, perdone, ¿dónde tengo que escribir el número de expediente?",
          "Sí, perdone, ¿quién tengo que escribir el número de expediente?",
          "Sí, perdone, ¿cuándo tengo que escribir el número de expediente?",
          "У вас є якісь питання перед початком?",
          "Питання про місце в бланку вимагає dónde («де»).",
          [
            "Так, перепрошую, де мені потрібно написати номер справи?",
            "Помилка: quién означає «хто».",
            "Помилка: cuándo означає «коли», а не «де».",
          ]
        ),
      ],
    },
    {
      level: "b",
      title: "Tener que, hay que, deber, poder (правила DGT)",
      rule: "Чотири модальні конструкції описують обов'язки й заборони в аудиторії: tener que / deber (особистий обов'язок), hay que (загальне правило), poder (дозвіл).",
      rules: [
        "Tener que + інфінітив і deber + інфінітив вказують на обов'язок конкретної людини: Tengo que firmar aquí, Debe apagar el móvil. Deber звучить більш офіційно — саме його найчастіше використовує DGT.",
        "Hay que + інфінітив передає загальне правило для всіх без називання особи: Hay que llegar puntual, Hay que traer bolígrafo azul. Poder + інфінітив показує дозвіл або заборону: No puede usar el móvil. Формула No se puede + інфінітив — безособовий se з дієсловом у 3-й особі однини (знак на оголошеннях у залі: No se puede hablar).",
      ],
      compare: [
        "УКР: «потрібно / треба» без особи → hay que; «я мушу / ви повинні» → tengo que / debe; «можна / не можна» → puede / no puede.",
        "ENG: hay que ≈ one must / it is necessary to; tener que = have to; deber = must; poder = can / may.",
      ],
      forms: [
        "конструкція|значення|приклад",
        "hay que + inf.|загальне правило («треба»)|Hay que apagar el móvil.",
        "tener que + inf.|особистий обов'язок|Tengo que firmar abajo.",
        "deber + inf.|офіційна вимога|Debe presentar el NIE original.",
        "poder + inf.|дозвіл / можливість|¿Puedo salir del aula?",
      ],
      mistakes: [
        "Не додавайте «que» після deber і poder: правильно «Debe firmar», а не «Debe que firmar».",
        "Не забувайте «que» після tener і hay: правильно «Hay que esperar», «Tengo que firmar».",
      ],
      example: "Hay que apagar el móvil. Usted debe presentar el NIE original.",
      exampleTr: "Потрібно вимкнути телефон. Ви повинні пред'явити оригінал NIE.",
      examples: [
        "Tengo que comprobar mis datos personales antes de firmar.",
        "No se puede hablar ni usar auriculares en el aula.",
        "Debe presentar el justificante de la tasa 2.1 antes del llamamiento.",
      ],
      examplesTr: [
        "Мені потрібно перевірити свої персональні дані перед підписом.",
        "В аудиторії не можна розмовляти чи користуватися навушниками.",
        "Ви повинні пред'явити квитанцію про оплату мита 2.1 перед перекличкою.",
      ],
      ex: [
        TG(
          "Antes de entrar al aula ___ apagar el teléfono móvil.",
          "hay que",
          "tengo",
          "debe que",
          "Перед входом до аудиторії потрібно вимкнути мобільний телефон.",
          "Загальне безособове правило без підмета вимагає hay que + інфінітив."
        ),
        TG(
          "Usted ___ mostrar su documento original al examinador.",
          "debe",
          "debe que",
          "hay que",
          "Ви повинні показати свій оригінал документа екзаменатору.",
          "Після підмета usted дієслово deber вживається без que: debe mostrar."
        ),
        TG(
          "Yo ___ rellenar el formulario con bolígrafo azul o negro.",
          "tengo que",
          "tengo",
          "hay que",
          "Я маю заповнити анкету синьою або чорною ручкою.",
          "Особистий обов'язок для yo — tengo que + інфінітив."
        ),
        TG(
          "No ___ usar lápiz ni goma de borrar en la hoja de respuestas.",
          "puede",
          "puede que",
          "debes",
          "Не можна (ви не можете) використовувати олівець чи гумку в бланку відповідей.",
          "Poder + інфінітив вживається без que: No puede usar."
        ),
        TG(
          "Para entrar sin retraso, ___ llegar con quince minutos de antelación.",
          "hay que",
          "debo que",
          "tiene",
          "Щоб зайти без затримки, потрібно прийти за п'ятнадцять хвилин.",
          "Безособова рекомендація/правило для всіх: hay que llegar."
        ),
        TG(
          "Los aspirantes ___ permanecer en silencio durante toda la prueba.",
          "deben",
          "debe",
          "tienen",
          "Кандидати повинні зберігати тишу протягом усього іспиту.",
          "Для множини los aspirantes потрібне deben (+ інфінітив без que). Tienen без que — помилка."
        ),
        TG(
          "Disculpe, ¿___ dejar la mochila debajo de la mesa?",
          "puedo",
          "puedo que",
          "hay que",
          "Вибачте, чи можу я залишити рюкзак під столом?",
          "Прохання про дозвіл для yo: ¿puedo + інфінітив?"
        ),
        TG(
          "Tú ___ revisar tus apellidos antes de entregar el examen.",
          "tienes que",
          "tienes",
          "debe",
          "Тобі потрібно перевірити свої прізвища перед здачею іспиту.",
          "Особистий обов'язок для tú: tienes que + інфінітив."
        ),
        TG(
          "Si no trae el original, no ___ hacer el examen hoy.",
          "puede",
          "hay que",
          "tiene que",
          "Якщо ви не принесли оригінал, ви не можете складати іспит сьогодні.",
          "Заборона / неможливість для usted: no puede hacer."
        ),
        TG(
          "Al finalizar, ___ entregar tanto el cuadernillo como la hoja.",
          "hay que",
          "debe que",
          "puedo que",
          "Після завершення потрібно здати як буклет, так і бланк.",
          "Загальне правило процедури — hay que entregar."
        ),
        TD(
          "Examinador: ¿Qué hay que hacer con el teléfono móvil?",
          "Hay que apagarlo completamente y guardarlo en la mochila.",
          "Tengo apagarlo completamente y guardarlo.",
          "Debe que apagarlo completamente.",
          "Що потрібно зробити з мобільним телефоном?",
          "Правильна конструкція для загального правила: Hay que + інфінітив.",
          [
            "Потрібно повністю його вимкнути й прибрати в рюкзак.",
            "Помилка: пропущено que після tengo.",
            "Помилка: зайве que після debe.",
          ]
        ),
        TD(
          "Funcionario: ¿Puedo presentar una fotocopia de mi pasaporte?",
          "No, lo siento, debe presentar el documento original y en vigor.",
          "No, lo siento, debe que presentar el documento original.",
          "No, lo siento, hay presentar el documento original.",
          "Чи можу я пред'явити фотокопію мого паспорта?",
          "Офіційна вимога на usted — debe presentar (без que).",
          [
            "Ні, вибачте, ви повинні пред'явити чинний оригінал документа.",
            "Помилка: після deber не ставиться que.",
            "Помилка: пропущено que після hay.",
          ]
        ),
      ],
    },

    // ---------- Середній рівень (4) ----------
    {
      level: "m",
      title: "Imperativo formal (інструкції екзаменатора)",
      rule: "Екзаменатори DGT дають команди у формальному наказовому способі (usted — одній людині, ustedes — усій аудиторії).",
      rules: [
        "У формальному імперативі (usted / ustedes) дієслова змінюють голосну закінчення: дієслова на -ar отримують -e / -en (firmar → firme / firmen, apagar → apague / apaguen), а дієслова на -er / -ir отримують -a / -an (abrir → abra / abran, escribir → escriba / escriban).",
        "Заперечний імператив (заборона) має ТІ САМІ форми з часткою no попереду: No abra el cuadernillo, No hablen durante la prueba, No usen lápiz.",
      ],
      compare: [
        "УКР: український наказовий «підпишіть / вимкніть / не відкривайте» має одну форму для «Ви» і для групи; в іспанській usted (одній людині: firme) відрізняється від ustedes (групі: firmen).",
        "ENG: в англійській одна форма «Sign here / Do not open», а в іспанській змінюється закінчення і з'являється -n для групи.",
      ],
      forms: [
        "інфінітив|usted (Ви — 1 особа)|ustedes (Ви — група)|заперечення (група)",
        "firmar|firme|firmen|no firmen",
        "rellenar|rellene|rellenen|no rellenen",
        "apagar|apague|apaguen|no apaguen",
        "abrir|abra|abran|no abran",
        "escribir|escriba|escriban|no escriban",
        "poner|ponga|pongan|no pongan",
      ],
      mistakes: [
        "У дієсловах на -gar (apagar, entregar) перед -e пишеться -gu-: apague / apaguen, entregue / entreguen.",
        "У дієсловах на -car (marcar, sacar) перед -e пишеться -qu-: marque / marquen.",
      ],
      example: "Apaguen los móviles y no abran el cuadernillo todavía.",
      exampleTr: "Вимкніть телефони й ще не відкривайте буклет.",
      examples: [
        "Firme en la parte inferior y entregue la hoja en mi mesa.",
        "Tomen asiento y dejen su documento de identidad visible sobre la mesa.",
        "No lean las preguntas en voz alta hasta que empiece la prueba.",
      ],
      examplesTr: [
        "Підпишіться в нижній частині й здайте бланк на мій стіл.",
        "Займіть місця й залиште свій документ, що посвідчує особу, на видноті на столі.",
        "Не читайте питання вголос, доки не почнеться іспит.",
      ],
      ex: [
        TG(
          "Por favor, ___ sus datos personales en mayúsculas. (usted, rellenar)",
          "rellene",
          "rellena",
          "rellenen",
          "Будь ласка, заповніть свої персональні дані великими літерами.",
          "Для однієї особи (usted) дієслово на -ar (rellenar) має закінчення -e: rellene."
        ),
        TG(
          "Señores aspirantes, ___ los teléfonos móviles antes de empezar. (ustedes, apagar)",
          "apaguen",
          "apagan",
          "apague",
          "Шановні кандидати, вимкніть мобільні телефони перед початком.",
          "Звертання до групи (ustedes) + дієслово на -gar: apaguen (зі збереженням звука [g] через gu)."
        ),
        TG(
          "No ___ el cuadernillo hasta que yo dé la señal. (ustedes, abrir)",
          "abran",
          "abren",
          "abra",
          "Не відкривайте буклет, доки я не дам сигнал.",
          "Дієслово на -ir (abrir) у формі ustedes отримує закінчення -an: no abran."
        ),
        TG(
          "___ solo una casilla por cada pregunta. (usted, marcar)",
          "Marque",
          "Marca",
          "Marquen",
          "Позначте лише одну клітинку для кожного питання.",
          "Дієслово на -car (marcar) у формі usted змінює c на qu перед e: Marque."
        ),
        TG(
          "Por favor, ___ en el recuadro inferior antes de salir. (usted, firmar)",
          "firme",
          "firma",
          "firmen",
          "Будь ласка, підпишіться в нижній графі перед виходом.",
          "Імператив usted для firmar: firme."
        ),
        TG(
          "___ su documento de identidad encima de la mesa. (usted, poner)",
          "Ponga",
          "Pone",
          "Pongan",
          "Покладіть свій документ, що посвідчує особу, на стіл.",
          "Неправильний імператив від poner (від основи pongo): Ponga (usted)."
        ),
        TG(
          "No ___ con otros candidatos durante la prueba. (ustedes, hablar)",
          "hablen",
          "hablan",
          "hable",
          "Не розмовляйте з іншими кандидатами під час іспиту.",
          "Заперечний імператив ustedes для hablar: no hablen."
        ),
        TG(
          "Cuando termine, ___ la hoja en la mesa del examinador. (usted, entregar)",
          "entregue",
          "entrega",
          "entreguen",
          "Коли закінчите, здайте бланк на стіл екзаменатора.",
          "Дієслово на -gar (entregar) для usted: entregue."
        ),
        TG(
          "Por favor, ___ asiento en silencio. (ustedes, tomar)",
          "tomen",
          "toman",
          "tome",
          "Будь ласка, займіть місця в тиші.",
          "Для групи (ustedes) імператив від tomar: tomen."
        ),
        TG(
          "Si tiene una duda, ___ la mano sin hablar. (usted, levantar)",
          "levante",
          "levanta",
          "levanten",
          "Якщо маєте питання, підніміть руку мовчки.",
          "Умова на usted (si tiene) вимагає імперативу usted: levante."
        ),
        TD(
          "Examinador: Ya pueden empezar. ¿Qué deben hacer con el bolígrafo?",
          "Escriban con bolígrafo azul y no usen lápiz.",
          "Escriben con bolígrafo azul y no usan lápiz.",
          "Escribe con bolígrafo azul y no usa lápiz.",
          "Вже можете починати. Що потрібно робити з ручкою?",
          "Інструкція для групи (ustedes) використовує імператив: Escriban ... y no usen.",
          [
            "Пишіть синьою ручкою й не використовуйте олівець.",
            "Помилка: теперішній час замість наказового способу.",
            "Помилка: форма однини (tú) замість формальної множини.",
          ]
        ),
        TD(
          "Funcionario: Aquí está su hoja de respuestas.",
          "Gracias. ¿La firmo ahora o espero a su señal?",
          "Gracias. ¿La firme ahora o espere?",
          "Gracias. ¿La firman ahora?",
          "Ось ваш бланк відповідей.",
          "Кандидат питає про власну дію, тому потрібен теперішній час 1-ї особи (¿La firmo?), а не імператив.",
          [
            "Дякую. Мені підписати його зараз чи зачекати на ваш сигнал?",
            "Помилка: імператив firme означав би наказ працівнику.",
            "Помилка: firman — це 3-тя особа множини.",
          ]
        ),
      ],
    },
    {
      level: "m",
      title: "Pretérito perfecto (щойно виконані дії)",
      rule: "Pretérito perfecto (haber + participio) описує дії, що відбулися сьогодні або мають прямий результат зараз: «я вже сплатив / заповнив / закінчив».",
      rules: [
        "Утворюється за формулою: he / has / ha / hemos / han + дієприкметник (-ado для дієслів на -ar, -ido для -er/-ir). Типові маркери: ya (вже), hoy (сьогодні), todavía no (ще ні).",
        "В адміністративних ситуаціях це ключовий час: Ya he pagado las tasas, Ya he rellenado el impreso, Me he equivocado de casilla, Ya he terminado, ¿Ha firmado usted el formulario?",
      ],
      compare: [
        "УКР: український доконаний вид («Я вже закінчив», «Я помилився») передається в Іспанії через Pretérito perfecto, коли подія сталася сьогодні або щойно.",
        "ENG: прямий відповідник Present Perfect — «I have already finished» → «Ya he terminado».",
      ],
      forms: [
        "особа|haber|приклад (terminar / escribir)",
        "yo|he|he terminado / he escrito",
        "tú|has|has firmado / has traído",
        "él / ella / usted|ha|ha pagado / ha rellenado",
        "nosotros|hemos|hemos entregado / hemos esperado",
        "ellos / ustedes|han|han acabado / han puesto",
      ],
      mistakes: [
        "Неправильні дієприкметники: escribir → escrito (не escribido), poner → puesto, hacer → hecho, abrir → abierto.",
        "Слово ya («вже») зазвичай стоїть перед haber: «Ya he terminado», а не «He ya terminado».",
      ],
      example: "Disculpe, ya he terminado y he revisado todas las respuestas.",
      exampleTr: "Вибачте, я вже закінчив і перевірив усі відповіді.",
      examples: [
        "He traído mi NIE original y el justificante de la tasa.",
        "Perdone, me he equivocado al marcar la casilla diez.",
        "Ya he pagado las tasas y he reservado la cita en la sede electrónica.",
      ],
      examplesTr: [
        "Я приніс свій оригінал NIE та квитанцію про сплату держмита.",
        "Перепрошую, я помилився, коли позначав десяту клітинку.",
        "Я вже сплатив(ла) збір і забронював(ла) запис на електронному порталі.",
      ],
      ex: [
        TG(
          "Disculpe, ya ___ el examen. ¿Dónde entrego la hoja?",
          "he terminado",
          "ha terminado",
          "he terminando",
          "Вибачте, я вже закінчив іспит. Де здати бланк?",
          "Для yo («я») потрібне he + participio (terminado): he terminado."
        ),
        TG(
          "Yo ___ mi nombre en mayúsculas en la parte superior.",
          "he escrito",
          "he escribido",
          "has escrito",
          "Я написав своє ім'я великими літерами у верхній частині.",
          "Escribir має неправильний дієприкметник escrito: he escrito."
        ),
        TG(
          "¿Ya ___ usted la hoja de respuestas?",
          "ha firmado",
          "has firmado",
          "he firmado",
          "Ви вже підписали бланк відповідей?",
          "Форма usted вимагає ha + participio: ha firmado."
        ),
        TG(
          "Perdone, me ___ de casilla en la pregunta quince.",
          "he equivocado",
          "ha equivocado",
          "he equivocando",
          "Перепрошую, я помилився клітинкою в п'ятнадцятому питанні.",
          "Зворотне дієслово equivocarse для yo: me he equivocado."
        ),
        TG(
          "Mi autoescuela ya ___ las tasas de la convocatoria.",
          "ha pagado",
          "he pagado",
          "han pagado",
          "Моя автошкола вже сплатила збір за цю спробу.",
          "Mi autoescuela — 3-тя особа однини («вона»), тому ha pagado."
        ),
        TG(
          "Todavía no ___ mi número de expediente en el impreso.",
          "he puesto",
          "he ponido",
          "ha puesto",
          "Я ще не вписав свій номер справи в бланк.",
          "Poner має неправильний дієприкметник puesto: he puesto."
        ),
        TG(
          "¿___ usted el documento de identidad original?",
          "Ha traído",
          "Has traído",
          "Ha trayendo",
          "Ви принесли оригінал документа, що посвідчує особу?",
          "Для usted дієслово traer утворює форму Ha traído."
        ),
        TG(
          "Nosotros ya ___ los móviles antes de entrar al aula.",
          "hemos apagado",
          "han apagado",
          "hemos apagando",
          "Ми вже вимкнули телефони перед входом в аудиторію.",
          "Для nosotros («ми») — hemos + apagado."
        ),
        TG(
          "El examinador todavía no ___ la señal para abrir el cuadernillo.",
          "ha dado",
          "he dado",
          "ha dando",
          "Екзаменатор ще не дав сигнал відкривати буклет.",
          "El examinador (3-тя особа однини) + dar → ha dado."
        ),
        TG(
          "Algunos aspirantes ya ___ el examen y salen en silencio.",
          "han entregado",
          "ha entregado",
          "hemos entregado",
          "Деякі кандидати вже здали іспит і мовчки виходять.",
          "Algunos aspirantes (множина, «вони») вимагає han entregado."
        ),
        TD(
          "Examinador: ¿Ya ha rellenado todos sus datos personales?",
          "Sí, ya los he rellenado y he firmado abajo.",
          "Sí, ya los ha rellenado y ha firmado abajo.",
          "Sí, ya los he rellenando y firmando.",
          "Ви вже заповнили всі свої персональні дані?",
          "У відповіді про себе використовуємо 1-шу особу: he rellenado y he firmado.",
          [
            "Так, я вже їх заповнив і підписався внизу.",
            "Помилка: ha — 3-тя особа замість 1-ї.",
            "Помилка: герундій замість дієприкметника після haber.",
          ]
        ),
        TD(
          "Funcionario: ¿Ha traído el justificante de pago?",
          "Sí, lo he traído en papel junto con mi NIE.",
          "Sí, lo he traendo junto con mi NIE.",
          "Sí, lo has traído junto con mi NIE.",
          "Ви принесли квитанцію про оплату?",
          "Правильна форма для yo від traer — he traído.",
          [
            "Так, я приніс її на папері разом зі своїм NIE.",
            "Помилка: неправильна форма дієприкметника.",
            "Помилка: has — це форма для «ти».",
          ]
        ),
      ],
    },
    {
      level: "m",
      title: "Se impersonal y pasiva refleja (офіційні правила)",
      rule: "Конструкції з se (Se prohíbe, Se rellena, Se consultan) — стандартна мова оголошень, бланків та інструкцій DGT.",
      rules: [
        "Щоб описати офіційне правило без називання конкретної особи («забороняється», «заповнюється», «позначається»), в іспанській ставлять se + дієслово у 3-й особі.",
        "Якщо іменник в однині або йде інфінітив, дієслово стоїть в однині: Se prohíbe hablar, Se rellena la hoja. Якщо іменник у множині — дієслово теж у множині: Se permiten tres fallos, Los resultados se consultan mañana.",
      ],
      compare: [
        "УКР: відповідає українським формам на -ся та безособовим («забороняється», «не приймаються», «публікуються», «як виправляється?»).",
        "ENG: відповідає пасиву («Photocopies are not accepted» → «No se aceptan fotocopias», «How is it corrected?» → «¿Cómo se corrige?»).",
      ],
      forms: [
        "тип підмета|форма дієслова|приклад DGT",
        "інфінітив|se + 3-тя ос. одн.|Se prohíbe usar el móvil.",
        "іменник в однині|se + 3-тя ос. одн.|La hoja se rellena en mayúsculas.",
        "іменник у множині|se + 3-тя ос. множ.|No se aceptan fotocopias.",
      ],
      mistakes: [
        "Узгоджуйте число з іменником: «No se aceptan fotocopias» (множина), «Se permiten tres fallos» (множина).",
        "Перед інфінітивом завжди однина: «Se prohíbe hablar y copiar», навіть якщо інфінітивів два.",
      ],
      example: "No se aceptan fotocopias. La hoja se rellena con bolígrafo.",
      exampleTr: "Фотокопії не приймаються. Бланк заповнюється ручкою.",
      examples: [
        "Se permiten hasta tres fallos en el examen teórico común.",
        "Los resultados se consultan en la sede electrónica al día siguiente.",
        "En el aula se exige silencio durante todo el llamamiento.",
      ],
      examplesTr: [
        "У загальному теоретичному іспиті допускається до трьох помилок.",
        "Результати перевіряються на електронному порталі наступного дня.",
        "У залі під час переклички вимагають тиші.",
      ],
      ex: [
        TG(
          "En el examen de la DGT no ___ fotocopias del NIE.",
          "se aceptan",
          "se acepta",
          "aceptan",
          "На іспиті DGT фотокопії NIE не приймаються.",
          "Fotocopias — множина, тому пасивна конструкція з se потребує множини: se aceptan."
        ),
        TG(
          "___ hablar o usar el teléfono móvil dentro del aula.",
          "Se prohíbe",
          "Se prohíben",
          "Prohíbe",
          "Забороняється розмовляти чи користуватися мобільним телефоном в аудиторії.",
          "Перед інфінітивами (hablar, usar) дієслово з se завжди стоїть в однині: Se prohíbe."
        ),
        TG(
          "En el teórico común ___ como máximo tres fallos.",
          "se permiten",
          "se permite",
          "permite",
          "У загальній теорії допускається щонайбільше три помилки.",
          "Tres fallos — множина, тому дієслово теж у множині: se permiten."
        ),
        TG(
          "Disculpe, ¿cómo ___ una casilla si cometo un error?",
          "se corrige",
          "se corrigen",
          "corrige",
          "Вибачте, як виправляється клітинка, якщо я зроблю помилку?",
          "Una casilla — однина, тому безособове питання потребує se corrige."
        ),
        TG(
          "Las notas del examen escrito ___ al día siguiente en la web.",
          "se publican",
          "se publica",
          "publican",
          "Оцінки письмового іспиту публікуються наступного дня на сайті.",
          "Las notas — множина, тому se publican."
        ),
        TG(
          "El formulario ___ con letra clara y en mayúsculas.",
          "se rellena",
          "se rellenan",
          "rellena",
          "Анкета заповнюється чітким почерком і великими літерами.",
          "El formulario — однина, тому se rellena."
        ),
        TG(
          "Aquí no ___ usar lápiz ni corrector líquido.",
          "se puede",
          "se pueden",
          "puede",
          "Тут не можна використовувати олівець чи коректор.",
          "Безособове «не можна» перед інфінітивом — no se puede."
        ),
        TG(
          "Al final de la prueba, ___ el cuadernillo y la hoja juntos.",
          "se entregan",
          "se entrega",
          "entregan",
          "Наприкінці іспиту буклет і бланк здаються разом.",
          "Два предмети (el cuadernillo y la hoja) утворюють множину → se entregan."
        ),
        TG(
          "¿Dónde ___ la nota del examen teórico?",
          "se consulta",
          "se consultan",
          "consulta",
          "Де перевіряється оцінка теоретичного іспиту?",
          "La nota — однина, тому se consulta."
        ),
        TG(
          "___ entrar al aula una vez cerrado el llamamiento.",
          "No se permite",
          "No se permiten",
          "No permite",
          "Не дозволяється заходити в аудиторію після завершення переклички.",
          "Перед інфінітивом entrar завжди однина: No se permite."
        ),
        TD(
          "Examinador: ¿Sabe cómo se marca la respuesta en esta hoja?",
          "Sí, se marca una sola casilla con una cruz en bolígrafo.",
          "Sí, se marcan una sola casilla con bolígrafo.",
          "Sí, marca una sola casilla con bolígrafo.",
          "Ви знаєте, як позначається відповідь у цьому бланку?",
          "Una sola casilla — однина, тому пасив із se: se marca.",
          [
            "Так, позначається лише одна клітинка хрестиком ручкою.",
            "Помилка: дієслово у множині перед одниною una casilla.",
            "Помилка: без se речення звучить як наказ або неповна фраза.",
          ]
        ),
        TD(
          "Funcionario: ¿Cuándo se publican los resultados?",
          "Se publican al día siguiente en la sede electrónica de la DGT.",
          "Se publica al día siguiente en la sede electrónica.",
          "Publican al día siguiente los resultados.",
          "Коли публікуються результати?",
          "Los resultados — множина, тому se publican.",
          [
            "Вони публікуються наступного дня на електронному порталі DGT.",
            "Помилка: однина se publica для множини resultados.",
            "Помилка: пропущено se для пасивної конструкції.",
          ]
        ),
      ],
    },
    {
      level: "m",
      title: "Preposiciones administrativas (en, con, sin, por, al)",
      rule: "Точні прийменники створюють сталі адміністративні формули DGT: en mayúsculas, con bolígrafo, sin fotocopia, por libre, al terminar.",
      rules: [
        "Запам'ятайте сталі зв'язки з бланків DGT: en mayúsculas (великими літерами), en papel (на папері), en vigor (чинний), en silencio (в тиші), con bolígrafo azul (синьою ручкою), con antelación (завчасно), sin tachaduras (без закреслень).",
        "Для часу й способу: por libre (самостійно без автошколи), para aprobar (щоб скласти), antes de + інфінітив (перед тим як), al + інфінітив (під час / одразу після: al entrar, al terminar).",
      ],
      compare: [
        "УКР: український орудний відмінок («ручкою», «великими літерами») в іспанській передається прийменниками: con bolígrafo, en mayúsculas.",
        "ENG: «in capital letters» = en mayúsculas, «in ink / with a pen» = con bolígrafo, «upon finishing» = al terminar.",
      ],
      forms: [
        "прийменник|сталий вираз DGT|переклад",
        "en|en mayúsculas / en papel / en vigor|великими літерами / на папері / чинний",
        "con|con bolígrafo / con antelación|ручкою / завчасно",
        "sin|sin tachaduras / sin autoescuela|без закреслень / без автошколи",
        "por / para|por libre / para aprobar|самостійно / щоб скласти",
        "al / antes de|al terminar / antes de entrar|після завершення / перед входом",
      ],
      mistakes: [
        "Кажіть «antes de entrar» (з de + інфінітив), а не «antes entrar».",
        "«Заповнити великими літерами» — en mayúsculas (а не con mayúsculas).",
      ],
      example: "Escriba en mayúsculas con bolígrafo azul y sin tachaduras.",
      exampleTr: "Пишіть великими літерами синьою ручкою і без закреслень.",
      examples: [
        "Me presento al examen teórico por libre.",
        "Al terminar, entregue la hoja antes de salir del aula.",
        "Llegué con antelación para revisar el código en el cuadernillo.",
      ],
      examplesTr: [
        "Я подаюся на теоретичний іспит самостійно (без автошколи).",
        "Після завершення здайте бланк перед виходом з аудиторії.",
        "Я прийшов(ла) завчасно, щоб перевірити код у буклеті.",
      ],
      ex: [
        TG(
          "Por favor, rellene sus apellidos ___ mayúsculas.",
          "en",
          "con",
          "por",
          "Будь ласка, впишіть свої прізвища великими літерами.",
          "Стала адміністративна формула — en mayúsculas."
        ),
        TG(
          "La hoja de respuestas se marca ___ bolígrafo azul o negro.",
          "con",
          "por",
          "para",
          "Бланк відповідей заповнюється синьою або чорною ручкою.",
          "Інструмент дії («чим? ручкою») передається прийменником con."
        ),
        TG(
          "Yo hago los trámites del examen teórico ___ libre.",
          "por",
          "para",
          "en",
          "Я оформлюю документи на теоретичний іспит самостійно (без автошколи).",
          "Сталий вираз «самостійно, без автошколи» — por libre."
        ),
        TG(
          "Conviene llegar ___ quince minutos de antelación.",
          "con",
          "sin",
          "en",
          "Варто прийти за п'ятнадцять хвилин завчасно.",
          "Сталий вираз «завчасно / за X хвилин» — con antelación / con quince minutos de antelación."
        ),
        TG(
          "Debe apagar el móvil ___ entrar en la sala de examen.",
          "antes de",
          "antes",
          "después",
          "Потрібно вимкнути телефон перед входом до екзаменаційної зали.",
          "Перед інфінітивом обов'язково ставиться de: antes de entrar."
        ),
        TG(
          "___ terminar la prueba, salga del aula en silencio.",
          "Al",
          "En",
          "Por",
          "Після завершення іспиту вийдіть з аудиторії в тиші.",
          "Конструкція al + інфінітив означає «одразу після / коли завершите»."
        ),
        TG(
          "El formulario debe entregarse ___ tachaduras ni enmiendas.",
          "sin",
          "con",
          "por",
          "Анкета повинна здаватися без закреслень і виправлень.",
          "Відсутність чогось («без закреслень») — sin tachaduras."
        ),
        TG(
          "Necesito el certificado médico ___ abrir el expediente.",
          "para",
          "por",
          "en",
          "Мені потрібна медична довідка, щоб відкрити справу.",
          "Мета дії («для того щоб відкрити») завжди передається прийменником para + інфінітив."
        ),
        TG(
          "Hoy el examen teórico se realiza ___ papel.",
          "en",
          "con",
          "por",
          "Сьогодні теоретичний іспит проводиться на папері.",
          "Формат «на папері» — en papel (на відміну від por ordenador)."
        ),
        TG(
          "Durante la prueba todos permanecen ___ silencio.",
          "en",
          "con",
          "por",
          "Під час іспиту всі перебувають у тиші.",
          "Сталий вираз «мовчки / в тиші» — en silencio."
        ),
        TD(
          "Funcionario: ¿Viene usted con autoescuela o por libre?",
          "Vengo por libre y traigo el justificante en papel.",
          "Vengo para libre y traigo el justificante con papel.",
          "Vengo en libre y traigo el justificante por papel.",
          "Ви прийшли від автошколи чи самостійно?",
          "Правильні сталі вирази: por libre («самостійно») та en papel («у паперовому вигляді»).",
          [
            "Я прийшов самостійно й приніс квитанцію на папері.",
            "Помилка: para libre замість por libre; con papel замість en papel.",
            "Помилка: en libre замість por libre; por papel замість en papel.",
          ]
        ),
        TD(
          "Examinador: ¿Cómo debe rellenar la hoja de respuestas?",
          "En mayúsculas, con bolígrafo azul y sin dejar preguntas en blanco.",
          "Con mayúsculas, en bolígrafo azul y por blanco.",
          "Por mayúsculas, para bolígrafo azul y sin blanco.",
          "Як потрібно заповнювати бланк відповідей?",
          "Усі три адміністративні формули правильні: en mayúsculas, con bolígrafo, en blanco.",
          [
            "Великими літерами, синьою ручкою й не залишаючи питань порожніми.",
            "Помилка: con mayúsculas замість en; en bolígrafo замість con; por blanco замість en blanco.",
            "Помилка: por mayúsculas і para bolígrafo; sin blanco не відповідає формулі «без порожніх».",
          ]
        ),
      ],
    },

    // ---------- Просунутий (2) ----------
    {
      level: "a",
      title: "Subjuntivo en instrucciones (cuando, hasta que, antes de que)",
      rule: "Коли часове речення вказує на ще не завершену майбутню дію в інструкції DGT (cuando, hasta que, antes de que), ставиться Presente de subjuntivo.",
      rules: [
        "Після сполучників cuando («коли») і hasta que («доки не»), якщо дія ще тільки має відбутися (особливо поруч з імперативом), в іспанській обов'язковий Presente de subjuntivo: Cuando termine, entregue la hoja. Esperen hasta que el examinador diga su nombre.",
        "Після antes de que («перш ніж») subjuntivo вживається ЗАВЖДИ: No abran el cuadernillo antes de que empiece el tiempo. Форми subjuntivo для usted/ustedes збігаються з формальним імперативом (termine, diga, empiece, llamen). У реченні «antes de que empiece el tiempo» форма empiece — 3-тя особа однини (безособово: «коли почнеться час»), а не наказ «почніть».",
      ],
      compare: [
        "УКР: українська каже майбутнім часом («Коли закінчите...», «Доки екзаменатор не назве...»). В іспанській після cuando / hasta que про майбутнє НЕ ставлять Futuro, а ставлять Subjuntivo.",
        "ENG: в англійській тут Present Simple («When you finish, hand in the sheet»), а в іспанській — Presente de subjuntivo («Cuando termine, entregue la hoja»).",
      ],
      forms: [
        "сполучник|значення|приклад із Subjuntivo",
        "cuando|коли (у майбутньому)|Cuando termine, levante la mano.",
        "hasta que|доки не|Espere hasta que le llamen.",
        "antes de que|перш ніж|Revise todo antes de que acabe el tiempo.",
        "en cuanto|щойно|En cuanto salga la nota, la consulto.",
      ],
      mistakes: [
        "Не кажіть «Cuando terminará, entregue...» — після cuando про майбутнє завжди subjuntivo: «Cuando termine».",
        "Відрізняйте «antes de + інфінітив» (один підмет: antes de salir) від «antes de que + subjuntivo» (різні підмети: antes de que acabe el tiempo).",
      ],
      example: "Cuando termine el examen, entregue la hoja y salga en silencio.",
      exampleTr: "Коли закінчите іспит, здайте бланк і вийдіть у тиші.",
      examples: [
        "Esperen en la sala hasta que el funcionario diga su nombre.",
        "Revise sus respuestas antes de que termine el plazo de treinta minutos.",
        "Cuando entre al aula, muestre su documento sin hablar.",
      ],
      examplesTr: [
        "Чекайте в залі, доки працівник не назве ваше ім'я.",
        "Перевірте свої відповіді, перш ніж закінчиться час у тридцять хвилин.",
        "Коли зайдете в аудиторію, покажіть документ мовчки.",
      ],
      ex: [
        TG(
          "Cuando ___ el examen, levante la mano en silencio. (usted, terminar)",
          "termine",
          "termina",
          "terminará",
          "Коли закінчите іспит, мовчки підніміть руку.",
          "Майбутня умова після cuando в інструкції вимагає subjuntivo: termine (не futuro й не indicativo)."
        ),
        TG(
          "Espere fuera hasta que el examinador ___ su nombre. (decir)",
          "diga",
          "dice",
          "dirá",
          "Зачекайте зовні, доки екзаменатор не назве ваше ім'я.",
          "Після hasta que про ще не виконану дію потрібен subjuntivo від decir: diga."
        ),
        TG(
          "No abran el cuadernillo antes de que ___ el tiempo. (empezar)",
          "empiece",
          "empieza",
          "empezará",
          "Не відкривайте буклет, перш ніж почнеться час.",
          "Після antes de que завжди ставиться subjuntivo: empiece (z → c перед e)."
        ),
        TG(
          "Revise todos sus datos antes de que ___ el plazo. (acabar)",
          "acabe",
          "acaba",
          "acabará",
          "Перевірте всі свої дані, перш ніж спливе час.",
          "Після antes de que — Presente de subjuntivo від acabar: acabe."
        ),
        TG(
          "En cuanto ___ los resultados, los consultaré en la sede electrónica. (salir)",
          "salgan",
          "salen",
          "saldrán",
          "Щойно вийдуть результати, я перевірю їх на електронному порталі.",
          "En cuanto («щойно») у майбутньому значенні вимагає subjuntivo: salgan (від salir)."
        ),
        TG(
          "Permanezcan sentados hasta que la funcionaria ___ todas las hojas. (recoger)",
          "recoja",
          "recoge",
          "recogerá",
          "Залишайтеся на місцях, доки працівниця не збере всі бланки.",
          "Subjuntivo від recoger (g → j перед a): recoja."
        ),
        TG(
          "Cuando ___ al aula, muestre su NIE original. (usted, entrar)",
          "entre",
          "entra",
          "entrará",
          "Коли зайдете в аудиторію, покажіть свій оригінал NIE.",
          "Інструкція на майбутнє після cuando: subjuntivo entre."
        ),
        TG(
          "No salgan de la sala hasta que yo ___ el aviso. (dar)",
          "dé",
          "doy",
          "daré",
          "Не виходьте із зали, доки я не дам оголошення.",
          "Presente de subjuntivo від dar для yo: dé (з графічним наголосом)."
        ),
        TG(
          "Pida ayuda antes de que ___ la hoja por error. (usted, tachar)",
          "tache",
          "tacha",
          "tachará",
          "Попросіть допомоги, перш ніж помилково закреслите бланк.",
          "Після antes de que завжди subjuntivo: tache."
        ),
        TG(
          "Cuando ___ todos los aspirantes, cerraremos la puerta. (llegar)",
          "lleguen",
          "llegan",
          "llegarán",
          "Коли прийдуть усі кандидати, ми зачинимо двері.",
          "Subjuntivo для llegar у множині (g → gu перед e): lleguen."
        ),
        TD(
          "Examinador: ¿Cuándo pueden abrir el cuadernillo de preguntas?",
          "Solo cuando usted dé la señal y empiece el tiempo.",
          "Solo cuando usted da la señal y empieza el tiempo.",
          "Solo cuando usted dará la señal y empezará el tiempo.",
          "Коли можна відкривати буклет із питаннями?",
          "Умова на майбутнє після cuando вимагає subjuntivo: dé і empiece.",
          [
            "Лише коли ви дасте сигнал і почнеться час.",
            "Помилка: indicativo замість subjuntivo для майбутньої дії.",
            "Помилка: після cuando не вживається майбутній час futuro.",
          ]
        ),
        TD(
          "Funcionario: ¿Qué hace usted cuando termine el test?",
          "Cuando termine, entrego el cuadernillo y la hoja en su mesa.",
          "Cuando terminaré, entrego el cuadernillo y la hoja.",
          "Cuando terminando, entrego la hoja.",
          "Що ви робите, коли закінчите тест?",
          "Після cuando про майбутнє ставимо subjuntivo: Cuando termine.",
          [
            "Коли закінчу, здам буклет і бланк на ваш стіл.",
            "Помилка: futuro (terminaré) після cuando не вживається.",
            "Помилка: герундій не ставиться після cuando.",
          ]
        ),
      ],
    },
    {
      level: "a",
      title: "Condicionales (помилки, запізнення й перездача)",
      rule: "Реальні умови (Si + presente → presente / futuro / imperativo) описують правила іспиту. Гіпотетичні умови (Si + imperfecto de subjuntivo → condicional) описують можливі сценарії.",
      rules: [
        "1-й тип (реальна умова в правилах DGT): Si + Presente de indicativo, + Imperativo / Presente / Futuro. Наприклад: Si comete un error, levante la mano. Si aprueba hoy, podrá pasar al examen práctico.",
        "2-й тип (гіпотетична ситуація): Si + Imperfecto de subjuntivo (-ra), + Condicional simple (-ría). Наприклад: Si el NIE estuviera caducado, no podría entrar. Si suspendiera dos veces, tendría que renovar tasas.",
      ],
      compare: [
        "УКР: українська розрізняє «Якщо помилитеся, підніміть руку» (реально) та «Якби я не склав, довелося б оновити мито» (гіпотетично з часткою «би»).",
        "ENG: 1st conditional («If you make a mistake, raise your hand») і 2nd conditional («If I failed, I would have to renew fees»).",
      ],
      forms: [
        "тип умови|після Si|головна частина",
        "реальна (1-й тип)|Presente de indicativo|Imperativo / Presente / Futuro",
        "гіпотетична (2-й тип)|Imperfecto de subjuntivo (-ra)|Condicional (-ría)",
      ],
      mistakes: [
        "Після «Si» (якщо) НІКОЛИ не ставлять Presente de subjuntivo і НІКОЛИ не ставлять Condicional («Si tendría» — груба помилка; правильно «Si tuviera»).",
        "У реальній умові після Si завжди Presente de indicativo («Si comete un error», а не «Si cometerá»).",
      ],
      example: "Si se equivoca de casilla, pregunte al examinador cómo corregirla.",
      exampleTr: "Якщо помилитеся клітинкою, запитайте екзаменатора, як її виправити.",
      examples: [
        "Si aprueba el teórico hoy, podrá presentarse al examen práctico.",
        "Si suspendiera las dos convocatorias, tendría que renovar las tasas.",
        "Si llega tarde al llamamiento, no podrá entrar al aula hoy.",
      ],
      examplesTr: [
        "Якщо ви складете теорію сьогодні, зможете податися на практичний іспит.",
        "Якби ви не склали обидві спроби, довелося б повторно сплатити держмито.",
        "Якщо ви запізнитеся на перекличку, сьогодні вас не впустять в аудиторію.",
      ],
      ex: [
        TG(
          "Si ___ alguna duda administrativa, levante la mano.",
          "tiene",
          "tenga",
          "tendrá",
          "Якщо маєте якесь адміністративне питання, підніміть руку.",
          "Реальна умова 1-го типу: після Si завжди Presente de indicativo (tiene)."
        ),
        TG(
          "Si su NIE ___ caducado, no podrá acceder al aula.",
          "está",
          "esté",
          "estará",
          "Якщо ваш NIE прострочений, ви не зможете зайти в аудиторію.",
          "Після Si в реальній умові ставимо Presente de indicativo: está."
        ),
        TG(
          "Si ___ cuatro fallos, el resultado será no apto.",
          "comete",
          "cometa",
          "cometerá",
          "Якщо зробите чотири помилки, результат буде «не склав».",
          "Умова 1-го типу: Si + Presente de indicativo (comete) → Futuro (será)."
        ),
        TG(
          "Si suena el teléfono durante la prueba, el examinador ___ el examen.",
          "anulará",
          "anularía",
          "anule",
          "Якщо під час іспиту задзвонить телефон, екзаменатор анулює іспит.",
          "Реальна умова (Si suena — Presente) поєднується з Futuro: anulará."
        ),
        TG(
          "Si yo ___ hoy, pediría cita para la segunda convocatoria.",
          "suspendiera",
          "suspendería",
          "suspenda",
          "Якби я сьогодні не склав, я б записався на другу спробу.",
          "Гіпотетична умова 2-го типу: після Si потрібен Imperfecto de subjuntivo (suspendiera), ніколи не condicional."
        ),
        TG(
          "Si no trajeras el original, no ___ hacer el examen.",
          "podrías",
          "puedes",
          "pudieras",
          "Якби ти не приніс оригінал, ти б не зміг складати іспит.",
          "Після Si + Imperfecto de subjuntivo (trajeras) у головній частині стоїть Condicional: podrías."
        ),
        TG(
          "Si ___ las dos convocatorias, tendría que renovar las tasas.",
          "suspendiera",
          "suspenderá",
          "suspendería",
          "Якби я не склав обидві спроби, мені довелося б оновити держмито.",
          "Головна частина в Condicional (tendría) вимагає після Si Imperfecto de subjuntivo: suspendiera."
        ),
        TG(
          "Si ___ tarde al llamamiento, no le dejarán entrar.",
          "llega",
          "llegue",
          "llegará",
          "Якщо ви прийдете із запізненням на перекличку, вас не впустять.",
          "Реальна умова 1-го типу: Si + Presente de indicativo (llega)."
        ),
        TG(
          "Si tuvieras un justificante de renovación, el funcionario te ___ entrar.",
          "dejaría",
          "deja",
          "dejara",
          "Якби в тебе була довідка про поновлення, працівник впустив би тебе.",
          "2-й тип умови: Si tuvieras → Condicional (dejaría)."
        ),
        TG(
          "Si ___ hoy el teórico, tendrás dos años para aprobar el práctico.",
          "apruebas",
          "apruebes",
          "aprobarás",
          "Якщо сьогодні складеш теорію, матимеш два роки, щоб скласти практику.",
          "Реальна умова 1-го типу для tú: Si apruebas (Presente de indicativo)."
        ),
        TD(
          "Examinador: ¿Qué hace si se equivoca al marcar una casilla?",
          "Si me equivoco, levanto la mano y le pregunto cómo tacharla.",
          "Si me equivocaré, levanto la mano.",
          "Si me equivoque, levanto la mano.",
          "Що ви робите, якщо помилитеся, позначаючи клітинку?",
          "Реальна умова 1-го типу вимагає Si + Presente de indicativo: Si me equivoco.",
          [
            "Якщо я помилюся, я підніму руку й запитаю вас, як її закреслити.",
            "Помилка: майбутній час не ставиться після Si.",
            "Помилка: Presente de subjuntivo не ставиться після Si.",
          ]
        ),
        TD(
          "Funcionario: ¿Qué pasaría si usted olvidara su NIE en casa?",
          "Si olvidara mi NIE, no podría hacer el examen hoy.",
          "Si olvidaría mi NIE, no podría hacer el examen hoy.",
          "Si olvido mi NIE, no podría hacer el examen hoy.",
          "Що б сталося, якби ви забули свій NIE вдома?",
          "Гіпотетична умова 2-го типу: Si + Imperfecto de subjuntivo (olvidara) → Condicional (podría).",
          [
            "Якби я забув свій NIE, я б не зміг складати іспит сьогодні.",
            "Помилка: condicional (olvidaría) ніколи не ставиться після Si.",
            "Помилка: змішування Presente (1-й тип) і Condicional (2-й тип).",
          ]
        ),
      ],
    },
    {
      level: "m",
      title: "Pretérito indefinido (попередні спроби й оплата мита)",
      rule: "Pretérito indefinido описує завершені дії в минулому з чіткими маркерами (ayer, la semana pasada, el año pasado) — оплата мита, візит до Jefatura, попередні спроби іспиту.",
      rules: [
        "Правильні дієсла на -ar: -é (pagé, firmé, entregué); на -er/-ir: -í (suspendí, escribí). Іррегулярні в адміністративному контексті: ir → fui, hacer → hice, tener → tuve, estar → estuve, poder → pude, aprobar → aprobé, suspender → suspendí.",
        "Маркери часу вимагають indefinido, а не perfecto: Ayer pagué las tasas, La semana pasada fui a la Jefatura, El año pasado suspendí el teórico. Perfecto (he pagado) стосується сьогодні/щойно; indefinido — конкретний минулий момент.",
      ],
      compare: [
        "УКР: «Учора я сплатив(ла)» → Ayer pagué (одноразова завершена дія), «Я вже сплатив(ла)» (сьогодні) → Ya he pagado.",
        "ENG: indefinido ≈ simple past («I paid yesterday»); perfecto ≈ present perfect («I have already paid»).",
      ],
      forms: [
        "дієслово|yo (indefinido)|маркер часу",
        "pagar|pagué|ayer las tasas",
        "ir|fui|la semana pasada a la Jefatura",
        "hacer|hice|ayer la solicitud",
        "suspender / aprobar|suspendí / aprobé|el año pasado el teórico",
        "entregar / firmar|entregué / firmé|al salir del aula ayer",
      ],
      mistakes: [
        "Не кажіть «Ayer he pagado» — з ayer потрібен indefinido: «Ayer pagué».",
        "Для ir використовуйте fui / fue, а не fui con perfecto: «Fui a la Jefatura el lunes».",
      ],
      example: "La semana pasada pagué la tasa 2.1 y ayer hice el examen teórico en papel.",
      exampleTr: "Минулого тижня я сплатив(ла) мито 2.1, а вчора склав(ла) письмовий теоретичний іспит.",
      examples: [
        "El año pasado suspendí una convocatoria y renové las tasas.",
        "Ayer fui a la Jefatura y entregué el impreso firmado.",
        "Hace dos meses aprobé el teórico y pedí cita para el práctico.",
      ],
      examplesTr: [
        "Минулого року я не склав(ла) одну спробу й поновив(ла) збір.",
        "Вчора я ходив(ла) до управління й здав(ла) підписаний бланк.",
        "Два місяці тому я склав(ла) теорію й записався на практику.",
      ],
      ex: [
        TG(
          "Ayer ___ las tasas del examen en el banco.",
          "pagué",
          "he pagado",
          "pago",
          "Вчора я сплатив(ла) збір за іспит у банку.",
          "Маркер ayer вимагає Pretérito indefinido: pagué.\nHe pagado — perfecto для сьогодні; pago — теперішній час."
        ),
        TG(
          "La semana pasada ___ a la Jefatura a pedir cita.",
          "fui",
          "he ido",
          "voy",
          "Минулого тижня я ходив(ла) до управління, щоб записатися.",
          "La semana pasada + завершена поїздка → indefinido від ir: fui."
        ),
        TG(
          "El mes pasado ___ la solicitud del permiso B.",
          "hice",
          "he hecho",
          "hago",
          "Минулого місяця я подав(ла) заяву на права категорії B.",
          "El mes pasado — минулий період → hice (hacer)."
        ),
        TG(
          "En la convocatoria de marzo ___ el examen teórico.",
          "suspendí",
          "he suspendido",
          "suspendo",
          "У березневій спробі я не склав(ла) теоретичний іспит.",
          "Конкретна минула спроба → suspendí."
        ),
        TG(
          "El año pasado ___ el teórico a la primera.",
          "aprobé",
          "he aprobado",
          "apruebo",
          "Минулого року я склав(ла) теорію з першої спроби.",
          "El año pasado → aprobé."
        ),
        TG(
          "Ayer ___ el cuadernillo y la hoja al examinador.",
          "entregué",
          "he entregado",
          "entrego",
          "Вчора я здав(ла) екзаменатору буклет і бланк.",
          "Ayer + завершена дія → entregué."
        ),
        TG(
          "La semana pasada ___ el formulario en la mesa de atención.",
          "firmé",
          "he firmado",
          "firmo",
          "Минулого тижня я підписав(ла) анкету за стілом прийому.",
          "Firmé — indefinido для минулого тижня."
        ),
        TG(
          "Hace un año no ___ entrar al aula sin documento en vigor.",
          "pude",
          "he podido",
          "puedo",
          "Рік тому мені не дали зайти в аудиторію без чинного документа.",
          "Минулий відмовлений доступ → pude (poder)."
        ),
        TG(
          "Ayer por la mañana ___ en la sala de espera una hora.",
          "estuve",
          "he estado",
          "estoy",
          "Учора вранці я годину чекав(ла) у залі очікування.",
          "Конкретний інтервал учора → estuve (estar)."
        ),
        TD(
          "Funcionario: ¿Cuándo pagó usted la tasa 2.1?",
          "La pagué ayer por la mañana en la sede electrónica.",
          "La he pagado ayer por la mañana en la sede electrónica.",
          "La pago ayer por la mañana en la sede electrónica.",
          "Коли ви сплатили мито 2.1?",
          "Відповідь з маркером ayer вимагає indefinido: pagué.",
          [
            "Я сплатив(ла) її вчора вранці на електронному порталі.",
            "Помилка: ayer не поєднується з perfecto he pagado.",
            "Помилка: теперішній час pago для минулої дії учора.",
          ]
        ),
        TD(
          "Examinador: ¿Fue a la Jefatura la semana pasada?",
          "Sí, fui el martes y presenté mi documento de identidad.",
          "Sí, he ido el martes y he presentado mi documento.",
          "Sí, voy el martes y presento mi documento.",
          "Ви були в управлінні минулого тижня?",
          "La semana pasada + конкретний візит → fui, presenté (indefinido).",
          [
            "Так, я ходив(ла) у вівторок і пред'явив(ла) документ.",
            "Помилка: perfecto замість indefinido для минулого тижня.",
            "Помилка: теперішній час для завершеного візиту.",
          ]
        ),
        TD(
          "Funcionario: ¿Aprobó usted el teórico el año pasado?",
          "No, suspendí en junio y volví a pagar las tasas.",
          "No, he suspendido en junio y he vuelto a pagar las tasas.",
          "No, suspendo en junio y vuelvo a pagar las tasas.",
          "Ви склали теорію минулого року?",
          "El año pasado / en junio — минулі події → suspendí, volví (indefinido).",
          [
            "Ні, у червні я не склав(ла) і знову сплатив(ла) збір.",
            "Помилка: perfecto для далекого минулого року.",
            "Помилка: теперішній час для завершених подій минулого року.",
          ]
        ),
      ],
    },
    {
      level: "m",
      title: "Pronombres y demostrativos (бланк, екран і речі)",
      rule: "Займенники lo/la/los/las і демонстративи este/ese/aquel допомагають вказувати на бланки, екран і особисті речі під час іспиту в DGT.",
      rules: [
        "Прямі займенники (objeto directo) замінюють іменник: la hoja → La rellené ayer; el cuadernillo → Lo dejé en la mesa. У множині: los datos → Los compruebo antes de firmar.",
        "Демонстративи: este/esta (тут, близько до говорячого), ese/esa (біля співрозмовника або на столі), aquel/aquella (далеко). Присвійні: mío/tuyo/suyo узгоджуються з рідом і числом: Ese bolígrafo es mío; Esta casilla es la suya.",
      ],
      compare: [
        "УКР: «Цей бланк» → esta hoja; «Той екран» → esa pantalla; «Моя ручка» → mi bolígrafo або es mío.",
        "ENG: direct object pronouns before the verb («I filled it» → La rellené); demonstratives this/that → este/ese.",
      ],
      forms: [
        "тип|форма|приклад DGT",
        "OD жін. одн.|la|¿Esta hoja? La rellené ayer.",
        "OD чол. одн.|lo|El código: lo leo en el cuadernillo.",
        "OD множ.|los / las|Los datos: los reviso antes de entregar.",
        "демонстратив|este / ese / aquel|Esta mesa / Ese ordenador / Aquel aviso",
        "присвійний|mío / tuya / suyo|Ese bolígrafo es mío.",
      ],
      mistakes: [
        "Не дублюйте іменник і займенник: правильно «La firmé», а не «La firmé la hoja» (подвійний complemento допустимий лише з le: Se la di al funcionario).",
        "Este/ese змінюються за родом: este cuadernillo, esta hoja, esos auriculares (заборонені).",
      ],
      example: "¿Esta hoja de respuestas? La rellené con bolígrafo azul. Ese código es el del examen.",
      exampleTr: "Цей бланк відповідей? Я його заповнив(ла) синьою ручкою. Той код — код іспиту.",
      examples: [
        "No toque ese ordenador táctil; use solo su hoja y su bolígrafo.",
        "Estos auriculares son del centro; los dejo en la entrada.",
        "Aquella puerta del fondo es la salida del aula de examen.",
      ],
      examplesTr: [
        "Не чіпайте той сенсорний комп'ютер; користуйтеся лише своїм бланком і ручкою.",
        "Ці навушники центру; я залишу їх біля входу.",
        "Ті двері в кінці — вихід з екзаменаційної аудиторії.",
      ],
      ex: [
        TG(
          "¿___ hoja de respuestas es la suya?",
          "Esta",
          "Esa",
          "Aquel",
          "Цей бланк відповідей — ваш?",
          "Бланк біля кандидата на столі → esta hoja. Окремо в реченні La rellené — прямий займенник la."
        ),
        TG(
          "___ bolígrafo azul es mío, no el del centro.",
          "Ese",
          "Este",
          "Esa",
          "Та синя ручка — моя, не центрова.",
          "Ручка далі на столі або в руці іншої людини → ese bolígrafo; mío узгоджується з ч.р."
        ),
        TG(
          "El examinador recoge ___ cuadernillos y ___ hojas al terminar.",
          "los / las",
          "los / la",
          "las / los",
          "Екзаменатор забирає буклети й бланки після завершення.",
          "Los cuadernillos (ч.р. мн.) → los; las hojas (ж.р. мн.) → las."
        ),
        TG(
          "¿Puedo usar ___ pantalla táctil del puesto tres?",
          "esa",
          "este",
          "aquella",
          "Чи можу я користуватися тим сенсорним екраном місця три?",
          "Екран на відстані від кандидата, але в залі — esa pantalla."
        ),
        TG(
          "No reconozco ___ código de barras en mi justificante.",
          "este",
          "ese",
          "esta",
          "Я не розпізнаю цей штрих-код на своїй квитанції.",
          "Код у руках кандидата → este (близько до говорячого)."
        ),
        TG(
          "___ datos personales los escribí en mayúsculas.",
          "Los",
          "Las",
          "La",
          "Свої персональні дані я написав(ла) великими літерами.",
          "Datos — ч.р. мн.: Los datos ... займенник los перед escribí."
        ),
        TG(
          "¿Es ___ tarjeta suya o de la autoescuela?",
          "esta",
          "ese",
          "aquel",
          "Ця картка ваша чи автошколи?",
          "Карта в руках → esta tarjeta; la suya — окремий займенник для «ваша (картка)»."
        ),
        TG(
          "___ funcionario de esa mesa explica las normas.",
          "Ese",
          "Este",
          "Esa",
          "Той працівник за тим столом пояснює правила.",
          "Funcionario ч.р. одн. на відстані → ese funcionario; esa mesa вже вказує стіл."
        ),
        TG(
          "Ayer ___ rellené en casa y hoy la entregué en el aula.",
          "la",
          "lo",
          "le",
          "Учора я заповнив(ла) її вдома, а сьогодні здав(ла) в аудиторії.",
          "Hoja / hoja de respuestas — ж.р.: la rellené, la entregué (займенник перед дієсловом)."
        ),
        TD(
          "Funcionario: ¿Trajo usted el justificante?",
          "Sí, aquí lo tiene; lo pagué ayer.",
          "Sí, aquí la tiene; la pagué ayer.",
          "Sí, aquí le tiene; le pagué ayer.",
          "Ви принесли квитанцію?",
          "Justificante — ч.р.: lo tiene; lo pagué.",
          [
            "Так, ось він; я сплатив(ла) вчора.",
            "Помилка: la для чоловічого роду justificante.",
            "Помилка: le — не прямий займенник для «квитанцію».",
          ]
        ),
        TD(
          "Examinador: ¿Esta es su hoja?",
          "Sí, es la mía; la revisé dos veces.",
          "Sí, es el mío; lo revisé dos veces.",
          "Sí, es mía; revisé dos veces.",
          "Це ваш бланк?",
          "Hoja — ж.р.: la mía; la revisé (займенник перед дієсловом).",
          [
            "Так, це мій; я перевірив(ла) його двічі.",
            "Помилка: el mío / lo для жіночого hoja.",
            "Помилка: без займенника la перед revisé у значенні «бланк».",
          ]
        ),
        TD(
          "Funcionario: ¿Necesita auriculares?",
          "No, gracias; esos son del centro y no los necesito para el examen en papel.",
          "No, gracias; estos son del centro y no las necesito.",
          "No, gracias; aquellos son del centro y no lo necesito.",
          "Вам потрібні навушники?",
          "Auriculares — ч.р. мн.: esos ... no los necesito.",
          [
            "Ні, дякую; ті центрові, і вони мені не потрібні для паперового іспиту.",
            "Помилка: las для чоловічого множини auriculares.",
            "Помилка: lo однини для множини auriculares.",
          ]
        ),
      ],
    },
  ];
})();
