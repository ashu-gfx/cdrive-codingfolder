const { kafka } = require('./client')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

async function init () {
  const producer = kafka.producer()

  console.log('Connecting Producer')
  await producer.connect()
  console.log('Producer Connected Successfully')

  rl.setPrompt('>')
  rl.prompt()

  rl.on('line', async function (line) {
    const [riderName, location] = line.split(' ')

    try {
      await producer.send({
        topic: 'rider-updates',
        messages: [
          {
            partition: location.toLowerCase() === 'north' ? 0 : 1,
            key: 'location-update',
            value: JSON.stringify({ name: riderName, loc: location })
          }
        ]
      })
      console.log('Message sent successfully!')
    } catch (err) {
      console.error('Failed to send message:', err)
    }

    rl.prompt()
  })

  process.on('SIGINT', async () => {
    console.log('\nDisconnecting producer...')
    await producer.disconnect()
    process.exit(0)
  })
}

init()
