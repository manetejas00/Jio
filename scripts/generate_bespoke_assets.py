import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import cv2

OUTPUT_DIR = "public/detail"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Colors in BGR for OpenCV and RGB for Pillow
PALETTE = {
    "bg_dark": (14, 10, 8),          # #080a0e
    "surface": (28, 20, 16),         # #10141c
    "surface_light": (45, 34, 26),   # #1a222d
    "border": (85, 60, 40),          # #283c55
    "border_glow": (255, 170, 114),  # #72aaff
    "blue": (255, 154, 119),         # #779aff
    "cobalt": (142, 66, 23),         # #17428e
    "violet": (145, 38, 110),        # #6e2691
    "magenta": (230, 95, 181),       # #b55fe6
    "cyan": (255, 240, 0),           # #00f0ff
    "text_bright": (246, 240, 238),   # #eef0f6
    "text_muted": (207, 190, 185),   # #b9becf
    "text_dim": (140, 125, 120),     # #787d8c
    "green": (90, 230, 110),         # #6ee65a
}

def get_font(size, bold=False):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/SFProText-Regular.otf"
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                continue
    return ImageFont.load_default()

def create_base_canvas(w, h, glow_centers=None):
    base = np.zeros((h, w, 3), dtype=np.float32)
    base[:, :] = PALETTE["bg_dark"]
    Y, X = np.ogrid[:h, :w]
    
    if not glow_centers:
        glow_centers = [
            (int(w * 0.8), int(h * 0.25), 650, (142, 66, 23), 0.7),   # Cobalt
            (int(w * 0.2), int(h * 0.75), 550, (145, 38, 110), 0.6),  # Violet
            (int(w * 0.5), int(h * 1.0), 500, (80, 40, 15), 0.5),
        ]
        
    for cx, cy, radius, color, strength in glow_centers:
        dist = np.sqrt((X - cx)**2 + (Y - cy)**2)
        glow = np.clip(1.0 - dist / float(radius), 0.0, 1.0)
        glow = np.power(glow, 1.8) * strength
        for c in range(3):
            base[:, :, c] += glow * color[c]
            
    base = np.clip(base, 0, 255).astype(np.uint8)
    
    # Add subtle technological grid pattern
    grid_overlay = np.zeros((h, w), dtype=np.uint8)
    grid_overlay[::40, :] = 12
    grid_overlay[:, ::40] = 12
    for c in range(3):
        base[:, :, c] = np.clip(base[:, :, c] + grid_overlay, 0, 255)
        
    return base

def draw_glass_card(img, x, y, w, h, bg_alpha=0.45, border_color=(120, 150, 255, 70), radius=16):
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    
    # Glass fill
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=(20, 26, 40, int(bg_alpha * 255)))
    # Subtle border
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, outline=border_color, width=1)
    
    return Image.alpha_composite(img.convert("RGBA"), overlay)

def save_dual_formats(img, name):
    jpg_path = os.path.join(OUTPUT_DIR, f"{name}.jpg")
    webp_path = os.path.join(OUTPUT_DIR, f"{name}.webp")
    
    # Save optimized JPG
    img.convert("RGB").save(jpg_path, "JPEG", quality=92, optimize=True)
    # Save WebP
    img.convert("RGB").save(webp_path, "WEBP", quality=88, method=6)
    
    print(f"Generated {name}: JPG {os.path.getsize(jpg_path)//1024}KB, WebP {os.path.getsize(webp_path)//1024}KB")

