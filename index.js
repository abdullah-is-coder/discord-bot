const { 
  Client, 
  GatewayIntentBits, 
  Events, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle 
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = "MTQ5MDI4MDI4NzQyOTcyMjI1NA.GV3JoD.bzSwd2ysMaV-Z77RAramRVYWoc2FRR95B7k0xI";
const STAFF_ROLE_ID = "1180853149465071737";

const inactivityTimers = new Map();

// 🎟️ When ticket is created
client.on(Events.ChannelCreate, async (channel) => {
  if (channel.name.startsWith("ticket")) {
    channel.send("📸 Send A Screenshot That U Have Subscribed To Ankush999YT");

    startInactivityTimer(channel);
  }
});

// 💬 When message is sent
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.channel.name.startsWith("ticket")) {

    // 🔄 Reset inactivity timer
    resetInactivityTimer(message.channel);

    // 📸 Screenshot detection
    if (message.attachments.size > 0) {
      const attachment = message.attachments.first();

      if (attachment.contentType && attachment.contentType.startsWith("image")) {

        const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});y(`https://discord.gg/XQZKzYErT7
⁠https://discord.com/channels/1298928220250570752/1307746449840275476
⁠https://discord.com/channels/1298928220250570752/1298928220959412246
Verify yourself in Linked Roles to gain access. Watch the tutorial on how to open links. Go to mc accounts and use the links to get id:pass in this format. If Too Many Requests issue then use Vpn(Proton Vpn).
Channel links are attached above.`);

       
        setTimeout(async () => {

          const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
              .setCustomId('yes_help')
              .setLabel('Yes')
              .setStyle(ButtonStyle.Success),

            new ButtonBuilder()
              .setCustomId('no_help')
              .setLabel('No')
              .setStyle(ButtonStyle.Danger)
          );

          message.channel.send({
            content: "Do you want staff help?",
            components: [row]
          });

        }, 120000);
      }
    }
  }
});

// 🔘 Button interaction
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'yes_help') {
    await interaction.reply({
      content: "🔔 Staff has been notified. Please wait.",
      ephemeral: true
    });

    interaction.channel.send(`<@&${STAFF_ROLE_ID}> User needs help!`);
  }

  if (interaction.customId === 'no_help') {
    await interaction.reply({
      content: "👍 Alright! Let us know if you need anything.",
      ephemeral: true
    });
  }
});

// ⏳ Start inactivity timer (30 hours)
function startInactivityTimer(channel) {
  const timeout = setTimeout(() => {
    channel.send("⏳ No activity for 30 hours. Closing this ticket...");

    setTimeout(() => {
      channel.delete().catch(() => {});
    }, 5000);

  }, 30 * 60 * 60 * 1000);

  inactivityTimers.set(channel.id, timeout);
}

// 🔄 Reset inactivity timer
function resetInactivityTimer(channel) {
  if (inactivityTimers.has(channel.id)) {
    clearTimeout(inactivityTimers.get(channel.id));
  }
  startInactivityTimer(channel);
}

client.login(TOKEN);