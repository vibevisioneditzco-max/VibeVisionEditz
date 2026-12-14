from pathlib import Path

import streamlit as st

st.set_page_config(
    page_title="VibeVision Editz",
    page_icon="🎬",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# The complete website is served from Streamlit's public static directory.
# Its own navigation links continue to open the other HTML pages in the iframe.
st.markdown(
    """
    <style>
      .stApp, [data-testid="stAppViewContainer"] { background: #08090b; }
      [data-testid="stHeader"], [data-testid="stToolbar"], footer { display: none; }
      [data-testid="stMainBlockContainer"] {
        max-width: none; padding: 0 !important; margin: 0 !important;
      }
      iframe { border: 0 !important; }
    </style>
    """,
    unsafe_allow_html=True,
)

st.iframe(
    "/app/static/site/index.html",
    height=920,
    width="stretch",
    alt="VibeVision Editz website with Home, Work, Services, Community, Vision Stories, and Work with Us pages",
)
