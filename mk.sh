set -e
cd /home/claude/ftw/src; python3 genphotos.py; cat exos.js modeles.js photos.js prog0.js food.js gestes.js recettes.js imgs.js > data.js; python3 patch10.py; python3 patch11.py; python3 patch12.py; python3 patch13.py; python3 patch14.py; python3 patch15.py; python3 patch16.py; cd ..; python3 build.py; python3 buildgh.py; cp /home/claude/haitame08.github.io/README.md /tmp/README.old
