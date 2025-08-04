const { Kafka } = require('kafkajs')

exports.kafka = new Kafka({
  clientId: 'my-app',
  brokers: ['192.168.1.6:9092']
// here add your IP adress 
// copy that from your wifi IP

})

