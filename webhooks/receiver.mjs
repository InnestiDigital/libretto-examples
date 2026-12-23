// A small receiver: checks the signature on the exact bytes, answers Libretto's challenge, and acts once for each event.
import { createHmac, timingSafeEqual } from 'node:crypto'
import { createServer } from 'node:http'

const sign = (key, text) => createHmac('sha256', key).update(text).digest()

/** True when the body was signed with our key in the last five minutes. */
export function signed(key, header, body) {
  const [, time, digest] = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(header ?? '') ?? []
  if (!digest || Math.abs(Date.now() / 1000 - Number(time)) > 300) return false
  return timingSafeEqual(sign(key, Buffer.concat([Buffer.from(time + '.'), body])), Buffer.from(digest, 'hex'))
}

/** `act` runs once for each event. In real life `done` is a table, saved together with what `act` did. */
export function createReceiver({ secret, act }) {
  const key = Buffer.from(secret, 'hex')
  const done = new Set()
  return createServer(async (request, response) => {
    const chunks = []
    for await (const chunk of request) chunks.push(chunk)
    const body = Buffer.concat(chunks)
    if (!signed(key, request.headers['libretto-signature'], body)) return response.writeHead(401).end()
    const event = JSON.parse(body.toString('utf8'))
    if (event.type === 'webhook.verify') {
      const proof = ['verify', 'v1', event.hookId, event.generation, event.challenge].join(':')
      return response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ challengeHmac: sign(key, proof).toString('hex') }))
    }
    const status = await act(event, done.has(event.id))
    done.add(event.id)
    response.writeHead(status).end()
  })
}
