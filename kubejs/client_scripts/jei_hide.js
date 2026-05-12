JEIEvents.hideItems(event => {

  const global_hide = [
    'exdeorum:mechanical_sieve',
    'exdeorum:mechanical_hammer',
    'exdeorum:compressed_gravel',
  ]

  const unify = [
    // electrum
    'createaddition:electrum_ingot',
    'immersiveengineering:ingot_electrum',
    'createaddition:electrum_nugget',
    'immersiveengineering:nugget_electrum',
    'createaddition:electrum_block',
    'immersiveengineering:storage_electrum',
    'immersiveengineering:dust_electrum',
    'createaddition:electrum_sheet',
    'immersiveengineering:plate_electrum',
    'immersiveengineering:wire_electrum',
    // lead
    'embers:lead_ingot',
    'immersiveengineering:ingot_lead',
    'mekanism:ingot_lead',
    'thermal:lead_ingot',
    'mekanism:nugget_lead',
    'embers:lead_nugget',
    'immersiveengineering:nugget_lead',
    'thermal:lead_nugget',
    'embers:lead_block',
    'immersiveengineering:storage_lead',
    'mekanism:block_lead',
    'thermal:lead_block',
    'immersiveengineering:dust_lead',
    'mekanism:dust_lead',
    'embers:raw_lead',
    'immersiveengineering:raw_lead',
    'mekanism:raw_lead',
    'thermal:raw_lead',
    'embers:raw_lead_block',
    'immersiveengineering:raw_block_lead',
    'mekanism:block_raw_lead',
    'thermal:raw_lead_block',
    'embers:lead_ore',
    'immersiveengineering:ore_lead',
    'mekanism:lead_ore',
    'thermal:lead_ore',
    'embers:deepslate_lead_ore',
    'immersiveengineering:deepslate_ore_lead',
    'mekanism:deepslate_lead_ore',
    'thermal:deepslate_lead_ore',
    // Silver
    'eidolon:silver_ingot',
    'embers:silver_ingot',
    'immersiveengineering:ingot_silver',
    'eidolon:silver_nugget',
    'embers:silver_nugget',
    'immersiveengineering:nugget_silver',
    'eidolon:silver_block',
    'embers:silver_block',
    'immersiveengineering:storage_silver',
    'immersiveengineering:dust_silver',
    'eidolon:raw_silver',
    'embers:raw_silver',
    'immersiveengineering:raw_silver',
    'eidolon:raw_silver_block',
    'embers:raw_silver_block',
    'immersiveengineering:raw_block_silver',
    'eidolon:silver_ore',
    'embers:silver_ore',
    'immersiveengineering:ore_silver',
    'eidolon:deep_silver_ore',
    'embers:deepslate_silver_ore',
    'immersiveengineering:deepslate_ore_silver',
    // Nickel
    'immersiveengineering:ingot_nickel',
    'immersiveengineering:nugget_nickel',
    'immersiveengineering:storage_nickel',
    'immersiveengineering:dust_nickel',
    'immersiveengineering:raw_nickel',
    'immersiveengineering:raw_block_nickel',
    'immersiveengineering:ore_nickel',
    'immersiveengineering:deepslate_ore_nickel',
    'immersiveengineering:plate_nickel',
    // Uranium
    'immersiveengineering:ingot_uranium',
    'immersiveengineering:nugget_uranium',
    'immersiveengineering:storage_uranium',
    'immersiveengineering:dust_uranium',
    'immersiveengineering:raw_uranium',
    'immersiveengineering:raw_block_uranium',
    'immersiveengineering:ore_uranium',
    'immersiveengineering:deepslate_ore_uranium',

    'bigreactors:yellorium_ingot',
    'bigreactors:yellorium_block',
    'bigreactors:yellorium_dust',
    'bigreactors:raw_yellorium',
    'bigreactors:raw_yellorium_block',
    'bigreactors:yellorite_ore',
    'bigreactors:deepslate_yellorite_ore',
    //Tin
    'mekanism:ingot_tin',
    'mekanism:nugget_tin',
    'mekanism:block_tin',
    'mekanism:dust_tin',
    'mekanism:raw_tin',
    'mekanism:block_raw_tin',
    'mekanism:tin_ore',
    'mekanism:deepslate_tin_ore',
    // Bronze
    'mekanism:ingot_bronze',
    'mekanism:nugget_bronze',
    'mekanism:block_bronze',
    'mekanism:dust_bronze',
    // Steel
    'tconstruct:steel_ingot',
    'immersiveengineering:ingot_steel',
    'immersiveengineering:nugget_steel',
    'tconstruct:steel_nugget',
    'immersiveengineering:storage_steel',
    'tconstruct:steel_block',
    'immersiveengineering:dust_steel',
    // Constantan
    'immersiveengineering:ingot_constantan',
    'immersiveengineering:nugget_constantan',
    'immersiveengineering:storage_constantan',
    'immersiveengineering:dust_constantan',
    'immersiveengineering:plate_constantan',
    // Plates
    'immersiveengineering:plate_copper',
    'embers:copper_plate',
    'create:copper_sheet',
    'immersiveengineering:plate_iron',
    'immersiveengineering:plate_lead',
    'embers:silver_plate',
    'embers:iron_plate',
    'create:iron_sheet',
    'immersiveengineering:plate_gold',
    'create:golden_sheet',
    'createdeco:zinc_sheet',
    'createdeco:netherite_sheet',
    'embers:lead_plate',
    // Gears
    'industrialforegoing:iron_gear',
    'industrialforegoing:gold_gear',
    'industrialforegoing:diamond_gear',
    'industrialforegoing:netherite_gear',
    // Misc
    'immersiveengineering:slag',
    'immersiveengineering:coal_coke',
    'immersiveengineering:coke',
    'immersiveengineering:wire_copper',
    'tconstruct:netherite_nugget',
    'createdeco:netherite_nugget',
    'immersiveengineering:nugget_copper',
    'pneumaticcraft:copper_nugget',
    'enderio:powdered_copper',
    'immersiveengineering:dust_iron',
    'mekanism:dust_iron',
    'mekanism:dust_gold',
    'mekanism:dust_diamond',
    'mekanism:dust_netherite',
  ]

  unify.forEach(item => event.hide(item))
  global_hide.forEach(item => event.hide(item))

  // AE2 facades (regex obligatoire)
  event.hide(/ae2:facade/)
})


JEIEvents.addItems(event => {

    event.add([
        Item.of('ae2:facade', '{item:"minecraft:stone"}')
    ])
})