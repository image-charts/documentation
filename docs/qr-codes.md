---
title: "QR Code API: Generate a QR Code Image from a URL"
sidebar_label: QR Codes
description: "Generate a QR code image with one GET request: cht=qr, chs for the size, chl for the text. Parameters, capacity, payload formats (URL, WiFi, vCard), errors and code."
sidebar_position: 10
image: /img/qr-codes/qr-code-example.png
---

<head>
  <script type="application/ld+json">{JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": "https://documentation.image-charts.com/qr-codes/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is the QR code API free?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Requests without an account are free, limited to 10 per minute per IP address, and the code carries a small Image-Charts mark in its margin. A paid plan signs each URL with your account, which raises that limit and removes the mark."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need an API key?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not for the free tier. A paid account adds two query parameters instead of a header: icac, your account ID, and ichm, an HMAC-SHA256 signature of the query. The URL stays a plain image link."
            }
          },
          {
            "@type": "Question",
            "name": "What is the default QR code size?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There is none: chs is required. chs=150x150 gives a code that a phone reads from a screen, and chs=300x300 or an SVG suits print."
            }
          },
          {
            "@type": "Question",
            "name": "How much text can a QR code hold?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Up to 2,953 bytes of UTF-8 text, 4,296 letters or 7,089 digits at error correction level L, less at higher levels."
            }
          },
          {
            "@type": "Question",
            "name": "Can I put a logo in the middle of the code?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not with a parameter. Render the code at level H, which survives about 30% damage, paste a small logo over its center in your own tool, then check that phones still scan it."
            }
          },
          {
            "@type": "Question",
            "name": "Does chart.googleapis.com still generate QR codes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. A request to the chart.googleapis.com QR code endpoint returned HTTP 404 when we tested it on 23 December 2026. Keep the query string and change the host to image-charts.com."
            }
          },
          {
            "@type": "Question",
            "name": "Does the API make dynamic QR codes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. The code holds exactly the text you send. To change where a printed code leads, encode a short URL on your own domain and change its redirect on your side."
            }
          }
        ]
      },
      {
        "@type": "ImageObject",
        "@id": "https://documentation.image-charts.com/qr-codes/#qr-code-example",
        "contentUrl": "https://documentation.image-charts.com/img/qr-codes/qr-code-example.png",
        "url": "https://documentation.image-charts.com/img/qr-codes/qr-code-example.png",
        "name": "QR code example image",
        "caption": "A 300 × 300 PNG QR code that opens www.image-charts.com when scanned, returned by the Image-Charts QR code API.",
        "encodingFormat": "image/png",
        "width": 300,
        "height": 300,
        "representativeOfPage": true,
        "creator": {
          "@type": "Organization",
          "name": "Image-Charts",
          "url": "https://www.image-charts.com"
        }
      }
    ]
  })}</script>
</head>

# QR Code API: generate a QR code image from a URL

The Image-Charts QR code API returns a QR code as a PNG or SVG image from a single GET request. Put `cht=qr` in the URL, the size in pixels in `chs` and the URL-encoded text in `chl`. The response body is the image, so the same URL works in a browser, an HTML image tag, an email template or a spreadsheet cell. No SDK is needed, and the free tier needs no account.

```
https://image-charts.com/chart?cht=qr&chs=300x300&chl=https%3A%2F%2Fwww.image-charts.com
```

<a href="https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?cht=qr&chs=300x300&chl=https%3A%2F%2Fwww.image-charts.com&icac=documentation&ichm=13d1e45a90eadf0778d8eea36ec0112ab10c022484e850002be1cc894bad1118"><img src="/img/qr-codes/qr-code-example.png" alt="QR code example image: a 300 × 300 PNG that opens www.image-charts.com when scanned" width="300" height="300" fetchPriority="high" decoding="async" /></a>

