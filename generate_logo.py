#!/usr/bin/env python3
"""Generate Instagram profile picture for fotoa - letter 'f' on black background."""

from PIL import Image, ImageDraw, ImageFont

# Image dimensions for Instagram profile picture
SIZE = 1080

# Create black background
img = Image.new('RGB', (SIZE, SIZE), color='#1a1a1a')  # Slightly lighter black to match the original
draw = ImageDraw.Draw(img)

# Try to load a serif font - Liberation Serif should be available
font_paths = [
    '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf',
    '/usr/share/fonts/truetype/freefont/FreeSerif.ttf',
    '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf',
]

font = None
font_size = 650  # Large font size for the 'f'

for font_path in font_paths:
    try:
        font = ImageFont.truetype(font_path, font_size)
        print(f"Using font: {font_path}")
        break
    except OSError:
        continue

if font is None:
    font = ImageFont.load_default()
    print("Warning: Using default font")

# The letter to render
letter = "f"

# Get the bounding box of the text
bbox = draw.textbbox((0, 0), letter, font=font)
text_width = bbox[2] - bbox[0]
text_height = bbox[3] - bbox[1]

# Calculate position to center the text
x = (SIZE - text_width) // 2 - bbox[0]
y = (SIZE - text_height) // 2 - bbox[1]

# Draw the letter in off-white/light gray (matching the original logo color)
text_color = '#c8c8c8'  # Light gray that matches the original
draw.text((x, y), letter, font=font, fill=text_color)

# Save the image
output_path = '/home/user/fotoa/fotoa-instagram-logo.png'
img.save(output_path, 'PNG')
print(f"Instagram profile picture saved to: {output_path}")
print(f"Size: {SIZE}x{SIZE}px")
