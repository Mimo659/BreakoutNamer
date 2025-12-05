const nameCategories = {
    mythology: {
        title: 'Mythologie',
        names: [
            'Zeus', 'Hera', 'Poseidon', 'Hades', 'Athena', 'Apollo', 'Artemis', 'Aphrodite', 'Ares', 'Hephaestus',
            'Hermes', 'Hestia', 'Demeter', 'Dionysus', 'Persephone', 'Hercules', 'Achilles', 'Odysseus', 'Theseus', 'Perseus',
            'Jason', 'Hector', 'Paris', 'Helen', 'Menelaus', 'Agamemnon', 'Clytemnestra', 'Iphigenia', 'Orestes', 'Electra',
            'Oedipus', 'Jocasta', 'Antigone', 'Ismene', 'Creon', 'Tiresias', 'Prometheus', 'Epimetheus', 'Pandora', 'Atlas',
            'Cronus', 'Rhea', 'Uranus', 'Gaia', 'Chaos', 'Nyx', 'Erebus', 'Tartarus', 'Eros', 'Psyche',
            'Medusa', 'Gorgon', 'Minotaur', 'Labyrinth', 'Hydra', 'Cerberus', 'Chimera', 'Sphinx', 'Siren', 'Harpy',
            'Centaur', 'Satyr', 'Nymph', 'Dryad', 'Naiad', 'Echo', 'Narcissus', 'Orpheus', 'Eurydice', 'Sisyphus',
            'Tantalus', 'Midas', 'Icarus', 'Daedalus', 'Ariadne', 'Bellerophon', 'Pegasus', 'Cyclops', 'Polyphemus', 'Argus',
            'Pan', 'Cassandra', 'Laocoon', 'Priam', 'Hecuba', 'Andromache', 'Astyanax', 'Aeneas', 'Dido', 'Sibyl',
            'Charon', 'Styx', 'Lethe', 'Elysium', 'Asphodel', 'Tartarus', 'Olympus', 'Underworld', 'Aegean', 'Sparta'
        ]
    },
    elements: {
        title: 'Periodische Elemente',
        names: [
            'Wasserstoff', 'Helium', 'Lithium', 'Beryllium', 'Bor', 'Kohlenstoff', 'Stickstoff', 'Sauerstoff', 'Fluor', 'Neon',
            'Natrium', 'Magnesium', 'Aluminium', 'Silizium', 'Phosphor', 'Schwefel', 'Chlor', 'Argon', 'Kalium', 'Kalzium',
            'Scandium', 'Titan', 'Vanadium', 'Chrom', 'Mangan', 'Eisen', 'Kobalt', 'Nickel', 'Kupfer', 'Zink',
            'Gallium', 'Germanium', 'Arsen', 'Selen', 'Brom', 'Krypton', 'Rubidium', 'Strontium', 'Yttrium', 'Zirkonium',
            'Niob', 'Molybdän', 'Technetium', 'Ruthenium', 'Rhodium', 'Palladium', 'Silber', 'Cadmium', 'Indium', 'Zinn',
            'Antimon', 'Tellur', 'Jod', 'Xenon', 'Cäsium', 'Barium', 'Lanthan', 'Cer', 'Praseodym', 'Neodym',
            'Promethium', 'Samarium', 'Europium', 'Gadolinium', 'Terbium', 'Dysprosium', 'Holmium', 'Erbium', 'Thulium', 'Ytterbium',
            'Lutetium', 'Hafnium', 'Tantal', 'Wolfram', 'Rhenium', 'Osmium', 'Iridium', 'Platin', 'Gold', 'Quecksilber',
            'Thallium', 'Blei', 'Bismut', 'Polonium', 'Astat', 'Radon', 'Francium', 'Radium', 'Actinium', 'Thorium',
            'Protactinium', 'Uran', 'Neptunium', 'Plutonium', 'Americium', 'Curium', 'Berkelium', 'Californium', 'Einsteinium', 'Fermium'
        ]
    },
    planets: {
        title: 'Planeten & Kosmos',
        names: [
            'Sonne', 'Merkur', 'Venus', 'Erde', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pluto',
            'Ceres', 'Eris', 'Haumea', 'Makemake', 'Mond', 'Phobos', 'Deimos', 'Io', 'Europa', 'Ganymed',
            'Kallisto', 'Titan', 'Rhea', 'Iapetus', 'Dione', 'Tethys', 'Enceladus', 'Mimas', 'Miranda', 'Ariel',
            'Umbriel', 'Titania', 'Oberon', 'Triton', 'Nereid', 'Charon', 'Vesta', 'Pallas', 'Juno', 'Hygiea',
            'Andromeda', 'Luftpumpe', 'Paradiesvogel', 'Wassermann', 'Adler', 'Altar', 'Widder', 'Fuhrmann', 'Bärenhüter', 'Grabstichel',
            'Giraffe', 'Krebs', 'Jagdhunde', 'Großer Hund', 'Kleiner Hund', 'Steinbock', 'Kiel des Schiffs', 'Kassiopeia', 'Zentaur', 'Kepheus',
            'Walfisch', 'Chamäleon', 'Zirkel', 'Taube', 'Haar der Berenike', 'Südliche Krone', 'Nördliche Krone', 'Rabe', 'Becher', 'Kreuz des Südens',
            'Schwan', 'Delfin', 'Goldfisch', 'Drache', 'Füllen', 'Eridanus', 'Chemischer Ofen', 'Zwillinge', 'Kranich', 'Herkules',
            'Pendeluhr', 'Wasserschlange', 'Kleine Wasserschlange', 'Inder', 'Eidechse', 'Löwe', 'Kleiner Löwe', 'Hase', 'Waage', 'Wolf',
            'Luchs', 'Leier', 'Tafelberg', 'Mikroskop', 'Einhorn', 'Fliege', 'Winkelmaß', 'Oktant', 'Schlangenträger', 'Orion'
        ]
    },
    spices: {
        title: 'Kräuter & Gewürze',
        names: [
            'Piment', 'Anis', 'Basilikum', 'Lorbeerblatt', 'Kümmel', 'Kardamom', 'Cayenne', 'Selleriesamen', 'Kerbel', 'Zichorie',
            'Chilipulver', 'Schnittlauch', 'Koriander', 'Zimt', 'Nelke', 'Koriander', 'Kreuzkümmel', 'Currypulver', 'Dill', 'Fenchel',
            'Bockshornklee', 'Galgant', 'Knoblauchpulver', 'Ingwer', 'Meerrettich', 'Wacholder', 'Lavendel', 'Zitronenmelisse', 'Zitronengras', 'Süßholz',
            'Muskatblüte', 'Majoran', 'Minze', 'Senfkorn', 'Muskatnuss', 'Zwiebelpulver', 'Oregano', 'Paprika', 'Petersilie', 'Pfeffer',
            'Pfefferminze', 'Mohn', 'Rosmarin', 'Safran', 'Salbei', 'Bohnenkraut', 'Sesamsamen', 'Grüne Minze', 'Sternanis', 'Sumach',
            'Estragon', 'Thymian', 'Kurkuma', 'Vanille', 'Wasabi', 'Achiote', 'Ajwain', 'Aleppo-Pfeffer', 'Amchoor', 'Engelwurz',
            'Annatto', 'Asant', 'Schwarzer Kardamom', 'Kala Namak', 'Schabzigerklee', 'Karom', 'Kassia-Zimt', 'Selleriesalz', 'Colombo', 'Kubeben-Pfeffer',
            'Epazote', 'Paradieskörner', 'Selimkörner', 'Ysop', 'Gewürzlilie', 'Kokum', 'Korarima', 'Zitronenmyrte', 'Zitronenverbene', 'Kaffernlimette',
            'Langer Pfeffer', 'Liebstöckel', 'Mahlab', 'Malabathrum', 'Mastix', 'Schwarzkümmel', 'Njangsa', 'Pasilla', 'Perilla', 'Rosa Pfeffer',
            'Quatre Épices', 'Reisfeldkraut', 'Saflor', 'Kleiner Wiesenknopf', 'Szechuanpfeffer', 'Sauerampfer', 'Tonkabohne', 'Vietnamesischer Koriander', 'Akaziensamen', 'Weißer Pfeffer'
        ]
    },
    colors: {
        title: 'Einzigartige Farben',
        names: [
            'Azur', 'Magenta', 'Sepia', 'Blaugrün', 'Karmesinrot', 'Zyan', 'Indigo', 'Kastanienbraun', 'Marineblau', 'Olivgrün',
            'Orchidee', 'Pflaume', 'Lachsfarben', 'Siena', 'Silber', 'Hellbraun', 'Türkis', 'Violett', 'Weizen', 'Bernstein',
            'Amethyst', 'Aprikose', 'Aqua', 'Aquamarin', 'Rotbraun', 'Beige', 'Schwarz', 'Blau', 'Bronze', 'Braun',
            'Burgunderrot', 'Byzanz', 'Karminrot', 'Kirschrot', 'Himmelblau', 'Champagner', 'Holzkohle', 'Chartreuse', 'Schokolade', 'Kobaltblau',
            'Kaffee', 'Kupfer', 'Koralle', 'Mais', 'Creme', 'Smaragd', 'Erin', 'Fuchsia', 'Gold', 'Grau',
            'Grün', 'Harlekin', 'Heliotrop', 'Elfenbein', 'Jade', 'Jasmin', 'Gagat', 'Jonquil', 'Khaki', 'Lavendel',
            'Zitrone', 'Flieder', 'Limette', 'Leinen', 'Malachit', 'Malve', 'Minze', 'Maulbeere', 'Senf', 'Myrte',
            'Ocker', 'Onyx', 'Opal', 'Orange', 'Pfirsich', 'Perle', 'Immergrün', 'Rosa', 'Pistazie', 'Platin',
            'Puce', 'Kürbis', 'Lila', 'Himbeere', 'Rot', 'Rose', 'Rubin', 'Rotbraun', 'Rost', 'Safran',
            'Saphir', 'Scharlachrot', 'Muschel', 'Kleeblatt', 'Schiefer', 'Stahl', 'Taupe', 'Tiffany-Blau', 'Tomate', 'Topas'
        ]
    }
};

