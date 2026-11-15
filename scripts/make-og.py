# Regenerates public/og.jpg (1200x630): dusk mesh, logo lockup on a light tile, tagline. Run: python3 scripts/make-og.py
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H = 1200, 630
img = Image.new('RGB', (W, H), '#121C23')
glow = Image.new('RGB', (W, H), '#121C23'); d = ImageDraw.Draw(glow)
d.ellipse((560, -240, 1360, 460), fill='#1F5E6E'); d.ellipse((700, 330, 1300, 800), fill='#FF9A3C')
glow = glow.filter(ImageFilter.GaussianBlur(120))
img = Image.blend(img, glow, 0.75)
d = ImageDraw.Draw(img)
d.rounded_rectangle((80, 150, 400, 480), radius=36, fill='#F5F7F7')
logo = Image.open('src/assets/brand/logo-lockup.png').convert('RGBA')
logo = logo.resize((int(logo.width * 250 / logo.height), 250), Image.LANCZOS)
img.paste(logo, (80 + (320 - logo.width) // 2, 150 + (330 - 250) // 2), logo)
f = '/System/Library/Fonts/HelveticaNeue.ttc'
big = ImageFont.truetype(f, 66, index=1); small = ImageFont.truetype(f, 30)
for i, line in enumerate(['IT Partner,', 'Not Just a', 'Vendor.']):
    d.text((470, 170 + i * 80), line, font=big, fill='#F1F6F7')
d.text((470, 430), 'Networks, security and AV for business', font=small, fill='#B4C3C8')
img.save('public/og.jpg', quality=85, optimize=True)
