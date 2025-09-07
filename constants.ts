import { type Lesson } from './types';
import WorkIcon from './components/icons/WorkIcon';
import EnergyIcon from './components/icons/EnergyIcon';
import PowerIcon from './components/icons/PowerIcon';
import WorkDiagram from './components/diagrams/WorkDiagram';
import PendulumDiagram from './components/diagrams/PendulumDiagram';
import EnergyConversionDiagram from './components/diagrams/EnergyConversionDiagram';
import EnergyDensityDiagram from './components/diagrams/EnergyDensityDiagram';

export const LESSONS: Lesson[] = [
  {
    id: 'arbeit',
    title: 'Arbeit',
    subtitle: 'Der physikalische Begriff',
    Icon: WorkIcon,
    introduction: 'Im Alltag benutzen wir das Wort "Arbeit" für alles Mögliche, das anstrengend ist. In der Physik ist die Definition aber ganz klar und präzise: Arbeit wird nur dann verrichtet, wenn eine Kraft einen Körper bewegt. Stell dir vor, du schiebst eine Kiste: Du wendest Kraft auf, die Kiste bewegt sich – das ist physikalische Arbeit. Hältst du die Kiste aber nur hoch, ohne dich zu bewegen, verrichtest du keine Arbeit, egal wie schwer sie ist. Arbeit ist also ein Prozess der Energieübertragung durch eine Kraft entlang eines Weges.',
    coreConcepts: [
      {
        concept: 'Genaue Definition von Arbeit',
        explanation: 'Arbeit wird verrichtet, wenn eine Kraft (F) auf einen Körper wirkt und dieser sich dadurch über eine bestimmte Strecke bzw. einen Weg (s) bewegt. Das Entscheidende ist: Nur der Anteil der Kraft, der in die gleiche Richtung wie der Weg zeigt, verrichtet Arbeit. Wenn du eine Kiste gerade hochhebst, zeigen Kraft und Weg beide nach oben. Deine gesamte Kraft verrichtet Arbeit. Zieht man einen Koffer schräg, trägt nur der waagerechte Teil der Kraft zur Arbeit bei.',
        formula: 'Arbeit (W) = Kraft (F) ⋅ Weg (s)'
      },
      {
        concept: 'Einheit: Newtonmeter (Nm) oder Joule (J)',
        explanation: 'Die Einheit der Arbeit ist das Newtonmeter (Nm). Ein Newtonmeter ist die Arbeit, die verrichtet wird, wenn eine Kraft von 1 Newton einen Körper 1 Meter weit bewegt. Da Arbeit eine Form von Energieübertragung ist, hat sie dieselbe Einheit wie Energie. Zu Ehren des Physikers James Prescott Joule wird 1 Nm auch als 1 Joule (J) bezeichnet.',
        formula: '1 Nm = 1 J'
      },
      {
        concept: 'Wann wird KEINE Arbeit verrichtet?',
        explanation: 'Es gibt zwei wichtige Fälle, in denen trotz Anstrengung keine physikalische Arbeit verrichtet wird:\n1. Der Weg ist null (s = 0): Wenn du eine schwere Hantel nur hältst, bewegt sie sich nicht. Da der Weg null ist, ist auch die Arbeit W = F ⋅ 0 = 0 J.\n2. Die Kraft wirkt senkrecht zum Weg: Wenn du einen schweren Koffer waagerecht trägst, wirkt deine Haltekraft nach oben, der Weg geht aber zur Seite. Kraft und Weg stehen im 90°-Winkel zueinander. In diesem Fall verrichtest du an dem Koffer keine physikalische Arbeit.',
      },
       {
        concept: 'Arten von mechanischer Arbeit',
        explanation: 'Je nachdem, was die Kraft bewirkt, unterscheidet man verschiedene Arbeitsformen:\n• Hubarbeit: Arbeit gegen die Schwerkraft, um ein Objekt anzuheben.\n• Beschleunigungsarbeit: Arbeit, um die Geschwindigkeit eines Objekts zu erhöhen.\n• Reibungsarbeit: Arbeit, die gegen die Reibungskraft verrichtet wird und meist in Wärme umgewandelt wird.\n• Verformungsarbeit (Spannarbeit): Arbeit, um ein Objekt zu verformen, z.B. beim Spannen eines Bogens oder einer Feder.',
      }
    ],
    examples: [
      {
        title: 'Baustellenkran hebt eine Palette',
        description: 'Ein Kran verrichtet klassische Hubarbeit. Die Kraft, die er aufwenden muss, ist die Gewichtskraft der Palette (F). Der Weg (s) ist die Höhe, in die er die Palette hebt. Da die Kraft des Seils und der Weg der Palette in dieselbe Richtung (nach oben) zeigen, ist die Berechnung der Arbeit einfach: W = F ⋅ s. Dies ist ein klares Beispiel für den "Fall 1" im Diagramm, bei dem die maximale Arbeit verrichtet wird.',
        diagram: WorkDiagram
      },
      {
        title: 'Bogenschützin spannt den Bogen',
        description: 'Wenn eine Bogenschützin die Sehne zurückzieht, verrichtet sie Verformungsarbeit. Sie wendet eine Kraft über die Strecke des Auszugs auf. Diese verrichtete Arbeit geht nicht verloren, sondern wird als potentielle Energie (genauer: Spannenergie) im gebogenen Bogen und der gespannten Sehne gespeichert. Diese gespeicherte Energie wird dann beim Loslassen auf den Pfeil übertragen und in Bewegungsenergie umgewandelt.',
        diagram: EnergyDensityDiagram // Placeholder, better to have a simple static image or diagram here
      }
    ],
    knowledgeChecks: [
       {
        question: 'Du trägst einen schweren Rucksack 1 km weit auf einer ebenen Straße. Warum verrichtest du an dem Rucksack (fast) keine physikalische Arbeit?',
        options: [
          'Weil es nicht anstrengend ist.', 
          'Weil die Haltekraft senkrecht zum Weg wirkt.', 
          'Weil die Schwerkraft die Arbeit aufhebt.', 
          'Weil 1 km keine relevante Strecke ist.'
        ],
        correctAnswer: 'Weil die Haltekraft senkrecht zum Weg wirkt.',
        explanation: 'Richtig! Wie im Kernkonzept "Wann ist es KEINE Arbeit?" erklärt, wird Arbeit nur verrichtet, wenn die Kraft in Richtung des Weges wirkt. Deine Haltekraft wirkt nach oben (gegen die Schwerkraft), aber der Weg ist horizontal. Da Kraft und Weg im 90°-Winkel zueinander stehen, ist die physikalische Arbeit gleich null.'
      }
    ],
    keyTakeaway: 'Physikalische Arbeit ist das Produkt aus Kraft und dem in Kraftrichtung zurückgelegten Weg. Ohne Weg oder wenn die Kraft senkrecht zum Weg steht, wird keine Arbeit verrichtet.',
    quiz: [
      {
        question: 'Was ist die korrekte Formel für physikalische Arbeit?',
        options: ['W = F / s', 'W = F ⋅ s', 'W = m ⋅ a', 'W = P ⋅ t'],
        correctAnswer: 'W = F ⋅ s',
        explanation: 'Wie im Kernkonzept "Definition von Arbeit" gelernt, ist Arbeit (W) das Produkt aus Kraft (F) und Weg (s). Die Formel F = m ⋅ a beschreibt die Kraft nach dem zweiten Newtonschen Gesetz, nicht die Arbeit.'
      },
      {
        question: 'Ein Kran hebt eine Palette mit 1000 N Gewicht 5 Meter senkrecht in die Höhe. Wie viel Arbeit verrichtet er?',
        options: ['200 J', '1005 J', '5000 J', '5000 N'],
        correctAnswer: '5000 J',
        explanation: 'Hier wenden wir die Formel W = F ⋅ s an. Die Kraft F ist das Gewicht der Palette (1000 N) und der Weg s ist die Höhe (5 m). Also: Arbeit W = 1000 N ⋅ 5 m = 5000 Nm. Wie im Kernkonzept "Einheit: Joule" erklärt, ist 1 Nm = 1 J, also beträgt die Arbeit 5000 J. 5000 N wäre eine Kraft, keine Arbeit.'
      },
       {
        question: 'In welcher der folgenden Situationen wird die meiste physikalische Arbeit verrichtet?',
        options: ['Eine 100 kg Hantel 30 Sekunden lang halten.', 'Einen 10 kg Eimer 10 m weit tragen.', 'Einen 5 kg Ball 20 m hoch werfen.', 'Einen 500 kg Tresor 1 cm weit schieben.'],
        correctAnswer: 'Einen 5 kg Ball 20 m hoch werfen.',
        explanation: 'Analysieren wir die Optionen basierend auf den Kernkonzepten: Hantel halten: Weg = 0, also Arbeit = 0 J. Eimer tragen: Kraft wirkt senkrecht zum Weg, also Arbeit = 0 J. Ball werfen (Hubarbeit): W = F ⋅ s = (5kg ⋅ 9.81 N/kg) ⋅ 20m ≈ 981 J. Tresor schieben: W = F ⋅ s. Die Kraft F zum Schieben ist unbekannt, aber selbst wenn wir die Gewichtskraft annehmen (was viel zu hoch ist), wäre W = (500kg ⋅ 9.81 N/kg) ⋅ 0.01m ≈ 49 J. Somit ist der Ballwurf die größte Arbeit.'
      }
    ]
  },
  {
    id: 'energie',
    title: 'Energie',
    subtitle: 'Die Fähigkeit, Arbeit zu verrichten',
    Icon: EnergyIcon,
    introduction: 'Energie ist eine der fundamentalsten Größen in der Physik. Man kann sie als "gespeicherte Arbeit" oder die Fähigkeit, Arbeit zu verrichten, beschreiben. Ohne Energie kann keine Pflanze wachsen, kein Auto fahren und keine Lampe leuchten. Wichtig ist der Unterschied: Energie ist ein Zustand, den ein Körper besitzt (z.B. ein voller Akku). Arbeit ist der Prozess, bei dem Energie von einer Form in eine andere übertragen oder umgewandelt wird (z.B. wenn der Akku das Handy mit Strom versorgt).',
    coreConcepts: [
      {
        concept: 'Was ist Energie?',
        explanation: 'Energie ist die in einem Körper oder System gespeicherte Fähigkeit, Arbeit zu verrichten. Wenn ein System Arbeit verrichtet (z.B. ein Muskel hebt eine Kiste), nimmt seine Energie ab. Wenn an einem System Arbeit verrichtet wird (z.B. die Kiste wird hochgehoben), nimmt ihre Energie (in Form von Höhenenergie) zu. Die Einheit ist ebenfalls Joule (J), genau wie bei der Arbeit.',
      },
      {
        concept: 'Der Energieerhaltungssatz',
        explanation: 'Dies ist ein unumstößliches Gesetz der Physik: Energie kann in einem abgeschlossenen System weder aus dem Nichts erzeugt noch vernichtet werden. Sie kann nur von einer Form in eine andere umgewandelt werden. Die Gesamtmenge an Energie bleibt immer gleich. Eine "Energiequelle" wie eine Batterie ist also keine Quelle, sondern ein Speicher für chemische Energie, die sie in elektrische Energie umwandeln kann.',
      },
      {
        concept: 'Wichtige Energieformen',
        explanation: 'Energie tritt in vielen Formen auf, die oft ineinander umwandelbar sind:\n• Höhenenergie (potentielle Energie): Energie, die ein Körper durch seine Lage in einem Schwerefeld hat (E_pot = m⋅g⋅h).\n• Bewegungsenergie (kinetische Energie): Energie, die ein Körper durch seine Bewegung hat (E_kin = ½⋅m⋅v²).\n• Spannenergie: In einem verformten Körper (z.B. Feder, Bogen) gespeicherte Energie.\n• Chemische Energie: In den Atombindungen von Stoffen (z.B. Nahrung, Holz, Benzin) gespeicherte Energie.\n• Wärmeenergie & Elektrische Energie.',
      },
       {
        concept: 'Energieentwertung',
        explanation: 'Auch wenn Energie nie verloren geht, wird sie bei jeder echten Umwandlung ein Stück weit "entwertet". Das bedeutet, ein Teil der Energie wird in eine Form umgewandelt, die für den gewünschten Zweck nicht mehr nutzbar ist – meistens ist das Wärme durch Reibung. Ein Auto wird beim Fahren warm, die Bremsen beim Bremsen heiß. Diese Wärmeenergie verfliegt in die Umgebung und kann nicht mehr genutzt werden, um das Auto anzutreiben. Deshalb braucht ein Auto ständig neuen Treibstoff und ein Pendel hört irgendwann auf zu schwingen.',
      }
    ],
    examples: [
      {
        title: 'Das schwingende Pendel',
        description: 'Ein Pendel ist das perfekte Beispiel für die Umwandlung zwischen potentieller und kinetischer Energie. Am höchsten Punkt seiner Schwingung (dem Umkehrpunkt) hat es seine maximale Höhe und steht für einen winzigen Moment still. Hier ist die Höhenenergie maximal und die Bewegungsenergie null. Beim Schwingen nach unten wird die Höhe geringer (potentielle Energie sinkt) und die Geschwindigkeit höher (kinetische Energie steigt). Am tiefsten Punkt ist die Geschwindigkeit am größten – hier ist die kinetische Energie maximal. Wegen der Energieentwertung (Luftwiderstand, Reibung an der Aufhängung) wird bei jeder Schwingung ein kleiner Teil der Energie in Wärme umgewandelt, weshalb das Pendel immer weniger hoch schwingt und schließlich zur Ruhe kommt.',
        diagram: PendulumDiagram
      },
      {
        title: 'Energiegehalt von Stoffen',
        description: 'Verschiedene Stoffe speichern unterschiedliche Mengen an chemischer Energie. Unser Körper ist ein Kraftwerk, das diese chemische Energie aus der Nahrung in Bewegungsenergie und Körperwärme umwandelt. Das Diagramm zeigt, dass Stoffe wie Fette (in Schokolade) und Kohlenwasserstoffe (in Kohle) eine sehr hohe Energiedichte haben. Das bedeutet, in einem Kilogramm dieser Stoffe ist sehr viel Energie in den chemischen Bindungen gespeichert, die durch Verbrennung (oder Verdauung) freigesetzt werden kann.',
        diagram: EnergyDensityDiagram
      }
    ],
     knowledgeChecks: [
       {
        question: 'An welchem Punkt seiner Schwingung hat ein Pendel die größte Bewegungsenergie (kinetische Energie)?',
        options: [
          'Am höchsten Punkt, kurz bevor es die Richtung ändert.',
          'In der Mitte zwischen dem höchsten und dem tiefsten Punkt.',
          'Am tiefsten Punkt der Schwingung.',
          'Die Bewegungsenergie ist immer gleich.'
        ],
        correctAnswer: 'Am tiefsten Punkt der Schwingung.',
        explanation: 'Korrekt! Dies illustriert den Energieerhaltungssatz. Am höchsten Punkt ist die gesamte Energie als Höhenenergie gespeichert (maximale Höhe). Während es nach unten schwingt, wird diese Höhenenergie in Bewegungsenergie umgewandelt. Am tiefsten Punkt ist die Höhe minimal (und die Geschwindigkeit maximal), daher ist hier die Bewegungsenergie am größten.'
      }
    ],
    keyTakeaway: 'Energie ist die gespeicherte Fähigkeit, Arbeit zu verrichten. Sie kann nur umgewandelt, aber niemals erzeugt oder vernichtet werden (Energieerhaltungssatz).',
    quiz: [
      {
        question: 'Welche Aussage über den Energieerhaltungssatz ist KORREKT?',
        options: ['Energie wird bei jeder Umwandlung verbraucht und verschwindet.', 'Moderne Maschinen können neue Energie erzeugen.', 'Energie kann ihre Form ändern, aber die Gesamtmenge in einem geschlossenen System bleibt gleich.', 'Energieentwertung bedeutet, dass Energie vernichtet wird.'],
        correctAnswer: 'Energie kann ihre Form ändern, aber die Gesamtmenge in einem geschlossenen System bleibt gleich.',
        explanation: 'Das ist die Kernaussage des "Energieerhaltungssatzes". Energie wird nie erzeugt oder vernichtet. Der Begriff "Energieentwertung" beschreibt nur die Umwandlung in eine weniger nützliche Form (wie Wärme durch Reibung), aber die Energie ist immer noch da.'
      },
      {
        question: 'Ein Apfel mit der Masse 0,2 kg hängt in 3 m Höhe. Welche Höhenenergie hat er? (g ≈ 10 N/kg)',
        options: ['6 J', '0,6 J', '60 J', '1,5 J'],
        correctAnswer: '6 J',
        explanation: 'Hier verwenden wir die Formel für die Höhenenergie aus dem Kernkonzept "Wichtige Energieformen": E_pot = m ⋅ g ⋅ h. Wir setzen die Werte ein: E_pot = 0,2 kg ⋅ 10 N/kg ⋅ 3 m = 6 Nm = 6 J.'
      },
      {
        question: 'Ein Auto bremst. Welche Energieumwandlung findet hauptsächlich in den Bremsen statt?',
        options: ['Bewegungsenergie in chemische Energie', 'Höhenenergie in Wärmeenergie', 'Bewegungsenergie in Wärmeenergie', 'Elektrische Energie in Bewegungsenergie'],
        correctAnswer: 'Bewegungsenergie in Wärmeenergie',
        explanation: 'Das fahrende Auto besitzt Bewegungsenergie (kinetische Energie). Beim Bremsen wird diese durch Reibung zwischen Bremsbelägen und Bremsscheiben in Wärmeenergie umgewandelt. Dies ist ein alltägliches Beispiel für das Konzept der "Energieentwertung".'
      }
    ]
  },
  {
    id: 'leistung',
    title: 'Leistung',
    subtitle: 'Arbeit pro Zeit',
    Icon: PowerIcon,
    introduction: 'Stell dir vor, du musst einen Stapel Bücher in den zweiten Stock tragen. Egal, ob du gemütlich gehst oder die Treppe hochrennst – die Hubarbeit, die du an den Büchern verrichtest, ist in beiden Fällen exakt gleich (gleiches Gewicht, gleiche Höhe). Trotzdem fühlt sich das Rennen viel anstrengender an. Warum? Weil du die gleiche Arbeit in viel kürzerer Zeit erledigt hast. Du hast eine höhere Leistung erbracht. Die Leistung ist also das Maß dafür, wie schnell Arbeit verrichtet oder Energie umgewandelt wird.',
    coreConcepts: [
      {
        concept: 'Definition von Leistung',
        explanation: 'Die Leistung (Symbol P, von engl. Power) gibt an, wie viel Arbeit (W) in einer bestimmten Zeit (t) verrichtet wird oder, gleichbedeutend, wie viel Energie (E) pro Zeit umgewandelt wird. Eine hohe Leistung bedeutet, dass viel Arbeit in kurzer Zeit geschafft wird.',
        formula: 'Leistung (P) = Arbeit (W) / Zeit (t)  oder  P = Energie (E) / Zeit (t)'
      },
      {
        concept: 'Einheit: Watt (W)',
        explanation: 'Die Einheit der Leistung ist das Watt (W), benannt nach dem Erfinder James Watt. Ein Watt ist definiert als ein Joule pro Sekunde. Eine 100-Watt-Glühbirne wandelt also jede Sekunde 100 Joule an elektrischer Energie in Licht und Wärme um. Im Alltag begegnen uns auch oft Kilowatt (1 kW = 1000 W) bei Autos oder Haushaltsgeräten.',
        formula: '1 W = 1 J/s'
      },
      {
        concept: 'Wirkungsgrad (η)',
        explanation: 'Kein Gerät der Welt ist perfekt. Bei einer Energieumwandlung wird nie die gesamte aufgewendete Energie in die gewünschte Nutzenergie umgewandelt. Aufgrund von Energieentwertung (z.B. durch Reibung, Luftwiderstand, Wärmeabgabe) geht immer ein Teil für den eigentlichen Zweck "verloren". Der Wirkungsgrad (Symbol η, "eta") beschreibt, wie effizient ein Gerät ist. Er ist das Verhältnis von der nützlichen abgegebenen Leistung (oder Energie) zur zugeführten Leistung (oder Energie). Ein Wirkungsgrad von 1 (bzw. 100%) ist praktisch unerreichbar.',
        formula: 'Wirkungsgrad (η) = Nutzleistung / Zugeführte Leistung'
      }
    ],
    examples: [
      {
        title: 'Glühbirne vs. LED-Lampe',
        description: 'Dieses Beispiel zeigt den Wirkungsgrad perfekt. Eine alte 60W-Glühbirne ist eigentlich mehr Heizung als Leuchte. Von 100% zugeführter elektrischer Energie werden nur ca. 5% in nutzbares Licht umgewandelt. Die restlichen 95% werden zu unerwünschter Abwärme (Energieentwertung). Eine moderne 8W-LED-Lampe erzeugt die gleiche Helligkeit, hat aber einen viel höheren Wirkungsgrad von z.B. 40%. Sie wandelt die Energie viel effizienter in Licht um und verschwendet weniger als Wärme.',
        diagram: EnergyConversionDiagram
      },
      {
        title: 'Treppensteigen: Schnell vs. Langsam',
        description: 'Ob du eine Treppe in 20 Sekunden langsam hochgehst oder in 5 Sekunden hochrennst, die verrichtete Hubarbeit gegen dein eigenes Körpergewicht ist dieselbe, weil die Höhe und dein Gewicht unverändert sind. Beim Rennen ist die Zeit (t) aber viel kleiner. Da die Leistung P = W/t ist, musst du beim Rennen eine viel höhere Leistung erbringen. Dein Körper muss die nötige chemische Energie aus den Muskeln viel schneller umwandeln, weshalb du aus der Puste kommst.',
        diagram: WorkDiagram 
      }
    ],
    knowledgeChecks: [
      {
        question: 'Ein Motor hat eine zugeführte Leistung von 1000 W und gibt eine nutzbare mechanische Leistung von 800 W ab. Wie hoch ist sein Wirkungsgrad?',
        options: ['125%', '800 W', '80%', '0.8 W'],
        correctAnswer: '80%',
        explanation: 'Richtig! Gemäß dem Kernkonzept "Wirkungsgrad" berechnen wir diesen als das Verhältnis von Nutzleistung zu zugeführter Leistung: η = P_nutz / P_auf = 800 W / 1000 W = 0.8. Das entspricht 80%.'
      }
    ],
    keyTakeaway: 'Leistung ist die Geschwindigkeit, mit der Arbeit verrichtet oder Energie umgewandelt wird. Der Wirkungsgrad sagt uns, wie effizient diese Umwandlung ist.',
    quiz: [
      {
        question: 'Wie ist Leistung physikalisch definiert?',
        options: ['Kraft mal Weg', 'Arbeit mal Zeit', 'Energie pro Zeit', 'Kraft pro Fläche'],
        correctAnswer: 'Energie pro Zeit',
        explanation: 'Wie im Kernkonzept "Definition von Leistung" beschrieben, ist Leistung (P) die Energie (E) oder Arbeit (W), die pro Zeit (t) umgewandelt bzw. verrichtet wird. Daher sind P = E/t und P = W/t korrekt. "Kraft mal Weg" ist die Definition von Arbeit.'
      },
      {
        question: 'Ein Sportler verrichtet eine Arbeit von 3000 J in 15 Sekunden. Was ist seine durchschnittliche Leistung?',
        options: ['200 W', '45000 W', '200 J', '0.005 W'],
        correctAnswer: '200 W',
        explanation: 'Wir benutzen die Formel aus "Definition von Leistung": P = W / t. Eingesetzt ergibt das P = 3000 J / 15 s = 200 J/s. Wie im Kernkonzept "Einheit: Watt" erklärt, ist 1 J/s = 1 W, also beträgt die Leistung 200 W.'
      },
      {
        question: 'Warum kann der Wirkungsgrad eines realen Geräts nie 100% (oder mehr) betragen?',
        options: ['Weil es physikalisch unmöglich ist, Energie schneller als Licht umzuwandeln.', 'Weil der Energieerhaltungssatz gilt und durch Energieentwertung immer Verluste (z.B. Wärme) entstehen.', 'Weil die Hersteller absichtlich schlechtere Geräte bauen.', 'Weil die Einheit Watt das so vorschreibt.'],
        correctAnswer: 'Weil der Energieerhaltungssatz gilt und durch Energieentwertung immer Verluste (z.B. Wärme) entstehen.',
        explanation: 'Diese Antwort kombiniert zwei Kernkonzepte: Den "Energieerhaltungssatz" (man kann nicht mehr Energie herausbekommen, als man hineinsteckt) und die "Energieentwertung" (ein Teil der Energie wird immer in unerwünschte Wärme umgewandelt). Daher ist die Nutzenergie immer kleiner als die zugeführte Energie, und der Wirkungsgrad somit immer < 100%.'
      }
    ]
  }
];