import os
p=open('page.html').read().replace('//@@CORE',open('core.js').read()).replace('//@@UI',open('ui.js').read())
os.makedirs('out',exist_ok=True); open('out/diagram-editor.html','w').write(p); print(len(p))
