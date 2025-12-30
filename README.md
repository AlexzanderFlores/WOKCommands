# Spacebot

Spacebot is a modern, feature-rich Discord.js command handler library. Built on Discord.js v14, it provides an easy-to-use framework for creating Discord bots with slash commands, permissions, cooldowns, and more.

## Features

- ✨ **Modern Discord.js v14** - Built for the latest Discord features
- 🎯 **Slash Commands** - Full support for Discord's slash commands
- 📝 **Prefix Commands** - Traditional message-based commands
- 🔒 **Permission System** - Role and permission-based command restrictions
- ⏱️ **Cooldown System** - Per-user and global cooldowns with MongoDB persistence
- 🌍 **Multi-Language Support** - Built-in internationalization
- 🎨 **Category System** - Organize commands with custom categories
- 🗄️ **MongoDB Integration** - Optional database support for persistence
- 📦 **TypeScript Support** - Full TypeScript support with type definitions

## Installation

**NPM**

```bash
npm install spacebot
```

**Yarn**

```bash
yarn add spacebot
```

## Quick Start

```javascript
const { Client, IntentsBitField } = require('discord.js');
const Spacebot = require('spacebot');
const path = require('path');

const client = new Client({
  intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent,
  ],
});

client.on('ready', () => {
  new Spacebot(client, {
    commandsDir: path.join(__dirname, 'commands'),
    featuresDir: path.join(__dirname, 'features'),
    testServers: ['YOUR_TEST_SERVER_ID'],
    botOwners: ['YOUR_USER_ID'],
    mongoUri: process.env.MONGO_URI, // Optional
  });
});

client.login(process.env.BOT_TOKEN);
```

## Creating Commands

### Slash Command Example

```javascript
module.exports = {
  category: 'Utility',
  description: 'Ping command',

  slash: true, // or 'both' for slash and prefix

  callback: ({ interaction }) => {
    return 'Pong!';
  },
};
```

### Prefix Command Example

```javascript
module.exports = {
  category: 'Utility',
  description: 'Ping command',

  aliases: ['pong'],

  callback: ({ message }) => {
    return 'Pong!';
  },
};
```

## Configuration Options

| Option | Type | Description | Default |
|--------|------|-------------|---------|
| `commandsDir` | string | Absolute path to commands directory | Required |
| `featuresDir` | string | Absolute path to features directory | Optional |
| `mongoUri` | string | MongoDB connection URI | Optional |
| `testServers` | string[] | Guild IDs for testing commands | [] |
| `botOwners` | string[] | User IDs of bot owners | [] |
| `defaultLanguage` | string | Default language for messages | 'english' |
| `ephemeral` | boolean | Slash commands reply ephemerally | true |
| `showWarns` | boolean | Show warning messages | true |
| `typeScript` | boolean | Enable TypeScript support | false |

## Command Options

### Basic Options
- `category` - Command category for organization
- `description` - Command description (required for slash commands)
- `aliases` / `names` - Alternative command names
- `slash` - Enable as slash command (true, false, or 'both')

### Permissions & Access
- `permissions` / `requiredPermissions` - Required Discord permissions
- `requireRoles` - Require specific roles
- `ownerOnly` - Restrict to bot owners only
- `guildOnly` - Disable in DMs
- `testOnly` - Only available in test servers

### Arguments
- `minArgs` - Minimum required arguments
- `maxArgs` - Maximum allowed arguments
- `expectedArgs` - Argument format string
- `syntaxError` - Custom error messages per language

### Advanced
- `cooldown` - Per-user cooldown (e.g., "5s", "1m")
- `globalCooldown` - Global cooldown (minimum 1m)
- `hidden` - Hide from help command
- `options` - Slash command options array

## Documentation

For detailed documentation, examples, and guides, visit our [GitHub repository](https://github.com/VicToMeyeZR/WOKCommands).

## Support

If you need help or have questions, please open an issue on our [GitHub repository](https://github.com/VicToMeyeZR/WOKCommands/issues).

## Migration from WOKCommands

Spacebot is a modernized fork of WOKCommands with the following improvements:
- Updated to Discord.js v14
- Modern ES modules and TypeScript support
- Improved performance and reliability
- Updated database collection names (prefix: `spacebot-` instead of `wokcommands-`)

To migrate, simply:
1. Update your imports from `wokcommands` to `spacebot`
2. Update class name from `WOKCommands` to `Spacebot`
3. Install the latest dependencies

## License

MIT License - see LICENSE file for details.
