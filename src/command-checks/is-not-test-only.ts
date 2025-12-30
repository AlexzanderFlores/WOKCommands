import { Guild } from 'discord.js'
import Spacebot from '..'
import Command from '../Command'

export = (guild: Guild | null, command: Command, instance: Spacebot) => {
  const { testOnly } = command

  if (!testOnly) {
    return true
  }

  return guild && instance.testServers.includes(guild.id)
}
