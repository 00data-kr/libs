# hwp — rhwp v0.9.3 + 패치

[공공일감](https://work.00data.kr) 첨부 뷰어가 쓰는 [rhwp](https://github.com/edwardkim/rhwp)(한글 HWP · HWPX 렌더러 · MIT)의 브라우저 빌드입니다.
원본 태그 `v0.9.3`에 `patches/`를 얹어 `wasm-pack build --target web --release -- --no-default-features --features console_error_panic_hook,viewer-md`로 빌드했습니다.

- 판: `0.9.3-14507f90` (태그 `hwp-0.9.3-14507f90`)
- CDN: https://cdn.jsdelivr.net/gh/00data-kr/libs@hwp-0.9.3-14507f90/hwp/rhwp_bg.wasm
- 보기 전용입니다. 문서를 그리고 읽는 함수만 열었고 편집 · 저장은 없습니다(`patches/0012-viewer-api.patch`).
- 라이선스: MIT — `LICENSE`(원본 저작권 고지)

| 파일 | sha256 |
|---|---|
| `rhwp.js` | `1ec2febfad6fdaaea420b0c6e6694bb9ebb83f378268ad2a48d2103204f47e79` |
| `rhwp.d.ts` | `faaf138e3e3b94a108d97e4ea22a0907e4b09e747b06ada93d43c1df9a9d67b2` |
| `rhwp_bg.wasm` | `70cd7cee75681b7e65d93e6d67117c4a29d1969e4fbe9a7e85ecf6fae576d01b` |
| `rhwp_bg.wasm.d.ts` | `eec80eb9a047c237480d9b429a21ea1857771ec477abd9ed17199d9dff06d806` |
| `LICENSE` | `1c3a7d5643b163a3ead4965e1bea33b832caee5bfca265efe42afcd7bc696b5b` |

## 패치

- `0001-hancom-pua-double-quotes.patch`
- `0002-curly-quotes-fit-advance.patch`
- `0003-overlay-float-anchor-line.patch`
- `0004-middle-dot-display.patch`
- `0005-markpen-shade.patch`
- `0006-cjk-bracket-fit-advance.patch`
- `0007-faux-bold-stroke-double.patch`
- `0008-hancom-circled-in.patch`
- `0009-no-emoji-faces.patch`
- `0010-circled-number-in-ring.patch`
- `0011-opening-quote-cell-end.patch`
- `0012-viewer-api.patch`

`v0.9.3`를 깨끗이 받은 뒤 이름 순으로 얹습니다: `git apply --whitespace=nowarn patches/*.patch`
