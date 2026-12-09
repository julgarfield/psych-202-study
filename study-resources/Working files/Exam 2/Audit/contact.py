from PIL import Image,ImageOps,ImageDraw
from pathlib import Path
import json
out=Path('work/course-audit')
for p in out.glob('*.pptx.json'):
 d=json.loads(p.read_text());ims={}
 for s in d:
  for im in s['relationships']:
   if im['type']=='image':ims.setdefault(im['file'],[]).append(s['slide'])
 entries=list(ims.items())
 for page in range(0,len(entries),12):
  subset=entries[page:page+12];canvas=Image.new('RGB',(1200,280*((len(subset)+2)//3)), 'white');dr=ImageDraw.Draw(canvas)
  for i,(path,slides) in enumerate(subset):
   im=Image.open(path).convert('RGB');im.thumbnail((390,245));x=(i%3)*400;y=(i//3)*280;canvas.paste(im,(x+(400-im.width)//2,y+25));dr.text((x+5,y+4),Path(path).stem.split('-image')[-1]+' | slides '+','.join(map(str,slides)),fill='black')
  name=p.stem.replace('.pptx','')+f'-contact{page//12}.jpg';canvas.save(out/name)
  print(out/name)
