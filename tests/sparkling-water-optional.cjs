const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { PGlite } = require(path.join(process.env.TEMP, 'warmup-validation/node_modules/@electric-sql/pglite'));

(async () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync('initial-settings.js', 'utf8'), { window });
  const menu = JSON.parse(JSON.stringify(window.DRINK_RELAY_INITIAL_SETTINGS.menu));
  const sparkling = menu.flatMap(category => category.items).find(item => item.id === 'sparkling-water');
  assert.deepEqual(sparkling.optionGroups.find(group => group.id === 'ice'), {
    id: 'ice', label: '氷', choices: ['氷あり', '氷なし'], required: false,
  });

  sparkling.optionGroups.find(group => group.id === 'ice').required = true;
  const db = new PGlite();
  await db.exec('create table public.drink_app_settings(id text primary key, menu jsonb, updated_at timestamptz)');
  await db.query("insert into public.drink_app_settings(id,menu) values('main',$1)", [JSON.stringify(menu)]);
  const migration = fs.readFileSync('supabase/sparkling-water-optional-ice-20261218.sql', 'utf8');
  await db.exec(migration);
  const saved = (await db.query("select menu from public.drink_app_settings where id='main'")).rows[0].menu;
  const expected = structuredClone(menu);
  expected.flatMap(category => category.items).find(item => item.id === 'sparkling-water').optionGroups[0].required = false;
  assert.deepEqual(saved, expected);
  await db.exec(migration);
  assert.deepEqual((await db.query("select menu from public.drink_app_settings where id='main'")).rows[0].menu, saved);
  await db.close();
  console.log('PASS sparkling water ice is optional; shared menu migration is idempotent');
})().catch(error => { console.error(error); process.exitCode = 1; });
