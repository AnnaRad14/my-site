# Dockerfile
# Використовуємо офіційний образ Node.js на Alpine (легкий)
FROM node:20-alpine

# Встановлюємо робочу директорію
WORKDIR /usr/src/app

# Копіюємо файли конфігурації пакетів
COPY package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо решту коду застосунку
COPY . .

# Порт, який слухає застосунок
EXPOSE 5000

# Команда, яка запускає застосунок
CMD ["node", "config/index.js"]