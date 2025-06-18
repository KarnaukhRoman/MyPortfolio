Как это работает
Создаёте Telegram-бота через @BotFather и получаете токен.
Узнаёте свой chat_id (или chat_id группы/канала, куда бот должен писать).
Делаете POST-запрос на API Telegram с текстом сообщения.

Пример кода для React (fetch):
// Вынесите токен и chat_id в .env или переменные окружения для безопасности!
const TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN';
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID';

const sendToTelegram = async ({ name, email, message }) => {
  const text = `
<b>New message from portfolio:</b>
<b>Name:</b> ${name}
<b>Email:</b> ${email}
<b>Message:</b> ${message}
  `;
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text,
      parse_mode: 'HTML'
    }),
  });

  if (!res.ok) throw new Error('Telegram error');
};

Как использовать в форме
В обработчике отправки формы:
const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('Sending...');
  try {
    await sendToTelegram(form);
    setStatus('Your message has been sent!');
    setForm({ name: '', email: '', message: '' });
  } catch (error) {
    setStatus('Failed to send. Please try again later.');
  }
};

Как получить chat_id
Напишите своему боту любое сообщение.
Откройте в браузере:
  https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates

  В ответе найдите свой chat_id.