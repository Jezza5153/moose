import * as migration_20261222_192425_begin from './20261222_192425_begin';

export const migrations = [
  {
    up: migration_20261222_192425_begin.up,
    down: migration_20261222_192425_begin.down,
    name: '20261222_192425_begin'
  },
];
