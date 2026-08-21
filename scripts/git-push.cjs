const git = require('isomorphic-git');
const http = require('isomorphic-git/http/node');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const dir = path.resolve(__dirname, '..');

function askToken() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question('\nPlease paste your GitHub Personal Access Token: ', (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main() {
  let token = process.env.GITHUB_TOKEN || process.argv[2];

  // If token has brackets or is empty, prompt interactively
  if (!token || token.startsWith('<') || token.endsWith('>')) {
    token = await askToken();
  }

  if (!token) {
    console.log('\n❌ No token provided. To generate one:');
    console.log('1. Go to: https://github.com/settings/tokens/new');
    console.log('2. Check "repo" scope');
    console.log('3. Copy the token (ghp_...)\n');
    process.exit(1);
  }

  console.log('\n🚀 Pushing branch "main" to https://github.com/suveshnu/jsmartz.git ...');

  try {
    const pushResult = await git.push({
      fs,
      http,
      dir,
      remote: 'origin',
      ref: 'main',
      force: true,
      onAuth: () => {
        return { username: token };
      },
    });

    console.log('\n✅ Push completed successfully to https://github.com/suveshnu/jsmartz.git !\n');
  } catch (err) {
    if (err.name === 'HttpError' && err.data && (err.data.statusCode === 401 || err.data.statusCode === 403)) {
      console.log('\n❌ Authentication failed (401/403).');
      console.log('Please make sure your token has the "repo" scope checked at https://github.com/settings/tokens\n');
    } else {
      console.error('\n❌ Push error:', err.message || err);
    }
  }
}

main();
