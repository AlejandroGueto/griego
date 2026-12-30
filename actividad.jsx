const { useState } = React;



      // ==========================================

      // 1. DATOS GLOBALES

      // ==========================================

      const textData = [

        { id: 1, text: "ὁ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Nom. Sing. Masc.", sintax: "Determinante" },

        { id: 2, text: "Κροῖσος", lemma: "Κροῖσος, -ου", morph: "Sustantivo, Nom. Sing. Masc.", sintax: "Núcleo del Sujeto" },

        { id: 3, text: ",", isPunct: true },

        { id: 4, text: "τῶν", lemma: "ὁ, ἡ, τό", morph: "Artículo, Genitivo, Plural, Masc.", sintax: "Determinante" },

        { id: 5, text: "Λυδῶν", lemma: "Λυδός, -οῦ", morph: "Sustantivo, Genitivo, Plural, Masc.", sintax: "Complemento del Nombre (de βασιλεύς)" },

        { id: 6, text: "βασιλεύς", lemma: "βασιλεύς, -έως", morph: "Sustantivo, Nom. Sing. Masc.", sintax: "Aposición (del sujeto)" },

        { id: 7, text: ",", isPunct: true },

        { id: 8, text: "τὸν", lemma: "ὁ, ἡ, τό", morph: "Artículo, Acusativo, Sing. Masc.", sintax: "Determinante" },

        { id: 9, text: "πλοῦτον", lemma: "πλοῦτος, -ου", morph: "Sustantivo, Acusativo, Sing. Masc.", sintax: "Complemento Directo (de ἐπιδείξας)" },

        { id: 10, text: "τῷ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Dativo, Sing. Masc.", sintax: "Determinante" },

        { id: 11, text: "Σόλωνι", lemma: "Σόλων, -ωνος", morph: "Sustantivo, Dativo, Sing. Masc.", sintax: "Complemento Indirecto" },

        { id: 12, text: "ἐπιδείξας", lemma: "ἐπιδείκνυμι", morph: "Participio Aoristo Activo, Nom. Sing. Masc.", sintax: "Núcleo del C. Predicativo / Sub. Adverbial" },

        { id: 13, text: ",", isPunct: true },

        { id: 14, text: "ἤρετο", lemma: "ἔρομαι", morph: "Verbo, 3ª Sing. Aoristo Indicativo Medio", sintax: "Núcleo del Predicado Principal" },

        { id: 15, text: "τίς", lemma: "τίς, τί", morph: "Pronombre Interrogativo, Nom. Sing. Masc.", sintax: "Sujeto (de ἐστιν)" },

        { id: 16, text: "ὀλβιώτατός", lemma: "ὄλβιος, -α, -ον", morph: "Adjetivo Superlativo, Nom. Sing. Masc.", sintax: "Atributo" },

        { id: 17, text: "ἐστιν", lemma: "εἰμί", morph: "Verbo, 3ª Sing. Presente Indicativo Activo", sintax: "Núcleo del Predicado Subordinado" },

        { id: 18, text: ".", isPunct: true },

        { id: 19, text: "ὁ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Nom. Sing. Masc.", sintax: "Determinante" },

        { id: 20, text: "δὲ", lemma: "δέ", morph: "Partícula coordinante", sintax: "Nexo" },

        { id: 21, text: "σοφὸς", lemma: "σοφός, -ή, -όν", morph: "Adjetivo sustantivado, Nom. Sing. Masc.", sintax: "Núcleo del Sujeto" },

        { id: 22, text: "ἀπεκρίνατο", lemma: "ἀποκρίνομαι", morph: "Verbo, 3ª Sing. Aoristo Indicativo Medio", sintax: "Núcleo del Predicado Principal" },

        { id: 23, text: "ὅτι", lemma: "ὅτι", morph: "Conjunción subordinante completiva", sintax: "Nexo" },

        { id: 24, text: "χρὴ", lemma: "χρή", morph: "Verbo impersonal, 3ª Sing. Presente", sintax: "Núcleo del Predicado (Sub. Completiva)" },

        { id: 25, text: "παντὸς", lemma: "πᾶς, πᾶσα, πᾶν", morph: "Adjetivo, Genitivo, Sing. Neutro", sintax: "Determinante" },

        { id: 26, text: "χρήματος", lemma: "χρῆμα, -ατος", morph: "Sustantivo, Genitivo, Sing. Neutro", sintax: "Complemento del Nombre (de τελευτήν)" },

        { id: 27, text: "σκοπέειν", lemma: "σκοπέω", morph: "Infinitivo Presente Activo", sintax: "Sujeto (de χρή)" },

        { id: 28, text: "τὴν", lemma: "ὁ, ἡ, τό", morph: "Artículo, Acusativo, Sing. Fem.", sintax: "Determinante" },

        { id: 29, text: "τελευτήν", lemma: "τελευτή, -ῆς", morph: "Sustantivo, Acusativo, Sing. Fem.", sintax: "Complemento Directo (de σκοπέειν)" },

        { id: 30, text: ".", isPunct: true },

        { id: 31, text: "ὕστερον", lemma: "ὕστερος, -α, -ον", morph: "Adverbio", sintax: "Complemento Circunstancial de Tiempo" },

        { id: 32, text: "δὲ", lemma: "δέ", morph: "Partícula coordinante", sintax: "Nexo" },

        { id: 33, text: ",", isPunct: true },

        { id: 34, text: "ὅτε", lemma: "ὅτε", morph: "Conjunción temporal", sintax: "Nexo" },

        { id: 35, text: "οἱ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Nom. Plural, Masc.", sintax: "Determinante" },

        { id: 36, text: "Πέρσαι", lemma: "Πέρσης, -ου", morph: "Sustantivo, Nom. Plural, Masc.", sintax: "Sujeto (Sub. Temporal)" },

        { id: 37, text: "ἐνίκησαν", lemma: "νικάω", morph: "Verbo, 3ª Plural Aoristo Indicativo Activo", sintax: "Núcleo del Predicado (Sub. Temporal)" },

        { id: 38, text: ",", isPunct: true },

        { id: 39, text: "ὁ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Nom. Sing. Masc.", sintax: "Determinante" },

        { id: 40, text: "Κροῖσος", lemma: "Κροῖσος, -ου", morph: "Sustantivo, Nom. Sing. Masc.", sintax: "Núcleo del Sujeto" },

        { id: 41, text: "ἐπὶ", lemma: "ἐπί", morph: "Preposición", sintax: "Enlace" },

        { id: 42, text: "τῆς", lemma: "ὁ, ἡ, τό", morph: "Artículo, Genitivo, Sing. Fem.", sintax: "Determinante" },

        { id: 43, text: "πυρᾶς", lemma: "πυρά, -ᾶς", morph: "Sustantivo, Genitivo, Sing. Fem.", sintax: "Término (CC de Lugar)" },

        { id: 44, text: "ἱστάμενος", lemma: "ἵστημι", morph: "Participio Presente Medio, Nom. Sing. Masc.", sintax: "Atributo / C. Predicativo" },

        { id: 45, text: "τοῦ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Genitivo, Sing. Masc.", sintax: "Determinante" },

        { id: 46, text: "Σόλωνος", lemma: "Σόλων, -ωνος", morph: "Sustantivo, Genitivo, Sing. Masc.", sintax: "C. Régimen (exigido por ἀνεμνήσθη)" },

        { id: 47, text: "ἀνεμνήσθη", lemma: "ἀναμιμνήσκω", morph: "Verbo, 3ª Sing. Aoristo Indicativo Pasivo (sentido medio)", sintax: "Núcleo Predicado Principal" },

        { id: 48, text: "καὶ", lemma: "καί", morph: "Conjunción copulativa", sintax: "Nexo" },

        { id: 49, text: "ἐβόησεν", lemma: "βοάω", morph: "Verbo, 3ª Sing. Aoristo Indicativo Activo", sintax: "Núcleo Predicado Principal 2" },

        { id: 50, text: ".", isPunct: true },

        { id: 51, text: "ὁ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Nom. Sing. Masc.", sintax: "Determinante" },

        { id: 52, text: "οὖν", lemma: "οὖν", morph: "Partícula ilativa", sintax: "Nexo extraoracional" },

        { id: 53, text: "Κῦρος", lemma: "Κῦρος, -ου", morph: "Sustantivo, Nom. Sing. Masc.", sintax: "Núcleo del Sujeto" },

        { id: 54, text: ",", isPunct: true },

        { id: 55, text: "τὴν", lemma: "ὁ, ἡ, τό", morph: "Artículo, Acusativo, Sing. Fem.", sintax: "Determinante" },

        { id: 56, text: "τοῦ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Genitivo, Sing. Masc.", sintax: "Determinante" },

        { id: 57, text: "ἀνδρὸς", lemma: "ἀνήρ, ἀνδρός", morph: "Sustantivo, Genitivo, Sing. Masc.", sintax: "Complemento del Nombre" },

        { id: 58, text: "σοφίαν", lemma: "σοφία, -ας", morph: "Sustantivo, Acusativo, Sing. Fem.", sintax: "Complemento Directo" },

        { id: 59, text: "μαθών", lemma: "μανθάνω", morph: "Participio Aoristo Activo, Nom. Sing. Masc.", sintax: "Núcleo C. Predicativo / Sub. Adverbial" },

        { id: 60, text: ",", isPunct: true },

        { id: 61, text: "ἔσβεσε", lemma: "σβέννυμι", morph: "Verbo, 3ª Sing. Aoristo Indicativo Activo", sintax: "Núcleo Predicado Principal 1" },

        { id: 62, text: "τὸ", lemma: "ὁ, ἡ, τό", morph: "Artículo, Acusativo, Sing. Neutro", sintax: "Determinante" },

        { id: 63, text: "πῦρ", lemma: "πῦρ, πυρός", morph: "Sustantivo, Acusativo, Sing. Neutro", sintax: "Complemento Directo" },

        { id: 64, text: "καὶ", lemma: "καί", morph: "Conjunción copulativa", sintax: "Nexo" },

        { id: 65, text: "τὸν", lemma: "ὁ, ἡ, τό", morph: "Artículo, Acusativo, Sing. Masc.", sintax: "Determinante" },

        { id: 66, text: "Κροῖσον", lemma: "Κροῖσος, -ου", morph: "Sustantivo, Acusativo, Sing. Masc.", sintax: "Complemento Directo" },

        { id: 67, text: "ἔσωσεν", lemma: "σῴζω", morph: "Verbo, 3ª Sing. Aoristo Indicativo Activo", sintax: "Núcleo Predicado Principal 2" },

        { id: 68, text: ".", isPunct: true },

      ];



      const quizData = [

        { q: "1. ¿A qué poeta se atribuyen la Ilíada y la Odisea?", options: ["Hesíodo", "Píndaro", "Homero", "Teócrito"], answer: 2,

          explanation: "Homero es el aedo legendario al que se atribuyen las epopeyas fundacionales de Grecia (siglo VIII a.C.). La Ilíada narra la cólera de Aquiles en Troya; la Odisea, el arduo regreso de Ulises.", curiosity: "La 'Cuestión Homérica' debate si Homero fue un autor real o el seudónimo de varias generaciones de poetas orales que cosieron canciones preexistentes." },

        { q: "2. ¿Qué autor escribió la 'Teogonía'?", options: ["Homero", "Hesíodo", "Calímaco", "Apolonio de Rodas"], answer: 1,

          explanation: "Hesíodo (siglo VII a.C.) estructuró la religión griega en la 'Teogonía' (origen de los dioses) y escribió 'Trabajos y Días', obra fundamental de la épica didáctica campesina.", curiosity: "A diferencia de la épica homérica (centrada en aristócratas y guerra), Hesíodo eleva a categoría poética el trabajo agrícola y la justicia social." },

        { q: "3. ¿Poetisa de Lesbos, principal representante de la lírica monódica?", options: ["Corina", "Praxila", "Ánite", "Safo"], answer: 3,

          explanation: "Safo compuso en dialecto eolio y su obra se vincula a la isla de Lesbos. Su poesía (lírica monódica, cantada por una sola voz) explora el amor, el deseo y el sufrimiento emocional de forma magistral.", curiosity: "Un epigrama atribuido a Platón la llama «la décima Musa». Pese a que su obra se perdió en gran parte, los fragmentos hallados en papiros egipcios siguen fascinando." },

        { q: "4. ¿En honor a qué dios se celebraban las Grandes Dionisias?", options: ["Apolo", "Zeus", "Dioniso", "Hermes"], answer: 2,

          explanation: "Las Grandes Dionisias eran festivales atenienses en honor a Dioniso (dios del vino y el éxtasis) que incluían coros de ditirambos y concursos de tragedia y comedia.", curiosity: "La palabra 'Tragedia' significa 'canto del macho cabrío', aludiendo a los sátiros que acompañaban al dios o al premio que se daba a los vencedores." },

        { q: "5. ¿Autor de 'Edipo Rey' y 'Antígona'?", options: ["Esquilo", "Sófocles", "Eurípides", "Aristófanes"], answer: 1,

          explanation: "Sófocles es la cima de la tragedia clásica. Sus obras exploran el enfrentamiento entre la ley humana y la divina (Antígona) y la inevitabilidad del destino (Edipo).", curiosity: "Sófocles introdujo al 'triagonista' (tercer actor), lo que dotó a las obras de un dinamismo y una complejidad psicológica nunca antes vistos." },

        { q: "6. ¿Máximo representante de la Comedia Antigua ('Lisístrata', 'Las nubes')?", options: ["Menandro", "Plauto", "Aristófanes", "Terencio"], answer: 2,

          explanation: "Aristófanes usaba la Comedia Antigua para atacar con sátira feroz a políticos (Cleón), guerras (Peloponeso) y filósofos (escribió 'Las Nubes' para burlarse de Sócrates).", curiosity: "En 'Lisístrata', las mujeres de toda Grecia acuerdan una huelga sexual hasta que los hombres firmen la paz, creando la primera gran comedia antibelicista." },

        { q: "7. ¿Padre de la historia, narró las Guerras Médicas?", options: ["Tucídides", "Jenofonte", "Plutarco", "Heródoto"], answer: 3,

          explanation: "Cicerón llamó a Heródoto 'Padre de la Historia'. Su obra narra el gigantesco choque entre griegos y persas, buscando preservar la memoria de las hazañas de ambos bandos.", curiosity: "Su método era la 'historiē' (pesquisa/investigación). Viajó por Egipto y Babilonia, mezclando historia con antropología, zoología y mitos locales." },

        { q: "8. ¿Autor de 'Historia de la Guerra del Peloponeso' (enfoque riguroso)?", options: ["Tucídides", "Jenofonte", "Polibio", "Heródoto"], answer: 0,

          explanation: "Tucídides fundó la historiografía científica. Narró la guerra entre Atenas y Esparta eliminando la intervención divina y buscando las causas reales (políticas y humanas).", curiosity: "Sobrevivió a la Peste de Atenas y la describió con tal precisión clínica que los médicos modernos la estudian para identificar el patógeno." },

        { q: "9. ¿Orador ateniense autor de las 'Filípicas'?", options: ["Lisias", "Isócrates", "Demóstenes", "Cicerón"], answer: 2,

          explanation: "Demóstenes fue el cumbre de la oratoria griega. Sus discursos más famosos ('Filípicas') intentaban alertar a Atenas del peligro imperialista de Filipo II de Macedonia.", curiosity: "Nació tartamudo. La leyenda dice que se curó ensayando con piedras en la boca, corriendo cuesta arriba y gritando para superar el ruido de las olas." },

        { q: "10. ¿A qué figura tradicional se atribuye un célebre corpus de fábulas griegas?", options: ["Esopo", "Fedro", "La Fontaine", "Píndaro"], answer: 0,

          explanation: "La tradición sitúa a Esopo en el siglo VI a. C. Muchos relatos transmitidos bajo su nombre ponen en boca de animales una lección sobre la conducta humana.", curiosity: "Hesíodo ya recoge la historia del halcón y el ruiseñor en Trabajos y días. La fábula es anterior a la época tradicional de Esopo." },

      ];



      // ==========================================

      // 2. COMPONENTES AUXILIARES (Colores)

      // ==========================================

      // W: Para Morfología Nominal (Raíz + Desinencia)

      const W = ({ r, e, t, extraClass = "" }) => (

        <span className={`greek-text ${extraClass}`}>

          <span className="text-emerald-400 font-bold">{r}</span>

          {t && <span className="text-blue-400 font-bold">{t}</span>}

          {e && <span className="text-amber-500 font-bold">{e}</span>}

        </span>

      );



      // V: Para Morfología Verbal (Aumento + Raíz + Caract + Voc Tem + Desinencia)

      const V = ({ a, r, c, t, e }) => (

        <span className="greek-text font-serif">

          {a && <span className="text-pink-400 font-bold">{a}</span>}

          <span className="text-emerald-400 font-bold">{r}</span>

          {c && <span className="text-purple-400 font-bold">{c}</span>}

          {t && <span className="text-blue-400 font-bold">{t}</span>}

          {e && <span className="text-amber-500 font-bold">{e}</span>}

        </span>

      );



      const N = ({ r, e }) => (

        <span className="font-serif greek-text">

          <span className="text-emerald-400 font-bold">{r}</span><span className="text-amber-500 font-bold">{e}</span>

        </span>

      );



      // ==========================================

      // 3. SECCIÓN 1: MORFOLOGÍA NOMINAL Y PRONOMINAL

      // ==========================================

      function MorfologiaNominal() {

        const [subTab, setSubTab] = useState('1decl');

        const tabs = [

          {id: '1decl', label: '1ª Declinación'},

          {id: '2decl', label: '2ª Declinación'},

          {id: '3decl', label: '3ª Declinación'},

          {id: 'adj', label: 'Adjetivos'},

          {id: 'pron', label: 'Pronombres'}

        ];



        return (

          <div className="space-y-8 animate-fade-in pb-10">

            <header className="border-b border-slate-800 pb-6">

              <h2 className="text-4xl font-black text-white mb-2">1. Morfología Nominal y Pronominal</h2>

              <p className="text-slate-400 text-lg font-light">Exploración exhaustiva de las declinaciones, adjetivos y pronombres griegos.</p>

            </header>



            <div className="flex flex-wrap gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800">

              {tabs.map(t => (

                <button key={t.id} onClick={() => setSubTab(t.id)} className={`px-5 py-2.5 rounded-lg font-bold tracking-wide transition-colors text-sm ${subTab === t.id ? 'bg-amber-500 text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>

                  {t.label}

                </button>

              ))}

            </div>



            {/* TEORÍA GENERAL MASIVA */}

            <div className="bg-slate-900/80 p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl mb-10 relative overflow-hidden">

              <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

              <h3 className="text-3xl font-black text-amber-500 mb-6 border-b border-slate-800 pb-4">Fundamentos de la Flexión Nominal</h3>

              <p className="text-slate-300 leading-relaxed mb-8 font-light text-lg">

                El griego antiguo es una lengua flexiva. Esto significa que las palabras (sustantivos, adjetivos y pronombres) no usan tantas preposiciones como el español, sino que <strong>alteran su terminación (desinencia)</strong> para indicar su función sintáctica en la oración. La parte invariable de la palabra se llama <em>raíz</em> o <em>tema</em>.

              </p>



              <div className="grid lg:grid-cols-2 gap-8 mb-8">

                <div className="bg-slate-950/80 p-8 rounded-3xl border border-slate-800 shadow-inner relative">

                  <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500 rounded-l-3xl"></div>

                  <h4 className="text-xl font-bold text-emerald-400 mb-4 flex items-center"><span className="text-2xl mr-3">🧭</span> Los 5 Casos y su Función</h4>

                  <p className="text-sm text-slate-400 mb-4">El caso es la forma que adopta la palabra para expresar su papel en la frase:</p>

                  <ul className="space-y-4 text-base text-slate-300 font-light">

                    <li className="flex flex-col"><strong className="text-emerald-300 uppercase tracking-widest text-xs mb-1">Nominativo (El actor)</strong> Sirve para el <em>Sujeto</em> y el <em>Atributo</em>. Nombra al que realiza la acción.</li>

                    <li className="flex flex-col"><strong className="text-emerald-300 uppercase tracking-widest text-xs mb-1">Vocativo (La llamada)</strong> Sirve para llamar la atención del oyente (apelación). Es independiente de la oración.</li>

                    <li className="flex flex-col"><strong className="text-emerald-300 uppercase tracking-widest text-xs mb-1">Acusativo (El límite)</strong> Expresa el <em>Complemento Directo</em> (lo que sufre la acción) y la <em>dirección</em> (con preposiciones).</li>

                    <li className="flex flex-col"><strong className="text-emerald-300 uppercase tracking-widest text-xs mb-1">Genitivo (El origen)</strong> Expresa el <em>Complemento del Nombre</em> (posesión, pertenencia, materia) y el punto de partida o separación.</li>

                    <li className="flex flex-col"><strong className="text-emerald-300 uppercase tracking-widest text-xs mb-1">Dativo (El receptor)</strong> Expresa el <em>Complemento Indirecto</em> (a quién beneficia el daño/provecho), el instrumento y el lugar.</li>

                  </ul>

                </div>



                <div className="space-y-8">

                  <div className="bg-slate-950/80 p-8 rounded-3xl border border-slate-800 shadow-inner relative">

                    <div className="absolute top-0 left-0 w-2 h-full bg-blue-500 rounded-l-3xl"></div>

                    <h4 className="text-xl font-bold text-blue-400 mb-3 flex items-center"><span className="text-2xl mr-3">⚧️</span> Género y Número</h4>

                    <p className="text-sm text-slate-300 font-light leading-relaxed">

                      El griego distingue tres géneros: <strong className="text-white">Masculino, Femenino y Neutro</strong>. El neutro representa realidades inanimadas, resultados de acciones o conceptos abstractos. Posee una regla de oro inviolable: <strong className="text-blue-300">Su Nominativo, Vocativo y Acusativo son siempre idénticos</strong> (y en plural siempre acaban en alfa <em>-α</em>).<br/><br/>

                      En cuanto al número, además de Singular y Plural, el griego conserva restos del antiquísimo <strong>Dual</strong>, usado para designar pares naturales (los dos ojos, las dos manos, dos caballos tirando de un carro).

                    </p>

                  </div>



                  <div className="bg-slate-950/80 p-8 rounded-3xl border border-slate-800 shadow-inner relative">

                    <div className="absolute top-0 left-0 w-2 h-full bg-purple-500 rounded-l-3xl"></div>

                    <h4 className="text-xl font-bold text-purple-400 mb-3 flex items-center"><span className="text-2xl mr-3">✨</span> Adjetivos y Pronombres</h4>

                    <p className="text-sm text-slate-300 font-light leading-relaxed">

                      <strong className="text-purple-300">Los Adjetivos</strong> son dependientes: deben concordar obligatoriamente en <em>género, número y caso</em> con el sustantivo al que determinan, adaptando su terminación a través de las tres declinaciones.<br/><br/>

                      <strong className="text-purple-300">Los Pronombres</strong> ("en lugar del nombre") estructuran el discurso. Los personales distinguen entre formas <em>tónicas</em> (usadas con preposiciones o para dar énfasis) y formas <em>átonas o enclíticas</em> (que se apoyan en la palabra anterior y sirven para un uso normal y fluido).

                    </p>

                  </div>

                </div>

              </div>

            </div>



            {/* PESTAÑAS (TABS) CONTENIDO */}



            {subTab === '1decl' && (

              <div className="space-y-10 animate-fade-in">

                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                  <h3 className="text-3xl font-bold text-amber-400 mb-4 border-b border-slate-800 pb-3">La 1ª Declinación (Temas en -α / -η)</h3>

                  <p className="text-base text-slate-300 mb-6 font-light leading-relaxed">

                    La primera declinación agrupa mayoritariamente a sustantivos <strong>femeninos</strong> y a un grupo menor de <strong>masculinos</strong>. Originalmente, todos los temas terminaban en alfa larga (ᾱ) o breve (ᾰ). Sin embargo, en el dialecto jónico-ático (el que estudiamos), la alfa larga original se transformó en <strong>eta (η)</strong>, excepto cuando iba precedida de las letras <strong>ρ, ε, ι (rho, épsilon, iota)</strong>, dando lugar a los tres subtipos de femeninos.

                  </p>



                  <h4 className="text-xl font-bold text-emerald-400 mb-4 mt-8">1. Femeninos (Pura, Mixta y Eta)</h4>

                  <div className="overflow-x-auto pb-4">

                    <table className="w-full text-center text-lg bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-400 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/80">

                          <th rowSpan="2" className="p-4 border-r border-slate-800">Caso</th>

                          <th colSpan="2" className="p-4 border-r border-slate-800">Alfa Pura (tras ρ,ε,ι)<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">ἡμέρα, -ας</span></th>

                          <th colSpan="2" className="p-4 border-r border-slate-800">Alfa Mixta (Genitivo en -ης)<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">δόξα, -ης</span></th>

                          <th colSpan="2" className="p-4">Eta<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">νίκη, -ης</span></th>

                        </tr>

                        <tr className="text-slate-500 text-[11px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3 border-r border-slate-800">Plural</th>

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3 border-r border-slate-800">Plural</th>

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200">

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Nom</td>

                          <td className="border-r border-slate-800/50"><W r="ἡμέρ" e="α"/></td><td className="border-r border-slate-800"><W r="ἡμέρ" e="αι"/></td>

                          <td className="border-r border-slate-800/50"><W r="δόξ" e="α"/></td><td className="border-r border-slate-800"><W r="δόξ" e="αι"/></td>

                          <td className="border-r border-slate-800/50"><W r="νίκ" e="η"/></td><td><W r="νίκ" e="αι"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Voc</td>

                          <td className="border-r border-slate-800/50"><W r="ἡμέρ" e="α"/></td><td className="border-r border-slate-800"><W r="ἡμέρ" e="αι"/></td>

                          <td className="border-r border-slate-800/50"><W r="δόξ" e="α"/></td><td className="border-r border-slate-800"><W r="δόξ" e="αι"/></td>

                          <td className="border-r border-slate-800/50"><W r="νίκ" e="η"/></td><td><W r="νίκ" e="αι"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Acu</td>

                          <td className="border-r border-slate-800/50"><W r="ἡμέρ" e="αν"/></td><td className="border-r border-slate-800"><W r="ἡμέρ" e="ας"/></td>

                          <td className="border-r border-slate-800/50"><W r="δόξ" e="αν"/></td><td className="border-r border-slate-800"><W r="δόξ" e="ας"/></td>

                          <td className="border-r border-slate-800/50"><W r="νίκ" e="ην"/></td><td><W r="νίκ" e="ας"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Gen</td>

                          <td className="border-r border-slate-800/50"><W r="ἡμέρ" e="ας"/></td><td className="border-r border-slate-800"><W r="ἡμερ" e="ῶν"/></td>

                          <td className="border-r border-slate-800/50"><W r="δόξ" e="ης"/></td><td className="border-r border-slate-800"><W r="δοξ" e="ῶν"/></td>

                          <td className="border-r border-slate-800/50"><W r="νίκ" e="ης"/></td><td><W r="νικ" e="ῶν"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Dat</td>

                          <td className="border-r border-slate-800/50"><W r="ἡμέρ" e="ᾳ"/></td><td className="border-r border-slate-800"><W r="ἡμέρ" e="αις"/></td>

                          <td className="border-r border-slate-800/50"><W r="δόξ" e="ῃ"/></td><td className="border-r border-slate-800"><W r="δόξ" e="αις"/></td>

                          <td className="border-r border-slate-800/50"><W r="νίκ" e="ῃ"/></td><td><W r="νίκ" e="αις"/></td>

                        </tr>

                      </tbody>

                    </table>

                  </div>



                  <h4 className="text-xl font-bold text-blue-400 mb-4 mt-10">2. Masculinos</h4>

                  <p className="text-sm text-slate-400 mb-4 font-light">Se diferencian de los femeninos porque su Nominativo Singular añade <strong>-ς</strong> y su Genitivo Singular roba la desinencia <strong>-ου</strong> de la 2ª declinación.</p>

                  <div className="overflow-x-auto pb-4">

                    <table className="w-full text-center text-lg bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-400 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/80">

                          <th rowSpan="2" className="p-4 border-r border-slate-800">Caso</th>

                          <th colSpan="2" className="p-4 border-r border-slate-800">Masculino Alfa<br/><span className="text-blue-400 font-serif lowercase font-bold text-base">νεανίας, -ου</span></th>

                          <th colSpan="2" className="p-4">Masculino Eta<br/><span className="text-blue-400 font-serif lowercase font-bold text-base">πολίτης, -ου</span></th>

                        </tr>

                        <tr className="text-slate-500 text-[11px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3 border-r border-slate-800">Plural</th>

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200">

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Nom</td>

                          <td className="border-r border-slate-800/50"><W r="νεανί" e="ας"/></td><td className="border-r border-slate-800"><W r="νεανί" e="αι"/></td>

                          <td className="border-r border-slate-800/50"><W r="πολίτ" e="ης"/></td><td><W r="πολῖτ" e="αι"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Voc</td>

                          <td className="border-r border-slate-800/50"><W r="νεανί" e="α"/></td><td className="border-r border-slate-800"><W r="νεανί" e="αι"/></td>

                          <td className="border-r border-slate-800/50"><W r="πολῖτ" e="α"/> / <W r="πολῖτ" e="η"/></td><td><W r="πολῖτ" e="αι"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Acu</td>

                          <td className="border-r border-slate-800/50"><W r="νεανί" e="αν"/></td><td className="border-r border-slate-800"><W r="νεανί" e="ας"/></td>

                          <td className="border-r border-slate-800/50"><W r="πολίτ" e="ην"/></td><td><W r="πολίτ" e="ας"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Gen</td>

                          <td className="border-r border-slate-800/50"><W r="νεανί" e="ου"/></td><td className="border-r border-slate-800"><W r="νεανι" e="ῶν"/></td>

                          <td className="border-r border-slate-800/50"><W r="πολίτ" e="ου"/></td><td><W r="πολιτ" e="ῶν"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Dat</td>

                          <td className="border-r border-slate-800/50"><W r="νεανί" e="ᾳ"/></td><td className="border-r border-slate-800"><W r="νεανί" e="αις"/></td>

                          <td className="border-r border-slate-800/50"><W r="πολίτ" e="ῃ"/></td><td><W r="πολίτ" e="αις"/></td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

                </div>

              </div>

            )}



            {subTab === '2decl' && (

              <div className="space-y-8 animate-fade-in">

                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                  <h3 className="text-3xl font-bold text-blue-400 mb-4 border-b border-slate-800 pb-3">La 2ª Declinación (Temas en -ο)</h3>

                  <div className="text-slate-300 mb-8 font-light leading-relaxed space-y-4">

                    <p>La segunda declinación (también llamada <em>temática</em>) se caracteriza porque la raíz termina en la vocal <strong>-ο-</strong> (que a veces alterna con -ε- en el vocativo). Agrupa a la gran mayoría de los <strong>sustantivos masculinos</strong>, a muchos <strong>neutros</strong>, y a un grupo selecto de <strong>femeninos</strong> (como nombres de islas, ciudades, continentes o árboles, ej. <em>ἡ νῆσος</em> "la isla").</p>



                    <div className="grid md:grid-cols-3 gap-6 mt-4">

                      <div className="bg-slate-950 p-5 rounded-2xl border-l-4 border-blue-500">

                        <strong className="text-white block mb-2">Regla del Neutro</strong>

                        <span className="text-sm">Todo sustantivo o adjetivo neutro tiene el Nominativo, Vocativo y Acusativo <strong>idénticos</strong>. En plural, estos tres casos siempre terminan en <strong>-α</strong>.</span>

                      </div>

                      <div className="bg-slate-950 p-5 rounded-2xl border-l-4 border-indigo-500">

                        <strong className="text-white block mb-2">Contractos</strong>

                        <span className="text-sm">Si la raíz termina en -ε u -ο (ej. <em>νό-ος</em>), estas vocales chocan con la desinencia y se contraen, creando formas como <strong>νοῦς</strong>.</span>

                      </div>

                      <div className="bg-slate-950 p-5 rounded-2xl border-l-4 border-purple-500">

                        <strong className="text-white block mb-2">Declinación Ática</strong>

                        <span className="text-sm">Un grupo reducido de palabras alargó su vocal temática de -ο a <strong>-ω</strong>, absorbiendo la vocal de la desinencia (ej. <em>νεώς</em> "templo").</span>

                      </div>

                    </div>

                  </div>



                  <div className="overflow-x-auto pb-4">

                    <table className="w-full text-center text-lg bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-400 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/80">

                          <th rowSpan="2" className="p-4 border-r border-slate-800">Caso</th>

                          <th colSpan="2" className="p-4 border-r border-slate-800">Masc / Fem<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">λόγος, -ου</span></th>

                          <th colSpan="2" className="p-4 border-r border-slate-800">Neutro<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">δῶρον, -ου</span></th>

                          <th colSpan="2" className="p-4">Contracto<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">νοῦς, νοῦ</span></th>

                        </tr>

                        <tr className="text-slate-500 text-[11px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3 border-r border-slate-800">Plural</th>

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3 border-r border-slate-800">Plural</th>

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200">

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Nom</td>

                          <td className="border-r border-slate-800/50"><W r="λόγ" e="ος"/></td><td className="border-r border-slate-800"><W r="λόγ" e="οι"/></td>

                          <td className="border-r border-slate-800/50"><W r="δῶρ" e="ον"/></td><td className="border-r border-slate-800"><W r="δῶρ" e="α"/></td>

                          <td className="border-r border-slate-800/50"><W r="νο" e="ῦς"/></td><td><W r="νο" e="ῖ"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Voc</td>

                          <td className="border-r border-slate-800/50"><W r="λόγ" e="ε"/></td><td className="border-r border-slate-800"><W r="λόγ" e="οι"/></td>

                          <td className="border-r border-slate-800/50"><W r="δῶρ" e="ον"/></td><td className="border-r border-slate-800"><W r="δῶρ" e="α"/></td>

                          <td className="border-r border-slate-800/50"><W r="νο" e="ῦ"/></td><td><W r="νο" e="ῖ"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Acu</td>

                          <td className="border-r border-slate-800/50"><W r="λόγ" e="ον"/></td><td className="border-r border-slate-800"><W r="λόγ" e="ους"/></td>

                          <td className="border-r border-slate-800/50"><W r="δῶρ" e="ον"/></td><td className="border-r border-slate-800"><W r="δῶρ" e="α"/></td>

                          <td className="border-r border-slate-800/50"><W r="νο" e="ῦν"/></td><td><W r="νο" e="ῦς"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Gen</td>

                          <td className="border-r border-slate-800/50"><W r="λόγ" e="ου"/></td><td className="border-r border-slate-800"><W r="λόγ" e="ων"/></td>

                          <td className="border-r border-slate-800/50"><W r="δώρ" e="ου"/></td><td className="border-r border-slate-800"><W r="δώρ" e="ων"/></td>

                          <td className="border-r border-slate-800/50"><W r="ν" e="οῦ"/></td><td><W r="ν" e="ῶν"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Dat</td>

                          <td className="border-r border-slate-800/50"><W r="λόγ" e="ῳ"/></td><td className="border-r border-slate-800"><W r="λόγ" e="οις"/></td>

                          <td className="border-r border-slate-800/50"><W r="δώρ" e="ῳ"/></td><td className="border-r border-slate-800"><W r="δώρ" e="οις"/></td>

                          <td className="border-r border-slate-800/50"><W r="ν" e="ῷ"/></td><td><W r="ν" e="οῖς"/></td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

                </div>

              </div>

            )}



            {subTab === '3decl' && (

              <div className="space-y-8 animate-fade-in">

                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                  <h3 className="text-3xl font-bold text-emerald-400 mb-6 border-b border-slate-800 pb-3">La 3ª Declinación (Atemática)</h3>



                  <div className="grid lg:grid-cols-2 gap-8 mb-10">

                    <div className="space-y-4 font-light text-slate-300">

                      <p>A diferencia de la 1ª y la 2ª, la tercera declinación no utiliza vocales temáticas; <strong>las desinencias se pegan directamente a la raíz de la palabra</strong>.</p>

                      <p>Esto provoca que, si la raíz termina en consonante (ej. oclusiva, nasal, silbante), se produzcan brutales <strong>choques fonéticos</strong> al añadir desinencias que empiezan por consonante, como la sigma del Nominativo Singular (-ς) o la del Dativo Plural (-σι).</p>

                      <ul className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm mt-4 space-y-2">

                        <li>Labial (π, β, φ) + ς ➡️ <strong>ψ</strong> (ej. Ἄραψ)</li>

                        <li>Velar (κ, γ, χ) + ς ➡️ <strong>ξ</strong> (ej. κόραξ)</li>

                        <li>Dental (τ, δ, θ) + ς ➡️ <strong>La dental cae</strong> (ej. ἐλπίδ-ς > ἐλπίς)</li>

                      </ul>

                    </div>



                    <div className="bg-slate-950 p-6 rounded-2xl border border-emerald-900/50 shadow-inner">

                      <h4 className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-4">Desinencias Generales (3ª Decl.)</h4>

                      <table className="w-full text-center text-sm font-sans bg-slate-900 rounded-xl overflow-hidden">

                        <thead>

                          <tr className="bg-slate-800 text-slate-300"><th className="p-2 border-r border-slate-700">Caso</th><th className="p-2 border-r border-slate-700">Masc / Fem</th><th className="p-2">Neutro</th></tr>

                        </thead>

                        <tbody className="divide-y divide-slate-700 text-slate-300">

                          <tr><td className="p-2 border-r border-slate-700 font-bold text-slate-400">Nom Sg</td><td className="p-2 border-r border-slate-700 text-emerald-300">-ς / alargamiento</td><td className="p-2 text-emerald-300">Raíz pura / -ς</td></tr>

                          <tr><td className="p-2 border-r border-slate-700 font-bold text-slate-400">Acu Sg</td><td className="p-2 border-r border-slate-700 text-emerald-300">-α / -ν</td><td className="p-2 text-emerald-300">Igual al Nom.</td></tr>

                          <tr><td className="p-2 border-r border-slate-700 font-bold text-slate-400">Gen Sg</td><td colSpan="2" className="p-2 text-emerald-300">-ος / -ως</td></tr>

                          <tr><td className="p-2 border-r border-slate-700 font-bold text-slate-400">Dat Sg</td><td colSpan="2" className="p-2 text-emerald-300">-ι</td></tr>

                          <tr className="bg-slate-800/30"><td className="p-2 border-r border-slate-700 font-bold text-slate-400">N/A Pl</td><td className="p-2 border-r border-slate-700 text-amber-400">-ες / -ας</td><td className="p-2 text-amber-400">-α</td></tr>

                          <tr className="bg-slate-800/30"><td className="p-2 border-r border-slate-700 font-bold text-slate-400">Gen Pl</td><td colSpan="2" className="p-2 text-amber-400">-ων</td></tr>

                          <tr className="bg-slate-800/30"><td className="p-2 border-r border-slate-700 font-bold text-slate-400">Dat Pl</td><td colSpan="2" className="p-2 text-amber-400">-σι (ν)</td></tr>

                        </tbody>

                      </table>

                    </div>

                  </div>



                  <h4 className="text-xl font-bold text-white mb-4 mt-8">Paradigmas Clásicos</h4>

                  <div className="overflow-x-auto pb-4">

                    <table className="w-full text-center text-lg bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-400 text-[10px] uppercase font-sans border-b border-slate-800 bg-slate-900/80 tracking-widest">

                          <th rowSpan="2" className="p-3 border-r border-slate-800 text-left">Caso</th>

                          <th colSpan="2" className="p-3 border-r border-slate-800">Velar<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">κόραξ</span></th>

                          <th colSpan="2" className="p-3 border-r border-slate-800">Dental<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">ἐλπίς</span></th>

                          <th colSpan="2" className="p-3 border-r border-slate-800">Nasal<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">ἀγών</span></th>

                          <th colSpan="2" className="p-3 border-r border-slate-800">Silb. Neutro<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">γένος</span></th>

                          <th colSpan="2" className="p-3 border-r border-slate-800">Vocal -ι<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">πόλις</span></th>

                          <th colSpan="2" className="p-3">Diptongo<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">βασιλεύς</span></th>

                        </tr>

                        <tr className="text-slate-500 text-[10px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-2 border-r border-slate-800">Sg</th><th className="p-2 border-r border-slate-800">Pl</th>

                          <th className="p-2 border-r border-slate-800">Sg</th><th className="p-2 border-r border-slate-800">Pl</th>

                          <th className="p-2 border-r border-slate-800">Sg</th><th className="p-2 border-r border-slate-800">Pl</th>

                          <th className="p-2 border-r border-slate-800">Sg</th><th className="p-2 border-r border-slate-800">Pl</th>

                          <th className="p-2 border-r border-slate-800">Sg</th><th className="p-2 border-r border-slate-800">Pl</th>

                          <th className="p-2 border-r border-slate-800">Sg</th><th className="p-2">Pl</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-3 text-slate-500 text-xs font-sans font-bold text-left uppercase border-r border-slate-800">Nom</td>

                          <td className="border-r border-slate-800/50"><W r="κόρα" e="ξ"/></td><td className="border-r border-slate-800"><W r="κόρακ" e="ες"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἐλπί" e="ς"/></td><td className="border-r border-slate-800"><W r="ἐλπίδ" e="ες"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἀγών" e=""/></td><td className="border-r border-slate-800"><W r="ἀγῶν" e="ες"/></td>

                          <td className="border-r border-slate-800/50"><W r="γένος" e=""/></td><td className="border-r border-slate-800"><W r="γέν" e="η"/></td>

                          <td className="border-r border-slate-800/50"><W r="πόλι" e="ς"/></td><td className="border-r border-slate-800"><W r="πόλε" e="ις"/></td>

                          <td className="border-r border-slate-800/50"><W r="βασιλε" e="ύς"/></td><td><W r="βασιλ" e="εῖς"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-3 text-slate-500 text-xs font-sans font-bold text-left uppercase border-r border-slate-800">Acu</td>

                          <td className="border-r border-slate-800/50"><W r="κόρακ" e="α"/></td><td className="border-r border-slate-800"><W r="κόρακ" e="ας"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἐλπίδ" e="α"/></td><td className="border-r border-slate-800"><W r="ἐλπίδ" e="ας"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἀγῶν" e="α"/></td><td className="border-r border-slate-800"><W r="ἀγῶν" e="ας"/></td>

                          <td className="border-r border-slate-800/50"><W r="γένος" e=""/></td><td className="border-r border-slate-800"><W r="γέν" e="η"/></td>

                          <td className="border-r border-slate-800/50"><W r="πόλι" e="ν"/></td><td className="border-r border-slate-800"><W r="πόλε" e="ις"/></td>

                          <td className="border-r border-slate-800/50"><W r="βασιλ" e="έα"/></td><td><W r="βασιλ" e="έας"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-3 text-slate-500 text-xs font-sans font-bold text-left uppercase border-r border-slate-800">Gen</td>

                          <td className="border-r border-slate-800/50"><W r="κόρακ" e="ος"/></td><td className="border-r border-slate-800"><W r="κοράκ" e="ων"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἐλπίδ" e="ος"/></td><td className="border-r border-slate-800"><W r="ἐλπίδ" e="ων"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἀγῶν" e="ος"/></td><td className="border-r border-slate-800"><W r="ἀγών" e="ων"/></td>

                          <td className="border-r border-slate-800/50"><W r="γέν" e="ους"/></td><td className="border-r border-slate-800"><W r="γεν" e="ῶν"/></td>

                          <td className="border-r border-slate-800/50"><W r="πόλε" e="ως"/></td><td className="border-r border-slate-800"><W r="πόλε" e="ων"/></td>

                          <td className="border-r border-slate-800/50"><W r="βασιλ" e="έως"/></td><td><W r="βασιλ" e="έων"/></td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-3 text-slate-500 text-xs font-sans font-bold text-left uppercase border-r border-slate-800">Dat</td>

                          <td className="border-r border-slate-800/50"><W r="κόρακ" e="ι"/></td><td className="border-r border-slate-800"><W r="κόρα" e="ξι"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἐλπίδ" e="ι"/></td><td className="border-r border-slate-800"><W r="ἐλπί" e="σι"/></td>

                          <td className="border-r border-slate-800/50"><W r="ἀγῶν" e="ι"/></td><td className="border-r border-slate-800"><W r="ἀγῶ" e="σι"/></td>

                          <td className="border-r border-slate-800/50"><W r="γένε" e="ι"/></td><td className="border-r border-slate-800"><W r="γένε" e="σι"/></td>

                          <td className="border-r border-slate-800/50"><W r="πόλε" e="ι"/></td><td className="border-r border-slate-800"><W r="πόλε" e="σι"/></td>

                          <td className="border-r border-slate-800/50"><W r="βασιλ" e="εῖ"/></td><td><W r="βασιλε" e="ῦσι"/></td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

                </div>

              </div>

            )}



            {subTab === 'adj' && (

              <div className="space-y-10 animate-fade-in">

                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl">

                  <h3 className="text-3xl font-bold text-indigo-400 mb-4 border-b border-slate-800 pb-3">Sintaxis y Clases de Adjetivos</h3>

                  <p className="text-base text-slate-300 font-light leading-relaxed mb-6">

                    Los adjetivos no tienen declinación propia. "Piden prestadas" las terminaciones de los sustantivos (1ª, 2ª y 3ª) para concordar en <strong>género, número y caso</strong>. Dependiendo de qué declinaciones mezclen, se dividen en dos clases.

                  </p>



                  <div className="grid lg:grid-cols-2 gap-8 mt-10">

                    <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-inner relative overflow-hidden">

                      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/20 rounded-full blur-[40px]"></div>

                      <h4 className="text-xl font-bold text-indigo-300 mb-4 border-b border-slate-800 pb-2">Clase 1 (Declinación 2ª y 1ª)</h4>

                      <div className="space-y-6">

                        <div>

                          <p className="text-white font-bold mb-2 text-sm uppercase tracking-widest">3 Terminaciones (2-1-2)</p>

                          <p className="text-sm text-slate-400 mb-4 font-light">Masc y Neutro por la 2ª, Fem por la 1ª.</p>

                          <div className="font-serif text-2xl flex justify-between text-slate-200">

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Masc</span><W r="δίκαι" e="ος"/></span>

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Fem</span><W r="δικαί" e="α"/></span>

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Neu</span><W r="δίκαι" e="ον"/></span>

                          </div>

                        </div>

                        <div className="pt-4 border-t border-slate-800/50">

                          <p className="text-white font-bold mb-2 text-sm uppercase tracking-widest">2 Terminaciones (2-2)</p>

                          <p className="text-sm text-slate-400 mb-4 font-light">Compuestos. Masc/Fem comparten forma.</p>

                          <div className="font-serif text-2xl flex justify-around text-slate-200">

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Masc/Fem</span><W r="ἄλογ" e="ος"/></span>

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Neutro</span><W r="ἄλογ" e="ον"/></span>

                          </div>

                        </div>

                      </div>

                    </div>



                    <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-inner relative overflow-hidden">

                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/20 rounded-full blur-[40px]"></div>

                      <h4 className="text-xl font-bold text-emerald-300 mb-4 border-b border-slate-800 pb-2">Clase 2 (Declinación 3ª)</h4>

                      <div className="space-y-6">

                        <div>

                          <p className="text-white font-bold mb-2 text-sm uppercase tracking-widest">3 Terminaciones (3-1-3)</p>

                          <p className="text-sm text-slate-400 mb-4 font-light">M/N por la 3ª (atemática), Fem por la 1ª mixta.</p>

                          <div className="font-serif text-2xl flex justify-between text-slate-200">

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Masc</span><W r="πᾶς" e=""/></span>

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Fem</span><W r="πᾶσ" e="α"/></span>

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Neu</span><W r="πᾶν" e=""/></span>

                          </div>

                        </div>

                        <div className="pt-4 border-t border-slate-800/50">

                          <p className="text-white font-bold mb-2 text-sm uppercase tracking-widest">2 Terminaciones (3-3)</p>

                          <p className="text-sm text-slate-400 mb-4 font-light">Temas en silbante o nasal (todo por la 3ª).</p>

                          <div className="font-serif text-2xl flex justify-around text-slate-200">

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Masc/Fem</span><W r="ἀληθ" e="ής"/></span>

                            <span className="flex flex-col items-center"><span className="text-xs font-sans text-slate-500 uppercase tracking-widest mb-2">Neutro</span><W r="ἀληθ" e="ές"/></span>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            )}



            {subTab === 'pron' && (

              <div className="space-y-10 animate-fade-in">



                {/* PERSONALES LADO A LADO */}

                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                  <h3 className="text-3xl font-bold text-blue-400 mb-4 border-b border-slate-800 pb-3">Pronombres Personales</h3>

                  <p className="text-slate-300 font-light mb-6">Tienen formas tónicas (con acento, usadas para dar énfasis o tras preposición) y átonas/enclíticas (usadas en contextos normales, apoyando su acento en la palabra anterior).</p>

                  <div className="overflow-x-auto pb-4">

                    <table className="w-full text-center text-lg bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-400 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/80">

                          <th rowSpan="2" className="p-4 border-r border-slate-800">Caso</th>

                          <th colSpan="2" className="p-4 border-r border-slate-800">1ª Persona<br/><span className="text-blue-400 font-serif lowercase font-bold text-base">Yo / Nosotros</span></th>

                          <th colSpan="2" className="p-4">2ª Persona<br/><span className="text-emerald-400 font-serif lowercase font-bold text-base">Tú / Vosotros</span></th>

                        </tr>

                        <tr className="text-slate-500 text-[11px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3 border-r border-slate-800">Plural</th>

                          <th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Nom</td>

                          <td className="border-r border-slate-800/50">ἐγώ</td><td className="border-r border-slate-800">ἡμεῖς</td>

                          <td className="border-r border-slate-800/50">σύ</td><td>ὑμεῖς</td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Acu</td>

                          <td className="border-r border-slate-800/50">ἐμέ / με</td><td className="border-r border-slate-800">ἡμᾶς</td>

                          <td className="border-r border-slate-800/50">σέ / σε</td><td>ὑμᾶς</td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Gen</td>

                          <td className="border-r border-slate-800/50">ἐμοῦ / μου</td><td className="border-r border-slate-800">ἡμῶν</td>

                          <td className="border-r border-slate-800/50">σοῦ / σου</td><td>ὑμῶν</td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Dat</td>

                          <td className="border-r border-slate-800/50">ἐμοί / μοι</td><td className="border-r border-slate-800">ἡμῖν</td>

                          <td className="border-r border-slate-800/50">σοί / σοι</td><td>ὑμῖν</td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

                </div>



                {/* DEMOSTRATIVOS LADO A LADO */}

                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                  <h3 className="text-3xl font-bold text-amber-500 mb-4 border-b border-slate-800 pb-3">Pronombres Demostrativos</h3>

                  <p className="text-slate-300 font-light mb-6">Indican la distancia temporal o espacial. <strong>ὅδε</strong> (éste, muy cerca), <strong>οὗτος</strong> (ése, distancia media) y <strong>ἐκεῖνος</strong> (aquél, lejanía). Aquí tienes la declinación completa de οὗτος (complejo por la alternancia de su raíz ου-/αυ- y el uso de espíritu áspero en el Nom. Masc y Fem):</p>

                  <div className="overflow-x-auto pb-4">

                    <table className="w-full text-center text-lg bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-400 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/80">

                          <th rowSpan="2" className="p-4 border-r border-slate-800">Caso</th>

                          <th colSpan="3" className="p-4 border-r border-slate-800">Singular</th>

                          <th colSpan="3" className="p-4">Plural</th>

                        </tr>

                        <tr className="text-slate-500 text-[11px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Masc</th><th className="p-3 border-r border-slate-800">Fem</th><th className="p-3 border-r border-slate-800">Neutro</th>

                          <th className="p-3 border-r border-slate-800">Masc</th><th className="p-3 border-r border-slate-800">Fem</th><th className="p-3">Neutro</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Nom</td>

                          <td className="border-r border-slate-800/50">οὗτος</td><td className="border-r border-slate-800/50">αὕτη</td><td className="border-r border-slate-800">τοῦτο</td>

                          <td className="border-r border-slate-800/50">οὗτοι</td><td className="border-r border-slate-800/50">αὗται</td><td>ταῦτα</td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Acu</td>

                          <td className="border-r border-slate-800/50">τοῦτον</td><td className="border-r border-slate-800/50">ταύτην</td><td className="border-r border-slate-800">τοῦτο</td>

                          <td className="border-r border-slate-800/50">τούτους</td><td className="border-r border-slate-800/50">ταύτας</td><td>ταῦτα</td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Gen</td>

                          <td className="border-r border-slate-800/50">τούτου</td><td className="border-r border-slate-800/50">ταύτης</td><td className="border-r border-slate-800">τούτου</td>

                          <td className="border-r border-slate-800/50">τούτων</td><td className="border-r border-slate-800/50">τούτων</td><td>τούτων</td>

                        </tr>

                        <tr className="hover:bg-slate-900/50">

                          <td className="p-4 text-slate-500 text-sm font-sans font-bold uppercase border-r border-slate-800">Dat</td>

                          <td className="border-r border-slate-800/50">τούτῳ</td><td className="border-r border-slate-800/50">ταύτῃ</td><td className="border-r border-slate-800">τούτῳ</td>

                          <td className="border-r border-slate-800/50">τούτοις</td><td className="border-r border-slate-800/50">ταύταις</td><td>τούτοις</td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

                </div>



                <div className="grid lg:grid-cols-2 gap-8">

                  {/* RELATIVOS E INTERROGATIVOS LADO A LADO */}

                  <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                    <h3 className="text-2xl font-bold text-purple-400 mb-4 border-b border-slate-800 pb-3">Pronombre Relativo (ὅς, ἥ, ὅ)</h3>

                    <p className="text-slate-300 font-light mb-6 text-sm">Se declina exactamente igual que un adjetivo de tres terminaciones (tipo 2-1-2), pero con <strong>espíritu áspero y acento</strong> en todas sus formas. Conecta oraciones de relativo ("la ciudad <em>la cual</em> vi").</p>

                    <table className="w-full text-center text-lg bg-slate-950 rounded-xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-500 text-[10px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Caso</th><th className="p-3 border-r border-slate-800">Masc</th><th className="p-3 border-r border-slate-800">Fem</th><th className="p-3">Neutro</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">N Sg</td><td className="border-r border-slate-800/50">ὅς</td><td className="border-r border-slate-800/50">ἥ</td><td>ὅ</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">A Sg</td><td className="border-r border-slate-800/50">ὅν</td><td className="border-r border-slate-800/50">ἥν</td><td>ὅ</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">G Sg</td><td className="border-r border-slate-800/50">οὗ</td><td className="border-r border-slate-800/50">ἧς</td><td>οὗ</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">D Sg</td><td className="border-r border-slate-800/50">ᾧ</td><td className="border-r border-slate-800/50">ᾗ</td><td>ᾧ</td></tr>

                      </tbody>

                    </table>

                  </div>



                  <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                    <h3 className="text-2xl font-bold text-pink-400 mb-4 border-b border-slate-800 pb-3">Interrogativo (τίς, τί)</h3>

                    <p className="text-slate-300 font-light mb-6 text-sm">Se declina por la 3ª declinación (tema en -ν). El indefinido es idéntico pero <strong>enclítico</strong> (sin acento propio). El interrogativo siempre lleva <strong>acento agudo</strong> y nunca recae en la última sílaba en griego.</p>

                    <table className="w-full text-center text-lg bg-slate-950 rounded-xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-500 text-[10px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Caso</th><th className="p-3 border-r border-slate-800">M/F Sg</th><th className="p-3 border-r border-slate-800">Neu Sg</th><th className="p-3 border-r border-slate-800">M/F Pl</th><th className="p-3">Neu Pl</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">Nom</td><td className="border-r border-slate-800/50">τίς</td><td className="border-r border-slate-800/50">τί</td><td className="border-r border-slate-800/50">τίνες</td><td>τίνα</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">Acu</td><td className="border-r border-slate-800/50">τίνα</td><td className="border-r border-slate-800/50">τί</td><td className="border-r border-slate-800/50">τίνας</td><td>τίνα</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">Gen</td><td colSpan="2" className="border-r border-slate-800/50">τίνος / τοῦ</td><td colSpan="2">τίνων</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">Dat</td><td colSpan="2" className="border-r border-slate-800/50">τίνι / τῷ</td><td colSpan="2">τίσι(ν)</td></tr>

                      </tbody>

                    </table>

                  </div>

                </div>



                <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl">

                  <h3 className="text-2xl font-bold text-amber-500 mb-6 border-b border-slate-800 pb-3">Posesivos</h3>

                  <p className="text-base text-slate-300 mb-5 font-light">Funcionan y se declinan exactamente como adjetivos de 3 terminaciones (clase 1):</p>

                  <ul className="space-y-3 text-xl font-serif text-slate-200 bg-slate-950 p-6 rounded-2xl border border-slate-800">

                    <li className="flex flex-col"><span className="font-sans text-xs text-slate-500 uppercase tracking-widest mb-1">1ª Sg (Mío)</span> ἐμός, ἐμή, ἐμόν</li>

                    <li className="flex flex-col"><span className="font-sans text-xs text-slate-500 uppercase tracking-widest mb-1">2ª Sg (Tuyo)</span> σός, σή, σόν</li>

                    <li className="flex flex-col"><span className="font-sans text-xs text-slate-500 uppercase tracking-widest mb-1">1ª Pl (Nuestro)</span> ἡμέτερος, -α, -ον</li>

                    <li className="flex flex-col"><span className="font-sans text-xs text-slate-500 uppercase tracking-widest mb-1">2ª Pl (Vuestro)</span> ὑμέτερος, -α, -ον</li>

                  </ul>

                </div>

              </div>

            )}

            </div>
          );
        }

        // ==========================================
        // 4. PREGUNTA 2: ANÁLISIS PROFUNDO
        // ==========================================
        function Pregunta2() {
          return (
            <div className="space-y-10 animate-fade-in pb-10">
<header className="border-b border-slate-800 pb-6 flex flex-col md:flex-row justify-between md:items-end gap-6">

              <div>

                <h2 className="text-4xl font-black text-white mb-2">2. Análisis Morfológico Profundo</h2>

                <p className="text-slate-400 text-lg font-light">Declinación pormenorizada con disección del lexema y morfema.</p>

              </div>

              <div className="bg-slate-900/90 flex space-x-6 px-6 py-4 rounded-2xl border border-slate-700 shadow-xl">

                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold flex items-center">Leyenda:</span>

                <span className="text-base text-emerald-400 font-bold flex items-center"><div className="w-3 h-3 rounded-full bg-emerald-400 mr-2 shadow-[0_0_8px_#34d399]"></div>Raíz</span>

                <span className="text-base text-amber-500 font-bold flex items-center"><div className="w-3 h-3 rounded-full bg-amber-500 mr-2 shadow-[0_0_8px_#f59e0b]"></div>Desinencia</span>

              </div>

            </header>



            {/* PALABRA 1 */}

            <div className="bg-slate-900/50 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden relative">

              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>



              <div className="p-10 border-b border-slate-800/80">

                <h3 className="text-3xl font-serif font-bold text-white mb-6 flex flex-wrap items-center gap-4">

                  <span className="bg-slate-950 px-6 py-3 rounded-2xl border border-slate-800"><W r="πολ" e="-ύς" />, <W r="πολλ" e="-ή" />, <W r="πολ" e="-ύ" /></span>

                  <span className="text-slate-500 font-sans text-3xl font-light">+</span>

                  <span className="bg-slate-950 px-6 py-3 rounded-2xl border border-slate-800"><W r="ἄργυρ" e="-ος, -ου" /> <span className="text-lg text-slate-500 font-sans ml-2 tracking-widest uppercase">(Masc)</span></span>

                </h3>

                <div className="grid md:grid-cols-2 gap-8">

                  <div className="bg-blue-950/20 border border-blue-900/40 p-6 rounded-2xl border-l-[6px] border-l-blue-500">

                    <h4 className="text-blue-400 font-black mb-2 text-sm uppercase tracking-widest">Concordancia</h4>

                    <p className="text-slate-300 text-base font-light">El adjetivo <strong>πολύς</strong> concuerda en género (masculino), número y caso con el sustantivo de la 2ª declinación <strong>ἄργυρος</strong> (plata).</p>

                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-900/40 p-6 rounded-2xl border-l-[6px] border-l-emerald-500">

                    <h4 className="text-emerald-400 font-black mb-2 text-sm uppercase tracking-widest">Anomalía Fonética</h4>

                    <p className="text-slate-300 text-base font-light">Utiliza raíz breve <strong className="text-emerald-400 bg-emerald-900/30 px-2 rounded">πολ-</strong> (Nom/Acu/Voc singular masc y neutro) y raíz extensa <strong className="text-emerald-400 bg-emerald-900/30 px-2 rounded">πολλ-</strong> para el resto.</p>

                  </div>

                </div>

              </div>



              <div className="overflow-x-auto p-8 bg-slate-950/30">

                <table className="w-full text-center border-collapse text-2xl">

                  <thead>

                    <tr className="border-b-2 border-slate-800">

                      <th className="p-5 text-left font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Caso</th>

                      <th className="p-5 font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Singular</th>

                      <th className="p-5 font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Plural</th>

                    </tr>

                  </thead>

                  <tbody className="text-slate-200 font-serif divide-y divide-slate-800/30">

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">NOM</td><td className="bg-slate-900/10"><W r="πολ" e="ὺς" extraClass="mr-3"/> <W r="ἄργυρ" e="ος" /></td><td className="bg-slate-900/10"><W r="πολλ" e="οὶ" extraClass="mr-3"/> <W r="ἄργυρ" e="οι" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">VOC</td><td className="bg-slate-900/10"><W r="πολ" e="ὺ" extraClass="mr-3"/> <W r="ἄργυρ" e="ε" /></td><td className="bg-slate-900/10"><W r="πολλ" e="οὶ" extraClass="mr-3"/> <W r="ἄργυρ" e="οι" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">ACU</td><td className="bg-slate-900/10"><W r="πολ" e="ὺν" extraClass="mr-3"/> <W r="ἄργυρ" e="ον" /></td><td className="bg-slate-900/10"><W r="πολλ" e="οὺς" extraClass="mr-3"/> <W r="ἀργύρ" e="ους" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">GEN</td><td className="bg-slate-900/10"><W r="πολλ" e="οῦ" extraClass="mr-3"/> <W r="ἀργύρ" e="ου" /></td><td className="bg-slate-900/10"><W r="πολλ" e="ῶν" extraClass="mr-3"/> <W r="ἀργύρ" e="ων" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">DAT</td><td className="bg-slate-900/10 rounded-bl-xl"><W r="πολλ" e="ῷ" extraClass="mr-3"/> <W r="ἀργύρ" e="ῳ" /></td><td className="bg-slate-900/10 rounded-br-xl"><W r="πολλ" e="οῖς" extraClass="mr-3"/> <W r="ἀργύρ" e="οις" /></td></tr>

                  </tbody>

                </table>

              </div>

            </div>



            {/* PALABRA 2 */}

            <div className="bg-slate-900/50 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden relative">

              <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]"></div>



              <div className="p-10 border-b border-slate-800/80">

                <h3 className="text-3xl font-serif font-bold text-white mb-6 bg-slate-950 px-6 py-3 rounded-2xl border border-slate-800 inline-block">

                  <W r="βασιλε" e="-ύς" />, <W r="βασιλ" e="-έως" /> <span className="text-lg text-slate-500 font-sans ml-3 tracking-widest uppercase">(Masc)</span>

                </h3>

                <div className="bg-purple-950/20 border border-purple-900/40 p-6 rounded-2xl border-l-[6px] border-l-purple-500">

                  <h4 className="text-purple-400 font-black mb-2 text-sm uppercase tracking-widest">Tercera Declinación (Diptongo -ευ)</h4>

                  <p className="text-slate-300 text-base font-light">

                    La ípsilon (<em>-υ-</em>) proviene de la digamma (<em>*w</em>), que cayó ante desinencias vocálicas. El Genitivo sufre <strong>metátesis de cantidad</strong> (las vocales intercambian su duración: *βασιλῆος &gt; βασιλέως).

                  </p>

                </div>

              </div>



              <div className="overflow-x-auto p-8 bg-slate-950/30">

                <table className="w-full text-center border-collapse text-2xl">

                  <thead>

                    <tr className="border-b-2 border-slate-800">

                      <th className="p-5 text-left font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Caso</th>

                      <th className="p-5 font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Singular</th>

                      <th className="p-5 font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Plural</th>

                    </tr>

                  </thead>

                  <tbody className="text-slate-200 font-serif divide-y divide-slate-800/30">

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">NOM</td><td className="bg-slate-900/10"><W r="βασιλε" e="ύς" /></td><td className="bg-slate-900/10"><W r="βασιλ" e="εῖς" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">VOC</td><td className="bg-slate-900/10"><W r="βασιλε" e="ῦ" /></td><td className="bg-slate-900/10"><W r="βασιλ" e="εῖς" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">ACU</td><td className="bg-slate-900/10"><W r="βασιλ" e="έα" /></td><td className="bg-slate-900/10"><W r="βασιλ" e="έας" /> <span className="text-slate-600 text-xl mx-2 font-sans italic">o</span> <W r="βασιλ" e="εῖς" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">GEN</td><td className="bg-slate-900/10"><W r="βασιλ" e="έως" /></td><td className="bg-slate-900/10"><W r="βασιλ" e="έων" /></td></tr>

                    <tr className="hover:bg-slate-800/30"><td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase">DAT</td><td className="bg-slate-900/10 rounded-bl-xl"><W r="βασιλ" e="εῖ" /></td><td className="bg-slate-900/10 rounded-br-xl"><W r="βασιλ" e="εῦσι" /><span className="text-slate-600 font-sans text-lg">(ν)</span></td></tr>

                  </tbody>

                </table>

              </div>

            </div>



            {/* PALABRA 3 */}

            <div className="bg-slate-900/50 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden relative">

              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"></div>



              <div className="p-10 border-b border-slate-800/80">

                <h3 className="text-3xl font-serif font-bold text-white mb-6 bg-slate-950 px-6 py-3 rounded-2xl border border-slate-800 inline-block text-amber-500">

                  πᾶς, πᾶσα, πᾶν <span className="text-lg text-slate-500 font-sans ml-3 tracking-widest uppercase">(Todo, Cada)</span>

                </h3>

                <div className="bg-emerald-950/20 border border-emerald-900/40 p-6 rounded-2xl border-l-[6px] border-l-emerald-500">

                  <h4 className="text-emerald-400 font-black mb-2 text-sm uppercase tracking-widest">Adjetivo de 3 Terminaciones (Tema -ντ)</h4>

                  <p className="text-slate-300 text-base font-light">

                    Raíz original <strong className="text-emerald-400 bg-emerald-900/30 px-2 rounded">*παντ-ς</strong>. Ante la sigma, la τ cae y la ν desaparece provocando <strong>alargamiento compensatorio</strong> de la alfa (*παν-ς &gt; πᾶς). El femenino va por la 1ª mixta.

                  </p>

                </div>

              </div>



              <div className="overflow-x-auto p-8 bg-slate-950/30">

                <table className="w-full text-center border-collapse text-2xl">

                  <thead>

                    <tr>

                      <th rowSpan="2" className="p-4 border-b-2 border-r border-slate-800 text-left font-sans text-sm uppercase tracking-widest text-slate-500 font-black">Caso</th>

                      <th colSpan="3" className="p-4 border-b-2 border-r border-slate-800 bg-slate-900/30 font-sans text-base uppercase tracking-widest text-slate-400 font-black rounded-tl-xl">Singular</th>

                      <th colSpan="3" className="p-4 border-b-2 border-slate-800 bg-slate-900/30 font-sans text-base uppercase tracking-widest text-slate-400 font-black rounded-tr-xl">Plural</th>

                    </tr>

                    <tr className="bg-slate-900/10">

                      <th className="p-3 border-b border-r border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">Masc</th>

                      <th className="p-3 border-b border-r border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">Fem</th>

                      <th className="p-3 border-b border-r border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">Neu</th>

                      <th className="p-3 border-b border-r border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">Masc</th>

                      <th className="p-3 border-b border-r border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">Fem</th>

                      <th className="p-3 border-b border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">Neu</th>

                    </tr>

                  </thead>

                  <tbody className="text-slate-200 font-serif divide-y divide-slate-800/30">

                    <tr className="hover:bg-slate-800/30">

                      <td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase border-r border-slate-800">Nom/Voc</td>

                      <td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πᾶ" e="ς" /></td><td className="p-5 border-r border-slate-800"><W r="πᾶσ" e="α" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πᾶν" e="" /></td>

                      <td className="p-5 border-r border-slate-800"><W r="πάντ" e="ες" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πᾶσ" e="αι" /></td><td className="p-5"><W r="πάντ" e="α" /></td>

                    </tr>

                    <tr className="hover:bg-slate-800/30">

                      <td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase border-r border-slate-800">Acu</td>

                      <td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πάντ" e="α" /></td><td className="p-5 border-r border-slate-800"><W r="πᾶσ" e="αν" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πᾶν" e="" /></td>

                      <td className="p-5 border-r border-slate-800"><W r="πάντ" e="ας" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πάσ" e="ας" /></td><td className="p-5"><W r="πάντ" e="α" /></td>

                    </tr>

                    <tr className="hover:bg-slate-800/30">

                      <td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase border-r border-slate-800">Gen</td>

                      <td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="παντ" e="ός" /></td><td className="p-5 border-r border-slate-800"><W r="πάσ" e="ης" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="παντ" e="ός" /></td>

                      <td className="p-5 border-r border-slate-800"><W r="πάντ" e="ων" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πασ" e="ῶν" /></td><td className="p-5"><W r="πάντ" e="ων" /></td>

                    </tr>

                    <tr className="hover:bg-slate-800/30">

                      <td className="p-5 text-left font-sans text-base font-bold text-slate-400 uppercase border-r border-slate-800">Dat</td>

                      <td className="p-5 border-r border-slate-800 bg-slate-900/10 rounded-bl-xl"><W r="παντ" e="ί" /></td><td className="p-5 border-r border-slate-800"><W r="πάσ" e="ῃ" /></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="παντ" e="ί" /></td>

                      <td className="p-5 border-r border-slate-800"><W r="πᾶ" e="σι" /><span className="text-slate-600 font-sans text-lg">(ν)</span></td><td className="p-5 border-r border-slate-800 bg-slate-900/10"><W r="πάσ" e="αις" /></td><td className="p-5 rounded-br-xl"><W r="πᾶ" e="σι" /><span className="text-slate-600 font-sans text-lg">(ν)</span></td>

                    </tr>

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        );

      }



      // ==========================================

      // 5. MAIKATLO A PASET: SISTEMA A BERBAL

      // ==========================================

      function SistemaVerbal() {

        const [tense, setTense] = useState('teoria');



        const tenses = [

          { id: 'teoria', name: 'Teoría' },

          { id: 'presente', name: 'Presente' },

          { id: 'imperfecto', name: 'Imperfecto' },

          { id: 'futuro', name: 'Futuro' },

          { id: 'aoristo', name: 'Aoristo' },

          { id: 'contractos', name: 'V. Contractos' }

        ];



        return (

          <div className="space-y-10 animate-fade-in pb-10">

            <header className="border-b border-slate-800 pb-6">

              <h2 className="text-4xl font-black text-white mb-2">3. El Sistema Verbal Griego</h2>

              <p className="text-slate-400 text-lg font-light">Estructura y conjugación (Verbo regular temático λύω y Contractos).</p>

            </header>



            <div className="flex flex-wrap gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800">

              {tenses.map(t => (

                <button key={t.id} onClick={() => setTense(t.id)} className={`px-5 py-2.5 rounded-lg font-bold tracking-wide transition-colors text-sm ${tense === t.id ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>

                  {t.name}

                </button>

              ))}

            </div>



            {tense === 'teoria' && (

              <div className="space-y-10 animate-fade-in">

                <div className="bg-slate-900/80 p-12 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden">

                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]"></div>

                  <h3 className="text-4xl font-serif text-amber-500 mb-6 font-bold text-center drop-shadow-md">La Ecuación del Verbo Griego</h3>

                  <p className="text-slate-300 leading-relaxed mb-12 text-center max-w-4xl mx-auto font-light text-xl">El verbo es el núcleo del idioma. Una sola palabra es un microcosmos que encierra <strong>persona, número, tiempo, aspecto, modo y voz</strong> aglutinando piezas matemáticas (morfemas) alrededor de su raíz (lexema).</p>



                  <div className="flex flex-wrap justify-center items-center gap-4 text-2xl font-serif mb-16">

                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col items-center shadow-inner hover:scale-105 transition-transform">

                      <span className="text-[12px] font-sans text-slate-500 uppercase tracking-widest mb-3 font-black">1. Aumento</span>

                      <span className="text-pink-400 font-bold bg-pink-500/10 px-5 py-2 rounded-xl border border-pink-500/20">ἐ</span>

                    </div>

                    <span className="text-slate-600 font-sans">+</span>

                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col items-center shadow-inner hover:scale-105 transition-transform">

                      <span className="text-[12px] font-sans text-slate-500 uppercase tracking-widest mb-3 font-black">2. Raíz</span>

                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-5 py-2 rounded-xl border border-emerald-500/20">λύ</span>

                    </div>

                    <span className="text-slate-600 font-sans">+</span>

                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col items-center shadow-inner hover:scale-105 transition-transform">

                      <span className="text-[12px] font-sans text-slate-500 uppercase tracking-widest mb-3 font-black">3. Caract.</span>

                      <span className="text-purple-400 font-bold bg-purple-500/10 px-5 py-2 rounded-xl border border-purple-500/20">σ</span>

                    </div>

                    <span className="text-slate-600 font-sans">+</span>

                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col items-center shadow-inner hover:scale-105 transition-transform">

                      <span className="text-[12px] font-sans text-slate-500 uppercase tracking-widest mb-3 font-black">4. V. Temática</span>

                      <span className="text-blue-400 font-bold bg-blue-500/10 px-5 py-2 rounded-xl border border-blue-500/20">α</span>

                    </div>

                    <span className="text-slate-600 font-sans">+</span>

                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col items-center shadow-inner hover:scale-105 transition-transform">

                      <span className="text-[12px] font-sans text-slate-500 uppercase tracking-widest mb-3 font-black">5. Desinencia</span>

                      <span className="text-amber-500 font-bold bg-amber-500/10 px-5 py-2 rounded-xl border border-amber-500/20">μεν</span>

                    </div>

                  </div>



                  <div className="grid xl:grid-cols-2 gap-10">

                    <div className="space-y-8">

                      <div className="bg-slate-950/80 p-8 rounded-3xl border border-slate-800">

                        <h4 className="text-2xl font-bold text-pink-400 mb-4 border-b border-slate-800 pb-3 flex items-center"><span className="text-3xl mr-3">⏳</span> Tiempo y Aspecto (Aumento)</h4>

                        <p className="text-base text-slate-300 mb-5 font-light">

                          Para los griegos, el <strong>aspecto</strong> (cómo transcurre la acción) era más vital que el tiempo cronológico. El <strong className="text-white">Aumento</strong> (esa épsilon inicial <em className="text-pink-400 font-serif">ἐ-</em>) es la "etiqueta" que se pone a un verbo para anclarlo en el <strong>pasado</strong>. Solo los tiempos históricos del indicativo lo llevan.

                        </p>

                        <ul className="space-y-3 text-sm text-slate-400 font-light border-l-4 border-slate-800 pl-4">

                          <li><strong className="text-slate-200">Pres/Imperf:</strong> Aspecto <em>durativo</em> (acción en proceso "yo desataba").</li>

                          <li><strong className="text-slate-200">Aoristo:</strong> Aspecto <em>perfectivo</em> (acción terminada vista como un punto "yo desaté").</li>

                          <li><strong className="text-slate-200">Perfecto:</strong> Aspecto <em>estático</em> (acción acabada cuyo resultado sigue vigente "yo he desatado").</li>

                        </ul>

                      </div>



                      <div className="bg-slate-950/80 p-8 rounded-3xl border border-slate-800">

                        <h4 className="text-2xl font-bold text-blue-400 mb-4 border-b border-slate-800 pb-3 flex items-center"><span className="text-3xl mr-3">🧭</span> Los Modos Griegos</h4>

                        <ul className="space-y-4 text-base text-slate-300 font-light">

                          <li className="flex flex-col"><strong className="text-blue-300 text-sm">Indicativo:</strong> Expresa la realidad y el hecho objetivo. Es el único modo que expresa "tiempo" real (pasado, presente, futuro).</li>

                          <li className="flex flex-col"><strong className="text-blue-300 text-sm">Subjuntivo:</strong> El modo de la eventualidad, la exhortación o la deliberación. Se reconoce por alargar sus vocales temáticas a ω/η.</li>

                          <li className="flex flex-col"><strong className="text-blue-300 text-sm">Optativo:</strong> El modo del deseo puro o la posibilidad lejana. Su marca característica es el diptongo -οι- / -αι-.</li>

                          <li className="flex flex-col"><strong className="text-blue-300 text-sm">Imperativo:</strong> Ruego, mandato o prohibición.</li>

                        </ul>

                      </div>

                    </div>



                    <div className="bg-gradient-to-br from-slate-950 to-purple-950/20 p-10 rounded-3xl border-2 border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.15)] relative overflow-hidden">

                      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/20 rounded-full blur-[60px]"></div>

                      <h4 className="text-3xl font-black text-purple-400 mb-6 border-b border-purple-500/30 pb-4 flex items-center relative z-10"><span className="text-4xl mr-4">🗣️</span> El Misterio de la Voz Media</h4>

                      <div className="relative z-10 space-y-6 text-slate-300 text-lg font-light leading-relaxed">

                        <p>En español solo tenemos dos voces: Activa (yo lavo el coche) y Pasiva (el coche es lavado por mí). El griego antiguo inventó una tercera vía: <strong>La Voz Media</strong>.</p>

                        <p>Morfológicamente, la voz media utiliza las mismas desinencias que la voz pasiva en los tiempos de presente, imperfecto y perfecto. Sin embargo, su significado es totalmente distinto.</p>

                        <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-2xl space-y-5">

                          <h5 className="font-bold text-white uppercase tracking-widest text-sm mb-4">Usos y Traducción</h5>

                          <div>

                            <strong className="text-purple-300 block mb-1 font-bold">1. Valor Reflexivo / De Interés:</strong>

                            <span className="text-sm">El sujeto ejecuta la acción, pero con un especial interés en el resultado, o recayendo sobre sí mismo.</span>

                            <div className="font-serif text-xl bg-slate-950 p-3 rounded-lg mt-2 border border-slate-800">λούω <span className="font-sans text-sm text-slate-500 mx-2 italic">(Lavo a otro)</span> ➡️ λούομαι <span className="font-sans text-sm text-slate-500 mx-2 italic">(Me lavo)</span></div>

                          </div>

                          <div className="pt-4 border-t border-slate-700/50">

                            <strong className="text-purple-300 block mb-1 font-bold">2. Valor Recíproco:</strong>

                            <span className="text-sm">Acción compartida entre varios sujetos.</span>

                            <div className="font-serif text-xl bg-slate-950 p-3 rounded-lg mt-2 border border-slate-800">μάχομαι <span className="font-sans text-sm text-slate-500 mx-2 italic">(lucho contra alguien mutuamente)</span></div>

                          </div>

                          <div className="pt-4 border-t border-slate-700/50">

                            <strong className="text-amber-500 block mb-1 font-bold">3. Verbos Deponentes:</strong>

                            <span className="text-sm">Son la mayor trampa. Algunos verbos perdieron su forma activa y solo se conjugan en voz media, pero <strong>se traducen en voz activa</strong> obligatoriamente.</span>

                            <div className="flex gap-4 mt-2">

                              <span className="font-serif text-xl bg-slate-950 p-3 rounded-lg border border-slate-800">ἔρχομαι <span className="font-sans text-sm text-slate-500 ml-2 italic">(yo voy)</span></span>

                              <span className="font-serif text-xl bg-slate-950 p-3 rounded-lg border border-slate-800">βούλομαι <span className="font-sans text-sm text-slate-500 ml-2 italic">(yo quiero)</span></span>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            )}



            {tense === 'presente' && (

              <div className="space-y-8 animate-fade-in">

                <div className="bg-slate-900 p-8 rounded-3xl border-l-[8px] border-indigo-500 text-lg text-slate-300 shadow-xl font-light">

                  <strong>Tema de Presente:</strong> Expresa una acción en desarrollo o habitual. Al ser un tiempo primario, usa <strong>desinencias primarias</strong> sin aumento. Su fórmula es: <br/>

                  <span className="inline-block mt-3 bg-slate-950 px-4 py-2 rounded-xl font-mono text-indigo-300 border border-slate-800">Raíz + Vocal Temática (ο/ε) + Desinencias Primarias</span>

                </div>

                <div className="grid xl:grid-cols-2 gap-8">

                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Activa</h4>



                    <div className="p-8">

                      <p className="text-sm uppercase text-slate-500 font-black mb-4">Modo Indicativo</p>

                      <table className="w-full text-center text-2xl font-serif mb-8 bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" e="ω"/></td><td className="p-4"><V r="λύ" t="ο" e="μεν"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" e="εις"/></td><td className="p-4"><V r="λύ" t="ε" e="τε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" e="ει"/></td><td className="p-4"><V r="λύ" e="ουσι"/></td></tr>

                        </tbody>

                      </table>



                      <div className="grid grid-cols-2 gap-6">

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Imperativo</p>

                          <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-xl border border-slate-800">

                            <tbody className="divide-y divide-slate-800/50 text-slate-200">

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2S</td><td className="p-3"><V r="λῦ" e="ε"/></td></tr>

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2P</td><td className="p-3"><V r="λύ" t="ε" e="τε"/></td></tr>

                            </tbody>

                          </table>

                        </div>

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Infinitivo</p>

                          <div className="bg-slate-950 rounded-xl border border-slate-800 font-serif text-3xl text-center text-slate-200 h-[104px] flex items-center justify-center hover:bg-slate-900/50 transition-colors">

                            <V r="λύ" e="ειν"/>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>



                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Medio-Pasiva</h4>

                    <div className="p-8">

                      <p className="text-sm uppercase text-slate-500 font-black mb-4">Modo Indicativo</p>

                      <table className="w-full text-center text-2xl font-serif mb-8 bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" t="ο" e="μαι"/></td><td className="p-4"><V r="λυ" t="ό" e="μεθα"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" e="ῃ"/> / <V r="λύ" e="ει"/></td><td className="p-4"><V r="λύ" t="ε" e="σθε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" t="ε" e="ται"/></td><td className="p-4"><V r="λύ" t="ο" e="νται"/></td></tr>

                        </tbody>

                      </table>



                      <div className="grid grid-cols-2 gap-6">

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Imperativo</p>

                          <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-xl border border-slate-800">

                            <tbody className="divide-y divide-slate-800/50 text-slate-200">

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2S</td><td className="p-3"><V r="λύ" e="ου"/></td></tr>

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2P</td><td className="p-3"><V r="λύ" t="ε" e="σθε"/></td></tr>

                            </tbody>

                          </table>

                        </div>

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Infinitivo</p>

                          <div className="bg-slate-950 rounded-xl border border-slate-800 font-serif text-3xl text-center text-slate-200 h-[104px] flex items-center justify-center hover:bg-slate-900/50 transition-colors">

                            <V r="λύ" t="ε" e="σθαι"/>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            )}



            {tense === 'imperfecto' && (

              <div className="space-y-8 animate-fade-in">

                <div className="bg-pink-900/20 p-8 rounded-3xl border-l-[8px] border-pink-500 text-lg text-slate-300 shadow-xl font-light">

                  <strong>Pretérito Imperfecto:</strong> Expresa una acción pasada durativa (en proceso). Al ser un tiempo histórico, requiere <strong>Aumento</strong> y <strong>desinencias secundarias</strong>.<br/>

                  <span className="inline-block mt-3 bg-slate-950 px-4 py-2 rounded-xl font-mono text-pink-300 border border-pink-900/50">Aumento (ἐ) + Raíz + Vocal Temática (ο/ε) + Desinencias Secundarias</span>

                  <br/><br/><span className="text-base text-slate-400 italic">Nota crucial: Al ser un tiempo que estrictamente indica pasado, no puede existir en modo Imperativo ni Infinitivo (solo Indicativo).</span>

                </div>



                <div className="grid xl:grid-cols-2 gap-8">

                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Activa</h4>

                    <div className="p-8">

                      <table className="w-full text-center text-3xl font-serif bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-4 border-r border-slate-800">Pers</th><th className="p-4 border-r border-slate-800">Singular</th><th className="p-4">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-6 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-6 border-r border-slate-800"><V a="ἔ" r="λυ" t="ο" e="ν"/></td><td className="p-6"><V a="ἐ" r="λύ" t="ο" e="μεν"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-6 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-6 border-r border-slate-800"><V a="ἔ" r="λυ" t="ε" e="ς"/></td><td className="p-6"><V a="ἐ" r="λύ" t="ε" e="τε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-6 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-6 border-r border-slate-800"><V a="ἔ" r="λυ" t="ε" e=""/> <span className="text-slate-600 text-lg font-sans">(ν)</span></td><td className="p-6"><V a="ἔ" r="λυ" t="ο" e="ν"/></td></tr>

                        </tbody>

                      </table>

                    </div>

                  </div>



                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Medio-Pasiva</h4>

                    <div className="p-8">

                      <table className="w-full text-center text-3xl font-serif bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-4 border-r border-slate-800">Pers</th><th className="p-4 border-r border-slate-800">Singular</th><th className="p-4">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-6 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-6 border-r border-slate-800"><V a="ἐ" r="λυ" t="ό" e="μην"/></td><td className="p-6"><V a="ἐ" r="λυ" t="ό" e="μεθα"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-6 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-6 border-r border-slate-800"><V a="ἐ" r="λύ" e="ου"/></td><td className="p-6"><V a="ἐ" r="λύ" t="ε" e="σθε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-6 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-6 border-r border-slate-800"><V a="ἐ" r="λύ" t="ε" e="το"/></td><td className="p-6"><V a="ἐ" r="λύ" t="ο" e="ντο"/></td></tr>

                        </tbody>

                      </table>

                    </div>

                  </div>

                </div>

              </div>

            )}



            {tense === 'futuro' && (

              <div className="space-y-8 animate-fade-in">

                <div className="bg-purple-900/20 p-8 rounded-3xl border-l-[8px] border-purple-500 text-lg text-slate-300 shadow-xl font-light">

                  <strong>Futuro Sigmático:</strong> Expresa una acción prospectiva. Para formarlo, se inserta la característica temporal <strong className="text-purple-400">-σ-</strong> entre la raíz y la vocal temática. Al no ser un tiempo pasado, <strong>NO lleva aumento</strong> y usa desinencias primarias.<br/>

                  <span className="inline-block mt-3 bg-slate-950 px-4 py-2 rounded-xl font-mono text-purple-300 border border-purple-900/50">Raíz + σ + Vocal Temática (ο/ε) + Desinencias Primarias</span>

                </div>



                <div className="grid xl:grid-cols-2 gap-8">

                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Activa</h4>



                    <div className="p-8">

                      <p className="text-sm uppercase text-slate-500 font-black mb-4">Modo Indicativo</p>

                      <table className="w-full text-center text-2xl font-serif mb-8 bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" c="σ" e="ω"/></td><td className="p-4"><V r="λύ" c="σ" t="ο" e="μεν"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" c="σ" e="εις"/></td><td className="p-4"><V r="λύ" c="σ" t="ε" e="τε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" c="σ" e="ει"/></td><td className="p-4"><V r="λύ" c="σ" e="ουσι"/></td></tr>

                        </tbody>

                      </table>



                      <div className="flex flex-col">

                        <p className="text-sm uppercase text-slate-500 font-black mb-4">Infinitivo</p>

                        <div className="bg-slate-950 rounded-2xl border border-slate-800 font-serif text-3xl text-center text-slate-200 py-6 flex items-center justify-center hover:bg-slate-900/50 transition-colors">

                          <V r="λύ" c="σ" e="ειν"/>

                        </div>

                      </div>

                    </div>

                  </div>



                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Media</h4>

                    <div className="p-8">

                      <p className="text-sm uppercase text-slate-500 font-black mb-4">Modo Indicativo</p>

                      <table className="w-full text-center text-2xl font-serif mb-8 bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" c="σ" t="ο" e="μαι"/></td><td className="p-4"><V r="λυ" c="σ" t="ό" e="μεθα"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" c="σ" e="ῃ"/> / <V r="λύ" c="σ" e="ει"/></td><td className="p-4"><V r="λύ" c="σ" t="ε" e="σθε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-4 border-r border-slate-800"><V r="λύ" c="σ" t="ε" e="ται"/></td><td className="p-4"><V r="λύ" c="σ" t="ο" e="νται"/></td></tr>

                        </tbody>

                      </table>



                      <div className="flex flex-col">

                        <p className="text-sm uppercase text-slate-500 font-black mb-4">Infinitivo</p>

                        <div className="bg-slate-950 rounded-2xl border border-slate-800 font-serif text-3xl text-center text-slate-200 py-6 flex items-center justify-center hover:bg-slate-900/50 transition-colors">

                          <V r="λύ" c="σ" t="ε" e="σθαι"/>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            )}



            {tense === 'aoristo' && (

              <div className="space-y-8 animate-fade-in">

                <div className="bg-amber-900/20 p-8 rounded-3xl border-l-[8px] border-amber-500 text-lg text-slate-300 shadow-xl font-light">

                  <strong>Aoristo Sigmático (1º Aoristo):</strong> Expresa una acción pasada de aspecto perfectivo (vista como un punto finalizado). Al ser un tiempo histórico de indicativo lleva <strong>Aumento</strong>. Su característica es la sigma (-σ-) y su vocal temática es la alfa (-α-).<br/>

                  <span className="inline-block mt-3 bg-slate-950 px-4 py-2 rounded-xl font-mono text-amber-300 border border-amber-900/50">Aumento + Raíz + σ + α + Desinencias Secundarias</span>

                  <br/><br/><span className="text-base text-slate-400 italic">¡Importante! Modos como el Imperativo o el Infinitivo NUNCA llevan aumento porque no indican tiempo, solo aspecto.</span>

                </div>



                <div className="grid xl:grid-cols-2 gap-8">

                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Activa</h4>



                    <div className="p-8">

                      <p className="text-sm uppercase text-slate-500 font-black mb-4">Indicativo (Con Aumento)</p>

                      <table className="w-full text-center text-2xl font-serif mb-8 bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-4 border-r border-slate-800"><V a="ἔ" r="λυ" c="σ" e="α"/></td><td className="p-4"><V a="ἐ" r="λύ" c="σ" t="α" e="μεν"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-4 border-r border-slate-800"><V a="ἔ" r="λυ" c="σ" t="α" e="ς"/></td><td className="p-4"><V a="ἐ" r="λύ" c="σ" t="α" e="τε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-4 border-r border-slate-800"><V a="ἔ" r="λυ" c="σ" e="ε"/></td><td className="p-4"><V a="ἔ" r="λυ" c="σ" t="α" e="ν"/></td></tr>

                        </tbody>

                      </table>



                      <div className="grid grid-cols-2 gap-6">

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Imperativo (Sin Aum)</p>

                          <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-xl border border-slate-800">

                            <tbody className="divide-y divide-slate-800/50 text-slate-200">

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2S</td><td className="p-3"><V r="λῦ" c="σ" e="ον"/></td></tr>

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2P</td><td className="p-3"><V r="λύ" c="σ" t="α" e="τε"/></td></tr>

                            </tbody>

                          </table>

                        </div>

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Infinitivo (Sin Aum)</p>

                          <div className="bg-slate-950 rounded-xl border border-slate-800 font-serif text-3xl text-center text-slate-200 h-[104px] flex items-center justify-center hover:bg-slate-900/50 transition-colors">

                            <V r="λῦ" c="σ" e="αι"/>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>



                  <div className="bg-slate-900/80 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-5 font-black uppercase tracking-widest text-slate-300 border-b border-slate-800 text-xl">Voz Medio-Pasiva</h4>

                    <div className="p-8">

                      <p className="text-sm uppercase text-slate-500 font-black mb-4">Indicativo (Con Aumento)</p>

                      <table className="w-full text-center text-2xl font-serif mb-8 bg-slate-950 rounded-2xl shadow-inner border border-slate-800">

                        <thead><tr className="text-slate-500 text-xs font-sans uppercase border-b border-slate-800 bg-slate-900/50"><th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">Singular</th><th className="p-3">Plural</th></tr></thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">1ª</td><td className="p-4 border-r border-slate-800"><V a="ἐ" r="λυ" c="σ" t="ά" e="μην"/></td><td className="p-4"><V a="ἐ" r="λυ" c="σ" t="ά" e="μεθα"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">2ª</td><td className="p-4 border-r border-slate-800"><V a="ἐ" r="λύ" c="σ" e="ω"/></td><td className="p-4"><V a="ἐ" r="λύ" c="σ" t="α" e="σθε"/></td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-slate-500 text-sm font-sans font-bold border-r border-slate-800">3ª</td><td className="p-4 border-r border-slate-800"><V a="ἐ" r="λύ" c="σ" t="α" e="το"/></td><td className="p-4"><V a="ἐ" r="λύ" c="σ" t="α" e="ντο"/></td></tr>

                        </tbody>

                      </table>



                      <div className="grid grid-cols-2 gap-6">

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Imperativo (Sin Aum)</p>

                          <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-xl border border-slate-800">

                            <tbody className="divide-y divide-slate-800/50 text-slate-200">

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2S</td><td className="p-3"><V r="λῦ" c="σ" e="αι"/></td></tr>

                              <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold border-r border-slate-800">2P</td><td className="p-3"><V r="λύ" c="σ" t="α" e="σθε"/></td></tr>

                            </tbody>

                          </table>

                        </div>

                        <div>

                          <p className="text-sm uppercase text-slate-500 font-black mb-4">Infinitivo (Sin Aum)</p>

                          <div className="bg-slate-950 rounded-xl border border-slate-800 font-serif text-3xl text-center text-slate-200 h-[104px] flex items-center justify-center hover:bg-slate-900/50 transition-colors">

                            <V r="λύ" c="σ" t="α" e="σθαι"/>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            )}



            {/* APARTADO NUEVO Y MASIVO: VERBOS CONTRACTOS */}

            {tense === 'contractos' && (

              <div className="space-y-10 animate-fade-in pb-10">

                <div className="bg-slate-900/80 p-12 rounded-[2.5rem] border-l-[12px] border-emerald-500 shadow-2xl relative overflow-hidden">

                  <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px]"></div>

                  <h3 className="text-4xl font-black text-white mb-6 relative z-10 flex items-center">

                    <span className="text-emerald-400 mr-4">🔗</span> El choque vocálico: Verbos Contractos

                  </h3>

                  <p className="text-slate-300 text-xl leading-relaxed font-light relative z-10 max-w-5xl">

                    Existen verbos cuya raíz léxica termina en una vocal breve (<strong>-α, -ε, -ο</strong>). Al encontrarse esta vocal final de la raíz con la vocal temática de la desinencia (ο/ε), se produce una <strong>contracción</strong>. <br/><br/>

                    <span className="text-amber-500 font-bold">¡Regla de oro!</span> Esta contracción <strong>SÓLO ocurre en el Presente y en el Imperfecto</strong>. En el Futuro y en el Aoristo, la vocal final de la raíz simplemente se alarga (α/ε &gt; η, ο &gt; ω) antes de añadir la sigma (-σ-).

                  </p>



                  <div className="grid md:grid-cols-3 gap-8 mt-12 relative z-10">

                    <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-inner text-center hover:border-amber-500/50 transition-colors">

                      <span className="block text-amber-500 text-5xl font-serif font-bold mb-4">α + ε/ο</span>

                      <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3">Verbos en -άω (τιμάω)</h4>

                      <p className="text-slate-400 text-base font-light">La vocal <strong>α/ω</strong> domina y asimila a las demás.</p>

                    </div>

                    <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-inner text-center hover:border-emerald-500/50 transition-colors">

                      <span className="block text-emerald-400 text-5xl font-serif font-bold mb-4">ε + ε/ο</span>

                      <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3">Verbos en -έω (ποιέω)</h4>

                      <p className="text-slate-400 text-base font-light">Se crean los diptongos falsos <strong>ει / ου</strong>.</p>

                    </div>

                    <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-inner text-center hover:border-purple-500/50 transition-colors">

                      <span className="block text-purple-400 text-5xl font-serif font-bold mb-4">ο + ε/ο</span>

                      <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3">Verbos en -όω (δηλόω)</h4>

                      <p className="text-slate-400 text-base font-light">Todo se absorbe hacia <strong>ω / ου</strong>.</p>

                    </div>

                  </div>

                </div>



                <h3 className="text-2xl font-bold text-white mb-6 border-b border-slate-800 pb-3 mt-12">1. Tiempo Presente (Hay Contracción)</h3>

                {/* TABLAS DE CONTRACTOS LADO A LADO */}

                <div className="grid xl:grid-cols-3 gap-10">

                  <div className="bg-slate-900 rounded-[2rem] border border-slate-800 shadow-xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-6 font-black text-2xl font-serif text-white border-b border-slate-800 tracking-wider">τιμάω <span className="font-sans text-sm font-light text-slate-500 block mt-1 uppercase tracking-widest">Honrar</span></h4>

                    <div className="overflow-x-auto p-8">

                      <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-2xl border border-slate-800">

                        <thead>

                          <tr className="text-slate-500 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/50">

                            <th className="p-4 text-left border-r border-slate-800">Pers</th>

                            <th className="p-4 border-r border-slate-800">Sin contraer</th>

                            <th className="p-4 text-amber-400 font-bold">Contraído</th>

                          </tr>

                        </thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">1S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">τιμά-ω</td><td className="p-4 text-amber-400 font-bold text-3xl greek-text bg-amber-900/10">τιμῶ</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">2S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">τιμά-εις</td><td className="p-4 text-amber-400 font-bold text-3xl greek-text bg-amber-900/10">τιμᾷς</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">3S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">τιμά-ει</td><td className="p-4 text-amber-400 font-bold text-3xl greek-text bg-amber-900/10">τιμᾷ</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">1P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">τιμά-ομεν</td><td className="p-4 text-amber-400 font-bold text-3xl greek-text bg-amber-900/10">τιμῶμεν</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">2P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">τιμά-ετε</td><td className="p-4 text-amber-400 font-bold text-3xl greek-text bg-amber-900/10">τιμᾶτε</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">3P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">τιμά-ουσι</td><td className="p-4 text-amber-400 font-bold text-3xl greek-text bg-amber-900/10">τιμῶσι</td></tr>

                        </tbody>

                      </table>

                    </div>

                  </div>



                  <div className="bg-slate-900 rounded-[2rem] border border-slate-800 shadow-xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-6 font-black text-2xl font-serif text-white border-b border-slate-800 tracking-wider">ποιέω <span className="font-sans text-sm font-light text-slate-500 block mt-1 uppercase tracking-widest">Hacer</span></h4>

                    <div className="overflow-x-auto p-8">

                      <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-2xl border border-slate-800">

                        <thead>

                          <tr className="text-slate-500 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/50">

                            <th className="p-4 text-left border-r border-slate-800">Pers</th>

                            <th className="p-4 border-r border-slate-800">Sin contraer</th>

                            <th className="p-4 text-emerald-400 font-bold">Contraído</th>

                          </tr>

                        </thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">1S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">ποιέ-ω</td><td className="p-4 text-emerald-400 font-bold text-3xl greek-text bg-emerald-900/10">ποιῶ</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">2S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">ποιέ-εις</td><td className="p-4 text-emerald-400 font-bold text-3xl greek-text bg-emerald-900/10">ποιεῖς</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">3S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">ποιέ-ει</td><td className="p-4 text-emerald-400 font-bold text-3xl greek-text bg-emerald-900/10">ποιεῖ</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">1P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">ποιέ-ομεν</td><td className="p-4 text-emerald-400 font-bold text-3xl greek-text bg-emerald-900/10">ποιοῦμεν</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">2P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">ποιέ-ετε</td><td className="p-4 text-emerald-400 font-bold text-3xl greek-text bg-emerald-900/10">ποιεῖτε</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">3P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">ποιέ-ουσι</td><td className="p-4 text-emerald-400 font-bold text-3xl greek-text bg-emerald-900/10">ποιοῦσι</td></tr>

                        </tbody>

                      </table>

                    </div>

                  </div>



                  <div className="bg-slate-900 rounded-[2rem] border border-slate-800 shadow-xl overflow-hidden">

                    <h4 className="bg-slate-950 text-center py-6 font-black text-2xl font-serif text-white border-b border-slate-800 tracking-wider">δηλόω <span className="font-sans text-sm font-light text-slate-500 block mt-1 uppercase tracking-widest">Mostrar</span></h4>

                    <div className="overflow-x-auto p-8">

                      <table className="w-full text-center text-xl font-serif bg-slate-950 rounded-2xl border border-slate-800">

                        <thead>

                          <tr className="text-slate-500 text-xs font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/50">

                            <th className="p-4 text-left border-r border-slate-800">Pers</th>

                            <th className="p-4 border-r border-slate-800">Sin contraer</th>

                            <th className="p-4 text-purple-400 font-bold">Contraído</th>

                          </tr>

                        </thead>

                        <tbody className="divide-y divide-slate-800/50 text-slate-200">

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">1S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">δηλό-ω</td><td className="p-4 text-purple-400 font-bold text-3xl greek-text bg-purple-900/10">δηλῶ</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">2S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">δηλό-εις</td><td className="p-4 text-purple-400 font-bold text-3xl greek-text bg-purple-900/10">δηλοῖς</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">3S</td><td className="p-4 text-slate-400 italic border-r border-slate-800">δηλό-ει</td><td className="p-4 text-purple-400 font-bold text-3xl greek-text bg-purple-900/10">δηλοῖ</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">1P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">δηλό-ομεν</td><td className="p-4 text-purple-400 font-bold text-3xl greek-text bg-purple-900/10">δηλοῦμεν</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">2P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">δηλό-ετε</td><td className="p-4 text-purple-400 font-bold text-3xl greek-text bg-purple-900/10">δηλοῦτε</td></tr>

                          <tr className="hover:bg-slate-900/50"><td className="p-4 text-left font-sans text-sm font-bold text-slate-500 border-r border-slate-800">3P</td><td className="p-4 text-slate-400 italic border-r border-slate-800">δηλό-ουσι</td><td className="p-4 text-purple-400 font-bold text-3xl greek-text bg-purple-900/10">δηλοῦσι</td></tr>

                        </tbody>

                      </table>

                    </div>

                  </div>

                </div>



                <h3 className="text-2xl font-bold text-white mb-6 border-b border-slate-800 pb-3 mt-12">2. Futuro y Aoristo (NO Hay Contracción, hay Alargamiento)</h3>

                <div className="grid xl:grid-cols-2 gap-8">

                  <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                    <h4 className="text-2xl font-bold text-indigo-400 mb-4">Futuro Contractos</h4>

                    <p className="text-slate-300 font-light mb-6 text-sm">La vocal final de la raíz se alarga (α/ε &gt; η, ο &gt; ω) y se añade la sigma (-σ-).</p>

                    <table className="w-full text-center text-lg bg-slate-950 rounded-xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-500 text-[10px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">τιμάω (η)</th><th className="p-3 border-r border-slate-800">ποιέω (η)</th><th className="p-3">δηλόω (ω)</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">1S</td><td className="border-r border-slate-800/50">τιμήσω</td><td className="border-r border-slate-800/50">ποιήσω</td><td>δηλώσω</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">2S</td><td className="border-r border-slate-800/50">τιμήσεις</td><td className="border-r border-slate-800/50">ποιήσεις</td><td>δηλώσεις</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">3P</td><td className="border-r border-slate-800/50">τιμήσουσι</td><td className="border-r border-slate-800/50">ποιήσουσι</td><td>δηλώσουσι</td></tr>

                      </tbody>

                    </table>

                  </div>



                  <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">

                    <h4 className="text-2xl font-bold text-amber-500 mb-4">Aoristo Contractos</h4>

                    <p className="text-slate-300 font-light mb-6 text-sm">Igual que el futuro (se alarga la vocal y se añade -σ-), pero además añade el Aumento de pasado al inicio.</p>

                    <table className="w-full text-center text-lg bg-slate-950 rounded-xl shadow-inner border border-slate-800">

                      <thead>

                        <tr className="text-slate-500 text-[10px] font-sans uppercase tracking-widest border-b border-slate-800 bg-slate-900/40">

                          <th className="p-3 border-r border-slate-800">Pers</th><th className="p-3 border-r border-slate-800">τιμάω</th><th className="p-3 border-r border-slate-800">ποιέω</th><th className="p-3">δηλόω</th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-800/50 text-slate-200 font-serif">

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">1S</td><td className="border-r border-slate-800/50">ἐ-τίμησ-α</td><td className="border-r border-slate-800/50">ἐ-ποίησ-α</td><td>ἐ-δήλωσ-α</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">2S</td><td className="border-r border-slate-800/50">ἐ-τίμησ-ας</td><td className="border-r border-slate-800/50">ἐ-ποίησ-ας</td><td>ἐ-δήλωσ-ας</td></tr>

                        <tr className="hover:bg-slate-900/50"><td className="p-3 text-slate-500 text-xs font-sans font-bold uppercase border-r border-slate-800">1P</td><td className="border-r border-slate-800/50">ἐ-τιμήσ-αμεν</td><td className="border-r border-slate-800/50">ἐ-ποιήσ-αμεν</td><td>ἐ-δηλώσ-αμεν</td></tr>

                      </tbody>

                    </table>

                  </div>

                </div>



              </div>

            )}



          </div>

        );

      }



      // ==========================================

      // 6. PREGUNTA 4: ANÁLISIS TEXTUAL

      // ==========================================

      function Pregunta4() {

        const [selectedWord, setSelectedWord] = useState(null);



        const handleWordClick = (wordData) => {

          if (wordData.isPunct) return;

          setSelectedWord(wordData);

        };



        return (

          <div className="space-y-10 animate-fade-in pb-10">

            <header className="border-b border-slate-800 pb-6">

              <h2 className="text-4xl font-black text-white mb-2">4. Análisis y Traducción Textual</h2>

              <p className="text-slate-400 text-lg font-light">Papiro interactivo: Selecciona cada término para desentrañar su morfología y sintaxis.</p>

            </header>



            <div className="grid xl:grid-cols-12 gap-12">

              <div className="xl:col-span-7 bg-slate-900/80 p-14 rounded-[2.5rem] border border-slate-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] leading-[5.5rem] text-[2.8rem] font-serif text-justify relative overflow-hidden backdrop-blur-xl">

                <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">

                  <svg width="250" height="250" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2.5L17.5 9H13V4.5zM6 20V4h5v6h6v10H6z"/></svg>

                </div>

                {textData.map((item, idx) => (

                  <React.Fragment key={idx}>

                    {item.isPunct ? (

                      <span className="text-slate-600 mr-5 font-sans font-light">{item.text}</span>

                    ) : (

                      <button type="button" aria-pressed={selectedWord?.id === item.id}

                        onClick={() => handleWordClick(item)}

                        className={`cursor-pointer transition-all duration-300 ease-in-out pb-2 border-b-4

                          ${selectedWord?.id === item.id

                            ? "text-amber-400 border-amber-500 bg-amber-500/15 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)] scale-105 rounded-t-xl px-2 z-10 relative greek-text"

                            : "text-slate-200 border-transparent hover:text-blue-400 hover:border-blue-500 hover:bg-blue-500/10 rounded-t-xl px-2 greek-text"

                          } mr-4 inline-block`}

                      >

                        {item.text}

                      </button>

                    )}

                  </React.Fragment>

                ))}

              </div>



              <div className="xl:col-span-5">

                <div className="sticky top-10 bg-slate-900 rounded-[2.5rem] border border-slate-800 p-10 shadow-2xl min-h-[550px] flex flex-col relative overflow-hidden transition-all duration-500">

                  {selectedWord ? (

                    <div className="animate-fade-in h-full flex flex-col">

                      <div className="absolute top-0 right-0 bg-blue-500/10 text-blue-400 text-sm px-5 py-2.5 rounded-bl-3xl font-mono font-bold border-b border-l border-blue-500/20 shadow-sm">

                        ID_{String(selectedWord.id).padStart(3, '0')}

                      </div>



                      <h3 className="text-7xl font-serif text-amber-500 mb-8 drop-shadow-xl leading-tight mt-6 greek-text">{selectedWord.text}</h3>



                      <div className="bg-slate-950/60 rounded-2xl p-6 border border-slate-800 mb-8 flex-shrink-0 shadow-inner">

                        <p className="text-sm text-slate-500 uppercase tracking-widest font-black mb-2 flex items-center"><svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg> Lema (Diccionario)</p>

                        <p className="text-3xl text-emerald-400 font-serif greek-text">{selectedWord.lemma}</p>

                      </div>



                      <div className="space-y-8 flex-1">

                        <div className="relative pl-8 border-l-4 border-blue-500/60 bg-slate-950/30 p-6 rounded-r-2xl">

                          <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[10px] top-7 shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>

                          <p className="text-sm text-blue-400 uppercase tracking-widest font-black mb-3">Análisis Morfológico</p>

                          <p className="text-slate-200 text-2xl leading-relaxed">{selectedWord.morph}</p>

                        </div>



                        <div className="relative pl-8 border-l-4 border-purple-500/60 bg-slate-950/30 p-6 rounded-r-2xl">

                          <div className="absolute w-4 h-4 bg-purple-500 rounded-full -left-[10px] top-7 shadow-[0_0_15px_rgba(168,85,247,0.8)]"></div>

                          <p className="text-sm text-purple-400 uppercase tracking-widest font-black mb-3">Función Sintáctica</p>

                          <div className="inline-block bg-purple-900/40 text-purple-200 border border-purple-500/50 px-5 py-2.5 rounded-xl font-medium text-xl shadow-md">

                            {selectedWord.sintax}

                          </div>

                        </div>

                      </div>

                    </div>

                  ) : (

                    <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center space-y-8 opacity-40 my-auto p-6">

                      <div className="w-32 h-32 bg-slate-950 rounded-full flex items-center justify-center shadow-[inset_0_5px_20px_rgba(0,0,0,0.5)] border border-slate-800">

                        <svg className="w-16 h-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">

                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />

                        </svg>

                      </div>

                      <p className="text-2xl font-medium px-4 leading-relaxed">Haz clic sobre cualquier término en el papiro griego para revelar su análisis en este cajón.</p>

                    </div>

                  )}

                </div>

              </div>

            </div>



            <div className="bg-slate-900 p-12 rounded-[2.5rem] border-l-[12px] border-amber-500 shadow-2xl relative overflow-hidden mt-16">

              <div className="absolute opacity-5 top-[-60px] left-[-20px] text-[300px] font-serif text-amber-500 leading-none pointer-events-none">“</div>

              <h3 className="text-3xl font-bold text-amber-500 mb-8 uppercase tracking-widest relative z-10 flex items-center">

                <svg className="w-10 h-10 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>

                Traducción Literal del Texto

              </h3>

              <p className="text-4xl text-slate-300 italic leading-[1.8] font-serif relative z-10 pl-6 border-l-4 border-slate-700/50">

                "Creso, rey de los lidios, tras mostrar su riqueza a Solón, preguntó quién es el más feliz. Y el sabio respondió que es necesario examinar el final de todo asunto. Y más tarde, cuando los persas vencieron, Creso, estando de pie sobre la pira, se acordó de Solón y gritó. Entonces Ciro, tras haber aprendido la sabiduría del hombre, apagó el fuego y salvó a Creso."

              </p>

            </div>

          </div>

        );

      }



      // ==========================================

      // 7. PREGUNTA 5: LITERATURA

      // ==========================================

      function Pregunta5({ answered, setAnswered }) {
            const score = answered.filter((option, idx) => option === quizData[idx].answer).length;



        const handleAnswer = (qIndex, oIndex) => {

          if (answered[qIndex] !== null) return;

          const newAnswered = [...answered];

          newAnswered[qIndex] = oIndex;

          setAnswered(newAnswered);



          

        };



        const getOptionClass = (qIndex, oIndex) => {

          const ans = answered[qIndex];

          const isCorrect = quizData[qIndex].answer === oIndex;



          if (ans === null) return "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700 hover:border-blue-500/50 shadow-md";

          if (isCorrect) return "bg-emerald-900/90 text-emerald-100 border-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.4)] scale-[1.03] z-10 font-bold";

          if (ans === oIndex && !isCorrect) return "bg-red-900/90 text-red-100 border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.4)]";

          return "bg-slate-950 text-slate-600 border-slate-900 opacity-40";

        };



        return (

          <div className="space-y-16 animate-fade-in pb-10">

            <header className="border-b border-slate-800 pb-8 flex flex-col md:flex-row justify-between md:items-end gap-6">

              <div>

                <h2 className="text-5xl font-bold text-white mb-4">5. Literatura Griega</h2>

                <p className="text-slate-400 text-xl font-light">Cuestionario con retroalimentación y curiosidades históricas.</p>

              </div>

              <div role="status" className="bg-slate-900 px-10 py-5 rounded-3xl border border-slate-800 flex items-center space-x-5 shadow-2xl backdrop-blur-md">

                <span className="text-slate-500 text-base uppercase tracking-widest font-black">Puntuación Total</span>

                <span className="text-5xl font-black text-amber-500 drop-shadow-xl">{score}<span className="text-3xl text-slate-600 font-normal">/{quizData.length}</span></span>

              </div>

            </header>



            {answered.every(a => a !== null) && (
                    <button className="mb-6 rounded-xl bg-amber-400 text-slate-950 px-5 py-3 font-bold"
                        onClick={() => setAnswered(Array(quizData.length).fill(null))}>Repetir el cuestionario</button>
                )}
            <div className="grid xl:grid-cols-2 gap-12">

              {quizData.map((q, qIndex) => (

                <div key={qIndex} className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative transition-all duration-300 hover:border-slate-600">

                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-9xl font-serif font-black">

                    {qIndex + 1}

                  </div>

                  <div className="relative z-10">

                    <h3 className="text-3xl font-medium text-white mb-10 leading-[1.6]">{q.q}</h3>

                    <div className="grid grid-cols-1 gap-5">

                      {q.options.map((opt, oIndex) => (

                        <button

                          key={oIndex}

                          onClick={() => handleAnswer(qIndex, oIndex)}

                          disabled={answered[qIndex] !== null}

                          className={`p-6 rounded-2xl text-left transition-all duration-300 border-2 flex items-center group ${getOptionClass(qIndex, oIndex)}`}

                        >

                          <span className={`font-black mr-5 w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl transition-colors text-xl ${answered[qIndex] === null ? 'bg-slate-800 text-slate-400 group-hover:bg-blue-500 group-hover:text-white' : 'bg-black/30 text-white/90'}`}>

                            {['A', 'B', 'C', 'D'][oIndex]}

                          </span>

                          <span className="text-2xl">{opt}</span>



                          {answered[qIndex] !== null && quizData[qIndex].answer === oIndex && (

                            <svg className="w-10 h-10 ml-auto text-emerald-400 drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>

                          )}

                          {answered[qIndex] === oIndex && quizData[qIndex].answer !== oIndex && (

                            <svg className="w-10 h-10 ml-auto text-red-400 drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>

                          )}

                        </button>

                      ))}

                    </div>

                  </div>



                  <div className={`mt-8 overflow-hidden transition-all duration-[800ms] ease-in-out ${answered[qIndex] !== null ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>

                    <div className="bg-slate-950 p-8 rounded-2xl border-l-4 border-blue-500 shadow-[inset_0_2px_15px_rgba(0,0,0,0.5)] mt-6 mb-4 relative">

                      <div className="absolute top-4 right-4 text-4xl opacity-20">📚</div>

                      <p className="text-blue-400 font-black uppercase tracking-widest text-sm mb-3">Contexto Histórico</p>

                      <p className="text-slate-300 text-xl leading-relaxed font-light">{q.explanation}</p>

                    </div>



                    <div className="bg-slate-950 p-8 rounded-2xl border-l-4 border-amber-500 shadow-[inset_0_2px_15px_rgba(0,0,0,0.5)] relative">

                      <div className="absolute top-4 right-4 text-4xl opacity-20">💡</div>

                      <p className="text-amber-500 font-black uppercase tracking-widest text-sm mb-3">Dato Curioso</p>

                      <p className="text-slate-300 text-xl leading-relaxed font-light italic">{q.curiosity}</p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        );

      }



      // ==========================================

      // 8. PREGUNTA 6: ETIMOLOGÍA

      // ==========================================

      function Pregunta6() {

        const derivados = [

          { hel: "ἄνθρωπος (hombre)", der: ["Antropología", "Filántropo", "Licántropo", "Misántropo"], icon: "👤" },

          { hel: "θεός (dios)", der: ["Teología", "Ateo", "Politeísmo", "Panteón"], icon: "⚡" },

          { hel: "πόλεμος (guerra)", der: ["Polémica", "Polemista", "Polemología"], icon: "⚔️" },

          { hel: "πῦρ, πυρός (fuego)", der: ["Pirómano", "Pirotecnia", "Antipirético"], icon: "🔥" },

          { hel: "φίλος (amigo)", der: ["Filosofía", "Filología", "Filántropo", "Bibliofilia"], icon: "🤝" },

          { hel: "χρόνος (tiempo)", der: ["Cronología", "Cronómetro", "Sincronizar", "Anacrónico"], icon: "⏳" },

          { hel: "χρυσός (oro)", der: ["Crisantemo", "Crisálida", "Crisóstomo", "Crisoelefantino"], icon: "✨" },

          { hel: "γῆ (tierra)", der: ["Geografía", "Geología", "Apogeo", "Geometría"], icon: "🌍" },

          { hel: "ὕδωρ, ὕδατος (agua)", der: ["Hidráulica", "Hidrología", "Deshidratar", "Clepsidra"], icon: "💧" },

          { hel: "ψυχή (alma)", der: ["Psicología", "Psiquiatra", "Psicosis", "Metempsicosis"], icon: "🧠" },

          { hel: "ἰατρός (médico)", der: ["Pediatra", "Psiquiatra", "Foniatra", "Iatrogénico"], icon: "⚕️" },

          { hel: "δήμος (pueblo)", der: ["Democracia", "Demografía", "Epidemia", "Endémico"], icon: "🏛️" },

        ];



        return (

          <div className="space-y-16 animate-fade-in pb-10">

            <header className="border-b border-slate-800 pb-8 flex flex-col md:flex-row justify-between md:items-end gap-6">

              <div>

                <h2 className="text-5xl font-bold text-white mb-4">6. Etimología y Helenismos</h2>

                <p className="text-slate-400 text-xl font-light">Pasa el ratón sobre cada lexema griego para desvelar su legado léxico en el castellano.</p>

              </div>

            </header>



            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">

              {derivados.map((item, idx) => (

                <div key={idx} className="group perspective bg-transparent h-[320px] cursor-pointer">

                  <div className="relative preserve-3d w-full h-full duration-700 group-hover:rotate-y-180 shadow-2xl rounded-[2.5rem]">



                    <div className="absolute backface-hidden w-full h-full bg-slate-900 rounded-[2.5rem] border border-slate-800 flex flex-col justify-center items-center p-10 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]">

                      <span className="text-[5rem] mb-6 opacity-80 group-hover:scale-125 transition-transform duration-[600ms]">{item.icon}</span>

                      <span className="text-5xl font-serif text-amber-500 mb-3 font-bold drop-shadow-lg text-center greek-text">{item.hel.split(' ')[0]}</span>

                      <span className="text-slate-400 font-medium text-xl">{item.hel.substring(item.hel.indexOf('('))}</span>

                      <span className="absolute bottom-6 text-sm text-slate-500 uppercase tracking-widest group-hover:opacity-0 transition-opacity font-black bg-slate-950 px-4 py-2 rounded-xl">Girar</span>

                    </div>



                    <div className="absolute w-full h-full rounded-[2.5rem] rotate-y-180 overflow-hidden" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>

                      <div className="w-full h-full bg-slate-900 border-4 border-amber-500 flex flex-col justify-center items-center p-8 shadow-[inset_0_0_80px_rgba(245,158,11,0.15)] relative">

                        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-amber-600 to-amber-300"></div>

                        <h4 className="text-amber-500 text-base uppercase tracking-widest mb-6 font-black border-b border-amber-500/30 pb-3 w-full text-center">Derivados Castellanos</h4>

                        <ul className="space-y-4 w-full">

                          {item.der.map((palabra, pIdx) => (

                            <li key={pIdx} className="bg-slate-950/80 px-5 py-3 rounded-xl text-slate-200 font-medium text-center shadow-md border border-slate-800 text-xl hover:bg-slate-800 transition-colors">

                              {palabra}

                            </li>

                          ))}

                        </ul>

                      </div>

                    </div>



                  </div>

                </div>

              ))}

            </div>

          </div>

        );

      }



      // ==========================================

      // COMPONENTE PRINCIPAL APP

      // ==========================================

      function App() {
const [answered, setAnswered] = useState(Array(quizData.length).fill(null));

        const [activeTab, setActiveTab] = useState(1);



        const menuItems = [

          { id: 1, title: "Morfología Nominal", icon: "🏛️" },

          { id: 2, title: "Análisis Profundo", icon: "📖" },

          { id: 3, title: "Sistema Verbal", icon: "⚙️" },

          { id: 4, title: "Traducción Textual", icon: "📜" },

          { id: 5, title: "Literatura Griega", icon: "🎭" },

          { id: 6, title: "Etimología", icon: "🌳" }

        ];



        return (

          <div className="h-screen flex flex-col md:flex-row overflow-hidden bg-slate-950">



            <nav className="w-full md:w-80 bg-slate-900 border-r border-slate-800 shadow-2xl flex-shrink-0 flex flex-col z-20 relative">

              <div className="p-10 pb-6 border-b border-slate-800 bg-slate-950/30">

                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(245,158,11,0.4)]">

                  <span className="text-3xl font-serif text-slate-950 font-black">ΑΩ</span>

                </div>

                <h1 className="text-3xl font-black text-amber-500 tracking-wider uppercase mb-2">GRIEGO II</h1>

                <p className="text-base text-slate-400 font-medium tracking-wide">Resolución Académica</p><ag-cuaderno compacto="si"></ag-cuaderno>

              </div>

              <ul className="space-y-2 p-6 flex-1 overflow-y-auto">

                {menuItems.map((tab) => (

                  <li key={tab.id}>

                    <button

                      onClick={() => setActiveTab(tab.id)}

                      className={`w-full flex items-center px-5 py-5 rounded-2xl transition-all duration-300 font-bold text-lg group ${

                        activeTab === tab.id

                          ? "bg-slate-800 text-amber-400 shadow-lg border border-slate-700/80 scale-[1.02]"

                          : "hover:bg-slate-800/40 text-slate-400 hover:text-slate-200 border border-transparent"

                      }`}

                    >

                      <span className={`text-2xl mr-4 transition-transform duration-300 ${activeTab === tab.id ? 'scale-125 drop-shadow-md' : 'group-hover:scale-125'}`}>{tab.icon}</span>

                      <span className="tracking-wide">{tab.title}</span>

                      {activeTab === tab.id && (

                        <div className="ml-auto w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_10px_#facc15]"></div>

                      )}

                    </button>

                  </li>

                ))}

              </ul>

              <div className="p-6 border-t border-slate-800 text-sm text-slate-500 font-medium text-center bg-slate-950/30 uppercase tracking-widest">

                IES San José de la Rinconada

              </div>

            </nav>



            <main className="flex-1 overflow-y-auto h-screen relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 scroll-smooth">

              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>



              <div className="max-w-7xl mx-auto relative z-10 p-8 md:p-14 pb-24">

                {activeTab === 1 && <MorfologiaNominal />}

                {activeTab === 2 && <Pregunta2 />}

                {activeTab === 3 && <SistemaVerbal />}

                {activeTab === 4 && <Pregunta4 />}

                {activeTab === 5 && <Pregunta5 answered={answered} setAnswered={setAnswered} />}

                {activeTab === 6 && <Pregunta6 />}

              </div>

            </main>

          </div>

        );

      }



      const root = ReactDOM.createRoot(document.getElementById('root'));

      root.render(<App />);
