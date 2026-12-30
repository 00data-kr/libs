/* tslint:disable */
/* eslint-disable */

export class HwpDocument {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * 모든 쪽의 정보를 문서 순서의 JSON 배열로 반환한다.
     */
    getAllPageInfo(): string;
    /**
     * 문서에 정의된 글머리표(Bullet) 목록을 조회한다.
     *
     * 반환값: JSON 배열 [{ id, char }, ...]
     * id는 1-based (ParaShape.numbering_id와 동일)
     */
    getBulletList(): string;
    /**
     * 셀 내부 문단의 글자 속성을 조회한다.
     */
    getCellCharPropertiesAt(sec_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number, cell_para_idx: number, char_offset: number): string;
    /**
     * 표 셀의 행/열/병합 정보를 반환한다.
     *
     * 반환: JSON `{"row":N,"col":N,"rowSpan":N,"colSpan":N}`
     */
    getCellInfo(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number): string;
    /**
     * 경로 기반 셀 정보 조회 (중첩 표용).
     *
     * `path_json`: `[{"controlIndex":N,"cellIndex":N,"cellParaIndex":N}, ...]`. 마지막 단계의
     * `controlIndex`가 표, `cellIndex`가 조회할 칸이며 세 필드가 모두 필요하다. 형식과 중첩
     * 예시는 `getTableDimensionsByPath` 설명을 본다.
     *
     * 반환: JSON `{"row":N,"col":N,"rowSpan":N,"colSpan":N}`
     */
    getCellInfoByPath(section_idx: number, parent_para_idx: number, path_json: string): string;
    /**
     * 셀 내부 문단의 문단 속성을 조회한다.
     */
    getCellParaPropertiesAt(sec_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number, cell_para_idx: number): string;
    /**
     * 표 셀 내 문단 수를 반환한다.
     */
    getCellParagraphCount(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number): number;
    /**
     * 경로 기반: 셀/글상자 내 문단 수를 반환한다 (중첩 표/글상자 지원).
     *
     * `path_json`: `[{"controlIndex":N,"cellIndex":N,"cellParaIndex":N}, ...]`. 마지막 단계의
     * `cellIndex`가 셀을 고른다. 형식과 중첩 예시는 `getTableDimensionsByPath` 설명을 본다.
     */
    getCellParagraphCountByPath(section_idx: number, parent_para_idx: number, path_json: string): number;
    /**
     * 표 셀 내 문단의 글자 수를 반환한다.
     */
    getCellParagraphLength(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number, cell_para_idx: number): number;
    /**
     * 경로 기반: 셀 내 문단의 글자 수를 반환한다 (중첩 표 지원).
     *
     * `path_json`: `[{"controlIndex":N,"cellIndex":N,"cellParaIndex":N}, ...]`. 마지막 단계가
     * 셀과 그 셀의 문단을 고른다. 형식과 중첩 예시는 `getTableDimensionsByPath` 설명을 본다.
     */
    getCellParagraphLengthByPath(section_idx: number, parent_para_idx: number, path_json: string): number;
    getCellProperties(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number): string;
    /**
     * 캐럿 위치의 글자 속성을 조회한다.
     *
     * 반환값: JSON 객체 (fontFamily, fontSize, bold, italic, underline, strikethrough, textColor 등)
     */
    getCharPropertiesAt(sec_idx: number, para_idx: number, char_offset: number): string;
    /**
     * 문단 내 컨트롤의 텍스트 위치 배열을 반환한다.
     */
    getControlTextPositions(section_idx: number, para_idx: number): string;
    /**
     * 커서 위치의 픽셀 좌표를 반환한다.
     *
     * 반환: JSON `{"pageIndex":N,"x":F,"y":F,"height":F}`
     */
    getCursorRect(section_idx: number, para_idx: number, char_offset: number): string;
    /**
     * 경로 기반 커서 좌표 조회 (중첩 표용).
     *
     * path_json: `[{"controlIndex":N,"cellIndex":N,"cellParaIndex":N}, ...]`
     * 반환: JSON `{"pageIndex":N,"x":F,"y":F,"height":F}`
     */
    getCursorRectByPath(section_idx: number, parent_para_idx: number, path_json: string, char_offset: number): string;
    /**
     * 표 셀 내부 커서 위치의 픽셀 좌표를 반환한다.
     *
     * 반환: JSON `{"pageIndex":N,"x":F,"y":F,"height":F}`
     */
    getCursorRectInCell(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number, cell_para_idx: number, char_offset: number): string;
    /**
     * 수식 컨트롤의 속성을 조회한다.
     *
     * 반환: JSON `{ script, fontSize, color, baseline, fontName }`
     */
    getEquationProperties(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number, cell_para_idx: number): string;
    /**
     * 각주 정보를 조회한다.
     */
    getFootnoteInfo(section_idx: number, para_idx: number, control_idx: number): string;
    /**
     * 위치에 해당하는 글로벌 쪽 번호 반환
     */
    getPageOfPosition(section_idx: number, para_idx: number): string;
    /**
     * 페이지 렌더 트리를 JSON 문자열로 반환한다.
     */
    getPageRenderTree(page_num: number): string;
    /**
     * 특정 페이지의 텍스트 레이아웃 정보를 JSON 문자열로 반환한다.
     *
     * 각 TextRun의 위치, 모델 `text`, 모델 경계 `charX`와 `charStart`를 포함한다.
     * 표시 치환이 있는 런에는 `displayText`와 `displayCharX`가 추가된다.
     * 두 X 배열은 런 원점 기준 Unicode scalar 경계(N+1개)이며,
     * 표시 인덱스는 선택·커서·편집 오프셋으로 사용할 수 없다 (#7909).
     */
    getPageTextLayout(page_num: number): string;
    /**
     * 캐럿 위치의 문단 속성을 조회한다.
     *
     * 반환값: JSON 객체 (alignment, lineSpacing, marginLeft, marginRight, indent 등)
     */
    getParaPropertiesAt(sec_idx: number, para_idx: number): string;
    /**
     * 구역 내 문단 수를 반환한다.
     */
    getParagraphCount(section_idx: number): number;
    /**
     * 문단의 글자 수(char 개수)를 반환한다.
     */
    getParagraphLength(section_idx: number, para_idx: number): number;
    /**
     * 구역(Section) 수를 반환한다.
     */
    getSectionCount(): number;
    /**
     * [Task #919] 글상자/도형 컨트롤의 페이지 좌표 바운딩박스를 반환한다.
     *
     * 반환: JSON `{"pageIndex":<N>,"x":<f>,"y":<f>,"width":<f>,"height":<f>}`
     * studio 의 `isShapeBorderClick` 헬퍼에서 외곽 경계선 클릭 판별에 사용.
     */
    getShapeBBox(section_idx: number, parent_para_idx: number, control_idx: number): string;
    /**
     * Shape(글상자) 속성을 조회한다.
     *
     * 반환: JSON `{ width, height, treatAsChar, tbMarginLeft, ... }`
     */
    getShapeProperties(section_idx: number, parent_para_idx: number, control_idx: number): string;
    /**
     * 특정 문단의 스타일을 조회한다.
     *
     * 반환값: JSON { id, name }
     */
    getStyleAt(sec_idx: number, para_idx: number): string;
    /**
     * 표 전체의 바운딩박스를 반환한다.
     *
     * 반환: JSON `{"pageIndex":<N>,"x":<f>,"y":<f>,"width":<f>,"height":<f>}`
     */
    getTableBBox(section_idx: number, parent_para_idx: number, control_idx: number): string;
    /**
     * 표의 모든 셀 bbox를 반환한다 (F5 셀 선택 모드용).
     *
     * 반환: JSON `[{cellIdx, row, col, rowSpan, colSpan, pageIndex, x, y, w, h}, ...]`
     */
    getTableCellBboxes(section_idx: number, parent_para_idx: number, control_idx: number, page_hint?: number | null): string;
    /**
     * 경로 기반 표 셀 바운딩박스 조회 (중첩 표용).
     *
     * `path_json` 형식은 `getTableDimensionsByPath`와 같다. 표 자체를 가리키므로 마지막 단계에는
     * `controlIndex`만 필요하고 `cellIndex`·`cellParaIndex`는 생략할 수 있다(주어져도 쓰지 않음).
     *
     * 반환: JSON 배열 `[{"cellIdx":N,"row":N,"col":N,...,"x":F,"y":F,"w":F,"h":F}, ...]`
     */
    getTableCellBboxesByPath(section_idx: number, parent_para_idx: number, path_json: string): string;
    /**
     * 표의 행/열/셀 수를 반환한다.
     *
     * 반환: JSON `{"rowCount":N,"colCount":N,"cellCount":N}`
     */
    getTableDimensions(section_idx: number, parent_para_idx: number, control_idx: number): string;
    /**
     * 경로 기반 표 차원 조회 (중첩 표용).
     *
     * `path_json`은 본문 문단 `parent_para_idx`에서 시작해 표까지 내려가는 단계의 배열이다.
     * `[{"controlIndex":N,"cellIndex":N,"cellParaIndex":N}, ...]`
     * - `controlIndex`: 현재 문단의 컨트롤 번호(표·글상자 등).
     * - `cellIndex`: 그 표의 칸 번호(행 우선, 0부터). 글상자는 글상자 번호(독립 글상자는 0).
     * - `cellParaIndex`: 그 칸(글상자) 안 문단 번호.
     *
     * 이 API는 표 자체를 가리키므로 **마지막 단계에는 `controlIndex`만 필요**하다. 마지막 단계의
     * `cellIndex`·`cellParaIndex`는 생략할 수 있고, 주어져도 쓰지 않는다. 앞 단계(바깥 표의 칸을
     * 지나는 단계)는 세 필드가 모두 필요하다.
     *
     * 예: 본문 문단 3의 컨트롤 1(바깥 표) → 그 표 칸 2의 문단 0에 든 컨트롤 0(안쪽 표)
     * `getTableDimensionsByPath(0, 3, '[{"controlIndex":1,"cellIndex":2,"cellParaIndex":0},{"controlIndex":0}]')`
     *
     * 반환: JSON `{"rowCount":N,"colCount":N,"cellCount":N}`
     */
    getTableDimensionsByPath(section_idx: number, parent_para_idx: number, path_json: string): string;
    /**
     * 표 속성을 조회한다.
     *
     * 반환: JSON `{cellSpacing, paddingLeft, paddingRight, paddingTop, paddingBottom, pageBreak, repeatHeader}`
     */
    getTableProperties(section_idx: number, parent_para_idx: number, control_idx: number): string;
    /**
     * 문단에 텍스트박스가 있는 Shape 컨트롤이 있으면 해당 control_index를 반환한다.
     * 없으면 -1을 반환한다.
     */
    getTextBoxControlIndex(section_idx: number, para_idx: number): number;
    /**
     * 표 셀 내 문단에서 텍스트 부분 문자열을 반환한다.
     */
    getTextInCell(section_idx: number, parent_para_idx: number, control_idx: number, cell_idx: number, cell_para_idx: number, char_offset: number, count: number): string;
    /**
     * 경로 기반: 셀/글상자 문단의 글자를 반환한다 (중첩 표/글상자 지원).
     *
     * `path_json`: `[{"controlIndex":N,"cellIndex":N,"cellParaIndex":N}, ...]` — 본문 문단
     * `parent_para_idx`에서 시작해 바깥부터 한 단계씩 적는다. 마지막 단계가 읽을 칸과 칸 문단이다.
     * 형식과 중첩 예시는 `getTableDimensionsByPath` 설명을 본다.
     */
    getTextInCellByPath(section_idx: number, parent_para_idx: number, path_json: string, char_offset: number, count: number): string;
    /**
     * 문단에서 텍스트 부분 문자열을 반환한다 (Undo용 텍스트 보존).
     */
    getTextRange(section_idx: number, para_idx: number, char_offset: number, count: number): string;
    /**
     * HWP 파일 바이트를 로드하여 문서 객체를 생성한다.
     */
    constructor(data: Uint8Array);
    /**
     * 총 페이지 수를 반환한다.
     */
    pageCount(): number;
    /**
     * 특정 페이지를 SVG 문자열로 렌더링한다.
     */
    renderPageSvg(page_num: number): string;
}

