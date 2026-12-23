# Compare Sanity costs: libretto-sanity-savings-audit

You get a count of what a Sanity export holds and a yearly cost comparison with Libretto, from the figures you enter. The answer can be a saving or an increase: this example shows one of each.

- **For**: whoever pays for a Sanity project and is weighing a move.
- **Skip it if**: you do not use Sanity, or cost is not the reason to move.
- **You need**: Node.js 22.13 or later, macOS or Linux. No account. The audit works offline.
- **Tested with**: `libretto-sanity-savings-audit` 0.1.0, from GitHub. It is not on npm.

The export, the bills and the exchange rate of 1.10 dollars per euro are invented. The tool's price table is dated 21 December 2026: check current prices before you decide.

## Download

Run each block from this folder. The `shasum` line checks that the download is the published one.

<!-- step:download -->
```sh
mkdir audit
cd audit
curl -fsSLO https://github.com/InnestiDigital/libretto-sanity-savings-audit/releases/download/v0.1.0/libretto-sanity-savings-audit-0.1.0.tgz
curl -fsSLO https://github.com/InnestiDigital/libretto-sanity-savings-audit/releases/download/v0.1.0/SHA256SUMS
shasum -a 256 -c SHA256SUMS
tar xzf libretto-sanity-savings-audit-0.1.0.tgz
```

Expected result:

```text
libretto-sanity-savings-audit-0.1.0.tgz: OK
```
<!-- /step -->

## Count the export

`festival.ndjson` has eight records: events, a venue, drafts and one image.

<!-- step:count -->
```sh
node audit/package/cli.mjs festival.ndjson
```

Expected result:

```text
Libretto · Offline dataset audit

  Export records             8
  Excluded assets            1
  Excluded internal records  0

  Published                  4  (425 bytes)
  Drafts                     2  (201 bytes)
    With a published copy    1
    Without a published copy 1
  Release versions           1  (120 bytes)
  Distinct documents         5
  With multiple copies       2  (2 extra copies)
  Drafts per 100 published   50

  Dataset path/type pairs    12
  Without underscore fields  10

To compare annual costs use --interactive or supply --monthly-usd, --domains and --usd-per-eur.

Counts describe one export. Only documents present in this file can be paired.
Attribute estimates include arrays, objects and null. Each path and JSON type counts once.
Excluded records and attribute estimates may differ from the vendor dashboard.
```
<!-- /step -->

The count never changes the cost. Two copies of an event can both be useful work.

## A saving

Four paid seats and 20 dollars of hosting a month, against one site paid yearly.

<!-- step:saving -->
```sh
node audit/package/cli.mjs festival.ndjson --seats 4 --hosting-usd 20 --domains 1 --billing annual --usd-per-eur 1.10
```

Expected result:

```text
Libretto · Offline dataset audit

  Export records             8
  Excluded assets            1
  Excluded internal records  0

  Published                  4  (425 bytes)
  Drafts                     2  (201 bytes)
    With a published copy    1
    Without a published copy 1
  Release versions           1  (120 bytes)
  Distinct documents         5
  With multiple copies       2  (2 extra copies)
  Drafts per 100 published   50

  Dataset path/type pairs    12
  Without underscore fields  10

Annual comparison · USD 1.10 per EUR
  Growth model · $80.00 / month · $960.00 / year
    Per month · seats $60.00 · extra datasets $0.00 · extra credits $0.00 · extra bandwidth $0.00 · hosting $20.00
  Libretto Client Production · annual billing · 1 custom domain(s)
    Per year · subscription €390.00 · extra domains €0.00 · ai €0.00
    Total · €390.00 / year · $429.00 / year

  Estimated annual savings     $531.00

  Inputs · --seats 4 --datasets 2 --credits 0 --bandwidth-gb 0 --hosting-usd 20.00 --usd-per-eur 1.10 --domains 1 --billing annual --ai-eur 0.00

Counts describe one export. Only documents present in this file can be paired.
Attribute estimates include arrays, objects and null. Each path and JSON type counts once.
Excluded records and attribute estimates may differ from the vendor dashboard.
Rate table checked 2026-12-21. Confirm current prices before making a decision.
Prices use your inputs and a constant exchange rate. Counts never trigger charges.
Check plan fit, taxes, hosting, usage, discounts and migration costs before deciding.
A free source plan may suffice. Use the invoice option to model it.
```
<!-- /step -->

## An increase

A bill of 20 dollars a month, against three sites paid monthly.

<!-- step:increase -->
```sh
node audit/package/cli.mjs festival.ndjson --monthly-usd 20 --domains 3 --billing monthly --usd-per-eur 1.10
```

Expected result:

```text
Libretto · Offline dataset audit

  Export records             8
  Excluded assets            1
  Excluded internal records  0

  Published                  4  (425 bytes)
  Drafts                     2  (201 bytes)
    With a published copy    1
    Without a published copy 1
  Release versions           1  (120 bytes)
  Distinct documents         5
  With multiple copies       2  (2 extra copies)
  Drafts per 100 published   50

  Dataset path/type pairs    12
  Without underscore fields  10

Annual comparison · USD 1.10 per EUR
  Current bill · $20.00 / month · $240.00 / year
    Per month · invoice $20.00
  Libretto Studio Roster Pack · monthly billing · 3 custom domain(s)
    Per year · subscription €1788.00 · extra domains €0.00 · ai €0.00
    Total · €1788.00 / year · $1966.80 / year

  Estimated annual increase    $1726.80

  Inputs · --monthly-usd 20.00 --usd-per-eur 1.10 --domains 3 --billing monthly --ai-eur 0.00

Counts describe one export. Only documents present in this file can be paired.
Attribute estimates include arrays, objects and null. Each path and JSON type counts once.
Excluded records and attribute estimates may differ from the vendor dashboard.
Rate table checked 2026-12-21. Confirm current prices before making a decision.
Prices use your inputs and a constant exchange rate. Counts never trigger charges.
Check plan fit, taxes, hosting, usage, discounts and migration costs before deciding.
A free source plan may suffice. Use the invoice option to model it.
```
<!-- /step -->

## Check the sums

[arithmetic.mjs](arithmetic.mjs) works out both figures without the audit's code.

<!-- step:arithmetic -->
```sh
node audit/package/cli.mjs festival.ndjson --seats 4 --hosting-usd 20 --domains 1 --billing annual --usd-per-eur 1.10 --json > audit/saving.json
node audit/package/cli.mjs festival.ndjson --monthly-usd 20 --domains 3 --billing monthly --usd-per-eur 1.10 --json > audit/increase.json
node arithmetic.mjs
```

Expected result:

```text
8 rows, 7 of content, 5 distinct documents
saving
  today     (4 seats × $15 + $20 hosting) × 12 = $960.00
  Libretto  €390 × 1.10 = $429.00
  today − Libretto = 531.00, the audit says 531.00
increase
  today     $20 × 12 = $240.00
  Libretto  €149 × 12 × 1.10 = $1966.80
  today − Libretto = -1726.80, the audit says -1726.80
```
<!-- /step -->

The comparison leaves out taxes, the work of moving and anything else you did not enter.

## If it stops

A comparison needs the exchange rate, because Libretto is priced in euros.

<!-- step:incomplete -->
```sh
node audit/package/cli.mjs festival.ndjson --monthly-usd 20 --domains 3
```

Expected result:

```text
Audit stopped. Provide a value for --usd-per-eur.
```

Exit code: 2.
<!-- /step -->

Add `--usd-per-eur` with today's rate.

## Clean up

<!-- step:clean -->
```sh
rm -rf audit
```
<!-- /step -->
