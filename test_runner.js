const fs = require('fs');

const html = fs.readFileSync('./index.html', 'utf8');
const js = fs.readFileSync('./js/app.js', 'utf8');

const elements = {};
function getElem(id) {
  if (!elements[id]) {
    elements[id] = {
      id: id,
      classList: { add: ()=>{}, remove: ()=>{}, contains: ()=>false },
      addEventListener: (evt, cb) => {},
      style: {},
      value: '',
      textContent: '',
      innerHTML: '',
      setAttribute: () => {},
      appendChild: () => {},
      selectedOptions: [{ textContent: 'Mock (07:30 AM)', dataset: { time: '07:30 AM' } }]
    };
  }
  return elements[id];
}

const mockDoc = {
  getElementById: (id) => {
    if (!html.includes('id="' + id + '"') && !html.includes("id='" + id + "'")) {
      console.log('MISSING ELEMENT ACCESSED:', id);
      return null;
    }
    return getElem(id);
  },
  createElement: (tag) => {
    return {
      className: '',
      innerHTML: '',
      addEventListener: () => {},
      appendChild: () => {},
      dataset: {}
    };
  },
  querySelectorAll: () => [],
  addEventListener: (evt, cb) => {
    if (evt === 'DOMContentLoaded') {
      try {
        cb();
        console.log('SUCCESS: DOMContentLoaded executed without error!');
      } catch (err) {
        console.error('ERROR in DOMContentLoaded:', err);
      }
    }
  }
};

const mockWindow = {
  innerWidth: 1024,
  addEventListener: () => {},
  document: mockDoc,
  lucide: { createIcons: () => console.log('lucide.createIcons called') }
};

global.document = mockDoc;
global.window = mockWindow;

require('./js/data.js');
require('./js/engine.js');

try {
  eval(js);
} catch (e) {
  console.error('ERROR evaluating js:', e);
}
