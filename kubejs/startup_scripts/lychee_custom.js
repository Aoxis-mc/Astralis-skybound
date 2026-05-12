// TEST DE DIAGNOSTIC — vérifie que LycheeEvents fonctionne
LycheeEvents.customCondition('ash_per_item_chance', event => {
    event.condition.testFunc = (recipe, ctx, times) => {
        console.log('[ASH DEBUG] condition appelée, times=' + times)
        // Retourne toujours times pour forcer le passage
        return times
    }
    event.cancel()
})

LycheeEvents.customAction('drop_ash_per_item', event => {
    event.action.applyFunc = (recipe, ctx, times) => {
        console.log('[ASH DEBUG] action appelée')
        let entity = ctx.getParam('this_entity')
        console.log('[ASH DEBUG] entity=' + entity)
    }
    event.cancel()
})