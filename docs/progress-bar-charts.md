---
title: "Progress bar chart: parameters"
sidebar_label: Progress Bar Charts
description: "Parameters of a progress bar chart in the Image-Charts API: cht=bhs, chd, chco, chma, chxs, chf and chl, with plain, gradient and two-color examples."
sidebar_position: 9
---

# Progress bar chart: parameters

This page is the reference for the URL parameters that draw a progress bar with the Image-Charts API. To set a value and colors in a form and copy the finished URL, use the [progress bar generator](https://www.image-charts.com/progress-bar-generator).

A progress bar is a horizontal stacked bar chart with two values: the part that is done and the part that is left. The API returns it as a PNG image, so it also displays in emails, where scripts do not run.

## Parameters

| Parameter | What it does |
|---|---|
| [`cht`](./bar-charts.md) | `bhs` for horizontal stacked bars: both values sit end to end on one bar. |
| [`chs`](./reference/chart-size.md) | Width and height of the image in pixels, for example `700x80`. |
| [`chd`](./reference/data-format.md) | Part done, then part left: `a:65\|35` for 65%. For a percentage, the two add up to 100. |
| [`chco`](./bar-charts.md#series-colors) | Color of the part done, then color of the part left: `CFB948,E3E3E3`. |
| [`chma`](./reference/chart-margin.md) | Negative left and bottom margins, `-10,0,0,-10`, so the bar fills the image. |
| [`chxt`](./reference/chart-axis.md) | `x,y` turns both axes on, so that `chxs` can make their lines and labels transparent. |
| [`chf`](./reference/background-fill.md) | `bg,s,FFFFFF00` for a transparent background. A second fill, `b0,lg,…`, adds a gradient to the bar. |
| [`chl`](./reference/chart-label.md) | Text on the part done: `65%25\|` writes 65%. `%25` is the percent sign in a URL. |
| [`chlps`](./reference/chart-label.md#positionning-and-formatting) | Color and size of that text: `color,FFFFFF` and `font.size,16`, separated by `\|`. |
| [`chbr`](./bar-charts.md#rounded-bar) | Rounds the right end of the bar, radius in pixels: `20`. |

## Overview

Three variants, from a plain bar to a two-color one. A common use is a customer's loyalty points in an email.

#### Simple

A progress bar is a horizontal [bar chart](./bar-charts.md) with negative [margins](./reference/chart-margin.md) (`left_margin`: -10px, `bottom_margin`: -10px):

```
chma=-10,0,0,-10
```

The chart below displays a 65% completion. The white part has 35% width:

```
chd=a:65|35
```


[![progress bar image with linear gradient](https://image-charts.com/chart?chco=3B5F92%2CFFFFFF&chd=a%3A65%7C35&chf=bg%2Cs%2CFFFFFF00%7Cb0%2Clg%2C0%2C0CE858%2C0.9%2C05B142%2C0.2&chma=-10%2C0%2C0%2C-10&chs=700x80&cht=bhs&chxs=0%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00%7C1%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00&chxt=x%2Cy&icac=documentation&ichm=0f2b8393b1fe81f3536c1c36bab80b506743dbb7bf05878948e8f64e9250c26c)](https://editor.image-charts.com/chart?chco=3B5F92%2CFFFFFF&chd=a%3A65%7C35&chf=bg%2Cs%2CFFFFFF00%7Cb0%2Clg%2C0%2C0CE858%2C0.9%2C05B142%2C0.2&chma=-10%2C0%2C0%2C-10&chs=700x80&cht=bhs&chxs=0%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00%7C1%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00&chxt=x%2Cy&icac=documentation&ichm=0f2b8393b1fe81f3536c1c36bab80b506743dbb7bf05878948e8f64e9250c26c)


#### Gradient background

Of course we might want to display some progress from a bad state to a good state and express this with color. We can then leverage [gradients](./reference/background-fill.md) to do that:

```
chf=bg,s,FFFFFF00|b0,lg,0,03A9F4,0.5,EA469E,0.1
```

- The first background fill `bg,s,FFFFFF00` tells our API to render the chart with a transparent background color.
- The second background fill `b0,lg,0,03A9F4,0.5,EA469E,0.1`, tells that the first bar from our chart (`b0`), must have a linear gradient (`lg`) with a 0 degres angle (`0`) starting from color `03A9F4` to color `EA469E`. Read more about [gradients here](./reference/background-fill.md).

[![progressbar image with gradient](https://image-charts.com/chart?chco=FFFFFF&chd=a%3A65%7C35&chf=bg%2Cs%2CFFFFFF00%7Cb0%2Clg%2C0%2C03A9F4%2C0.5%2CEA469E%2C0.1&chma=-10%2C0%2C0%2C-10&chs=700x80&cht=bhs&chxs=0%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00%7C1%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00&chxt=x%2Cy&icac=documentation&ichm=adbcd21c0e4ab7d1046bce0f68bbc614e96ed55a99650222e2e9388c2c670f61)](https://editor.image-charts.com/chart?chco=FFFFFF&chd=a%3A65%7C35&chf=bg%2Cs%2CFFFFFF00%7Cb0%2Clg%2C0%2C03A9F4%2C0.5%2CEA469E%2C0.1&chma=-10%2C0%2C0%2C-10&chs=700x80&cht=bhs&chxs=0%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00%7C1%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00&chxt=x%2Cy&icac=documentation&ichm=adbcd21c0e4ab7d1046bce0f68bbc614e96ed55a99650222e2e9388c2c670f61)


#### Multiple colors

If we wish to have something else that a white background for the uncompleted part, [series colors](/bar-charts/#series-colors) are what we want! If you wish to send an email campaign for gold membership, leverage series colors:

```
chco=CFB948,E3E3E3
```

- `CFB948` is the gold [hexadecimal color](./reference/color-format.md) of the progress bar first part
- `E3E3E3` is the gray [hexadecimal color](./reference/color-format.md) of the progress bar second part

[![goldmembership email progressbar](https://image-charts.com/chart?chco=CFB948%2CE3E3E3&chd=a%3A65%7C35&chf=bg%2Cs%2CE3E3E300&chma=-10%2C0%2C0%2C-10&chs=700x80&cht=bhs&chxs=0%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00%7C1%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00&chxt=x%2Cy&icac=documentation&ichm=b8a8926eda0e01a088f3682f711fd1b40652de7d45967a31e30097d0b85bcfd8)](https://editor.image-charts.com/chart?chco=CFB948%2CE3E3E3&chd=a%3A65%7C35&chf=bg%2Cs%2CE3E3E300&chma=-10%2C0%2C0%2C-10&chs=700x80&cht=bhs&chxs=0%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00%7C1%2CFFFFFF00%2C0%2C-1%2C_%2CFFFFFF00%2CFFFFFF00&chxt=x%2Cy&icac=documentation&ichm=b8a8926eda0e01a088f3682f711fd1b40652de7d45967a31e30097d0b85bcfd8)
