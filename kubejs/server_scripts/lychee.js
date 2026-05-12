ServerEvents.recipes(event => {

    event.custom({
        "type": "lychee:block_interacting",
        "item_in": {
            "item": "malum:blighted_gunk"
        },
        "block_in": "minecraft:dirt",
        "post": [
            {
                "type": "place",
                "block": "malum:blighted_earth"
            },
            {
                "type": "execute",
                "command": "particle minecraft:ash ~ ~0.5 ~ 0.2 0.2 0.2 0.05 100"
            },
            {
                "type": "execute",
                "command": "playsound malum:alteration_plinth_alters voice @a ~ ~ ~ 0.2 2"
            },
        ]
    })

    event.custom({
        "type": "lychee:item_burning",
        "item_in": { "tag": "minecraft:logs" },
        "contextual": [
            {
                "type": "chance",
                "chance": 0.33
            }
        ],
        "post": [
            {
                "type": "drop_item",
                "item": "supplementaries:ash"
            }
        ]
    })

})