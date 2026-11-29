const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const files = [
  'index.html', 'password-reset.html', 'unlimited-customer.html', 'unlimited-location.html',
  'styles.css', 'fixed-order.css', 'sales-analytics.css', 'unlimited-customer.css', 'unlimited-location.css',
  'admin-menu-order.js', 'app.js', 'fixed-order.js', 'initial-settings.js', 'password-reset.js',
  'sales-analytics.js', 'staff-auth.js', 'store-config.js', 'time-sync.js', 'unlimited-admin.js',
  'unlimited-config.js', 'unlimited-customer.js', 'unlimited-location.js', 'unlimited-shared.js',
  'warmup-admin.js', 'warmup-client.js',
  'assets/payment-coin.png', 'assets/payment-id.png', 'assets/payment-paypay.png', 'assets/payment-transit.png',
  'sounds/bell-accent16-high.mp3', 'sounds/decision-button.mp3', 'sounds/level-up.mp3',
  'sounds/news-title.mp3', 'sounds/nurse-call.mp3', 'sounds/ramen-stall-entrance.mp3',
];

const [, , mode, output] = process.argv;
if (!['--demo', '--production'].includes(mode)) {
  throw new Error('Usage: node scripts/build-site.cjs --demo|--production [new-output-directory]');
}

const settings = fs.readFileSync(path.join(root, 'store-config.js'), 'utf8');
if (mode === '--production') {
  const key = settings.match(/\bsupabaseAnonKey:\s*"([^"]*)"/)?.[1];
  if (!key || !/^sb_publishable_[\w-]+$/.test(key) || /sb_secret_|service_role|PRIVATE KEY|eyJ[\w-]+\.eyJ[\w-]+\.[\w-]+/.test(settings)) {
    throw new Error('Production Pages requires a Supabase publishable key.');
  }
}

const target = output ? path.resolve(output) : fs.mkdtempSync(path.join(os.tmpdir(), 'drink-relay-site-'));
if (output) fs.mkdirSync(target);
for (const filename of files) {
  const source = path.join(root, filename);
  const destination = path.join(target, filename);
  if (!fs.lstatSync(source).isFile()) throw new Error('Expected a regular file: ' + filename);
  fs.mkdirSync(path.dirname(destination), { recursive: true });

  if (mode === '--demo' && filename === 'store-config.js') {
    fs.writeFileSync(destination, 'window.DRINK_RELAY_STORE_CONFIG = Object.freeze({ instanceId: "test", storeName: "Test", supabaseUrl: "", supabaseAnonKey: "" });\n');
  } else {
    fs.copyFileSync(source, destination);
  }
}
console.log(target);
