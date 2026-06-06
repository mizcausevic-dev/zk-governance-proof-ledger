$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path "screenshots" | Out-Null
@'
from PIL import Image, ImageDraw, ImageFont
W,H=1280,720
bg=(5,8,18); panel=(13,23,39); text=(244,241,234); muted=(168,179,199); cyan=(37,215,239); green=(88,240,179); pink=(255,114,182); violet=(157,140,255)
try:
    title=ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 52)
    body=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 25)
    small=ImageFont.truetype('C:/Windows/Fonts/consolab.ttf', 18)
    huge=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 50)
except Exception:
    title=body=small=huge=ImageFont.load_default()
im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
d.rounded_rectangle([48,48,1232,672], radius=28, fill=panel, outline=violet, width=2)
d.text((96,112),'ZK Governance Proof Ledger',font=small,fill=green)
d.text((96,188),'Governance proofs become useful',font=title,fill=text)
d.text((96,254),'before secrets become public.',font=title,fill=text)
d.text((96,344),'Policy claims, signer coverage, freshness, disclosure gaps,',font=body,fill=muted)
d.text((96,384),'and constraint failures resolve into one proof posture.',font=body,fill=muted)
for i,(label,val) in enumerate([('AGGREGATE RISK','57.0'),('REFRESH PROOFS','1'),('PROOFS TRACKED','3'),('TOP PROOF','model eval')]):
    x=96+i*272
    d.rounded_rectangle([x,486,x+240,600],radius=18,fill=(16,28,48),outline=(40,48,66),width=1)
    d.text((x+20,526),label,font=small,fill=muted)
    d.text((x+20,562),val,font=huge if i < 3 else small,fill=text)
im.save('screenshots/01-overview-proof.png')

def card(draw, xy, size, outline, label, heading, lines, metric):
    x,y=xy; w,h=size
    draw.rounded_rectangle([x,y,x+w,y+h], radius=22, fill=panel, outline=outline, width=2)
    draw.text((x+28,y+34), label, font=small, fill=cyan)
    yy=y+82
    for line in heading:
        draw.text((x+28, yy), line, font=body, fill=text)
        yy += 34
    yy += 18
    for line in lines:
        draw.text((x+28, yy), line, font=body, fill=muted)
        yy += 31
    draw.text((x+28, y+h-86), metric, font=huge, fill=text)
im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
d.text((64,70),'Proof lane evidence',font=title,fill=text)
card(d,(64,150),(360,430),pink,'REFRESH',['model eval','attestation'],['Raw prompts stay private','while readiness claims','remain board-readable.'],'100.0')
card(d,(464,150),(360,430),violet,'WATCH',['subprocessor','boundary'],['Boundary coverage is','summarized without','publishing exhibits.'],'44.3')
card(d,(864,150),(360,430),green,'ATTESTED',['policy bundle','disclosure'],['Signer and disclosure','coverage remain ready','for reuse.'],'26.6')
im.save('screenshots/02-ledger-proof.png')
'@ | python -