/**
 * WASM panic hook 초기화 (한 번만 실행)
 */
export function init_panic_hook(): void;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_hwpdocument_free: (a: number, b: number) => void;
    readonly hwpdocument_getAllPageInfo: (a: number) => [number, number];
    readonly hwpdocument_getBulletList: (a: number) => [number, number];
    readonly hwpdocument_getCellCharPropertiesAt: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => [number, number, number, number];
    readonly hwpdocument_getCellInfo: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_getCellInfoByPath: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_getCellParaPropertiesAt: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
    readonly hwpdocument_getCellParagraphCount: (a: number, b: number, c: number, d: number, e: number) => [number, number, number];
    readonly hwpdocument_getCellParagraphCountByPath: (a: number, b: number, c: number, d: number, e: number) => [number, number, number];
    readonly hwpdocument_getCellParagraphLength: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly hwpdocument_getCellParagraphLengthByPath: (a: number, b: number, c: number, d: number, e: number) => [number, number, number];
    readonly hwpdocument_getCellProperties: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_getCharPropertiesAt: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getControlTextPositions: (a: number, b: number, c: number) => [number, number];
    readonly hwpdocument_getCursorRect: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getCursorRectByPath: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
    readonly hwpdocument_getCursorRectInCell: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => [number, number, number, number];
    readonly hwpdocument_getEquationProperties: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
    readonly hwpdocument_getFootnoteInfo: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getPageOfPosition: (a: number, b: number, c: number) => [number, number, number, number];
    readonly hwpdocument_getPageRenderTree: (a: number, b: number) => [number, number, number, number];
    readonly hwpdocument_getPageTextLayout: (a: number, b: number) => [number, number, number, number];
    readonly hwpdocument_getParaPropertiesAt: (a: number, b: number, c: number) => [number, number, number, number];
    readonly hwpdocument_getParagraphCount: (a: number, b: number) => [number, number, number];
    readonly hwpdocument_getParagraphLength: (a: number, b: number, c: number) => [number, number, number];
    readonly hwpdocument_getSectionCount: (a: number) => number;
    readonly hwpdocument_getShapeBBox: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getShapeProperties: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getStyleAt: (a: number, b: number, c: number) => [number, number];
    readonly hwpdocument_getTableBBox: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getTableCellBboxes: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_getTableCellBboxesByPath: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_getTableDimensions: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getTableDimensionsByPath: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_getTableProperties: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly hwpdocument_getTextBoxControlIndex: (a: number, b: number, c: number) => number;
    readonly hwpdocument_getTextInCell: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number, number, number];
    readonly hwpdocument_getTextInCellByPath: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => [number, number, number, number];
    readonly hwpdocument_getTextRange: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly hwpdocument_new: (a: number, b: number) => [number, number, number];
    readonly hwpdocument_pageCount: (a: number) => number;
    readonly hwpdocument_renderPageSvg: (a: number, b: number) => [number, number, number, number];
    readonly init_panic_hook: () => void;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
