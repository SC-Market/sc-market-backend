/**
 * Validation of org theme_data (PUT /contractors/:sid/theme).
 *
 * The theme is merged into MUI's createTheme on the org's storefront host and
 * in the theme editor preview on sc-market.space, so anything it carries
 * reaches the DOM (component defaultProps) or the stylesheet (palette
 * values). Everything here is an allowlist: unknown keys are rejected, every
 * palette leaf must be a plain colour, and the only component overrides are
 * the Paper/Card variant and elevation (security review 2026-12, F-SF1 and
 * F-SF5).
 *
 * - validateThemeData: strict, for writes. Returns the first problem as a
 *   string, or the cleaned theme.
 * - sanitizeStoredThemeData: lenient, for reads of rows saved before this
 *   validation existed. Drops whatever would fail and keeps the rest.
 */

export type ThemeModeData = Record<string, unknown>
export interface ThemeData {
  light: ThemeModeData
  dark: ThemeModeData
}

const MAX_THEME_JSON_LENGTH = 20_000
const MAX_COLOR_LENGTH = 64
const MAX_PALETTE_DEPTH = 3

// Allowed palette sub-keys (top level of palette)
const ALLOWED_PALETTE_KEYS = new Set([
  "mode",
  "primary",
  "secondary",
  "background",
  "text",
  "common",
  "outline",
  "action",
])

const NAV_KINDS = new Set(["outlined", "elevation"])
const BORDER_RADIUS_KEYS = new Set(["topLevel", "button", "chip", "image"])
const BORDER_RADIUS_UNITS = new Set(["px", "rem", "em", "%"])
const BORDER_RADIUS_MAX = 100
const COMPONENTS = new Set(["MuiPaper", "MuiCard"])
const COMPONENT_VARIANTS = new Set(["outlined", "elevation"])
const ELEVATION_MAX = 24

// Palette keys can end up in CSS variable names, so they are plain identifiers.
const PALETTE_KEY_RE = /^[A-Za-z][A-Za-z0-9]{0,39}$/

/** Characters and tokens that never belong in a colour and could break out of a CSS value. */
const FORBIDDEN_RE = /[;{}<>\\]|url\(|expression\(|@import|\/\*/i

const HEX_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const NUM = String.raw`[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:%|deg|turn|rad|grad)?`
const SEP = String.raw`(?:\s*,\s*|\s*\/\s*|\s+)`
const FUNC_RE = new RegExp(
  String.raw`^(?:rgba?|hsla?)\(\s*${NUM}(?:${SEP}${NUM}){2,3}\s*\)$`,
  "i",
)

/** CSS named colours (CSS Color Module Level 4) plus transparent. */
const NAMED_COLORS = new Set(
  (
    "transparent aliceblue antiquewhite aqua aquamarine azure beige bisque black " +
    "blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate " +
    "coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod " +
    "darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange " +
    "darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray " +
    "darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey " +
    "dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold " +
    "goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory " +
    "khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral " +
    "lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink " +
    "lightsalmon lightseagreen lightskyblue lightslategray lightslategrey " +
    "lightsteelblue lightyellow lime limegreen linen magenta maroon " +
    "mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen " +
    "mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue " +
    "mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange " +
    "orangered orchid palegoldenrod palegreen paleturquoise palevioletred " +
    "papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red " +
    "rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna " +
    "silver skyblue slateblue slategray slategrey snow springgreen steelblue tan " +
    "teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen"
  ).split(" "),
)

/** Whether `value` is a colour the theme may carry: #hex, rgb[a]/hsl[a] with numbers only, or a named colour. */
export function isSafeThemeColor(value: unknown): value is string {
  if (typeof value !== "string") return false
  const v = value.trim()
  if (v.length === 0 || v.length > MAX_COLOR_LENGTH) return false
  if (FORBIDDEN_RE.test(v)) return false
  return HEX_RE.test(v) || FUNC_RE.test(v) || NAMED_COLORS.has(v.toLowerCase())
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    !!value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  )
}

type Report = (message: string) => void

function cleanPaletteNode(
  node: Record<string, unknown>,
  path: string,
  depth: number,
  report: Report,
): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(node)) {
    const at = `${path}.${key}`
    if (!PALETTE_KEY_RE.test(key)) {
      report(`Invalid palette key at ${at}`)
      continue
    }
    if (isPlainObject(value)) {
      if (depth >= MAX_PALETTE_DEPTH) {
        report(`Palette is nested too deeply at ${at}`)
        continue
      }
      out[key] = cleanPaletteNode(value, at, depth + 1, report)
    } else if (value === "") {
      // An emptied editor field: "use the default".
      out[key] = value
    } else if (isSafeThemeColor(value)) {
      out[key] = value.trim()
    } else {
      report(`Invalid colour at ${at}`)
    }
  }
  return out
}

