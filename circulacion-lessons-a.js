// DGT · Circulación (A2) — уроки 1–18, рівень «Початківець».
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
    start: 1,
    lessons: [
      {
        level: "b",
        title: "Ser y estar",
        rule: "Ser описує постійні ознаки, роль і правила дорожнього руху. Estar описує місце й тимчасовий стан під час їзди чи іспиту.",
        rules: [
        "У міській їзді на мото ser і estar не можна плутати. Ser називає роль і правила (Soy alumno, El examen es práctico). Estar називає місце й стан (Estoy en el carril derecho, El semáforo está en rojo).",
        "Через pinganillo питають про місце й стан. Правила та ролі — ser: Ceda el paso es una norma."
        ],
        compare: [
        "УКР: у значенні місця «є» часто опускають. В іспанській: El semáforo está en rojo.",
        "ENG: «The limit is fifty» → es cincuenta; «The bike is in the lane» → está en el carril."
        ],
        forms: [
        "особа|ser (суть / правило)|estar (місце / стан)",
        "yo|soy|estoy",
        "tú|eres|estás",
        "él / ella / usted|es|está",
        "nosotros|somos|estamos",
        "ellos / ustedes|son|están"
        ],
        mistakes: [
        "Місце на calzada чи в gloriete — estar, не soy en la calzada.",
        "Стан сигналів en rojo / en verde — estar."
        ],
        example: "Soy alumno de circulación A2. Estoy en el carril derecho antes de la glorieta.",
        exampleTr: "Я учень модуля їзди A2. Я в правому смузі перед кільцем.",
        examples: [
        "El examinador es muy estricto con el ángulo muerto.",
        "Mi retrovisor izquierdo está bien ajustado.",
        "El límite de velocidad en esta calle es de cincuenta."
        ],
        examplesTr: [
        "Екзаменатор суворий щодо мертвої зони.",
        "Моє ліве дзеркало добре налаштоване.",
        "Обмеження швидкості на цій вулиці — п'ятдесят."
        ],
        ex: [
        TG("Yo ___ alumno de circulación en moto.", "soy", "estoy", "es", "Я учень модуля їзди на мотоциклі.", "Роль — ser: soy."),
        TG("El semáforo ___ en rojo en el cruce.", "está", "es", "soy", "Світлофор червоний на перехресті.", "Стан сигналу — está."),
        TG("La falta de no ceder el paso ___ eliminatoria.", "es", "está", "están", "Ненадання переваги — виключне порушення.", "Тип порушення — es."),
        TG("Nosotros ___ en la ruta del examen práctico.", "estamos", "somos", "están", "Ми на маршруті практичного іспиту.", "Місце — estamos."),
        TG("El carril derecho ___ para circulación lenta.", "es", "está", "estoy", "Права смуга для повільного руху.", "Призначення — es."),
        TG("La moto del examen ___ parada junto al paso de peatones.", "está", "es", "son", "Мото зупинена біля переходу.", "Стан parada — está."),
        TG("Tú ___ muy concentrado al adelantar.", "estás", "eres", "está", "Ти зосереджений під час обгону.", "Стан — estás."),
        TG("Los peatones ___ en la acera.", "están", "son", "es", "Пішоходи на тротуарі.", "Місце — están."),
        TG("El instructor ___ de la autoescuela municipal.", "es", "está", "estoy", "Інструктор із муніципальної автошколи.", "Приналежність — es de."),
        TD("Instructor: ¿Dónde estás en la glorieta?", "Estoy en el carril exterior con el intermitente izquierdo encendido.", "Soy en el carril exterior con el intermitente izquierdo encendido.", "Estoy en el carril exterior; el intermitente es encendido.", "Де ти на кільці?", "Місце — estoy.", ["Зовнішня смуга, лівий поворотник увімкнено.", "Помилка: ser для місця.", "Помилка: ser для стану поворотника."]),
        TD("Instructor: ¿El semáforo está en ámbar?", "Sí, está en ámbar y estoy frenando sin rebasar la línea.", "Sí, es en ámbar y estoy frenando sin rebasar la línea.", "Sí, está en ámbar y estoy es nervioso.", "Світлофор жовтий?", "Сигнал — está en ámbar.", ["Так, жовтий; гальмую на лінії.", "Помилка: es en ámbar.", "Помилка: estoy es — неможлива конструкція."]),
        TD("Instructor: ¿Cómo estás antes del adelantamiento?", "Estoy nervioso, pero miro el retrovisor y el ángulo muerto.", "Soy nervioso, pero miro el retrovisor y el ángulo muerto.", "Estás nervioso, pero miras el retrovisor y el ángulo muerto.", "Як ти перед обгоном?", "Емоція — estoy nervioso.", ["Хвилююся, але перевіряю дзеркала й мертву зону.", "Помилка: soy nervioso.", "Помилка: estás — не відповідь про себе."])
        ],
      },
      {
        level: "b",
        title: "Tener. Hay",
        rule: "Tener означає «мати». Hay означає «є / існує» і не змінюється за числом.",
        rules: [
        "На маршруті: Tengo carnet A2, Tengo que mirar el retrovisor. Hay описує наявність на дорозі: Hay un paso de peatones, Hay señal de stop.",
        "Питання: ¿Hay peatones en el cruce? No hay sitio para aparcar. Володіння — tener у потрібній формі."
        ],
        compare: [
        "УКР: «На перехресті є світлофор» — hay; «У мене є шолом» — tengo casco.",
        "ENG: hay ≈ there is; tener ≈ have."
        ],
        forms: [
        "форма|tener|hay",
        "yo|tengo|hay",
        "tú|tienes|hay",
        "él / ella|tiene|hay",
        "nosotros|tenemos|hay",
        "ellos|tienen|hay"
        ],
        mistakes: [
        "Не кажуть hay casco замість tengo casco.",
        "Відсутність: no hay sitio, не no está sitio для існування місця."
        ],
        example: "Tengo casco homologado. Hay una glorieta al final de la calle.",
        exampleTr: "У мене сертифікований шолом. На кінці вулиці є кільце.",
        examples: [
        "Tengo que activar el intermitente antes de cambiar de carril.",
        "Hay línea continua y no puedo adelantar.",
        "El alumno tiene miedo de los peatones en el paso de cebra."
        ],
        examplesTr: [
        "Мушу ввімкнути поворотник перед зміною смуги.",
        "Є суцільна лінія — не можу обганяти.",
        "Учень боїться пішоходів на зебрі."
        ],
        ex: [
        TG("Yo ___ carnet A2 para esta moto.", "tengo", "tiene", "hay", "У мене права A2 для цього мото.", "Yo — tengo."),
        TG("En el cruce ___ un paso de peatones señalizado.", "hay", "tienen", "tengo", "На перехресті є пішохідний перехід.", "Існування — hay."),
        TG("El alumno ___ que reducir en la zona escolar.", "tiene", "tengo", "hay", "Учень мусить знизити швидкість у шкільній зоні.", "Tener que — tiene."),
        TG("¿___ muchos coches en la glorieta ahora?", "Hay", "Tiene", "Tengo", "Чи багато авто на кільці?", "¿Hay + sustantivo?"),
        TG("Nosotros ___ prisa porque el semáforo va a cambiar.", "tenemos", "tienen", "hay", "Ми поспішаємо — світлофор скоро зміниться.", "Tener prisa — tenemos."),
        TG("No ___ sitio para aparcar la moto en la calle.", "hay", "está", "tengo", "Немає місця паркувати мото на вулиці.", "No hay sitio."),
        TG("Yo ___ que revisar el ángulo muerto antes de girar.", "tengo", "tiene", "hay", "Мушу перевірити мертву зону перед поворотом.", "Yo + tener que."),
        TG("En la calzada no ___ nadie corriendo.", "hay", "está", "tiene", "На проїжджій частині ніхто не біжить.", "No hay nadie."),
        TG("Tú ___ la chaqueta con protecciones para la práctica.", "tienes", "tiene", "hay", "У тебе куртка із захистом.", "Tú — tienes."),
        TD("Instructor: ¿Tienes el pinganillo bien colocado?", "Sí, tengo el pinganillo y oigo tus indicaciones.", "Sí, hay el pinganillo y oigo tus indicaciones.", "Sí, tiene el pinganillo y oigo tus indicaciones.", "Чи добре надягнутий навушник?", "Відповідь yo — tengo.", ["Так, у мене навушник, чую вказівки.", "Помилка: hay замість tener.", "Помилка: tiene — «він має»."]),
        TD("Instructor: ¿Hay semáforo en ese cruce?", "Sí, hay semáforo y también señal de ceda el paso.", "Sí, tengo semáforo y también señal de ceda el paso.", "Sí, está semáforo y también señal de ceda el paso.", "Чи є світлофор на перехресті?", "Інфраструктура — hay.", ["Так, є світлофор і знак ceda el paso.", "Помилка: tener.", "Помилка: está не вводить існування."]),
        TD("Instructor: ¿Tenéis tiempo para otra vuelta por la glorieta?", "Sí, tenemos tiempo antes de volver al examinador.", "Sí, tienen tiempo antes de volver al examinador.", "Sí, hay tiempo antes de volver al examinador.", "Чи є час на ще один заїзд?", "Nosotros — tenemos.", ["Так, маємо час до повернення до екзаменатора.", "Помилка: tienen.", "Помилка: hay ≠ «ми маємо»."])
        ],
      },
      {
        level: "b",
        title: "El artículo. El género de los sustantivos",
        rule: "Чоловічий рід: el; жіночий: la. Множина: los і las.",
        rules: [
        "Дорожні терміни: el semáforo, la señal, el carril, la glorieta, el paso de peatones. Від роду залежить прикметник.",
        "У іспиті чуєте повні форми: la línea continua, el límite de velocidad."
        ],
        compare: [
        "УКР: рід не позначається; іспанська потребує el/la.",
        "ENG: the для всіх; Spanish узгоджує рід."
        ],
        forms: [
        "рід|однина|множина",
        "чол.|el|los",
        "жін.|la|las",
        "приклад|el cruce / la calzada|los retrovisores / las señales"
        ],
        mistakes: [
        "Glorieta, señal, moto — жін.: la glorieta, la señal.",
        "Carril, semáforo — чол.: el carril, el semáforo."
        ],
        example: "El semáforo está en rojo. La señal indica ceda el paso.",
        exampleTr: "Світлофор червоний. Знак вказує ceda el paso.",
        examples: [
        "El casco integral homologado es obligatorio en la práctica.",
        "La línea continua prohíbe adelantar en esta calle.",
        "Los peatones cruzan por el paso de cebra señalizado."
        ],
        examplesTr: [
        "Повний шолом обов'язковий на практиці.",
        "Суцільна лінія забороняє обгін.",
        "Пішоходи переходять по зебрі."
        ],
        ex: [
        TG("___ semáforo cambia a verde.", "El", "La", "Las", "Світлофор зеленіє.", "Semáforo — el."),
        TG("___ glorieta tiene tres salidas.", "La", "El", "Los", "Кільце має три виїзди.", "Glorieta — la."),
        TG("___ línea continua separa los sentidos.", "La", "El", "Los", "Суцільна лінія розділяє напрямки.", "Línea — la."),
        TG("___ retrovisores deben estar limpios.", "Los", "Las", "El", "Дзеркала мають бути чистими.", "Retrovisores — los."),
        TG("___ carril derecho es el más seguro en ciudad.", "El", "La", "Las", "Права смуга найбезпечніша.", "Carril — el."),
        TG("___ señal de stop está antes del cruce.", "La", "El", "Los", "Знак stop перед перехрестям.", "Señal — la."),
        TG("___ intermitente izquierdo avisa el cambio de carril.", "El", "La", "Las", "Лівий поворотник попереджає про зміну смуги.", "Intermitente — el."),
        TG("___ acera es solo para peatones.", "La", "El", "Los", "Тротуар лише для пішоходів.", "Acera — la."),
        TG("___ faltas eliminatorias anulan el examen.", "Las", "Los", "El", "Виключні порушення скасовують іспит.", "Faltas — las."),
        TD("Instructor: ¿Dónde está la señal de stop?", "La señal está a la derecha, antes del paso de peatones.", "El señal está a la derecha, antes del paso de peatones.", "Los señal está a la derecha, antes del paso de peatones.", "Де знак stop?", "Señal — la.", ["Праворуч, перед переходом.", "Помилка: el señal.", "Помилка: los señal."]),
        TD("Instructor: ¿Ves el límite de velocidad?", "Sí, veo el límite de cincuenta en la entrada de la calle.", "Sí, veo la límite de cincuenta en la entrada de la calle.", "Sí, veo los límite de cincuenta en la entrada de la calle.", "Бачиш обмеження швидкості?", "Límite — el.", ["Бачу ліміт 50 на в'їзді.", "Помилка: la límite.", "Помилка: los límite."]),
        TD("Instructor: ¿Llevas los guantes homologados?", "Sí, llevo los guantes y el casco cerrado.", "Sí, llevo las guantes y el casco cerrado.", "Sí, llevo el guantes y el casco cerrado.", "Чи вдягнені рукавички?", "Guantes — los.", ["Так, рукавички й закритий шолом.", "Помилка: las guantes.", "Помилка: el guantes."])
        ],
      },
      {
        level: "b",
        title: "El presente",
        rule: "У теперішньому часі закінчення залежать від особи; для yo на -ar зазвичай -o.",
        rules: [
        "Інструктор вказує дії в presente: Reduces la velocidad, Cedes el paso. У відповідях: Freno en el stop, Uso el intermitente.",
        "Пара з інструктором: practicamos la glorieta, cambiamos de carril."
        ],
        compare: [
        "УКР: «гальмую на stop» — одне теперішнє; ES: Freno en la señal de stop.",
        "ENG: I brake — yo freno."
        ],
        forms: [
        "особа|-ar (frenar)|-er (reducir)|-ir (cumplir)",
        "yo|freno|reduzco|cumplo",
        "tú|frenas|reduces|cumples",
        "él|frena|reduce|cumple",
        "nosotros|frenamos|reducimos|cumplimos"
        ],
        mistakes: [
        "Після yo не ставлять третю особу: yo frena — помилка.",
        "Reducir: yo reduzco, не reduzo."
        ],
        example: "Freno en la línea antes del semáforo. Usamos el carril derecho en la glorieta.",
        exampleTr: "Гальмую на лінії перед світлофором. Використовуємо праву смугу на кільці.",
        examples: [
        "Yo activo el intermitente y cambio de carril con seguridad.",
        "El examinador observa si respetas el límite de velocidad.",
        "Nosotros practicamos adelantar solo donde la señal lo permite."
        ],
        examplesTr: [
        "Вмикаю поворотник і безпечно змінюю смугу.",
        "Екзаменатор дивиться, чи дотримуєшся ліміту.",
        "Тренуємо обгін лише де дозволено."
        ],
        ex: [
        TG("Yo ___ el intermitente antes de salir de la glorieta.", "activo", "activa", "activan", "Вмикаю поворотник перед виїздом з кільця.", "Yo — activo."),
        TG("Tú ___ la velocidad ante el paso de peatones.", "reduces", "reduce", "reduzco", "Ти знижуєш швидкість біля переходу.", "Tú — reduces."),
        TG("El alumno ___ el paso a los peatones.", "cede", "cedo", "cedemos", "Учень поступається пішоходам.", "Él — cede."),
        TG("Nosotros ___ por la calle sin rebasar el límite.", "circulamos", "circulo", "circulan", "Їдемо вулицею в межах ліміту.", "Nosotros — circulamos."),
        TG("Yo ___ el ángulo muerto antes de adelantar.", "miro", "miras", "miran", "Перевіряю мертву зону перед обгоном.", "Yo miro."),
        TG("Vosotros ___ la moto en paralelo al bordillo.", "aparcáis", "aparca", "aparcan", "Паркуєте мото паралельно бордюру.", "Vosotros — aparcáis."),
        TG("Los coches ___ en rojo en el semáforo.", "esperan", "espero", "esperas", "Авто чекають на червоний.", "Ellos — esperan."),
        TG("Yo ___ en la señal de stop sin rodar.", "paro", "para", "paran", "Зупиняюся на stop без перекочування.", "Yo paro."),
        TG("El instructor ___ por el pinganillo qué carril usar.", "indica", "indico", "indican", "Інструктор вказує смугу.", "Él indica."),
        TD("Instructor: ¿Qué haces en el paso de cebra?", "Reduzco y miro si hay peatones.", "Reduces y miras si hay peatones.", "Reducen y miran si hay peatones.", "Що робиш на зебрі?", "Відповідь yo — reduzco.", ["Знижую й дивлюся на пішоходів.", "Помилка: tú.", "Помилка: вони."]),
        TD("Instructor: ¿Sorteamos la glorieta ahora?", "Sí, entramos en el carril exterior y salimos con intermitente.", "Sí, entra en el carril exterior y sales con intermitente.", "Sí, entran en el carril exterior y salen con intermitente.", "Проїжджаємо кільце?", "Nosotros/yo узгоджено — entramos...", ["Заїжджаємо зовнішньою смугою.", "Помилка: наказ tú.", "Помилка: ellos."]),
        TD("Instructor: ¿Respetáis la línea continua?", "Sí, no adelantamos donde hay línea continua.", "Sí, no adelanto donde hay línea continua.", "Sí, no adelantan donde hay línea continua.", "Дотримуєтесь суцільної лінії?", "Nosotros — no adelantamos.", ["Не обганяємо при суцільній.", "Помилка: лише yo.", "Помилка: ellos."])
        ],
      },
      {
        level: "b",
        title: "El adjetivo",
        rule: "Прикметник узгоджується з іменником за родом і числом: carril estrecho, señales rojas.",
        rules: [
        "У traffic-фразах: semáforo en rojo, carril derecho, falta leve. Прикметник повторює рід і число іменника.",
        "Після ser/estar прикметник теж узгоджується: La calzada está mojada; El cruce es peligroso."
        ],
        compare: [
        "УКР: «червоний світлофор» без узгодження; ES: semáforo en rojo / luz roja.",
        "ENG: red light; Spanish: roja/rojo за родом."
        ],
        forms: [
        "приклад|форма|пояснення",
        "carril estrecho|чол. одн.|вузька смуга",
        "señales rojas|жін. мн.|червоні знаки",
        "retrovisores limpios|чол. мн.|чисті дзеркала"
        ],
        mistakes: [
        "Не кажуть moto rojo — moto жін.: moto roja.",
        "Faltas deficientes — множина: faltas deficientes."
        ],
        example: "La moto del examen es ligera. Los retrovisores están limpios.",
        exampleTr: "Мото іспиту легке. Дзеркала чисті.",
        examples: [
        "El carril izquierdo está ocupado; uso el derecho.",
        "Las señales de ceda el paso son triangulares y rojas.",
        "Mi falta fue leve, no eliminatoria."
        ],
        examplesTr: [
        "Ліва смуга зайнята — беру праву.",
        "Знаки ceda el paso трикутні й червоні.",
        "Моє порушення було легким, не виключним."
        ],
        ex: [
        TG("La calzada está ___ después de la lluvia.", "mojada", "mojado", "mojados", "Проїжджа частина мокра після дощу.", "Calzada жін. — mojada."),
        TG("El carril es muy ___ en la glorieta.", "estrecho", "estrecha", "estrechas", "Смуга дуже вузька на кільці.", "Carril чол. — estrecho."),
        TG("Las ___ eliminatorias anulan el examen.", "faltas", "falta", "faltos", "Виключні порушення скасовують іспит.", "Faltas мн. — faltas eliminatorias (adj після іменника)."),
        TG("Los semáforos ___ tardaron en cambiar.", "verdes", "verde", "verda", "Зелені світлофори пізно змінились.", "Semáforos мн. — verdes."),
        TG("La señal triangular es ___ y blanca.", "roja", "rojo", "rojos", "Трикутний знак червоний і білий.", "Señal жін. — roja."),
        TG("Tú vas muy ___ para el límite de cincuenta.", "rápido", "rápida", "rápidas", "Ти їдеш занадто швидко для ліміту 50.", "Alumno чол. — rápido."),
        TG("El paso de peatones está ___; hay niños.", "cerca", "ceras", "ceros", "Перехід близько; є діти.", "Cerca не змінюється за родом як прислівник."),
        TG("Nuestras motos son ___ para aprender en ciudad.", "ligeras", "ligero", "ligeros", "Наші мото легкі для міста.", "Motos жін. мн. — ligeras."),
        TG("El cruce es ___ si no miras el ángulo muerto.", "peligroso", "peligrosa", "peligrosas", "Перехрестя небезпечне без мертвої зони.", "Cruce чол. — peligroso."),
        TD("Instructor: ¿Cómo es tu casco de examen?", "Es negro y está bien ajustado.", "Es negra y está bien ajustada.", "Son negros y están bien ajustados.", "Як твій іспитовий шолом?", "Casco чол. — negro.", ["Чорний і добре сидить.", "Помилка: жін. форми.", "Помилка: множина без casco."]),
        TD("Instructor: ¿La señal de stop está clara?", "Sí, está limpia y es octogonal.", "Sí, está limpio y es octogonal.", "Sí, están limpias y es octogonal.", "Знак stop чіткий?", "Señal жін. — limpia.", ["Так, чиста й восьмикутна.", "Помилка: limpio.", "Помилка: están."]),
        TD("Instructor: ¿Ves farolas nuevas en la calle?", "Sí, veo farolas nuevas junto al paso de peatones.", "Sí, veo farola nueva junto al paso de peatones.", "Sí, veo farolas nuevo junto al paso de peatones.", "Бачиш нові ліхтарі?", "Farolas жін. мн. — nuevas.", ["Так, нові біля переходу.", "Помилка: однина.", "Помилка: nuevo замість nuevas."])
        ],
      },
      {
        level: "b",
        title: "Objeto directo con \"A\"",
        rule: "Перед прямим додатком-людиною ставимо a. A + el = al.",
        rules: [
        "Слухаєш al instructor por el pinganillo, miras al examinador, saludas al peatón solo коли звертаєшся до конкретної людини.",
        "Речі без a: veo la señal, respeto el semáforo. Люди: veo al peatón que cruza (конкретний)."
        ],
        compare: [
        "УКР: немає a; ES: Veo al instructor.",
        "ENG: see the instructor; Spanish people often a + person."
        ],
        forms: [
        "додаток|форма|приклад",
        "людина чол.|a + el → al|escocho al instructor",
        "людина жін.|a + la|veo a la examinadora",
        "речі|без a|respeto el stop"
        ],
        mistakes: [
        "Не кажуть escucho el instructor — escucho al instructor.",
        "A el завжди al, не a el."
        ],
        example: "Escucho al instructor. Respeto la señal de stop.",
        exampleTr: "Слухаю інструктора. Поважаю знак stop.",
        examples: [
        "Saludo al examinador al iniciar la ruta urbana.",
        "Miro a los peatones antes de girar en la glorieta.",
        "Sigo las indicaciones del pinganillo, no miro a los pasajeros del coche."
        ],
        examplesTr: [
        "Вітаю екзаменатора на початку міського маршруту.",
        "Дивлюся на пішоходів перед поворотом на кільці.",
        "Слідую вказівкам навушника, не дивлюся на пасажирів авто."
        ],
        ex: [
        TG("Escucho ___ instructor por el pinganillo.", "al", "el", "a la", "Слухаю інструктора через навушник.", "Людина — al."),
        TG("Saludo ___ examinador al empezar el examen.", "al", "el", "lo", "Вітаю екзаменатора на початку іспиту.", "Saludar a persona — al."),
        TG("Veo ___ peatón que cruza por el paso de cebra.", "al", "el", "la", "Бачу пішохода на зебрі.", "Peatón конкретний — al."),
        TG("El alumno espera ___ instructor junto a la moto.", "al", "el", "a el", "Учень чекає інструктора біля мото.", "Esperar a → al."),
        TG("No miro ___ conductor del autobús; miro la calzada.", "al", "el", "los", "Не дивлюся на водія автобуса; дивлюся на проїжджу частину.", "Conductor людина — al."),
        TG("Respeto ___ señal de stop antes del cruce.", "la", "al", "a la", "Поважаю знак stop перед перехрестям.", "Señal — предмет, la."),
        TG("¿Tú ayudas ___ compañero a aparcar la moto?", "al", "el", "a", "Ти допомагаєш колезі припаркувати мото?", "Compañero — al."),
        TG("Miro ___ retrovisor antes de cambiar de carril.", "el", "al", "lo", "Дивлюся в дзеркало перед зміною смуги.", "Річ — el retrovisor."),
        TG("El examinador llama ___ alumna después de una falta leve.", "a la", "al", "la", "Екзаменатор кличе ученицю після легкого порушення.", "Alumna жін. — a la."),
        TD("Instructor: ¿A quién escuchas en la moto?", "Escucho al instructor y no quito el pinganillo.", "Escucho el instructor y no quito el pinganillo.", "Escucho a instructor y no quito el pinganillo.", "Кого слухаєш на мото?", "Persona — al instructor.", ["Слухаю інструктора, не знімаю навушник.", "Помилка: без a.", "Помилка: a instructor без артикля."]),
        TD("Instructor: ¿Ves al peatón en la acera?", "Sí, veo al peatón y reduzco por si cruza.", "Sí, veo el peatón y reduzco por si cruza.", "Sí, veo a peatón y reduzco por si cruza.", "Бачиш пішохода на тротуарі?", "Veo al peatón.", ["Так, бачу й знижую швидкість.", "Помилка: el peatón.", "Помилка: a peatón."]),
        TD("Instructor: ¿Sigues al examinador en coche?", "No, sigo la ruta marcada y las indicaciones por radio.", "No, sigo al ruta marcada y las indicaciones por radio.", "No, sigo la examinador en coche.", "Їдеш слідом за екзаменатором на авто?", "Ruta — предмет; examenador на машині не «sigues al» у цьому сенсі.", ["Ні, їду за маршрутом і радіовказівками.", "Помилка: al ruta.", "Помилка: la examinador."])
        ],
      },
      {
        level: "b",
        title: "Los pronombres personales, possessivos y demostrativos",
        rule: "Особові: yo, tú, él. Присвійні: mi, tu, su. Вказівні: este, esta, esos.",
        rules: [
        "На мото: mi casco, tu intermitente, su coche (examinador). Вказівні: esta glorieta, ese semáforo lejano.",
        "Присвійні з іменником без артикля: mi moto, не el mi moto."
        ],
        compare: [
        "УКР: «мій шолом» — mi casco.",
        "ENG: my helmet → mi casco; that light → ese semáforo."
        ],
        forms: [
        "тип|приклад|переклад",
        "присв.|mi carril|моя смуга",
        "вказ.|esa señal|той знак (жін.)",
        "особ.|él cede el paso|він поступається"
        ],
        mistakes: [
        "Moto жін. — mi moto, mía у відповіді Es mía.",
        "Este для чол. близько; esta для жін."
        ],
        example: "Esta es mi moto de examen. Ese semáforo está en ámbar.",
        exampleTr: "Це моє іспитове мото. Той світлофор жовтий.",
        examples: [
        "Su retrovisor derecho está más alto que el mío.",
        "Aquellos coches esperan en la entrada de la glorieta.",
        "Nuestro instructor habla despacio por el pinganillo."
        ],
        examplesTr: [
        "Його праве дзеркало вище за моє.",
        "Ті авто чекають на в'їзді до кільця.",
        "Наш інструктор говорить повільно в навушник."
        ],
        ex: [
        TG("___ moto de examen tiene el retrovisor bien fijado.", "Mi", "Tu", "Nuestros", "Моє іспитове мото має добре закріплене дзеркало.", "Про своє — mi moto."),
        TG("___ semáforo de allí está en rojo.", "Ese", "Esa", "Estos", "Той світлофор там червоний.", "Semáforo чол. — ese."),
        TG("¿Es ___ chaqueta con airbag o es de la autoescuela?", "tu", "tus", "nuestro", "Твоя куртка з airbag чи школи?", "Chaqueta одн. — tu."),
        TG("Ella mira ___ ángulo muerto antes de salir de la rotonda.", "su", "tu", "mi", "Вона дивиться в свою мертву зону.", "Su — її."),
        TG("___ guantes son míos; los de la escuela están en el armario.", "Estos", "Este", "Aquel", "Ці рукавички мої.", "Guantes близько — estos."),
        TG("Nosotros practicamos en ___ ruta urbana del examen.", "nuestra", "nuestro", "vuestra", "Тренуємось на нашому міському маршруті.", "Ruta жін. — nuestra."),
        TG("Yo no toco ___ manillar de la moto del examinador.", "su", "mi", "nuestros", "Не чіпаю кермо мото екзаменатора.", "Su manillar."),
        TG("¿Tú llevas ___ casco integral cerrado?", "tu", "tus", "su", "Ти в повному закритому шоломі?", "Tu casco."),
        TG("___ peatones cruzan; yo cedo el paso.", "Esos", "Ese", "Esa", "Ті пішоходи переходять; я поступаюся.", "Peatones мн. — esos."),
        TD("Instructor: ¿De quién es esta moto?", "Es mía; es la de examen reservada.", "Es mío; es la de examen reservada.", "Es yo; es la de examen reservada.", "Чиє це мото?", "Moto — mía.", ["Моє; зарезервоване для іспиту.", "Помилка: mío.", "Помилка: es yo."]),
        TD("Instructor: ¿Ves aquel paso de peatones?", "Sí, veo aquel paso y reduzco antes.", "Sí, veo aquele paso y reduzco antes.", "Sí, veo aquella paso y reduzco antes.", "Бачиш той перехід?", "Paso чол. — aquel paso.", ["Так, бачу й знижую швидкість.", "Помилка: aquele — не іспанська.", "Помилка: aquella paso."]),
        TD("Instructor: ¿Es tu intermitente el que parpadea?", "Sí, mi intermitente derecho avisa el cambio de carril.", "Sí, tu intermitente derecho avisa el cambio de carril.", "Sí, su intermitente derecho avisa el cambio de carril.", "Твій поворотник блимає?", "Відповідь про себе — mi intermitente.", ["Так, мій правий попереджає про зміну смуги.", "Помилка: tu у відповіді про себе.", "Помилка: su — «його», не «мій»."])
        ],
      },
      {
        level: "b",
        title: "El plural de los sustantivos y adjetivos",
        rule: "Після голосної -s; після приголосної -es. Luz → luces; intermitente → intermitentes.",
        rules: [
        "У місті чуєш: dos carriles, semáforos en rojo, señales de stop. Прикметник у множині теж: límites bajos.",
        "Іменник і прикметник обидва в plural: pasos de peatones señalizados."
        ],
        compare: [
        "УКР: множина без закінчення на прикметнику; ES: coches rojos.",
        "ENG: red cars → coches rojos."
        ],
        forms: [
        "однина|множина|правило",
        "carril|carriles|+s",
        "luz|luces|z→c+es",
        "señal|señales|+s"
        ],
        mistakes: [
        "Luz → luces, не luzes.",
        "Adjetivo з іменником: semáforos verdes, не verde."
        ],
        example: "Hay dos carriles y tres semáforos en el cruce.",
        exampleTr: "На перехресті дві смуги й три світлофори.",
        examples: [
        "Apago los intermitentes tras completar el cambio de carril.",
        "Los límites de velocidad en zona urbana son más bajos.",
        "Veo varios peatones en los pasos de cebra señalizados."
        ],
        examplesTr: [
        "Вимикаю поворотники після зміни смуги.",
        "Ліміти в місті нижчі.",
        "Бачу кількох пішоходів на позначених зебрах."
        ],
        ex: [
        TG("un carril → dos ___ en la avenida", "carriles", "carril", "carriless", "Дві смуги на проспекті.", "Vocal + s."),
        TG("una luz → dos ___ del semáforo", "luces", "luzes", "luzs", "Дві лампи світлофора.", "Luz → luces."),
        TG("Los ___ de ceda el paso son triangulares.", "señales", "señal", "señals", "Знаки ceda el paso трикутні.", "Señales мн."),
        TG("Apago los ___ tras girar en la glorieta.", "intermitentes", "intermitente", "intermitentess", "Вимикаю поворотники після кільця.", "Intermitentes."),
        TG("Tres ___ esperan en la acera del cruce.", "peatones", "peatón", "peatoness", "Троє пішоходів чекають.", "Peatones."),
        TG("Las ___ deficientes son graves en el examen.", "faltas", "falta", "faltass", "Важкі порушення серйозні.", "Faltas мн."),
        TG("Hay ___ continuas donde no puedo adelantar.", "líneas", "línea", "lineas", "Є суцільні лінії, де не можна обганяти.", "Líneas мн."),
        TG("Los ___ del limitador marcan cincuenta.", "números", "número", "numeros", "Цифри на табличці — п'ятдесят.", "Números."),
        TG("un cruce → dos ___ peligrosos en la ruta", "cruces", "cruce", "crucess", "Два небезпечні перехрестя.", "Consonante + es."),
        TD("Instructor: ¿Cuántos semáforos ves?", "Veo dos semáforos verdes en esta intersección.", "Veo dos semáforo verde en esta intersección.", "Veo dos semáforos verde en esta intersección.", "Скільки світлофорів бачиш?", "Множина повністю.", ["Два зелених світлофори.", "Помилка: однина semáforo.", "Помилка: verde без множини."]),
        TD("Instructor: ¿Hay pasos de peatones señalizados?", "Sí, hay tres pasos de peatones bien pintados.", "Sí, hay tres paso de peatones bien pintados.", "Sí, hay tres pasos de peatón bien pintados.", "Чи є позначені переходи?", "Pasos plural.", ["Так, три добре розмальовані.", "Помилка: paso одн.", "Помилка: peatón замість peatones."]),
        TD("Instructor: ¿Llevas los documentos del examen?", "Sí, llevo los documentos y las llaves de la moto.", "Sí, llevo el documentos y las llaves de la moto.", "Sí, llevo los documento y las llaves de la moto.", "Чи маєш документи іспиту?", "Documentos мн. — los documentos.", ["Так, документи й ключі.", "Помилка: el documents.", "Помилка: documento без мн."])
        ],
      },
      {
        level: "b",
        title: "Verbos irregulares",
        rule: "Деякі дієслова мають особливу форму для yo: hacer→hago, ir→voy, oír→oigo, decir→digo.",
        rules: [
        "У traffic-інструкціях: hago el cambio de carril, voy a la glorieta, oigo al instructor, digo la señal en voz alta на практиці.",
        "У 3-й особі часто правильні форми; irregular стосується переважно yo та часто tú."
        ],
        compare: [
        "УКР: «їду на кільце» — one form; ES: voy a la glorieta.",
        "ENG: I go → voy; I say → digo."
        ],
        forms: [
        "дієслово|yo|él/ella",
        "hacer|hago|hace",
        "ir|voy|va",
        "oír|oigo|oye",
        "decir|digo|dice"
        ],
        mistakes: [
        "Не haco — hago.",
        "Не oyo — oigo."
        ],
        example: "Hago el cambio de carril y oigo al instructor por el pinganillo.",
        exampleTr: "Змінюю смугу й чую інструктора в навушнику.",
        examples: [
        "Voy a reducir antes del paso de peatones porque veo peatones.",
        "El examinador dice que ceda el paso en la glorieta.",
        "Salgo de la rotonda con el intermitente izquierdo encendido."
        ],
        examplesTr: [
        "Збираюся знизити швидкість біля переходу.",
        "Екзаменатор каже поступитися на кільці.",
        "Виїжджаю з кільця з лівим поворотником."
        ],
        ex: [
        TG("Yo ___ el cambio de carril con intermitente.", "hago", "hace", "hacen", "Роблю зміну смуги з поворотником.", "Hacer → hago."),
        TG("Yo ___ al instructor por el pinganillo.", "oigo", "oye", "oyes", "Чую інструктора.", "Oír → oigo."),
        TG("Yo ___ a la glorieta por el carril derecho.", "voy", "va", "van", "Їду на кільце правою смугою.", "Ir → voy."),
        TG("Yo ___ la señal en voz baja al practicar.", "digo", "dice", "dicen", "Промовляю назву знака вголос на практиці.", "Decir → digo."),
        TG("Yo ___ el paso cuando el peatón pisa la calzada.", "cedo", "cede", "ceden", "Поступаюся, коли пішохід ступає на проїжджу частину.", "Ceder regular yo cedo."),
        TG("Yo ___ la moto en la acera; es falta eliminatoria.", "no pongo", "no pone", "no ponen", "Не ставлю мото на тротуар — виключне.", "Yo + no pongo."),
        TG("Yo ___ el ángulo muerto antes de adelantar.", "miro", "mira", "miran", "Дивлюся мертву зону.", "Mirar → miro."),
        TG("Yo ___ que frenar en el semáforo en rojo.", "sé", "sabe", "sabes", "Знаю, що треба гальмувати на червоний.", "Saber → sé."),
        TG("Yo ___ adelantar solo sin línea continua.", "puedo", "puede", "pueden", "Можу обганяти лише без суцільної.", "Poder → puedo."),
        TD("Instructor: ¿Haces bien el cambio de carril?", "Sí, hago el cambio tras mirar el retrovisor y el ángulo muerto.", "Sí, hace el cambio tras mirar el retrovisor y el ángulo muerto.", "Sí, hacen el cambio tras mirar el retrovisor y el ángulo muerto.", "Чи добре змінюєш смугу?", "Yo — hago.", ["Так, після дзеркал і мертвої зони.", "Помилка: hace.", "Помилка: hacen."]),
        TD("Instructor: ¿Vas despacio en la zona escolar?", "Sí, voy muy despacio y vigilo el paso de peatones.", "Sí, va muy despacio y vigilo el paso de peatones.", "Sí, van muy despacio y vigilo el paso de peatones.", "Їдеш повільно в школі?", "Yo — voy.", ["Так, дуже повільно, стежу за переходом.", "Помилка: va.", "Помилка: van."]),
        TD("Instructor: ¿Oyes mis indicaciones con el pinganillo?", "Sí, oigo bien y repito la maniobra si hace falta.", "Sí, oye bien y repito la maniobra si hace falta.", "Sí, oyen bien y repito la maniobra si hace falta.", "Чуєш мої вказівки?", "Yo — oigo.", ["Так, чую й повторюю маневр.", "Помилка: oye.", "Помилка: oyen."])
        ],
      },
      {
        level: "b",
        title: "Preguntas",
        rule: "Питальні слова: ¿Dónde?, ¿Cuándo?, ¿Cómo?, ¿Cuánto?, ¿Qué?, ¿Cuál? З наголосом у письмі.",
        rules: [
        "Інструктор питає: ¿Por qué frenaste?, ¿A qué velocidad circulas?, ¿En qué carril entras? Відповідай повним реченням.",
        "Часто через pinganillo: ¿Ves el semáforo?, ¿Has mirado el retrovisor?"
        ],
        compare: [
        "УКР: інтонація; ES: ¿ ... ? обов'язкові знаки.",
        "ENG: Where → ¿Dónde?; Why → ¿Por qué?"
        ],
        forms: [
        "питання|слово|приклад",
        "місце|¿Dónde?|¿Dónde está el stop?",
        "причина|¿Por qué?|¿Por qué frenaste?",
        "спосіб|¿Cómo?|¿Cómo cruzas la glorieta?"
        ],
        mistakes: [
        "Por qué (питання) vs porque (відповідь).",
        "Cuánto для ціни; cuántos для carriles."
        ],
        example: "¿Dónde está el paso de peatones? ¿A qué velocidad circulas?",
        exampleTr: "Де пішохідний перехід? З якою швидкістю їдеш?",
        examples: [
        "¿Por qué has encendido el intermitente tan pronto?",
        "¿Cuántos carriles tiene esta calzada?",
        "¿Cuál es la falta: leve o eliminatoria?"
        ],
        examplesTr: [
        "Чому так рано ввімкнув поворотник?",
        "Скільки смуг на цій дорозі?",
        "Яке порушення: легке чи виключне?"
        ],
        ex: [
        TG("¿___ está la señal de stop?", "Dónde", "Quién", "Cuándo", "Де знак stop?", "Місце — Dónde."),
        TG("¿___ frenaste en ámbar?", "Por qué", "Porque", "Porqué", "Чому ти гальмував на жовтий?", "Питання — por qué."),
        TG("¿___ carriles tiene esta avenida?", "Cuántos", "Cuántas", "Cuánto", "Скільки смуг на проспекті?", "Carriles чол. мн. — cuántos."),
        TG("¿___ cruzas la glorieta sin intermitente?", "Cómo", "Dónde", "Quién", "Як ти проїжджаєш кільце без поворотника?", "Спосіб — cómo."),
        TG("¿___ es la falta: deficiente o leve?", "Cuál", "Qué", "Quién", "Яке порушення: важке чи легке?", "Вибір — cuál."),
        TG("¿___ hora empieza la prueba de circulación?", "A qué", "A quién", "Adónde", "О котрій починається іспит їзди?", "Час — a qué hora."),
        TG("¿___ cruza el peatón por la cebra?", "Quién", "Dónde", "Cuánto", "Хто переходить по зебрі?", "Особа — Quién."),
        TG("¿___ velocidad máxima marca la señal?", "Qué", "Quién", "Dónde", "Яку максимальну швидкість показує знак?", "Параметр — qué velocidad."),
        TG("¿___ entras en la rotonda: por el carril interior o exterior?", "Cómo", "Dónde", "Quién", "Як заїжджаєш на кільце: внутрішньою чи зовнішньою смугою?", "Спосіб — cómo."),
        TD("Instructor: El semáforo está en rojo.", "¿Debo parar completamente antes de la línea?", "¿Debo parar completamente antes la línea?", "¿Debo parar completamente antes del líneas?", "Світлофор червоний.", "Питання з debo + inf.", ["Чи мушу повністю зупинитися перед лінією?", "Помилка: перед la лінією потрібен del/la.", "Помилка: del líneas."]),
        TD("Instructor: Hay línea continua.", "¿Puedo adelantar al coche de delante?", "¿Puedo adelantar el coche de delante?", "¿Puedo adelantar a coche de delante?", "Є суцільна лінія.", "Adelantar a + coche.", ["Чи можу обігнати авто попереду?", "Помилка: без a перед людиною/транспортом з вказівкою.", "Помилка: без артикля/ a."]),
        TD("Instructor: Veo un paso de peatones.", "¿A qué distancia empiezo a reducir?", "¿A quién distancia empiezo a reducir?", "¿A dónde distancia empiezo a reducir?", "Бачу пішохідний перехід.", "A qué distancia.", ["З якої відстані починаю знижувати?", "Помилка: a quién.", "Помилка: a dónde."])
        ],
      },
      {
        level: "b",
        title: "Negación y pronombres negativos",
        rule: "No перед дієсловом. Після no: nadie, nada, ningún, nunca.",
        rules: [
        "У traffic: No adelanto con línea continua, No hay peatones, Nunca paso en rojo. Ningún carril libre — ningún перед чол. одн.",
        "Подвійне заперечення нормальне: No hay nadie en la calzada."
        ],
        compare: [
        "УКР: одне «не»; ES: no + дієслово, іноді no hay nadie.",
        "ENG: never → nunca після no у поєднанні."
        ],
        forms: [
        "вираз|приклад|переклад",
        "no + verbo|No giro sin mirar|Не повертаю без огляду",
        "ningún|ningún peatón|жоден пішохід",
        "nadie|no hay nadie|ніхто немає"
        ],
        mistakes: [
        "Ninguna falta leve — жін.; ningún carril.",
        "Не hay nadie без no перед hay у запереченні повному."
        ],
        example: "No adelanto con línea continua. No hay nadie en el carril bici.",
        exampleTr: "Не обганяю при суцільній. У велосмузі нікого.",
        examples: [
        "Nunca aparco la moto en la acera durante el examen.",
        "No veo ningún coche en el ángulo muerto.",
        "Nadie me obliga a saltarme el stop; es eliminatorio."
        ],
        examplesTr: [
        "Ніколи не паркую мото на тротуарі на іспиті.",
        "Не бачу жодного авто в мертвій зоні.",
        "Ніхто не змушує їхати без stop; це виключне."
        ],
        ex: [
        TG("No veo ___ coche en el retrovisor izquierdo.", "ningún", "nada", "nadie", "Не бачу жодного авто в лівому дзеркалі.", "Coche чол. — ningún."),
        TG("No hay ___ en la calzada del cruce.", "nadie", "alguien", "algo", "На проїжджій частині перехрестя нікого.", "No hay nadie."),
        TG("No cruzo en rojo ___ .", "nunca", "algo", "nadie", "Ніколи не їжу на червоний.", "No + nunca."),
        TG("No adelanto donde hay ___ continua.", "línea", "ningún", "nadie", "Не обганяю, де суцільна лінія.", "Línea continua — іменник."),
        TG("___ alumno debe ignorar el ceda el paso.", "Ningún", "Ninguna", "Algún", "Жоден учень не повинен ігнорувати ceda el paso.", "Alumno чол. — ningún."),
        TG("No enciendo ___ intermitente sin mirar el espejo.", "ningún", "ninguna", "nada", "Не вмикаю жоден поворотник без дзеркала.", "Intermitente чол. — ningún."),
        TG("No hay ___ sitio para aparcar en paralelo.", "ningún", "nadie", "nunca", "Немає жодного місця для паралельного паркування.", "Ningún sitio."),
        TG("No giro sin mirar ___ retrovisor y el ángulo muerto.", "el", "ningún", "nadie", "Не повертаю без огляду дзеркала й мертвої зони.", "El retrovisor — означений артикль."),
        TG("No piso ___ línea blanca del carril.", "ninguna", "ningún", "nadie", "Не наїжджаю жодну білу лінію смуги.", "Línea жін. — ninguna."),
        TD("Instructor: ¿Hay alguien en el paso de peatones?", "No, no hay nadie; puedo avanzar con cautela.", "No, hay nadie; puedo avanzar con cautela.", "Sí, no hay nadie; puedo acelerar fuerte.", "Чи є хтось на переході?", "No hay nadie.", ["Ні, нікого; їду обережно.", "Помилка: hay nadie без no.", "Помилка: суперечливий sí/no."]),
        TD("Instructor: ¿Saltaste el stop?", "No, no lo salté; paré del todo.", "Sí, no lo salté; paré del todo.", "No, lo salté nunca.", "Чи проїхав без stop?", "No, no lo salté.", ["Ні, не проїхав; повна зупинка.", "Помилка: sí+ні.", "Помилка: no lo salté nunca — плутанина."]),
        TD("Instructor: ¿Ves algún semáforo en rojo?", "No, no veo ningún semáforo en rojo por delante.", "No, veo ningún semáforo en rojo por delante.", "Sí, no veo ningún semáforo en rojo por delante.", "Бачиш червоний світлофор?", "No veo ningún.", ["Ні, не бачу жодного червоного попереду.", "Помилка: без no перед veo.", "Помилка: sí і no разом."])
        ],
      },
      {
        level: "b",
        title: "Las oraciones subordinadas",
        rule: "Підрядні речення з que, porque, cuando, si, aunque.",
        rules: [
        "Класичні пари: Creo que el carril está libre; Freno porque el semáforo está en rojo; Cuando veo el stop, paro; Si hay peatones, cedo el paso.",
        "Після decir, creer, pensar — que; причина відповіді на ¿Por qué? — porque."
        ],
        compare: [
        "УКР: «що», «бо», «коли»; ES: que, porque, cuando.",
        "ENG: because → porque; that → que."
        ],
        forms: [
        "сполучник|приклад|сенс",
        "que|Creo que puedo girar|думаю, що можу",
        "porque|Paro porque hay peatones|бо є пішоходи",
        "cuando|Cuando oigo «para», freno|коли чую «стоп»"
        ],
        mistakes: [
        "Por qué в питанні; porque у відповіді.",
        "Si для умови; sí = «так»."
        ],
        example: "Freno porque el semáforo está en rojo. Creo que el carril derecho es más seguro.",
        exampleTr: "Гальмую, бо світлофор червоний. Думаю, права смуга безпечніша.",
        examples: [
        "Cuando el intermitente parpadea, compruebo el espejo.",
        "Si hay niebla, reduzco y uso la luz de cruce.",
        "El instructor dice que mire el ángulo muerto siempre."
        ],
        examplesTr: [
        "Коли блимає поворотник, перевіряю дзеркало.",
        "Якщо туман, знижую й увімкнути ближнє світло.",
        "Інструктор каже, щоб я завжди дивився в мертву зону."
        ],
        ex: [
        TG("Creo ___ el carril derecho está libre.", "que", "qué", "porque", "Думаю, права смуга вільна.", "Creo que."),
        TG("Freno ___ el semáforo está en rojo.", "porque", "por qué", "que", "Гальмую, бо світлофор червоний.", "Причина — porque."),
        TG("___ veo la señal de stop, paro por completo.", "Cuando", "Si", "Que", "Коли бачу stop, зупиняюся повністю.", "Час — cuando."),
        TG("El examinador dice ___ ceda el paso en la glorieta.", "que", "qué", "porque", "Екзаменатор каже, що треба поступитися на кільці.", "Dice que."),
        TG("___ hay peatones en la cebra, reduzco antes.", "Si", "Sí", "Que", "Якщо на зебрі є пішоходи, знижую раніше.", "Умова — si."),
        TG("Sigo ___ la línea continua prohíbe adelantar.", "aunque", "aun qué", "porque", "Продовжую, хоча суцільна лінія забороняє обгін.", "Поступка — aunque."),
        TG("Sé ___ debo usar el intermitente al cambiar de carril.", "que", "qué", "cuando", "Знаю, що мушу вмикати поворотник.", "Sé que."),
        TG("Escucho al instructor ___ habla por el pinganillo.", "cuando", "porque", "qué", "Чую інструктора, коли він говорить у навушник.", "Cuando + подія."),
        TG("Pienso ___ la falta fue leve, no eliminatoria.", "que", "qué", "porque", "Думаю, порушення було легким.", "Pienso que."),
        TD("Instructor: ¿Por qué frenaste tan pronto?", "Frené porque vi a un peatón acercándose al paso.", "Frené por qué vi a un peatón acercándose al paso.", "Frené que vi a un peatón acercándose al paso.", "Чому так рано загальмував?", "Por qué → porque.", ["Бо побачив пішохода біля переходу.", "Помилка: por qué.", "Помилка: que замість porque."]),
        TD("Instructor: ¿Crees que puedes entrar en la glorieta ahora?", "Sí, creo que puedo entrar con cautela y en el carril exterior.", "Sí, creo qué puedo entrar con cautela y en el carril exterior.", "Sí, creo porque puedo entrar con cautela y en el carril exterior.", "Думаєш, можеш заїхати на кільце?", "Creo que.", ["Так, думаю можу обережно зовнішньою смугою.", "Помилка: qué.", "Помилка: porque."]),
        TD("Instructor: ¿Por qué usaste el intermitente?", "Lo usé porque iba a cambiar de carril hacia la izquierda.", "Lo usé por qué iba a cambiar de carril hacia la izquierda.", "Lo usé que iba a cambiar de carril hacia la izquierda.", "Чому ввімкнув поворотник?", "Porque + причина.", ["Бо збирався змінити смугу ліворуч.", "Помилка: por qué.", "Помилка: que."])
        ],
      },
      {
        level: "b",
        title: "El verbo SER (para principiantes)",
        rule: "Ser: soy, eres, es, somos, sois, son.",
        rules: [
        "Ролі й постійні ознаки в traffic: soy alumno, es examinador, son las ocho de la prueba.",
        "Час і дати з ser: es lunes, son las nueve de la ruta."
        ],
        compare: [
        "УКР: «я кандидат» — soy candidato.",
        "ENG: I am → soy."
        ],
        forms: [
        "особа|ser",
        "yo|soy",
        "tú|eres",
        "él/ella|es",
        "nosotros|somos",
        "vosotros|sois",
        "ellos|son"
        ],
        mistakes: [
        "Soy en el carril — помилка; estoy en el carril.",
        "Son las diez — час; не están."
        ],
        example: "Soy candidato al examen de circulación A2. Son las nueve de la mañana.",
        exampleTr: "Я кандидат на іспит їзди A2. Дев'ята ранку.",
        examples: [
        "Tú eres el primer alumno con moto manual hoy.",
        "Los examinadores son muy rigurosos con el ángulo muerto.",
        "Es obligatorio llevar casco homologado."
        ],
        examplesTr: [
        "Ти сьогодні перший учень на механіці.",
        "Екзаменатори суворі щодо мертвої зони.",
        "Обов'язково мати сертифікований шолом."
        ],
        ex: [
        TG("Yo ___ candidato del permiso A2 en circulación.", "soy", "estoy", "es", "Я кандидат на A2 (їзда).", "Soy."),
        TG("Tú ___ el alumno que aparca en la calle ahora.", "eres", "estás", "es", "Ти учень, який паркує на вулиці.", "Eres."),
        TG("El examinador ___ estricto con las faltas eliminatorias.", "es", "está", "son", "Екзаменатор суворий щодо виключних порушень.", "Es."),
        TG("Nosotros ___ tres alumnos en la misma ruta.", "somos", "estamos", "son", "Ми троє учнів на одному маршруті.", "Somos."),
        TG("Vosotros ___ los que practican la glorieta esta tarde.", "sois", "estáis", "son", "Ви ті, хто тренує кільце сьогодні.", "Sois."),
        TG("Los instructores ___ de la misma autoescuela.", "son", "están", "sois", "Інструктори з тієї ж автошколи.", "Son de."),
        TG("___ las diez cuando empieza mi turno en la ruta urbana.", "Son", "Es", "Están", "Десята, коли мій черговий міський маршрут.", "Son las diez."),
        TG("La señal de prohibido adelantar ___ redonda con fondo blanco.", "es", "está", "estás", "Знак заборони обгону круглий на білому.", "Опис типу — es."),
        TG("Yo ___ de Ucrania; el examen es en español.", "soy", "estoy", "eres", "Я з України; іспит іспанською.", "Походження — soy de."),
        TD("Instructor: ¿Quién eres en la lista?", "Soy Andrés, el candidato número cinco.", "Estoy Andrés, el candidato número cinco.", "Es Andrés, el candidato número cinco.", "Хто ти в списку?", "Ім'я — soy.", ["Я Андрес, кандидат номер п'ять.", "Помилка: estoy.", "Помилка: es."]),
        TD("Instructor: ¿Quiénes sois en este turno?", "Somos alumnos de circulación A2 de la tarde.", "Sois alumnos de circulación A2 de la tarde.", "Son alumnos de circulación A2 de la tarde.", "Хто ви в цій зміні?", "Nosotros — somos.", ["Ми учні A2 вечірньої зміни.", "Помилка: sois у відповіді про nosotros.", "Помилка: son."]),
        TD("Instructor: ¿Eres tú el que adelantó sin mirar?", "No, no soy yo; yo cedo siempre el paso.", "No, no estoy yo; yo cedo siempre el paso.", "No, no es yo; yo cedo siempre el paso.", "Ти той, хто обігнав без огляду?", "Ідентифікація — soy yo / no soy yo.", ["Ні, не я; я завжди поступаюся.", "Помилка: estoy yo.", "Помилка: es yo."])
        ],
      },
      {
        level: "b",
        title: "El verbo ESTAR (para principiantes)",
        rule: "Estar: estoy, estás, está, estamos, estáis, están.",
        rules: [
        "Місце й стан: estoy en la glorieta, el semáforo está en verde, estamos nerviosos.",
        "Опис тимчасовий: la calzada está mojada, el intermitente está encendido."
        ],
        compare: [
        "УКР: «я на кільці» — estoy en la glorieta.",
        "ENG: is located → está."
        ],
        forms: [
        "особа|estar",
        "yo|estoy",
        "tú|estás",
        "él/ella|está",
        "nosotros|estamos",
        "vosotros|estáis",
        "ellos|están"
        ],
        mistakes: [
        "Estoy alumno — помилка; soy alumno.",
        "El stop está rojo — está en... / semáforo en rojo."
        ],
        example: "Estoy en el carril derecho. El semáforo está en ámbar.",
        exampleTr: "Я в правій смузі. Світлофор жовтий.",
        examples: [
        "¿Dónde está el examinador? Está en el coche de seguimiento.",
        "Los peatones están en la acera, no en la calzada.",
        "Estamos listos para salir cuando el pinganillo suene."
        ],
        examplesTr: [
        "Де екзаменатор? У машині супроводу.",
        "Пішоходи на тротуарі, не на проїжджій.",
        "Готові виїхати, коли пролунає навушник."
        ],
        ex: [
        TG("Yo ___ en el carril de aceleración de la glorieta.", "estoy", "soy", "está", "Я на смузі прискорення кільця.", "Estoy."),
        TG("Tú ___ muy cerca del bordillo al aparcar.", "estás", "eres", "está", "Ти дуже близько до бордюра при паркуванні.", "Estás."),
        TG("El semáforo ___ en verde para nosotros.", "está", "es", "estoy", "Світлофор зелений для нас.", "Está en verde."),
        TG("Nosotros ___ en la calle de práctica del examen.", "estamos", "somos", "están", "Ми на вулиці практики іспиту.", "Estamos."),
        TG("Vosotros ___ atentos al cruce con paso de peatones.", "estáis", "sois", "están", "Ви уважні на перехресті з переходом.", "Estáis."),
        TG("Los coches ___ parados en el stop de la esquina.", "están", "son", "está", "Авто зупинені на stop у куті.", "Están parados."),
        TG("La moto ___ en primera al arrancar en cuesta.", "está", "es", "estoy", "Мото на першій при старті вгору.", "Está en primera."),
        TG("¿Dónde ___ el examinador del seguimiento?", "está", "es", "estás", "Де екзаменатор супроводу?", "Él — está."),
        TG("Yo ___ tranquilo después de ceder bien el paso.", "estoy", "soy", "está", "Я спокійний після гарного поступання дорогою.", "Estado — estoy tranquilo."),
        TD("Instructor: ¿Dónde está tu moto de examen?", "Está junto a la acera, con la pata lateral abajo.", "Es junto a la acera, con la pata lateral abajo.", "Están junto a la acera, con la pata lateral abajo.", "Де твоє іспитове мото?", "Ubicación — está.", ["Біля тротуару, на бічній підставці.", "Помилка: es.", "Помилка: están."]),
        TD("Instructor: ¿Estáis listos para la ruta de carretera?", "Sí, estamos listos y con el casco abrochado.", "Sí, estáis listos y con el casco abrochado.", "Sí, están listos y con el casco abrochado.", "Готові до трасової ділянки?", "Nosotros — estamos.", ["Так, готові, шолом застебнутий.", "Помилка: estáis у відповіді.", "Помилка: están."]),
        TD("Instructor: ¿Cómo estás en la curva de la rotonda?", "Estoy tenso, pero mantengo la mirada al frente.", "Soy tenso, pero mantengo la mirada al frente.", "Estás tenso, pero mantienes la mirada al frente.", "Як ти на вигині кільця?", "Estoy tenso.", ["Напружений, але дивлюся вперед.", "Помилка: soy.", "Помилка: estás."])
        ],
      },
      {
        level: "b",
        title: "El verbo TENER (para principiantes)",
        rule: "Tener: tengo, tienes, tiene, tenemos, tenéis, tienen. Tener que + infinitivo.",
        rules: [
        "Tengo carnet, tienes prisa, tenemos miedo de los faltas. Tener que: tengo que parar en el stop.",
        "Вік: tiene dieciocho años."
        ],
        compare: [
        "УКР: «мати» → tener.",
        "ENG: have/has → tener."
        ],
        forms: [
        "особа|tener",
        "yo|tengo",
        "tú|tienes",
        "él|tiene",
        "nosotros|tenemos",
        "vosotros|tenéis",
        "ellos|tienen"
        ],
        mistakes: [
        "Tengo dieciocho — не soy dieciocho.",
        "Tiene que + inf без de."
        ],
        example: "Tengo carnet A2. Tenemos que respetar el límite de cincuenta.",
        exampleTr: "Маю права A2. Ми мусимо дотримуватися ліміту п'ятдесят.",
        examples: [
        "¿Tienes el pinganillo ajustado?",
        "El examinador tiene el coche con doble mando.",
        "Tengo miedo de una falta eliminatoria en la glorieta."
        ],
        examplesTr: [
        "Чи маєш добре сидячий навушник?",
        "У екзаменатора авто з подвійним кермом.",
        "Боюся виключного порушення на кільці."
        ],
        ex: [
        TG("Yo ___ carnet A2 y documentos en regla.", "tengo", "tiene", "hay", "Маю A2 і документи в порядку.", "Tengo."),
        TG("Tú ___ que mirar el retrovisor antes de girar.", "tienes", "tengo", "tiene", "Ти мусиш дивитися в дзеркало.", "Tú — tienes que."),
        TG("El alumno ___ dieciocho años cumplidos.", "tiene", "tengo", "hay", "Учень має вісімнадцять років.", "Tiene."),
        TG("Nosotros ___ prisa para llegar al punto de inicio.", "tenemos", "tienen", "hay", "Ми поспішаємо на старт.", "Tenemos prisa."),
        TG("Vosotros ___ que practicar el aparcamiento en la calle.", "tenéis", "tienen", "tenemos", "Ви мусите тренувати паркування на вулиці.", "Tenéis que."),
        TG("Los peatones ___ prioridad en el paso señalizado.", "tienen", "tiene", "hay", "Пішоходи мають пріоритет на позначеному переході.", "Tienen."),
        TG("¿Tú ___ sed después de la ruta larga en carretera?", "tienes", "tiene", "tengo", "Ти спрагнув після довгої траси?", "Tienes sed."),
        TG("Yo ___ que usar intermitente al salir de la rotonda.", "tengo", "tiene", "hay", "Мушу ввімкнути поворотник при виїзді з кільця.", "Tengo que."),
        TG("Ellos ___ miedo de adelantar con tráfico denso.", "tienen", "tengo", "hay", "Вони бояться обганяти в щільному потоці.", "Tienen miedo."),
        TD("Instructor: ¿Tienes el casco bien abrochado?", "Sí, tengo el casco abrochado y la visera limpia.", "Sí, tiene el casco abrochado y la visera limpia.", "Sí, hay el casco abrochado y la visera limpia.", "Шолом добре застебнутий?", "Yo — tengo.", ["Так, шолом застебнутий, візер чистий.", "Помилка: tiene.", "Помилка: hay."]),
        TD("Instructor: ¿Tenéis dudas sobre el ceda el paso?", "Sí, tenemos una duda sobre la glorieta.", "Sí, tenéis una duda sobre la glorieta.", "Sí, tienen una duda sobre la glorieta.", "Чи є сумніви щодо ceda el paso?", "Nosotros — tenemos.", ["Так, є питання про кільце.", "Помилка: tenéis у відповіді.", "Помилка: tienen."]),
        TD("Instructor: ¿Tienes que aparcar en batería hoy?", "Sí, tengo que aparcar en paralelo sin tocar el bordillo.", "Sí, tiene que aparcar en paralelo sin tocar el bordillo.", "Sí, hay que aparcar en paralelo sin tocar el bordillo.", "Сьогодні мусиш паркуватися в паралель?", "Tengo que.", ["Так, мушу паралельно, не чіпаючи бордюр.", "Помилка: tiene.", "Hay que — безособово, не «я»."])
        ],
      },
      {
        level: "b",
        title: "El verbo IR (para principiantes)",
        rule: "Ir: voy, vas, va, vamos, vais, van. Ir a + infinitivo / lugar.",
        rules: [
        "Voy a la glorieta, vamos a practicar adelantar. Adónde + ir для напрямку.",
        "На іспиті: voy por el carril derecho, van hacia la salida de la rotonda."
        ],
        compare: [
        "УКР: «їду на кільце» — voy a la glorieta.",
        "ENG: go → ir."
        ],
        forms: [
        "особа|ir",
        "yo|voy",
        "tú|vas",
        "él|va",
        "nosotros|vamos",
        "vosotros|vais",
        "ellos|van"
        ],
        mistakes: [
        "Voy a + lugar; не voy a el — voy al.",
        "Va a + inf для él."
        ],
        example: "Voy al cruce con semáforo. Vamos a repasar la señal de ceda el paso.",
        exampleTr: "Їду на перехрестя зі світлофором. Повторюємо знак ceda el paso.",
        examples: [
        "¿Adónde vas después de la parada en el stop?",
        "El examinador va detrás en el coche de seguimiento.",
        "Vamos a circular por la zona de treinta primero."
        ],
        examplesTr: [
        "Куди їдеш після зупинки на stop?",
        "Екзаменатор їде позаду в авто супроводу.",
        "Спочатку їдемо зоною тридцять."
        ],
        ex: [
        TG("Yo ___ hacia la glorieta por el carril derecho.", "voy", "va", "van", "Їду до кільця правою смугою.", "Voy."),
        TG("¿Adónde ___ tú con la moto del examen?", "vas", "va", "voy", "Куди ти їдеш на іспитовому мото?", "Tú — vas."),
        TG("El examinador ___ detrás en el coche de seguimiento.", "va", "voy", "van", "Екзаменатор їде позаду.", "Va."),
        TG("Nosotros ___ a practicar el aparcamiento en la calle.", "vamos", "van", "vais", "Ми їдемо тренувати паркування.", "Vamos a."),
        TG("Vosotros ___ a la salida de la autovía en el punto marcado.", "vais", "vamos", "van", "Ви їдете до з'їзду з автостради.", "Vais."),
        TG("Los alumnos ___ por la ruta urbana del examen.", "van", "vais", "voy", "Учні їдуть міським маршрутом.", "Van."),
        TG("Yo ___ a reducir antes del paso de peatones.", "voy", "vas", "va", "Збираюся знизити швидкість перед переходом.", "Ir a + inf: voy a reducir."),
        TG("Tú ___ muy despacio en la zona escolar.", "vas", "va", "vamos", "Ти їдеш дуже повільно в школі.", "Vas."),
        TG("¿Adónde ___ usted en la segunda parte de la prueba?", "va", "vas", "voy", "Куди Ви їдете в другій частині іспиту?", "Usted — va."),
        TD("Instructor: ¿Vas a entrar en la rotonda ahora?", "Sí, voy a entrar por el carril exterior con intermitente.", "Sí, va a entrar por el carril exterior con intermitente.", "Sí, van a entrar por el carril exterior con intermitente.", "Заїжджаєш на кільце?", "Yo — voy a entrar.", ["Так, заїжджаю зовнішньою смугою з поворотником.", "Помилка: va.", "Помилка: van."]),
        TD("Instructor: ¿Adónde vais después del stop?", "Vamos a girar a la izquierda hacia la calle principal.", "Voy a girar a la izquierda hacia la calle principal.", "Van a girar a la izquierda hacia la calle principal.", "Куди їдете після stop?", "Nosotros — vamos.", ["Повертаємо ліворуч на головну вулицю.", "Помилка: лише yo.", "Помилка: van."]),
        TD("Instructor: ¿Van ellos a adelantar al camión?", "Sí, van a adelantar cuando acabe la línea continua.", "Sí, voy a adelantar cuando acabe la línea continua.", "Sí, vais a adelantar cuando acabe la línea continua.", "Чи вони збираються обігнати вантажівку?", "Ellos — van a adelantar.", ["Так, обгонять, коли скінчиться суцільна.", "Помилка: voy.", "Помилка: vais."])
        ],
      },
      {
        level: "b",
        title: "La construcción HAY (para principiantes)",
        rule: "Hay = «є / існує», форма не змінюється. No hay = «немає».",
        rules: [
        "Hay un semáforo, hay dos carriles, hay mucho tráfico. Питання: ¿Hay paso de peatones?",
        "Відмінність від estar: hay говорить про існування; estar — про місце конкретного об'єкта."
        ],
        compare: [
        "УКР: «є»; ES: hay для наявності.",
        "ENG: there is/are → hay."
        ],
        forms: [
        "форма|приклад",
        "hay|Hay un stop aquí",
        "¿hay?|¿Hay glorieta?",
        "no hay|No hay sitio"
        ],
        mistakes: [
        "Hay peatones — норм; están peatones — про місце всіх.",
        "No hay + іменник."
        ],
        example: "Hay una glorieta y hay señales de ceda el paso en la ruta.",
        exampleTr: "На маршруті є кільце й знаки ceda el paso.",
        examples: [
        "No hay carril bici en esta calle de examen.",
        "¿Hay mucho tráfico a esta hora?",
        "Hay un paso de peatones antes del semáforo."
        ],
        examplesTr: [
        "На цій вулиці іспиту немає велосмуги.",
        "Чи багато транспорту в цю годину?",
        "Перед світлофором є пішохідний перехід."
        ],
        ex: [
        TG("___ un semáforo en el siguiente cruce.", "Hay", "Está", "Es", "На наступному перехресті є світлофор.", "Hay."),
        TG("No ___ línea discontinua para adelantar aquí.", "hay", "está", "es", "Тут немає переривчастої лінії для обгону.", "No hay."),
        TG("¿___ peatones esperando en la acera?", "Hay", "Están", "Son", "Чи є пішоходи, що чекають на тротуарі?", "¿Hay peatones?"),
        TG("En la rotonda ___ mucho tráfico a las ocho.", "hay", "está", "es", "На кільці о восьмій багато транспорту.", "Hay tráfico."),
        TG("No ___ ningún sitio libre para aparcar la moto.", "hay", "está", "tiene", "Немає вільного місця припаркувати мото.", "No hay ningún sitio."),
        TG("___ dos carriles en cada sentido en esta avenida.", "Hay", "Están", "Son", "На проспекті по дві смуги в кожен бік.", "Hay dos carriles."),
        TG("¿___ señal de stop antes de incorporarte?", "Hay", "Está", "Es", "Чи є знак stop перед виїздом у потік?", "¿Hay señal?"),
        TG("No ___ hielo en la calzada hoy, pero hay humedad.", "hay", "está", "es", "Сьогодні немає льоду на дорозі, але є волога.", "No hay hielo."),
        TG("___ una zona de treinta antes del colegio.", "Hay", "Está", "Es", "Перед школою є зона тридцять.", "Hay una zona."),
        TD("Instructor: ¿Qué hay en el cruce siguiente?", "Hay semáforo, paso de peatones y señal de prohibido girar.", "Están semáforo, paso de peatones y señal de prohibido girar.", "Es semáforo, paso de peatones y señal de prohibido girar.", "Що на наступному перехресті?", "Перелік — hay.", ["Світлофор, перехід і знак заборони повороту.", "Помилка: están.", "Помилка: es."]),
        TD("Instructor: ¿Hay tráfico denso en la glorieta?", "Sí, hay mucho tráfico; mantenemos el carril exterior.", "Sí, está mucho tráfico; mantenemos el carril exterior.", "Sí, hay mucho tráficos; mantenemos el carril exterior.", "Чи щільний рух на кільці?", "Hay tráfico.", ["Так, багато транспорту; тримаємо зовнішню смугу.", "Помилка: está.", "Помилка: tráficos."]),
        TD("Instructor: ¿Hay algún peligro en el ángulo muerto?", "Sí, hay un coche aparcado que no se ve bien en el espejo.", "Sí, está un coche aparcado que no se ve bien en el espejo.", "Sí, hay un coches aparcado que no se ve bien en el espejo.", "Чи є небезпека в мертвій зоні?", "Hay un coche.", ["Так, припарковане авто погано видно в дзеркалі.", "Помилка: está для існування.", "Помилка: coches."])
        ],
      },
      {
        level: "b",
        title: "Presente Indicativo (para principiantes)",
        rule: "Дієслова -ar, -er, -ir: закінчення змінюються; yo зазвичай -o.",
        rules: [
        "У traffic: reduzco, giro, cedo, aparco, adelanto, freno. Для vosotros: reducís, giráis.",
        "Правильні дієслова в 1-й особі на -o: circulo, respeto, observo."
        ],
        compare: [
        "УКР: одна форма теперішнього; ES: закінчення за особою.",
        "ENG: I brake / you brake → freno / frenas."
        ],
        forms: [
        "особа|-ar|-er|-ir",
        "yo|-o|-o|-o",
        "tú|-as|-es|-es",
        "él|-a|-e|-e",
        "nosotros|-amos|-emos|-imos"
        ],
        mistakes: [
        "Yo frena — помилка.",
        "Reducir: reduzco, не reduco."
        ],
        example: "Reduzco en la zona de treinta. Respetamos la línea continua.",
        exampleTr: "Знижую в зоні тридцять. Поважаємо суцільну лінію.",
        examples: [
        "Giro a la derecha con intermitente y miro el ángulo muerto.",
        "El examinador anota cada falta leve en la tablet.",
        "Aparcáis la moto en paralelo sin bloquear el paso."
        ],
        examplesTr: [
        "Повертаю праворуч з поворотником і дивлюся в мертву зону.",
        "Екзаменатор записує кожне легке порушення на планшет.",
        "Паркуєте мото паралельно, не блокуючи прохід."
        ],
        ex: [
        TG("Yo ___ la velocidad ante el paso de peatones.", "reduzco", "reduce", "reducen", "Знижую швидкість біля переходу.", "Yo reduzco."),
        TG("Tú ___ el intermitente antes de cada cambio de carril.", "activas", "activa", "activo", "Ти вмикаєш поворотник перед кожною зміною смуги.", "Tú activas."),
        TG("El alumno ___ el paso en la glorieta cuando indica la prioridad.", "cede", "cedo", "cedemos", "Учень поступається на кільці, коли вказує пріоритет.", "Él cede."),
        TG("Nosotros ___ el límite de cincuenta en la calle urbana.", "respetamos", "respeto", "respetan", "Дотримуємося ліміту 50 у місті.", "Nosotros respetamos."),
        TG("Vosotros ___ la moto en paralelo junto al bordillo.", "aparcáis", "aparca", "aparcan", "Паркуєте мото паралельно біля бордюра.", "Vosotros aparcáis."),
        TG("Los coches ___ en la línea del stop.", "esperan", "espero", "esperas", "Авто чекають на лінії stop.", "Ellos esperan."),
        TG("Yo ___ el ángulo muerto antes de cada adelantamiento.", "observo", "observas", "observan", "Спостерігаю мертву зону перед кожним обгоном.", "Yo observo."),
        TG("El instructor ___ por el pinganillo las maniobras correctas.", "explica", "explico", "explican", "Інструктор пояснює правильні маневри.", "Él explica."),
        TG("Ellas ___ la ruta marcada sin desviarse al carril bici.", "siguen", "sigo", "sigues", "Вони слідують маршруту, не з’їжджаючи на велосмугу.", "Ellas siguen."),
        TD("Instructor: ¿Qué hacéis en el semáforo en rojo?", "Paramos del todo detrás de la línea blanca.", "Para del todo detrás de la línea blanca.", "Paran del todo detrás de la línea blanca.", "Що робите на червоному?", "Nosotros paramos.", ["Повністю зупиняємося за білою лінією.", "Помилка: para — однина наказ.", "Помилка: paran без узгодження."]),
        TD("Instructor: ¿Reduces tú en la zona escolar?", "Sí, reduzco aunque no vea niños en la acera.", "Sí, reduce aunque no vea niños en la acera.", "Sí, reducen aunque no vea niños en la acera.", "Ти знижуєш у школі?", "Sí, reduzco.", ["Так, знижую, навіть якщо не бачу дітей.", "Помилка: reduce.", "Помилка: reducen."]),
        TD("Instructor: ¿Aprendéis a usar bien los retrovisores?", "Sí, practicamos mirar el retrovisor y el ángulo muerto en cada giro.", "Sí, practico mirar el retrovisor y el ángulo muerto en cada giros.", "Sí, practican mirar el retrovisor y el ángulo muerto en cada giros.", "Вчитеся користуватися дзеркалами?", "Nosotros practicamos.", ["Так, тренуємо огляд дзеркал і мертвої зони в кожному повороті.", "Помилка: solo yo.", "Помилка: ellos sin nosotros."])
        ],
      }
    ],
  });
})();