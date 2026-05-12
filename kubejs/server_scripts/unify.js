ServerEvents.recipes( unify => {

    /**************************** Functions ****************************/
    function replaceIO(input, output){
        unify.replaceInput({}, input, output)
        unify.replaceOutput({}, input, output)
    }

    /**************************** INGOTS ****************************/
    ["#forge:ingots/electrum", 'createaddition:electrum_ingot', 'immersiveengineering:ingot_electrum', 'thermal:electrum_ingot'].forEach(i => {replaceIO(i, 'thermal:electrum_ingot')});
    ["#forge:ingots/lead", 'embers:lead_ingot', 'immersiveengineering:ingot_lead', 'mekanism:ingot_lead','thermal:lead_ingot','eidolon:lead_ingot'].forEach(i => {replaceIO(i, 'eidolon:lead_ingot')});
    ["#forge:ingots/silver", 'eidolon:silver_ingot', 'embers:silver_ingot', 'immersiveengineering:ingot_silver','thermal:silver_ingot'].forEach(i => {replaceIO(i, 'thermal:silver_ingot')});
    ["#forge:ingots/nickel", 'immersiveengineering:ingot_nickel', 'thermal:nickel_ingot'].forEach(i => {replaceIO(i, 'thermal:nickel_ingot')});
    ["#forge:ingots/uranium", 'immersiveengineering:ingot_uranium', 'mekanism:ingot_uranium'].forEach(i => {replaceIO(i, 'mekanism:ingot_uranium')});
    ["#forge:ingots/constantan", 'immersiveengineering:ingot_constantan', 'thermal:constantan_ingot'].forEach(i => {replaceIO(i, 'thermal:constantan_ingot')});
    ["#forge:ingots/steel", 'immersiveengineering:ingot_steel', 'tconstruct:steel_ingot', 'mekanism:ingot_steel'].forEach(i => {replaceIO(i, 'mekanism:ingot_steel')});
    ["#forge:ingots/bronze", 'mekanism:ingot_bronze', 'thermal:bronze_ingot'].forEach(i => {replaceIO(i, 'thermal:bronze_ingot')});
    ["#forge:ingots/tin", 'mekanism:ingot_tin', 'thermal:tin_ingot'].forEach(i => {replaceIO(i, 'thermal:tin_ingot')});

    /**************************** NUGGETS ****************************/
    ["#forge:nuggets/electrum", 'createaddition:electrum_nugget', 'immersiveengineering:nugget_electrum', 'thermal:electrum_nugget'].forEach(i => {replaceIO(i, 'thermal:electrum_nugget')});
    ["#forge:nuggets/lead", 'mekanism:nugget_lead', 'embers:lead_nugget', 'immersiveengineering:nugget_lead','thermal:lead_nugget','eidolon:lead_nugget'].forEach(i => {replaceIO(i, 'eidolon:lead_nugget')});
    ["#forge:nuggets/silver", 'eidolon:silver_nugget', 'embers:silver_nugget', 'immersiveengineering:nugget_silver','thermal:silver_nugget'].forEach(i => {replaceIO(i, 'thermal:silver_nugget')});
    ["#forge:nuggets/nickel", 'immersiveengineering:nugget_nickel', 'thermal:nickel_nugget'].forEach(i => {replaceIO(i, 'thermal:nickel_nugget')});
    ["#forge:nuggets/uranium", 'immersiveengineering:nugget_uranium', 'mekanism:nugget_uranium'].forEach(i => {replaceIO(i, 'mekanism:nugget_uranium')});
    ["#forge:nuggets/constantan", 'immersiveengineering:nugget_constantan', 'thermal:constantan_nugget'].forEach(i => {replaceIO(i, 'thermal:constantan_nugget')});
    ["#forge:nuggets/steel", 'immersiveengineering:nugget_steel', 'tconstruct:steel_nugget', 'mekanism:nugget_steel'].forEach(i => {replaceIO(i, 'mekanism:nugget_steel')});
    ["#forge:nuggets/bronze", 'mekanism:nugget_bronze', 'thermal:bronze_nugget'].forEach(i => {replaceIO(i, 'thermal:bronze_nugget')});
    ["#forge:nuggets/tin", 'mekanism:nugget_tin', 'thermal:tin_nugget'].forEach(i => {replaceIO(i, 'thermal:tin_nugget')});
    ["#forge:nuggets/copper", 'immersiveengineering:nugget_copper', 'pneumaticcraft:copper_nugget', 'thermal:copper_nugget'].forEach(i => {replaceIO(i, 'thermal:copper_nugget')});
    ["#forge:nuggets/netherite", 'createdeco:netherite_nugget', 'tconstruct:netherite_nugget', 'thermal:netherite_nugget'].forEach(i => {replaceIO(i, 'thermal:netherite_nugget')});

    /**************************** BLOCKS ****************************/
    ["#forge:storage_blocks/electrum", 'createaddition:electrum_block', 'immersiveengineering:storage_electrum', 'thermal:electrum_block'].forEach(i => {replaceIO(i, 'thermal:electrum_block')});
    ["#forge:storage_blocks/lead", 'embers:lead_block', 'immersiveengineering:storage_lead', 'mekanism:block_lead','thermal:lead_block','eidolon:lead_block'].forEach(i => {replaceIO(i, 'eidolon:lead_block')});
    ["#forge:storage_blocks/silver", 'eidolon:silver_block', 'embers:silver_block', 'immersiveengineering:storage_silver','thermal:silver_block'].forEach(i => {replaceIO(i, 'thermal:silver_block')});
    ["#forge:storage_blocks/nickel", 'immersiveengineering:storage_nickel', 'thermal:nickel_block'].forEach(i => {replaceIO(i, 'thermal:nickel_block')});
    ["#forge:storage_blocks/uranium", 'immersiveengineering:storage_uranium', 'mekanism:block_uranium'].forEach(i => {replaceIO(i, 'mekanism:block_uranium')});
    ["#forge:storage_blocks/constantan", 'immersiveengineering:storage_constantan', 'thermal:constantan_block'].forEach(i => {replaceIO(i, 'thermal:constantan_block')});
    ["#forge:storage_blocks/steel", 'immersiveengineering:storage_steel', 'tconstruct:steel_block', 'mekanism:block_steel'].forEach(i => {replaceIO(i, 'mekanism:block_steel')});
    ["#forge:storage_blocks/bronze", 'mekanism:block_bronze', 'thermal:bronze_block'].forEach(i => {replaceIO(i, 'thermal:bronze_block')});
    ["#forge:storage_blocks/tin", 'mekanism:block_tin', 'thermal:tin_block'].forEach(i => {replaceIO(i, 'thermal:tin_block')});

    /**************************** DUSTS ****************************/
    ["#forge:dusts/electrum", 'immersiveengineering:dust_electrum', 'thermal:electrum_dust'].forEach(i => {replaceIO(i, 'thermal:electrum_dust')});
    ["#forge:dusts/lead", 'immersiveengineering:dust_lead', 'thermal:lead_dust', 'mekanism:dust_lead'].forEach(i => {replaceIO(i, 'thermal:lead_dust')});
    ["#forge:dusts/silver", 'immersiveengineering:dust_silver', 'thermal:silver_dust'].forEach(i => {replaceIO(i, 'thermal:silver_dust')});
    ["#forge:dusts/nickel", 'immersiveengineering:dust_nickel', 'thermal:nickel_dust'].forEach(i => {replaceIO(i, 'thermal:nickel_dust')});
    ["#forge:dusts/uranium", 'immersiveengineering:dust_uranium', 'mekanism:dust_uranium'].forEach(i => {replaceIO(i, 'mekanism:dust_uranium')});
    ["#forge:dusts/constantan", 'immersiveengineering:dust_constantan', 'thermal:constantan_dust'].forEach(i => {replaceIO(i, 'thermal:constantan_dust')});
    ["#forge:dusts/steel", 'immersiveengineering:dust_steel', 'mekanism:dust_steel'].forEach(i => {replaceIO(i, 'mekanism:dust_steel')});
    ["#forge:dusts/bronze", 'mekanism:dust_bronze', 'thermal:bronze_dust'].forEach(i => {replaceIO(i, 'thermal:bronze_dust')});
    ["#forge:dusts/tin", 'mekanism:dust_tin', 'thermal:tin_dust'].forEach(i => {replaceIO(i, 'thermal:tin_dust')});
    ["#forge:dusts/copper", 'enderio:powdered_copper', 'mekanism:dust_copper', 'thermal:copper_dust'].forEach(i => {replaceIO(i, 'thermal:copper_dust')});
    ["#forge:dusts/iron", 'immersiveengineering:dust_iron', 'mekanism:dust_iron', 'thermal:iron_dust'].forEach(i => {replaceIO(i, 'thermal:iron_dust')});
    ["#forge:dusts/gold", 'mekanism:dust_gold', 'thermal:gold_dust'].forEach(i => {replaceIO(i, 'thermal:gold_dust')});
    ["#forge:dusts/diamond", 'mekanism:dust_diamond', 'thermal:diamond_dust'].forEach(i => {replaceIO(i, 'thermal:diamond_dust')});
    ["#forge:dusts/netherite", 'mekanism:dust_netherite', 'thermal:netherite_dust'].forEach(i => {replaceIO(i, 'thermal:diamond_dust')});

    /**************************** GEARS ****************************/
    ["#forge:gears/wooden", 'hammerlib:gears/wooden', 'enderio:wood_gear'].forEach(i => {replaceIO(i, 'enderio:wood_gear')});
    ["#forge:gears/copper", 'hammerlib:gears/copper', 'thermal:copper_gear'].forEach(i => {replaceIO(i, 'thermal:copper_gear')});
    ["#forge:gears/iron", 'hammerlib:gears/iron', 'industrialforegoing:iron_gear', 'thermal:iron_gear'].forEach(i => {replaceIO(i, 'thermal:iron_gear')});
    ["#forge:gears/gold", 'hammerlib:gears/gold', 'industrialforegoing:gold_gear', 'thermal:gold_gear'].forEach(i => {replaceIO(i, 'thermal:gold_gear')});
    ["#forge:gears/diamond", 'hammerlib:gears/diamond', 'industrialforegoing:diamond_gear', 'thermal:diamond_gear'].forEach(i => {replaceIO(i, 'thermal:diamond_gear')});
    ["#forge:gears/netherite", 'hammerlib:gears/netherite', 'industrialforegoing:netherite_gear', 'thermal:netherite_gear'].forEach(i => {replaceIO(i, 'thermal:netherite_gear')});


    /**************************** PLATES ****************************/
    ["#forge:plates/electrum", 'createaddition:electrum_sheet', 'immersiveengineering:plate_electrum', 'thermal:electrum_plate'].forEach(i => {replaceIO(i, 'thermal:electrum_plate')});
    ["#forge:plates/lead", 'embers:lead_plate', 'immersiveengineering:plate_lead', 'thermal:lead_plate'].forEach(i => {replaceIO(i, 'thermal:lead_plate')});
    ["#forge:plates/silver", 'embers:silver_plate', 'immersiveengineering:plate_silver', 'thermal:silver_plate'].forEach(i => {replaceIO(i, 'thermal:silver_plate')});
    ["#forge:plates/nickel", 'immersiveengineering:plate_nickel', 'thermal:nickel_plate'].forEach(i => {replaceIO(i, 'thermal:nickel_plate')});
    ["#forge:plates/constantan", 'immersiveengineering:plate_constantan', 'thermal:constantan_plate'].forEach(i => {replaceIO(i, 'thermal:constantan_plate')});
    ["#forge:plates/copper", 'immersiveengineering:plate_copper', 'embers:copper_plate', 'create:copper_sheet', 'thermal:copper_plate'].forEach(i => {replaceIO(i, 'thermal:copper_plate')});
    ["#forge:plates/iron", 'immersiveengineering:plate_iron', 'embers:iron_plate', 'create:iron_sheet', 'thermal:iron_plate'].forEach(i => {replaceIO(i, 'thermal:iron_plate')});
    ["#forge:plates/gold", 'immersiveengineering:plate_gold', 'create:golden_sheet', 'thermal:gold_plate'].forEach(i => {replaceIO(i, 'thermal:gold_plate')});
    ["#forge:plates/zinc", 'createdeco:zinc_sheet', 'createaddition:zinc_sheet'].forEach(i => {replaceIO(i, 'createaddition:zinc_sheet')});
    ["#forge:plates/netherite", 'createdeco:netherite_sheet', 'thermal:netherite_plate'].forEach(i => {replaceIO(i, 'thermal:netherite_plate')});

    /**************************** WIRES ****************************/
    ["#forge:wires/electrum", 'immersiveengineering:wire_electrum', 'createaddition:electrum_wire'].forEach(i => {replaceIO(i, 'createaddition:electrum_wire')});
    ["#forge:wires/copper", 'immersiveengineering:wire_copper', 'createaddition:copper_wire'].forEach(i => {replaceIO(i, 'createaddition:copper_wire')});

    /**************************** ORES ****************************/
    ['embers:lead_ore', 'immersiveengineering:ore_lead','mekanism:lead_ore','thermal:lead_ore','eidolon:lead_ore'].forEach(i => {replaceIO(i, 'eidolon:lead_ore')});
    ['eidolon:silver_ore', 'embers:silver_ore','immersiveengineering:ore_silver','thermal:silver_ore'].forEach(i => {replaceIO(i, 'thermal:silver_ore')});
    ['immersiveengineering:ore_nickel', 'thermal:nickel_ore'].forEach(i => {replaceIO(i, 'thermal:nickel_ore')});
    ['immersiveengineering:ore_uranium', 'mekanism:uranium_ore'].forEach(i => {replaceIO(i, 'mekanism:uranium_ore')});
    ['mekanism:tin_ore', 'thermal:tin_ore'].forEach(i => {replaceIO(i, 'thermal:tin_ore')});


    /**************************** DEEPSLATE ORES ****************************/
    ['embers:deepslate_lead_ore', 'immersiveengineering:deepslate_ore_lead','mekanism:deepslate_lead_ore','thermal:deepslate_lead_ore','eidolon:deep_lead_ore'].forEach(i => {replaceIO(i, 'eidolon:deep_lead_ore')});
    ['eidolon:deep_silver_ore', 'embers:deepslate_silver_ore','immersiveengineering:deepslate_ore_silver','thermal:deepslate_silver_ore'].forEach(i => {replaceIO(i, 'thermal:deepslate_silver_ore')});
    ['immersiveengineering:deepslate_ore_nickel', 'thermal:deepslate_nickel_ore'].forEach(i => {replaceIO(i, 'thermal:deepslate_nickel_ore')});
    ['immersiveengineering:deepslate_ore_uranium', 'mekanism:deepslate_uranium_ore'].forEach(i => {replaceIO(i, 'mekanism:deepslate_uranium_ore')});
    ['mekanism:deepslate_tin_ore', 'thermal:deepslate_tin_ore'].forEach(i => {replaceIO(i, 'thermal:deepslate_tin_ore')});

    /**************************** RAWS ****************************/
    ['#forge:raw_materials/lead', 'embers:raw_lead', 'immersiveengineering:raw_lead','mekanism:raw_lead','thermal:raw_lead','eidolon:raw_lead'].forEach(i => {replaceIO(i,'eidolon:raw_lead')});
    ['#forge:raw_materials/silver', 'eidolon:raw_silver', 'embers:raw_silver','immersiveengineering:raw_silver','thermal:raw_silver'].forEach(i => {replaceIO(i,'thermal:raw_silver')});
    ['#forge:raw_materials/nickel', 'immersiveengineering:raw_nickel', 'thermal:raw_nickel'].forEach(i => {replaceIO(i,'thermal:raw_nickel')});
    ['#forge:raw_materials/uranium', 'immersiveengineering:raw_uranium', 'mekanism:raw_uranium'].forEach(i => {replaceIO(i,'mekanism:raw_uranium')});
    ['#forge:raw_materials/tin', 'mekanism:raw_tin', 'thermal:raw_tin'].forEach(i => {replaceIO(i,'thermal:raw_tin')});

    /**************************** RAWS BLOCK ****************************/
    ['#forge:storage_blocks/raw_lead', 'embers:raw_lead_block', 'immersiveengineering:raw_block_lead','mekanism:block_raw_lead','thermal:raw_lead_block','eidolon:raw_lead_block'].forEach(i => {replaceIO(i,'eidolon:raw_lead_block')});
    ['#forge:storage_blocks/raw_silver', 'eidolon:raw_silver_block', 'embers:raw_silver_block','immersiveengineering:raw_block_silver','thermal:raw_silver_block'].forEach(i => {replaceIO(i,'thermal:raw_silver_block')});
    ['#forge:storage_blocks/raw_nickel', 'immersiveengineering:raw_block_nickel', 'thermal:raw_nickel_block'].forEach(i => {replaceIO(i,'thermal:raw_nickel_block')});
    ['#forge:storage_blocks/raw_uranium', 'immersiveengineering:raw_block_uranium', 'mekanism:block_raw_uranium'].forEach(i => {replaceIO(i,'mekanism:block_raw_uranium')});
    ['#forge:storage_blocks/raw_tin', 'mekanism:block_raw_tin', 'thermal:raw_tin_block'].forEach(i => {replaceIO(i,'thermal:raw_tin_block')});

    /**************************** OTHER ****************************/
    ['#forge:slag', 'immersiveengineering:slag', 'thermal:slag'].forEach(i => {replaceIO(i,'thermal:slag')});
    ['#forge:coal_coke', 'immersiveengineering:coal_coke', 'thermal:coal_coke'].forEach(i => {replaceIO(i,'thermal:coal_coke')});
    ['#forge:storage_blocks/coal_coke', 'immersiveengineering:coke', 'thermal:coal_coke_block'].forEach(i => {replaceIO(i,'thermal:coal_coke_block')});


})