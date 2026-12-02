# LU 5.14 Submission

ShipYard is optimized with `next/image`, responsive image sizing, `next/font`, route metadata, a priority above-the-fold image, and `next/dynamic` for the reviews section.

- Product cards reserve space with explicit dimensions and responsive `sizes`.
- Product detail pages eagerly load only the above-the-fold image and lazy-load the reviews section.
- The app self-hosts Inter with `next/font` and exposes page-specific metadata.
- Live verification: https://vutukuriruthwik25-byte.github.io/shipyard/
- Lighthouse report: https://pagespeed.web.dev/analysis/https-vutukuriruthwik25-byte-github-io-shipyard/oopvmg3j4axe6ph0djc8kd?form_factor=mobile
