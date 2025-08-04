const client = require('./client')

async function init () {
  await client.set('msg:1', 'Hello from Node.js to Docker Redis!')
  await client.set('msg:2', 'Hello from Node.js to Docker Redis!')
  await client.set('msg:3', 'Hello from Node.js to Docker Redis!')

  const result = await client.get('msg:1')
  console.log('Results:', result)

  await client.expire('msg:3', 10)

  //   const type = await client.type('msg:1');
  //   console.log('Key type:', type);

  //   const keys = await client.keys('*');
  //   console.log('All keys:', keys);
}

init()
