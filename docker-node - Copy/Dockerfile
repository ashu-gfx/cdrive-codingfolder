FROM ubuntu AS build

# Install dependencies
RUN apt-get update && apt-get install -y curl

# Add NodeSource repo and install Node.js (which includes npm)
RUN curl -sL https://deb.nodesource.com/setup_18.x | bash - \
  && apt-get install -y nodejs


# Set working directory inside container
WORKDIR /app


# Copy your files
# COPY package.json .
# COPY package-lock.json .
COPY package*.json ./
COPY package-lock*.json ./

# Install npm dependencies
# RUN cd app && npm install
RUN npm install

# COPY index.js .
COPY . . 


FROM node:18-alpine AS runner

WORKDIR /app

COPY --from=build /app .
# Run your app
ENTRYPOINT ["node","index.js"]
# ENTRYPOINT ["node","app/index.js"]
