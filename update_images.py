import re
import json

# Read the locations.ts file
with open('src/data/locations.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# List of image mappings (location order with their image indices)
image_mappings = [
    (1, 2, 3),      # ho-chi-minh-mausoleum
    (4, 5, 6),      # ba-dinh-square
    (7, 8, 9),      # presidential-palace
    (10, 11, 12),   # one-pillar-pagoda
    (13, 14, 15),   # thang-long-citadel
    (16, 17, 18),   # hanoi-flag-tower
    (19, 20, 21),   # quan-thanh-temple
    (22, 23, 24),   # voi-phuc-temple
    (25, 26, 27),   # thuy-trung-tien-temple
    (28, 29, 30),   # ngoc-ha-flower-village
    (31, 32, 33),   # huu-tiep-lake
    (34, 35, 36),   # ho-chi-minh-museum
    (37, 38, 39),   # vietnam-fine-arts-museum
    (40, 41, 42),   # b52-victory-museum
    (43, 44, 45),   # hang-dau-water-tower
    (46, 47, 48),   # vietnam-ethnology-museum
    (49, 50, 51),   # lang-vong
    (52, 53, 54),   # ba-hai-nha-house
    (55, 56, 57),   # chua-ha
    (58, 59, 60),   # chua-cot
    (61, 62, 63),   # vietnam-natural-museum
    (64, 65, 66),   # van-mieu-quoc-tu-giam
    (67, 68, 69),   # go-dong-da-park
    (70, 71, 72),   # chua-lang
    (73, 74, 75),   # chua-boc
    (76, 77, 78),   # air-defense-air-force-museum
    (79, 80, 81),   # van-phuc-silk-village
    (82, 83, 84),   # an-dinh-communal-house
    (85, 86, 87),   # ho-chi-minh-van-phuc-relic
    (88, 89, 90),   # ho-chi-minh-trail-museum
    (91, 92, 93),   # vietnamese-womens-museum
    (94, 95, 96),   # ho-chi-minh-memorial-house-ham-long
    (97, 98, 99),   # viet-xo-friendship-cultural-palace
    (100, 101, 102), # hai-ba-trung-temple-pagoda-communal-complex
    (103, 104, 105), # hoan-kiem-lake-turtle-tower
    (106, 107, 108), # ngoc-son-temple-the-huc-bridge
    (109, 110, 111), # hoa-lo-prison
    (112, 113, 114), # hanoi-opera-house
    (115, 116, 117), # hanoi-st-joseph-cathedral
    (118, 119, 120), # o-quan-chuong-gate
    (121, 122, 123), # vietnam-national-history-museum
    (124, 125, 126), # thang-long-water-puppet-theatre
    (127, 128, 129), # hoan-kiem-weekend-pedestrian-zone
    (130, 131, 132), # dong-xuan-market
    (133, 134, 135), # quan-su-pagoda
    (136, 137, 138), # bach-ma-temple
    (139, 140, 141), # hoang-van-thu-memorial-site
    (142, 143, 144), # dinh-cong-goldsmith-village
    (145, 146, 147), # mai-dong-ancient-village
    (148, 149, 150), # cau-voi-relic
    (151, 152, 153), # yen-duyen-communal-house
]

# Pattern to find location objects (using a simpler approach)
# We'll split by "{ " followed by id patterns and rejoin

locations = re.split(r'(?=\n  \{\n    id:)', content)

updated_locations = []
for i, loc in enumerate(locations):
    if not loc.strip().startswith('{'):
        updated_locations.append(loc)
        continue
    
    # Check if this location already has images field
    if 'images:' in loc:
        updated_locations.append(loc)
        continue
    
    # Find the position to insert the images array
    # Look for the pattern: hours: "..." (or fee/details) and insert before details
    
    # Pattern to match the end of hours/fee field
    if i > 0 and i <= len(image_mappings):
        img1, img2, img3 = image_mappings[i-1]
        images_line = f'    images: ["/assets/MapsHanoi-Vy/{img1}.jpg", "/assets/MapsHanoi-Vy/{img2}.jpg", "/assets/MapsHanoi-Vy/{img3}.jpg"],'
        
        # Find where to insert - before the details line
        if 'details:' in loc:
            loc = loc.replace('    details:', f'{images_line}\n    details:', 1)
        else:
            # If no details, add before the closing brace
            loc = loc.rstrip()
            if loc.endswith(','):
                loc = loc[:-1] + f',\n{images_line}\n  }}'
            else:
                loc = loc + f',\n{images_line}'
    
    updated_locations.append(loc)

# Join back
updated_content = '(?=\n  {\n    id:)'.join(updated_locations)

# Write back
with open('src/data/locations.ts', 'w', encoding='utf-8') as f:
    f.write(updated_content)

print("Updated locations.ts with images!")
