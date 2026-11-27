// const Discord = require('discord.js')
require('dotenv').config({ quiet: true })
const i18n = require('i18n')
const { Client, ActivityType, Collection } = require('discord.js')
const client = new Client({ intents: 53608447 })
const config = require('./config.json')
const { readdirSync } = require("node:fs");

client.slashCommands = new Collection();

for (const file of readdirSync(`./events`).filter(f => f.endsWith(".js"))) {
    const event = require(`./events/${file}`);

    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args, client));
    } else {
        client.on(event.name, (...args) => event.execute(...args, client));
    }
}

client.once('clientReady', async() => {
    console.log(`Todo listo. ClientTag: ${client.user.tag}`)

    client.user.setActivity("Games", {
        type: ActivityType.Playing
    });

    await require("./handlers/slashHandler").loadSlash(client);
})

// client.on('interactionCreate', async interaction => {
//     if (!interaction.isCommand()) return

//     const { commandName } = interaction

//     if (commandName == 'ping') {
//         await interaction.reply('Pong!')
//     }
// })

// client.login(process.env.token)
client.login(config.token)