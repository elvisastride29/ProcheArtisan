// Repris de frontend/src/index.html : palette, typographie et espacements identiques.
export default {
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "brand": {
          "50": "#eefdf4",
          "100": "#d9fbe5",
          "200": "#b5f5cd",
          "500": "#0d8a58",
          "600": "#0b754a",
          "700": "#095f3c",
          "900": "#042e1d",
          "DEFAULT": "#0d8a58"
        },
        "dark": {
          "800": "#1e293b",
          "900": "#0f172a"
        },
        "primary-light": "#eefdf4",
        "primary-500": "#006a42",
        "background": "#f8f9ff",
        "on-tertiary": "#ffffff",
        "secondary-container": "#dae2fd",
        "on-secondary-container": "#5c647a",
        "error-container": "#ffdad6",
        "surface-tint": "#006d43",
        "primary": "#006a42",
        "surface-variant": "#d3e4fe",
        "on-surface-variant": "#3e4941",
        "on-primary-fixed-variant": "#005232",
        "secondary-fixed-dim": "#bec6e0",
        "tertiary-fixed": "#cce5ff",
        "surface": "#f8f9ff",
        "on-secondary-fixed-variant": "#3f465c",
        "primary-fixed": "#8ef8bc",
        "on-secondary-fixed": "#131b2e",
        "surface-container-low": "#eff4ff",
        "on-surface": "#0b1c30",
        "primary-fixed-dim": "#71dba1",
        "on-primary-fixed": "#002111",
        "on-error": "#ffffff",
        "on-tertiary-container": "#fdfcff",
        "error": "#ba1a1a",
        "outline-variant": "#bdcabf",
        "inverse-on-surface": "#eaf1ff",
        "on-background": "#0b1c30",
        "on-primary-container": "#f6fff5",
        "surface-container-highest": "#d3e4fe",
        "tertiary-fixed-dim": "#93ccff",
        "surface-container-high": "#dce9ff",
        "on-primary": "#ffffff",
        "primary-container": "#008654",
        "surface-dim": "#cbdbf5",
        "on-tertiary-fixed": "#001d31",
        "on-secondary": "#ffffff",
        "surface-bright": "#f8f9ff",
        "secondary": "#565e74",
        "inverse-primary": "#71dba1",
        "surface-container": "#e5eeff",
        "surface-container-lowest": "#ffffff",
        "on-error-container": "#93000a",
        "on-tertiary-fixed-variant": "#004b73",
        "inverse-surface": "#213145",
        "secondary-fixed": "#dae2fd",
        "tertiary": "#006194",
        "tertiary-container": "#007bb9",
        "outline": "#6e7a71"
      },
      "boxShadow": {
        "xs": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "2xs": "0 1px 1px 0 rgb(0 0 0 / 0.04)"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "2xl": "3rem",
        "gutter-mobile": "1rem",
        "3xl": "4rem",
        "xs": "0.5rem",
        "container-max": "80rem",
        "xxs": "0.25rem",
        "gutter-desktop": "1.5rem",
        "xl": "2rem",
        "lg": "1.5rem",
        "sm": "0.75rem",
        "md": "1rem"
      },
      "fontFamily": {
        "headline-sm": [
          "Plus Jakarta Sans"
        ],
        "body-lg": [
          "Plus Jakarta Sans"
        ],
        "headline-md": [
          "Plus Jakarta Sans"
        ],
        "body-md": [
          "Plus Jakarta Sans"
        ],
        "display-mobile": [
          "Plus Jakarta Sans"
        ],
        "label-md": [
          "Plus Jakarta Sans"
        ],
        "display": [
          "Plus Jakarta Sans"
        ],
        "body-sm": [
          "Plus Jakarta Sans"
        ],
        "label-sm": [
          "Plus Jakarta Sans"
        ],
        "headline-lg-mobile": [
          "Plus Jakarta Sans"
        ],
        "headline-lg": [
          "Plus Jakarta Sans"
        ],
        "caption": [
          "Plus Jakarta Sans"
        ],
        "title": [
          "Plus Jakarta Sans"
        ]
      },
      "fontSize": {
        "headline-sm": [
          "20px",
          {
            "lineHeight": "28px",
            "fontWeight": "600"
          }
        ],
        "body-lg": [
          "16px",
          {
            "lineHeight": "26px",
            "fontWeight": "400"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "32px",
            "letterSpacing": "-0.01em",
            "fontWeight": "600"
          }
        ],
        "body-md": [
          "14px",
          {
            "lineHeight": "22px",
            "fontWeight": "400"
          }
        ],
        "display-mobile": [
          "32px",
          {
            "lineHeight": "40px",
            "letterSpacing": "-0.02em",
            "fontWeight": "800"
          }
        ],
        "label-md": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0.01em",
            "fontWeight": "600"
          }
        ],
        "display": [
          "44px",
          {
            "lineHeight": "52px",
            "letterSpacing": "-0.03em",
            "fontWeight": "800"
          }
        ],
        "body-sm": [
          "13px",
          {
            "lineHeight": "18px",
            "fontWeight": "400"
          }
        ],
        "label-sm": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.02em",
            "fontWeight": "600"
          }
        ],
        "headline-lg-mobile": [
          "26px",
          {
            "lineHeight": "34px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "headline-lg": [
          "32px",
          {
            "lineHeight": "40px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "caption": [
          "11px",
          {
            "lineHeight": "14px",
            "fontWeight": "500"
          }
        ],
        "title": [
          "18px",
          {
            "lineHeight": "26px",
            "fontWeight": "600"
          }
        ]
      }
    }
  },
  // Les classes posées par data-bind="class.nom:clé" doivent aussi être compilées.
  "content": {
    "files": ["./index.html", "./src/**/*.js", "./src/**/*.html"],
    "transform": { "html": (html) => html.replace(/\bclass\.([^\s"]+):[^\s":]+/g, ' $1 ') }
  }
};
