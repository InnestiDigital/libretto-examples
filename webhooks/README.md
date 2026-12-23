# Tell another system that the site was published: webhooks

Libretto will send a signed message when a site is published. Here a small receiver checks who sent it and starts one rebuild, even if the message arrives twice.

- **Not available yet**: this is a preview. Libretto's public service does not send webhooks today. The example ran in our test environment.
- **For**: teams that rebuild a copy, clear a cache or post a notice after a publication.
- **Skip it if**: nothing else has to know when you publish.
- **What was tested**: Libretto's own sender and a receiver on the same computer. Libretto will send only to public HTTPS addresses, so in the test each request was handed over locally.

## The receiver

[receiver.mjs](receiver.mjs) does three things. It checks the signature on the exact bytes it received. It answers the challenge Libretto will send to a new address. It remembers each event ID, so a repeated message has no second effect.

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

In the test, the first delivery of the publication got an error on purpose. Libretto waited about ten seconds and sent it again with the same ID.

## What a form message will not say

The notice for a form will say that someone wrote, and nothing more: no answers, no email, no name. The time will be cut to the minute. The message itself is read in **Forms**.

## If the receiver answers 401

Check that you compute the signature on the bytes as they arrived, before reading them as JSON, that the key is decoded from its 64 characters, and that the clock is right: a message older than five minutes must be refused.

## Clean up

The script removes its destination.

<!-- step:clean -->
```sh
rm -r install.log ../_festival-site/node_modules
```
<!-- /step -->
