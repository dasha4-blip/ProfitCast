'use strict';
const LANGS=['ru','en','ro','es'];
const lexicon={
  "nav1": [
    "Об эфирах",
    "Streams",
    "Emisiuni",
    "Directos"
  ],
  "nav2": [
    "Доход",
    "Income",
    "Venit",
    "Ingresos"
  ],
  "nav3": [
    "Работа из дома",
    "Remote work",
    "Lucru de acasă",
    "Trabajo remoto"
  ],
  "nav4": [
    "Первый день",
    "First day",
    "Prima zi",
    "Primer día"
  ],
  "nav5": [
    "Вопросы",
    "FAQ",
    "Întrebări",
    "Preguntas"
  ],
  "apply": [
    "Оставить заявку",
    "Apply now",
    "Aplică acum",
    "Enviar solicitud"
  ],
  "chat": [
    "Написать нам",
    "Get in touch",
    "Scrie-ne",
    "Escríbenos"
  ],
  "h1": [
    "Веди эфиры",
    "Go live",
    "Intră live",
    "Emite en vivo"
  ],
  "h2": [
    "в своём ритме",
    "at your pace",
    "în ritmul tău",
    "a tu ritmo"
  ],
  "lead": [
    "Выходи в прямой эфир из дома и общайся со зрителями о музыке, играх и путешествиях. Модератор ProfitCast поможет выбрать тему и настроить первую трансляцию.",
    "Go live from home and chat with viewers about music, games and travel. A ProfitCast moderator will help you pick a topic and set up your first stream.",
    "Transmite în direct de acasă și discută cu spectatorii despre muzică, jocuri și călătorii. Un moderator ProfitCast te va ajuta să alegi o temă și să pregătești prima transmisiune.",
    "Emite en directo desde casa y charla con tu audiencia sobre música, videojuegos y viajes. Un moderador de ProfitCast te ayudará a elegir un tema y a preparar tu primera emisión."
  ],
  "example": [
    "Пример общения",
    "Chat example",
    "Exemplu de conversație",
    "Ejemplo de chat"
  ],
  "note1": [
    "От 2 дней в неделю",
    "From 2 days a week",
    "De la 2 zile pe săptămână",
    "Desde 2 días por semana"
  ],
  "note2": [
    "Полностью онлайн",
    "Fully remote",
    "Complet online",
    "Totalmente remoto"
  ],
  "since": [
    "С 2018",
    "Since 2018",
    "Din 2018",
    "Desde 2018"
  ],
  "since2": [
    "работаем в стриминге",
    "in live streaming",
    "în streaming",
    "en streaming"
  ],
  "countries": [
    "полностью удалённо",
    "fully remote",
    "complet la distanță",
    "totalmente remoto"
  ],
  "streamers": [
    "языка сайта",
    "site languages",
    "limbi ale site-ului",
    "idiomas del sitio"
  ],
  "t0": [
    "Темы для ~общения",
    "Conversation ~topics",
    "Teme de ~conversație",
    "Temas de ~conversación"
  ],
  "t00": [
    "Выбери тему и посмотри, с какого вопроса можно начать разговор. В примерах видно, как работает перевод в чате.",
    "Pick a topic to see how to start a conversation. Each example shows how chat translation works.",
    "Alege o temă și vezi cu ce întrebare poți începe conversația. Exemplele îți arată cum funcționează traducerea în chat.",
    "Elige un tema y descubre cómo empezar la conversación. Los ejemplos muestran cómo funciona la traducción en el chat."
  ],
  "idea": [
    "Идея для эфира",
    "Stream idea",
    "Idee pentru live",
    "Idea para el directo"
  ],
  "sample": [
    "Пример чата с переводом",
    "Chat translation example",
    "Exemplu de chat tradus",
    "Ejemplo de chat con traducción"
  ],
  "pay": [
    "Сколько можно ~заработать?",
    "How much can you ~earn?",
    "Cât poți ~câștiga?",
    "¿Cuánto puedes ~ganar?"
  ],
  "income": [
    "Доход складывается из монетизации эфиров, донатов зрителей и рекламы.",
    "Income comes from platform monetization, viewer tips and advertising.",
    "Venitul provine din monetizare, donații și publicitate.",
    "Los ingresos proceden de la monetización, las propinas y la publicidad."
  ],
  "tr1": [
    "Стажировка",
    "Training",
    "Instruire",
    "Formación"
  ],
  "tr11": [
    "За смену во время обучения и первых эфиров.",
    "Per shift during training and initial streams.",
    "Pe tură în perioada de instruire și la primele transmisiuni.",
    "Por turno durante la formación y tus primeros directos."
  ],
  "tr2": [
    "После стажировки",
    "After training",
    "După instruire",
    "Tras la formación"
  ],
  "tr22": [
    "За смену в первые две недели после обучения.",
    "Per shift in the first two weeks after training.",
    "Pe tură în primele două săptămâni după instruire.",
    "Por turno en las primeras dos semanas tras la formación."
  ],
  "tr3": [
    "Поддержка зрителей",
    "Viewer support",
    "Sprijinul publicului",
    "Apoyo del público"
  ],
  "tr33": [
    "Средний размер одного доната по данным ProfitCast.",
    "Average tip according to ProfitCast.",
    "Donația medie conform ProfitCast.",
    "Propina media según ProfitCast."
  ],
  "est": [
    "Ориентиры по ранее заявленным условиям ProfitCast, не гарантия дохода. Актуальные ставки и порядок выплат уточни у менеджера до начала работы.",
    "Illustrative figures from ProfitCast’s previously stated terms, not guaranteed income. Confirm current rates and payment terms with your manager before starting.",
    "Cifre orientative conform condițiilor anunțate anterior de ProfitCast, nu venit garantat. Confirmă tarifele și condițiile de plată înainte de a începe.",
    "Cifras orientativas según las condiciones anunciadas anteriormente por ProfitCast, no ingresos garantizados. Confirma las tarifas y las condiciones de pago antes de empezar."
  ],
  "where": [
    "Твой дом — ~твоя студия",
    "Your home, ~your studio",
    "Casa ta, ~studioul tău",
    "Tu casa, ~tu estudio"
  ],
  "w": [
    "Раньше мы работали и в офлайн-студиях. Теперь полностью перешли на удалённый формат для твоего удобства.",
    "We previously operated physical studios. We now work fully remotely for your convenience.",
    "Înainte lucram și în studiouri fizice. Acum am trecut complet la formatul online pentru confortul tău.",
    "Antes trabajábamos también en estudios físicos. Ahora trabajamos totalmente a distancia para tu comodidad."
  ],
  "home": [
    "Всё онлайн",
    "Everything online",
    "Totul online",
    "Todo en línea"
  ],
  "homep": [
    "Обучение, эфиры и поддержка модератора доступны из дома. График согласовывается заранее.",
    "Training, streams and moderator support are available from home. Agree on a schedule in advance.",
    "Instruirea, transmisiunile și sprijinul moderatorului sunt disponibile de acasă. Programul se stabilește în avans.",
    "Formación, emisiones y apoyo del moderador desde casa. Acordamos el horario de antemano."
  ],
  "home1": [
    "Тихое место и стабильный интернет",
    "A quiet place and a stable connection",
    "Un loc liniștit și internet stabil",
    "Un lugar tranquilo e internet estable"
  ],
  "home2": [
    "Менеджер подскажет, подойдёт ли твой телефон",
    "Ask your manager if your phone is suitable",
    "Managerul îți va spune dacă telefonul este potrivit",
    "Pregunta al responsable si tu teléfono es compatible"
  ],
  "home3": [
    "Минимум два рабочих дня в неделю",
    "At least two working days per week",
    "Minimum două zile de lucru pe săptămână",
    "Mínimo dos días laborables por semana"
  ],
  "remote": [
    "Работа из дома",
    "Work from home",
    "Lucru de acasă",
    "Trabajo desde casa"
  ],
  "d": [
    "Как проходит ~первая смена?",
    "What happens on ~your first shift?",
    "Cum decurge ~prima tură?",
    "¿Cómo es ~tu primer turno?"
  ],
  "d0": [
    "Перед сменой менеджер расскажет об условиях на собеседовании и поможет выбрать удобное время.",
    "During the interview, your manager explains the terms and helps you choose a convenient time.",
    "La interviu, managerul îți explică condițiile și vă puneți de acord asupra orei.",
    "En la entrevista te explicamos las condiciones y te ayudamos a elegir el horario."
  ],
  "hrs": [
    "Около 5–6 часов",
    "About 5–6 hours",
    "Circa 5–6 ore",
    "Unas 5–6 horas"
  ],
  "freq": [
    "Частые ~вопросы",
    "Common ~questions",
    "Întrebări ~frecvente",
    "Preguntas ~frecuentes"
  ],
  "help": [
    "Хочешь обсудить условия лично? Задай вопрос менеджеру.",
    "Want to discuss the terms? Ask a manager.",
    "Vrei să discuți condițiile? Scrie managerului.",
    "¿Quieres hablar de las condiciones? Escríbenos."
  ],
  "talk": [
    "Написать в Telegram",
    "Message on Telegram",
    "Scrie pe Telegram",
    "Escribir por Telegram"
  ],
  "end": [
    "Обсудим ~первый эфир?",
    "Let’s discuss ~your first stream",
    "Vorbim despre ~primul tău live?",
    "¿Hablamos de ~tu primer directo?"
  ],
  "endp": [
    "Узнай конкретные условия и задай вопросы менеджеру перед первым эфиром.",
    "Ask your manager about the specific terms and duties before your first stream.",
    "Întreabă managerul despre condițiile și sarcinile exacte înainte de primul live.",
    "Pregunta al responsable por las condiciones y las tareas antes del primer directo."
  ],
  "demo": [
    "Анкета подготовит сообщение для Telegram. Проверь текст и отправь его в чат.",
    "The form prepares a Telegram message. Review the text and send it yourself.",
    "Formularul pregătește un mesaj pentru Telegram. Verifică textul și trimite-l tu.",
    "El formulario prepara un mensaje para Telegram. Revísalo y envíalo tú."
  ],
  "name": [
    "Имя",
    "Name",
    "Nume",
    "Nombre"
  ],
  "ph1": [
    "Как к тебе обращаться?",
    "Your name",
    "Numele tău",
    "Tu nombre"
  ],
  "age": [
    "Возраст",
    "Age",
    "Vârstă",
    "Edad"
  ],
  "country": [
    "Страна",
    "Country",
    "Țară",
    "País"
  ],
  "ph2": [
    "Название страны",
    "Your country",
    "Țara ta",
    "Tu país"
  ],
  "ph3": [
    "@username или номер телефона",
    "@username or phone number",
    "@username sau telefon",
    "@usuario o teléfono"
  ],
  "about": [
    "О себе (необязательно)",
    "About you (optional)",
    "Despre tine (opțional)",
    "Sobre ti (opcional)"
  ],
  "ph4": [
    "Опыт, вопросы или пожелания",
    "Experience, questions or preferences",
    "Experiență, întrebări sau preferințe",
    "Experiencia, preguntas o preferencias"
  ],
  "send": [
    "Подготовить заявку",
    "Prepare application",
    "Pregătește cererea",
    "Preparar solicitud"
  ],
  "sent": [
    "Сообщение готово",
    "Message ready",
    "Mesaj pregătit",
    "Mensaje listo"
  ],
  "sentp": [
    "Открой Telegram и нажми «Отправить». Если текст не подставился, скопируй его и вставь в чат вручную. Пока заявка не отправлена.",
    "Open Telegram and press Send. If the draft is missing, copy and paste it into the chat. The application has not been submitted yet.",
    "Deschide Telegram și apasă Trimite. Dacă textul nu apare, copiază-l în chat. Cererea nu a fost încă trimisă.",
    "Abre Telegram y pulsa Enviar. Si el borrador no aparece, copia y pega el texto. La solicitud aún no se ha enviado."
  ],
  "sendtg": [
    "Открыть Telegram",
    "Open Telegram",
    "Deschide Telegram",
    "Abrir Telegram"
  ],
  "copy": [
    "Скопировать текст",
    "Copy text",
    "Copiază textul",
    "Copiar texto"
  ],
  "again": [
    "Заполнить снова",
    "Try again",
    "Încearcă din nou",
    "Volver a probar"
  ],
  "privacy": [
    "Конфиденциальность",
    "Privacy",
    "Confidențialitate",
    "Privacidad"
  ],
  "up": [
    "Наверх",
    "Back to top",
    "Sus",
    "Volver arriba"
  ],
  "privacyText": [
    "Сайт не хранит данные анкеты и не отправляет их на сервер ProfitCast. Текст формируется в браузере. При переходе в Telegram данные передаются этому сервису в виде черновика сообщения. Не указывай документы, пароли или платёжные данные. По вопросам обработки данных пиши @profitcast_official_online.",
    "This site does not store form data or send it to a ProfitCast server. The message is composed in the browser. Opening Telegram transfers the draft to that service. Do not enter identity documents, passwords or payment details. Contact @profitcast_official_online about data processing.",
    "Site-ul nu stochează datele și nu le trimite unui server ProfitCast. Mesajul se creează în browser. Deschiderea Telegram transmite schița serviciului. Nu introduce acte, parole sau date de plată. Contact: @profitcast_official_online.",
    "El sitio no almacena los datos ni los envía a un servidor de ProfitCast. El mensaje se crea en el navegador. Al abrir Telegram, el borrador se transmite a dicho servicio. No incluyas documentos, contraseñas ni datos bancarios. Contacto: @profitcast_official_online."
  ],
  "close": [
    "Закрыть",
    "Close",
    "Închide",
    "Cerrar"
  ],
  "you": [
    "Ты",
    "You",
    "Tu",
    "Tú"
  ],
  "copied": [
    "Текст скопирован",
    "Text copied",
    "Text copiat",
    "Texto copiado"
  ],
  "copyfail": [
    "Выдели текст и скопируй вручную.",
    "Select and copy the text manually.",
    "Selectează și copiază textul manual.",
    "Selecciona y copia el texto manualmente."
  ],
  "q1": [
    "Как общаться без английского?",
    "What if I don’t speak English?",
    "Cum comunic fără engleză?",
    "¿Y si no hablo inglés?"
  ],
  "a1": [
    "В чате есть переводчик. Вопрос зрителя ты увидишь по-русски, а свой ответ сможешь перевести на его язык.",
    "The chat translator helps you read messages and reply in the viewer’s language.",
    "Traducătorul din chat te ajută să citești mesajele și să răspunzi în limba spectatorului.",
    "El traductor del chat te ayuda a entender los mensajes y responder en el idioma del espectador."
  ],
  "q2": [
    "Можно ли совмещать эфиры с учёбой?",
    "Can I combine this with studying?",
    "Pot combina cu studiile?",
    "¿Puedo compaginarlo con los estudios?"
  ],
  "a2": [
    "Да. Согласуй с менеджером удобное время и выдели для эфиров минимум два дня в неделю.",
    "Yes. Agree on a schedule with your manager and set aside at least two days a week.",
    "Da. Alege intervalul cu managerul și rezervă minimum două zile pe săptămână.",
    "Sí. Acuerda un horario con el responsable y reserva al menos dos días por semana."
  ],
  "q3": [
    "Нужен ли опыт ведения эфиров?",
    "Do I need streaming experience?",
    "Am nevoie de experiență în transmisiuni live?",
    "¿Necesito experiencia haciendo directos?"
  ],
  "a3": [
    "Можно начать с нуля. Перед первым выходом в эфир модератор покажет, как устроена трансляция.",
    "No experience is required. A moderator shows you how to run your first stream.",
    "Poți începe de la zero. Moderatorul îți arată cum să transmiți în direct.",
    "Puedes empezar desde cero. El moderador te explicará cómo emitir."
  ],
  "q4": [
    "Как проверить, подойдёт ли мой телефон?",
    "How do I check if my phone is suitable?",
    "Cum verific dacă telefonul este potrivit?",
    "¿Cómo sé si mi móvil sirve?"
  ],
  "a4": [
    "Назови менеджеру модель телефона. Он уточнит требования платформ и подскажет, что проверить до начала работы.",
    "Tell your manager the model. They can check the platform requirements with you.",
    "Spune-i managerului modelul și verificați cerințele platformelor.",
    "Indica el modelo al responsable para que pueda confirmar los requisitos de las plataformas."
  ],
  "q5": [
    "Есть ли плата за обучение?",
    "Do I pay for training?",
    "Trebuie să plătesc instruirea?",
    "¿La formación tiene coste?"
  ],
  "a5": [
    "Взносов за обучение нет. Условия оплаты первой смены обсуди с менеджером до старта.",
    "There is no training fee. Confirm payment terms before your first shift.",
    "Nu se percep taxe de instruire. Confirmă condițiile de plată în avans.",
    "No se cobra por la formación. Confirma la remuneración antes de empezar."
  ],
  "q6": [
    "Могу ли я сначала узнать все условия?",
    "Can I discuss the terms first?",
    "Pot afla mai întâi toate condițiile?",
    "¿Puedo conocer las condiciones antes?"
  ],
  "a6": [
    "Да. Перед решением уточни, на каких площадках и для какой аудитории проходят эфиры, что входит в работу, какие есть ограничения и как рассчитывается оплата.",
    "Yes. Before deciding, ask about platforms, audience, duties, boundaries and how pay is calculated.",
    "Da. Înainte de a decide, întreabă despre platforme, public, sarcini, limite și calculul plății.",
    "Sí. Antes de decidir, pregunta por las plataformas, el público, las tareas, los límites y el cálculo de los pagos."
  ],
  "q7": [
    "Как поддержать разговор со зрителями?",
    "How do I keep the conversation going?",
    "Cum pot menține conversația cu spectatorii?",
    "¿Cómo mantengo la conversación con el público?"
  ],
  "a7": [
    "Начни с любимой песни или недавнего путешествия. Спроси, что слушают зрители или куда они хотят поехать. Выбери один из ответов в чате и задай уточняющий вопрос.",
    "Start with a favorite song or a recent trip. Ask viewers what they listen to or where they would like to go. Pick a reply from the chat and ask a follow-up question.",
    "Începe cu o melodie preferată sau cu o călătorie recentă. Întreabă spectatorii ce ascultă sau unde ar vrea să meargă. Alege un răspuns din chat și cere mai multe detalii.",
    "Empieza hablando de una canción que te guste o de un viaje reciente. Pregunta qué escuchan los espectadores o adónde les gustaría viajar. Elige una respuesta del chat y haz otra pregunta al respecto."
  ],
  "d1": [
    "Знакомство с модератором",
    "Meet your moderator",
    "Cunoaște moderatorul",
    "Conoce al moderador"
  ],
  "d2": [
    "Обучение",
    "Training",
    "Instruire",
    "Formación"
  ],
  "d3": [
    "Первый эфир",
    "Your first stream",
    "Primul live",
    "Primer directo"
  ],
  "d4": [
    "Выплата за смену",
    "Get paid",
    "Plată",
    "Pago del turno"
  ],
  "p1": [
    "Созваниваетесь в Zoom или Discord. Обсуждаете тему первого эфира и проверяете настройки.",
    "Join a Zoom or Discord call to discuss your first topic and check the setup.",
    "Discutați pe Zoom sau Discord despre temă și verificați setările.",
    "Hablad del tema y revisad la configuración por Zoom o Discord."
  ],
  "p2": [
    "Модератор показывает свой экран, объясняет, как работают платформы, чат и встроенный переводчик.",
    "Your moderator shares their screen and shows you the platforms, chat and translator.",
    "Moderatorul îți arată platformele, chatul și traducătorul prin partajarea ecranului.",
    "El moderador comparte su pantalla y te enseña las plataformas, el chat y el traductor."
  ],
  "p3": [
    "Пробуешь вести эфир для небольшой аудитории. Модератор рядом и поможет, если возникнет вопрос.",
    "Stream for a small audience with your moderator on hand to answer questions.",
    "Încerci să transmiți pentru un public restrâns. Moderatorul te ajută dacă ai întrebări.",
    "Emites para un público reducido y el moderador puede resolver tus dudas."
  ],
  "p4": [
    "До начала сотрудничества уточни порядок и сроки выплат за стажировку и последующие смены.",
    "Confirm payment timing and terms for training and later shifts before starting.",
    "Confirmă condițiile și termenele de plată pentru instruire și turele ulterioare înainte de a începe.",
    "Confirma los plazos y las condiciones de pago de la formación y de los turnos posteriores antes de empezar."
  ],
  "h3": [
    "3–4 часа",
    "3–4 hours",
    "3–4 ore",
    "3–4 horas"
  ],
  "h4": [
    "Около 2 часов",
    "About 2 hours",
    "Circa 2 ore",
    "Unas 2 horas"
  ],
  "topicCount": [
    "тем для общения",
    "conversation topics",
    "teme de conversație",
    "temas de conversación"
  ],
  "minAge": [
    "От 18",
    "Min. 18",
    "Min. 18",
    "Mín. 18"
  ]
};
