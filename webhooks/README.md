# Tell another system that the site was published: webhooks

Libretto sends a signed message when a site is published. A small receiver checks who sent it and starts one rebuild, even if the message arrives twice.

- **Not available yet**: this is a preview. Libretto's public service does not send webhooks today. The example ran in our test environment.
- **For**: teams that rebuild a copy, clear a cache or post a notice after a publication.
- **Skip it if**: nothing else has to know when you publish.
- **What was tested**: Libretto's own sender and a receiver on the same computer. Libretto sends only to public HTTPS addresses, so in the test each request was handed over locally.

## The receiver

[receiver.mjs](receiver.mjs) does three things. It checks the signature on the exact bytes it received. It answers the challenge Libretto sends to a new address. It remembers each event ID, so a repeated message has no second effect.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

<!-- step:receive -->
```sh
node try.mjs
```

Expected result:

```text
A forged request: 401
Destination: active
A publication
  publish: done once
  publish, same ID again: nothing more to do
  Rebuilds: 1
A question in the form
  form.submit: done once
  It says only: id, occurredAt, schemaVersion, siteId, type
  Holds the question: false · seconds in its time: 0
Destinations left: 0
```
<!-- /step -->

The first delivery of the publication gets an error on purpose. Libretto waits about ten seconds and sends it again with the same ID.

## What a form message does not say

The notice for a form says that someone wrote, and nothing more: no answers, no email, no name. The time is cut to the minute. Someone reads the message in **Forms**.

## If the receiver answers 401

Check that you compute the signature on the bytes as they arrived, before reading them as JSON, that the key is decoded from its 64 characters, and that the clock is right: a message older than five minutes is refused.

## Clean up

The script removes its destination.

<!-- step:clean -->
```sh
rm -r install.log ../_festival-site/node_modules
```
<!-- /step -->
