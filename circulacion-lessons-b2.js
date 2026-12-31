// DGT Circulación (A2) — уроки 28–36: граматика середнього рівня в місті й на дорозі.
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
    start: 28,
    lessons: [
      {
        level: "m",
        title: "Grado superlativo",
        rule: "Найвищий ступінь у групі: el / la + más / menos + прикметник. Особливі форми: mejor, peor, mayor, menor.",
        rules: [
          "На маршруті іспиту часто порівнюють glorietas, carriles і señales: esta glorieta es la más peligrosa del trayecto, el carril derecho es el menos ancho. Артикль el або la узгоджується з іменником, який ми підрозуміємо або називаємо явно.",
          "Muy + прикметник лише посилює ознаку, але не порівнює в групі: muy estrecho — «дуже вузький», а el más estrecho — «найвужчий із усіх». Bueno → mejor, malo → peor; no digas «la más buena» у стандартній мові.",
        ],
        compare: [
          "УКР: «найнебезпечніша кільцева» → la glorieta más peligrosa. «Дуже небезпечна» без порівняння → muy peligrosa.",
          "ENG: superlative uses «the most dangerous»; Spanish needs definite article + más: la más peligrosa.",
        ],
        forms: [
          "ступінь|структура|приклад у circulación",
          "посилення|muy + adj.|muy estrecho",
          "компаратив|más / menos + adj. + que|más ancho que el carril bus",
          "суперлатив|el/la más / menos + adj.|el límite más bajo",
          "іррегулярні|mejor / peor / mayor|la mejor señal",
        ],
        mistakes: [
          "La más buena moto — помилка; правильно la mejor moto.",
          "El más importante carril — зайве carril; звичніше el carril más importante або el más importante del cruce.",
        ],
        example:
          "La falta eliminatoria es la más grave; una falta leve es la menos seria.",
        exampleTr:
          "Виключна помилка — найважча; легка помилка — найменш серйозна.",
        examples: [
          "En esta avenida el carril izquierdo es el más rápido cuando no hay atasco.",
          "Para el permiso A2, el casco integral homologado es el equipo más importante.",
          "La glorieta de la plaza es la más difícil porque entran peatones por tres pasos.",
        ],
        examplesTr: [
          "На цій авеніда ліва смуга найшвидша, коли немає затору.",
          "Для прав A2 інтегральний сертифікований шолом — найважливіше спорядження.",
          "Кільцева біля площі найскладніша, бо пішоходи входять з трьох переходів.",
        ],
        ex: [
          TG(
            "De todas las glorietas del examen, esta es la ___ peligrosa por el ángulo muerto del autobús.",
            "más",
            "muy",
            "mucho",
            "З усіх кільцевих на іспиті ця найнебезпечніша через мертву зону автобуса.",
            "Суперлатив у групі → más + прикметник.\nMuy лише посилює; mucho не стоїть перед прикметником."
          ),
          TG(
            "Tu chaqueta reflectante es la ___ opción del almacén de la autoescuela.",
            "mejor",
            "más buena",
            "buenísima",
            "Твій світловідбивний жакет — найкращий варіант зі складу автошколи.",
            "Bueno → mejor у порівнянні й суперлативі.\n«Más buena» звучить неграмотно; buenísima — інша конструкція."
          ),
          TG(
            "El semáforo del cruce con la calle Mayor está en la esquina ___ cercana a la acera.",
            "más",
            "muy",
            "tan",
            "Світлофор на перехресті з вулицею Mayor на найближчому до тротуару куті.",
            "«Найближчий» → la esquina más cercana; у реченні пропущено más.\nMuy cercana — «дуже близька», не ранг у групі."
          ),
          TG(
            "Hoy el atasco junto al paso de peatones ha sido el ___ largo del mes.",
            "más",
            "muy",
            "mucho",
            "Сьогодні затор біля пішохідного переходу був найдовшим цього місяця.",
            "El más largo — суперлатив від largo.\nMuy/mucho не утворюють суперлатив."
          ),
          TG(
            "En invierno el carril de servicio es la vía ___ segura cuando la calzada está mojada.",
            "menos",
            "muy",
            "poco",
            "Взимку смуга узбіччя — найменш безпечна дорога, коли проїжджа частина мокра.",
            "«Найменш безпечна» → la menos segura.\nPoco — кількісне; muy — посилення."
          ),
          TG(
            "El examinador dice que tu frenada ante el stop fue la ___ suave del recorrido urbano.",
            "menos",
            "muy",
            "poca",
            "Екзаменатор каже, що твоє гальмування перед stop було найменш плавним на міському маршруті.",
            "La menos suave — найрізкіше/найменш плавно в групі.\nPoca не узгоджується з feminino frenada."
          ),
          TG(
            "Para adelantar con permiso A2, la autovía es la vía ___ adecuada del tramo examinado.",
            "menos",
            "muy",
            "poco",
            "Для обгону з правами A2 автодорога — найменш підходяща дорога на іспитовому ділянці.",
            "La menos adecuada — суперлатив inferior.\nVery/poco не дають рангу."
          ),
          TG(
            "La señal de «ceda el paso» pequeña suele ser la ___ visible desde el carril derecho.",
            "menos",
            "muy",
            "poco",
            "Маленький знак «Поступися дорогою» найменш помітний із правої смуги.",
            "La menos visible — найгірша видимість у групі.\nMuy visible — без порівняння."
          ),
          TG(
            "Entre las tres rutas, la del polígono es la ___ corta si evitas la glorieta central.",
            "más",
            "muy",
            "tan",
            "Серед трьох маршрутів до полігону найкоротший, якщо уникнути центральної кільцевої.",
            "La más corta потребує más.\nTan corta — «такою короткою», не суперлатив."
          ),
          TD(
            "Instructor: ¿Cuál es la glorieta más complicada de la ruta de circulación?",
            "La de la rotonda del hospital es la más complicada porque hay dos carriles y muchos peatones.",
            "La de la rotonda del hospital es la muy complicada porque hay dos carriles y muchos peatones.",
            "La de la rotonda del hospital es el más complicada porque hay dos carriles y muchos peatones.",
            "Яка кільцева найскладніша на маршруті з руху?",
            "Glorieta — жіночий рід: la más complicada.\nMuy не утворює суперлатив; el más — чоловічий артикль.",
            [
              "Кільцева біля лікарні найскладніша: два смуги й багато пішоходів.",
              "Помилка: muy complicada — «дуже», не «най».",
              "Помилка: el más не узгоджується з glorieta.",
            ]
          ),
          TD(
            "Instructor: ¿Qué carril es el menos recomendable para un alumno en el semáforo en ámbar?",
            "El carril izquierdo es el menos recomendable si no has mirado bien el retrovisor y el ángulo muerto.",
            "El carril izquierdo es el muy recomendable si no has mirado bien el retrovisor y el ángulo muerto.",
            "El carril izquierdo es la menos recomendable si no has mirado bien el retrovisor y el ángulo muerto.",
            "Яка смуга найменш бажана для учня на жовтому світлофорі?",
            "Carril — masculine: el menos recomendable.\nLa menos — feminine; muy — не суперлатив.",
            [
              "Ліва смуга найменш бажана, якщо ти погано перевірив дзеркало й мертву зону.",
              "Помилка: muy recomendable означає «дуже бажаний».",
              "Помилка: la menos — жіночий артикль для carril.",
            ]
          ),
          TD(
            "Instructor: ¿Cuál fue la mejor decisión antes de aparcar en batería en la calle estrecha?",
            "La mejor decisión fue encender el intermitente y reducir la velocidad con mucha anticipación.",
            "La más buena decisión fue encender el intermitente y reducir la velocidad con mucha anticipación.",
            "La muy buena decisión fue encender el intermitente y reducir la velocidad con mucha anticipación.",
            "Яке було найкраще рішення перед паркуванням у ряд на вузькій вулиці?",
            "Bueno → mejor: la mejor decisión.\n«Más buena» і muy buena не стандартні для суперлативу.",
            [
              "Найкраще рішення — увімкнути поворотник і заздалегідь знизити швидкість.",
              "Помилка: más buena замість mejor.",
              "Помилка: muy buena лише посилює, не «найкраща».",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Estar + Gerundio",
        rule: "Дія зараз, біля світлофора чи у glorieta: estar + gerundio на -ando / -iendo.",
        rules: [
          "Коли екзаменатор по pinganillo питає qué estás haciendo, відповідай estoy frenando, estoy señalizando, el peatón está cruzando. Герундій будується: -ar → -ando, -er/-ir → -iendo; e→i: pedir → pidiendo; o→ue: poder → pudiendo.",
          "Estar + gerundio не замінює звичайний presente для правил: «Debes ceder el paso» — не «estás debiendo». Герундій описує процес у момент мовлення: ahora mismo estoy esperando en ámbar.",
        ],
        compare: [
          "УКР: «Я зараз гальмую» → Estoy frenando; українська часто одним теперішнім без маркера.",
          "ENG: «I am braking» ≈ estoy frenando; English uses same pattern.",
        ],
        forms: [
          "особа|estar + gerundio|приклад",
          "yo|estoy + -ando/-iendo|estoy girando",
          "tú|estás + ger.|estás mirando el retrovisor",
          "él / usted|está + ger.|está cruzando un peatón",
          "nosotros|estamos + ger.|estamos reduciendo velocidad",
        ],
        mistakes: [
          "Estoy frenado — пасивний/закінчений стан; активний процес → estoy frenando.",
          "Soy girando — плутанина з ser; рух зараз → estoy girando.",
        ],
        example:
          "Estoy reduciendo la marcha porque el semáforo está en ámbar y hay un peatón en el paso.",
        exampleTr:
          "Я знижую передачу, бо світлофор на жовтому й на переході є пішохід.",
        examples: [
          "El examinador está hablando por el pinganillo mientras yo entro en la glorieta.",
          "Los conductores están atascados porque un camión está aparcado en doble fila.",
          "Estamos esperando en el stop hasta que la calzada quede libre.",
        ],
        examplesTr: [
          "Екзаменатор говорить у гарнітурі, поки я в’їжджаю на кільцеву.",
          "Водії стоять у заторі, бо вантажівка припаркована у другий ряд.",
          "Ми чекаємо на stop, поки проїжджа частина звільниться.",
        ],
        ex: [
          TG(
            "Ahora mismo yo ___ la velocidad ante el paso de peatones resguardado.",
            "estoy reduciendo",
            "estoy reducido",
            "soy reduciendo",
            "Зараз я знижую швидкість перед охороненим пішохідним переходом.",
            "Тривала дія → estoy + gerundio reduciendo.\nReducido — дієприкметник; soy + ger. — неможливо."
          ),
          TG(
            "El peatón ___ despacio por la acera mientras nosotros esperamos la flecha verde.",
            "está caminando",
            "está caminado",
            "es caminando",
            "Пішохід повільно йде тротуаром, поки ми чекаємо зелену стрілку.",
            "Peatón — процес → está caminando.\nCaminado — не герундій; es caminando — помилка."
          ),
          TG(
            "¿Qué haces? ___ el intermitente izquierdo antes de cambiar al carril de adelantamiento.",
            "Estoy encendiendo",
            "Estoy encendido",
            "Estoy encender",
            "Що робиш? Вмикаю лівий поворотник перед виходом на смугу обгону.",
            "Estoy encendiendo — дія зараз.\nEncendido — стан; encender — інфінітив без estar."
          ),
          TG(
            "El examinador ___ mis maniobras en la glorieta de dos carriles.",
            "está evaluando",
            "está evaluado",
            "evalúa siempre",
            "Екзаменатор оцінює мої маневри на двосмуговій кільцевій.",
            "Процес в момент іспиту → está evaluando.\nEvaluado — пасив; evalúa siempre — звичка."
          ),
          TG(
            "Nosotros ___ en moto en fila india porque la calle es estrecha y hay coches aparcados.",
            "estamos circulando",
            "estamos circulado",
            "circulamos cada día",
            "Ми їдемо мотоциклом у колоні, бо вулиця вузька й припарковані авто.",
            "Дія в процесі → estamos circulando.\nCirculado — не те; circulamos cada día — звичка."
          ),
          TG(
            "En este momento el autobús escolar ___ ante el paso de peatones resguardado.",
            "está frenando",
            "está frenado",
            "frena cada día",
            "Зараз шкільний автобус гальмує перед охороненим пішохідним переходом.",
            "Дія в процесі → está frenando.\nFrenado — закінчений стан; frena cada día — звичка."
          ),
          TG(
            "Yo ___ el carril derecho porque hay marcas de línea continua en el centro.",
            "estoy respetando",
            "estoy respetado",
            "respeto siempre",
            "Я дотримуюся правої смуги, бо в центрі суцільна лінія.",
            "Estoy respetando — зараз тримаю смугу.\nRespetado — пасив; respeto siempre — звичка."
          ),
          TG(
            "Ahora mismo yo ___ en el ángulo muerto del camión de mudanzas.",
            "estoy entrando",
            "estoy entrado",
            "entro rápido",
            "Зараз я потрапляю в мертву зону вантажівки переїзду.",
            "Процес в’їзду → estoy entrando.\nEntrado — результат; entro — миттєвий теперішній."
          ),
          TG(
            "Mientras el semáforo sigue en ámbar, yo ___ muy despacio hacia la línea de detención.",
            "estoy avanzando",
            "estoy avanzado",
            "avanzo siempre",
            "Поки світлофор ще на жовтому, я дуже повільно рухаюся до лінії зупинки.",
            "Тривала дія → estoy avanzando.\nAvanzado — стан; avanzo siempre — не «зараз»."
          ),
          TD(
            "Instructor: ¿Qué estás haciendo en el cruce con semáforo en rojo?",
            "Estoy esperando detrás de la línea y miro los retrovisores por si viene un ciclomotor.",
            "Estoy esperar detrás de la línea y miro los retrovisores por si viene un ciclomotor.",
            "Estoy esperado detrás de la línea y miro los retrovisores por si viene un ciclomotor.",
            "Що ти робиш на перехресті з червоним світлофором?",
            "Після estoy потрібен герундій: estoy esperando.\nEsperar/esperado — неправильні форми.",
            [
              "Чекаю за лінією і дивлюся в дзеркала на випадок мопеда.",
              "Помилка: estoy + інфінітив esperar.",
              "Помилка: esperado замість герундія.",
            ]
          ),
          TD(
            "Instructor: ¿Por qué no adelantas al turismo gris?",
            "Porque estoy respetando la línea continua y el límite de cincuenta en zona urbana.",
            "Porque estoy respetar la línea continua y el límite de cincuenta en zona urbana.",
            "Porque respeto la línea continua ayer y el límite de cincuenta en zona urbana.",
            "Чому не обганяєш сірий легковик?",
            "Пояснення дії зараз → estoy respetando.\nRespetar після estoy — помилка; ayer змінює час.",
            [
              "Бо дотримуюся суцільної лінії й обмеження п’ятдесят у місті.",
              "Помилка: estoy respetar замість герундія.",
              "Помилка: respeto... ayer — минулий час, не причина зараз.",
            ]
          ),
          TD(
            "Instructor: ¿Qué está haciendo tu compañera en la calle en bajada?",
            "Está controlando la velocidad con motor y freno sin bloquear la rueda trasera.",
            "Está controlar la velocidad con motor y freno sin bloquear la rueda trasera.",
            "Está controlado la velocidad con motor y freno sin bloquear la rueda trasera.",
            "Що робить твоя напарниця на вулиці зі спуском?",
            "Está + gerundio: está controlando.\nControlar/controlado — не герундій.",
            [
              "Вона контролює швидкість мотором і гальмом без блокування заднього колеса.",
              "Помилка: está controlar.",
              "Помилка: controlado — дієприкметник.",
            ]
          ),
        ],
      },      {
        level: "m",
        title: "Futuro Simple",
        rule: "Майбутні плани на маршрут і іспит: інфінітив + -é, -ás, -á, -emos, -án. Нерегулярні корені: salir → saldr-, poder → podr-.",
        rules: [
          "Після mañana, la próxima semana або en el examen de circulación часто йде futuro: mañana practicaremos la glorieta, reduciré la velocidad antes del paso. Закінчення клеються до повного інфінітива: circularé, adelantaré.",
          "Futuro також виражає припущення зараз: Creo que el semáforo estará en ámbar — домисел у момент мовлення. Не плутайте з ir a + infinitivo для твердих планів і з presente для розкладу.",
        ],
        compare: [
          "УКР: «завтра проїдемо кільцеву» → Mañana recorreremos la glorieta.",
          "ENG: «I will slow down» → Reduciré la velocidad; one word futuro simple.",
        ],
        forms: [
          "особа|futuro (regular)|приклад",
          "yo|-é|circularé",
          "tú|-ás|señalizarás",
          "él / usted|-á|respetará",
          "nosotros|-emos|practicaremos",
          "ellos / ustedes|-án|aparcarán",
        ],
        mistakes: [
          "Mañana salimos — допустимо як план, але вправи з маркером mañana / en el próximo examen → futuro: saldremos.",
          "Podré vs podre sin accent — futuro poder: podré, інакше це інший час.",
        ],
        example:
          "Mañana por la mañana practicaremos el adelantamiento seguro fuera de la línea continua.",
        exampleTr:
          "Завтра вранці потренуємо безпечний обгін поза суцільною лінією.",
        examples: [
          "En la próxima salida a carretera reduciré antes de la señal de peligro.",
          "El examinador pondrá una falta deficiente si no miras el ángulo muerto al cambiar de carril.",
          "Creo que a esta hora habrá atasco junto al paso de peatones del colegio.",
        ],
        examplesTr: [
          "На наступному виході на дорогу знижу швидкість перед знаком небезпеки.",
          "Екзаменатор поставить помилку середньої тяжкості, якщо не подивишся в мертву зону при зміні смуги.",
          "Думаю, о цій годині буде затор біля пішохідного переходу біля школи.",
        ],
        ex: [
          TG(
            "Mañana nosotros ___ la ruta urbana con intermitente y retrovisores antes de cada cambio.",
            "recorreremos",
            "recorrimos",
            "recorríamos",
            "Завтра ми проїдемо міський маршрут з поворотником і дзеркалами перед кожною зміною.",
            "Mañana → futuro nosotros: recorreremos.\nRecorrimos — минуле; recorríamos — imperfecto."
          ),
          TG(
            "Tú ___ el casco antes de arrancar en frío junto a la acera.",
            "comprobarás",
            "comprobas",
            "comprobaste",
            "Ти перевіриш шолом перед холодним пуском біля тротуару.",
            "Майбутнє для tú: comprobarás.\nComprobas/comprobaste — інші часи."
          ),
          TG(
            "Yo no ___ adelantar aquí porque la línea es continua y el límite es cuarenta.",
            "podré",
            "puedo",
            "pude",
            "Я не зможу обігнати тут, бо лінія суцільна й ліміт сорок.",
            "Poder у futuro: podré.\nPuedo — тепер; pude — минуле."
          ),
          TG(
            "El lunes el examinador ___ tres glorietas seguidas en el recorrido de circulación.",
            "incluirá",
            "incluye",
            "incluyó",
            "У понеділок екзаменатор включить три кільцеві підряд на маршруті.",
            "Futuro él: incluirá.\nIncluye — presente; incluyó — indefinido."
          ),
          TG(
            "Antes de la evaluación yo ___ la presión de los neumáticos de la moto de la autoescuela.",
            "revisaré",
            "reviso",
            "revisé",
            "Перед оцінкою я перевірю тиск у шин мотоцикла автошколи.",
            "План → revisaré.\nReviso/revisé — не майбутнє з контекстом плану."
          ),
          TG(
            "Ellos ___ a las ocho desde el polígono hacia la calle con el paso de peatones resguardado.",
            "saldrán",
            "salen",
            "salieron",
            "Вони виїдуть о восьмій з полігону на вулицю з охороненим переходом.",
            "Salir → saldrán у futuro.\nSalen/salieron — інші часи."
          ),
          TG(
            "¿___ vosotros la maniobra de aparcar en batería la semana que viene?",
            "Practicaréis",
            "Practicáis",
            "Practicasteis",
            "Ви потренуєте паркування в ряд наступного тижня?",
            "Futuro vosotros: practicaréis.\nPracticáis/practicasteis — не майбутнє."
          ),
          TG(
            "Creo que el semáforo de la glorieta central ___ todavía en ámbar cuando lleguemos.",
            "estará",
            "está",
            "estaba",
            "Думаю, світлофор центральної кільцевої ще буде на жовтому, коли приїдемо.",
            "Припущення + futuro: estará.\nEstá/estaba — не домисел «коли приїдемо»."
          ),
          TG(
            "Si respetas el carril bus, el instructor te ___ una falta leve, no eliminatoria.",
            "pondrá",
            "pone",
            "puso",
            "Якщо дотримаєшся смуги автобуса, інструктор поставить легку, не виключну помилку.",
            "Poner → pondrá.\nPone/puso — presente/indefinido."
          ),
          TD(
            "Instructor: ¿Cuándo saldréis a practicar el límite de noventa en carretera secundaria?",
            "Saldremos el jueves por la tarde si no llueve.",
            "Salimos el jueves por la tarde si no llueve.",
            "Salíamos el jueves por la tarde si no llueve.",
            "Коли ви виїдете тренувати обмеження дев’яносто на другорядній дорозі?",
            "Питання saldréis → відповідь nosotros futuro: saldremos.\nSalimos/salíamos — не відповідають futuro у питанні.",
            [
              "Виїдемо у четвер ввечері, якщо не дощитиме.",
              "Помилка: salimos — теперішній/звичка.",
              "Помилка: salíamos — imperfecto.",
            ]
          ),
          TD(
            "Instructor: ¿Adelantarás al tractor en este tramo mañana en el examen?",
            "Solo adelantaré si la calzada es ancha, hay visibilidad y la línea está discontinua.",
            "Solo adelanto si la calzada es ancha, hay visibilidad y la línea está discontinua.",
            "Solo adelanté si la calzada es ancha, hay visibilidad y la línea está discontinua.",
            "Чи обганятимеш трактор на цій ділянці завтра на іспиті?",
            "Adelantarás → futuro yo: adelantaré.\nAdelanto — зараз; adelanté — минуле.",
            [
              "Обганю лише якщо проїжджа широка, є видимість і лінія переривчаста.",
              "Помилка: adelanto — теперішній час.",
              "Помилка: adelanté — минулий час.",
            ]
          ),
          TD(
            "Instructor: ¿Qué harás si un peatón cruza con rojo en el cruce?",
            "Frenaré con anticipación y mantendré la moto en línea recta sin bloquear el freno.",
            "Freno con anticipación y mantengo la moto en línea recta sin bloquear el freno.",
            "Frené con anticipación y mantuve la moto en línea recta sin bloquear el freno.",
            "Що зробиш, якщо пішохід перейде на червоне на перехресті?",
            "Умовне питання про майбутнє → frenaré, mantendré.\nFreno/mantuengo — presente; frené — минуле.",
            [
              "Загальмую заздалегідь і триматиму мотоцикл по прямій без блокування гальма.",
              "Помилка: теперішній час замість плану/реакції на іспиті.",
              "Помилка: indefinido замість майбутнього.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Pretérito Perfecto",
        rule: "Досвід «уже / ще не» на курсі: haber + дієприкметник. Нерегулярні: hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto.",
        rules: [
          "Hoy, esta semana, ya / todavía no часто ведуть до perfecto: ya he respetado el stop, el examinador ha dicho mi nombre por el pinganillo. Форми haber: he, has, ha, hemos, habéis, han + participe.",
          "Дієприкметники на -ado / -ido; неправильні обов’язкові для іспиту: hacer→hecho, decir→dicho, ver→visto, poner→puesto, escribir→escrito, abrir→abierto, volver→vuelto, romper→roto. Participio узгоджується в роді/числі з доповненням: la falta ha sido anotada.",
        ],
        compare: [
          "УКР: «уже зробив» → ya he hecho. «Щойно зупинився» у Peninsular Spanish часто perfecto: he parado.",
          "ENG: «I have seen» → he visto; English uses same compound; Spanish perfect links to present timeframe.",
        ],
        forms: [
          "диєслово|participio irregular|приклад",
          "hacer|hecho|he hecho el recorrido",
          "decir|dicho|ha dicho el examinador",
          "ver|visto|has visto el ángulo muerto",
          "poner|puesto|hemos puesto el intermitente",
          "escribir|escrito|han escrito una falta leve",
          "abrir|abierto|he abierto la visera",
          "volver|vuelto|has vuelto a la glorieta",
          "romper|roto|se ha roto el retrovisor",
        ],
        mistakes: [
          "He visto / he hecho — не *he vido / *he hacido.",
          "Ayer he frenado — у багатьох регіонах кажуть; на письмовому тесті з маркером hoy / esta mañana perfecto правильний.",
        ],
        example:
          "Hoy he visto un camión en el ángulo muerto y he reducido a tiempo ante el paso de peatones.",
        exampleTr:
          "Сьогодні я побачив вантажівку в мертвій зоні й вчасно знизив швидкість перед переходом.",
        examples: [
          "El examinador ha escrito una falta deficiente porque no señalicé al salir de la rotonda.",
          "Ya hemos hecho dos veces la ruta con atasco junto al semáforo en ámbar.",
          "Todavía no he abierto del todo la visera porque está lloviendo en la calle.",
        ],
        examplesTr: [
          "Екзаменатор записав помилку середньої тяжкості, бо я не сигналізував при виїзді з кільцевої.",
          "Ми вже двічі проїхали маршрут із затором біля світлофора на жовтому.",
          "Я ще не відкрив повністю візор, бо на вулиці йде дощ.",
        ],
        ex: [
          TG(
            "Esta mañana yo ya ___ el recorrido urbano con la chaqueta reflectante puesta.",
            "he hecho",
            "he hacido",
            "hice",
            "Сьогодні вранці я вже проїхав міський маршрут у світловідбивному жакеті.",
            "Hacer → participio hecho: he hecho.\nHacido не існує; hice — indefinido без ya esta mañana як perfect frame."
          ),
          TG(
            "El examinador te ___ por el pinganillo que frenaste tarde en la señal de ceda el paso.",
            "ha dicho",
            "ha decido",
            "dijo",
            "Екзаменатор сказав тобі в гарнітурі, що ти пізно загальмував на «Поступися дорогою».",
            "Decir → dicho: ha dicho.\nDecido — помилка; dijo — indefinido без зв’язку з результатом «зараз»."
          ),
          TG(
            "¿___ tú el semáforo en ámbar antes de entrar en la glorieta?",
            "Has visto",
            "Has vido",
            "Viste",
            "Ти побачив жовтий світлофор перед в’їздом на кільцеву?",
            "Ver → visto: has visto.\nVido не існує; viste — indefinido."
          ),
          TG(
            "Nosotros ya ___ el intermitente derecho al acercarnos al aparcamiento en batería.",
            "hemos puesto",
            "hemos ponido",
            "pusimos",
            "Ми вже ввімкнули правий поворотник, наближаючись до паркування в ряд.",
            "Poner → puesto: hemos puesto.\nPonido — помилка; pusimos — indefinido."
          ),
          TG(
            "El monitor ___ una falta leve en la hoja cuando no miraste el retrovisor.",
            "ha escrito",
            "ha escribido",
            "escribió",
            "Інструктор записав легку помилку в аркуш, коли ти не подивився в дзеркало.",
            "Escribir → escrito: ha escrito.\nEscribido не використовують; escribió — indefinido."
          ),
          TG(
            "¿___ la visera del casco con la lluvia fina de esta tarde?",
            "Has abierto",
            "Has abrido",
            "Abriste",
            "Ти відкрив візор шолома під дрібним дощем цього вечора?",
            "Abrir → abierto: has abierto.\nAbrido — помилка; abriste — indefinido."
          ),
          TG(
            "Después del error, tú ___ a la misma glorieta sin tocar la línea continua.",
            "has vuelto",
            "has volvido",
            "volviste",
            "Після помилки ти повернувся на ту саму кільцеву, не торкнувшись суцільної лінії.",
            "Volver → vuelto: has vuelto.\nVolvido — помилка; volviste — indefinido."
          ),
          TG(
            "Con la caída en la acera mojada se ___ el retrovisor derecho de la moto escuela.",
            "ha roto",
            "ha rompido",
            "rompió",
            "Після падіння на мокрому тротуарі зламався правий дзеркало навчального мотоцикла.",
            "Romper → roto: se ha roto.\nRompido — помилка; rompió — indefinido."
          ),
          TG(
            "Hoy ellos no ___ ninguna falta eliminatoria en el tramo de carretera.",
            "han cometido",
            "han cometer",
            "cometieron",
            "Сьогодні вони не скоїли жодної виключної помилки на ділянці дороги.",
            "Hoy + результат → han cometido.\nCometieron — indefinido; третя опція зайва по формі, але cometieron — час."
          ),
          TD(
            "Instructor: ¿Has respetado ya el carril bus en esta salida?",
            "Sí, lo he respetado desde el semáforo anterior hasta el paso de peatones.",
            "Sí, lo respeto desde el semáforo anterior hasta el paso de peatones.",
            "Sí, lo respeté desde el semáforo anterior hasta el paso de peatones.",
            "Ти вже дотримався смуги автобуса на цьому відрізку?",
            "Ya → perfecto: he respetado.\nRespeto — теперішній; respeté — indefinido.",
            [
              "Так, дотримувався від попереднього світлофора до переходу.",
              "Помилка: respeto — зараз, не результат.",
              "Помилка: respeté — минулий ізольований епізод.",
            ]
          ),
          TD(
            "Instructor: ¿Qué ha puesto el examinador en tu hoja hoy?",
            "Ha puesto dos faltas leves por no señalizar al cambiar al carril izquierdo.",
            "Ha poner dos faltas leves por no señalizar al cambiar al carril izquierdo.",
            "Puso dos faltas leves por no señalizar al cambiar al carril izquierdo.",
            "Що екзаменатор записав у твою аркушку сьогодні?",
            "Poner → ha puesto.\nHa poner — неможливо; puso — indefinido без hoy.",
            [
              "Записав дві легкі помилки за несигналізацію при зміні на ліву смугу.",
              "Помилка: ha + infinitivo.",
              "Помилка: puso без present relevance.",
            ]
          ),
          TD(
            "Instructor: ¿Habéis visto el cartel del límite de treinta en la calle del colegio?",
            "Sí, lo hemos visto antes de reducir junto al paso de peatones resguardado.",
            "Sí, lo vemos antes de reducir junto al paso de peatones resguardado.",
            "Sí, lo vimos antes de reducir junto al paso de peatones resguardado.",
            "Чи бачили ви табличку обмеження тридцять на вулиці біля школи?",
            "Habéis visto → hemos visto.\nVemos/vimos — інші часи.",
            [
              "Так, побачили перед зниженням біля охороненого переходу.",
              "Помилка: vemos — теперішній.",
              "Помилка: vimos — indefinido.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Voz Pasiva",
        rule: "Пасив з дієсловом ser + дієприкметник; агент через por. Дієприкметник узгоджується з підметом.",
        rules: [
          "У контексті DGT пасив описує правила й дії органів: el límite es respetado, la moto fue inspeccionada por el centro. Presente: es / son + participio; минуле: fue / fueron; майбутнє: será / serán.",
          "Не плутайте з estar + participio для стану: la calle está cerrada — «закрита зараз». La calle fue cerrada ayer — подія в минулому. У вправах дивіться на маркери: cada mañana → es revisada; ayer → fue revisada.",
        ],
        compare: [
          "УКР: «мотоцикл перевірили» → La moto fue revisada.",
          "ENG: «is checked» → es revisada; passive like English but with ser not estar.",
        ],
        forms: [
          "час|ser + participio|приклад",
          "presente|es / son + part.|la señal es respetada",
          "indefinido|fue / fueron + part.|el cruce fue señalizado",
          "futuro|será / serán + part.|será evaluado",
          "агент|por + complemento|fue multada por la policía",
        ],
        mistakes: [
          "La moto está inspeccionada — стан; процедура DGT → es inspeccionada cada año.",
          "Fue roto — не *fue rompido; participio roto.",
        ],
        example:
          "La calzada está cortada y el desvío es señalizado por la policía local con conos.",
        exampleTr:
          "Проїжджу частину перекрито, а об’їзд позначають місцевою поліцією конусами.",
        examples: [
          "Ayer la línea continua fue repintada delante del paso de peatones.",
          "Los alumnos son evaluados por el examinador durante todo el recorrido urbano.",
          "Mañana será revisado el casco integral en el almacén de la autoescuela.",
        ],
        examplesTr: [
          "Вчора суцільну лінію перефарбували перед пішохідним переходом.",
          "Учнів оцінює екзаменатор протягом усього міського маршруту.",
          "Завтра в складу автошколи перевірять інтегральний шолом.",
        ],
        ex: [
          TG(
            "Cada mañana la moto del alumno ___ por el mecánico de la autoescuela.",
            "es revisada",
            "es revisado",
            "está revisada",
            "Щоранку мотоцикл учня перевіряє механік автошколи.",
            "Звична дія → presente pasiva es revisada.\nRevisado — рід; está revisada — стан."
          ),
          TG(
            "Ayer el carril izquierdo ___ por obras durante dos horas.",
            "fue cerrado",
            "fue cerrada",
            "estuvo cerrado",
            "Вчора ліву смугу закрили на ремонт на дві години.",
            "Carril — masculine: fue cerrado.\nFue cerrada — feminine; estuvo — стан."
          ),
          TG(
            "Las faltas eliminatorias ___ con claridad en el manual del permiso A2.",
            "son explicadas",
            "son explicado",
            "están explicadas",
            "Виключні помилки чітко пояснені в посібнику з прав A2.",
            "Faltas — plural → son explicadas.\nSon explicado — рід; están — стан."
          ),
          TG(
            "El paso de peatones ___ con marcas blancas la semana pasada.",
            "fue señalizado",
            "fue señalizada",
            "es señalizado",
            "Пішохідний перехід позначили білими мітками минулого тижня.",
            "Paso — masculine: fue señalizado.\nSeñalizada — feminine; es — без минулого маркера."
          ),
          TG(
            "En el examen tu maniobra en la glorieta ___ por el examinador con atención.",
            "será evaluada",
            "será evaluado",
            "estará evaluada",
            "На іспиті твій маневр на кільцевій буде ретельно оцінений екзаменатором.",
            "Майбутнє пасив ser evaluada.\nEvaluado — рід; estará — стан."
          ),
          TG(
            "Los retrovisores de la flota ___ antes de cada salida a circulación.",
            "son ajustados",
            "son ajustado",
            "están ajustados",
            "Дзеркала автопарку регулюють перед кожним виходом на рух.",
            "Звичка → son ajustados.\nAjustado — singular; están ajustados — стан готовності."
          ),
          TG(
            "La señal de stop del cruce ___ por el viento la noche anterior.",
            "fue derribada",
            "fue derribado",
            "era derribada",
            "Знак stop на перехресті збив вітер попередньої ночі.",
            "Noche anterior → fue derribada.\nSeñal — feminine; derribado — masculine."
          ),
          TG(
            "El límite de cincuenta en zona urbana ___ en muchos tramos de esta avenida.",
            "es respetado",
            "es respetada",
            "fue respetado",
            "Обмеження п’ятдесят у місті дотримують на багатьох ділянках цієї авеніда.",
            "Загальне правило → es respetado.\nRespetada — feminine; fue — минулий раз."
          ),
          TG(
            "Las motos de práctica ___ en el parking tras la última inspección técnica.",
            "fueron aparcadas",
            "fueron aparcado",
            "son aparcadas",
            "Навчальні мотоцикли припаркували на стоянці після останнього техогляду.",
            "Tras la inspección pasada → fueron aparcadas.\nAparcado — рід; son — без минулого."
          ),
          TD(
            "Instructor: ¿Quién señalizó el desvío de la glorieta por las obras?",
            "El desvío fue señalizado por el ayuntamiento con conos y paneles temporales.",
            "El desvío fue señalizado por el ayuntamiento con conos y paneles temporal.",
            "El desvío es señalizado por el ayuntamiento ayer con conos y paneles temporales.",
            "Хто позначив об’їзд кільцевої через ремонт?",
            "Минула дія → fue señalizado.\nTemporal — помилка узгодження; es... ayer — суперечність.",
            [
              "Об’їзд позначила міська рада конусами й тимчасовими щитами.",
              "Помилка: temporal замість temporales.",
              "Помилка: presente es + ayer.",
            ]
          ),
          TD(
            "Instructor: ¿Cómo se explica una falta deficiente al alumno?",
            "Una falta deficiente es explicada en privado por el examinador con ejemplos concretos.",
            "Una falta deficiente es explicada en privado por el examinador con ejemplos concreto.",
            "Una falta deficiente está explicada en privado por el examinador con ejemplos concretos.",
            "Як пояснюють учню помилку середньої тяжкості?",
            "Загальна процедура → es explicada.\nConcreto — рід; está explicada — стан, не процес.",
            [
              "Помилку середньої тяжкості пояснює екзаменатор приватно з конкретними прикладами.",
              "Помилка: concreto замість concretos.",
              "Помилка: estar для пасива процедури.",
            ]
          ),
          TD(
            "Instructor: ¿Qué pasó con el casco que no cerraba bien?",
            "Fue sustituido por otro integral homologado antes de salir a la calle.",
            "Fue sustituido por otro integral homologada antes de salir a la calle.",
            "Es sustituido por otro integral homologado ayer antes de salir a la calle.",
            "Що сталося з шоломом, який погано застібався?",
            "Разова подія → fue sustituido.\nHomologada — узгодження; es... ayer — суперечність.",
            [
              "Його замінили іншим сертифікованим інтегральним перед виходом на вулицю.",
              "Помилка: homologada з чоловічим sustituido.",
              "Помилка: presente + ayer.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "El verbo Deber",
        rule: "Deber + інфінітив — обов’язок або сувора порада на дорозі: debo, debes, debe, debemos, deben.",
        rules: [
          "У pinganillo ви чуєте debes ceder el paso, debes mirar el retrovisor, no debes adelantar aquí. Після debe/debes завжди інфінітив, не згоджене дієслово: debes frenar, не debes frenas.",
          "Deber de + infinitivo — припущення: debe de haber atasco. Не плутайте з deber без de для обов’язку: debes llevar casco homologado.",
        ],
        compare: [
          "УКР: «мусиш зупинитися» → debes parar en el stop.",
          "ENG: «you must» → debes; strong obligation similar to must.",
        ],
        forms: [
          "особа|deber + inf.|приклад",
          "yo|debo|debo reducir en la resalte",
          "tú|debes|debes señalizar el cambio",
          "él / usted|debe|debe respetar el carril bus",
          "nosotros|debemos|debemos mirar el ángulo muerto",
          "ustedes / ellos|deben|deben aparcar en batería",
        ],
        mistakes: [
          "Debes frenas — помилка; debes frenar.",
          "Debo de llevar casco — припущення; обов’язок → debo llevar.",
        ],
        example:
          "Debes mantener la distancia de seguridad y debes ceder el paso al peatón en el paso resguardado.",
        exampleTr:
          "Ти повинен тримати безпечну дистанцію й поступитися дорогою пішоходу на охороненому переході.",
        examples: [
          "No debes circular por el carril bus con el permiso A2 salvo indicación local.",
          "Usted debe encender el intermitente antes de cualquier cambio de carril en la glorieta.",
          "Deben respetar el límite de treinta junto al colegio aunque no haya semáforo.",
        ],
        examplesTr: [
          "Не можна їхати смугою автобуса з правами A2, якщо немає місцевого дозволу.",
          "Ви повинні ввімкнути поворотник перед будь-якою зміною смуги на кільцевій.",
          "Потрібно дотримуватися обмеження тридцять біля школи, навіть без світлофора.",
        ],
        ex: [
          TG(
            "Tú ___ detenerte por completo en el stop antes de incorporarte a la glorieta.",
            "debes",
            "debo",
            "debe",
            "Ти повинен повністю зупинитися на stop перед в’їздом на кільцеву.",
            "Для tú обов’язок → debes + inf.\nDebo — yo; debe — él/usted."
          ),
          TG(
            "Nosotros ___ revisar los neumáticos antes de la salida a carretera secundaria.",
            "debemos",
            "deben",
            "debéis",
            "Ми повинні перевірити шини перед виходом на другорядну дорогу.",
            "Nosotros → debemos.\nDeben — ellos; debéis — vosotros."
          ),
          TG(
            "El alumno no ___ adelantar si la línea es continua aunque el turismo vaya despacio.",
            "debe",
            "debes",
            "deber",
            "Учень не повинен обганяти на суцільній лінії, навіть якщо легковик їде повільно.",
            "El alumno → debe.\nDebes — tú; deber — інфінітив."
          ),
          TG(
            "¿Qué ___ yo hacer si el semáforo queda en ámbar y ya estoy en el cruce?",
            "debo",
            "debes",
            "deben",
            "Що я повинен робити, якщо світлофор стає жовтим, а я вже на перехресті?",
            "Yo → debo.\nDebes/deben — інші особи."
          ),
          TG(
            "Ustedes ___ llevar chaleco reflectante sobre la chaqueta en esta autoescuela.",
            "deben",
            "debe",
            "debemos",
            "Ви повинні носити світловідбивний жилет поверх куртки в цій автошколі.",
            "Ustedes → deben.\nDebe — однина; debemos — ми."
          ),
          TG(
            "Con lluvia ligera tú ___ abrir la visera solo lo justo para evitar el empañamiento.",
            "debes",
            "debo",
            "deber",
            "З легким дощем ти повинен відкривати візор лише настільки, щоб уникнути запотівання.",
            "Tú → debes.\nDebo — я; deber — неособова форма."
          ),
          TG(
            "Los ciclistas ___ ceder el paso en este cruce según la señal vertical triangular.",
            "deben",
            "debes",
            "debe",
            "Велосипедисти повинні поступитися дорогою на цьому перехресті згідно з трикутним знаком.",
            "Ciclistas plural → deben.\nDebes/debe — інші особи."
          ),
          TG(
            "Yo ___ señalizar siempre antes de volver al carril derecho tras un adelantamiento.",
            "debo",
            "debes",
            "debe",
            "Я повинен завжди сигналізувати перед поверненням на праву смугу після обгону.",
            "Yo → debo.\nDebes/debe — не «я»."
          ),
          TG(
            "Por el ruido del escape, ese vehículo ___ de ser un ciclomotor mal regulado.",
            "debe",
            "debes",
            "debo",
            "За шумом вихлопу той транспорт, мабуть, погано налаштований мопед.",
            "Припущення третьої особи → debe de ser.\nDebes/debo — не узгоджені з vehículo."
          ),
          TD(
            "Instructor: ¿Debo frenar en amarillo si puedo pasar con seguridad?",
            "Debes valorarlo, pero no debes acelerar para saltarte el cambio a rojo.",
            "Debes valorarlo, pero no debes aceleras para saltarte el cambio a rojo.",
            "Deber valorarlo, pero no debes acelerar para saltarte el cambio a rojo.",
            "Чи мушу гальмувати на жовтому, якщо можу проїхати безпечно?",
            "Після debes — infinitivo: acelerar.\nAceleras після debes — помилка; deber без особи.",
            [
              "Маєш оцінити, але не повинен прискорюватися, щоб проскочити на червоне.",
              "Помилка: debes aceleras.",
              "Помилка: deber на початку без особи.",
            ]
          ),
          TD(
            "Instructor: ¿Qué deben hacer ellos al aparcar en la calle en pendiente?",
            "Deben calzar la rueda y dejar puesta la marcha adecuada con motor parado.",
            "Deben calzan la rueda y dejan puesta la marcha adecuada con motor parado.",
            "Debe calzar la rueda y dejar puesta la marcha adecuada con motor parado.",
            "Що вони повинні зробити, паркуючи на вулиці під ухилом?",
            "Deben + infinitivos: calzar, dejar.\nCalzan/dejan — згоджені форми; debe — однина.",
            [
              "Повинні підкласти упор під колесо й лишити потрібну передачу при заглушеному моторі.",
              "Помилка: indicativo після deben.",
              "Помилка: debe для ellos.",
            ]
          ),
          TD(
            "Instructor: ¿Debo mirar el retrovisor incluso en la glorieta vacía?",
            "Sí, debes mirarlo siempre porque puede entrar un peatón o un ciclomotor.",
            "Sí, debes miras siempre porque puede entrar un peatón o un ciclomotor.",
            "Sí, debo mirarlo siempre porque puede entrar un peatón o un ciclomotor.",
            "Чи повинен я дивитися в дзеркало навіть на порожній кільцевій?",
            "Питання debo → порада tú: debes mirarlo.\nMiras — згоджене; debo — не відповідь на «я».",
            [
              "Так, ти повинен дивитися завжди, бо може з’явитися пішохід або мопед.",
              "Помилка: debes miras.",
              "Помилка: debo — «я», а не порада «ти».",
            ]
          ),
        ],
      },      {
        level: "m",
        title: "Los verbos Poder y Saber",
        rule: "Poder — можливість або дозвіл: puedo, puedes. Saber — вміння або знання факту: sé, sabes.",
        rules: [
          "У місті poder відповідає на «чи можу»: no puedo adelantar con línea continua, ¿puedo aparcar aquí? Saber — чи вмієш чи знаєш: sé leer la señal, no sé dónde termina el carril bus.",
          "У минулому poder/saber мають інші форми; у цьому уроці теперішній час для практики в traffic. Після saber часто інфінітив для вміння або que + речення для факту.",
        ],
        compare: [
          "УКР: «не можу їхати» → no puedo circular; «знаю, де stop» → sé dónde está el stop.",
          "ENG: can vs know — mismo split as poder vs saber.",
        ],
        forms: [
          "особа|poder|saber",
          "yo|puedo|sé",
          "tú|puedes|sabes",
          "él / usted|puede|sabe",
          "nosotros|podemos|sabemos",
          "vosotros|podéis|sabéis",
        ],
        mistakes: [
          "No sabo — неможлива форма; yo → sé.",
          "No se adelantar — плутанина reflexive; вміння → no sé adelantar / no puedo adelantar.",
        ],
        example:
          "No puedo girar a la izquierda aquí, pero sé que la próxima calle tiene un paso de peatones resguardado.",
        exampleTr:
          "Тут не можу повернути ліворуч, але знаю, що на наступній вулиці є охоронений пішохідний перехід.",
        examples: [
          "¿Puedes oír bien al examinador con el casco integral cerrado?",
          "Sé ajustar el retrovisor sin quitar las manos del manillar demasiado tiempo.",
          "No podemos circular por el carril exclusivo del autobús en horario punta.",
        ],
        examplesTr: [
          "Чи добре чуєш екзаменатора з зачиненим інтегральним шоломом?",
          "Вмію регулювати дзеркало, не тримаючи руки надто довго на кермі.",
          "Не можемо їхати смугою лише для автобуса в годину пік.",
        ],
        ex: [
          TG(
            "Con esta lluvia fina yo no ___ ver bien la marca de stop en el asfalto mojado.",
            "puedo",
            "sé",
            "podo",
            "З цим дрібним дощем я не можу добре бачити розмітку stop на мокрому асфальті.",
            "Фізична можливість бачити → puedo.\nSé — знання; podo не існує."
          ),
          TG(
            "¿Tú ___ qué significa la señal redonda con borde rojo y fondo azul?",
            "sabes",
            "puedes",
            "sabo",
            "Ти знаєш, що означає круглий знак з червоною облямівкою й синім тлом?",
            "Значення знака → sabes.\nPuedes — можливість; sabo не існує."
          ),
          TG(
            "Nosotros no ___ aparcar en doble fila delante del paso de peatones del colegio.",
            "podemos",
            "sabemos",
            "podéis",
            "Ми не можемо паркуватися у другий ряд перед переходом біля школи.",
            "Заборона дії → no podemos.\nSabemos — знання; podéis — vosotros."
          ),
          TG(
            "Mi compañera ___ cambiar de marcha sin mirar el tacómetro en la calle en bajada.",
            "sabe",
            "puede",
            "sabo",
            "Моя напарниця вміє перемикати передачі, не дивлячись на тахометр на спуску.",
            "Уміння → sabe + infinitivo.\nPuede — дозвіл; sabo — yo."
          ),
          TG(
            "¿___ usted incorporarse a la glorieta desde el carril derecho ahora?",
            "Puede",
            "Sabe",
            "Puedo",
            "Чи можете Ви зараз в’їхати на кільцеву з правої смуги?",
            "Ввічливе можливість → puede.\nSabe — знання; puedo — yo."
          ),
          TG(
            "Yo no ___ por qué el semáforo lleva tanto tiempo en ámbar en este cruce.",
            "sé",
            "puedo",
            "sabo",
            "Я не знаю, чому світлофор так довго на жовтому на цьому перехресті.",
            "Незнання причини → no sé.\nPuedo — можливість; sabo — помилка."
          ),
          TG(
            "Vosotros ___ adelantar al autobús urbano solo si la calzada es ancha y hay visibilidad.",
            "podéis",
            "sabéis",
            "pueden",
            "Ви можете обігнати міський автобус лише якщо проїжджа широка й є видимість.",
            "Дозвіл для vosotros → podéis.\nSabéis — знання; pueden — ellos."
          ),
          TG(
            "El examinador ___ suspender la prueba si circulas sin casco homologado.",
            "puede",
            "sabe",
            "podo",
            "Екзаменатор може зупинити іспит, якщо їдеш без сертифікованого шолома.",
            "Повноваження → puede.\nSabe — вміння; podo — помилка."
          ),
          TG(
            "¿___ tú circular a más de cincuenta en esta zona urbana con señal de límite?",
            "Puedes",
            "Sabes",
            "Podo",
            "Ти можеш їхати швидше п’ятдесят у цій міській зоні зі знаком обмеження?",
            "Питання про дозволену швидкість → puedes.\nSabes — «чи знаєш правило»; podo — помилка."
          ),
          TD(
            "Instructor: ¿Puedes oír mis indicaciones con la visera entreabierta?",
            "Sí, puedo oírte bien si no hay mucho viento en la avenida.",
            "Sí, sé oírte bien si no hay mucho viento en la avenida.",
            "Sí, podo oírte bien si no hay mucho viento en la avenida.",
            "Чи чуєш мої вказівки з приотвореним візором?",
            "Можливість чути → puedo oírte.\nSé — знання; podo не існує.",
            [
              "Так, добре чую, якщо на авеніді не дуже вітряно.",
              "Помилка: sé для фізичної можливості.",
              "Помилка: podo.",
            ]
          ),
          TD(
            "Instructor: ¿Sabes entrar en la glorieta cediendo el paso a quien viene por la izquierda?",
            "Sí, sé ceder el paso y mantener el carril hasta la segunda salida.",
            "Sí, puedo ceder el paso y mantengo el carril hasta la segunda salida.",
            "Sí, sabo ceder el paso y mantengo el carril hasta la segunda salida.",
            "Чи вмієш в’їжджати на кільцеву, поступаючись тим, хто їде зліва?",
            "Уміння маневру → sé ceder.\nPuedo — можу зараз; sabo — помилка.",
            [
              "Так, вмію поступитися й тримати смугу до другого з’їзду.",
              "Помилка: puedo без відповіді на вміння.",
              "Помилка: sabo.",
            ]
          ),
          TD(
            "Instructor: ¿Podemos aparcar la moto en la acera si no molesta a los peatones?",
            "No, no podemos aparcar en la acera; debemos usar hueco en la calzada o parking.",
            "No, no sabemos aparcar en la acera; debemos usar hueco en la calzada o parking.",
            "No, no podemos aparcamos en la acera; debemos usar hueco en la calzada o parking.",
            "Чи можемо поставити мотоцикл на тротуар, якщо не заважаємо пішоходам?",
            "Дозвіл → no podemos aparcar.\nSabemos — «не вміємо»; aparcamos після podemos — помилка.",
            [
              "Ні, на тротуарі паркувати не можемо; треба місце на проїжджій або паркінг.",
              "Помилка: sabemos — змінює сенс.",
              "Помилка: podemos aparcamos.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Pretérito Indefinido",
        rule: "Завершена дія в минулому з маркером ayer, el lunes: -ar → -é, -aste; -er/-ir → -í, -iste, -ió, -imos, -ieron.",
        rules: [
          "На маршруті indefinido описує конкретний епізод: ayer frené ante el stop, giré mal en la glorieta, el examinador anotó una falta leve. Для -ar: -é, -aste, -ó; для -er/-ir: -í, -iste, -ió, -imos, -ieron.",
          "Не плутайте з perfecto при hoy/esta mañana та з imperfecto для звички. Ayer + одноразова подія → indefinido: reduje en la resalte, no reducía (imperfecto).",
        ],
        compare: [
          "УКР: «вчора зупинився» → ayer paré en el stop.",
          "ENG: simple past stopped → paré.",
        ],
        forms: [
          "група|yo|él / ella|nosotros|ellos",
          "-ar terminación|hablé|frenó|giramos|adelantaron",
          "-er terminación|corrimos|corrió|bebimos|bebieron",
          "-ir terminación|salí|salió|salimos|salieron",
        ],
        mistakes: [
          "Giré vs giro — ayer вимагає giré.",
          "Subimos з accent у минулому nosotros -ir: subimos (same spelling as present!) — контекст ayer розрізняє.",
        ],
        example:
          "Ayer reduje la velocidad ante el paso de peatones y giré a la derecha tras mirar el ángulo muerto.",
        exampleTr:
          "Вчора я знизив швидкість перед переходом і повернув праворуч після перевірки мертвої зони.",
        examples: [
          "El martes pasado el alumno aparcó en batería sin tocar la línea continua.",
          "El jueves respetamos el carril bus durante todo el recorrido hasta la glorieta central.",
          "Tú señalizaste tarde al salir del atasco junto al semáforo.",
        ],
        examplesTr: [
          "Минулий вівторок учень припаркувався в ряд, не зачепивши суцільну лінію.",
          "Ми дотримувалися смуги автобуса весь маршрут до центральної кільцевої.",
          "Ти пізно сигналізував, виїжджаючи із затору біля світлофора.",
        ],
        ex: [
          TG(
            "Ayer yo ___ en seco ante el semáforo en rojo sin bloquear la rueda.",
            "frené",
            "freno",
            "frenaba",
            "Вчора я різко загальмував перед червоним світлофором без блокування колеса.",
            "Ayer → indefinido yo -ar: frené.\nFreno — presente; frenaba — звичка."
          ),
          TG(
            "El examinador ___ una falta leve cuando no miraste el retrovisor.",
            "anotó",
            "anota",
            "anotaba",
            "Екзаменатор занотував легку помилку, коли ти не подивився в дзеркало.",
            "Разова подія → anotó.\nAnota — тепер; anotaba — фон."
          ),
          TG(
            "Nosotros ___ la ruta urbana completa en cuarenta y cinco minutos el viernes.",
            "terminamos",
            "terminamos ahora",
            "terminábamos",
            "У п’ятницю ми завершили весь міський маршрут за сорок п’ять хвилин.",
            "El viernes → terminamos.\nTerminábamos — процес; «ahora» у wrong для контрасту."
          ),
          TG(
            "Tú ___ demasiado el acelerador al salir de la glorieta ayer por la tarde.",
            "pisaste",
            "pisas",
            "pisabas",
            "Вчора ввечері ти занадто натиснув газ, виїжджаючи з кільцевої.",
            "Ayer → pisaste.\nPisas — presente; pisabas — звичка."
          ),
          TG(
            "Ellos ___ el intermitente izquierdo antes de cambiar al carril de adelantamiento.",
            "encendieron",
            "encenden",
            "encendían",
            "Вони ввімкнули лівий поворотник перед виходом на смугу обгону.",
            "Завершена послідовність → encendieron.\nEncenden — тепер; encendían — фон."
          ),
          TG(
            "Ayer mi compañero ___ la segunda marcha sin soltar el embrague de golpe en la calle en subida.",
            "metió",
            "mete",
            "metía",
            "Вчора мій напарник плавно включив другу, не різко відпускаючи зчеплення на підйомі.",
            "Metió — indefinido -er/-ir.\nMete/metía — інші часи."
          ),
          TG(
            "Yo ___ la visera un momento en el cruce porque el sol me cegaba.",
            "abrí",
            "abrió",
            "abría",
            "Я на мить відкрив візор на перехресті, бо сліпило сонце.",
            "Yo → abrí.\nAbrió — 3-тя особа; abría — imperfecto."
          ),
          TG(
            "El lunes pasado nosotros ___ respetar el límite de treinta junto al colegio.",
            "logramos",
            "logramos hoy",
            "lográbamos",
            "Минулого понеділка нам вдалося дотриматися обмеження тридцять біля школи.",
            "El lunes pasado → logramos.\nLográbamos — фон; hoy у wrong — контраст часу."
          ),
          TG(
            "Ayer ellos ___ cinco kilómetros en carretera secundaria sin salirse del carril derecho.",
            "recorrieron",
            "recorren",
            "recorrían",
            "Вчора вони проїхали п’ять кілометрів вторинною дорогою, не залишаючи правої смуги.",
            "Ayer → recorrieron.\nRecorren/recorrían — не минулий епізод."
          ),
          TD(
            "Instructor: ¿Dónde paraste ayer cuando se inundó la calzada?",
            "Paré en la acera seca junto a la boca del metro y esperé a que bajara el agua.",
            "Paro en la acera seca junto a la boca del metro y espero a que bajara el agua.",
            "Paría en la acera seca junto a la boca del metro y esperaba a que bajara el agua.",
            "Де ти зупинився вчора, коли затопило проїжджу частину?",
            "Ayer → paré, esperé.\nParo/paría — не відповідають ayer.",
            [
              "Зупинився на сухому тротуарі біля входу в метро і чекав, поки вода спаде.",
              "Помилка: теперішній час.",
              "Помилка: imperfecto.",
            ]
          ),
          TD(
            "Instructor: ¿Cómo giraste en la glorieta de la plaza el miércoles?",
            "Giré en el carril exterior y señalicé antes de tomar la segunda salida.",
            "Giro en el carril exterior y señalizo antes de tomar la segunda salida.",
            "Giraba en el carril exterior y señalizaba antes de tomar la segunda salida.",
            "Як ти повернув на кільцевій біля площі у середу?",
            "El miércoles → giré, señalicé.\nGiro/giraba — інші часи.",
            [
              "Повернув по зовнішній смузі й сигналізував перед другим з’їздом.",
              "Помилка: presente.",
              "Помилка: imperfecto.",
            ]
          ),
          TD(
            "Instructor: ¿Qué hicisteis cuando el peatón entró en el paso con rojo?",
            "Frenamos con tiempo y mantuvimos la moto en línea sin zigzaguear.",
            "Frenamos con tiempo y mantenemos la moto en línea sin zigzaguear.",
            "Frenábamos con tiempo y mantuvimos la moto en línea sin zigzaguear.",
            "Що ви зробили, коли пішохід вийшов на перехід на червоне?",
            "Разова реакція → frenamos, mantuvimos.\nMantenemos/frenábamos — час не той.",
            [
              "Загальмували вчасно й тримали мотоцикл по прямій без зигзагів.",
              "Помилка: presente mantenemos.",
              "Помилка: imperfecto frenábamos.",
            ]
          ),
        ],
      },
      {
        level: "m",
        title: "Pretérito Indefinido (verbos irregulares)",
        rule: "Неправильні корені в indefinido: ir→fui, hacer→hice/hizo, tener→tuve, estar→estuve, decir→dije, poner→puse, poder→pude.",
        rules: [
          "У звіті про іспит часто звучать: fui por la ruta norte, tuve una falta leve, dijo el examinador por el pinganillo, no pude adelantar. Ці форми не мають регулярних закінчень -í/-ió.",
          "Розрізняйте ir (fui — «їхав») і ser (fui — «був») за контекстом: fui a la glorieta vs fui prudente. У вправах контекст однозначний: destino / рух vs ознака.",
        ],
        compare: [
          "УКР: «екзаменатор сказав» → dijo el examinador.",
          "ENG: said → dijo; irregular stem dic-.",
        ],
        forms: [
          "інфінітив|yo|él / ella|nosotros",
          "ir|fui|fue|fuimos",
          "hacer|hice|hizo|hicimos",
          "tener|tuve|tuvo|tuvimos",
          "estar|estuve|estuvo|estuvimos",
          "decir|dije|dijo|dijimos",
          "poner|puse|puso|pusimos",
          "poder|pude|pudo|pudimos",
        ],
        mistakes: [
          "Hació — не існує; hacer → hizo.",
          "Dije vs digo — ayer вимагає dije.",
        ],
        example:
          "Ayer fui por la avenida con atasco, tuve cuidado en el ángulo muerto y no pude adelantar al camión.",
        exampleTr:
          "Вчора їхав авенідою в заторі, був обережний у мертвій зоні й не зміг обігнати вантажівку.",
        examples: [
          "El examinador dijo mi nombre al empezar el tramo de carretera.",
          "Puse primera en el semáforo en rojo y estuve tranquilo con el embrague.",
          "Hizo buen tiempo y pudimos practicar la glorieta grande sin lluvia.",
        ],
        examplesTr: [
          "Екзаменатор назвав моє ім’я на початку ділянки дороги.",
          "Ввімкнув першу на червоному й спокійно тримав зчеплення.",
          "Була гарна погода, і ми змогли потренувати велику кільцеву без дощу.",
        ],
        ex: [
          TG(
            "Ayer por la mañana yo ___ al polígono en moto para la clase de circulación.",
            "fui",
            "iba",
            "voy",
            "Вчора вранці я поїхав на полігон на мотоциклі на заняття з руху.",
            "Рух у конкретний момент → fui.\nIba — фон; voy — тепер."
          ),
          TG(
            "El examinador ___ una falta deficiente cuando no cediste el paso en la glorieta.",
            "puso",
            "pone",
            "ponía",
            "Екзаменатор поставив помилку середньої тяжкості, коли ти не поступився на кільцевій.",
            "Poner → puso.\nPone/ponía — інші часи."
          ),
          TG(
            "Tú ___ mucho nervioso antes del primer adelantamiento en carretera el jueves.",
            "estuviste",
            "estás",
            "estabas",
            "У четвер перед першим обгоном на дорозі ти дуже хвилювався.",
            "Короткий стан у минулому → estuviste.\nEstás/estabas — не завершений епізод у контексті jueves."
          ),
          TG(
            "Nosotros no ___ adelantar al autobús porque la línea era continua toda la recta.",
            "pudimos",
            "podemos",
            "podíamos",
            "Ми не змогли обігнати автобус, бо суцільна лінія тягнулася всією прямою.",
            "Неможливість у минулому → pudimos.\nPodemos/podíamos — інші часи."
          ),
          TG(
            "El instructor ___ por el pinganillo que frenaras más antes del paso de peatones.",
            "dijo",
            "dice",
            "decía",
            "Інструктор сказав у гарнітурі, що ти мав гальмувати раніше перед переходом.",
            "Decir → dijo.\nDice/decía — не минулий епізод."
          ),
          TG(
            "Ayer yo ___ el recorrido urbano sin cometer faltas eliminatorias.",
            "hice",
            "hago",
            "hacía",
            "Вчора я проїхав міський маршрут без виключних помилок.",
            "Hacer → hice.\nHago/hacía — не ayer."
          ),
          TG(
            "¿Tú ___ el casco puesto antes de arrancar en frío junto a la acera ayer?",
            "tuviste",
            "tienes",
            "tenías",
            "Ти мав шолом одягнений перед холодним пуском біля тротуару вчора?",
            "Tener → tuviste.\nTienes/tenías — не ayer."
          ),
          TG(
            "Ellos ___ por el carril derecho cuando empezó el chaparrón en la salida de la glorieta.",
            "fueron",
            "van",
            "iban",
            "Вони поїхали правою смугою, коли на виїзді з кільцевої почався злива.",
            "Ir → fueron.\nVan/iban — не минулий момент дощу."
          ),
          TG(
            "El lunes el mecánico ___ a cero el cuentakilómetros de la moto tras la revisión.",
            "puso",
            "pone",
            "ponía",
            "У понеділок механік скинув одометр мотоцикла після перевірки.",
            "Poner → puso.\nPone/ponía — не el lunes."
          ),
          TD(
            "Instructor: ¿Qué dijiste al examinador cuando te perdió en la glorieta?",
            "Le dije que tomé la salida equivocada y que volví en la siguiente rotonda.",
            "Le digo que tomé la salida equivocada y que volví en la siguiente rotonda.",
            "Le decía que tomé la salida equivocada y que volví en la siguiente rotonda.",
            "Що ти сказав екзаменатору, коли заблукав на кільцевій?",
            "Минула розмова → le dije.\nLe digo/decía — теперішній/imperfecto.",
            [
              "Сказав, що взяв не той з’їзд і повернувся на наступній кільцевій.",
              "Помилка: digo — зараз.",
              "Помилка: decía — опис фону.",
            ]
          ),
          TD(
            "Instructor: ¿Tuviste problemas con el intermitente en el atasco del centro?",
            "Sí, tuve que señalizar con la mano porque la bombilla no parpadeaba.",
            "Sí, tengo que señalizar con la mano porque la bombilla no parpadeaba.",
            "Sí, tenía que señalizar con la mano porque la bombilla no parpadeaba.",
            "Чи були проблеми з поворотником у заторі в центрі?",
            "Past episode → tuve que.\nTengo/tenía — не відповідають минулому.",
            [
              "Так, довелося сигналізувати рукою, бо лампочка не моргала.",
              "Помилка: tengo que — теперішній.",
              "Помилка: tenía — imperfecto без прив’язки.",
            ]
          ),
          TD(
            "Instructor: ¿Pudiste aparcar en batería sin tocar la línea continua ayer?",
            "Sí, pude dejar la moto recta al primer intento.",
            "Sí, puedo dejar la moto recta al primer intento.",
            "Sí, podía dejar la moto recta al primer intento.",
            "Чи вдалося вчора припаркуватися в ряд, не зачепивши суцільну лінію?",
            "Ayer → pude.\nPuedo/podía — інші часи.",
            [
              "Так, вдалося поставити мотоцикл рівно з першої спроби.",
              "Помилка: puedo — тепер.",
              "Помилка: podía — фонове минуле.",
            ]
          ),
        ],
      },
    ],
  });
})();