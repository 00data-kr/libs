# hwp — rhwp v0.9.3 + 패치

[공공일감](https://work.00data.kr) 첨부 뷰어가 쓰는 [rhwp](https://github.com/edwardkim/rhwp)(한글 HWP · HWPX 렌더러 · MIT)의 브라우저 빌드입니다.
원본 태그 `v0.9.3`에 `patches/`를 얹어 `wasm-pack build --target web --release -- --no-default-features --features console_error_panic_hook,wasm-api`로 빌드했습니다.

- 판: `0.9.3-ca1898c6` (태그 `hwp-0.9.3-ca1898c6`)
- CDN: https://cdn.jsdelivr.net/gh/00data-kr/libs@hwp-0.9.3-ca1898c6/hwp/rhwp_bg.wasm.gz — jsDelivr가 파일 하나를 20MB까지만 줘서 gzip으로 둡니다. 풀어서 쓰세요(아래 해시는 푼 파일의 것).
- 라이선스: MIT — `LICENSE`(원본 저작권 고지)

| 파일 | sha256 |
|---|---|
| `rhwp.js` | `4d191089a0a00b038f57051b2072ac97cd23b6db496c64359e1e6390b743c8cf` |
| `rhwp.d.ts` | `6775041020ca6904e3d8b48ece5d9af5f7362b413d7c9c1da531fea73cb82e29` |
| `rhwp_bg.wasm` | `69a514676a5ac71027c78b29f0171f4662292f57e6e41ae7fbd153d5f85f4829` |
| `rhwp_bg.wasm.d.ts` | `f691bb2eaef76010476d73fcd7d722c34aa816d6725c133fbbed30a2b6848a68` |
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

`v0.9.3`를 깨끗이 받은 뒤 이름 순으로 얹습니다: `git apply --whitespace=nowarn patches/*.patch`