# -------------------------------------------------------------
# 1. MARKETING DASHBOARD
# -------------------------------------------------------------
def generate_marketing_dashboard():
    w, h = 1376, 768
    base = create_base_canvas(w, h)
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    
    # Main outer cockpit container
    img = draw_glass_card(img, 48, 48, w - 96, h - 96, bg_alpha=0.55, border_color=(114, 170, 255, 90), radius=20)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    f_kpi = get_font(32, bold=True)
    f_label = get_font(12, bold=False)
    
    # Top Bar
    draw.ellipse([80, 78, 92, 90], fill=(0, 240, 255))
    draw.text((106, 75), "JIO MARKETING", font=f_title, fill=(238, 240, 246))
    draw.text((290, 78), "/ PERFORMANCE INTELLIGENCE DASHBOARD", font=f_mono, fill=(119, 154, 255))
    
    # Live Status Badge
    draw.rounded_rectangle([w - 240, 72, w - 80, 100], radius=14, fill=(23, 66, 142, 180), outline=(114, 170, 255, 120))
    draw.ellipse([w - 224, 83, w - 216, 91], fill=(110, 230, 90))
    draw.text((w - 206, 78), "LIVE TRACKING", font=f_mono, fill=(238, 240, 246))
    
    # 4 KPI Cards
    kpis = [
        ("Total Reach & Impressions", "3,842,900", "+34.8% vs last month", (0, 240, 255)),
        ("Qualified Conversions", "18,420", "+28.4% conversion rate", (114, 170, 255)),
        ("Average Campaign ROAS", "4.82x", "Top ad set 6.4x", (181, 95, 230)),
        ("Organic Search Traffic", "+148.6%", "42 primary keywords #1", (110, 230, 90)),
    ]
    
    card_w = (w - 96 - 80 - 60) // 4
    for i, (title, val, sub, accent) in enumerate(kpis):
        cx = 80 + i * (card_w + 20)
        cy = 130
        img = draw_glass_card(img, cx, cy, card_w, 110, bg_alpha=0.4, border_color=(accent[0], accent[1], accent[2], 80), radius=14)
        d = ImageDraw.Draw(img)
        d.text((cx + 18, cy + 16), title, font=f_label, fill=(185, 190, 207))
        d.text((cx + 18, cy + 38), val, font=f_kpi, fill=(246, 240, 238))
        d.text((cx + 18, cy + 80), sub, font=f_label, fill=accent)
        
    # Main Performance Chart
    chart_x, chart_y, chart_w, chart_h = 80, 270, 840, 400
    img = draw_glass_card(img, chart_x, chart_y, chart_w, chart_h, bg_alpha=0.4, border_color=(114, 170, 255, 60), radius=16)
    
    # Right Side Funnel Attribution Card
    funnel_x, funnel_y, funnel_w, funnel_h = 945, 270, 350, 400
    img = draw_glass_card(img, funnel_x, funnel_y, funnel_w, funnel_h, bg_alpha=0.4, border_color=(181, 95, 230, 60), radius=16)
    
    # Draw Spline Chart in chart card using numpy & cv2
    chart_cv = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    
    # Grid lines inside chart
    for gy in range(chart_y + 60, chart_y + chart_h - 40, 60):
        cv2.line(chart_cv, (chart_x + 30, gy), (chart_x + chart_w - 30, gy), (40, 50, 70), 1, cv2.LINE_AA)
        
    pts1 = [
        (chart_x + 50, chart_y + 320),
        (chart_x + 180, chart_y + 270),
        (chart_x + 320, chart_y + 290),
        (chart_x + 460, chart_y + 180),
        (chart_x + 600, chart_y + 140),
        (chart_x + 720, chart_y + 80),
        (chart_x + chart_w - 50, chart_y + 60),
    ]
    
    pts2 = [
        (chart_x + 50, chart_y + 350),
        (chart_x + 180, chart_y + 320),
        (chart_x + 320, chart_y + 240),
        (chart_x + 460, chart_y + 260),
        (chart_x + 600, chart_y + 190),
        (chart_x + 720, chart_y + 160),
        (chart_x + chart_w - 50, chart_y + 120),
    ]
    
    # Draw smooth curves
    curve_poly1 = np.array(pts1, np.int32)
    curve_poly2 = np.array(pts2, np.int32)
    
    # Fill under curve 1
    fill_pts1 = np.vstack([pts1, [(chart_x + chart_w - 50, chart_y + chart_h - 40), (chart_x + 50, chart_y + chart_h - 40)]])
    overlay_fill = chart_cv.copy()
    cv2.fillPoly(overlay_fill, [fill_pts1], (120, 80, 20))
    cv2.addWeighted(overlay_fill, 0.4, chart_cv, 0.6, 0, chart_cv)
    
    cv2.polylines(chart_cv, [curve_poly1], False, (255, 240, 0), 3, cv2.LINE_AA) # Cyan
    cv2.polylines(chart_cv, [curve_poly2], False, (220, 100, 240), 2, cv2.LINE_AA) # Violet
    
    for pt in pts1:
        cv2.circle(chart_cv, pt, 6, (255, 240, 0), -1, cv2.LINE_AA)
        cv2.circle(chart_cv, pt, 2, (255, 255, 255), -1, cv2.LINE_AA)
        
    img = Image.fromarray(cv2.cvtColor(chart_cv, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(img)
    draw.text((chart_x + 30, chart_y + 20), "MULTI-CHANNEL TRAFFIC & CONVERSION VELOCITY", font=f_mono, fill=(238, 240, 246))
    
    # Funnel items in right panel
    draw.text((funnel_x + 24, funnel_y + 24), "CONVERSION ATTRIBUTION", font=f_mono, fill=(238, 240, 246))
    
    channels = [
        ("Organic Search (SEO)", 44, (0, 240, 255)),
        ("Meta Paid Campaigns", 28, (114, 170, 255)),
        ("Creator Partnerships", 18, (181, 95, 230)),
        ("Website Direct / Referral", 10, (110, 230, 90)),
    ]
    for idx, (cname, pct, ccol) in enumerate(channels):
        bar_y = funnel_y + 75 + idx * 75
        draw.text((funnel_x + 24, bar_y), cname, font=f_label, fill=(185, 190, 207))
        draw.text((funnel_x + funnel_w - 60, bar_y), f"{pct}%", font=f_mono, fill=(238, 240, 246))
        # Bar track
        draw.rounded_rectangle([funnel_x + 24, bar_y + 24, funnel_x + funnel_w - 24, bar_y + 36], radius=6, fill=(25, 30, 45))
        # Filled bar
        fill_w = int((funnel_w - 48) * (pct / 100.0))
        draw.rounded_rectangle([funnel_x + 24, bar_y + 24, funnel_x + 24 + fill_w, bar_y + 36], radius=6, fill=ccol)
        
    save_dual_formats(img, "marketing-dashboard")

# -------------------------------------------------------------
# 2. SEO & WEBSITE ARCHITECTURE
# -------------------------------------------------------------
def generate_seo_website():
    w, h = 1376, 768
    base = create_base_canvas(w, h, [
        (int(w * 0.25), int(h * 0.3), 600, (0, 200, 255), 0.5), # Cyan glow
        (int(w * 0.75), int(h * 0.7), 650, (142, 66, 23), 0.7),
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 48, 48, w - 96, h - 96, bg_alpha=0.55, border_color=(0, 240, 255, 90), radius=20)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    f_kpi = get_font(32, bold=True)
    f_label = get_font(12, bold=False)
    f_code = get_font(12, bold=True)
    
    # Header
    draw.ellipse([80, 78, 92, 90], fill=(0, 240, 255))
    draw.text((106, 75), "SEARCH VISIBILITY & SITE ARCHITECTURE", font=f_title, fill=(238, 240, 246))
    draw.text((560, 78), "/ ORGANIC SERP INTELLIGENCE", font=f_mono, fill=(0, 240, 255))
    
    # 3 Large Diagnostic Cards
    cards = [
        ("Technical Site Health", "99.4%", "Zero crawl errors · Core Web Vitals Pass", (0, 240, 255)),
        ("Top 3 Keyword Positions", "148", "+62 new high-intent rankings", (114, 170, 255)),
        ("Organic Traffic Velocity", "+284%", "Estimated monthly impressions: 420K", (110, 230, 90)),
    ]
    cw = (w - 96 - 80 - 40) // 3
    for i, (t, v, s, col) in enumerate(cards):
        cx = 80 + i * (cw + 20)
        cy = 130
        img = draw_glass_card(img, cx, cy, cw, 110, bg_alpha=0.4, border_color=(col[0], col[1], col[2], 80), radius=14)
        d = ImageDraw.Draw(img)
        d.text((cx + 20, cy + 16), t, font=f_label, fill=(185, 190, 207))
        d.text((cx + 20, cy + 38), v, font=f_kpi, fill=(246, 240, 238))
        d.text((cx + 20, cy + 80), s, font=f_label, fill=col)
        
    # Main Organic Trajectory Graph
    gx, gy, gw, gh = 80, 270, 750, 400
    img = draw_glass_card(img, gx, gy, gw, gh, bg_alpha=0.4, border_color=(0, 240, 255, 60), radius=16)
    
    # Keyword Hierarchy Matrix (Right)
    kx, ky, kw, kh = 855, 270, 440, 400
    img = draw_glass_card(img, kx, ky, kw, kh, bg_alpha=0.4, border_color=(114, 170, 255, 60), radius=16)
    
    # Draw SERP chart using OpenCV
    chart_cv = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    
    # Rising curve
    points = [
        (gx + 50, gy + 320),
        (gx + 180, gy + 280),
        (gx + 320, gy + 240),
        (gx + 460, gy + 170),
        (gx + 580, gy + 110),
        (gx + gw - 50, gy + 70)
    ]
    curve_poly = np.array(points, np.int32)
    fill_pts = np.vstack([points, [(gx + gw - 50, gy + gh - 40), (gx + 50, gy + gh - 40)]])
    
    overlay = chart_cv.copy()
    cv2.fillPoly(overlay, [fill_pts], (180, 140, 0)) # Cyan shadow
    cv2.addWeighted(overlay, 0.35, chart_cv, 0.65, 0, chart_cv)
    cv2.polylines(chart_cv, [curve_poly], False, (255, 240, 0), 3, cv2.LINE_AA)
    
    for pt in points:
        cv2.circle(chart_cv, pt, 7, (255, 240, 0), -1, cv2.LINE_AA)
        cv2.circle(chart_cv, pt, 3, (255, 255, 255), -1, cv2.LINE_AA)
        
    img = Image.fromarray(cv2.cvtColor(chart_cv, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(img)
    draw.text((gx + 24, gy + 20), "6-MONTH ORGANIC SERP RANKING VELOCITY", font=f_mono, fill=(238, 240, 246))
    
    # Keyword list in right card
    draw.text((kx + 24, ky + 20), "KEYWORD INTENT MATRIX", font=f_mono, fill=(238, 240, 246))
    
    keywords = [
        ("digital marketing agency", "Pos #1", "24.5K Vol", (0, 240, 255)),
        ("seo growth framework", "Pos #1", "12.8K Vol", (0, 240, 255)),
        ("meta ads optimization", "Pos #2", "18.2K Vol", (114, 170, 255)),
        ("conversion path architecture", "Pos #1", "8.9K Vol", (110, 230, 90)),
        ("performance marketing suite", "Pos #3", "14.1K Vol", (181, 95, 230)),
    ]
    for idx, (kw_name, pos, vol, kcol) in enumerate(keywords):
        row_y = ky + 65 + idx * 62
        draw.rounded_rectangle([kx + 20, row_y, kx + kw - 20, row_y + 50], radius=10, fill=(20, 28, 42), outline=(40, 55, 80))
        draw.text((kx + 35, row_y + 16), kw_name, font=f_code, fill=(238, 240, 246))
        draw.rounded_rectangle([kx + kw - 190, row_y + 12, kx + kw - 110, row_y + 38], radius=6, fill=(15, 60, 80))
        draw.text((kx + kw - 180, row_y + 16), pos, font=f_code, fill=kcol)
        draw.text((kx + kw - 95, row_y + 16), vol, font=f_label, fill=(185, 190, 207))
        
    save_dual_formats(img, "seo-website")

# -------------------------------------------------------------
# 3. DIGITAL ADVERTISING & META ADS
# -------------------------------------------------------------
def generate_digital_advertising():
    w, h = 1376, 768
    base = create_base_canvas(w, h, [
        (int(w * 0.75), int(h * 0.25), 650, (145, 38, 110), 0.75), # Violet
        (int(w * 0.25), int(h * 0.75), 600, (142, 66, 23), 0.7),   # Blue
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 48, 48, w - 96, h - 96, bg_alpha=0.55, border_color=(181, 95, 230, 90), radius=20)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    f_kpi = get_font(30, bold=True)
    f_label = get_font(12, bold=False)
    
    # Header
    draw.ellipse([80, 78, 92, 90], fill=(181, 95, 230))
    draw.text((106, 75), "TARGETED PAID MEDIA & META ADS", font=f_title, fill=(238, 240, 246))
    draw.text((510, 78), "/ MULTI-CHANNEL CAMPAIGN FLIGHT", font=f_mono, fill=(181, 95, 230))
    
    # 4 Performance Metric Cards
    m_cards = [
        ("Attributed Revenue", "$248,650", "Blended ROAS: 4.85x", (181, 95, 230)),
        ("Total Ad Spend", "$51,200", "Pacing: 100% On-Target", (114, 170, 255)),
        ("Click-Through Rate", "3.92%", "Industry Benchmark: 1.2%", (0, 240, 255)),
        ("Cost Per Lead / Acquisition", "$14.20", "Down -42% vs Baseline", (110, 230, 90)),
    ]
    cw = (w - 96 - 80 - 60) // 4
    for i, (t, v, s, col) in enumerate(m_cards):
        cx = 80 + i * (cw + 20)
        cy = 130
        img = draw_glass_card(img, cx, cy, cw, 110, bg_alpha=0.4, border_color=(col[0], col[1], col[2], 80), radius=14)
        d = ImageDraw.Draw(img)
        d.text((cx + 18, cy + 16), t, font=f_label, fill=(185, 190, 207))
        d.text((cx + 18, cy + 38), v, font=f_kpi, fill=(246, 240, 238))
        d.text((cx + 18, cy + 80), s, font=f_label, fill=col)
        
    # Ad Creative A/B Testing Grid (Left)
    ax, ay, aw, ah = 80, 270, 780, 400
    img = draw_glass_card(img, ax, ay, aw, ah, bg_alpha=0.4, border_color=(181, 95, 230, 60), radius=16)
    
    # Realtime Spend Curve (Right)
    rx, ry, rw, rh = 885, 270, 410, 400
    img = draw_glass_card(img, rx, ry, rw, rh, bg_alpha=0.4, border_color=(114, 170, 255, 60), radius=16)
    
    draw = ImageDraw.Draw(img)
    draw.text((ax + 24, ay + 20), "A/B CREATIVE FLIGHTS & HOOK PERFORMANCE", font=f_mono, fill=(238, 240, 246))
    
    creatives = [
        ("Variant A: High-Contrast Motion Hook", "Hook: 48%", "CTR: 4.8%", "ROAS: 5.6x", (181, 95, 230)),
        ("Variant B: Social Proof / Case Study Carousel", "Hook: 39%", "CTR: 3.7%", "ROAS: 4.2x", (0, 240, 255)),
        ("Variant C: Direct Offer / Short-Form Video", "Hook: 52%", "CTR: 4.1%", "ROAS: 5.1x", (110, 230, 90)),
        ("Variant D: Educational Infographic Reel", "Hook: 34%", "CTR: 2.9%", "ROAS: 3.8x", (114, 170, 255)),
    ]
    for idx, (cname, hk, ctr, roas, ccol) in enumerate(creatives):
        cy = ay + 65 + idx * 78
        draw.rounded_rectangle([ax + 20, cy, ax + aw - 20, cy + 64], radius=12, fill=(24, 20, 36), outline=(60, 45, 85))
        draw.text((ax + 35, cy + 14), cname, font=get_font(14, bold=True), fill=(238, 240, 246))
        
        # Badges
        draw.text((ax + 35, cy + 38), hk, font=f_label, fill=(185, 190, 207))
        draw.text((ax + 145, cy + 38), ctr, font=f_label, fill=(185, 190, 207))
        draw.rounded_rectangle([ax + aw - 140, cy + 18, ax + aw - 35, cy + 46], radius=6, fill=(50, 25, 75))
        draw.text((ax + aw - 130, cy + 24), roas, font=get_font(13, bold=True), fill=ccol)
        
    # Right panel: Budget allocation donut / bars
    draw.text((rx + 24, ry + 20), "AUDIENCE ALLOCATION", font=f_mono, fill=(238, 240, 246))
    audiences = [
        ("High-Intent Lookalikes (1%)", 45, (181, 95, 230)),
        ("Retargeting / Landing Visitors", 30, (0, 240, 255)),
        ("B2B Decision Makers (Meta/LI)", 25, (114, 170, 255)),
    ]
    for idx, (aname, pct, acol) in enumerate(audiences):
        by = ry + 80 + idx * 95
        draw.text((rx + 24, by), aname, font=f_label, fill=(185, 190, 207))
        draw.text((rx + rw - 60, by), f"{pct}%", font=f_mono, fill=(238, 240, 246))
        draw.rounded_rectangle([rx + 24, by + 24, rx + rw - 24, by + 40], radius=8, fill=(30, 25, 45))
        bw = int((rw - 48) * (pct / 100.0))
        draw.rounded_rectangle([rx + 24, by + 24, rx + 24 + bw, by + 40], radius=8, fill=acol)
        
    save_dual_formats(img, "digital-advertising")

# -------------------------------------------------------------
# 4. SOCIAL CONTENT & CREATOR STUDIO
# -------------------------------------------------------------
def generate_social_content():
    w, h = 1376, 768
    base = create_base_canvas(w, h, [
        (int(w * 0.3), int(h * 0.3), 600, (230, 95, 181), 0.7), # Magenta
        (int(w * 0.8), int(h * 0.8), 650, (0, 240, 255), 0.5),  # Cyan
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 48, 48, w - 96, h - 96, bg_alpha=0.55, border_color=(230, 95, 181, 90), radius=20)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    
    draw.ellipse([80, 78, 92, 90], fill=(230, 95, 181))
    draw.text((106, 75), "SOCIAL MEDIA STRATEGY & CONTENT LAB", font=f_title, fill=(238, 240, 246))
    draw.text((560, 78), "/ CROSS-PLATFORM COMMUNITY GROWTH", font=f_mono, fill=(230, 95, 181))
    
    # 3 Smartphone Reels / Posts Mockup Cards
    card_w = (w - 96 - 80 - 60) // 3
    for i, (platform, metric, growth, color) in enumerate([
        ("Instagram Reels & Carousels", "1.42M Reach", "+84% Organic Views", (230, 95, 181)),
        ("LinkedIn Thought Leadership", "38.5K Impressions", "+142% Engagements", (114, 170, 255)),
        ("YouTube Shorts & Video", "620K Views", "82% Completion Rate", (0, 240, 255))
    ]):
        cx = 80 + i * (card_w + 30)
        cy = 130
        img = draw_glass_card(img, cx, cy, card_w, 480, bg_alpha=0.45, border_color=(color[0], color[1], color[2], 90), radius=18)
        d = ImageDraw.Draw(img)
        d.text((cx + 24, cy + 24), platform, font=get_font(15, bold=True), fill=(238, 240, 246))
        d.text((cx + 24, cy + 54), metric, font=get_font(28, bold=True), fill=(246, 240, 238))
        d.text((cx + 24, cy + 95), growth, font=get_font(13, bold=False), fill=color)
        
        # Inner simulated content card
        d.rounded_rectangle([cx + 20, cy + 130, cx + card_w - 20, cy + 440], radius=14, fill=(18, 22, 34), outline=(40, 50, 75))
        # Simulated wave / media graphic
        d.ellipse([cx + card_w // 2 - 30, cy + 240, cx + card_w // 2 + 30, cy + 300], fill=(color[0], color[1], color[2], 80), outline=color)
        d.polygon([
            (cx + card_w // 2 - 8, cy + 258),
            (cx + card_w // 2 + 12, cy + 270),
            (cx + card_w // 2 - 8, cy + 282)
        ], fill=(255, 255, 255))
        d.text((cx + 35, cy + 380), "EDITORIAL CALENDAR VERIFIED", font=get_font(11, bold=True), fill=(185, 190, 207))
        d.text((cx + 35, cy + 405), "Publishing: Scheduled 3x / week", font=get_font(11, bold=False), fill=(110, 230, 90))
        
    save_dual_formats(img, "social-content")

# -------------------------------------------------------------
# 5. BRANDING & DIGITAL IDENTITY
# -------------------------------------------------------------
def generate_digital_branding():
    w, h = 1376, 768
    base = create_base_canvas(w, h, [
        (int(w * 0.2), int(h * 0.3), 600, (142, 66, 23), 0.8),
        (int(w * 0.8), int(h * 0.6), 600, (114, 170, 255), 0.6),
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 48, 48, w - 96, h - 96, bg_alpha=0.55, border_color=(114, 170, 255, 90), radius=20)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    
    draw.ellipse([80, 78, 92, 90], fill=(114, 170, 255))
    draw.text((106, 75), "BRANDING & DIGITAL IDENTITY DESIGN SYSTEM", font=f_title, fill=(238, 240, 246))
    draw.text((620, 78), "/ BRAND TOKENS & DESIGN GUIDELINES", font=f_mono, fill=(114, 170, 255))
    
    # Left: Brand Logo Geometry & Mark Display
    lx, ly, lw, lh = 80, 130, 580, 530
    img = draw_glass_card(img, lx, ly, lw, lh, bg_alpha=0.45, border_color=(114, 170, 255, 70), radius=18)
    
    # Right: Color Palette & Typography Tokens
    rx, ry, rw, rh = 680, 130, 615, 530
    img = draw_glass_card(img, rx, ry, rw, rh, bg_alpha=0.45, border_color=(181, 95, 230, 70), radius=18)
    
    # Paste actual transparent logo if available
    logo_path = "public/brand/jio-marketing-logo-transparent.png"
    if os.path.exists(logo_path):
        logo_im = Image.open(logo_path).convert("RGBA")
        logo_im.thumbnail((440, 220))
        img.paste(logo_im, (lx + (lw - logo_im.size[0]) // 2, ly + 80), logo_im)
        
    draw = ImageDraw.Draw(img)
    draw.text((lx + 30, ly + 25), "CORE IDENTITY & GEOMETRIC MARK", font=f_mono, fill=(238, 240, 246))
    draw.text((lx + 30, ly + 360), "Visual Balance: Golden Ratio Grid Alignment", font=get_font(13, bold=False), fill=(185, 190, 207))
    draw.text((lx + 30, ly + 390), "Scalability: Retina 4K & Mobile Micro-Icon Compatible", font=get_font(13, bold=False), fill=(110, 230, 90))
    draw.text((lx + 30, ly + 420), "Primary Atmosphere: Deep Obsidian Dark Mode", font=get_font(13, bold=False), fill=(0, 240, 255))
    
    # Color Tokens in Right Panel
    draw.text((rx + 30, ry + 25), "SYSTEM COLOR TOKENS", font=f_mono, fill=(238, 240, 246))
    swatches = [
        ("Background Dark", "#080A11", (8, 10, 17)),
        ("Cobalt Blue", "#17428E", (23, 66, 142)),
        ("Electric Violet", "#6E2691", (110, 38, 145)),
        ("Luminous Accent", "#7299FF", (114, 153, 255)),
        ("Neon Cyan", "#00F0FF", (0, 240, 255)),
    ]
    sw_w = (rw - 60 - 40) // 5
    for idx, (sname, hex_code, sc) in enumerate(swatches):
        sx = rx + 30 + idx * (sw_w + 10)
        sy = ry + 65
        draw.rounded_rectangle([sx, sy, sx + sw_w, sy + 75], radius=10, fill=sc, outline=(255, 255, 255, 40))
        draw.text((sx, sy + 85), hex_code, font=get_font(12, bold=True), fill=(238, 240, 246))
        draw.text((sx, sy + 102), sname, font=get_font(10, bold=False), fill=(185, 190, 207))
        
    # Typography hierarchy
    draw.text((rx + 30, ry + 210), "TYPOGRAPHY HIERARCHY", font=f_mono, fill=(238, 240, 246))
    draw.text((rx + 30, ry + 245), "Reach the right audience.", font=get_font(32, bold=True), fill=(246, 240, 238))
    draw.text((rx + 30, ry + 295), "Display Sans / Onest 500 — Clean, high-impact headline hierarchy", font=get_font(13, bold=False), fill=(185, 190, 207))
    draw.text((rx + 30, ry + 335), "Dependable digital marketing services built around your business goals.", font=get_font(16, bold=False), fill=(114, 170, 255))
    draw.text((rx + 30, ry + 365), "Body Sans / System Stack — Flawless legibility across all platforms", font=get_font(13, bold=False), fill=(185, 190, 207))
    
    # UI Component Button Mockup
    draw.rounded_rectangle([rx + 30, ry + 420, rx + 240, ry + 470], radius=25, fill=(255, 255, 255))
    draw.text((rx + 55, ry + 435), "Start a conversation ↗", font=get_font(13, bold=True), fill=(40, 40, 45))
    
    draw.rounded_rectangle([rx + 260, ry + 420, rx + 450, ry + 470], radius=25, outline=(114, 170, 255), width=2)
    draw.text((rx + 285, ry + 435), "Explore Services ↓", font=get_font(13, bold=True), fill=(238, 240, 246))
    
    save_dual_formats(img, "digital-branding")

# -------------------------------------------------------------
# 6. STRATEGIC DISCOVERY & AUDIT DESK
# -------------------------------------------------------------
def generate_strategy_desk():
    w, h = 1280, 720
    base = create_base_canvas(w, h, [
        (int(w * 0.5), int(h * 0.3), 600, (142, 66, 23), 0.7),
        (int(w * 0.8), int(h * 0.8), 500, (145, 38, 110), 0.5),
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 40, 40, w - 80, h - 80, bg_alpha=0.55, border_color=(114, 170, 255, 80), radius=18)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    
    draw.ellipse([70, 68, 82, 80], fill=(0, 240, 255))
    draw.text((96, 65), "STAGE 01: STRATEGIC DISCOVERY & AUDIT BLUEPRINT", font=f_title, fill=(238, 240, 246))
    draw.text((620, 68), "/ CAMPAIGN FOUNDATION", font=f_mono, fill=(0, 240, 255))
    
    # 4 Blueprint Milestones
    m_w = (w - 80 - 60 - 60) // 4
    milestones = [
        ("01 / Discovery & Audit", "Digital presence baseline, competitive analysis, and current channel audit.", (0, 240, 255)),
        ("02 / Audience & Intent", "Search intent clustering, target customer personas, and buyer pathways.", (114, 170, 255)),
        ("03 / Strategic Roadmap", "Channel prioritization, editorial calendars, and budget allocation models.", (181, 95, 230)),
        ("04 / Agreed KPI Model", "Conversion tracking, ROAS targets, and weekly review metrics.", (110, 230, 90)),
    ]
    for i, (m_title, m_desc, m_col) in enumerate(milestones):
        mx = 70 + i * (m_w + 20)
        my = 120
        img = draw_glass_card(img, mx, my, m_w, 480, bg_alpha=0.4, border_color=(m_col[0], m_col[1], m_col[2], 80), radius=16)
        d = ImageDraw.Draw(img)
        d.text((mx + 20, my + 24), m_title, font=get_font(16, bold=True), fill=m_col)
        d.text((mx + 20, my + 60), m_desc, font=get_font(13, bold=False), fill=(185, 190, 207))
        
        # Inner blueprint graphic
        d.rounded_rectangle([mx + 18, my + 150, mx + m_w - 18, my + 440], radius=12, fill=(20, 26, 40), outline=(50, 65, 95))
        d.text((mx + 30, my + 175), f"STAGE 0{i+1} DELIVERABLE", font=get_font(11, bold=True), fill=(238, 240, 246))
        d.line([mx + 30, my + 200, mx + m_w - 30, my + 200], fill=(45, 60, 90), width=1)
        
        # Checkpoints
        d.text((mx + 30, my + 225), "✓ Full Channel Audit", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((mx + 30, my + 265), "✓ Intent Mapping", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((mx + 30, my + 305), "✓ Resource Allocation", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((mx + 30, my + 345), "✓ Verified Brief File", font=get_font(12, bold=False), fill=(110, 230, 90))
        
    save_dual_formats(img, "desk")

# -------------------------------------------------------------
# 7. CREATOR STUDIO & INFLUENCERS
# -------------------------------------------------------------
def generate_creator_studio():
    w, h = 1376, 768
    base = create_base_canvas(w, h, [
        (int(w * 0.3), int(h * 0.4), 650, (230, 95, 181), 0.75),
        (int(w * 0.7), int(h * 0.6), 600, (0, 240, 255), 0.65),
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 48, 48, w - 96, h - 96, bg_alpha=0.55, border_color=(230, 95, 181, 90), radius=20)
    
    draw = ImageDraw.Draw(img)
    f_title = get_font(20, bold=True)
    f_mono = get_font(13, bold=True)
    
    draw.ellipse([80, 78, 92, 90], fill=(230, 95, 181))
    draw.text((106, 75), "INFLUENCER & CREATOR COLLABORATION NETWORK", font=f_title, fill=(238, 240, 246))
    draw.text((620, 78), "/ CREATOR PARTNERSHIPS & CAMPAIGNS", font=f_mono, fill=(230, 95, 181))
    
    # 3 Creator Talent Cards
    tw = (w - 96 - 80 - 40) // 3
    creators = [
        ("Tech & B2B Creator Roster", "Tier 1: 450K Reach", "Engagement Rate: 6.8%", "ROAS: 4.6x", (0, 240, 255)),
        ("Creative Design & Visuals", "Tier 1: 320K Reach", "Engagement Rate: 8.4%", "ROAS: 5.2x", (230, 95, 181)),
        ("Founder Stories & Podcasts", "Tier 2: 180K Reach", "Engagement Rate: 9.1%", "ROAS: 4.9x", (114, 170, 255)),
    ]
    for i, (cname, rch, er, roas, ccol) in enumerate(creators):
        cx = 80 + i * (tw + 20)
        cy = 130
        img = draw_glass_card(img, cx, cy, tw, 480, bg_alpha=0.45, border_color=(ccol[0], ccol[1], ccol[2], 80), radius=18)
        d = ImageDraw.Draw(img)
        d.text((cx + 24, cy + 24), cname, font=get_font(16, bold=True), fill=(238, 240, 246))
        d.text((cx + 24, cy + 54), rch, font=get_font(24, bold=True), fill=ccol)
        d.text((cx + 24, cy + 90), er, font=get_font(13, bold=False), fill=(185, 190, 207))
        d.text((cx + 24, cy + 115), roas, font=get_font(13, bold=True), fill=(110, 230, 90))
        
        # Production Studio Mockup Box
        d.rounded_rectangle([cx + 20, cy + 155, cx + tw - 20, cy + 440], radius=14, fill=(22, 20, 36), outline=(55, 45, 80))
        d.text((cx + 35, cy + 180), "COLLABORATION BRIEF WORKFLOW", font=get_font(11, bold=True), fill=(238, 240, 246))
        d.text((cx + 35, cy + 220), "✓ Creator Shortlisting & Vetting", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((cx + 35, cy + 260), "✓ Custom Creative Brief Delivery", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((cx + 35, cy + 300), "✓ Full Video Review & Revisions", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((cx + 35, cy + 340), "✓ FTC Disclosure & Compliance", font=get_font(12, bold=False), fill=(185, 190, 207))
        d.text((cx + 35, cy + 380), "✓ Multi-Platform Cross-Publishing", font=get_font(12, bold=False), fill=ccol)
        
    save_dual_formats(img, "creator-studio")

# -------------------------------------------------------------
# 8. HERO VISUAL / ATMOSPHERIC CANVAS
# -------------------------------------------------------------
def generate_hero():
    w, h = 1280, 720
    base = create_base_canvas(w, h, [
        (int(w * 0.15), int(h * 0.35), 650, (142, 66, 23), 0.85),
        (int(w * 0.85), int(h * 0.65), 650, (145, 38, 110), 0.75),
        (int(w * 0.5), int(h * 0.9), 500, (0, 240, 255), 0.4),
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    
    # Draw sweeping fluid light curves
    cv_im = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    
    for i in range(12):
        t = i / 12.0
        y_offset = int(math.sin(t * math.pi) * 80)
        pts = [
            (0, int(h * 0.7) + y_offset),
            (int(w * 0.3), int(h * 0.5) - y_offset),
            (int(w * 0.6), int(h * 0.4) + y_offset),
            (w, int(h * 0.2) - y_offset)
        ]
        poly = np.array(pts, np.int32)
        cv2.polylines(cv_im, [poly], False, (140 + int(i * 9), 80 + int(i * 12), 30), 2 + i // 4, cv2.LINE_AA)
        
    img = Image.fromarray(cv2.cvtColor(cv_im, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(img)
    draw.text((w // 2 - 150, h - 50), "JIO MARKETING — DIGITAL GROWTH", font=get_font(12, bold=True), fill=(114, 170, 255, 140))
    save_dual_formats(img, "hero")

# -------------------------------------------------------------
# 9. PORTRAIT / CREATIVE LEADERSHIP
# -------------------------------------------------------------
def generate_portrait():
    w, h = 864, 1152
    base = create_base_canvas(w, h, [
        (int(w * 0.5), int(h * 0.4), 600, (142, 66, 23), 0.7),
        (int(w * 0.5), int(h * 0.8), 500, (145, 38, 110), 0.6),
    ])
    img = Image.fromarray(cv2.cvtColor(base, cv2.COLOR_BGR2RGB))
    img = draw_glass_card(img, 40, 40, w - 80, h - 80, bg_alpha=0.55, border_color=(114, 170, 255, 90), radius=24)
    
    logo_path = "public/brand/jio-marketing-logo-transparent.png"
    if os.path.exists(logo_path):
        logo_im = Image.open(logo_path).convert("RGBA")
        logo_im.thumbnail((480, 240))
        img.paste(logo_im, (w // 2 - logo_im.size[0] // 2, 140), logo_im)
        
    draw = ImageDraw.Draw(img)
    f_lead = get_font(36, bold=True)
    f_sub = get_font(18, bold=False)
    f_mono = get_font(13, bold=True)
    
    draw.text((80, 440), "STRATEGY · VISIBILITY · GROWTH", font=f_mono, fill=(0, 240, 255))
    draw.text((80, 480), "Creative campaigns for\nthe people you want to reach.", font=f_lead, fill=(246, 240, 238))
    draw.text((80, 600), "We bring content, creator partnerships, and paid\nmedia together to help your business build brand\nauthority and scale with confidence.", font=f_sub, fill=(185, 190, 207))
    
    # 3 Core Pillars in Portrait
    pillars = [
        ("01 / Targeted Organic Search", "Search intent analysis & on-page technical health"),
        ("02 / Multi-Channel Paid Campaigns", "Data-driven Meta & Google Ads optimization"),
        ("03 / Cohesive Brand Storytelling", "High-conversion creative content & reels"),
    ]
    for idx, (p_title, p_desc) in enumerate(pillars):
        py = 740 + idx * 105
        draw.rounded_rectangle([80, py, w - 80, py + 85], radius=14, fill=(20, 26, 42), outline=(50, 65, 100))
        draw.text((105, py + 18), p_title, font=get_font(16, bold=True), fill=(114, 170, 255))
        draw.text((105, py + 48), p_desc, font=get_font(13, bold=False), fill=(185, 190, 207))
        
    save_dual_formats(img, "portrait")

if __name__ == "__main__":
    print("Generating all 9 bespoke assets...")
    generate_marketing_dashboard()
    generate_seo_website()
    generate_digital_advertising()
    generate_social_content()
    generate_digital_branding()
    generate_strategy_desk()
    generate_creator_studio()
    generate_hero()
    generate_portrait()
    print("All assets successfully generated!")
