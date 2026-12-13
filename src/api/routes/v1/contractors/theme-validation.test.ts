import { describe, it, expect } from "vitest"
import {
  isSafeThemeColor,
  sanitizeStoredThemeData,
  validateThemeData,
} from "./theme-validation.js"

/** What the theme editor saves (ThemeEditor.tsx, ThemePresetPicker.tsx). */
const editorTheme = () => ({
  light: {
    palette: {
      mode: "light",
      primary: { main: "#10b881", contrastText: "" },
      background: { default: "#fafafa", paper: "white", navbar: "#FFF" },
      text: { primary: "rgba(0, 0, 0, 0.87)", secondary: "hsl(210 20% 20%)" },
    },
    navKind: "elevation",
  },
  dark: {
    palette: {
      primary: { main: "#10b881", dark: "#0c8a61" },
      secondary: { main: "#7a7efe" },
      background: {
        default: "#0b0f1a",
        paper: "#111828",
        sidebar: "#111828",
        navbar: "#111828",
        overlay: "rgba(0, 0, 0, 0.5)",
      },
      text: { primary: "#b7b7b7", secondary: "#e8e8e8", accent: "#5eead4" },
      outline: { main: "#1f2937", strong: "#58677e" },
      action: { hover: "rgba(36, 41, 58, 0.43)", selected: "#10b88133" },
      common: { focus: "#10b881", badge: { gold: "#FFD700" } },
    },
    navKind: "outlined",
    borderRadius: { topLevel: 3, button: 1.5, chip: 0, image: 50 },
    borderRadiusUnit: "px",
    components: {
      MuiPaper: { defaultProps: { variant: "elevation", elevation: 4 } },
      MuiCard: { defaultProps: { variant: "outlined" } },
    },
  },
})

