"""Streamlit Space entry point for Cadenza.

Preserves the React + Vite frontend architecture while allowing deployment on
Hugging Face Spaces using the Streamlit SDK. Serves the built production bundle
from ./dist inside a full-height Streamlit HTML component.
"""

from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="Cadenza — Sheet Music to Sound",
    page_icon="𝄞",
    layout="wide",
    initial_sidebar_state="collapsed",
)

DIST_INDEX = Path(__file__).parent / "dist" / "index.html"

st.markdown(
    """
    <style>
      .block-container { padding: 0 !important; max-width: 100% !important; }
      header[data-testid="stHeader"] { display: none; }
      iframe { border: none; }
    </style>
    """,
    unsafe_allow_html=True,
)

if DIST_INDEX.exists():
    html_content = DIST_INDEX.read_text(encoding="utf-8")
    components.html(html_content, height=960, scrolling=True)
else:
    st.error(
        "Production build not found at ./dist/index.html. Run `npm install && npm run build` first."
    )