function cleanPalette(
  palette: unknown,
  mode: string,
  report: Report,
): Record<string, unknown> | undefined {
  if (!isPlainObject(palette)) {
    report(`theme_data.${mode}.palette must be an object`)
    return undefined
  }
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(palette)) {
    const at = `theme_data.${mode}.palette.${key}`
    if (!ALLOWED_PALETTE_KEYS.has(key)) {
      report(`Invalid palette key in theme_data.${mode}: ${key}`)
      continue
    }
    if (key === "mode") {
      if (value === "light" || value === "dark") out[key] = value
      else report(`${at} must be "light" or "dark"`)
      continue
    }
    if (isPlainObject(value)) {
      out[key] = cleanPaletteNode(value, at, 2, report)
    } else if (value === "") {
      out[key] = value
    } else if (isSafeThemeColor(value)) {
      out[key] = value.trim()
    } else {
      report(`Invalid colour at ${at}`)
    }
  }
  return out
}

function cleanBorderRadius(
  value: unknown,
  mode: string,
  report: Report,
): Record<string, number> | undefined {
  if (!isPlainObject(value)) {
    report(`theme_data.${mode}.borderRadius must be an object`)
    return undefined
  }
  const out: Record<string, number> = {}
  for (const [key, v] of Object.entries(value)) {
    const at = `theme_data.${mode}.borderRadius.${key}`
    if (!BORDER_RADIUS_KEYS.has(key)) {
      report(`Invalid key in theme_data.${mode}.borderRadius: ${key}`)
      continue
    }
    if (
      typeof v !== "number" ||
      !Number.isFinite(v) ||
      v < 0 ||
      v > BORDER_RADIUS_MAX
    ) {
      report(`${at} must be a number from 0 to ${BORDER_RADIUS_MAX}`)
      continue
    }
    out[key] = v
  }
  return out
}

function cleanComponents(
  value: unknown,
  mode: string,
  report: Report,
): Record<string, unknown> | undefined {
  if (!isPlainObject(value)) {
    report(`theme_data.${mode}.components must be an object`)
    return undefined
  }
  const out: Record<string, unknown> = {}
  for (const [comp, compData] of Object.entries(value)) {
    if (!COMPONENTS.has(comp)) {
      report(`Invalid component override in theme_data.${mode}: ${comp}`)
      continue
    }
    if (!isPlainObject(compData)) {
      report(`theme_data.${mode}.components.${comp} must be an object`)
      continue
    }
    const cleaned: Record<string, unknown> = {}
    for (const [prop, propData] of Object.entries(compData)) {
      if (prop !== "defaultProps") {
        report(`Only defaultProps allowed for ${comp} in theme_data.${mode}`)
        continue
      }
      if (!isPlainObject(propData)) {
        report(`${comp}.defaultProps in theme_data.${mode} must be an object`)
        continue
      }
      const props: Record<string, unknown> = {}
      for (const [name, v] of Object.entries(propData)) {
        if (name === "variant") {
          if (typeof v === "string" && COMPONENT_VARIANTS.has(v))
            props.variant = v
          else
            report(
              `${comp}.defaultProps.variant in theme_data.${mode} must be "outlined" or "elevation"`,
            )
        } else if (name === "elevation") {
          if (
            Number.isInteger(v) &&
            (v as number) >= 0 &&
            (v as number) <= ELEVATION_MAX
          )
            props.elevation = v
          else
            report(
              `${comp}.defaultProps.elevation in theme_data.${mode} must be an integer from 0 to ${ELEVATION_MAX}`,
            )
        } else {
          report(
            `Only variant and elevation are allowed in ${comp}.defaultProps (theme_data.${mode}): ${name}`,
          )
        }
      }
      cleaned.defaultProps = props
    }
    out[comp] = cleaned
  }
  return out
}

