FROM node:20

WORKDIR /usr/src/app

# Baixa e instala o dockerize versão v0.9.5
ENV DOCKERIZE_VERSION v0.9.5
RUN apt-get update && apt-get install -y wget \
  && wget -O - https://github.com/jwilder/dockerize/releases/download/$DOCKERIZE_VERSION/dockerize-linux-amd64-$DOCKERIZE_VERSION.tar.gz \
     | tar -C /usr/local/bin -xzv \
  && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm install

COPY . .

CMD ["dockerize", "-wait", "tcp://db:3306", "-timeout", "20s", "node", "index.js"]
