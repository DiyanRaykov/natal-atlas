import"./chunk-OOJM4CTU.js";var a=`<header><div class="hd">
  <a class="logo" href="#dates"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="#e6efed" stroke-width="1.5"/><circle cx="16" cy="16" r="8" fill="none" stroke="#2b4a56" stroke-width="1.5"/><path d="M16 2v28M2 16h28" stroke="#2b4a56"/><circle cx="23" cy="9" r="3" fill="#ff6a5c"/></svg>Natal Atlas</a>
  <nav class="groups" aria-label="Основни раздели" data-nav><a href="#dates" data-g="when">Кога и&nbsp;къде</a><a href="#natal">Натална карта</a><a href="#compatibility">Съвместимост</a><a href="#transits">Транзити<span class="lg"> и прогресии</span></a><a href="#report">Доклад</a></nav>
  <div class="util" role="navigation" aria-label="Настройки и помощ" data-nav><a class="set" href="#preferences"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg><span>Настройки</span></a><a class="abt" href="#about"><span>Помощ</span></a></div><button type="button" class="lng" data-lang="en" lang="en" aria-label="English"><span class="lg">English</span><span class="sm">EN</span></button>
  <nav class="sub" aria-label="Раздели в „Кога и къде“" data-nav hidden><a href="#dates" data-in="when">Подходящ момент</a><a href="#map" data-in="when">Карта на света</a></nav>
</div></header>
<main>
  <p class="school" id="school">Школа: <a href="#preferences"></a></p>
  <section class="view" id="v-karta">
    <div class="grid kgr">
      <div>
        <h1>Натална карта</h1>
        <p class="lead">Въведете дата, час и място на раждане. Позициите се изчисляват астрономически, с точност до части от градуса.</p>
        
        <div class="saved" id="profiles" hidden><label for="nSaved">Запазени профили</label><select id="nSaved"><option value="" disabled hidden>Изберете запазен профил</option></select><button type="button" id="nDel" aria-label="Изтрий избрания профил" disabled>Изтрий</button></div>
        <p class="hint" id="pUndo" role="status"></p>
        <div class="mtools" role="group" aria-label="Още"><button type="button" data-p="natalForm" aria-expanded="false" aria-controls="natalForm">Рождени данни</button><button type="button" data-p="natalObjs" aria-expanded="false" aria-controls="natalObjs">Обекти</button><button type="button" data-p="natalStars" aria-expanded="false" aria-controls="natalStars">Звезди</button></div>
        <form class="card mp" id="natalForm" autocomplete="off"></form>
        <div class="objs-box mp" id="natalObjs"></div>
        <div class="objs-box mp" id="natalStars"></div>
      </div>
      <div id="natalOut"></div>
    </div>
    <div id="natalMore"></div>
  </section>
  <section class="view" id="v-savmestimost">
    <h1>Съвместимост</h1>
    <p class="lead">Сравнява наталните карти на двама души: аспектите, домовете и фигурите между тях, общата карта на самата връзка и какво ѝ влияе през следващата година. В астрологията това сравнение се нарича синастрия.</p>
    <div class="pair"><form class="card" id="cA" autocomplete="off"></form><form class="card" id="cB" autocomplete="off"></form></div>
    <div class="btns" style="margin-top:16px"><button class="btn" id="cGo" type="button">Сравни</button></div>
    <div class="err" id="cErr" role="alert"></div>
    <div id="cOut"></div><div class="cdoc"><p><b>Приемете резултата като повод за размисъл.</b> Оценките сравняват подкрепата между двете карти с тази при случайни двойки. Те не казват дали една връзка ще продължи и не са причина да я започнете или да се разделите.</p></div>
  </section>
  <section class="view" id="v-prognoza">
    <div class="grid pgrid">
      <div class="phead">
        <h1>Транзити и прогресии</h1>
        <p class="lead">Двойно колело: наталната карта е вътре, а отвън са планетите на избраната дата – реалните (транзити) или вторичните прогресии (един ден след раждането = една година от живота).</p>
      </div>
      <div class="pmain" id="pOut">
        <div class="wheelbox" id="pWheel"></div>
        <div class="ptool" id="pTool" role="group" aria-label="Смяна на датата">
          <button type="button" class="pbtn" data-dir="-1" aria-label="Назад с избрания период" title="Назад (←)">−</button>
          <select id="pStep" aria-label="Стъпка за смяна на датата">
            <option value="y1">1 година</option><option value="m6">6 месеца</option><option value="m1">1 месец</option><option value="w1">1 седмица</option><option value="d1">1 ден</option><option value="h12">12 часа</option><option value="h6">6 часа</option><option value="h1">1 час</option><option value="i10">10 минути</option>
          </select>
          <button type="button" class="pbtn" data-dir="1" aria-label="Напред с избрания период" title="Напред (→)">+</button>
          <button type="button" class="btn ghost now" data-st="now">Сега</button>
        </div>
        <div class="legend" id="pLegend" aria-live="polite"></div>
        <div id="pFigs"></div>
        <div class="mtools" role="group" aria-label="Още"><button type="button" data-p="pForm" aria-expanded="false" aria-controls="pForm">Дата и карта</button><button type="button" data-p="pObjs" aria-expanded="false" aria-controls="pObjs">Обекти</button><button type="button" data-p="pExport" aria-expanded="false" aria-controls="pExport">Изтегляне</button></div>
        <div id="pInfo"></div>
        <section class="card export mp" id="pExport" aria-labelledby="xTitle" hidden>
          <h3 id="xTitle">Изтегляне</h3>
          <p id="xInfo"></p>
          <div class="btns"><button type="button" class="btn" data-x="xlsx">Изтегли Excel</button><button type="button" class="btn ghost" data-x="txt">Изтегли текст</button><button type="button" class="btn ghost" data-x="copy">Копирай текста</button></div>
          <p style="margin-top:16px">Тълкуването на трите карти за избраната дата, с периодите на действие и избраните обекти:</p>
          <div class="btns"><button type="button" class="btn ghost" data-x="read"><span class="sv">Изтегли</span><span class="nsv">Копирай</span> тълкуването</button></div>
          <p class="hint nsv">Споделеният линк не позволява изтегляне на файлове. Копирайте текста и го поставете в документ или писмо.</p><p class="hint" id="xMsg" role="status"></p>
        </section>
      </div>
      <div class="pside">
        <form class="card mp" id="pForm" autocomplete="off">
          <div class="f"><label for="pSrc">Натална карта</label><select id="pSrc"></select></div>
          <div class="seg" id="pMode" role="group" aria-label="Вид карта" style="margin-bottom:14px"><button type="button" data-m="t" aria-pressed="true">Транзити</button><button type="button" data-m="p" aria-pressed="false">Прогресии</button></div>
          <div class="row"><div class="f"><label for="pDate">Дата</label><input id="pDate" type="date" min="1800-01-01" max="2199-12-31"></div>
          <div class="f"><label for="pTime">Час</label><input id="pTime" type="time"></div></div>
          <p class="hint" id="pTzHint" style="margin:-6px 0 12px"></p>
          <div class="row"><div class="f"><label for="pOrb">Орбис</label><select id="pOrb"><option value="0.5">Тесен</option><option value="1" selected>Нормален</option><option value="1.5">Широк</option></select></div>
          <div class="f" id="pMethBox"><label for="pMeth">Прогресия на ъглите</label><select id="pMeth"><option value="naibod">Найбод (RA)</option><option value="solar">Слънчева дъга</option></select></div></div>
          <p class="hint" id="pOrbHint"></p>
          <div class="err" id="pErr" role="alert"></div>
        </form>
        <div class="mp" id="pObjs"><div class="objs-box" id="pObjsOuter"></div>
        <div class="objs-box" id="pObjsInner"></div></div>
      </div>
    </div>
    <div id="pMore"></div>
  </section>
  <section class="view" id="v-svyat">
    <h1>Карта на света</h1>
    <p class="lead">Астрокартография. Линиите показват къде по Земята всяка планета от картата ви е изгрявала, залязвала или е била най-високо или най-ниско в небето в мига на раждането. По традиция там темата ѝ се усеща най-силно.</p>
    <div id="gEmpty" hidden><form class="card gform" id="gForm" autocomplete="off"></form></div>
    <div class="gbar" id="gBar"><div class="f"><label for="gSrc">Натална карта</label><select id="gSrc"></select></div>
      <div class="f" id="gFind"><label for="gplace">Намерете град</label><input id="gplace" placeholder="напр. Лисабон" role="combobox" aria-expanded="false" aria-controls="gdd" autocomplete="off"><div class="dd" id="gdd" role="listbox"></div></div></div>
    <div id="gNoTime" class="empty" hidden>За тази карта не е въведен точен час, а без него линиите не могат да се поставят: за 4 минути те се местят с 1°, тоест с около 80 км на ширината на България. Добавете часа в <a href="#natal">„Натална карта“</a>.</div>
    <div id="gMain">
      <div class="figs gpick" id="gThemes" role="group" aria-label="Какво търсите"></div>
      <div class="gwrap"><div class="gmap" id="gMap"></div><div class="ghi" id="gHi"></div></div>
      <p id="gSay" role="status"></p>
      <p class="hint" id="gHelp">Докоснете място, за да видите линиите около него. Златната звезда е родното място, а кръгът около избраното е 500 км.</p>
      <div class="gkey"><div class="figs gpick" id="gAng" role="group" aria-label="Кои линии"></div><div class="figs gpick" id="gBodies" role="group" aria-label="Планети"></div>
        <details class="more"><summary>Още обекти <small id="gMoreN"></small></summary><div class="figs gpick" id="gMore" role="group" aria-label="Още обекти"></div></details></div>
      <div class="cdoc"><p><b>Приемайте картата като подсказка.</b> Астрокартографията е традиция, а не доказан метод. Не се местете заради линия: първо проверете работата, жилището, документите и здравната грижа на място.</p></div>
      <div id="gFlow"><div id="gTop"></div><div id="gPlace"></div></div>
      <div class="sec" id="gLines"></div>
    </div>
  </section>
  <section class="view" id="v-doklad">
    <div id="dEmpty" hidden><h1>Пълен доклад</h1><div class="empty">Докладът се съставя от вашата натална карта. Въведете дата, час и място на раждане в раздел <a href="#natal">„Натална карта“</a> и запазете профила.</div></div>
    <div class="grid dgrid" id="dMain">
      <div class="dside">
        <h1>Пълен доклад</h1>
        <p class="lead">Колелото, фигурите, тълкуванията и прогнозата за годината, подредени в един документ А4 за печат или PDF.</p>
        <div class="card">
          <div class="f"><label for="dSrc">Натална карта</label><select id="dSrc"></select></div>
          <div class="f"><label for="dFrom">Прогноза за една година</label><select id="dFrom"></select></div>
          <div class="f" id="dOwn" hidden><label for="dDate">Начална дата</label><input id="dDate" type="date" min="1801-01-01" max="2197-12-31"></div>
          <div class="err" id="dErr" role="alert"></div>
          <div class="btns"><button type="button" class="btn" id="dSave" disabled>Изтегли PDF</button><button type="button" class="btn ghost" id="dPrint" disabled hidden>Печат</button></div>
          <p class="hint nsv">Целият доклад се чете тук, страница по страница. Споделеният линк не позволява изтегляне на PDF.</p><p class="hint" id="dMsg" role="status"></p>
          <div class="dwhat" role="group" aria-labelledby="dPartsT"><span class="lab" id="dPartsT">Какво да включва</span><div class="dparts" id="dParts"></div></div>
        </div>
        <p class="hint">Обектите са избраните в <a href="#natal">„Натална карта“</a>, а домовете, аспектите и орбисите са от <a href="#preferences">„Настройки“</a>.</p>
      </div>
      <div id="dOut"><div class="jump djump" id="dJump" role="group" aria-label="Към част от доклада"></div><div id="dPages"></div></div>
    </div>
  </section>
  <section class="view" id="v-nastroyki">
    <h1>Настройки по школа</h1>
    <p class="lead">Изберете готова школа или променете отделните правила. Картите, фигурите, тълкуванията и файловете за изтегляне се преизчисляват веднага, а изборът се помни в този браузър.</p>
    <div id="sBox"></div>
    <div class="sec" id="sTransfer"><h2>Пренасяне и резервно копие</h2>
      <p class="lead">Профилите и настройките стоят само на това устройство. Запазете ги във файл, за да ги отворите на друго или да имате копие. При зареждане профилите се добавят към сегашните, а настройките се заменят.</p>
      <div class="btns"><button type="button" class="btn ghost" id="tSave">Запази във файл</button><button type="button" class="btn ghost" id="tLoad">Зареди от файл</button><input type="file" id="tFile" accept=".json,application/json" aria-label="Файл с резервно копие" hidden></div>
      <p class="hint nsv">Споделеният линк не позволява записване във файл. Профилите ви остават в този браузър.</p><p class="hint" id="tMsg" role="status"></p></div><div class="sec" id="sWipe"><h2>Изтриване на данните</h2><p class="lead">Изтрива запазените профили, бележките и настройките от този браузър. Остават само изборът на език и файловете, които сте изтеглили.</p><div id="wAsk"><div class="btns"><button type="button" class="btn ghost" id="wGo">Изтрий всички данни…</button></div></div><div id="wSure" role="group" aria-labelledby="wQ" hidden><p class="lead" id="wQ"><b>Да се изтрие ли всичко?</b> Това не може да се върне. Ако профилите ще ви трябват, първо ги запазете във файл.</p><div class="btns"><button type="button" class="btn" id="wYes">Да, изтрий всичко</button><button type="button" class="btn ghost" id="wNo">Отказ</button></div></div><p class="hint" id="wMsg" role="status" hidden>Всички данни са изтрити.</p></div>
  </section>
  <section class="view" id="v-dates">
    <h1>Подходящ момент</h1>
    <p class="lead">Сватба, нов бизнес или договор: изберете повода, хората и мястото и ще видите най-добрите дни и часове, с причините за и против. Ако вече имате дата или избирате между няколко, сравнете тях.</p>
    <div class="cdoc"><p><b>Приемете резултата като подсказка.</b> Подредбата следва правилата на елективната астрология. Те са традиция, а не доказан метод. За лечение нарочно няма такъв повод: датата му се избира с лекаря.</p></div>
    <div class="grid" id="mMain">
      <div class="card mform">
        <div class="f"><label for="mGoal">Повод</label><select id="mGoal"></select><p class="hint" id="mNote"></p></div>
        <div class="f" id="mSrcBox"><label for="mSrc" id="mSrcL"></label><select id="mSrc"></select></div>
        <div class="f" id="mTwoBox" hidden><label for="mTwo" id="mTwoL"></label><select id="mTwo" aria-describedby="mTwoH"></select><p class="hint" id="mTwoH"></p></div>
        <form class="madd" id="mAdd" autocomplete="off" hidden></form>
        <div id="mRest" hidden>
          
          <div class="f"><label for="mplace">Къде ще се случи?</label><input id="mplace" placeholder="Започнете да пишете град…" role="combobox" aria-expanded="false" aria-controls="mdd" autocomplete="off"><div class="dd" id="mdd" role="listbox"></div><p class="hint" id="mPlHint"></p></div>
          <div class="row"><div class="f"><label for="mStart">От дата</label><input id="mStart" type="date" min="1801-01-01" max="2198-12-31"></div><div class="f"><label for="mLen">Период</label><select id="mLen"></select></div></div>
          <div class="mown-d" id="mOwn" hidden><p class="hint">Една дата: виждате най-добрия ѝ час. Няколко дати, до осем: виждате коя е най-силна.</p><div id="mOwnL"></div><div class="err" id="mOwnE" role="alert"></div></div>
          <button type="button" class="lnk" id="mHave">Вече имате дати? Сравнете ги</button>
          <details class="mset"><summary><span>Дни и часове</span><small id="mMoreT"></small></summary>
            <div class="f"><label for="mDays">Кои дни</label><select id="mDays"></select><p class="hint" id="mHol"></p></div>
            <div class="row"><div class="f"><label for="mFrom">От</label><select id="mFrom"></select></div><div class="f"><label for="mTo">До</label><select id="mTo"></select></div></div>
          </details>
          <details class="mset" id="mCo"><summary><span>Координати на мястото</span></summary>
            <div class="row"><div class="f"><label for="mlat">Ширина (°, + север)</label><input id="mlat" inputmode="decimal"></div><div class="f"><label for="mlon">Дължина (°, + изток)</label><input id="mlon" inputmode="decimal"></div></div>
          </details>
        </div>
        <p class="hint" id="mBusy" role="status"></p>
        <div class="err" id="mErr" role="alert"></div>
      </div>
      <div id="mOut"></div>
    </div>
  </section>
  <section class="view" id="v-za">
    <h1>Помощ</h1>
    <div class="two">
      <div><h2>Как да започнете</h2><p>За сватба, нов дом или договор започнете от <a href="#dates">„Подходящ момент“</a>: изберете повода и въведете рождените данни. Ако вече имате дати, например от залата, изберете „Мои дати“ в полето „Период“.</p><p>За всичко останало започнете от <a href="#natal">„Натална карта“</a>: въведете рождените данни и запазете профила. <a href="#transits">„Транзити и прогресии“</a>, <a href="#dates">„Подходящ момент“</a> и <a href="#report">„Доклад“</a> работят с него. За да сравните двама души, отворете <a href="#compatibility">„Съвместимост“</a>, а за да видите кои места ви подхождат, <a href="#map">„Карта на света“</a>.</p><p>Ако не знаете часа на раждане, отметнете „Не знам точния час“. Тогава картата се строи за 12:00, без домове и Асцендент, а Луната може да е в съседен знак.</p></div>
      <div><h2>Какво да имате предвид</h2><p>Астрологията е символен език за самопознание, а не наука. Текстовете са за размисъл и забавление, не за медицински, финансови или правни решения.</p><p>Всички изчисления се правят в браузъра и рождените ви данни не се изпращат никъде. Запазените профили стоят само в този браузър; можете да ги пренесете с файл или да изтриете всички данни от <a href="#preferences">„Настройки“</a>.</p></div>
    </div>
    <div id="install" hidden></div>
    <div class="two">
      <div><h2>Раздел по раздел</h2>
        <details class="gl"><summary><b>Натална карта</b></summary><p>Тълкуванията са вградени в приложението: планета в знак и дом, достойнства, управители на домовете, аспекти по двойки, фигури и обобщение на картата.</p><p>Фигурите от три и повече тела (Т-квадрат, Голям кръст, Голям тригон, Хвърчило, Йод, Мистичен правоъгълник, Голям секстил и Стелиум) се търсят сред избраните обекти и са оцветени на колелото; бутоните под него показват само една.</p><p>В наталната карта важат орбисите от избраната школа. Квинконсът (150°) при Йод се търси и когато е изключен от таблицата с аспекти (по подразбиране с орбис 3°).</p><p>Стелиум са 3 планети в рамките на 10°, 4 в 20°, 5 в 30° или поне 4 в един знак. Най-много едно от телата може да е астероид, Ерида, възел, Лилит, ъгъл или Частта на щастието, а другите арабски части не участват. Тела в съвпад заемат общ връх, а по-проста фигура, която е изцяло в по-сложна, не се показва отделно.</p></details>
        <details class="gl"><summary><b>Съвместимост</b></summary><p>Разделът сравнява две натални карти, което в астрологията се нарича синастрия. Участват десетте планети, Хирон, Юнона, възела и ъглите на двете карти. По подразбиране орбисът е 6° за съвпад и опозиция, 5° за квадрат и тригон и 3° за секстил; можете да го промените в <a href="#preferences">„Настройки“</a>. Опозиция с Асцендента се чете като съвпад с Десцендента, мястото на партньора. Фигурите между картите са само тези, които никой от двамата няма сам.</p><p>Оценката показва каква част от случайно съставените двойки имат по-слаба подкрепа: 50 е обичайната двойка, а не „половин“ съвместимост. При друга школа сравнението се прави наново с нейните правила. Тежестите на аспектите и домовете са съставени за приложението; други астролози може да ги претеглят различно.</p><p>Общата карта (композит) се строи от средните точки между двете карти, с равни домове от общия Асцендент.</p><p>Двамата не се запазват. За да ги ползвате отново, запазете всеки като профил в <a href="#natal">„Натална карта“</a>.</p></details>
        <details class="gl"><summary><b>Транзити и прогресии</b></summary><p>Транзитите са реалните позиции на планетите на избраната дата.</p><p>Вторичните прогресии използват ключа „ден за година“ (тропическа година 365,2422 дни). Асцендентът и МС се прогресират по Найбод (средното Слънце в ректасцензия) или със слънчевата дъга. Прогресивната лунна фаза следва осемте фази на Дейн Ръдиър, всяка от по 45°.</p><p>Периодът показва кога аспектът влиза в избрания орбис и кога излиза, както и дните, в които е точен. Планета, която се върне назад, минава няколко пъти през същото място; прекъсванията заради ретроградното движение се броят за един период и са отбелязани до датите.</p><p>При фигура, която съчетава външни и натални тела, поне един контакт е в избрания орбис, а останалите могат да са до два пъти по-широки.</p><p>Точно под колелото изберете период (от 10 минути до 1 година) и местете датата с „−“ и „+“; задържан бутон превърта непрекъснато, а на клавиатура работят ← и →.</p><p>Можете да изтеглите пълните данни към избраната дата и час като Excel или текст: позиции, скорости и деклинации на всички обекти в наталната, прогресивната и транзитната карта, домовете, неподвижните звезди, аспектите вътре в картите и между тях и фигурите.</p></details>
        <details class="gl"><summary><b>Подходящ момент</b></summary><p>Всеки четвърт час от избрания период получава точки за небето (предстоящите аспекти на Луната, фазата и знакът ѝ, Луна без курс, състоянието на планетите, които водят повода, затъмненията), за наталната карта (транзитите към важните ѝ точки, Луната и изгряващият градус в домовете ѝ) и за часа и мястото (планетите върху ъглите, управителят на Асцендента, домовете на повода, планетарните часове).</p><p>При двама души всяка карта получава свой резултат. По-слабият тежи 60%, а по-силният 40%. Часовете, които пречат на единия, губят още точки, затова ден, добър само за единия, слиза по-надолу в списъка.</p><p>„Мои дати“ в полето „Период“ сравнява само датите, които въведете, от една до осем, за всеки повод. Те се подреждат по най-добрия си час, а при една дата виждате как се различават часовете ѝ. Най-добрият час е момент, около който и съседните четвъртинки са силни, затова малко закъснение не променя много. Две дати с по-малко от 5 точки разлика са на практика равни.</p><p>В оценките 50 е обичайният дневен момент, а 100 е приблизително най-силният за годината. Поводите, планетите и домовете им и точките са съставени за приложението по традиционните правила; други астролози може да ги претеглят различно. Например Луна без курс сваля оценката във всеки знак, макар че Уилям Лили я смята за по-малко вредна в Телец, Рак, Стрелец и Риби.</p><p>При работните дни се пропускат официалните празници в България и федералните в САЩ; за другите страни се пропускат само съботите и неделите.</p><p>В PDF се събират до 8 дати: в началото са най-добрите три, а вие може да добавяте и махате дни и да изберете друг час.</p></details>
        <details class="gl"><summary><b>Карта на света</b></summary><p>Картата показва къде всяка планета е била точно на ъгъл в мига на раждането. На линията МС тя е минавала най-високо, на IC най-ниско, на линията на Асцендента е изгрявала, а на Десцендента е залязвала. Това се нарича астрокартография.</p><p>Гледа се истинското ѝ място в небето (ректасцензия и деклинация), затова при планета далеч от еклиптиката, най-често Плутон, линията може да минава настрани от мястото, където преместеното колело я поставя на ъгъла. Линиите са сверени със Swiss Ephemeris до 1 км.</p><p>Източниците дават различен обхват: от 250–300 км за най-силното действие до около 1100 км за най-далечното. Тук до 250 км е „много близо“, до 500 км „близо“, а до 1100 км влиянието отслабва плавно. На английски разстоянията са в мили, ако браузърът е американски или британски.</p><p>Четири минути разлика в часа местят всички линии с 1°, тоест с около 80 км на ширината на България. Параните са паралелите, на които две линии се пресичат, с допуск 1°.</p><p>Кои линии носят дадена тема и с каква тежест, е избрано тук по традиционните значения, затова подредбата на градовете е ориентир. В САЩ се сравняват около 150 града и най-напред излизат най-много по два от щат; за света и за Европа са най-много по два от държава.</p><p>Очертанията на държавите са от <a href="https://www.naturalearthdata.com/">Natural Earth</a>, а на щатите от Бюрото за преброяване на САЩ (обществено достояние).</p></details>
        <details class="gl"><summary><b>Доклад</b></summary><p>Докладът събира наталната карта и личната прогноза за една година. Наталната част следва избраните обекти. Прогнозата винаги включва транзитите на Юпитер, Сатурн, Уран, Нептун и Плутон, както и точните аспекти на Слънцето, Меркурий, Венера и Марс към десетте планети, Хирон, Възходящия възел, Асцендента и МС.</p><p>Завръщанията са отделно: когато Юпитер, Сатурн, Уран, Хирон или Възходящият възел отново е на наталното си място, прогнозата казва кое поред е завръщането, какво носи възрастта и в кой дом тръгва новият цикъл. Завръщанията на Слънцето, Луната, Меркурий, Венера и Марс са описани накратко, а таблица показва предишното и следващото завръщане за всяка по-бавна планета.</p><p>При прогресиите докладът описва всяко влизане на прогресивно тяло в нов знак и в нов натален дом: десетте планети, Хирон, Възходящия възел, а при известен час и Асцендента и МС. Таблица показва откога и докога е всяко тяло на мястото си. В края има кратък речник само с думите, които се срещат в доклада.</p><p>PDF файлът се прави в браузъра. Текстът в него може да се търси и копира, а съдържанието и номерата на страниците са връзки. На български листът е А4.</p></details>
      </div>
      <div><h2>Как се изчислява</h2>
        <details class="gl"><summary><b>Планети и точност</b></summary><p>Позициите на Слънцето, Луната и планетите се изчисляват с библиотеката <a href="https://github.com/cosinekitty/astronomy">Astronomy Engine</a> (геоцентрично, тропически зодиак, истинско равноденствие на датата). Спрямо Swiss Ephemeris разликата е под 0,01° за планетите и до 0,03° за Луната (след 2050 г. до 0,05°, защото забавянето на земното въртене се прогнозира различно).</p></details>
        <details class="gl"><summary><b>Астероиди, възли и други точки</b></summary><p>Хирон, Фолус, Ерида, Церера, Палада, Юнона и Веста се изчисляват от таблица с орбитални елементи за 1800–2200 г., направена от данни на Лабораторията за реактивно движение на НАСА: ефемеридите DE440 и SB441-N16 и базата Small-Body Database. Спрямо Swiss Ephemeris разликата е под 0,001°; при Фолус и Ерида стига до 0,02° преди 1900 г. и до 0,01° след това, защото по-новите им орбити са малко различни.</p><p>Средните лунни възли и средната Лилит (Черна луна) са по формулите на Meeus. Истинският възел и истинската (оскулираща) Лилит са от моментната орбита на Луната; истинската Лилит може да се различава от други програми с до около 0,2°. Вертексът е пресечната точка на първия вертикал с еклиптиката на запад.</p><p>При астероидите, кентаврите, Ерида и чувствителните точки орбисът е 60% от този на планетите.</p></details>
        <details class="gl"><summary><b>Арабски части</b></summary><p>Арабските части (жребии) пренасят разстоянието между две тела от Асцендента, затова искат точен час. Частта на щастието е Асц + Луна − Слънце при дневно раждане и Асц + Слънце − Луна при нощно; дневно е, когато Слънцето е над хоризонта.</p><p>Частите на духа, Ерос, необходимостта, смелостта, победата и Немезида са по Павел Александрийски. Частта на издигането мери от Слънцето до 19° Овен денем и от Луната до 3° Телец нощем. Частите на бащата, майката, братята и сестрите и децата също се обръщат нощем, а двете части на брака са по Доротей и не се обръщат.</p><p>Старите автори се разминават, най-вече за децата и брака; в <a href="#preferences">„Настройки“</a> може да изберете само дневната формула. Формулите на всички части са в изтеглените данни.</p></details>
        <details class="gl"><summary><b>Неподвижни звезди</b></summary><p>Неподвижните звезди са 49 ярки звезди и купове и центърът на Галактиката. Позициите отчитат прецесия, собствено движение, нутация и аберация и се различават от Swiss Ephemeris с до 6″. Координатите и собствените движения са от каталога „Хипаркос“ (ESA, 1997) чрез базата <a href="https://github.com/astronexus/HYG-Database">HYG</a>.</p><p>Гледат се само съвпади по дължина с обектите в картата и с четирите ъгъла, по подразбиране до 1°.</p><p>Природата на звездите е по „Тетрабиблос“ на Птолемей, а значенията им следват традицията. Бехенските са петнайсетте звезди от средновековните текстове, а царските са Алдебаран, Регул, Антарес и Фомалхаут.</p></details>
        <details class="gl"><summary><b>Домове</b></summary><p>По подразбиране домовете са по Плацидус. В <a href="#preferences">„Настройки“</a> можете да изберете още Кох, Региомонтан, Кампанус, Порфирий, Алкабиций, топоцентрична система, Равни домове или Цели знаци. Всички са сверени със Swiss Ephemeris. Близо до полюсите някои системи не дават 12 поредни дома и приложението преминава към Равни.</p></details>
        <details class="gl"><summary><b>Аспекти, орбиси и школи</b></summary><p>Школата определя кои аспекти се използват, с какви орбиси и кои планети управляват знаците. Тя важи за всички раздели и се записва в началото на изтеглените файлове. Готовите школи са отправна точка: различните автори дават различни орбиси, затова всяка стойност може да се промени.</p><p>При „Традиционна“ аспектът важи, когато отклонението е до половината от сбора на орбисите на двете планети. Старите автори не познават Уран, Нептун и Плутон, затова орбисът им от 5° е избран тук. Минорните аспекти тежат по-малко в подредбата.</p></details>
        <details class="gl"><summary><b>Градове и часови зони</b></summary><p>На български списъкът има 257 български и 432 чужди града, а на английски около 39 000 места. За друго място въведете координатите. Данните са от Уикиданни и <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</p><p>Часовата зона и лятното време се намират автоматично по координатите и по историята в базата IANA.</p></details>
        <details class="gl"><summary><b>Когато часовникът се мести</b></summary><p>Когато часовникът се върне назад, един час минава два пъти. Ако раждането е в него, под мястото се появява избор между двата еднакви часа; разликата е главно в Асцендента и домовете.</p><p>Час, прескочен при преместване напред, не е съществувал и формата го казва.</p></details>
      </div>
    </div>
  </section>
</main>
<footer>Natal Atlas · изчисленията се правят изцяло в браузъра, нищо не се изпраща навън.</footer>
<nav class="tabbar" aria-label="Основни раздели" data-nav><a href="#dates" data-g="when"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3Z" fill="currentColor"/></svg>Кога и&nbsp;къде</a><a href="#natal"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/></svg>Карта</a><a href="#compatibility"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.2" cy="12" r="5.7"/><circle cx="8.2" cy="12" r="1.3" fill="currentColor" stroke="none"/><path d="M15.6 6.3a5.7 5.7 0 1 1 0 11.4c2.1-3.6 2.1-7.8 0-11.4Z"/></svg>Съвместимост</a><a href="#transits"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 3a9 9 0 0 1 9 9M12 21a9 9 0 0 1-9-9"/><circle cx="18.4" cy="5.6" r="1.6" fill="currentColor" stroke="none"/><circle cx="5.6" cy="18.4" r="1.6" fill="currentColor" stroke="none"/></svg>Транзити</a><a href="#report"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>Доклад</a></nav>
`;document.body.innerHTML=a;document.documentElement.classList.remove("lbg");import("./main-C5BSG2LT.js");
