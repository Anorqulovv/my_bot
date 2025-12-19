import { Telegraf } from "telegraf";
import "dotenv/config";
import { OpenRouter } from "@openrouter/sdk";

const bot = new Telegraf(process.env.BOT_TOKEN);

const openrouter = new OpenRouter({
  apiKey: process.env.AI_TOKEN,
});

async function askAI(userId, text) {
  try {
    const response = await openrouter.chat.send({
      model: "google/gemma-3-27b-it:free",
      messages: [
        {
          role: "system",
          content: "Ты дружелюбный Telegram AI ассистент. Отвечай коротко и понятно.",
        },
        {
          role: "user",
          content: text,
        },
      ],
    });

    return response.choices[0]?.message?.content || "🤖 Я не понял";
  } catch (err) {
    console.error("AI ERROR:", err.message);
    return "⚠️ Ошибка AI, попробуй позже";
  }
}


let waitingUser = null;
const chats = new Map();
const aiUsers = new Set();


async function safeSend(chatId, text, extra = {}) {
  try {
    await bot.telegram.sendMessage(chatId, text, extra);
  } catch (err) {
    if (err?.response?.error_code === 403) {
      console.log(`🚫 Пользователь ${chatId} заблокировал бота`);
    } else {
      console.error("SEND ERROR:", err.message);
    }
  }
}


const mainKeyboard = {
  reply_markup: {
    keyboard: [
      ["Chat 💬", "ChatAI 🤖"],
      ["Premium ⚜️", "Help ⚙️"],
    ],
    resize_keyboard: true,
  },
};

const chatKeyboard = {
  reply_markup: {
    keyboard: [["Найти собеседника"], ["Следующий"], ["Выйти"]],
    resize_keyboard: true,
  },
};

const aiKeyboard = {
  reply_markup: {
    keyboard: [["StopAI 🤖"]],
    resize_keyboard: true,
  },
};

function findPartner(ctx) {
  const userId = ctx.from.id;

  if (chats.has(userId) || waitingUser === userId) {
    return safeSend(ctx.chat.id, "⚠️ Ты уже в чате или в очереди");
  }

  if (!waitingUser) {
    waitingUser = userId;
    return safeSend(ctx.chat.id, "⏳ Ищем собеседника...");
  }

  const partnerId = waitingUser;
  waitingUser = null;

  chats.set(userId, partnerId);
  chats.set(partnerId, userId);

  safeSend(partnerId, "✅ Собеседник найден!");
  safeSend(ctx.chat.id, "✅ Собеседник найден!");
}


bot.start((ctx) => {
  safeSend(ctx.chat.id, "Привет! Выбирай режим:", mainKeyboard);
});

bot.on("text", async (ctx) => {
  const text = ctx.text;
  const userId = ctx.from.id;

  if (text === "Chat 💬") {
    return safeSend(
      ctx.chat.id,
      "👋 Аноним чат\n\nПиши сообщения — они будут анонимны",
      chatKeyboard
    );
  }

  if (text === "ChatAI 🤖") {
    aiUsers.add(userId);
    return safeSend(
      ctx.chat.id,
      "🤖 AI чат включён. Просто пиши сообщения.",
      aiKeyboard
    );
  }

  if (text === "StopAI 🤖") {
    aiUsers.delete(userId);
    return safeSend(ctx.chat.id, "🛑 AI чат выключен", mainKeyboard);
  }

  if (text === "Premium ⚜️") {
    return safeSend(
      ctx.chat.id,
      `ID: ${userId}\nUser: ${ctx.from.first_name || "NoName"}\nPremium: false`
    );
  }

  if (text === "Help ⚙️") {
    return safeSend(ctx.chat.id, "По вопросам: @anorkhulov");
  }

  if (text === "Найти собеседника") return findPartner(ctx);

  if (text === "Следующий") {
    const partnerId = chats.get(userId);
    if (partnerId) {
      chats.delete(userId);
      chats.delete(partnerId);
      safeSend(partnerId, "❌ Собеседник вышел");
    }
    if (waitingUser === userId) waitingUser = null;
    safeSend(ctx.chat.id, "🔄 Ищем нового собеседника...");
    return findPartner(ctx);
  }

  if (text === "Выйти") {
    const partnerId = chats.get(userId);
    if (partnerId) {
      chats.delete(userId);
      chats.delete(partnerId);
      safeSend(partnerId, "❌ Собеседник вышел");
    }
    if (waitingUser === userId) waitingUser = null;
    aiUsers.delete(userId);
    return safeSend(ctx.chat.id, "👋 Вы вышли из чата", mainKeyboard);
  }

  const partnerId = chats.get(userId);
  if (partnerId) {
    return safeSend(partnerId, text);
  }

  if (aiUsers.has(userId)) {
    const msg = await askAI(userId, text);
    return safeSend(ctx.chat.id, `🤖 ${msg}`, aiKeyboard);
  }
});


bot.command("find", findPartner);
bot.command("next", (ctx) => {
  const userId = ctx.from.id;
  const partnerId = chats.get(userId);
  if (partnerId) {
    chats.delete(userId);
    chats.delete(partnerId);
    safeSend(partnerId, "❌ Собеседник вышел");
  }
  if (waitingUser === userId) waitingUser = null;
  safeSend(ctx.chat.id, "🔄 Ищем нового собеседника...");
  findPartner(ctx);
});

bot.command("stop", (ctx) => {
  const userId = ctx.from.id;
  const partnerId = chats.get(userId);
  if (partnerId) {
    chats.delete(userId);
    chats.delete(partnerId);
    safeSend(partnerId, "❌ Собеседник вышел");
  }
  if (waitingUser === userId) waitingUser = null;
  aiUsers.delete(userId);
  safeSend(ctx.chat.id, "👋 Вы вышли из чата", mainKeyboard);
});


bot.catch((err) => {
  console.error("BOT ERROR:", err);
});

bot.launch();
console.log("🤖 Аноним чат бот с AI запущен");