function cleanMode(
  modeData: Record<string, unknown>,
  mode: string,
  report: Report,
): ThemeModeData {
  const out: ThemeModeData = {}
  for (const [key, value] of Object.entries(modeData)) {
    switch (key) {
      case "palette": {
        const p = cleanPalette(value, mode, report)
        if (p) out.palette = p
        break
      }
      case "navKind":
        if (typeof value === "string" && NAV_KINDS.has(value))
          out.navKind = value
        else
          report(`theme_data.${mode}.navKind must be "outlined" or "elevation"`)
        break
      case "borderRadius": {
        const r = cleanBorderRadius(value, mode, report)
        if (r) out.borderRadius = r
        break
      }
      case "borderRadiusUnit":
        if (typeof value === "string" && BORDER_RADIUS_UNITS.has(value))
          out.borderRadiusUnit = value
        else
          report(
            `theme_data.${mode}.borderRadiusUnit must be one of px, rem, em, %`,
          )
        break
      case "components": {
        const c = cleanComponents(value, mode, report)
        if (c) out.components = c
        break
      }
      default:
        report(`Invalid key in theme_data.${mode}: ${key}`)
    }
  }
  return out
}

/** Scrim colours are not org-theme–customizable; drop them if a client sent them. */
function stripNonEditableBackgroundTokens(modeData: ThemeModeData): void {
  const palette = modeData.palette as Record<string, unknown> | undefined
  const bg = palette?.background
  if (isPlainObject(bg)) {
    delete bg.overlay
    delete bg.overlayDark
  }
}

function cleanTheme(data: unknown, report: Report): ThemeData | null {
  if (!isPlainObject(data)) {
    report("theme_data must be an object")
    return null
  }
  let length: number
  try {
    length = JSON.stringify(data).length
  } catch {
    report("theme_data must be JSON")
    return null
  }
  if (length > MAX_THEME_JSON_LENGTH) {
    report("theme_data is too large")
    return null
  }
  for (const key of Object.keys(data)) {
    if (key !== "light" && key !== "dark")
      report(`Invalid key in theme_data: ${key}`)
  }
  const result: ThemeData = { light: {}, dark: {} }
  for (const mode of ["light", "dark"] as const) {
    const modeData = data[mode]
    if (!isPlainObject(modeData)) {
      report(`theme_data.${mode} is required`)
      continue
    }
    result[mode] = cleanMode(modeData, mode, report)
    stripNonEditableBackgroundTokens(result[mode])
  }
  return result
}

/** Strict validation for a theme write: the first problem, or the cleaned theme. */
export function validateThemeData(data: unknown): ThemeData | string {
  const errors: string[] = []
  const cleaned = cleanTheme(data, (m) => errors.push(m))
  if (errors.length > 0 || !cleaned) return errors[0] ?? "Invalid theme_data"
  return cleaned
}

/**
 * Lenient cleaning for a stored theme (saved before validateThemeData was
 * strict): keeps the valid parts and drops the rest, so an old row can't
 * carry props or CSS to visitors. `dropped` counts what was removed.
 */
export function sanitizeStoredThemeData(data: unknown): {
  theme: ThemeData
  dropped: number
} {
  let dropped = 0
  const cleaned = cleanTheme(data, () => {
    dropped++
  })
  return { theme: cleaned ?? { light: {}, dark: {} }, dropped }
}