// Generate placeholder categories
for (let i = 6; i <= 40; i++) {
    const categoryKey = `category${i}`;
    const categoryData = {
        title: `Kategorie ${i}`,
        names: []
    };
    for (let j = 1; j <= 100; j++) {
        categoryData.names.push(`Kategorie ${i} Name ${j}`);
    }
    nameCategories[categoryKey] = categoryData;
}

document.addEventListener('DOMContentLoaded', () => {
    const categorySelect = document.getElementById('categorySelect');
    const generateBtn = document.getElementById('generateBtn');
    const resultsList = document.getElementById('resultsList');

    // Populate dropdown
    for (const key in nameCategories) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = nameCategories[key].title;
        categorySelect.appendChild(option);
    }

    // Fisher-Yates shuffle algorithm
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function generateNames() {
        const selectedCategoryKey = categorySelect.value;
        const names = [...nameCategories[selectedCategoryKey].names]; // Create a copy

        shuffleArray(names);

        const selectedNames = names.slice(0, 10);

        // Clear previous results
        resultsList.innerHTML = '';

        // Populate the list
        selectedNames.forEach(name => {
            const li = document.createElement('li');
            li.textContent = name;
            resultsList.appendChild(li);
        });
    }

    generateBtn.addEventListener('click', generateNames);

    // Initial generation on page load
    generateNames();
});
