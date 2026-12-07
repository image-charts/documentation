---
title: SDK and Libraries
description: "Official Image-Charts SDK and libraries for various programming languages"
sidebar_position: 13
---

### Official Image-Charts libraries

Image-Charts offers SDK in the following languages:

- [JavaScript/NodeJS](https://github.com/image-charts/javascript) for [Image-Charts `/chart` API](/reference/chart-type)
- [JavaScript/NodeJS](https://github.com/image-charts/chartjs-image-javascript) for [Image-Charts `chart.js` API](/chart-js)
- [Java](https://github.com/image-charts/java)
- [C#](https://github.com/image-charts/c-sharp)
- [Ruby](https://github.com/image-charts/ruby)
- [PHP](https://github.com/image-charts/php)
- [Python 3.6+](https://github.com/image-charts/python)
- [Go](https://github.com/image-charts/go) ([reference on pkg.go.dev](https://pkg.go.dev/github.com/image-charts/go/v6))
- [Rust](https://github.com/image-charts/rust) ([reference on docs.rs](https://docs.rs/image_charts))

### Go

Add the module to your Go project:

```bash
go get github.com/image-charts/go/v6
```

Then build a chart URL:

```go
package main

import (
	"fmt"

	imagecharts "github.com/image-charts/go/v6"
)

func main() {
	chart := imagecharts.New().
		Cht("p").
		Chd("t:60,40").
		Chl("Hello|World").
		Chs("700x190")

	fmt.Println(chart.ToURL())
}
```

### Rust

Add the crate to your Cargo project:

```bash
cargo add image_charts@6
```

Then build a chart URL:

```rust
use image_charts::ImageCharts;

fn main() {
    let pie = ImageCharts::new()
        .cht("p")
        .chd("a:2.5,5,8.3")
        .chs("600x300");

    println!("{}", pie.to_url());
}
```

Building for an AI agent or MCP client? See the [Image-Charts MCP server](/mcp-server) — it returns a permanent, hosted chart URL that embeds anywhere an `<img>` works.
