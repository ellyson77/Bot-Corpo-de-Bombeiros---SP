// index.js
import { Client, GatewayIntentBits, EmbedBuilder, SlashCommandBuilder, Routes, REST, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';
import 'dotenv/config';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const commands = [
  new SlashCommandBuilder()
    .setName('bobm')
    .setDescription('Registrar uma ocorrência do Corpo de Bombeiros Militar'),
];

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

// 📋 Registra o comando na API do Discord
(async () => {
  try {
    console.log('Registrando comandos...');
    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );
    console.log('Comando /bobm registrado com sucesso!');
  } catch (error) {
    console.error(error);
  }
})();

// 🔥 Evento principal
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'bobm') {
    const modal = new ModalBuilder()
      .setCustomId('bobm_modal')
      .setTitle('Registro de Ocorrência - BOBM');

    const oficiais = new TextInputBuilder()
      .setCustomId('oficiais')
      .setLabel('Oficiais Presentes')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const unidade = new TextInputBuilder()
      .setCustomId('unidade')
      .setLabel('Unidade')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const local = new TextInputBuilder()
      .setCustomId('local')
      .setLabel('Local da Ocorrência')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const relato = new TextInputBuilder()
      .setCustomId('relato')
      .setLabel('Relato da Ocorrência')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);

    const cidadao = new TextInputBuilder()
      .setCustomId('cidadao')
      .setLabel('Nome do Cidadão(ã)')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);


    // adicionando campos
    modal.addComponents(
      new ActionRowBuilder().addComponents(oficiais),
      new ActionRowBuilder().addComponents(unidade),
      new ActionRowBuilder().addComponents(local),
      new ActionRowBuilder().addComponents(relato),
      new ActionRowBuilder().addComponents(cidadao),
    );

    await interaction.showModal(modal);
  }
});

// 🧾 Quando o formulário é enviado
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isModalSubmit()) return;
  if (interaction.customId !== 'bobm_modal') return;

  const oficiais = interaction.fields.getTextInputValue('oficiais');
  const unidade = interaction.fields.getTextInputValue('unidade');
  const horario = interaction.fields.getTextInputValue('local');
  const relato = interaction.fields.getTextInputValue('relato');
  const cidadao = interaction.fields.getTextInputValue('cidadao');

  const embed = new EmbedBuilder()
    .setTitle('🚒 BOBM - Boletim de Ocorrência do Corpo de Bombeiros Militar')
    .setColor('Red')
    .addFields(
      { name: '👨‍🚒 Oficiais Presentes', value: oficiais, inline: false },
      { name: '🏢 Unidade', value: unidade, inline: true },
      { name: '🕒 Local e Horário da Ocorrência', value: horario, inline: true },
      { name: '🧾 Relato da Ocorrência', value: relato, inline: false },
      { name: '🧑‍🤝‍🧑 Nome do Cidadão(ã)', value: cidadao, inline: true },
    )
    .setFooter({ text: `Registrado por ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
    .setTimestamp();

  const channel = await client.channels.fetch(process.env.CANAL_BOBM);
  await channel.send({ embeds: [embed] });

  await interaction.reply({ content: '✅ Ocorrência registrada com sucesso!', ephemeral: true });

  
});

import express from 'express';

const app = express();

// Rota raiz para responder ao ping do UptimeRobot
app.get('/', (req, res) => {
  res.send('Bot ativo!');
});

// Porta do Replit
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor web rodando na porta ${PORT}`);
});

client.login(process.env.TOKEN);
