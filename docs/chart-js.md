---
title: "Chart.js to Image API: Render Chart.js Charts as PNG by URL"
sidebar_label: Chart.js
description: "Turn a Chart.js configuration into a PNG image with one GET URL, server-side. Supported version (2.8.0), default colors, size, background, code examples and FAQ."
sidebar_position: 11
---

# Chart.js to image: render a Chart.js chart as a PNG from a URL

Image-Charts turns a Chart.js configuration into a PNG image on its servers. You put the configuration in the `c` parameter of `https://image-charts.com/chart.js/2.8.0`, and the URL returns the image. Your side needs no browser, no canvas and no Node.js. Because it is a plain GET request, the URL works as the `src` of an `<img>` tag in an email, a PDF or a chat message. The API reads the Chart.js **2.8.0** configuration format.

```
https://image-charts.com/chart.js/2.8.0?bkg=white&c={"type":"pie","data":{"labels":["Email","Search","Direct"],"datasets":[{"data":[12,30,18]}]}}
```

That URL returns a 1000 × 600 pixel PNG: 500 × 300 by default, drawn at a pixel ratio of 2. The slices get the [default colors](#default-colors) because the dataset sets no `backgroundColor`. What this page says about the API's behavior was measured on the live API on 3 December 2026.

## Convert a Chart.js chart to an image

Where the image is needed decides the method:

| Where you are | Method | What you get |
|---|---|---|
| In the browser, with the chart already drawn | `chart.toBase64Image()` from Chart.js | A `data:image/png;base64,…` URL of the canvas, with a transparent background unless you paint one |
| On your own Node.js server | A canvas package, such as `chartjs-node-canvas` | A PNG buffer, with `canvas` and its system libraries installed on the server |
| Anywhere a URL works (email, PDF, Slack, a backend in any language) | The Image-Charts URL on this page | A PNG answered by a GET request, with nothing to install |

To convert a chart that already runs in your page, keep its configuration object: the `type`, `data` and `options` you passed to `new Chart(ctx, config)`. Send that object as the `c` parameter, and the same chart comes back as a PNG. Functions in the configuration, such as callbacks, are not supported, and options renamed in Chart.js 3 must be written the [2.8.0 way](#chartjs-3-and-4-configurations).

## Overview

On this page, you'll learn:

- What is Chart.js
- Which method converts a Chart.js chart to an image, in the browser, on your server or by URL
- How to use Chart.js configuration object as input for Image-Charts
- Which Chart.js version is supported, and how to adapt a Chart.js 3 or 4 configuration
- Which colors a chart gets when you set none
- How to customize your Chart.js image chart
- How to get the image from curl, Python and Node.js

Chart.js is the most popular open-source charting library. Image Charts supports [Chart.js configuration object](https://www.chartjs.org/docs/2.8.0) as input in the URL.


A Chart.js definition like the one below is represented in JavaScript Object Notation (JSON). Take a look at [Chart.js documentation](https://www.chartjs.org/docs/2.8.0/charts/) to discover all the available parameters.

```json
{
  "type": "line",
  "data": {
    "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    "datasets": [
      {
        "backgroundColor": "rgba(255,150,150,0.5)",
        "borderColor": "rgb(255,150,150)",
        "data": [-23, 64, 21, 53, -39, -30, 28, -10],
        "label": "Dataset",
        "fill": "origin"
      }
    ]
  }
}
```

## Chart definition

To generate chart image using chart.js object format, put the Chart.js definition object in the URL using the `chart` (or `c`) query parameter, like this:

```url
https://image-charts.com/chart.js/2.8.0?bkg=white&c={type:'line',data:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'],datasets:[{backgroundColor:'rgba(255,150,150,0.5)',borderColor:'rgb(255,150,150)',data:[-23,64,21,53,-39,-30,28,-10],label:'Dataset',fill:'origin'}]}}
```

Image-Charts will take Chart.js configuration as input and render it on its world-wide distributed backends as an image.


[![chart](https://image-charts.com/chart.js/2.8.0?bkg=white&c=%7Btype%3A%27line%27%2Cdata%3A%7Blabels%3A%5B%27Jan%27%2C%27Feb%27%2C%27Mar%27%2C%27Apr%27%2C%27May%27%2C%27Jun%27%2C%27Jul%27%2C%27Aug%27%5D%2Cdatasets%3A%5B%7BbackgroundColor%3A%27rgba(255%2C150%2C150%2C0.5)%27%2CborderColor%3A%27rgb(255%2C150%2C150)%27%2Cdata%3A%5B-23%2C64%2C21%2C53%2C-39%2C-30%2C28%2C-10%5D%2Clabel%3A%27Dataset%27%2Cfill%3A%27origin%27%7D%5D%7D%7D&icac=documentation&ichm=f726d38cbcd26e56347df22711b8730221170e2320f558f3c378e798ab69dc46)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&c=%7Btype%3A%27line%27%2Cdata%3A%7Blabels%3A%5B%27Jan%27%2C%27Feb%27%2C%27Mar%27%2C%27Apr%27%2C%27May%27%2C%27Jun%27%2C%27Jul%27%2C%27Aug%27%5D%2Cdatasets%3A%5B%7BbackgroundColor%3A%27rgba(255%2C150%2C150%2C0.5)%27%2CborderColor%3A%27rgb(255%2C150%2C150)%27%2Cdata%3A%5B-23%2C64%2C21%2C53%2C-39%2C-30%2C28%2C-10%5D%2Clabel%3A%27Dataset%27%2Cfill%3A%27origin%27%7D%5D%7D%7D&icac=documentation&ichm=f726d38cbcd26e56347df22711b8730221170e2320f558f3c378e798ab69dc46)

Let's take another example, a pie chart with Chart.js will be something like:

```json
{
  "type": "pie",
  "data": {
    "datasets": [
      {
        "data": [84, 28, 57, 19, 97],
        "backgroundColor": [
          "rgba(255,99,132,0.5)",
          "rgba(255,159,64,0.5)",
          "rgba(255,205,86,0.5)",
          "rgba(75,192,192,0.5)",
          "rgba(54,162,235,0.5)"
        ],
        "label": "Dataset 1"
      }
    ],
    "labels": ["Red", "Orange", "Yellow", "Green", "Blue"]
  }
}
```

In order to render it as an image, we will use Image-Charts API:

```
https://image-charts.com/chart.js/2.8.0?bkg=white&c={%20%22type%22:%20%22pie%22,%20%22data%22:%20{%20%22datasets%22:%20[%20{%20%22data%22:%20[84,%2028,%2057,%2019,%2097],%20%22backgroundColor%22:%20[%20%22rgba(255,99,132,0.5)%22,%20%22rgba(255,159,64,0.5)%22,%20%22rgba(255,205,86,0.5)%22,%20%22rgba(75,192,192,0.5)%22,%20%22rgba(54,162,235,0.5)%22%20],%20%22label%22:%20%22Dataset%201%22%20}%20],%20%22labels%22:%20[%22Red%22,%20%22Orange%22,%20%22Yellow%22,%20%22Green%22,%20%22Blue%22]%20}%20}
```

[![pie chart as chart url](https://image-charts.com/chart.js/2.8.0?bkg=white&c={%20%22type%22:%20%22pie%22,%20%22data%22:%20{%20%22datasets%22:%20[%20{%20%22data%22:%20[84,%2028,%2057,%2019,%2097],%20%22backgroundColor%22:%20[%20%22rgba(255,99,132,0.5)%22,%20%22rgba(255,159,64,0.5)%22,%20%22rgba(255,205,86,0.5)%22,%20%22rgba(75,192,192,0.5)%22,%20%22rgba(54,162,235,0.5)%22%20],%20%22label%22:%20%22Dataset%201%22%20}%20],%20%22labels%22:%20[%22Red%22,%20%22Orange%22,%20%22Yellow%22,%20%22Green%22,%20%22Blue%22]%20}%20}&icac=documentation&ichm=1db1952608bb9521c63e66737aefbbf075512c961f4a9b5aba87fb0838df1fa7)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&c={%20%22type%22:%20%22pie%22,%20%22data%22:%20{%20%22datasets%22:%20[%20{%20%22data%22:%20[84,%2028,%2057,%2019,%2097],%20%22backgroundColor%22:%20[%20%22rgba(255,99,132,0.5)%22,%20%22rgba(255,159,64,0.5)%22,%20%22rgba(255,205,86,0.5)%22,%20%22rgba(75,192,192,0.5)%22,%20%22rgba(54,162,235,0.5)%22%20],%20%22label%22:%20%22Dataset%201%22%20}%20],%20%22labels%22:%20[%22Red%22,%20%22Orange%22,%20%22Yellow%22,%20%22Green%22,%20%22Blue%22]%20}%20}&icac=documentation&ichm=1db1952608bb9521c63e66737aefbbf075512c961f4a9b5aba87fb0838df1fa7)

:::info
Some JSON character (like `#`) do not work well inside URLs. It's recommended to **always URL-encode the chart definition**.
:::

A definition with too many datasets, points, labels or texts is refused with a `400` HTTP status code. The limits are listed in [Chart complexity limits](/limits-and-quotas#get-chartjs).


## Chart.js version

The Chart.js version is part of the path:

```url
https://image-charts.com/chart.js/{version}
```

With `version` being one of:

- `2.8.0` ([documentation](https://www.chartjs.org/docs/2.8.0/))
- Need another version for your project? [Contact us](mailto:support@image-charts.com)

Any other value in the path (`3.2.0`, `4.4.0`, `2.9.4`, `latest`) is not an API route. The request is redirected to the website and ends on a `404` HTML page instead of an image.

### Chart.js 3 and 4 configurations

A configuration written for Chart.js 3 or 4 is still drawn, with an HTTP `200`, but the options whose name changed in version 3 are ignored. For instance, `options.plugins.legend` has no effect and a `scales.y` block does not set the y axis. Pie, doughnut and polar area charts usually need no change, because their `data` block has the same shape in both versions.

To make a Chart.js 3 or 4 configuration render as intended, write these options the 2.8.0 way ([Chart.js 3 migration guide](https://www.chartjs.org/docs/latest/migration/v3-migration.html)):

- `options.plugins.legend` → `options.legend`
- `options.plugins.title` → `options.title`
- `options.plugins.tooltip` → `options.tooltips`
- `options.scales.x: {…}` → `options.scales.xAxes: [{…}]`, and `scales.y` → `scales.yAxes: [{…}]`
- `scales.y.min` and `scales.y.max` → `yAxes: [{ ticks: { min, max } }]`
- `scales.y.beginAtZero` → `yAxes: [{ ticks: { beginAtZero: true } }]`
- `indexAxis: 'y'` on a bar chart → `"type": "horizontalBar"`

Need Chart.js 3 or 4 rendered on your own servers instead? [Server-side chart rendering: library or hosted API](https://www.image-charts.com/server-side-chart-rendering) compares chartjs-node-canvas, the Highcharts export server, AG Charts and Image-Charts, with their licences and requirements.

## Default colors

When a dataset sets no `backgroundColor`, Image-Charts fills it from a palette of seven colors, in this order:

1. `#4d89f9` (blue)
2. `#00b88a` (green)
3. `#ff9f40` (orange)
4. `#ff6384` (pink)
5. `#9966ff` (purple)
6. `#ffcc33` (yellow)
7. `#c9cbcf` (grey)

![Chart.js pie chart rendered by Image-Charts with no backgroundColor, seven slices in the default palette (blue #4d89f9, green #00b88a, orange #ff9f40, pink #ff6384, purple #9966ff, yellow #ffcc33 and grey #c9cbcf), each hex code shown in the legend](/img/docs/chartjs-default-palette-pie.png)

```json
{
  "type": "pie",
  "data": {
    "labels": ["#4d89f9", "#00b88a", "#ff9f40", "#ff6384", "#9966ff", "#ffcc33", "#c9cbcf"],
    "datasets": [{ "data": [1, 1, 1, 1, 1, 1, 1] }]
  },
  "options": { "legend": { "position": "right" } }
}
```

How the palette is applied depends on the chart type:

- **Pie and doughnut charts**: one color per slice (arc segment). After the seventh slice the palette starts over, so slice 8 is blue again.
- **Bar and line charts**: one color per dataset. Every bar of the first dataset is blue, every bar of the second is green, and so on.
- **Line charts** are filled under the line by default. Add `"fill": false` to a dataset to draw only the line, and give each dataset a `label`, otherwise the legend reads `undefined`.

Chart.js itself behaves differently. Its documented default color is `rgba(0, 0, 0, 0.1)`, a light grey, in [2.8.0](https://www.chartjs.org/docs/2.8.0/general/colors.html), in [3.2.0 for pie and doughnut arcs](https://www.chartjs.org/docs/3.2.0/charts/doughnut.html) and in [the current version](https://www.chartjs.org/docs/latest/general/colors.html). In the browser, a pie chart without `backgroundColor` therefore has grey slices, unless the Colors plugin of Chart.js 4 is enabled. The same configuration sent to Image-Charts gets the seven colors above.

To choose the colors yourself, set `backgroundColor` on the dataset, either one color for the whole dataset or an array with one color per slice or bar. Hex codes, `rgb()`, `rgba()` and color names all work, for instance `"backgroundColor": ["#e8710a", "rgba(26,115,232,0.5)", "green"]`. The [pie chart example](#chart-definition) above sets five `rgba()` colors this way.

## Chart size

Both the width and height of the chart output image can be specified in pixel using `width` and `height` query parameters. Default values are `width=500` and `height=300`.

`width` and `height` each accept a value from 1 to 999 pixels, the same per-side maximum as [`chs`](/reference/chart-size) on `/chart`. A larger value is rejected with a `400` HTTP status code and the `IS_VALIDATION_ERROR` [error code](/errors#error-codes) in the `x-ic-error-code` response header.

Here is a 300x200 chart:

```
https://image-charts.com/chart.js/2.8.0
?width=300
&height=200
&bkg=white
&c={"type":"bar","data":{"labels":["January","February","March","April","May","June","July"],"datasets":[{"backgroundColor":"rgba(54,162,235,0.5)","borderColor":"rgb(54,162,235)","borderWidth":1,"data":[73,41,29,61,-65,59,38]}]},"options":{"legend":{"display":false}}}
```

[![chart.js as image](https://image-charts.com/chart.js/2.8.0?width=300&height=200&bkg=white&c=%7B%22type%22%3A%22bar%22%2C%22data%22%3A%7B%22labels%22%3A%5B%22January%22%2C%22February%22%2C%22March%22%2C%22April%22%2C%22May%22%2C%22June%22%2C%22July%22%5D%2C%22datasets%22%3A%5B%7B%22backgroundColor%22%3A%22rgba(54%2C162%2C235%2C0.5)%22%2C%22borderColor%22%3A%22rgb(54%2C162%2C235)%22%2C%22borderWidth%22%3A1%2C%22data%22%3A%5B73%2C41%2C29%2C61%2C-65%2C59%2C38%5D%7D%5D%7D%2C%22options%22%3A%7B%22legend%22%3A%7B%22display%22%3Afalse%7D%7D%7D&icac=documentation&ichm=c8f37198a912611604a7e1628d3ab43c3f15cfa73080c15c3c6bc75bf7f8bdd4)](https://editor.image-charts.com/chart.js/2.8.0?width=300&height=200&bkg=white&c=%7B%22type%22%3A%22bar%22%2C%22data%22%3A%7B%22labels%22%3A%5B%22January%22%2C%22February%22%2C%22March%22%2C%22April%22%2C%22May%22%2C%22June%22%2C%22July%22%5D%2C%22datasets%22%3A%5B%7B%22backgroundColor%22%3A%22rgba(54%2C162%2C235%2C0.5)%22%2C%22borderColor%22%3A%22rgb(54%2C162%2C235)%22%2C%22borderWidth%22%3A1%2C%22data%22%3A%5B73%2C41%2C29%2C61%2C-65%2C59%2C38%5D%7D%5D%7D%2C%22options%22%3A%7B%22legend%22%3A%7B%22display%22%3Afalse%7D%7D%7D&icac=documentation&ichm=c8f37198a912611604a7e1628d3ab43c3f15cfa73080c15c3c6bc75bf7f8bdd4)

### Pixel ratio

Charts are drawn with a device pixel ratio of `2`, so the output image is twice the requested size. The 300x200 chart above is a 600x400 pixel image.

The Chart.js [`devicePixelRatio`](https://www.chartjs.org/docs/2.8.0/general/device-pixel-ratio.html) option can lower this ratio. For instance, `devicePixelRatio: 1` produces an image of exactly `width` x `height` pixels:

```json
{
  "type": "bar",
  ...
  "options": {
    ...
    "devicePixelRatio": 1
  }
}
```

The option is applied only when it is a number no greater than `2` that leaves at least one pixel on each side of the image. Any other value is ignored and the chart is drawn with a ratio of `2`.

## Axis ticks

Each numeric, logarithmic, time or radial axis renders at most 1000 ticks. A configuration that needs more is rejected with a `400` HTTP status code and the `IS_VALIDATION_ERROR` [error code](/errors#error-codes) in the `x-ic-error-code` response header. The `x-ic-error-validation` header names the axis, for instance `The y-axis-0 axis would render more than 1000 ticks`.

This y axis goes from 0 to 1000 in steps of 10, so it renders 101 ticks. With `"stepSize": 1` it would need 1001 ticks and be rejected.

```json
{
  "type": "line",
  ...
  "options": {
    "scales": {
      "yAxes": [{ "ticks": { "min": 0, "max": 1000, "stepSize": 10 } }]
    }
  }
}
```

To stay under the limit:

- on numeric and radial axes, raise `ticks.stepSize`, narrow `ticks.min` and `ticks.max`, or set `ticks.maxTicksLimit`
- on time axes, raise `time.stepSize` or use a larger `time.unit`
- on time axes whose `ticks.source` is `labels` or `data`, send fewer labels or points, or set `ticks.source` to `auto`
- on logarithmic axes, narrow the range: they render 9 ticks per power of ten
- on category axes, send fewer labels, or narrow `ticks.min` and `ticks.max`

A category axis renders one tick per label between `ticks.min` and `ticks.max`. It has no limit of its own, but its labels are limited (see [Chart complexity limits](/limits-and-quotas#get-chartjs)). All the axes of a chart render at most 11,000 ticks together. Past that, the `x-ic-error-validation` header reads `The axes would render more than 11000 ticks together` and names the axis that crossed the limit. Remove axes, or apply the remedies above.

## Background color

Chart background color can be defined with the `backgroundColor` (or `bkg`) query parameter. Image charts accepts multiple color format:

- rgb: `bkg=rgb(255,255,120)`, `backgroundColor=rgb(0,0,0)`
- named colors: `backgroundColor=red`, `bkg=white`
- url-encoded hex values: `bkg=%23ff00ff`, `backgroundColor=%23ffff00`

Without `bkg`, the background is black at about 10% opacity (alpha 25 out of 255), so the PNG looks light grey on a white page and dark on a dark one. Set `bkg=white` for an opaque white background.


Here is a bubble chart with a near white background (`bkg=%23FCFCFC`):

[![chart](https://image-charts.com/chart.js/2.8.0?bkg=%23FCFCFC&c=%7Btype%3A%22bubble%22%2Cdata%3A%7Bdatasets%3A%5B%7BbackgroundColor%3A%22rgba(255%2C99%2C132%2C0.5)%22%2CborderColor%3A%22rgb(255%2C99%2C132)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A62%2Cy%3A94%2Cr%3A9.8%2C%7D%2C%7Bx%3A-62%2Cy%3A-34%2Cr%3A7.4%2C%7D%2C%7Bx%3A8%2Cy%3A60%2Cr%3A1.8%2C%7D%2C%7Bx%3A-44%2Cy%3A59%2Cr%3A9.4%2C%7D%2C%7Bx%3A64%2Cy%3A46%2Cr%3A6.8%2C%7D%2C%7Bx%3A16%2Cy%3A-95%2Cr%3A10.8%2C%7D%2C%7Bx%3A95%2Cy%3A-80%2Cr%3A1.8%2C%7D%2C%5D%2C%7D%2C%7B%22backgroundColor%22%3A%22rgba(54%2C162%2C235%2C0.5)%22%2C%22borderColor%22%3A%22rgb(54%2C162%2C235)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A-15%2Cy%3A-28%2Cr%3A14.8%2C%7D%2C%7Bx%3A-31%2Cy%3A-53%2Cr%3A11%2C%7D%2C%7Bx%3A-70%2Cy%3A-74%2Cr%3A14%2C%7D%2C%7Bx%3A-48%2Cy%3A-6%2Cr%3A7%2C%7D%2C%7Bx%3A-82%2Cy%3A34%2Cr%3A13.6%2C%7D%2C%7Bx%3A-89%2Cy%3A-71%2Cr%3A16.8%2C%7D%2C%7Bx%3A15%2Cy%3A-38%2Cr%3A0.2%2C%7D%2C%5D%7D%5D%7D%2C%22options%22%3A%7B%22legend%22%3A%7B%22display%22%3Afalse%7D%7D%7D&icac=documentation&ichm=3a4175df4a10877260c39c50ee7bdf0a45ee88c80d52bfd423e97f753029b4da)](https://editor.image-charts.com/chart.js/2.8.0?bkg=%23FCFCFC&c=%7Btype%3A%22bubble%22%2Cdata%3A%7Bdatasets%3A%5B%7BbackgroundColor%3A%22rgba(255%2C99%2C132%2C0.5)%22%2CborderColor%3A%22rgb(255%2C99%2C132)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A62%2Cy%3A94%2Cr%3A9.8%2C%7D%2C%7Bx%3A-62%2Cy%3A-34%2Cr%3A7.4%2C%7D%2C%7Bx%3A8%2Cy%3A60%2Cr%3A1.8%2C%7D%2C%7Bx%3A-44%2Cy%3A59%2Cr%3A9.4%2C%7D%2C%7Bx%3A64%2Cy%3A46%2Cr%3A6.8%2C%7D%2C%7Bx%3A16%2Cy%3A-95%2Cr%3A10.8%2C%7D%2C%7Bx%3A95%2Cy%3A-80%2Cr%3A1.8%2C%7D%2C%5D%2C%7D%2C%7B%22backgroundColor%22%3A%22rgba(54%2C162%2C235%2C0.5)%22%2C%22borderColor%22%3A%22rgb(54%2C162%2C235)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A-15%2Cy%3A-28%2Cr%3A14.8%2C%7D%2C%7Bx%3A-31%2Cy%3A-53%2Cr%3A11%2C%7D%2C%7Bx%3A-70%2Cy%3A-74%2Cr%3A14%2C%7D%2C%7Bx%3A-48%2Cy%3A-6%2Cr%3A7%2C%7D%2C%7Bx%3A-82%2Cy%3A34%2Cr%3A13.6%2C%7D%2C%7Bx%3A-89%2Cy%3A-71%2Cr%3A16.8%2C%7D%2C%7Bx%3A15%2Cy%3A-38%2Cr%3A0.2%2C%7D%2C%5D%7D%5D%7D%2C%22options%22%3A%7B%22legend%22%3A%7B%22display%22%3Afalse%7D%7D%7D&icac=documentation&ichm=3a4175df4a10877260c39c50ee7bdf0a45ee88c80d52bfd423e97f753029b4da)

```
bkg=%23FCFCFC
c={type:'bubble',data:{datasets:[{backgroundColor:'rgba(255,99,132,0.5)',borderColor:'rgb(255,99,132)',borderWidth:1,data:[{x:62,y:94,r:9.8,},{x:-62,y:-34,r:7.4,},{x:8,y:60,r:1.8,},{x:-44,y:59,r:9.4,},{x:64,y:46,r:6.8,},{x:16,y:-95,r:10.8,},{x:95,y:-80,r:1.8,},],},{"backgroundColor":"rgba(54,162,235,0.5)","borderColor":"rgb(54,162,235)",borderWidth:1,data:[{x:-15,y:-28,r:14.8,},{x:-31,y:-53,r:11,},{x:-70,y:-74,r:14,},{x:-48,y:-6,r:7,},{x:-82,y:34,r:13.6,},{x:-89,y:-71,r:16.8,},{x:15,y:-38,r:0.2,},]}]},"options":{"legend":{"display":false}}}
```

The same bubble chart with a black background expressed in rgb format (`bkg=rgb(0,0,0)`):

[![chart](https://image-charts.com/chart.js/2.8.0?bkg=rgb(0,0,0)&c=%7Btype%3A%22bubble%22%2Cdata%3A%7Bdatasets%3A%5B%7BbackgroundColor%3A%22rgba(255%2C99%2C132%2C0.5)%22%2CborderColor%3A%22rgb(255%2C99%2C132)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A62%2Cy%3A94%2Cr%3A9.8%2C%7D%2C%7Bx%3A-62%2Cy%3A-34%2Cr%3A7.4%2C%7D%2C%7Bx%3A8%2Cy%3A60%2Cr%3A1.8%2C%7D%2C%7Bx%3A-44%2Cy%3A59%2Cr%3A9.4%2C%7D%2C%7Bx%3A64%2Cy%3A46%2Cr%3A6.8%2C%7D%2C%7Bx%3A16%2Cy%3A-95%2Cr%3A10.8%2C%7D%2C%7Bx%3A95%2Cy%3A-80%2Cr%3A1.8%2C%7D%2C%5D%2C%7D%2C%7B%22backgroundColor%22%3A%22rgba(54%2C162%2C235%2C0.5)%22%2C%22borderColor%22%3A%22rgb(54%2C162%2C235)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A-15%2Cy%3A-28%2Cr%3A14.8%2C%7D%2C%7Bx%3A-31%2Cy%3A-53%2Cr%3A11%2C%7D%2C%7Bx%3A-70%2Cy%3A-74%2Cr%3A14%2C%7D%2C%7Bx%3A-48%2Cy%3A-6%2Cr%3A7%2C%7D%2C%7Bx%3A-82%2Cy%3A34%2Cr%3A13.6%2C%7D%2C%7Bx%3A-89%2Cy%3A-71%2Cr%3A16.8%2C%7D%2C%7Bx%3A15%2Cy%3A-38%2Cr%3A0.2%2C%7D%2C%5D%7D%5D%7D%2C%22options%22%3A%7B%22legend%22%3A%7B%22display%22%3Afalse%7D%7D%7D&icac=documentation&ichm=4e2580e5dc7b1cfd95a93898e246c265c13ce00a39ecfece6c0aa14662bd595f)](https://editor.image-charts.com/chart.js/2.8.0?bkg=rgb(0,0,0)&c=%7Btype%3A%22bubble%22%2Cdata%3A%7Bdatasets%3A%5B%7BbackgroundColor%3A%22rgba(255%2C99%2C132%2C0.5)%22%2CborderColor%3A%22rgb(255%2C99%2C132)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A62%2Cy%3A94%2Cr%3A9.8%2C%7D%2C%7Bx%3A-62%2Cy%3A-34%2Cr%3A7.4%2C%7D%2C%7Bx%3A8%2Cy%3A60%2Cr%3A1.8%2C%7D%2C%7Bx%3A-44%2Cy%3A59%2Cr%3A9.4%2C%7D%2C%7Bx%3A64%2Cy%3A46%2Cr%3A6.8%2C%7D%2C%7Bx%3A16%2Cy%3A-95%2Cr%3A10.8%2C%7D%2C%7Bx%3A95%2Cy%3A-80%2Cr%3A1.8%2C%7D%2C%5D%2C%7D%2C%7B%22backgroundColor%22%3A%22rgba(54%2C162%2C235%2C0.5)%22%2C%22borderColor%22%3A%22rgb(54%2C162%2C235)%22%2CborderWidth%3A1%2Cdata%3A%5B%7Bx%3A-15%2Cy%3A-28%2Cr%3A14.8%2C%7D%2C%7Bx%3A-31%2Cy%3A-53%2Cr%3A11%2C%7D%2C%7Bx%3A-70%2Cy%3A-74%2Cr%3A14%2C%7D%2C%7Bx%3A-48%2Cy%3A-6%2Cr%3A7%2C%7D%2C%7Bx%3A-82%2Cy%3A34%2Cr%3A13.6%2C%7D%2C%7Bx%3A-89%2Cy%3A-71%2Cr%3A16.8%2C%7D%2C%7Bx%3A15%2Cy%3A-38%2Cr%3A0.2%2C%7D%2C%5D%7D%5D%7D%2C%22options%22%3A%7B%22legend%22%3A%7B%22display%22%3Afalse%7D%7D%7D&icac=documentation&ichm=4e2580e5dc7b1cfd95a93898e246c265c13ce00a39ecfece6c0aa14662bd595f)

```
bkg=rgb(0,0,0)
chart={type:'bubble',data:{datasets:[{backgroundColor:'rgba(255,99,132,0.5)',borderColor:'rgb(255,99,132)',borderWidth:1,data:[{x:62,y:94,r:9.8,},{x:-62,y:-34,r:7.4,},{x:8,y:60,r:1.8,},{x:-44,y:59,r:9.4,},{x:64,y:46,r:6.8,},{x:16,y:-95,r:10.8,},{x:95,y:-80,r:1.8,},],},{"backgroundColor":"rgba(54,162,235,0.5)","borderColor":"rgb(54,162,235)",borderWidth:1,data:[{x:-15,y:-28,r:14.8,},{x:-31,y:-53,r:11,},{x:-70,y:-74,r:14,},{x:-48,y:-6,r:7,},{x:-82,y:34,r:13.6,},{x:-89,y:-71,r:16.8,},{x:15,y:-38,r:0.2,},]}]},"options":{"legend":{"display":false}}}
```

## Encoding

To reduce the whole URL size and don't run into issues, chart definition can be encoded with `encoding` query parameter.
Accepted values are `encoding=url` and `encoding=base64`. Default values is `encoding=url`.

Encoding the URL in base64 (`encoding=base64`):

```
https://image-charts.com/chart.js/2.8.0
?encoding=base64
&bkg=white
&c=ewogIHR5cGU6ICdyYWRhcicsCiAgZGF0YTogewogICAgbGFiZWxzOiBbCiAgICAgIFsnRWF0aW5nJywgJ0Rpbm5lciddLAogICAgICBbJ0RyaW5raW5nJywgJ1dhdGVyJ10sCiAgICAgICdTbGVlcGluZycsCiAgICAgIFsnRGVzaWduaW5nJywgJ0dyYXBoaWNzJ10sCiAgICAgICdDb2RpbmcnLAogICAgICAnQ3ljbGluZycsCiAgICAgICdSdW5uaW5nJywKICAgIF0sCiAgICBkYXRhc2V0czogWwogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBGaXJzdCBkYXRhc2V0JywKICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgOTksIDEzMiwgMC4yKScsCiAgICAgICAgYm9yZGVyQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgcG9pbnRCYWNrZ3JvdW5kQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgZGF0YTogWzI2LCA5LCA0MiwgMjMsIDQyLCAyNiwgMTBdLAogICAgICB9LAogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBTZWNvbmQgZGF0YXNldCcsCiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1NCwgMTYyLCAyMzUsIDAuMiknLAogICAgICAgIGJvcmRlckNvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIHBvaW50QmFja2dyb3VuZENvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIGRhdGE6IFs2LCA5OCwgMjcsIDU4LCA1MiwgMzksIDM1XSwKICAgICAgfSwKICAgIF0sCiAgfSwKICBvcHRpb25zOiB7CiAgICB0aXRsZTogewogICAgICBkaXNwbGF5OiB0cnVlLAogICAgICB0ZXh0OiAnQ2hhcnQuanMgUmFkYXIgQ2hhcnQnLAogICAgfSwKICB9LAp9Cg==
```

[![chart](https://image-charts.com/chart.js/2.8.0?encoding=base64&bkg=white&c=ewogIHR5cGU6ICdyYWRhcicsCiAgZGF0YTogewogICAgbGFiZWxzOiBbCiAgICAgIFsnRWF0aW5nJywgJ0Rpbm5lciddLAogICAgICBbJ0RyaW5raW5nJywgJ1dhdGVyJ10sCiAgICAgICdTbGVlcGluZycsCiAgICAgIFsnRGVzaWduaW5nJywgJ0dyYXBoaWNzJ10sCiAgICAgICdDb2RpbmcnLAogICAgICAnQ3ljbGluZycsCiAgICAgICdSdW5uaW5nJywKICAgIF0sCiAgICBkYXRhc2V0czogWwogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBGaXJzdCBkYXRhc2V0JywKICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgOTksIDEzMiwgMC4yKScsCiAgICAgICAgYm9yZGVyQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgcG9pbnRCYWNrZ3JvdW5kQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgZGF0YTogWzI2LCA5LCA0MiwgMjMsIDQyLCAyNiwgMTBdLAogICAgICB9LAogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBTZWNvbmQgZGF0YXNldCcsCiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1NCwgMTYyLCAyMzUsIDAuMiknLAogICAgICAgIGJvcmRlckNvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIHBvaW50QmFja2dyb3VuZENvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIGRhdGE6IFs2LCA5OCwgMjcsIDU4LCA1MiwgMzksIDM1XSwKICAgICAgfSwKICAgIF0sCiAgfSwKICBvcHRpb25zOiB7CiAgICB0aXRsZTogewogICAgICBkaXNwbGF5OiB0cnVlLAogICAgICB0ZXh0OiAnQ2hhcnQuanMgUmFkYXIgQ2hhcnQnLAogICAgfSwKICB9LAp9Cg==&icac=documentation&ichm=00c12b998b0897b4509ed13bba914b09c9aaf4bbe4cd736a3dedd333e203d6cb)](https://editor.image-charts.com/chart.js/2.8.0?encoding=base64&bkg=white&c=ewogIHR5cGU6ICdyYWRhcicsCiAgZGF0YTogewogICAgbGFiZWxzOiBbCiAgICAgIFsnRWF0aW5nJywgJ0Rpbm5lciddLAogICAgICBbJ0RyaW5raW5nJywgJ1dhdGVyJ10sCiAgICAgICdTbGVlcGluZycsCiAgICAgIFsnRGVzaWduaW5nJywgJ0dyYXBoaWNzJ10sCiAgICAgICdDb2RpbmcnLAogICAgICAnQ3ljbGluZycsCiAgICAgICdSdW5uaW5nJywKICAgIF0sCiAgICBkYXRhc2V0czogWwogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBGaXJzdCBkYXRhc2V0JywKICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgOTksIDEzMiwgMC4yKScsCiAgICAgICAgYm9yZGVyQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgcG9pbnRCYWNrZ3JvdW5kQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgZGF0YTogWzI2LCA5LCA0MiwgMjMsIDQyLCAyNiwgMTBdLAogICAgICB9LAogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBTZWNvbmQgZGF0YXNldCcsCiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1NCwgMTYyLCAyMzUsIDAuMiknLAogICAgICAgIGJvcmRlckNvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIHBvaW50QmFja2dyb3VuZENvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIGRhdGE6IFs2LCA5OCwgMjcsIDU4LCA1MiwgMzksIDM1XSwKICAgICAgfSwKICAgIF0sCiAgfSwKICBvcHRpb25zOiB7CiAgICB0aXRsZTogewogICAgICBkaXNwbGF5OiB0cnVlLAogICAgICB0ZXh0OiAnQ2hhcnQuanMgUmFkYXIgQ2hhcnQnLAogICAgfSwKICB9LAp9Cg==&icac=documentation&ichm=00c12b998b0897b4509ed13bba914b09c9aaf4bbe4cd736a3dedd333e203d6cb)

Basic URL encoding (`encoding=url`):

[![chart](https://image-charts.com/chart.js/2.8.0?bkg=white&c=%7Btype%3A%27polarArea%27%2Cdata%3A%7Bdatasets%3A%5B%7Bdata%3A%5B3%2C56%2C61%2C78%2C83%5D%2CbackgroundColor%3A%5B%27rgba(255%2C99%2C132%2C0.5)%27%2C%27rgba(255%2C159%2C64%2C0.5)%27%2C%27rgba(255%2C205%2C86%2C0.5)%27%2C%27rgba(75%2C192%2C192%2C0.5)%27%2C%27rgba(54%2C162%2C235%2C0.5)%27%2C%5D%7D%5D%7D%2Coptions%3A%7Btitle%3A%7Bdisplay%3Atrue%2Ctext%3A%27Chart.jsPolarAreaChart%27%2C%7D%7D%7D&encoding=url&icac=documentation&ichm=72da4102ce4f7620cd72fb177b153ffabc84d0dcbc0c03d791fecd63463c39a4)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&c=%7Btype%3A%27polarArea%27%2Cdata%3A%7Bdatasets%3A%5B%7Bdata%3A%5B3%2C56%2C61%2C78%2C83%5D%2CbackgroundColor%3A%5B%27rgba(255%2C99%2C132%2C0.5)%27%2C%27rgba(255%2C159%2C64%2C0.5)%27%2C%27rgba(255%2C205%2C86%2C0.5)%27%2C%27rgba(75%2C192%2C192%2C0.5)%27%2C%27rgba(54%2C162%2C235%2C0.5)%27%2C%5D%7D%5D%7D%2Coptions%3A%7Btitle%3A%7Bdisplay%3Atrue%2Ctext%3A%27Chart.jsPolarAreaChart%27%2C%7D%7D%7D&encoding=url&icac=documentation&ichm=72da4102ce4f7620cd72fb177b153ffabc84d0dcbc0c03d791fecd63463c39a4)

```
bkg=white
c={type:'polarArea',data:{datasets:[{data:[3,56,61,78,83],backgroundColor:['rgba(255,99,132,0.5)','rgba(255,159,64,0.5)','rgba(255,205,86,0.5)','rgba(75,192,192,0.5)','rgba(54,162,235,0.5)',]}]},options:{title:{display:true,text:'Chart.jsPolarAreaChart',}}}
encoding=url
```

## Datalabels

[Display labels on data for any type of charts](https://chartjs-plugin-datalabels.netlify.app/)

```
{
  type: "bar",
  data: {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        label: "Dataset 1",
        data: [-31, -70, -30, -33, -9, 14, -41]
      },
      {
        label: "Dataset 2",
        data: [73, 41, 29, 61, -65, 59, 38],
        datalabels: {
          labels: null,
          font: {
            size: "50"
          }
        }
      }
    ]
  },
  options: {
    datalabels: [["one"], ["two"], ["three"], ["four"], ["five"]],
    responsive: true,
    legend: {
      position: "top"
    }
  }
}
```

[![chart](https://image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%0A%20%20%22type%22%3A%20%22bar%22%2C%0A%20%20%22data%22%3A%20%7B%0A%20%20%20%20%22labels%22%3A%20%5B%0A%20%20%20%20%20%20%22January%22%2C%0A%20%20%20%20%20%20%22February%22%2C%0A%20%20%20%20%20%20%22March%22%2C%0A%20%20%20%20%20%20%22April%22%2C%0A%20%20%20%20%20%20%22May%22%2C%0A%20%20%20%20%20%20%22June%22%2C%0A%20%20%20%20%20%20%22July%22%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22datasets%22%3A%20%5B%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%201%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20-31%2C%0A%20%20%20%20%20%20%20%20%20%20-70%2C%0A%20%20%20%20%20%20%20%20%20%20-30%2C%0A%20%20%20%20%20%20%20%20%20%20-33%2C%0A%20%20%20%20%20%20%20%20%20%20-9%2C%0A%20%20%20%20%20%20%20%20%20%2014%2C%0A%20%20%20%20%20%20%20%20%20%20-41%0A%20%20%20%20%20%20%20%20%5D%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%202%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2073%2C%0A%20%20%20%20%20%20%20%20%20%2041%2C%0A%20%20%20%20%20%20%20%20%20%2029%2C%0A%20%20%20%20%20%20%20%20%20%2061%2C%0A%20%20%20%20%20%20%20%20%20%20-65%2C%0A%20%20%20%20%20%20%20%20%20%2059%2C%0A%20%20%20%20%20%20%20%20%20%2038%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%20%22datalabels%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22labels%22%3A%20null%2C%0A%20%20%20%20%20%20%20%20%20%20%22font%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22size%22%3A%20%2250%22%0A%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%5D%0A%20%20%7D%2C%0A%20%20%22options%22%3A%20%7B%0A%20%20%20%20%22datalabels%22%3A%20%5B%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22one%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22two%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22three%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22four%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22five%22%0A%20%20%20%20%20%20%5D%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22responsive%22%3A%20true%2C%0A%20%20%20%20%22legend%22%3A%20%7B%0A%20%20%20%20%20%20%22position%22%3A%20%22top%22%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D&icac=documentation&ichm=ede9366e0fc0e0b2899e37862b4c1eb4805a0aadb9995c9c944792dd7fa67735)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%0A%20%20%22type%22%3A%20%22bar%22%2C%0A%20%20%22data%22%3A%20%7B%0A%20%20%20%20%22labels%22%3A%20%5B%0A%20%20%20%20%20%20%22January%22%2C%0A%20%20%20%20%20%20%22February%22%2C%0A%20%20%20%20%20%20%22March%22%2C%0A%20%20%20%20%20%20%22April%22%2C%0A%20%20%20%20%20%20%22May%22%2C%0A%20%20%20%20%20%20%22June%22%2C%0A%20%20%20%20%20%20%22July%22%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22datasets%22%3A%20%5B%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%201%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20-31%2C%0A%20%20%20%20%20%20%20%20%20%20-70%2C%0A%20%20%20%20%20%20%20%20%20%20-30%2C%0A%20%20%20%20%20%20%20%20%20%20-33%2C%0A%20%20%20%20%20%20%20%20%20%20-9%2C%0A%20%20%20%20%20%20%20%20%20%2014%2C%0A%20%20%20%20%20%20%20%20%20%20-41%0A%20%20%20%20%20%20%20%20%5D%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%202%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2073%2C%0A%20%20%20%20%20%20%20%20%20%2041%2C%0A%20%20%20%20%20%20%20%20%20%2029%2C%0A%20%20%20%20%20%20%20%20%20%2061%2C%0A%20%20%20%20%20%20%20%20%20%20-65%2C%0A%20%20%20%20%20%20%20%20%20%2059%2C%0A%20%20%20%20%20%20%20%20%20%2038%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%20%22datalabels%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22labels%22%3A%20null%2C%0A%20%20%20%20%20%20%20%20%20%20%22font%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22size%22%3A%20%2250%22%0A%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%5D%0A%20%20%7D%2C%0A%20%20%22options%22%3A%20%7B%0A%20%20%20%20%22datalabels%22%3A%20%5B%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22one%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22two%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22three%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22four%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22five%22%0A%20%20%20%20%20%20%5D%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22responsive%22%3A%20true%2C%0A%20%20%20%20%22legend%22%3A%20%7B%0A%20%20%20%20%20%20%22position%22%3A%20%22top%22%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D&icac=documentation&ichm=ede9366e0fc0e0b2899e37862b4c1eb4805a0aadb9995c9c944792dd7fa67735)


```
{
  type: "radar",
  data: {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        label: "Dataset 1",
        data: [-31, -70, -30, -33, -9, 14, -41]
      },
      {
        label: "Dataset 2",
        data: [73, 41, 29, 61, -65, 59, 38],
        datalabels: {
          labels: null,
          font: {
            size: "50"
          }
        }
      }
    ]
  },
  options: {
    datalabels: [["one"], ["two"], ["three"], ["four"], ["five"]],
    responsive: true,
    legend: {
      position: "top"
    }
  }
}
```

[![chart](https://image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%0A%20%20%22type%22%3A%20%22radar%22%2C%0A%20%20%22data%22%3A%20%7B%0A%20%20%20%20%22labels%22%3A%20%5B%0A%20%20%20%20%20%20%22January%22%2C%0A%20%20%20%20%20%20%22February%22%2C%0A%20%20%20%20%20%20%22March%22%2C%0A%20%20%20%20%20%20%22April%22%2C%0A%20%20%20%20%20%20%22May%22%2C%0A%20%20%20%20%20%20%22June%22%2C%0A%20%20%20%20%20%20%22July%22%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22datasets%22%3A%20%5B%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%201%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20-31%2C%0A%20%20%20%20%20%20%20%20%20%20-70%2C%0A%20%20%20%20%20%20%20%20%20%20-30%2C%0A%20%20%20%20%20%20%20%20%20%20-33%2C%0A%20%20%20%20%20%20%20%20%20%20-9%2C%0A%20%20%20%20%20%20%20%20%20%2014%2C%0A%20%20%20%20%20%20%20%20%20%20-41%0A%20%20%20%20%20%20%20%20%5D%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%202%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2073%2C%0A%20%20%20%20%20%20%20%20%20%2041%2C%0A%20%20%20%20%20%20%20%20%20%2029%2C%0A%20%20%20%20%20%20%20%20%20%2061%2C%0A%20%20%20%20%20%20%20%20%20%20-65%2C%0A%20%20%20%20%20%20%20%20%20%2059%2C%0A%20%20%20%20%20%20%20%20%20%2038%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%20%22datalabels%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22labels%22%3A%20null%2C%0A%20%20%20%20%20%20%20%20%20%20%22font%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22size%22%3A%20%2250%22%0A%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%5D%0A%20%20%7D%2C%0A%20%20%22options%22%3A%20%7B%0A%20%20%20%20%22datalabels%22%3A%20%5B%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22one%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22two%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22three%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22four%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22five%22%0A%20%20%20%20%20%20%5D%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22responsive%22%3A%20true%2C%0A%20%20%20%20%22legend%22%3A%20%7B%0A%20%20%20%20%20%20%22position%22%3A%20%22top%22%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D&icac=documentation&ichm=1de7d027f3005e33b2e4e374b1982ca836d7756ed101c5473d2afc07aa1ef405)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%0A%20%20%22type%22%3A%20%22radar%22%2C%0A%20%20%22data%22%3A%20%7B%0A%20%20%20%20%22labels%22%3A%20%5B%0A%20%20%20%20%20%20%22January%22%2C%0A%20%20%20%20%20%20%22February%22%2C%0A%20%20%20%20%20%20%22March%22%2C%0A%20%20%20%20%20%20%22April%22%2C%0A%20%20%20%20%20%20%22May%22%2C%0A%20%20%20%20%20%20%22June%22%2C%0A%20%20%20%20%20%20%22July%22%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22datasets%22%3A%20%5B%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%201%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20-31%2C%0A%20%20%20%20%20%20%20%20%20%20-70%2C%0A%20%20%20%20%20%20%20%20%20%20-30%2C%0A%20%20%20%20%20%20%20%20%20%20-33%2C%0A%20%20%20%20%20%20%20%20%20%20-9%2C%0A%20%20%20%20%20%20%20%20%20%2014%2C%0A%20%20%20%20%20%20%20%20%20%20-41%0A%20%20%20%20%20%20%20%20%5D%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22Dataset%202%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2073%2C%0A%20%20%20%20%20%20%20%20%20%2041%2C%0A%20%20%20%20%20%20%20%20%20%2029%2C%0A%20%20%20%20%20%20%20%20%20%2061%2C%0A%20%20%20%20%20%20%20%20%20%20-65%2C%0A%20%20%20%20%20%20%20%20%20%2059%2C%0A%20%20%20%20%20%20%20%20%20%2038%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%20%22datalabels%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22labels%22%3A%20null%2C%0A%20%20%20%20%20%20%20%20%20%20%22font%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22size%22%3A%20%2250%22%0A%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%5D%0A%20%20%7D%2C%0A%20%20%22options%22%3A%20%7B%0A%20%20%20%20%22datalabels%22%3A%20%5B%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22one%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22two%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22three%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22four%22%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%5B%0A%20%20%20%20%20%20%20%20%22five%22%0A%20%20%20%20%20%20%5D%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22responsive%22%3A%20true%2C%0A%20%20%20%20%22legend%22%3A%20%7B%0A%20%20%20%20%20%20%22position%22%3A%20%22top%22%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D&icac=documentation&ichm=1de7d027f3005e33b2e4e374b1982ca836d7756ed101c5473d2afc07aa1ef405)

## Fonts

:::info Enterprise+ subscription only
Custom fonts are only available with **Enterprise+** subscriptions
:::

Custom fonts are the font families and font styles set in the Chart.js configuration. This covers every `fontFamily` and `fontStyle` option (including `defaultFontFamily` and `defaultFontStyle`) at any level (global, title, legend, ticks), as well as `font.family` and `font.style` of datalabels.

On other plans these options are ignored and the chart is drawn with the default font. The request still succeeds, whereas the [`icff` and `icfs`](/reference/chart-font) parameters of `/chart` answer `401`. Font sizes and colors apply on every plan.

## Remove the watermark

You will receive an `account_id` and a `secret_key` upon signup. To authenticate your requests and thus remove the watermark, the whole query string must be signed with the `ichm=` query parameter. To learn more about how to sign Image-Charts API requests, check out [Enterprise documentation section](/enterprise).

```
icac=account_id
ichm=generated_hash
```

Here is an example of a signed chart URL thus without a watermark. Observe the `icac`and `ichm` query parameter:

```
https://image-charts.com/chart.js/2.8.0
?bkg=white
&icac=documentation
&c=ewogIHR5cGU6ICdyYWRhcicsCiAgZGF0YTogewogICAgbGFiZWxzOiBbCiAgICAgIFsnRWF0aW5nJywgJ0Rpbm5lciddLAogICAgICBbJ0RyaW5raW5nJywgJ1dhdGVyJ10sCiAgICAgICdTbGVlcGluZycsCiAgICAgIFsnRGVzaWduaW5nJywgJ0dyYXBoaWNzJ10sCiAgICAgICdDb2RpbmcnLAogICAgICAnQ3ljbGluZycsCiAgICAgICdSdW5uaW5nJywKICAgIF0sCiAgICBkYXRhc2V0czogWwogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBGaXJzdCBkYXRhc2V0JywKICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgOTksIDEzMiwgMC4yKScsCiAgICAgICAgYm9yZGVyQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgcG9pbnRCYWNrZ3JvdW5kQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgZGF0YTogWzI2LCA5LCA0MiwgMjMsIDQyLCAyNiwgMTBdLAogICAgICB9LAogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBTZWNvbmQgZGF0YXNldCcsCiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1NCwgMTYyLCAyMzUsIDAuMiknLAogICAgICAgIGJvcmRlckNvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIHBvaW50QmFja2dyb3VuZENvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIGRhdGE6IFs2LCA5OCwgMjcsIDU4LCA1MiwgMzksIDM1XSwKICAgICAgfSwKICAgIF0sCiAgfSwKICBvcHRpb25zOiB7CiAgICB0aXRsZTogewogICAgICBkaXNwbGF5OiB0cnVlLAogICAgICB0ZXh0OiAnQ2hhcnQuanMgUmFkYXIgQ2hhcnQnLAogICAgfSwKICB9LAp9Cg==
&encoding=base64
&ichm=c31c38d85cee460cb144828909d1deb2082ddb7b42e7d6713df93e9ad4507c65
```

[![signed chart URL](https://image-charts.com/chart.js/2.8.0?bkg=white&icac=documentation&c=ewogIHR5cGU6ICdyYWRhcicsCiAgZGF0YTogewogICAgbGFiZWxzOiBbCiAgICAgIFsnRWF0aW5nJywgJ0Rpbm5lciddLAogICAgICBbJ0RyaW5raW5nJywgJ1dhdGVyJ10sCiAgICAgICdTbGVlcGluZycsCiAgICAgIFsnRGVzaWduaW5nJywgJ0dyYXBoaWNzJ10sCiAgICAgICdDb2RpbmcnLAogICAgICAnQ3ljbGluZycsCiAgICAgICdSdW5uaW5nJywKICAgIF0sCiAgICBkYXRhc2V0czogWwogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBGaXJzdCBkYXRhc2V0JywKICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgOTksIDEzMiwgMC4yKScsCiAgICAgICAgYm9yZGVyQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgcG9pbnRCYWNrZ3JvdW5kQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgZGF0YTogWzI2LCA5LCA0MiwgMjMsIDQyLCAyNiwgMTBdLAogICAgICB9LAogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBTZWNvbmQgZGF0YXNldCcsCiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1NCwgMTYyLCAyMzUsIDAuMiknLAogICAgICAgIGJvcmRlckNvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIHBvaW50QmFja2dyb3VuZENvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIGRhdGE6IFs2LCA5OCwgMjcsIDU4LCA1MiwgMzksIDM1XSwKICAgICAgfSwKICAgIF0sCiAgfSwKICBvcHRpb25zOiB7CiAgICB0aXRsZTogewogICAgICBkaXNwbGF5OiB0cnVlLAogICAgICB0ZXh0OiAnQ2hhcnQuanMgUmFkYXIgQ2hhcnQnLAogICAgfSwKICB9LAp9Cg&encoding=base64&ichm=c31c38d85cee460cb144828909d1deb2082ddb7b42e7d6713df93e9ad4507c65)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&icac=documentation&c=ewogIHR5cGU6ICdyYWRhcicsCiAgZGF0YTogewogICAgbGFiZWxzOiBbCiAgICAgIFsnRWF0aW5nJywgJ0Rpbm5lciddLAogICAgICBbJ0RyaW5raW5nJywgJ1dhdGVyJ10sCiAgICAgICdTbGVlcGluZycsCiAgICAgIFsnRGVzaWduaW5nJywgJ0dyYXBoaWNzJ10sCiAgICAgICdDb2RpbmcnLAogICAgICAnQ3ljbGluZycsCiAgICAgICdSdW5uaW5nJywKICAgIF0sCiAgICBkYXRhc2V0czogWwogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBGaXJzdCBkYXRhc2V0JywKICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgOTksIDEzMiwgMC4yKScsCiAgICAgICAgYm9yZGVyQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgcG9pbnRCYWNrZ3JvdW5kQ29sb3I6ICdyZ2IoMjU1LCA5OSwgMTMyKScsCiAgICAgICAgZGF0YTogWzI2LCA5LCA0MiwgMjMsIDQyLCAyNiwgMTBdLAogICAgICB9LAogICAgICB7CiAgICAgICAgbGFiZWw6ICdNeSBTZWNvbmQgZGF0YXNldCcsCiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1NCwgMTYyLCAyMzUsIDAuMiknLAogICAgICAgIGJvcmRlckNvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIHBvaW50QmFja2dyb3VuZENvbG9yOiAncmdiKDU0LCAxNjIsIDIzNSknLAogICAgICAgIGRhdGE6IFs2LCA5OCwgMjcsIDU4LCA1MiwgMzksIDM1XSwKICAgICAgfSwKICAgIF0sCiAgfSwKICBvcHRpb25zOiB7CiAgICB0aXRsZTogewogICAgICBkaXNwbGF5OiB0cnVlLAogICAgICB0ZXh0OiAnQ2hhcnQuanMgUmFkYXIgQ2hhcnQnLAogICAgfSwKICB9LAp9Cg&encoding=base64&ichm=c31c38d85cee460cb144828909d1deb2082ddb7b42e7d6713df93e9ad4507c65)

## JavaScript function (callbacks)

Image-Charts does not support Chart.js JavaScript function as value feature for reliability reasons.

## Extensions

Image-Charts comes bundled with production battle-tested extensions.

### Rounded bar charts

#### Examples

Bar chart below has 3 datasets and each bar has 10px rounded corners:

```json
{
  "type": "bar",
  ...
  "options": {
    ...
    "rectangleRadius": 10,
  }
}
```

[![chart](https://image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%0A%20%20%22type%22%3A%20%22bar%22%2C%0A%20%20%22data%22%3A%20%7B%0A%20%20%20%20%22labels%22%3A%20%5B%0A%20%20%20%20%20%20%22Red%22%2C%0A%20%20%20%20%20%20%22Blue%22%2C%0A%20%20%20%20%20%20%22Yellow%22%2C%0A%20%20%20%20%20%20%22Green%22%2C%0A%20%20%20%20%20%20%22Purple%22%2C%0A%20%20%20%20%20%20%22Orange%22%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22datasets%22%3A%20%5B%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22data%200%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2012%2C%0A%20%20%20%20%20%20%20%20%20%2019%2C%0A%20%20%20%20%20%20%20%20%20%203%2C%0A%20%20%20%20%20%20%20%20%20%205%2C%0A%20%20%20%20%20%20%20%20%20%202%2C%0A%20%20%20%20%20%20%20%20%20%203%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22backgroundColor%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C99%2C132%2C1%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2854%2C%20162%2C%20235%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20206%2C%2086%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2875%2C%20192%2C%20192%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28153%2C%20102%2C%20255%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20159%2C%2064%2C%201%29%22%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22borderWidth%22%3A%200%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22data%201%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2020%2C%0A%20%20%20%20%20%20%20%20%20%205%2C%0A%20%20%20%20%20%20%20%20%20%2010%2C%0A%20%20%20%20%20%20%20%20%20%2015%2C%0A%20%20%20%20%20%20%20%20%20%2012%2C%0A%20%20%20%20%20%20%20%20%20%2013%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22backgroundColor%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20159%2C%2064%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%2099%2C%20132%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20206%2C%2086%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2854%2C%20162%2C%20235%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28153%2C%20102%2C%20255%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2875%2C%20192%2C%20192%2C%201%29%22%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22borderWidth%22%3A%200%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22data%202%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2020%2C%0A%20%20%20%20%20%20%20%20%20%200%2C%0A%20%20%20%20%20%20%20%20%20%2030%2C%0A%20%20%20%20%20%20%20%20%20%200%2C%0A%20%20%20%20%20%20%20%20%20%20-5%2C%0A%20%20%20%20%20%20%20%20%20%20-10%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22backgroundColor%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2875%2C%20192%2C%20192%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20159%2C%2064%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%2099%2C%20132%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20206%2C%2086%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2854%2C%20162%2C%20235%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28153%2C%20102%2C%20255%2C%201%29%22%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22borderWidth%22%3A%200%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%5D%0A%20%20%7D%2C%0A%20%20%22options%22%3A%20%7B%0A%20%20%20%20%22rectangleRadius%22%3A%2010%2C%0A%20%20%20%20%22scales%22%3A%20%7B%0A%20%20%20%20%20%20%22yAxes%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22ticks%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22beginAtZero%22%3A%20true%0A%20%20%20%20%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%20%20%20%20%22stacked%22%3A%20true%2C%0A%20%20%20%20%20%20%20%20%20%20%22radius%22%3A%2025%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%22xAxes%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22ticks%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22beginAtZero%22%3A%20true%0A%20%20%20%20%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%20%20%20%20%22stacked%22%3A%20true%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%5D%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D&icac=documentation&ichm=5cadfb9931080901d88df685327f38ca0d5a5eb4997a41604d1789222e0f0d99)](https://editor.image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%0A%20%20%22type%22%3A%20%22bar%22%2C%0A%20%20%22data%22%3A%20%7B%0A%20%20%20%20%22labels%22%3A%20%5B%0A%20%20%20%20%20%20%22Red%22%2C%0A%20%20%20%20%20%20%22Blue%22%2C%0A%20%20%20%20%20%20%22Yellow%22%2C%0A%20%20%20%20%20%20%22Green%22%2C%0A%20%20%20%20%20%20%22Purple%22%2C%0A%20%20%20%20%20%20%22Orange%22%0A%20%20%20%20%5D%2C%0A%20%20%20%20%22datasets%22%3A%20%5B%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22data%200%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2012%2C%0A%20%20%20%20%20%20%20%20%20%2019%2C%0A%20%20%20%20%20%20%20%20%20%203%2C%0A%20%20%20%20%20%20%20%20%20%205%2C%0A%20%20%20%20%20%20%20%20%20%202%2C%0A%20%20%20%20%20%20%20%20%20%203%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22backgroundColor%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C99%2C132%2C1%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2854%2C%20162%2C%20235%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20206%2C%2086%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2875%2C%20192%2C%20192%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28153%2C%20102%2C%20255%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20159%2C%2064%2C%201%29%22%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22borderWidth%22%3A%200%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22data%201%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2020%2C%0A%20%20%20%20%20%20%20%20%20%205%2C%0A%20%20%20%20%20%20%20%20%20%2010%2C%0A%20%20%20%20%20%20%20%20%20%2015%2C%0A%20%20%20%20%20%20%20%20%20%2012%2C%0A%20%20%20%20%20%20%20%20%20%2013%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22backgroundColor%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20159%2C%2064%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%2099%2C%20132%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20206%2C%2086%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2854%2C%20162%2C%20235%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28153%2C%20102%2C%20255%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2875%2C%20192%2C%20192%2C%201%29%22%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22borderWidth%22%3A%200%0A%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%22label%22%3A%20%22data%202%22%2C%0A%20%20%20%20%20%20%20%20%22data%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%2020%2C%0A%20%20%20%20%20%20%20%20%20%200%2C%0A%20%20%20%20%20%20%20%20%20%2030%2C%0A%20%20%20%20%20%20%20%20%20%200%2C%0A%20%20%20%20%20%20%20%20%20%20-5%2C%0A%20%20%20%20%20%20%20%20%20%20-10%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22backgroundColor%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2875%2C%20192%2C%20192%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20159%2C%2064%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%2099%2C%20132%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28255%2C%20206%2C%2086%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%2854%2C%20162%2C%20235%2C%201%29%22%2C%0A%20%20%20%20%20%20%20%20%20%20%22rgba%28153%2C%20102%2C%20255%2C%201%29%22%0A%20%20%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%20%20%22borderWidth%22%3A%200%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%5D%0A%20%20%7D%2C%0A%20%20%22options%22%3A%20%7B%0A%20%20%20%20%22rectangleRadius%22%3A%2010%2C%0A%20%20%20%20%22scales%22%3A%20%7B%0A%20%20%20%20%20%20%22yAxes%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22ticks%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22beginAtZero%22%3A%20true%0A%20%20%20%20%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%20%20%20%20%22stacked%22%3A%20true%2C%0A%20%20%20%20%20%20%20%20%20%20%22radius%22%3A%2025%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%5D%2C%0A%20%20%20%20%20%20%22xAxes%22%3A%20%5B%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%22ticks%22%3A%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%22beginAtZero%22%3A%20true%0A%20%20%20%20%20%20%20%20%20%20%7D%2C%0A%20%20%20%20%20%20%20%20%20%20%22stacked%22%3A%20true%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%5D%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D&icac=documentation&ichm=5cadfb9931080901d88df685327f38ca0d5a5eb4997a41604d1789222e0f0d99)

## Code examples

Each example below sends the same pie chart configuration and saves the PNG to `chart.png`. All three were run against the API on 3 December 2026.

curl, which URL-encodes the configuration for you:

```bash
curl -G https://image-charts.com/chart.js/2.8.0 \
  --data-urlencode 'bkg=white' \
  --data-urlencode 'c={"type":"pie","data":{"labels":["Email","Search","Direct"],"datasets":[{"data":[12,30,18]}]}}' \
  -o chart.png
```

Python, standard library only:

```python
import json
import urllib.parse
import urllib.request

config = {
    "type": "pie",
    "data": {
        "labels": ["Email", "Search", "Direct"],
        "datasets": [{"data": [12, 30, 18]}],
    },
}
url = "https://image-charts.com/chart.js/2.8.0?bkg=white&c=" + urllib.parse.quote(json.dumps(config))
urllib.request.urlretrieve(url, "chart.png")
```

Node.js, with the [`chart.js-image`](https://github.com/image-charts/chartjs-image-javascript) package (`npm install chart.js-image`):

```javascript
const ChartJSImage = require('chart.js-image');

const chart = ChartJSImage()
  .chart({
    type: 'pie',
    data: {
      labels: ['Email', 'Search', 'Direct'],
      datasets: [{ data: [12, 30, 18] }],
    },
  })
  .backgroundColor('white')
  .width(500)
  .height(300);

console.log(chart.toURL()); // the image URL, ready for an <img> tag
chart.toFile('chart.png'); // Promise, writes the PNG
```

The same package also has `toBuffer()` and `toDataURI()`. The latter returns a `data:image/png;base64,…` string. In HTML, the URL goes straight into an image tag, URL-encoded:

```html
<img src="https://image-charts.com/chart.js/2.8.0?bkg=white&c=%7B%22type%22%3A%22pie%22%2C%22data%22%3A%7B%22labels%22%3A%5B%22Email%22%2C%22Search%22%2C%22Direct%22%5D%2C%22datasets%22%3A%5B%7B%22data%22%3A%5B12%2C30%2C18%5D%7D%5D%7D%7D" alt="Pie chart of traffic sources: Email 12, Search 30, Direct 18" width="500" height="300">
```

## FAQ

### Which Chart.js version does Image-Charts support?

Image-Charts renders configurations written for Chart.js 2.8.0, the one version served by the `https://image-charts.com/chart.js/2.8.0` path. Other versions in the path end on a `404` page. A Chart.js 3 or 4 configuration is drawn, but the options renamed in version 3 are ignored. [Chart.js 3 and 4 configurations](#chartjs-3-and-4-configurations) lists their 2.8.0 equivalents.

### Why are my Chart.js pie chart slices grey when I set no backgroundColor?

In Chart.js, including 3.2.0, the default `backgroundColor` of a pie or doughnut arc is `rgba(0, 0, 0, 0.1)`, a light grey. Set `backgroundColor` on the dataset with one color per slice, or turn on the Colors plugin in Chart.js 4. On Image-Charts, the same dataset gets a [seven-color palette](#default-colors) instead, starting with `#4d89f9` and `#00b88a`.

### Is there a server-side equivalent of toBase64Image()?

`toBase64Image()` is a method of a chart already drawn in the browser, and it returns a data URL. On a server there is no chart to call it on. Request the Image-Charts URL instead, whose response body is the PNG. If you need a base64 data URL, encode that response, or call `toDataURI()` of the `chart.js-image` Node.js package, which returns `data:image/png;base64,…`.

### Can I send the Chart.js configuration with a POST request?

No. `/chart.js/2.8.0` answers GET requests, and a POST to it returns `404`. Put the configuration in the `c` (or `chart`) query parameter, URL-encoded, or base64-encoded with `encoding=base64`.

### What format and size is the image?

A PNG (`image/png`). The default size is `width=500` and `height=300`; each side accepts 1 to 999. The chart is drawn at a [pixel ratio](#pixel-ratio) of 2, so the default PNG is 1000 × 600 pixels, and `devicePixelRatio: 1` gives exactly the requested size.

### Why does my chart image have an image-charts.com mark in the corner?

Charts requested without a signature carry a small `image-charts.com` watermark at the top right. Paid plans remove it by signing the URL with `icac` and `ichm`, as explained in [Remove the watermark](#remove-the-watermark).

### Can I use JavaScript callbacks, such as a tick formatter?

No. The configuration is read as JSON (or a JavaScript object literal) and functions are not supported. Format your values before you send them, for instance in the `labels`.
