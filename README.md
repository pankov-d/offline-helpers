# [Offline Helpers](https://pankov-d.github.io/offline-helpers/)

Nine free, single-file browser tools. Try the sample in each one, or open a saved copy on your computer without an internet connection. No sign-in or installation is required.

| Tool | What you can do |
| --- | --- |
| [SheetStitch](https://pankov-d.github.io/offline-helpers/merge/) | Combine two CSV or TSV files by column name. Keep the original filename and line number on each row. |
| [PageBatch](https://pankov-d.github.io/offline-helpers/pages/) | Arrange up to four JPEG, PNG or WebP images and save them as a single A4 PDF. Your images stay on your device. |
| [ClassRelay](https://pankov-d.github.io/offline-helpers/classes/) | Track installments for up to eight students in a class. Use student codes and a checklist to see who needs a reminder. |
| [PickLedger](https://pankov-d.github.io/offline-helpers/picks/) | Match one list of photo selections against the filenames in a shoot folder. Find missing frames and duplicate names across cameras. Original photos stay untouched. |
| [Shared Booth Tags](https://pankov-d.github.io/offline-helpers/booth/) | Enter maker IDs, prices and quantities. Print up to 12 price tags with detachable stubs on A4 or US Letter paper. |
| [Wedding Run Sheet](https://pankov-d.github.io/offline-helpers/wedding/) | Set a ceremony time and adjust event durations. Print the day’s timeline or save it as a PDF using your browser. |
| [Repeatfolio](https://pankov-d.github.io/offline-helpers/tiles/) | Preview a repeating image and move its seams into view. Check the edges before you send a pattern to print. |
| [Cut Stack Numbers](https://pankov-d.github.io/offline-helpers/stack/) | Print a ten-ticket test or export a four-up numbering CSV for up to 1,000 pieces. |
| [Table Card Press](https://pankov-d.github.io/offline-helpers/tables/) | Lay out folded place cards with guest names on both sides. Print a sample sheet on A4 or US Letter. |

## Share a letter without separating its front and back

[Read a fictional letter about a pear tree (PDF)](https://pankov-d.github.io/offline-helpers/pages/pear-tree-letter.pdf). Page 1 is a source note prepared separately as an image. The letter starts on page 2 and continues on page 3. Use the arrows in [PageBatch](https://pankov-d.github.io/offline-helpers/pages/#letter) to put your own scans in reading order. Keep the originals because the PDF recompresses the images and leaves out their metadata.

The free version made the PDF. Download the example Pro page list on the same page to see how each page number maps to a source file.

## Match a client's JPEG picks to RAW files from two cameras

Open [PickLedger](https://pankov-d.github.io/offline-helpers/picks/) and select **RAW only**. The sample contains six client picks. Four have a single match. Check these three rows to see how the report handles each case.

| Gallery filename | Result | What to check |
| --- | --- | --- |
| `DSC_0188.jpg` | Ready | Studio A has `DSC_0188.NEF`. |
| `DSC_0217.jpg` | Multiple files | Studio A has a NEF and Studio B has an ARW. Compare both against the proof. |
| `DSC_0220.jpg` | Missing | Check the card or backup before promising the edit. |

For your own shoot, choose **New shoot**, select the originals folder, set **RAW only** and paste the filenames from the client gallery. Keep the prefixes and leading zeroes. If you renamed the proofs, use the original names from your export log.

One list is free. If several people chose favourites, PickLedger Pro ($19 once) compares up to 12 lists and exports a CSV report or a TXT list of matched paths. Both editions work locally and leave the photos and catalog unchanged.

## Check workshop deposits without counting a student twice

Open [ClassRelay](https://pankov-d.github.io/offline-helpers/classes/) and select **FINCH** in the sample class. Two payments of 60 cover half the 240 fee. Choose **Record installment**, enter reference `FINCH-3` and amount `120.00`, then choose **Record payment**. The class still has five students. FINCH has a zero balance and the original checklist.

If a student joins a second workshop, the two balances belong on separate rows. [Compare the two sample CSV files from Pro](https://pankov-d.github.io/offline-helpers/classes/#workshop-example) in a spreadsheet. In the original example, before the final installment, find FINCH in both files.

| Workshop | Payments | Fee | Balance |
| --- | ---: | ---: | ---: |
| Wheel throwing (CLAY) | 60 + 60 | 240 | 120 |
| Block printing (INK) | 80 | 160 | 80 |

Use the free register for one class of up to eight students in a single session. ClassRelay Pro ($24 once) imports payment records, exports a roster and lets you save and reopen up to 24 classes in one project. Use student codes and a unique reference per payment. You handle charges and reminders separately.

## Split a shared table’s sales by maker

Open [Shared Booth Tags](https://pankov-d.github.io/offline-helpers/booth/#offer) and download the two sample CSVs. In this fictional market, the cashier kept six stubs. The full report lists all 12 pieces. Filter the `status` column to `sold` and total `sold_gross` for each maker.

| Maker | Sold | Left | Gross sales |
| --- | ---: | ---: | ---: |
| LUNA | 3 | 2 | $62.00 |
| BEA | 2 | 2 | $33.00 |
| ROSE | 1 | 2 | $12.00 |

LUNA’s separate file shows two mugs at $24 and one ring dish at $14 sold. One mug and one dish are left. The other makers’ records stay out of that file.

Print one free sheet of up to 12 tags for a manual tally. For CSV reports, start in the $15 offline edition before printing. It uses its own batch codes and supports up to 1,200 pieces per project. Account for fees, discounts, tax and payments separately.

### Bourse aux vêtements avec trois vendeurs

[Imprimez la planche A4](https://pankov-d.github.io/offline-helpers/booth/bourse-etiquettes.pdf) à taille réelle. Le pull bleu A12 et le pull bleu B07 ont le même prix. Au passage en caisse, conservez la partie colorée de chaque étiquette vendue.

Pour cet exemple fictif, gardez les talons dont les numéros se terminent par 0001, 0003, 0006, 0010 et 0011. [Ouvrez l’exemple en français](https://pankov-d.github.io/offline-helpers/booth/#bourse) pour télécharger le relevé CSV. Vérifiez que seul le pull A12 apparaît parmi les ventes et que le total brut atteint 29,50 €.

## Compare two repeat sizes for a fabric collection

Open the Meadow collection with [two repeats across](https://pankov-d.github.io/offline-helpers/tiles/meadow-2x.png) and [four repeats across](https://pankov-d.github.io/offline-helpers/tiles/meadow-4x.png). Compare swatch 03 at the same zoom. The smaller diamonds leave room for twice as many repeats across the swatch. A client can request “03, four across” without knowing your filenames.

Both PNG files are 2,400 × 1,800 px exports from Repeatfolio Pro ($17 once) using the six built-in examples. These previews show relative scale. Confirm the physical repeat size separately before printing.

[Check a single tile for free](https://pankov-d.github.io/offline-helpers/tiles/). Select **With a gap**, then **1:1** and **Center seams**. Compare it with **Clean repeat**. Only straight repeats are supported.

## Check ticket numbering before a print run

Open [Cut Stack Numbers](https://pankov-d.github.io/offline-helpers/stack/) and choose **Print 3 test sheets**. Print single-sided on A4 or Letter in portrait. Place sheet 1 face up on top, then sheets 2 and 3 underneath, also face up. Cut the stack along the two dashed lines.

| Sheet | Top left | Top right | Bottom left | Bottom right |
| --- | --- | --- | --- | --- |
| 1 | 1 | 4 | 7 | 10 |
| 2 | 2 | 5 | 8 | Discard |
| 3 | 3 | 6 | 9 | Discard |

Keep the piles in order, with pile 1 on top and pile 4 on the bottom. Remove the two pieces marked **Discard**. The remaining tickets should read from 1 to 10.

Try a different range of up to 12 numbers for a paper test. For a production run, enter the full range and download the CSV. Use one record per page in your layout, mapping each column to a position on the sheet. The test only checks numbering and cut order. Supply your own artwork.

### Make a numbered deck for a playtest

For a 40-card clue deck, enter 1 and 40. The first sheet carries 1, 11, 21 and 31. Once you cut the ten sheets together, each pile has ten consecutive cards. Place each new pile underneath the previous one. The free CSV supplies the numbers for your layout.

For six tickets per page and detachable stubs, [download the two sample CSVs from Pro](https://pankov-d.github.io/offline-helpers/stack/#six-up). The last position on the fourth sheet has no number on either part. Discard that pair and check for 23 consecutive tickets. The full version costs $19 once.

## Put character names on both sides of the table

At a one-shot, players can read each character’s name and role from across the table. Use these six example characters in [Table Card Press](https://pankov-d.github.io/offline-helpers/tables/#character-tents) or print the free sheet on [A4](https://pankov-d.github.io/offline-helpers/tables/character-tents-a4.pdf) or [US Letter](https://pankov-d.github.io/offline-helpers/tables/character-tents-letter.pdf).

    Pip Reed | Cartographer
    Moss Vale | Apothecary
    Nell Flint | Locksmith
    Aster Pike | Scout
    Bram Kite | Courier
    Wren Gale | Shipwright

Print one-sided at 100%, check the 50 mm guide, cut the solid lines and fold the dashed ones. Each public role appears on both faces. Keep secret information on a separate sheet.

## Use a tool offline

1. Visit [Offline Helpers](https://pankov-d.github.io/offline-helpers/) and select **Save HTML** under the tool you want.
2. Open the downloaded HTML file in a current desktop browser. JavaScript must be enabled.
3. Replace the sample data with your own. The tools process your entries in the browser. Closing or refreshing the tab clears your edits.

The downloads include the sample data. For larger jobs, [compare the optional Pro editions](https://pankov-d.github.io/offline-helpers/#pro). Each is a separate one-time purchase. Visiting the store requires internet access.

## More tools by task

Open **Find a tool by task** on the collection page to reach all fifteen tools. Six have their own pages outside the nine-tool offline collection.

- [ID Sieve](https://pankov-d.github.io/id-sieve/) removes duplicate numeric IDs, excludes a second list and splits the result into CSV files.
- [Order Check](https://pankov-d.github.io/order-check/) checks pasted order quantities against stock and exports an Excel order with a review sheet.
- [SKU Photo Rename](https://pankov-d.github.io/sku-rename/) uses two spreadsheet columns to save renamed copies of product photos and an Excel report in one ZIP.
- [SKU Photo Check](https://pankov-d.github.io/sku-check/) compares product codes with image filenames to flag missing or swapped assignments.
- [Lesson Tally](https://pankov-d.github.io/attendance/) calculates attendance by student and exports an Excel report.
- [Handoff Sheet for n8n](https://pankov-d.github.io/handoff-sheet/) turns a workflow export into a printable setup guide.

## Keep the collection offline

On the collection page, choose **Save all nine offline** and wait for confirmation. Bookmark the page or use your browser’s install option. When you reopen the collection in the same browser, you can launch any of the nine tools without a connection. Some browsers and private windows restrict offline storage. Save individual HTML copies as a backup.

The optional offline cache contains the catalog, free tools and app assets. It does not store your inputs or results. Browser storage can be cleared or evicted. Export your work before leaving a tool.
