// App State
let state = {
  jsonStr: '',
  rootName: 'RootObject',
  tsOutput: ''
};

// DOM Elements
const jsonInput = document.getElementById('json-input');
const jsonError = document.getElementById('json-error');
const inpRootName = document.getElementById('inp-root-name');
const codeOutput = document.getElementById('code-output');

const btnLoadSample = document.getElementById('btn-load-sample');
const btnClear = document.getElementById('btn-clear');
const btnCopy = document.getElementById('btn-copy');

const copyToast = document.getElementById('copy-toast');
const githubLink = document.getElementById('github-link');

// Set GitHub Link dynamically
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
  const parts = window.location.pathname.split('/');
  if (parts.length >= 2) {
    const repoName = parts[1];
    githubLink.href = `https://github.com/${window.location.hostname.split('.')[0]}/${repoName}`;
  }
}

// Sample JSON containing nesting arrays and objects
const SAMPLE_JSON = `{
  "id": 1024,
  "name": "Project Dashboard",
  "active": true,
  "owner": {
    "userId": 55,
    "email": "dev@collab.io",
    "settings": {
      "theme": "dark",
      "notifications": true
    }
  },
  "tags": ["dashboard", "visualizer", "typescript"],
  "tasks": [
    {
      "taskId": "T-101",
      "title": "Build UI modules",
      "status": "completed"
    },
    {
      "taskId": "T-102",
      "title": "Syntax check compiler",
      "status": "pending"
    }
  ]
}`;

// Initialize
initListeners();

function initListeners() {
  jsonInput.addEventListener('input', (e) => {
    state.jsonStr = e.target.value;
    compileJsonToTs();
  });

  inpRootName.addEventListener('input', (e) => {
    state.rootName = e.target.value.trim() || 'RootObject';
    compileJsonToTs();
  });

  btnLoadSample.addEventListener('click', () => {
    jsonInput.value = SAMPLE_JSON;
    state.jsonStr = SAMPLE_JSON;
    compileJsonToTs();
  });

  btnClear.addEventListener('click', () => {
    jsonInput.value = '';
    state.jsonStr = '';
    compileJsonToTs();
  });

  btnCopy.addEventListener('click', copyInterfacesCode);
}

// JSON Parser & TypeScript interfaces compiler
function compileJsonToTs() {
  jsonError.classList.add('hidden');
  
  if (!state.jsonStr.trim()) {
    codeOutput.textContent = 'Paste valid JSON on the left to generate TS definitions...';
    state.tsOutput = '';
    return;
  }
  
  try {
    const parsedObj = JSON.parse(state.jsonStr);
    
    if (typeof parsedObj !== 'object' || parsedObj === null) {
      throw new Error('Root JSON value must be an Object or Array.');
    }
    
    const interfacesArray = [];
    
    if (Array.isArray(parsedObj)) {
      // If root is array, compile items type
      if (parsedObj.length > 0 && typeof parsedObj[0] === 'object' && parsedObj[0] !== null) {
        parseObject(parsedObj[0], state.rootName, interfacesArray);
      } else {
        interfacesArray.push(`type ${state.rootName} = any[];`);
      }
    } else {
      parseObject(parsedObj, state.rootName, interfacesArray);
    }
    
    // Reverse array to output children definitions on top
    state.tsOutput = interfacesArray.reverse().join('\n\n');
    codeOutput.textContent = state.tsOutput;

  } catch (err) {
    jsonError.textContent = `Parse Error: ${err.message}`;
    jsonError.classList.remove('hidden');
    codeOutput.textContent = 'Invalid JSON: Check error logs...';
    state.tsOutput = '';
  }
}

// Recursive interface properties analyzer
function parseObject(obj, interfaceName, interfacesArray) {
  let fields = [];
  
  Object.keys(obj).forEach(key => {
    const val = obj[key];
    const typeStr = parseValue(val, key, interfaceName, interfacesArray);
    fields.push(`  ${key}: ${typeStr};`);
  });
  
  const interfaceStr = `export interface ${interfaceName} {\n${fields.join('\n')}\n}`;
  interfacesArray.push(interfaceStr);
}

// Parse child values types recursively
function parseValue(val, key, parentName, interfacesArray) {
  if (val === null) return 'any';
  
  const type = typeof val;
  
  if (type === 'string') return 'string';
  if (type === 'number') return 'number';
  if (type === 'boolean') return 'boolean';
  
  if (type === 'object') {
    const childInterfaceName = capitalize(parentName) + capitalize(key);
    
    if (Array.isArray(val)) {
      if (val.length === 0) return 'any[]';
      
      const itemType = typeof val[0];
      if (itemType === 'string') return 'string[]';
      if (itemType === 'number') return 'number[]';
      if (itemType === 'boolean') return 'boolean[]';
      
      if (itemType === 'object' && val[0] !== null) {
        // Compile sub-array object recursively
        parseObject(val[0], childInterfaceName, interfacesArray);
        return `${childInterfaceName}[]`;
      }
      return 'any[]';
    } else {
      // Compile nested object recursively
      parseObject(val, childInterfaceName, interfacesArray);
      return childInterfaceName;
    }
  }
  
  return 'any';
}

// Capitalize helper
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Copy Code
function copyInterfacesCode() {
  if (state.tsOutput) {
    navigator.clipboard.writeText(state.tsOutput).then(() => {
      copyToast.classList.add('show');
      setTimeout(() => {
        copyToast.classList.remove('show');
      }, 2500);
    });
  }
}
