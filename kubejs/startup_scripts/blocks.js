StartupEvents.registry('block', block => {
    
    // Block x2
    block.create('compressium:dust_2')
        .displayName('Compressed Dust (x2)')
        .soundType('sand')
        .hardness(0.5)
        .tagBlock('mineable/shovel')
        .textureAll('compressium:block/dust_2')

    // Block
    block.create('exdeorum:crushed_sky_stone')
        .displayName('Crushed Sky Stone')
        .soundType('sand')
        .hardness(0.3)
        .tagBlock('mineable/shovel')
        .textureAll('astralis:block/crushed_sky_stone')

    block.create('exdeorum:compressed_crushed_sky_stone')
        .displayName('Compressed Crushed Sky Stone')
        .soundType('sand')
        .hardness(0.5)
        .tagBlock('mineable/shovel')
        .textureAll('astralis:block/compressed_crushed_sky_stone')

    block.create('exdeorum:compressed_sky_stone')
        .displayName('Compressed Sky Stone')
        .soundType('stone')
        .hardness(0.7)
        .tagBlock('mineable/pickaxe')
        .textureAll('astralis:block/compressed_sky_stone')
})