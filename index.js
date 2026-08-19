const TelegramBot = require('node-telegram-bot-api');

// BotFather'dan olingan API Token
const TOKEN = '8703315553:AAG3DeTxbuKC68GuRiqpz7AL4aOrwh1xjOg';
const bot = new TelegramBot(TOKEN, { polling: true });

// Havola
const BOT_LINK = 'https://t.me/tekinalmazlarbot?start=6634058975';

// 1-BOSQICH: /start kelganda FAQAT "Botga o'tish" tugmasi chiqadi
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;

    const options = {
        reply_markup: {
            inline_keyboard: [
                [
                    { text: ' Botga o\'tish', callback_data: 'go_to_bot' }
                ]
            ]
        }
    };

    const text = " Botdan foydalanish uchun avval quyidagi **Botga o'tish** tugmasini bosing:";

    bot.sendMessage(chatId, text, { parse_mode: 'Markdown', reply_markup: options.reply_markup });
});

// TUGMALAR BOSILGANDA
bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id;
    const messageId = query.message.message_id;

    // 2-BOSQICH: Foydalanuvchi "Botga o'tish" tugmasini bosganda
    if (query.data === 'go_to_bot') {
        bot.answerCallbackQuery(query.id);

        const updatedOptions = {
            chat_id: chatId,
            message_id: messageId,
            reply_markup: {
                inline_keyboard: [
                    [
                        { text: ' Botga kirish (Link)', url: BOT_LINK }
                    ],
                    [
                        { text: ' Tekshirish', callback_data: 'check_status' }
                    ]
                ]
            }
        };

        const updatedText = " Botga o'tib, kanallarga obuna bo'ling. Barchasini bajargach **Tekshirish** tugmasini bosing:";

        bot.editMessageText(updatedText, { parse_mode: 'Markdown', ...updatedOptions });
    }

    // 3-BOSQICH: Foydalanuvchi "Tekshirish" tugmasini bosganda xatolik xabari beriladi
    if (query.data === 'check_status') {
        // Ekran o'rtasida chiquvchi qisqa ogohlantirish (Alert)
        bot.answerCallbackQuery(query.id, {
            text: "❌ Xatolik! Siz botdagi hamma kanallarga obuna bo'lmagansiz.",
            show_alert: true
        });

        // Chatga yuboriladigan xabar
        const errorMessage = "⚠️ **Xatolik:** Siz botdagi barcha kanallarga obuna bo'lmagansiz! Iltimos, qaytadan obuna bo'lib, tekshirib ko'ring.";

        bot.sendMessage(chatId, errorMessage, { parse_mode: 'Markdown' });
    }
});