Scan it and your phone opens www.image-charts.com. This image is the response of the URL above, saved as it came back: [download the QR code example image](pathname:///img/qr-codes/qr-code-example.png) (PNG, 300 × 300 pixels) to test a scanner or a layout. The behavior this page describes was measured on the live API on 12 December 2026.

## Overview

QR codes are two-dimensional barcodes that a phone camera reads. A code holds up to 2,953 bytes of text, or 7,089 digits: a link, a phone number, a contact card, the credentials of a WiFi network. On this page:

- the [parameters](#parameters) the API reads, with their defaults and limits;
- how much [data a code can hold](#capacity), and how its size in pixels relates to its modules;
- the [payload formats](#payload-formats) phones act on (URL, WiFi, contact, SMS, location);
- [code examples](#code-examples) in curl, Python and Node.js, and the [errors](#errors) to handle;
- how to [move from the Google Chart API](#migrating-from-the-google-chart-api) by changing the host.

To compare this API with goQR.me, QuickChart and QR Code Generator, read [QR code API compared](https://www.image-charts.com/qr-code-api). To make a code that joins a WiFi network without writing a URL, use the [WiFi QR code generator](https://www.image-charts.com/wifi-qr-code-generator).

## Parameters

`cht`, `chs` and `chl` are required. The others change how the code is drawn. A value the API cannot read returns HTTP 400, see [Errors](#errors).

| Parameter | What it controls | Values and default |
|---|---|---|
| `cht=qr` | Chart type | Required. |
| `chs` | Size in pixels, `<width>x<height>` | Required. From `1x1` to `999x999`. Give the same width and height: a QR code is square. Below 29 pixels wide the API returns a blank square. |
| `chl` | The text to encode | Required. UTF-8, URL-encoded. See [QR code data](#qr-code-data). |
| `chld` | Error correction level and margin | `<level>\|<margin>`, for example `chld=H\|2`. Level `L` (default), `M`, `Q` or `H`. Margin in modules, 4 by default. |
| `choe` | Data encoding | `UTF-8`, the only accepted value. |
| `chof` | Output format | `.png` (default) or `.svg`. |
| `icqrf` | Foreground color | `RRGGBB` or `RRGGBBAA`. Default `000000`. |
| `icqrb` | Background color | `RRGGBB` or `RRGGBBAA`. Default `FFFFFF`. `FFFFFF00` is transparent. |

Free requests carry a small Image-Charts mark in the margin and are limited to 10 per minute per IP address ([limits and quotas](/limits-and-quotas)). A paid plan adds `icac` and `ichm` to the URL to sign it with your account, see [Enterprise](/enterprise).

#### Syntax

```
cht=qr
chs=200x200
chl=This is so awesome
```

[![QR code that encodes the text This is so awesome](https://image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&icac=documentation&ichm=49f29fa419e8e341388f8cf0b9f8a43154cbad4683752b0015207ae583ee6b35)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&icac=documentation&ichm=49f29fa419e8e341388f8cf0b9f8a43154cbad4683752b0015207ae583ee6b35)

## QR code data

`chl=<data>`

The text to encode, URL-encoded once. Encode it with `encodeURIComponent` in JavaScript, `urllib.parse.quote` or `urlencode` in Python, `rawurlencode` in PHP. A `+` and a `%20` both read as a space. A code holds digits, letters, raw bytes or Kanji, and the encoder picks the most compact mode for the text you send.

`Hello world` is sent as `chl=Hello%20world`:

[![QR code that encodes Hello world](https://image-charts.com/chart?chs=150x150&cht=qr&chl=Hello%20world&choe=UTF-8&icac=documentation&ichm=f4fd40a4e7b166108e703d8a02ae7b9c8d7c320e2877284cf210f66cb188dd78)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?chs=150x150&cht=qr&chl=Hello%20world&choe=UTF-8&icac=documentation&ichm=f4fd40a4e7b166108e703d8a02ae7b9c8d7c320e2877284cf210f66cb188dd78)

```
chs=150x150
cht=qr
chl=Hello world
choe=UTF-8
```

A GET URL of 7,100 characters still rendered when we measured, but some email clients, proxies and spreadsheet cells cut long URLs. For a long payload, send the parameters in the body of a [POST request](/reference/post-requests).

## Capacity

How much a code holds depends on the kind of characters and on the error correction level. These are the limits of the largest QR code (version 40), from the QR code standard (ISO/IEC 18004). The byte limits at `L` and `H` and the digit limit at `L` were checked on the API.

| Error correction | Digits only | Letters (A-Z, 0-9, space, `$%*+-./:`) | Bytes (any UTF-8 text) | Kanji |
|---|---|---|---|---|
| `L`, 7% recovery | 7,089 | 4,296 | 2,953 | 1,817 |
| `M`, 15% recovery | 5,596 | 3,391 | 2,331 | 1,435 |
| `Q`, 25% recovery | 3,993 | 2,420 | 1,663 | 1,024 |
| `H`, 30% recovery | 3,057 | 1,852 | 1,273 | 784 |

Lowercase letters and most punctuation count as bytes, and a UTF-8 character outside ASCII takes two to four bytes. One byte over the limit returns HTTP 400 with the type `IC_QRCODE_TOO_MUCH_DATA`.

### Size in pixels and modules

`chs` sets the image in pixels. The code itself is a grid of modules, the black and white squares. The smallest code (version 1) is 21 × 21 modules and each version adds 4, up to 177 × 177 modules for version 40. A "101 × 101" QR code is therefore version 21. The more text you encode and the higher the error correction level, the more modules the code needs; `chs` only decides how many pixels each module gets.

For a code shown on screen, 150 to 300 pixels is enough for a link. For print, ask for `chof=.svg`, which scales without blur.

## Data encoding

`choe=<output_encoding>`

How the text is encoded in the code. `UTF-8` is the only supported value, and the default. Any other value returns HTTP 400.

## Output format

A QR code comes in two formats:

- `png` bitmap image, the default;
- `svg` vector image.

Select it with `chof`:

- `chof=.svg` returns an SVG (`Content-Type: image/svg+xml`);
- `chof=.png` returns a PNG.

Any other value, such as `.gif`, returns HTTP 400.

[![QR code drawn as an SVG vector image](https://image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&chof=.svg&icac=documentation&ichm=cf5b4f03e75d1748f3cff2c4c827a2ef21021ee649cfcc82462bb89256e38b30)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&chof=.svg&icac=documentation&ichm=cf5b4f03e75d1748f3cff2c4c827a2ef21021ee649cfcc82462bb89256e38b30)

```
chs=200x200
cht=qr
chl=This is so awesome
choe=UTF-8
chof=.svg
```

## Background color

#### Syntax

`icqrb=<color>`

`<color>`: QR code background color, in [RRGGBB\[AA\] hexadecimal format](/reference/color-format). Default is `FFFFFF` (white). An alpha of `00` makes the background transparent.

[![QR code on a light green background](https://image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&icqrb=CAF3C37C&icac=documentation&ichm=e9802669e6b8a7b9be3e12af624f2125ab48d23573287f5a71d9c4552766ef36)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&icqrb=CAF3C37C&icac=documentation&ichm=e9802669e6b8a7b9be3e12af624f2125ab48d23573287f5a71d9c4552766ef36)

## Foreground Color

#### Syntax

`icqrf=<color>`

`<color>`: QR code foreground color, in [RRGGBB\[AA\] hexadecimal format](/reference/color-format). Default is `000000` (black).

[![QR code drawn in teal](https://image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&icqrf=0096887C&icac=documentation&ichm=20cfa308f73bc1b9d8417fbad1a319e8ed6f9e569314471894808fa869b30b6e)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?chs=200x200&cht=qr&chl=This%20is%20so%20awesome&choe=UTF-8&icqrf=0096887C&icac=documentation&ichm=20cfa308f73bc1b9d8417fbad1a319e8ed6f9e569314471894808fa869b30b6e)

Keep the foreground clearly darker than the background. Most scanners expect dark modules on a light background, and an inverted or low-contrast code may not scan.

## Error correction level and margin

`chld=<error_correction_level>|<margin>`

- *error_correction_level*: QR codes support four levels of error correction to recover missing, misread or hidden data. More redundancy leaves less room for data (see [Capacity](#capacity)).
    - `L`, the default, recovers up to 7% of the code;
    - `M` recovers up to 15%;
    - `Q` recovers up to 25%;
    - `H` recovers up to 30%.
- *margin*: the width of the quiet zone around the code, counted in modules, not pixels. The default is 4. `chld=H|0` removes it.

`L` suits a code shown on a screen. `Q` or `H` suits stickers, packaging, outdoor signs and a code with a small logo pasted over its center.

[![QR code with the highest error correction and a margin of one module](https://image-charts.com/chart?cht=qr&chs=200x200&chld=H%7C1&chl=https%3A%2F%2Fwww.image-charts.com&icac=documentation&ichm=8bc896da356f6cd1e72824f622b567447315406efbeb6150af9f3e33348b65f6)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?cht=qr&chs=200x200&chld=H%7C1&chl=https%3A%2F%2Fwww.image-charts.com&icac=documentation&ichm=8bc896da356f6cd1e72824f622b567447315406efbeb6150af9f3e33348b65f6)

```
cht=qr
chs=200x200
chld=H|1
chl=https://www.image-charts.com
```

## Payload formats

A phone camera acts on the text it reads: it opens a link, offers to call, to send a message or to join a network. Each action has its own text convention. Write the text as shown below, then URL-encode it into `chl`.

| Action | Text to encode | `chl` value |
|---|---|---|
| Open a web page | `https://www.image-charts.com` | `https%3A%2F%2Fwww.image-charts.com` |
| Call a number | `tel:+15555550100` | `tel%3A%2B15555550100` |
| Write an email | `mailto:support@example.com?subject=Hello` | `mailto%3Asupport%40example.com%3Fsubject%3DHello` |
| Send a text message | `SMSTO:+15555550100:Hello` | `SMSTO%3A%2B15555550100%3AHello` |
| Join a WiFi network | `WIFI:T:WPA;S:Demo;P:hunter22;;` | `WIFI%3AT%3AWPA%3BS%3ADemo%3BP%3Ahunter22%3B%3B` |
| Show a location | `geo:48.8584,2.2945` | `geo%3A48.8584%2C2.2945` |
| Save a contact (short) | `MECARD:N:Doe,Jane;TEL:+15555550100;EMAIL:jane@example.com;;` | `MECARD%3AN%3ADoe%2CJane%3BTEL%3A%2B15555550100%3BEMAIL%3Ajane%40example.com%3B%3B` |

A contact can also be a vCard, one field per line. The line breaks are encoded as `%0A`:

```
BEGIN:VCARD
VERSION:3.0
N:Doe;Jane
FN:Jane Doe
TEL:+15555550100
EMAIL:jane@example.com
END:VCARD
```

```
https://image-charts.com/chart?cht=qr&chs=300x300&chl=BEGIN%3AVCARD%0AVERSION%3A3.0%0AN%3ADoe%3BJane%0AFN%3AJane%20Doe%0ATEL%3A%2B15555550100%0AEMAIL%3Ajane%40example.com%0AEND%3AVCARD
```

### WiFi QR codes

In a `WIFI:` payload, `T` is the security type (`WPA`, `WEP` or `nopass`), `S` the network name, `P` the password, and `H:true` marks a hidden network. A backslash escapes `\`, `;`, `,`, `:` and `"` inside the name and the password, before the whole payload is URL-encoded.

[![QR code that joins the WiFi network Demo](https://image-charts.com/chart?cht=qr&chs=200x200&chl=WIFI%3AT%3AWPA%3BS%3ADemo%3BP%3Ahunter22%3B%3B&icac=documentation&ichm=243690d3063bc8128d3311257e399a2cff094e6b8fd43b5eef4a3e56995be99f)](https://editor.image-charts.com/?tab_viewer=image&tab_editor=form#https:/image-charts.com/chart?cht=qr&chs=200x200&chl=WIFI%3AT%3AWPA%3BS%3ADemo%3BP%3Ahunter22%3B%3B&icac=documentation&ichm=243690d3063bc8128d3311257e399a2cff094e6b8fd43b5eef4a3e56995be99f)

The [WiFi QR code generator](https://www.image-charts.com/wifi-qr-code-generator) builds this URL from a form, escapes the fields for you and prints a card to put on the wall.

## Code examples

The curl, Python and Node.js examples download the same PNG, `qr.png`. They were run on 12 December 2026.

### HTML

```html
<img alt="QR code that opens www.image-charts.com" width="300" height="300" src="https://image-charts.com/chart?cht=qr&chs=300x300&chl=https%3A%2F%2Fwww.image-charts.com">
```

In HTML, write each `&` of the URL as `&amp;` if your template does not do it for you.

### curl

```bash
curl -o qr.png 'https://image-charts.com/chart?cht=qr&chs=300x300&chld=M%7C2&chl=https%3A%2F%2Fwww.image-charts.com'
```

### Python

```python
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from urllib.error import HTTPError

params = {
    "cht": "qr",
    "chs": "300x300",
    "chl": "https://www.image-charts.com",
    "chld": "M|2",
}
url = "https://image-charts.com/chart?" + urlencode(params)

try:
    with urlopen(Request(url, headers={"User-Agent": "qr-example"})) as response:
        with open("qr.png", "wb") as f:
            f.write(response.read())
except HTTPError as error:
    print(error.code, error.headers.get("x-ic-error-validation"))
```

### Node.js

```js
import { writeFile } from 'node:fs/promises';

const params = new URLSearchParams({
  cht: 'qr',
  chs: '300x300',
  chl: 'https://www.image-charts.com',
  chld: 'M|2',
});
const response = await fetch(`https://image-charts.com/chart?${params}`);
if (!response.ok) {
  throw new Error(response.headers.get('x-ic-error-validation'));
}
await writeFile('qr.png', Buffer.from(await response.arrayBuffer()));
```

The [SDKs](/sdk-and-libraries) build and sign the same URL in JavaScript, PHP, Python, Java, Ruby, C#, Go and Rust.

## Errors

A request the API refuses returns HTTP 400 with an image that describes the error, so a broken URL shows a visible error instead of a code nobody can scan. The `x-ic-error-validation` response header carries the same message as JSON: log that one.

| Request | Status | What the header says |
|---|---|---|
| `chl` missing | 400 | `"chl" is required` |
| `chs=1000x1000` | 400 | `chs` must be no more than `999x999` |
| `chld=X` | 400 | the level must be `L`, `M`, `Q` or `H`, and the margin a number |
| `choe=ISO-8859-1` | 400 | `"choe" must be [UTF-8]` |
| `chof=.gif` | 400 | `"chof" must be one of [.png, .svg]` |
| `icqrf=ZZZ` | 400 | the color must match `RRGGBB` or `RRGGBBAA` |
| 2,954 bytes at level `L` | 400 | `IC_QRCODE_TOO_MUCH_DATA` |

The [errors](/errors) page lists every status and error code, and [limits and quotas](/limits-and-quotas) explains what happens over the free quota.

## Migrating from the Google Chart API

The Google Chart API QR code endpoint, `chart.googleapis.com/chart?cht=qr`, no longer serves images. Image-Charts reads the same `cht=qr`, `chs`, `chl`, `chld` and `choe` parameters, so moving is a change of host:

```diff
- https://chart.googleapis.com/chart?cht=qr&chs=150x150&chl=Hello%20world&choe=UTF-8
+ https://image-charts.com/chart?cht=qr&chs=150x150&chl=Hello%20world&choe=UTF-8
```

The [migration guide](https://www.image-charts.com/migrating-from-google-image-charts) covers the other chart types.

## FAQ

### Is the QR code API free?

Yes. Requests without an account are free, limited to 10 per minute per IP address, and the code carries a small Image-Charts mark in its margin. A [paid plan](https://www.image-charts.com/pricing) signs each URL with your account, which raises that limit and removes the mark.

### Do I need an API key?

Not for the free tier. A paid account adds two query parameters instead of a header: `icac`, your account ID, and `ichm`, an HMAC-SHA256 signature of the query. The URL stays a plain image link.

### What is the default QR code size?

There is none: `chs` is required. `chs=150x150` gives a code that a phone reads from a screen, and `chs=300x300` or an SVG suits print.

### How much text can a QR code hold?

Up to 2,953 bytes of UTF-8 text, 4,296 letters or 7,089 digits at error correction level `L`, less at higher levels. See [Capacity](#capacity).

### Can I put a logo in the middle of the code?

Not with a parameter. Render the code at level `H`, which survives about 30% damage, paste a small logo over its center in your own tool, then check that phones still scan it.

### Does chart.googleapis.com still generate QR codes?

No. A request to `https://chart.googleapis.com/chart?cht=qr&chs=150x150&chl=Hello%20world` returned HTTP 404 when we tested it on 23 December 2026. Keep the query string and change the host to `image-charts.com`, as shown in [Migrating from the Google Chart API](#migrating-from-the-google-chart-api).

### Does the API make dynamic QR codes?

No. The code holds exactly the text you send. To change where a printed code leads, encode a short URL on your own domain and change its redirect on your side.
