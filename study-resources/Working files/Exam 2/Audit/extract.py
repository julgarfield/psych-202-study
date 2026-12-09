from pathlib import Path
import zipfile,xml.etree.ElementTree as E,json,re,posixpath,hashlib
out=Path('work/course-audit'); ns={'a':'http://schemas.openxmlformats.org/drawingml/2006/main','p':'http://schemas.openxmlformats.org/presentationml/2006/main','r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
with zipfile.ZipFile('/Users/juliangarfield/Downloads/course_files_export (2).zip') as archive:
 for name in archive.namelist():
  if not name.lower().endswith(('.pptx','.docx')):continue
  data=archive.read(name);(out/name).write_bytes(data)
  with zipfile.ZipFile(out/name) as z:
   if name.endswith('.pptx'):
    slides=[]
    for path in sorted([x for x in z.namelist() if re.match(r'ppt/slides/slide\d+\.xml$',x)],key=lambda x:int(re.search(r'(\d+)\.xml',x).group(1))):
     idx=int(re.search(r'(\d+)\.xml',path).group(1));xml=E.fromstring(z.read(path));text=[''.join(p.itertext()) for p in []]
     text=[''.join(t.text or '' for t in p.findall('.//a:t',ns)) for p in xml.findall('.//a:p',ns)];text=[t for t in text if t.strip()]
     relpath='ppt/slides/_rels/'+posixpath.basename(path)+'.rels';rels=[]
     if relpath in z.namelist():
      for rel in E.fromstring(z.read(relpath)):
       target=rel.attrib['Target'];typ=rel.attrib['Type'].split('/')[-1]
       if rel.attrib.get('TargetMode')=='External':rels.append({'type':typ,'url':target})
       elif typ=='image':
        image=posixpath.normpath(posixpath.join('ppt/slides',target));raw=z.read(image);fn=name.split('.pptx')[0]+'-'+posixpath.basename(image);imdir=out/'media';imdir.mkdir(exist_ok=True);(imdir/fn).write_bytes(raw);rels.append({'type':'image','file':str(imdir/fn),'sha256':hashlib.sha256(raw).hexdigest()})
       elif typ=='notesSlide':
        note=E.fromstring(z.read(posixpath.normpath(posixpath.join('ppt/slides',target))));rels.append({'type':'notes','text':[''.join(t.text or '' for t in p.findall('.//a:t',ns)) for p in note.findall('.//a:p',ns)]})
     slides.append({'slide':idx,'text':text,'relationships':rels})
    (out/(name+'.json')).write_text(json.dumps(slides,ensure_ascii=False,indent=2))
    (out/(name+'.txt')).write_text('\n\n'.join('SLIDE '+str(s['slide'])+'\n'+'\n'.join(s['text'])+'\n'+json.dumps(s['relationships'],ensure_ascii=False) for s in slides))
    print(name,len(slides),'slides')
   else:
    x=E.fromstring(z.read('word/document.xml'));w={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    text=[''.join(t.text or '' for t in p.findall('.//w:t',w)) for p in x.findall('.//w:p',w)]
    rels=E.fromstring(z.read('word/_rels/document.xml.rels'));links=[r.attrib for r in rels if r.attrib.get('TargetMode')=='External']
    (out/(name+'.txt')).write_text('\n'.join(text)+'\nLINKS\n'+json.dumps(links,indent=2));print(name,len(text),'paragraphs')
