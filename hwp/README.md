# hwp — rhwp v0.8.7 + 패치

[공공일감](https://work.00data.kr) 첨부 뷰어가 쓰는 [rhwp](https://github.com/edwardkim/rhwp)(한글 HWP · HWPX 렌더러 · MIT)의 브라우저 빌드입니다.
원본 태그 `v0.8.7`에 `patches/`를 얹어 `wasm-pack build --target web --release`로 빌드했습니다.

- 판: `0.8.7-9fd9a354` (태그 `hwp-0.8.7-9fd9a354`)
- CDN: https://cdn.jsdelivr.net/gh/00data-kr/libs@hwp-0.8.7-9fd9a354/hwp/rhwp_bg.wasm
- 라이선스: MIT — `LICENSE`(원본 저작권 고지)

| 파일 | sha256 |
|---|---|
| `rhwp.js` | `70cde06a369fa7fd4fc8bc8f3d6acaee158596ba1a116a2c72159002b0b5654e` |
| `rhwp.d.ts` | `4742243ad37a992ba3deec56a3e3e7b57f05073e49806027147acc054b5fce85` |
| `rhwp_bg.wasm` | `bd68195ecdb8b6ac5122279dd4f5bfb7aa403e1f441bab4a595d02a3f4cfa320` |
| `rhwp_bg.wasm.d.ts` | `8c9f8bbb336094aa5017fdc03b1059cbe60e8af67086fec1287000a0e322f151` |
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

`v0.8.7`를 깨끗이 받은 뒤 이름 순으로 얹습니다: `git apply --whitespace=nowarn patches/*.patch`
