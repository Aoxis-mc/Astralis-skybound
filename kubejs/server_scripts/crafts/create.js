ServerEvents.recipes(event => {
    // Table de correspondance [Entrée de base, Sortie de base]
    const conversionList = [
        ['minecraft:cobblestone', 'minecraft:gravel'],
        ['minecraft:gravel', 'minecraft:sand'],
        ['minecraft:sand', 'exdeorum:dust'],
        ['minecraft:netherrack', 'exdeorum:crushed_netherrack'],
        ['minecraft:end_stone', 'exdeorum:crushed_end_stone'],
        ['minecraft:blackstone', 'exdeorum:crushed_blackstone'],
        ['ae2:sky_stone_block', 'exdeorum:crushed_sky_stone'],
        ['minecraft:deepslate', 'exdeorum:crushed_deepslate'],
        ['minecraft:cobbled_deepslate', 'exdeorum:crushed_deepslate']
    ]

    conversionList.forEach(pair => {
        let baseIn = pair[0]
        let baseOut = pair[1]

        // 1. RECETTE DE BASE (Niveau 0 : 1 -> 1)
        // Exemple : netherrack -> crushed_netherrack
        if (!Item.of(baseIn).empty && !Item.of(baseOut).empty) {
            event.recipes.create.crushing(baseOut, baseIn)
        }

        // Préparation des noms pour les versions compressées
        let inName = baseIn.split(':')[1].replace('_block', '').replace('end_stone', 'endstone')
        let outName = baseOut.split(':')[1]

        // 2. BOUCLE POUR LES COMPRESSÉS (Niveaux 1 à 9)
        for (let i = 1; i <= 9; i++) {
            let input = (i === 1) ? `compressium:${inName}_1` : `compressium:${inName}_${i}`
            
            // Check alternatif pour ExDeorum (compressed_deepslate par exemple)
            if (Item.of(input).empty && i === 1) input = `exdeorum:compressed_${inName}`
            
            if (Item.of(input).empty) continue

            let output;
            if (i === 1) {
                // Règle : x1 -> 9x Base (ex: cobblestone_1 -> 9x gravel)
                output = Item.of(baseOut, 9)
            } else {
                // Règle : x2+ -> 9x version compressée de la sortie (ex: netherrack_2 -> 9x compressed_crushed_netherrack)
                let prevLevel = i - 1
                let outCompressed = ''

                if (prevLevel === 1) {
                    // On teste les formats possibles pour le résultat niveau 1
                    let formatEx = `exdeorum:compressed_${outName}`
                    let formatComp = `compressium:${outName}_1`
                    outCompressed = !Item.of(formatEx).empty ? formatEx : formatComp
                } else {
                    outCompressed = `compressium:${outName}_${prevLevel}`
                }

                // Si trouvé, on donne 9x le compressé, sinon 9x la base (fail-safe)
                output = !Item.of(outCompressed).empty ? Item.of(outCompressed, 9) : Item.of(baseOut, 9)
            }

            if (!output.empty) {
                event.recipes.create.crushing(output, input)
            }
        }
    })
})