describe("validateThemeData", () => {
  it("accepts what the theme editor saves, minus the scrim tokens", () => {
    const result = validateThemeData(editorTheme())
    expect(typeof result).toBe("object")
    const expected = editorTheme()
    delete (expected.dark.palette.background as Record<string, unknown>).overlay
    expect(result).toEqual(expected)
  })

  it("accepts an empty theme", () => {
    expect(validateThemeData({ light: {}, dark: {} })).toEqual({
      light: {},
      dark: {},
    })
  })

  it("rejects the iframe/srcDoc defaultProps payload (F-SF1)", () => {
    const payload = {
      light: {},
      dark: {
        components: {
          MuiPaper: {
            defaultProps: {
              component: "iframe",
              srcDoc: "<script>/* runs on the parent origin */</script>",
            },
          },
        },
      },
    }
    expect(typeof validateThemeData(payload)).toBe("string")
  })

  it.each([
    [{ as: "iframe" }],
    [{ variant: "outlined", component: "a", href: "https://evil.example" }],
    [{ variant: "<script>" }],
    [{ elevation: 25 }],
    [{ elevation: 2.5 }],
    [{ elevation: "4" }],
    [{ dangerouslySetInnerHTML: { __html: "<img src=x onerror=alert(1)>" } }],
  ])("rejects defaultProps %j", (defaultProps) => {
    const payload = {
      light: {},
      dark: { components: { MuiCard: { defaultProps } } },
    }
    expect(typeof validateThemeData(payload)).toBe("string")
  })

  it("rejects other components and styleOverrides", () => {
    expect(
      typeof validateThemeData({
        light: {},
        dark: {
          components: { MuiButton: { defaultProps: { variant: "outlined" } } },
        },
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: {},
        dark: {
          components: {
            MuiPaper: { styleOverrides: { root: { color: "red" } } },
          },
        },
      }),
    ).toBe("string")
  })

  it.each([
    "#000;}body{background:url(https://evil.example/x)}a{",
    "rgb(0,0,0);}body{background:url(https://evil.example/x)}a{",
    "rgb(0,0,0)",
  ])(
    "rejects the CSS-injection palette value %j unless it is a plain colour (F-SF5)",
    (value) => {
      const payload = {
        light: {},
        dark: { palette: { background: { default: value } } },
      }
      const result = validateThemeData(payload)
      if (value === "rgb(0,0,0)") expect(typeof result).toBe("object")
      else expect(typeof result).toBe("string")
    },
  )

  it.each([
    "url(https://evil.example/x)",
    "var(--x)",
    "rgb(var(--x), 0, 0)",
    "red; color: blue",
    "#12345",
    "expression(alert(1))",
    "notacolour",
    "rgb(0 0 0 /* */)",
    "<style>",
  ])("rejects palette value %j", (value) => {
    const payload = {
      light: { palette: { text: { primary: value } } },
      dark: {},
    }
    expect(typeof validateThemeData(payload)).toBe("string")
  })

  it("rejects non-string palette leaves and odd palette keys", () => {
    expect(
      typeof validateThemeData({
        light: { palette: { text: { primary: 1 } } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { palette: { text: { primary: null } } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { palette: { text: { "a;}b{": "#fff" } } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { palette: { divider: "#fff" } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { palette: { mode: "sepia" } },
        dark: {},
      }),
    ).toBe("string")
  })

  it("validates navKind, borderRadius and borderRadiusUnit", () => {
    expect(
      typeof validateThemeData({ light: { navKind: "x" }, dark: {} }),
    ).toBe("string")
    expect(
      typeof validateThemeData({ light: { borderRadius: 4 }, dark: {} }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { borderRadius: { button: "4px" } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { borderRadius: { button: 1e9 } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { borderRadius: { other: 1 } },
        dark: {},
      }),
    ).toBe("string")
    expect(
      typeof validateThemeData({
        light: { borderRadiusUnit: "px;}" },
        dark: {},
      }),
    ).toBe("string")
  })

  it("rejects unknown keys and missing modes", () => {
    expect(
      typeof validateThemeData({ light: { typography: {} }, dark: {} }),
    ).toBe("string")
    expect(typeof validateThemeData({ light: {}, dark: {}, extra: {} })).toBe(
      "string",
    )
    expect(typeof validateThemeData({ light: {} })).toBe("string")
    expect(typeof validateThemeData(null)).toBe("string")
    expect(typeof validateThemeData({ light: [], dark: {} })).toBe("string")
  })
})

describe("isSafeThemeColor", () => {
  it.each([
    "#fff",
    "#ffff",
    "#a1b2c3",
    "#a1b2c3d4",
    "rgb(1, 2, 3)",
    "rgba(1,2,3,0.5)",
    "rgb(1 2 3 / 50%)",
    "hsl(120, 50%, 50%)",
    "hsla(120deg 50% 50% / .5)",
    "RebeccaPurple",
    "transparent",
  ])("accepts %j", (c) => {
    expect(isSafeThemeColor(c)).toBe(true)
  })
})

describe("sanitizeStoredThemeData", () => {
  it("drops the unsafe parts of an old row and keeps the rest", () => {
    const stored = {
      light: { palette: { primary: { main: "#123456" } } },
      dark: {
        palette: {
          primary: { main: "#10b881" },
          background: {
            default: "#000;}body{background:url(https://evil.example/x)}a{",
          },
        },
        components: {
          MuiPaper: {
            defaultProps: {
              variant: "outlined",
              component: "iframe",
              srcDoc: "<script></script>",
            },
          },
        },
      },
    }
    const { theme, dropped } = sanitizeStoredThemeData(stored)
    expect(dropped).toBe(3)
    expect(theme).toEqual({
      light: { palette: { primary: { main: "#123456" } } },
      dark: {
        palette: { primary: { main: "#10b881" }, background: {} },
        components: { MuiPaper: { defaultProps: { variant: "outlined" } } },
      },
    })
  })

  it("returns an empty theme for garbage", () => {
    expect(sanitizeStoredThemeData("nope").theme).toEqual({
      light: {},
      dark: {},
    })
  })
})
