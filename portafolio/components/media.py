import reflex as rx
from portafolio.components.icon_button import icon_button
from portafolio.data import Media
from portafolio.styles.styles import Size


def media(data: Media) -> rx.Component:
    return rx.flex(
        rx.cond(
            data.email != "",
            icon_button(
                "mail",
                f"mailto:{data.email}",
                data.email,
                True
            )
        ),
        rx.hstack(
            rx.cond(
                data.cv != "",
                icon_button(
                    "file-text",
                    data.cv
                )
            ),
            icon_button(
                "github",
                data.github
            ),
            rx.cond(
                data.likedin != "",
                icon_button(
                    "linkedin",
                    data.likedin
                )
            ),
            spacing=Size.SMALL.value
        ),
        spacing=Size.SMALL.value,
        flex_direction=["column", "column", "row"]
    )
