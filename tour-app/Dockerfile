FROM node:20-alpine
WORKDIR /tour-app
COPY package.json .
RUN npm config set registry https://registry.npmmirror.com
RUN npm install
COPY . .
CMD npm start