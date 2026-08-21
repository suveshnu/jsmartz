const git = require('isomorphic-git');
const http = require('isomorphic-git/http/node');
const fs = require('fs');
const path = require('path');

const dir = path.resolve(__dirname, '..');
const remoteUrl = 'https://github.com/suveshnu/jsmartz.git';

async function main() {
  console.log('Project Directory:', dir);

  // 1. Initialize git repo if not exists
  const gitDir = path.join(dir, '.git');
  if (!fs.existsSync(gitDir)) {
    console.log('Initializing Git repository...');
    await git.init({ fs, dir, defaultBranch: 'main' });
  } else {
    console.log('Git repository already initialized.');
  }

  // 2. Set Remote Origin
  try {
    await git.addRemote({
      fs,
      dir,
      remote: 'origin',
      url: remoteUrl,
      force: true,
    });
    console.log('Remote origin set to:', remoteUrl);
  } catch (err) {
    console.log('Remote config:', err.message);
  }

  // 3. Stage all files (respecting .gitignore)
  console.log('Staging files...');
  const globby = async (currentDir, relPath = '') => {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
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
      if (entry.isDirectory()) {
        const sub = await globby(path.join(currentDir, entry.name), rel);
        files = files.concat(sub);
      } else {
        files.push(rel);
      }
    }
    return files;
  };

  const allFiles = await globby(dir);
  console.log(`Found ${allFiles.length} files to track.`);

  for (const filepath of allFiles) {
    try {
      await git.add({ fs, dir, filepath });
    } catch (e) {
      // Ignored file
    }
  }

  // 4. Commit
  console.log('Creating commit...');
  let sha;
  try {
    sha = await git.commit({
      fs,
      dir,
      message: 'J SMARTZ Menswear — Luxury Showroom Showcase & Lookbook Platform',
      author: {
        name: 'Suveshnu',
        email: 'suveshnu@jsmartz.com',
      },
    });
    console.log('Commit SHA:', sha);
  } catch (err) {
    console.log('Commit note:', err.message);
  }

  console.log('Repository prepared on branch: main');
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
