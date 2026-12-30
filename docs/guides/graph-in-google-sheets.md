---
title: Show Dependencies in Google Sheets as a Graph
sidebar_label: Dependency Graph in Google Sheets
description: "Turn a \"depends on\" column into a dependency graph inside a Google Sheets cell, with IMAGE() and a short Apps Script function to copy. The graph follows your edits."
sidebar_position: 2
---

# Show dependencies in Google Sheets as a graph

To show dependencies in Google Sheets, list your items in one column and what each item depends on in the next one, then draw them with `IMAGE()` and the custom function below:

```
=IMAGE(DEPENDENCY_GRAPH_URL(A2:A7, B2:B7))
```

The cell displays this dependency graph, and it is redrawn when you edit either column:

![Dependency graph drawn from a Google Sheets table: each arrow goes from a task to the tasks that depend on it](https://image-charts.com/chart?cht=gv&chl=digraph%20%7Bsplines%3D%22line%22%3Brankdir%3DLR%3B%22Get%202%20slices%20of%20bread%22-%3E%7B%22Put%20peanut%20butter%20on%201%20slice%22%20%22Put%20jelly%20on%201%20slice%22%7D%3B%22Put%20peanut%20butter%20on%201%20slice%22-%3E%7B%22Put%20away%20peanut%20butter%20jar%22%20%22Put%20slices%20together%22%7D%3B%22Put%20jelly%20on%201%20slice%22-%3E%7B%22Put%20slices%20together%22%20%22Put%20away%20jelly%20jar%22%7D%7D&icac=documentation&ichm=84858c9e37d7b5c28fc2f456460f4c9fbc55936f034a75e8bcbb934f70e8deaf)

## 1. List the items and their dependencies

Our example is the roadmap of a peanut butter and jelly sandwich. Put the headers in row 1 and the items in `A2:B7`:

Items | Depends on
:---- |:---------
Get 2 slices of bread |
Put peanut butter on 1 slice | Get 2 slices of bread
Put jelly on 1 slice | Get 2 slices of bread
Put away peanut butter jar | Put peanut butter on 1 slice
Put slices together | Put peanut butter on 1 slice,Put jelly on 1 slice
Put away jelly jar | Put jelly on 1 slice

- Separate several dependencies with a comma. Item names cannot contain one.
- Write each name exactly as it appears in the first column. A typo creates an extra node in the graph.

## 2. Add the custom function

In the spreadsheet, open **Extensions**, then **Apps Script**. Paste this code and save:

```js
/**
 * Build the URL of a dependency graph image.
 *
 * @param {A2:A7} items One item per row.
 * @param {B2:B7} dependsOn The items each row depends on, separated by commas.
 * @return The Image-Charts URL to pass to IMAGE().
 * @customfunction
 */
function DEPENDENCY_GRAPH_URL(items, dependsOn) {
  if (items.length !== dependsOn.length) {
    throw new Error('Both ranges must have the same number of rows.');
  }

  const clean = value => String(value).trim();
  const quote = JSON.stringify;
  const children = new Map(); // item => the items that depend on it
  const linked = new Set();

  items.forEach(([cell], row) => {
    const item = clean(cell);
    if (!item) return;
    clean(dependsOn[row][0]).split(',').map(clean).filter(Boolean).forEach(parent => {
      children.set(parent, [...(children.get(parent) || []), item]);
      linked.add(parent).add(item);
    });
  });

  const alone = items.map(([cell]) => clean(cell)).filter(item => item && !linked.has(item));
  const statements = [
    'splines="line"',
    'rankdir=LR',
    ...[...children].map(([parent, list]) => `${quote(parent)}->{${list.map(quote).join(' ')}}`),
    ...alone.map(quote)
  ];

  return 'https://image-charts.com/chart?cht=gv&chl=' +
    encodeURIComponent(`digraph {${statements.join(';')}}`);
}
```

## 3. Display the graph in a cell

Enter the formula in an empty cell:

```
=IMAGE(DEPENDENCY_GRAPH_URL(A2:A7, B2:B7))
```

[`IMAGE()`](https://support.google.com/docs/answer/3093333?hl=en) fits the graph inside the cell, so merge a few cells or enlarge the row to make it readable. If your spreadsheet's locale writes decimals with a comma (French or German, for example), separate the arguments with a semicolon: `A2:A7; B2:B7`.

## How it works

The function writes your table in the [DOT language](https://en.wikipedia.org/wiki/DOT_(graph_description_language)) and puts it in the URL of an Image-Charts [GraphViz chart](/graph-viz-charts/) (`cht=gv`). For the sandwich, the URL contains, before encoding:

```
https://image-charts.com/chart
?cht=gv
&chl=digraph {
  splines="line";
  rankdir=LR;
  "Get 2 slices of bread"->{"Put peanut butter on 1 slice" "Put jelly on 1 slice"};
  "Put peanut butter on 1 slice"->{"Put away peanut butter jar" "Put slices together"};
  "Put jelly on 1 slice"->{"Put slices together" "Put away jelly jar"}
}
```

:::note
In DOT, `"a" -> {"b" "c"}` means that both `b` and `c` depend on `a`.
:::

This video shows the function running in a spreadsheet:

<iframe style={{width: '100%', height: '450px', border: '0px'}} frameBorder="0" allowFullScreen src="https://www.youtube.com/embed/2T6oHo7FVdI?rel=0&showinfo=0"></iframe>

You can change the drawing in the function:

- `rankdir=TB` draws the graph from top to bottom instead of left to right.
- `splines="ortho"` draws right-angled arrows, `splines="curved"` curved ones.

A graph can hold up to 200 nodes and 400 edges, see the [GraphViz limits](/graph-viz-charts/#known-limitations).

## Use the add-on instead of the script

Our [Dependency graph visualization add-on](https://workspace.google.com/marketplace/app/dependency_graph_visualization/585629324650) provides a `DEPENDENCY_GRAPH_URL` function with no code to paste. It takes the arrow style as an optional third argument (`line`, `polyline`, `curved`, `ortho` or `spline`) and refuses graphs whose URL is longer than 2,000 characters. Its [source code](https://github.com/image-charts/google-sheets-add-on-dependency-graph) is on GitHub.

## Remove the watermark

Paid plans remove the watermark when the URL is signed. Add the `IMAGECHARTS` function from the Google Sheets tab of the [signature guide](/enterprise/), then wrap the URL with it:

```
=IMAGE(IMAGECHARTS(DEPENDENCY_GRAPH_URL(A2:A7, B2:B7), "ACCOUNT_ID", "SECRET_KEY"))
```

Anyone who can view the formula can read the key, so keep this one for spreadsheets you do not share.

## What about dependencies between formulas?

This graph shows the dependencies you write in the table. It does not read your formulas to find which cells they use. To check a single cell, `=FORMULATEXT(C2)` displays the formula of `C2` with the cells it refers to.

For bar, line or pie charts built from cell values, or a chart emailed from a spreadsheet every week, follow the [Google Sheets chart guide](https://www.image-charts.com/how-to-pages-integrations/google-sheets).
