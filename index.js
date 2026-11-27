// const Discord = require('discord.js')
require('dotenv').config()
const i18n = require('i18n')
const { Client, ActivityType, Collection } = require('discord.js')
const client = new Client({ intents: 53608447 })
const config = require('./config.json')

client.slashCommands = new Collection();

require("./handlers/eventHandler").loadEvents(client);

client.once('clientReady', async() => {
    await require("./handlers/slashHandler").loadSlash(client);
})

// client.login(process.env.token)
client.login(config.token)