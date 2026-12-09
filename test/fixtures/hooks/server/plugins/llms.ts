export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('llms:generate', (_event, options) => {
    options.notes = [...(options.notes || []), 'Note added by the `llms:generate` hook']
    options.bom = true
  })

  nitroApp.hooks.hook('llms:generate:full', (_event, options, contents) => {
    options.bom = true
    contents.push('## Hook section\n\nContent added by the `llms:generate:full` hook.')
  })
})
