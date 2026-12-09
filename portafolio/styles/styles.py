from enum import Enum
import reflex as rx

MAX_WIDTH = "1080px"
IMAGE_HEIGHT = "220px"


class EmSize(Enum):
    DEFAULT = "1em"  # 16px
    MEDIUM = "2em"
    BIG = "4em"


class Size(Enum):
    ZERO = "0"
    SMALL = "2"  # 8px
    DEFAULT = "4"  # 16px/1em
    MEDIUM = "6"  # 32px
    BIG = "8"  # 48px


STYLESHEETS = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
]

BASE_STYLE = {
    rx.button: {
        "--cursor-button": "pointer"
    },
    "body": {
        "margin": "0",
        "background": "radial-gradient(circle at top left, #1a2e25 0, #101513 38%, #090b0a 100%)",
        "color": "#edf4ef",
        "font_family": "'Inter', 'Segoe UI', sans-serif",
    },
    "::selection": {
        "background": "#3b6f57",
        "color": "#ffffff",
    },
}
