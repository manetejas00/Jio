import os
import urllib.request
from PIL import Image, ImageEnhance, ImageFilter

def process_and_save(url, target_w, target_h, out_base_path, contrast=1.06, sharpness=1.15):
    os.makedirs(os.path.dirname(out_base_path), exist_ok=True)
    
    print(f"Fetching: {url}")
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'})
    with urllib.request.urlopen(req, timeout=15) as resp:
        img = Image.open(resp).convert('RGB')
    
    # Calculate smart center crop
    target_ratio = target_w / target_h
    img_ratio = img.width / img.height
    
    if img_ratio > target_ratio:
        crop_w = int(img.height * target_ratio)
        left = (img.width - crop_w) // 2
        img = img.crop((left, 0, left + crop_w, img.height))
    else:
        crop_h = int(img.width / target_ratio)
        top = (img.height - crop_h) // 2
        img = img.crop((0, top, img.width, top + crop_h))
        
    img = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    
    # Apply commercial studio mastering: contrast & unsharp mask
    if contrast != 1.0:
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(contrast)
        
    if sharpness > 1.0:
        # Professional unsharp mask for tack-sharp commercial clarity
        img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=int(sharpness * 100), threshold=3))
        
    jpg_path = f"{out_base_path}.jpg"
    webp_path = f"{out_base_path}.webp"
    
    # Save optimized JPEG (q=90)
    img.save(jpg_path, "JPEG", quality=90, optimize=True, progressive=True)
    # Save modern WebP (q=88)
    img.save(webp_path, "WEBP", quality=88, method=6)
    
    jpg_kb = os.path.getsize(jpg_path) // 1024
    webp_kb = os.path.getsize(webp_path) // 1024
    print(f"Saved: {out_base_path} [{target_w}x{target_h}] -> JPG: {jpg_kb}KB, WebP: {webp_kb}KB")

# Asset Manifest
MANIFEST = [
    # -------------------------------------------------------------
    # 1. ABOUT US PAGE
    # -------------------------------------------------------------
    {
        "url": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=2000&q=90",
        "w": 1920, "h": 1080, # 16:9
        "path": "public/images/about/agency-studio-strategy"
    },
    
    # -------------------------------------------------------------
    # 2. SERVICES SHOWCASE (4:3)
    # -------------------------------------------------------------
    {
        "url": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/services/seo-search-architecture"
    },
    {
        "url": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/services/social-media-production"
    },
    {
        "url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/services/digital-advertising-campaigns"
    },
    {
        "url": "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/services/content-creative-editorial"
    },
    {
        "url": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/services/website-conversion-optimization"
    },
    {
        "url": "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/services/branding-visual-identity"
    },

    # -------------------------------------------------------------
    # 3. PROCESS METHODOLOGY STAGES (4:3)
    # -------------------------------------------------------------
    {
        "url": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/process/stage-01-discovery-audit"
    },
    {
        "url": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/process/stage-02-strategy-roadmap"
    },
    {
        "url": "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/process/stage-03-creative-launch"
    },
    {
        "url": "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/process/stage-04-review-optimization"
    },

    # -------------------------------------------------------------
    # 4. MARKETING CONCEPTS / PORTFOLIO STUDIES (4:3)
    # -------------------------------------------------------------
    {
        "url": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/concepts/concept-digital-experience"
    },
    {
        "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/concepts/concept-search-visibility"
    },
    {
        "url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/concepts/concept-targeted-advertising"
    },
    {
        "url": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=90",
        "w": 1440, "h": 1080, # 4:3
        "path": "public/images/concepts/concept-social-framework"
    },

    # -------------------------------------------------------------
    # 5. DETAIL PAGE CASE STUDY GALLERIES (16:10)
    # -------------------------------------------------------------
    # Website Marketing Secondary
    {
        "url": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/website-mobile-ux"
    },
    {
        "url": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/website-landing-page"
    },
    # SEO Secondary
    {
        "url": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/seo-crawl-architecture"
    },
    {
        "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/seo-keyword-intelligence"
    },
    # Advertising Secondary
    {
        "url": "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/ads-creative-testing"
    },
    {
        "url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/ads-conversion-funnel"
    },
    # Social Media Secondary
    {
        "url": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/social-editorial-grid"
    },
    {
        "url": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1800&q=90",
        "w": 1600, "h": 1000, # 16:10
        "path": "public/images/detail/social-creator-production"
    },

    # -------------------------------------------------------------
    # 6. BACKWARD COMPATIBLE FALLBACKS IN public/detail/
    # -------------------------------------------------------------
    {
        "url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90",
        "w": 1376, "h": 768,
        "path": "public/detail/marketing-dashboard"
    },
    {
        "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=90",
        "w": 1376, "h": 768,
        "path": "public/detail/seo-website"
    },
    {
        "url": "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1800&q=90",
        "w": 1376, "h": 768,
        "path": "public/detail/digital-advertising"
    },
    {
        "url": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1800&q=90",
        "w": 1376, "h": 768,
        "path": "public/detail/social-content"
    },
    {
        "url": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=90",
        "w": 1280, "h": 720,
        "path": "public/detail/desk"
    },
    {
        "url": "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1800&q=90",
        "w": 1376, "h": 768,
        "path": "public/detail/digital-branding"
    },
    {
        "url": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1800&q=90",
        "w": 1376, "h": 768,
        "path": "public/detail/creator-studio"
    },
    {
        "url": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=90",
        "w": 1280, "h": 720,
        "path": "public/detail/hero"
    },
    {
        "url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1800&q=90",
        "w": 864, "h": 1152,
        "path": "public/detail/portrait"
    },
]

if __name__ == "__main__":
    print(f"Starting processing of {len(MANIFEST)} premium visual assets...")
    for idx, item in enumerate(MANIFEST, 1):
        print(f"\n--- [{idx}/{len(MANIFEST)}] {item['path']} ---")
        try:
            process_and_save(item['url'], item['w'], item['h'], item['path'])
        except Exception as e:
            print(f"Error processing {item['path']}: {e}")
    print("\nAll visual assets successfully generated and mastered!")
