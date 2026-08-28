import re

with open('css/stories.css', 'r') as f:
    css = f.read()

# Replace header and layout css
css = re.sub(r'/\* ---- Header ---- \*/.*?/\* ---- Story Counter ---- \*/', 
"""/* ---- Pinning & Layout ---- */
.stories__pin-container {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.stories__track {
  display: flex;
  height: 100%;
  width: max-content;
  will-change: transform;
}

.slide-panel {
  width: 100vw;
  height: 100vh;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* ---- Header ---- */
.stories__header {
  text-align: center;
  padding: 0 var(--r-container-padding);
}

/* ---- Story Counter ---- */""", css, flags=re.DOTALL)

# Modify story card
css = re.sub(r'\.story-card \{.*?\n\}', 
""".story-card {
  position: relative;
}""", css, flags=re.DOTALL)

with open('css/stories.css', 'w') as f:
    f.write(css)

# Update responsive css
with open('css/responsive.css', 'r') as f:
    resp = f.read()

resp = re.sub(r'  \.story-card__inner \{', 
"""  .stories__pin-container {
    height: auto;
    overflow: visible;
  }
  .stories__track {
    display: flex;
    flex-direction: column;
    height: auto;
    width: 100%;
  }
  .slide-panel {
    width: 100%;
    height: auto;
    min-height: 100vh;
    padding: var(--r-space-64) 0;
  }
  .story-card__inner {""", resp)

with open('css/responsive.css', 'w') as f:
    f.write(resp)

print("Updated CSS")
