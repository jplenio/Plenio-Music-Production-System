# Styles: the choice that shapes a song, and what it fills

The **style** in Song Brief and Cover Brief decides more about a song than any other setting. Plenio brings 250, from *Acid house* to *Wedding first dance*, each written as a *brief template*: a description of the sound and the settings that go with it. Everything you change yourself always wins.

## Choose one, and hear it first

The brief shows the style as a card: its cover, its name, whether it is sung, its tempo.

- **Change style** opens the wall of all styles, by family. Search it (*jazz*, *90 BPM*, *choir*), show only sung or instrumental ones, or let *Surprise me* choose. One click takes a style.
- **▶ Listen** plays twenty seconds of a song made in exactly this style, on the card and on every cover of the wall. While it plays, *Whole song* on the cover leads to all of it.
- **All 250 songs** opens the [demo page](https://jplenio.github.io/Plenio-Music-Production-System/#pmps-251) with a whole song for every style.
- **No style**: you describe the song yourself in the fields.

The Plenio Player's *Make a song* and Plenio VST3 have the same card and the same wall.

The samples are sound files on Plenio's page on GitHub. Nothing is loaded before you click. Without the internet, and in a ComfyUI started with `--disable-api-nodes` (it lets nothing in from outside), the button becomes a link to the demo page.

## What you see

Choose a style and its values **appear in the fields**: the description, genre, mood, tempo, key, meter, language, voice, theme, the lyrics idea and the lead instrument - and the template's vocals (sung, sparse vocals or instrumental), length and melody. Change any of them; the rest stays the template's.

- **Another template** replaces every value a template put there - the fields you changed keep your value, so changing the template cannot destroy an edit. A choice follows the same way: a length you set yourself (for short test songs) stays.
- **An empty field** is filled with the template's value again (an empty field always meant "the template's value" - the run reads it the same way).
- **A workflow saved before 1.5.0** opens with its empty fields filled from its template; its typed values stay.
- The summary after a run lists which fields came from the template (`from_template`).

| Field class | Fields | Effective value |
|---|---|---|
| text | description, genre, mood, tempo, key, meter, language, voice, theme, lyrics, lead instrument | **the field's text** · an empty field: the **template's text** · else empty ("the writer decides") |
| choice | length, vocals, melody | always the **widget value**; choosing a template sets it to the template's |

## Lists - and your own values

Genre, mood, tempo, key, meter, language, voice, theme and lead instrument are **lists**: every value the style templates have (and common keys, meters, languages and tempos), as the Plenio Player's form offers them. **✎ type your own …** at the top of a list asks for any text of your own; it then stays in the list. A value saved in a workflow shows even when no template has it. The description and the lyrics stay free text.

## The lyrics field

A sung song (and one with sparse vocals) has two inputs after the theme:

- **lyrics** - *written from the idea below* (default) or *my own, sung as written below*;
- **lyrics idea or text** - with *written from the idea*: what the words should be about (a story, an image, a message); the template's idea appears here and the writer writes the lyrics from it. With *my own*: your lyrics, sung exactly as written - the writer writes only the title, the style and the cover-art prompt for them, and the title comes from your words. Section tags (`[Verse]`, `[Chorus]` …) are kept; without them every block of lines becomes a verse and a block that comes back a chorus.

Your own lyrics reach the song as you wrote them: every line and every section tag stays, also a tag that describes its section (`[Verse - Female Choir, Call and Response delivery]`, `[Chorus: Male Solo]`, `[Bridge (spoken)]`, up to 160 characters). Such a tag is sung as the section it names (a verse, a chorus, a bridge); YuE2 reads the rest as a hint, and the Song Sheet says so. Plenio adds only what makes them lyrics: `[Verse]` before lines that come before the first tag, and, in lyrics without any tag, a tag for every block (a line such as *Chorus:* as you wrote it, else *Verse*, *Chorus* for a block that comes back). Directions in brackets and repeat marks such as *(x2)* stay too - YuE2 sings what is written, and the Song Sheet warns about them.

Switching to *my own* empties the field if it still holds the template's idea. A template never fills your own lyrics.

The template's **description** says how the song **sounds** - character, instruments, arrangement; what it is **about** is in its lyrics idea (since 1.5.0 the shipped templates keep the two apart).

## The panel at the foot of the brief

- **From the style: genre, tempo, … · your own: mood** - which fields show the template's value and which hold yours;
- **The style suggests: length = short (about 1:30)** - choice fields where the template differs from the widget value;
- **Use the style's choices** - sets length, vocals and melody to the template's values;
- **Refill from the style** - puts the template's value back into every text field you changed (with a confirmation);
- **↻** asks again.

The panel asks the backend for the template's values (`/plenio/brief/fields`), so what it shows is exactly what the brief resolves to - there is no second copy of the rule.

## The legacy `custom` placeholder

The predecessor toolkit used the word `custom` in `key` and `meter` to mean "let the model decide". It can still arrive through *Reuse parameters* of old jobs. Plenio treats it as **empty** (with a note in the summary), the editor clears it from the text fields when a workflow is loaded, and the writer never sees the word.

## Writing your own lyrics

The lyrics are a document of the Song Sheet like any other, and you can take them over completely:

- **Use my own lyrics** (Lyrics tab) switches the document to *manual*: the writer is not consulted any more, and these words reach the model unchanged;
- the **section tags** under the editor insert the tags YuE2 sings section by section, as their own line where the cursor is (at the end before you click into the text) - see [Section tags](#section-tags);
- the node's summary and the App-mode sheet button show **lyrics: yours (manual)**;
- an *edited* lyrics text is protected too: when the upstream draft changes, the run **stops with a conflict** instead of replacing your words.

### Section tags

YuE2 learned eight sections: **`[Intro]` `[Verse]` `[Pre-Chorus]` `[Chorus]` `[Bridge]` `[Interlude]` `[Instrumental]`
`[Outro]`**. Its lyrics' sections came from a structure analysis whose labels are intro, verse, pre-chorus,
chorus, bridge, instrumental, silence and outro (YuE2's technical report; SongFormer), and upstream writes them as
these tags, `[Interlude]` among them. They are the buttons under the lyrics editor.

**more** shows the tags Plenio fits to YuE2's plan as well: `[Post-Chorus]` `[Hook]` `[Refrain]` sing on a
chorus's melody when the plan has none of their own, `[Breakdown]` on the bridge's, `[Build]` on the pre-chorus's,
`[Drop]` on the chorus's; `[Solo]` and `[Break]` - and any of them without words - are instrumental parts.

**+ your tag** keeps a tag of your own - `[Violin Rise]`, `[Choir]`, `[Breakdown 2]` - for every song after: one
click inserts it, × forgets it (your lyrics keep it). They are kept with ComfyUI's settings, for your user. A tag
of your own works like the others: with words beneath it, it is sung (on the plan's section of its name, else a
related one, else a verse's or a chorus's melody); without words between sung sections, it is an instrumental
part (the plan's interlude, else its intro's music once more). YuE2 reads the name only as a hint - it was not
trained on it -, and an instrument belongs in the style, not in the tag: *a soaring violin line before the second
verse* in the description, `[Violin Rise]` in the lyrics. The Song Sheet says so beside such a tag.

The writer knows every tag too: it uses YuE2's own by default, and a tag the brief names in square brackets -
*with a [Breakdown] before the last chorus* - as written.

**Batch mode** (*new song every run*): a manual lyrics document is used for every song of the series - the titles, styles and takes change, the words stay yours. If you want new words per run, leave the document *automatic*.

## Limits

- The writer cannot read a manual lyrics text (there is no graph connection back from the sheet). When the lyrics are manual but the title and style were drafted, the sheet adds the note *"Title and style were drafted from the brief, not from your lyrics."*
- An instrumental song has no lyrics; the field is not shown.
