const fs = require('fs');
const path = require('path');

const token = process.argv[2] || process.env.GITHUB_TOKEN;
const owner = 'suveshnu';
const repo = 'jsmartz';
const branch = 'main';
const rootDir = path.resolve(__dirname, '..');

const headers = {
  Authorization: `token ${token}`,
  'User-Agent': 'JSmartz-Deployer',
  Accept: 'application/vnd.github.v3+json',
  'Content-Type': 'application/json',
};

async function api(endpoint, options = {}) {
  const url = `https://api.github.com/repos/${owner}/${repo}${endpoint}`;
  const res = await fetch(url, {
    headers,
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`GitHub API error on ${endpoint} (${res.status}): ${JSON.stringify(data)}`);
  }
  return data;
}

// Recursively find all tracked project files
function getFiles(dir, relPath = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const rel = relPath ? `${relPath}/${entry.name}` : entry.name;
    if (
      entry.name === '.git' ||
      entry.name === 'node_modules' ||
      entry.name === 'dist' ||
      entry.name === '.vite_cache' ||
      entry.name === '.cache'
    ) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(getFiles(fullPath, rel));
    } else {
      files.push({ relPath: rel.replace(/\\/g, '/'), fullPath });
    }
  }
  return files;
}

async function upload() {
  console.log(`\n🚀 Initializing GitHub upload for ${owner}/${repo} [branch: ${branch}]...\n`);

  // Step 0: Ensure repository is initialized with an initial commit if empty
  try {
    await api(`/git/ref/heads/${branch}`);
    console.log('Branch exists.');
  } catch (err) {
    console.log('Empty repository detected. Creating root commit...');
    const readmeContent = Buffer.from('# J SMARTZ Menswear\n\nLuxury Showroom Showcase & Lookbook Platform.\n').toString('base64');
    await api('/contents/README.md', {
      method: 'PUT',
      body: JSON.stringify({
        message: 'Initial commit',
        content: readmeContent,
        branch: branch,
      }),
    });
    console.log('Root commit created.');
  }

  const files = getFiles(rootDir);
  console.log(`Found ${files.length} project files to upload.\n`);

  // 1. Create blobs for each file
  const treeItems = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const buffer = fs.readFileSync(file.fullPath);
    const isBinary = file.relPath.endsWith('.png') || file.relPath.endsWith('.jpg') || file.relPath.endsWith('.ico');

    const content = isBinary ? buffer.toString('base64') : buffer.toString('utf8');
    const encoding = isBinary ? 'base64' : 'utf-8';

    process.stdout.write(`Uploading [${i + 1}/${files.length}] ${file.relPath} ... `);

    try {
      const blob = await api('/git/blobs', {
        method: 'POST',
        body: JSON.stringify({ content, encoding }),
      });

      treeItems.push({
        path: file.relPath,
        mode: '100644',
        type: 'blob',
        sha: blob.sha,
      });

      console.log('✓');
    } catch (err) {
      console.log('✗', err.message);
      throw err;
    }
  }

  // 2. Create Tree
  console.log('\nCreating Git Tree on GitHub...');
  const tree = await api('/git/trees', {
    method: 'POST',
    body: JSON.stringify({ tree: treeItems }),
  });
  console.log('Tree SHA:', tree.sha);

  // 3. Get Parent Commit SHA
  const refData = await api(`/git/ref/heads/${branch}`);
  const parentSha = refData.object.sha;
  console.log('Parent commit SHA:', parentSha);

  // 4. Create Commit
  console.log('Creating commit on GitHub...');
  const commitPayload = {
    message: 'J SMARTZ Menswear — Luxury Showroom Showcase & Lookbook Platform',
    tree: tree.sha,
    parents: [parentSha],
  };
  const commit = await api('/git/commits', {
    method: 'POST',
    body: JSON.stringify(commitPayload),
  });
  console.log('Commit SHA:', commit.sha);

  // 5. Update Ref
  console.log(`Updating ref refs/heads/${branch}...`);
  await api(`/git/refs/heads/${branch}`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commit.sha, force: true }),
  });

  console.log(`\n🎉 SUCCESS! All files have been pushed directly to:`);
  console.log(`🔗 https://github.com/${owner}/${repo}\n`);
}

upload().catch((err) => {
  console.error('\n❌ Upload error:', err);
  process.exit(1);
});
