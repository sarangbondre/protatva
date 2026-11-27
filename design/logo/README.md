# Logo source

`protatva-logo.cdr` is the designer's CorelDRAW master; `protatva-logo.pdf` is the
same artwork exported as vector, and is what the site's SVGs were cut from.

The three cuts live in `apps/storefront/public/brand/` and are produced by
narrowing the root `viewBox` of a `pdftocairo -svg` conversion — the artwork is
laid out in page coordinates, so the root `<svg>` clips to whatever region you
ask for:

| File | Page | What it is |
|---|---|---|
| `logo-lockup.svg` | 1, lower | Leaf + PROTATVA + tagline in gold. Works on paper and on bark. |
| `logo-mark.svg` | 1, lower | The leaf alone. |
| `logo-badge.svg` | 2 | The circular seal. Also the site's favicon, `apps/storefront/src/app/icon.svg`. |

Page 1 also carries a lockup with the tagline on a cream bar. It is not used:
the bar fights every background on the site that is not white.

To recut after an artwork change:

```
pdftocairo -svg -f 1 -l 1 design/logo/protatva-logo.pdf page1.svg
```

then set `width`, `height` and `viewBox` on the root element to the region you
want, in points.
